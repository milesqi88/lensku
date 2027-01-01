/**
 * Pure browser-native schema-less payload decoder modeled after
 * `lensku-lab/src/payload_decoder.py` (zero external dependencies).
 * Supports: Protobuf wire format, gRPC 5-byte frames, JWT, JSON,
 * URL-encoded forms, gzip/deflate (native DecompressionStream), Hex, Base64/Base64URL.
 */

export interface ProtoField {
  field: number;
  wire: 'varint' | 'fixed64' | 'bytes' | 'fixed32';
  uint?: number | string;
  sint?: number | string;
  len?: number;
  utf8?: string;
  hex?: string;
  nested?: ProtoField[];
}

export interface DecodeReport {
  steps: string[];
  raw_bytes_len: number;
  decoded_bytes_len: number;
  detected_formats: string[];
  decoded: Record<string, unknown>;
  hex_preview: string;
  utf8_preview: string;
}

const td = new TextDecoder('utf-8', { fatal: true });
const tdLoose = new TextDecoder('utf-8', { fatal: false });
const te = new TextEncoder();

function bytesToHex(b: Uint8Array, maxLen = 64): string {
  const slice = b.slice(0, maxLen);
  return Array.from(slice, (x) => x.toString(16).padStart(2, '0')).join('');
}

function hexToBytes(s: string): Uint8Array | null {
  const clean = s.replace(/^0x/i, '').replace(/[\s:_-]+/g, '');
  if (clean.length < 2 || clean.length % 2 !== 0 || !/^[0-9a-fA-F]+$/.test(clean)) return null;
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function b64ToBytes(s: string): Uint8Array | null {
  const clean = s.trim().replace(/-/g, '+').replace(/_/g, '/');
  if (clean.length < 4 || !/^[A-Za-z0-9+/]+=*$/.test(clean)) return null;
  const padded = clean + '='.repeat((4 - (clean.length % 4)) % 4);
  try {
    const bin = atob(padded);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}

function tryUtf8(b: Uint8Array): string | null {
  try {
    const s = td.decode(b);
    let printable = 0;
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      if (c === 9 || c === 10 || c === 13 || (c >= 32 && c !== 127)) printable++;
    }
    return s.length === 0 || printable / s.length >= 0.85 ? s : null;
  } catch {
    return null;
  }
}

function readVarint(buf: Uint8Array, pos: number): { val: bigint; next: number } | null {
  let result = 0n;
  let shift = 0n;
  let i = pos;
  while (i < buf.length && shift <= 63n) {
    const byte = BigInt(buf[i++]);
    result |= (byte & 0x7fn) << shift;
    if ((byte & 0x80n) === 0n) return { val: result, next: i };
    shift += 7n;
  }
  return null;
}

function decodeProtobuf(buf: Uint8Array, depth = 0): ProtoField[] | null {
  if (buf.length === 0 || depth > 4) return null;
  const fields: ProtoField[] = [];
  let pos = 0;
  while (pos < buf.length) {
    const tag = readVarint(buf, pos);
    if (!tag) return null;
    pos = tag.next;
    const fieldNum = Number(tag.val >> 3n);
    const wireType = Number(tag.val & 7n);
    if (fieldNum <= 0 || fieldNum > 536870911) return null;

    if (wireType === 0) {
      const v = readVarint(buf, pos);
      if (!v) return null;
      pos = v.next;
      const zigzag = (v.val >> 1n) ^ -(v.val & 1n);
      fields.push({
        field: fieldNum,
        wire: 'varint',
        uint: v.val <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(v.val) : v.val.toString(),
        sint: zigzag >= BigInt(Number.MIN_SAFE_INTEGER) && zigzag <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(zigzag) : zigzag.toString(),
      });
    } else if (wireType === 1) {
      if (pos + 8 > buf.length) return null;
      const slice = buf.slice(pos, pos + 8);
      pos += 8;
      fields.push({ field: fieldNum, wire: 'fixed64', hex: bytesToHex(slice) });
    } else if (wireType === 2) {
      const len = readVarint(buf, pos);
      if (!len) return null;
      const n = Number(len.val);
      pos = len.next;
      if (n < 0 || pos + n > buf.length) return null;
      const slice = buf.slice(pos, pos + n);
      pos += n;
      const str = tryUtf8(slice);
      const entry: ProtoField = { field: fieldNum, wire: 'bytes', len: n };
      if (str !== null) {
        entry.utf8 = str;
      } else {
        const nested = decodeProtobuf(slice, depth + 1);
        if (nested && nested.length > 0) entry.nested = nested;
        else entry.hex = bytesToHex(slice, 32);
      }
      fields.push(entry);
    } else if (wireType === 5) {
      if (pos + 4 > buf.length) return null;
      const slice = buf.slice(pos, pos + 4);
      pos += 4;
      fields.push({ field: fieldNum, wire: 'fixed32', hex: bytesToHex(slice) });
    } else {
      return null;
    }
  }
  return fields.length > 0 ? fields : null;
}

async function tryDecompress(buf: Uint8Array, format: 'gzip' | 'deflate'): Promise<Uint8Array | null> {
  if (typeof DecompressionStream === 'undefined') return null;
  try {
    const ds = new DecompressionStream(format);
    const writer = ds.writable.getWriter();
    writer.write(new Uint8Array(buf));
    writer.close();
    const out = await new Response(ds.readable).arrayBuffer();
    return new Uint8Array(out);
  } catch {
    return null;
  }
}

export async function decodePayload(
  rawInput: string,
  encoding: 'auto' | 'hex' | 'base64' | 'utf8' = 'auto',
): Promise<DecodeReport> {
  const input = rawInput.trim();
  const steps: string[] = [];
  const detected: string[] = [];
  const decoded: Record<string, unknown> = {};

  if (!input) {
    return {
      steps: [],
      raw_bytes_len: 0,
      decoded_bytes_len: 0,
      detected_formats: [],
      decoded: {},
      hex_preview: '',
      utf8_preview: '',
    };
  }

  // 1. Check JWT directly on raw string (3 dot-separated base64url parts)
  if (encoding === 'auto' && /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*$/.test(input)) {
    const [hStr, pStr, sigStr] = input.split('.');
    const hb = b64ToBytes(hStr);
    const pb = b64ToBytes(pStr);
    if (hb && pb) {
      try {
        const header = JSON.parse(td.decode(hb));
        const payload = JSON.parse(td.decode(pb));
        steps.push(`input:jwt(${input.length} chars)`);
        detected.push('jwt');
        decoded.jwt = { header, payload, signature_len: sigStr.length };
        const rawBytes = te.encode(input);
        return {
          steps,
          raw_bytes_len: rawBytes.length,
          decoded_bytes_len: rawBytes.length,
          detected_formats: detected,
          decoded,
          hex_preview: bytesToHex(rawBytes, 32),
          utf8_preview: input.slice(0, 120),
        };
      } catch {
        // not a valid JSON JWT
      }
    }
  }

  // 2. Convert input string to bytes
  let bytes: Uint8Array;
  if (encoding === 'hex') {
    const b = hexToBytes(input);
    bytes = b ?? te.encode(input);
    steps.push(b ? `input:hex(${bytes.length}B)` : `input:utf8(${bytes.length}B)`);
  } else if (encoding === 'base64') {
    const b = b64ToBytes(input);
    bytes = b ?? te.encode(input);
    steps.push(b ? `input:base64(${bytes.length}B)` : `input:utf8(${bytes.length}B)`);
  } else if (encoding === 'utf8') {
    bytes = te.encode(input);
    steps.push(`input:utf8(${bytes.length}B)`);
  } else {
    // Auto-detect: JSON first, then hex, then base64, then utf8
    const trimmedStartsJson = input.startsWith('{') || input.startsWith('[');
    if (trimmedStartsJson) {
      bytes = te.encode(input);
      steps.push(`input:utf8(${bytes.length}B)`);
    } else {
      const asHex = hexToBytes(input);
      const asB64 = !asHex ? b64ToBytes(input) : null;
      if (asHex && /^[0-9a-fA-F\s:_-]+$/.test(input.replace(/^0x/i, ''))) {
        bytes = asHex;
        steps.push(`input:hex(${bytes.length}B)`);
      } else if (asB64 && !input.includes('=') && input.includes('&')) {
        bytes = te.encode(input);
        steps.push(`input:utf8(${bytes.length}B)`);
      } else if (asB64 && /^[A-Za-z0-9+/_-]+={0,2}$/.test(input) && input.length >= 8) {
        bytes = asB64;
        steps.push(`input:base64(${bytes.length}B)`);
      } else {
        bytes = te.encode(input);
        steps.push(`input:utf8(${bytes.length}B)`);
      }
    }
  }

  const rawLen = bytes.length;

  // 3. Auto-decompress gzip (1f 8b) or zlib (78 9c / 78 da / 78 01)
  if (bytes.length >= 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
    const gunzipped = await tryDecompress(bytes, 'gzip');
    if (gunzipped) {
      steps.push(`gunzip(${bytes.length}B→${gunzipped.length}B)`);
      detected.push('gzip');
      bytes = gunzipped;
    }
  } else if (bytes.length >= 2 && bytes[0] === 0x78 && (bytes[1] === 0x9c || bytes[1] === 0xda || bytes[1] === 0x01)) {
    const inflated = await tryDecompress(bytes, 'deflate');
    if (inflated) {
      steps.push(`zlib(${bytes.length}B→${inflated.length}B)`);
      detected.push('zlib');
      bytes = inflated;
    }
  }

  // 4. Try JSON & URL-encoded form on UTF-8 text
  const asText = tryUtf8(bytes);
  if (asText !== null) {
    const tTrim = asText.trim();
    if (tTrim.startsWith('{') || tTrim.startsWith('[')) {
      try {
        decoded.json = JSON.parse(tTrim);
        detected.push('json');
      } catch {
        // not JSON
      }
    }
    if (!decoded.json && tTrim.includes('=') && !tTrim.includes('\n')) {
      const params = new URLSearchParams(tTrim);
      const formObj: Record<string, string | string[]> = {};
      let entries = 0;
      for (const [k, v] of params.entries()) {
        entries++;
        if (k in formObj) {
          const cur = formObj[k];
          formObj[k] = Array.isArray(cur) ? [...cur, v] : [cur, v];
        } else {
          formObj[k] = v;
        }
      }
      if (entries > 0) {
        decoded.url_form = formObj;
        detected.push('url_form');
      }
    }
  }

  // 5. Try gRPC 5-byte framed Protobuf ([flag: 0|1][uint32BE len][payload])
  if (bytes.length >= 6 && (bytes[0] === 0 || bytes[0] === 1)) {
    const frameLen = ((bytes[1] << 24) | (bytes[2] << 16) | (bytes[3] << 8) | bytes[4]) >>> 0;
    if (frameLen > 0 && 5 + frameLen === bytes.length) {
      const frameBody = bytes.slice(5);
      const grpcFields = decodeProtobuf(frameBody);
      if (grpcFields) {
        detected.push('grpc_protobuf');
        decoded.grpc_protobuf = { compressed: bytes[0] === 1, length: frameLen, fields: grpcFields };
      }
    }
  }

  // 6. Try raw Protobuf wire format
  if (!decoded.json && !decoded.grpc_protobuf) {
    const pb = decodeProtobuf(bytes);
    if (pb) {
      detected.push('protobuf');
      decoded.protobuf = pb;
    }
  }

  return {
    steps,
    raw_bytes_len: rawLen,
    decoded_bytes_len: bytes.length,
    detected_formats: detected,
    decoded,
    hex_preview: bytesToHex(bytes, 48),
    utf8_preview: tdLoose.decode(bytes.slice(0, 120)),
  };
}
