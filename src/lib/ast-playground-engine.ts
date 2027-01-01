import { parse } from '@babel/parser';
import { generate } from '@babel/generator';
import * as t from '@babel/types';

export const MAX_ONLINE_BYTES = 50_000;

export interface ProbeHit {
  name: string;
  found: boolean;
  count: number;
  requiresLocal: boolean;
  detail?: string;
}

export interface AppliedPass {
  name: string;
  count: number;
}

export interface PlaygroundResult {
  ok: boolean;
  output: string;
  bytesBefore: number;
  bytesAfter: number;
  durationMs: number;
  probesBefore: ProbeHit[];
  probesAfter: ProbeHit[];
  appliedPasses: AppliedPass[];
  needsFullToolkit: boolean;
  complexProbes: ProbeHit[];
  tooLarge: boolean;
  error?: string;
}

type AstNode = t.Node;

function isAstNode(v: unknown): v is AstNode {
  return Boolean(v && typeof v === 'object' && typeof (v as AstNode).type === 'string');
}

function walk(node: AstNode | null | undefined, visit: (n: AstNode, parent: AstNode | null) => void, parent: AstNode | null = null): void {
  if (!node) return;
  visit(node, parent);
  const keys = t.VISITOR_KEYS[node.type];
  if (!keys) return;
  for (const key of keys) {
    const child = (node as unknown as Record<string, unknown>)[key];
    if (Array.isArray(child)) {
      for (const item of child) {
        if (isAstNode(item)) walk(item, visit, node);
      }
    } else if (isAstNode(child)) {
      walk(child, visit, node);
    }
  }
}

function replaceChildren(
  node: AstNode,
  fn: (n: AstNode, parent: AstNode | null) => AstNode | null | undefined,
  parent: AstNode | null = null,
): AstNode {
  const keys = t.VISITOR_KEYS[node.type];
  if (keys) {
    const rec = node as unknown as Record<string, unknown>;
    for (const key of keys) {
      const child = rec[key];
      if (Array.isArray(child)) {
        for (let i = 0; i < child.length; i++) {
          const item = child[i];
          if (isAstNode(item)) {
            child[i] = replaceChildren(item, fn, node);
          }
        }
      } else if (isAstNode(child)) {
        rec[key] = replaceChildren(child, fn, node);
      }
    }
  }
  const replaced = fn(node, parent);
  return replaced ?? node;
}

function numericIfDepth(node: AstNode | null | undefined, name: string, depth = 0): number {
  if (!node || !t.isIfStatement(node)) return depth;
  const test = node.test;
  if (!t.isBinaryExpression(test)) return depth;
  if (!['==', '===', '<', '>', '<=', '>='].includes(test.operator)) return depth;
  const refs =
    (t.isIdentifier(test.left, { name }) && t.isNumericLiteral(test.right)) ||
    (t.isIdentifier(test.right, { name }) && t.isNumericLiteral(test.left));
  if (!refs) return depth;
  let best = depth + 1;
  for (const branch of [node.consequent, node.alternate]) {
    if (!branch) continue;
    const inner = t.isBlockStatement(branch) ? branch.body[0] : branch;
    if (inner) best = Math.max(best, numericIfDepth(inner, name, depth + 1));
  }
  return best;
}

function isPureLiteral(n: AstNode | null | undefined): boolean {
  if (!n) return false;
  if (t.isStringLiteral(n) || t.isNumericLiteral(n) || t.isBooleanLiteral(n) || t.isNullLiteral(n)) return true;
  if (t.isUnaryExpression(n) && (n.operator === '-' || n.operator === '+') && t.isNumericLiteral(n.argument)) return true;
  return false;
}

type DictEntry =
  | { kind: 'literal'; node: t.Expression }
  | { kind: 'wrapper'; params: string[]; retExpr: t.Expression };

function readDictEntries(obj: t.ObjectExpression): Map<string, DictEntry> | null {
  if (obj.properties.length === 0) return null;
  const entries = new Map<string, DictEntry>();
  for (const prop of obj.properties) {
    if (!t.isObjectProperty(prop) || prop.computed) return null;
    const key = t.isIdentifier(prop.key) ? prop.key.name : t.isStringLiteral(prop.key) ? prop.key.value : null;
    if (!key) return null;
    const val = prop.value;
    if (isPureLiteral(val)) {
      entries.set(key, { kind: 'literal', node: val as t.Expression });
    } else if (t.isFunctionExpression(val) || t.isArrowFunctionExpression(val)) {
      if (val.async || val.generator) return null;
      const params: string[] = [];
      for (const p of val.params) {
        if (!t.isIdentifier(p)) return null;
        params.push(p.name);
      }
      let retExpr: t.Expression | null = null;
      if (t.isBlockStatement(val.body)) {
        if (val.body.body.length !== 1) return null;
        const only = val.body.body[0];
        if (!t.isReturnStatement(only) || !only.argument) return null;
        retExpr = only.argument;
      } else {
        retExpr = val.body;
      }
      entries.set(key, { kind: 'wrapper', params, retExpr });
    } else {
      return null;
    }
  }
  return entries;
}

function detectStringArrayCluster(ast: t.File): { found: boolean; detail?: string } {
  let arrayName: string | null = null;
  let arrayLen = 0;

  for (const stmt of ast.program.body) {
    // 1. fn-wrapped array: function _0xarr() { var a = [...]; ... return a; }
    if (t.isFunctionDeclaration(stmt) && stmt.id) {
      let best = 0;
      walk(stmt.body, (n) => {
        if (t.isArrayExpression(n) && n.elements.length >= 8) {
          const strCount = n.elements.filter((el) => el && t.isStringLiteral(el)).length;
          if (strCount / n.elements.length >= 0.8 && n.elements.length > best) {
            best = n.elements.length;
          }
        }
      });
      if (best >= 8 && best > arrayLen) {
        arrayLen = best;
        arrayName = stmt.id.name;
      }
    }
    // 2. bare-var array: var _0xarr = ["...", ...]
    if (t.isVariableDeclaration(stmt)) {
      for (const d of stmt.declarations) {
        if (t.isIdentifier(d.id) && t.isArrayExpression(d.init) && d.init.elements.length >= 8) {
          const strCount = d.init.elements.filter((el) => el && t.isStringLiteral(el)).length;
          if (strCount / d.init.elements.length >= 0.8 && d.init.elements.length > arrayLen) {
            arrayLen = d.init.elements.length;
            arrayName = d.id.name;
          }
        }
      }
    }
  }

  if (!arrayName) return { found: false };

  // Check if there is a decoder function or rotation IIFE referencing arrayName
  let hasRef = false;
  let hasRotation = false;
  for (const stmt of ast.program.body) {
    if (t.isFunctionDeclaration(stmt) && stmt.id?.name !== arrayName) {
      walk(stmt.body, (n) => {
        if (t.isIdentifier(n, { name: arrayName! })) hasRef = true;
      });
    }
    if (t.isExpressionStatement(stmt) && t.isCallExpression(stmt.expression)) {
      const callee = stmt.expression.callee;
      if (t.isFunctionExpression(callee) || t.isArrowFunctionExpression(callee)) {
        const usesArr = stmt.expression.arguments.some((a) => t.isIdentifier(a, { name: arrayName! }));
        if (usesArr) {
          hasRef = true;
          hasRotation = true;
        }
      }
    }
  }
  if (!hasRef) return { found: false };
  return {
    found: true,
    detail: `array=${arrayName}(${arrayLen} strings)${hasRotation ? ' +rotation' : ''}`,
  };
}

export function runStaticProbes(ast: t.File): ProbeHit[] {
  const sa = detectStringArrayCluster(ast);

  let junkCount = 0;
  const junkNames: string[] = [];
  let counterCount = 0;
  let switchCount = 0;
  const switchNames: string[] = [];
  let bsearchCount = 0;
  let charcodeCount = 0;
  let foldTernary = 0;
  let foldSeq = 0;
  let foldLogical = 0;

  const loopStack: AstNode[] = [];
  function scan(node: AstNode | null | undefined): void {
    if (!node) return;
    const isLoop = t.isWhileStatement(node) || t.isForStatement(node) || t.isDoWhileStatement(node);
    if (isLoop) loopStack.push(node);

    if (t.isVariableDeclarator(node) && t.isIdentifier(node.id) && t.isObjectExpression(node.init)) {
      if (readDictEntries(node.init)) {
        junkCount++;
        if (junkNames.length < 4) junkNames.push(node.id.name);
      }
    }

    if (isLoop) {
      const body = (node as t.WhileStatement | t.ForStatement | t.DoWhileStatement).body;
      if (t.isBlockStatement(body) && body.body.length === 2) {
        const [first, second] = body.body;
        if (t.isExpressionStatement(first) && t.isIfStatement(second)) {
          const e = first.expression;
          let name: string | null = null;
          if (t.isUpdateExpression(e) && e.operator === '++' && t.isIdentifier(e.argument)) name = e.argument.name;
          else if (t.isAssignmentExpression(e) && t.isIdentifier(e.left)) name = e.left.name;
          if (name && numericIfDepth(second, name) >= 2) counterCount++;
        }
      }
    }

    if (t.isSwitchStatement(node) && t.isIdentifier(node.discriminant) && loopStack.length > 0) {
      switchCount++;
      if (switchNames.length < 3) switchNames.push(`${node.discriminant.name}(${node.cases.length} cases)`);
    }

    if (t.isIfStatement(node) && t.isBinaryExpression(node.test)) {
      let name: string | null = null;
      if (t.isIdentifier(node.test.left) && t.isNumericLiteral(node.test.right)) name = node.test.left.name;
      else if (t.isIdentifier(node.test.right) && t.isNumericLiteral(node.test.left)) name = node.test.right.name;
      if (name && numericIfDepth(node, name) >= 3) bsearchCount++;
    }

    if (t.isFunctionDeclaration(node) || t.isFunctionExpression(node)) {
      let hasFrom = false;
      let hasCharCode = false;
      walk(node.body, (inner) => {
        if (t.isMemberExpression(inner)) {
          const prop = inner.property;
          const k = t.isIdentifier(prop) ? prop.name : t.isStringLiteral(prop) ? prop.value : null;
          if (k === 'fromCharCode') hasFrom = true;
          if (k === 'charCodeAt') hasCharCode = true;
        }
      });
      if (hasFrom && hasCharCode) charcodeCount++;
    }

    if (t.isExpressionStatement(node)) {
      const e = node.expression;
      if (t.isConditionalExpression(e)) foldTernary++;
      else if (t.isSequenceExpression(e)) foldSeq++;
      else if (t.isLogicalExpression(e)) foldLogical++;
      else if (t.isAssignmentExpression(e) && t.isConditionalExpression(e.right)) foldTernary++;
    }

    const keys = t.VISITOR_KEYS[node.type];
    if (keys) {
      const rec = node as unknown as Record<string, unknown>;
      for (const k of keys) {
        const ch = rec[k];
        if (Array.isArray(ch)) {
          for (const item of ch) if (isAstNode(item)) scan(item);
        } else if (isAstNode(ch)) {
          scan(ch);
        }
      }
    }

    if (isLoop) loopStack.pop();
  }

  scan(ast);

  const foldCount = foldTernary + foldSeq + foldLogical;
  return [
    { name: 'string-array-cluster', found: sa.found, count: sa.found ? 1 : 0, requiresLocal: true, detail: sa.detail },
    { name: 'junk-dict', found: junkCount > 0, count: junkCount, requiresLocal: false, detail: junkNames.join(', ') || undefined },
    { name: 'switch-flattening', found: switchCount > 0, count: switchCount, requiresLocal: true, detail: switchNames.join(', ') || undefined },
    { name: 'counter-dispatch-loop', found: counterCount > 0, count: counterCount, requiresLocal: true },
    { name: 'binary-search-dispatch', found: bsearchCount > 0, count: bsearchCount, requiresLocal: true },
    { name: 'charcode-decoder-fn', found: charcodeCount > 0, count: charcodeCount, requiresLocal: true },
    {
      name: 'statement-folding',
      found: foldCount > 0,
      count: foldCount,
      requiresLocal: false,
      detail: foldCount ? `ternary=${foldTernary} seq=${foldSeq} logical=${foldLogical}` : undefined,
    },
  ];
}

// Pass 1: Normalize hex/unicode strings & numeric literals
function passNormalizeLiterals(ast: t.File): number {
  let changed = 0;
  walk(ast, (n) => {
    if (t.isStringLiteral(n) && n.extra && typeof n.extra.raw === 'string') {
      if (/\\x[0-9a-fA-F]{2}|\\u[0-9a-fA-F]{4}|\\u\{/.test(n.extra.raw)) {
        delete n.extra;
        changed++;
      }
    } else if (t.isNumericLiteral(n) && n.extra && typeof n.extra.raw === 'string') {
      if (/^0[xXoObB]/.test(n.extra.raw)) {
        delete n.extra;
        changed++;
      }
    }
  });
  return changed;
}

// Helper: instantiate wrapper expression substituting params with call args
function instantiateWrapper(retExpr: t.Expression, params: string[], args: t.Expression[]): t.Expression {
  const argMap = new Map<string, t.Expression>();
  params.forEach((p, idx) => {
    argMap.set(p, args[idx] ? t.cloneNode(args[idx], true) : t.identifier('undefined'));
  });
  const cloned = t.cloneNode(retExpr, true);
  return replaceChildren(cloned, (n, parent) => {
    if (!t.isIdentifier(n)) return null;
    if (!argMap.has(n.name)) return null;
    if (parent && t.isMemberExpression(parent) && !parent.computed && parent.property === n) return null;
    if (parent && t.isObjectProperty(parent) && !parent.computed && parent.key === n) return null;
    return t.cloneNode(argMap.get(n.name)!, true);
  }) as t.Expression;
}

// Pass 2: Inline local object-dictionary junk helpers inside function/program blocks
function passInlineJunkDict(ast: t.File): number {
  let changed = 0;

  function processStatementList(stmts: t.Statement[]): void {
    const dicts = new Map<string, { entries: Map<string, DictEntry>; declStmt: t.VariableDeclaration; declarator: t.VariableDeclarator }>();

    for (const stmt of stmts) {
      if (t.isVariableDeclaration(stmt)) {
        for (const decl of stmt.declarations) {
          if (t.isIdentifier(decl.id) && t.isObjectExpression(decl.init)) {
            const entries = readDictEntries(decl.init);
            if (entries) {
              dicts.set(decl.id.name, { entries, declStmt: stmt, declarator: decl });
            }
          }
        }
      }
    }

    if (dicts.size > 0) {
      for (const stmt of stmts) {
        replaceChildren(stmt, (n) => {
          // CallExpression: _0xd["add"](a, b) or _0xd.add(a, b)
          if (t.isCallExpression(n) && t.isMemberExpression(n.callee) && t.isIdentifier(n.callee.object)) {
            const d = dicts.get(n.callee.object.name);
            if (!d) return null;
            const key = n.callee.computed
              ? t.isStringLiteral(n.callee.property) ? n.callee.property.value : null
              : t.isIdentifier(n.callee.property) ? n.callee.property.name : null;
            if (!key) return null;
            const entry = d.entries.get(key);
            if (entry && entry.kind === 'wrapper' && n.arguments.every((a) => t.isExpression(a))) {
              changed++;
              return instantiateWrapper(entry.retExpr, entry.params, n.arguments as t.Expression[]);
            }
          }
          // MemberExpression: _0xd["sep"] or _0xd.sep
          if (t.isMemberExpression(n) && t.isIdentifier(n.object)) {
            const d = dicts.get(n.object.name);
            if (!d) return null;
            const key = n.computed
              ? t.isStringLiteral(n.property) ? n.property.value : null
              : t.isIdentifier(n.property) ? n.property.name : null;
            if (!key) return null;
            const entry = d.entries.get(key);
            if (entry && entry.kind === 'literal') {
              changed++;
              return t.cloneNode(entry.node, true);
            }
          }
          return null;
        });
      }

      // Drop dicts that have 0 remaining references in this statement list
      for (const [name, info] of dicts.entries()) {
        let refs = 0;
        for (const stmt of stmts) {
          walk(stmt, (n) => {
            if (n === info.declarator.id) return;
            if (t.isIdentifier(n, { name })) refs++;
          });
        }
        if (refs === 0) {
          const idx = info.declStmt.declarations.indexOf(info.declarator);
          if (idx !== -1) {
            info.declStmt.declarations.splice(idx, 1);
            changed++;
          }
          if (info.declStmt.declarations.length === 0) {
            const sIdx = stmts.indexOf(info.declStmt);
            if (sIdx !== -1) stmts.splice(sIdx, 1);
          }
        }
      }
    }

    // Recurse into nested blocks/functions
    for (const stmt of stmts) {
      walk(stmt, (n) => {
        if (t.isBlockStatement(n)) processStatementList(n.body);
      });
    }
  }

  processStatementList(ast.program.body);
  return changed;
}

function getLiteralVal(n: t.Expression): { ok: true; val: string | number | boolean | null | undefined } | { ok: false } {
  if (t.isStringLiteral(n)) return { ok: true, val: n.value };
  if (t.isNumericLiteral(n)) return { ok: true, val: n.value };
  if (t.isBooleanLiteral(n)) return { ok: true, val: n.value };
  if (t.isNullLiteral(n)) return { ok: true, val: null };
  if (t.isIdentifier(n, { name: 'undefined' })) return { ok: true, val: undefined };
  return { ok: false };
}

function literalToNode(v: string | number | boolean | null | undefined): t.Expression | null {
  if (typeof v === 'string') return t.stringLiteral(v);
  if (typeof v === 'boolean') return t.booleanLiteral(v);
  if (v === null) return t.nullLiteral();
  if (v === undefined) return t.identifier('undefined');
  if (typeof v === 'number' && Number.isFinite(v)) {
    return v < 0 ? t.unaryExpression('-', t.numericLiteral(-v)) : t.numericLiteral(v);
  }
  return null;
}

// Pass 3: Constant folding & literal idioms (!![], ![], +[], !0, !1, void 0, binary ops, reverse().join(""))
function passConstantFold(ast: t.File): number {
  let changed = 0;
  replaceChildren(ast, (n) => {
    // !![] -> true, ![] -> false, +[] -> 0
    if (t.isUnaryExpression(n)) {
      if (n.operator === '!' && t.isArrayExpression(n.argument) && n.argument.elements.length === 0) {
        changed++;
        return t.booleanLiteral(false);
      }
      if (n.operator === '+' && t.isArrayExpression(n.argument) && n.argument.elements.length === 0) {
        changed++;
        return t.numericLiteral(0);
      }
      if (n.operator === 'void' && isPureLiteral(n.argument)) {
        changed++;
        return t.identifier('undefined');
      }
      const lv = getLiteralVal(n.argument);
      if (lv.ok) {
        if (n.operator === '!') {
          changed++;
          return t.booleanLiteral(!lv.val);
        }
        if (n.operator === '+' && typeof lv.val !== 'symbol') {
          const out = literalToNode(Number(lv.val));
          if (out) {
            changed++;
            return out;
          }
        }
        if (n.operator === '-' && typeof lv.val === 'number' && lv.val === 0) {
          return null;
        }
        if (n.operator === '~' && typeof lv.val === 'number') {
          const out = literalToNode(~lv.val);
          if (out) {
            changed++;
            return out;
          }
        }
        if (n.operator === 'typeof') {
          changed++;
          return t.stringLiteral(typeof lv.val);
        }
      }
    }

    // Pure binary literal ops
    if (t.isBinaryExpression(n) && t.isExpression(n.left) && t.isExpression(n.right)) {
      const l = getLiteralVal(n.left);
      const r = getLiteralVal(n.right);
      if (l.ok && r.ok) {
        let res: string | number | boolean | null | undefined;
        let ok = true;
        const a = l.val as never;
        const b = r.val as never;
        switch (n.operator) {
          case '+': res = (a as number) + (b as number); break;
          case '-': res = Number(a) - Number(b); break;
          case '*': res = Number(a) * Number(b); break;
          case '/': res = Number(b) !== 0 ? Number(a) / Number(b) : (ok = false, 0); break;
          case '%': res = Number(b) !== 0 ? Number(a) % Number(b) : (ok = false, 0); break;
          case '===': res = a === b; break;
          case '!==': res = a !== b; break;
          case '==': res = a == b; break;
          case '!=': res = a != b; break;
          case '<': res = a < b; break;
          case '<=': res = a <= b; break;
          case '>': res = a > b; break;
          case '>=': res = a >= b; break;
          case '|': res = Number(a) | Number(b); break;
          case '&': res = Number(a) & Number(b); break;
          case '^': res = Number(a) ^ Number(b); break;
          case '<<': res = Number(a) << Number(b); break;
          case '>>': res = Number(a) >> Number(b); break;
          default: ok = false;
        }
        if (ok) {
          const out = literalToNode(res);
          if (out) {
            changed++;
            return out;
          }
        }
      }
    }

    // "cba".split("").reverse().join("") -> "abc"
    if (
      t.isCallExpression(n) &&
      t.isMemberExpression(n.callee) &&
      t.isIdentifier(n.callee.property, { name: 'join' }) &&
      n.arguments.length === 1 &&
      t.isStringLiteral(n.arguments[0], { value: '' }) &&
      t.isCallExpression(n.callee.object) &&
      t.isMemberExpression(n.callee.object.callee) &&
      t.isIdentifier(n.callee.object.callee.property, { name: 'reverse' }) &&
      t.isCallExpression(n.callee.object.callee.object) &&
      t.isMemberExpression(n.callee.object.callee.object.callee) &&
      t.isIdentifier(n.callee.object.callee.object.callee.property, { name: 'split' }) &&
      n.callee.object.callee.object.arguments.length === 1 &&
      t.isStringLiteral(n.callee.object.callee.object.arguments[0], { value: '' }) &&
      t.isStringLiteral(n.callee.object.callee.object.callee.object)
    ) {
      const s = n.callee.object.callee.object.callee.object.value;
      changed++;
      return t.stringLiteral(s.split('').reverse().join(''));
    }

    // Constant logical: true && x -> x, false || x -> x
    if (t.isLogicalExpression(n)) {
      const lv = getLiteralVal(n.left);
      if (lv.ok) {
        if (n.operator === '&&' && lv.val) {
          changed++;
          return n.right;
        }
        if (n.operator === '||' && !lv.val) {
          changed++;
          return n.right;
        }
      }
    }

    // Constant conditional: true ? a : b -> a
    if (t.isConditionalExpression(n)) {
      const tv = getLiteralVal(n.test);
      if (tv.ok) {
        changed++;
        return tv.val ? n.consequent : n.alternate;
      }
    }

    return null;
  });
  return changed;
}

// Pass 4: Statement normalization (sequence, ternary, logical, return, block, dead-store, string-concat, simplify if(bool))
function passNormalizeStatements(ast: t.File): {
  sequence: number;
  ternary: number;
  logical: number;
  ret: number;
  block: number;
  concat: number;
  deadStore: number;
  simplifyCf: number;
} {
  const counts = { sequence: 0, ternary: 0, logical: 0, ret: 0, block: 0, concat: 0, deadStore: 0, simplifyCf: 0 };

  function ensureBlock(s: t.Statement): t.BlockStatement {
    if (t.isBlockStatement(s)) return s;
    counts.block++;
    return t.blockStatement([s]);
  }

  function processList(stmts: t.Statement[]): t.Statement[] {
    const out: t.Statement[] = [];
    for (const stmt of stmts) {
      // Unpack sequence statement: a(), b(), c();
      if (t.isExpressionStatement(stmt) && t.isSequenceExpression(stmt.expression)) {
        counts.sequence++;
        for (const expr of stmt.expression.expressions) {
          out.push(...processList([t.expressionStatement(expr)]));
        }
        continue;
      }
      // Restore ternary statement: cond ? a() : b()
      if (t.isExpressionStatement(stmt) && t.isConditionalExpression(stmt.expression)) {
        counts.ternary++;
        const { test, consequent, alternate } = stmt.expression;
        out.push(
          t.ifStatement(
            test,
            t.blockStatement(processList([t.expressionStatement(consequent)])),
            t.blockStatement(processList([t.expressionStatement(alternate)])),
          ),
        );
        continue;
      }
      // Normalize logical statement: cond && a() / cond || a()
      if (
        t.isExpressionStatement(stmt) &&
        t.isLogicalExpression(stmt.expression) &&
        (stmt.expression.operator === '&&' || stmt.expression.operator === '||')
      ) {
        counts.logical++;
        const { operator, left, right } = stmt.expression;
        const test = operator === '&&' ? left : t.unaryExpression('!', left);
        out.push(t.ifStatement(test, t.blockStatement(processList([t.expressionStatement(right)]))));
        continue;
      }
      // Restore return sequence: return a(), b();
      if (t.isReturnStatement(stmt) && stmt.argument && t.isSequenceExpression(stmt.argument)) {
        counts.ret++;
        const exprs = stmt.argument.expressions;
        for (let i = 0; i < exprs.length - 1; i++) {
          out.push(...processList([t.expressionStatement(exprs[i])]));
        }
        out.push(t.returnStatement(exprs[exprs.length - 1]));
        continue;
      }
      // Simplify constant IfStatement: if (true) { A } else { B }
      if (t.isIfStatement(stmt)) {
        const tv = getLiteralVal(stmt.test);
        if (tv.ok) {
          counts.simplifyCf++;
          const chosen = tv.val ? stmt.consequent : stmt.alternate;
          if (chosen) {
            const inner = t.isBlockStatement(chosen) ? chosen.body : [chosen];
            out.push(...processList(inner));
          }
          continue;
        }
        stmt.consequent = ensureBlock(stmt.consequent);
        stmt.consequent.body = processList(stmt.consequent.body);
        if (stmt.alternate) {
          if (t.isIfStatement(stmt.alternate)) {
            const res = processList([stmt.alternate]);
            stmt.alternate = res.length === 1 ? res[0] : t.blockStatement(res);
          } else {
            stmt.alternate = ensureBlock(stmt.alternate);
            stmt.alternate.body = processList(stmt.alternate.body);
          }
        }
      } else if (t.isForStatement(stmt) || t.isWhileStatement(stmt) || t.isDoWhileStatement(stmt)) {
        stmt.body = ensureBlock(stmt.body);
        stmt.body.body = processList(stmt.body.body);
      } else if (t.isFunctionDeclaration(stmt)) {
        stmt.body.body = processList(stmt.body.body);
      } else if (t.isBlockStatement(stmt)) {
        stmt.body = processList(stmt.body);
      } else if (t.isTryStatement(stmt)) {
        stmt.block.body = processList(stmt.block.body);
        if (stmt.handler) stmt.handler.body.body = processList(stmt.handler.body.body);
        if (stmt.finalizer) stmt.finalizer.body = processList(stmt.finalizer.body);
      } else if (t.isSwitchStatement(stmt)) {
        for (const c of stmt.cases) c.consequent = processList(c.consequent);
      } else {
        // Recurse into function expressions inside var/expr statements
        walk(stmt, (inner) => {
          if ((t.isFunctionExpression(inner) || t.isArrowFunctionExpression(inner)) && t.isBlockStatement(inner.body)) {
            inner.body.body = processList(inner.body.body);
          }
        });
      }

      // Straight-line string concat folding & dead literal overwrite drop with previous statement
      const prev = out[out.length - 1];
      if (
        prev &&
        t.isExpressionStatement(stmt) &&
        t.isAssignmentExpression(stmt.expression) &&
        t.isIdentifier(stmt.expression.left)
      ) {
        const varName = stmt.expression.left.name;
        if (stmt.expression.operator === '+=' && t.isStringLiteral(stmt.expression.right)) {
          // Case A: var s = "a"; s += "b";
          if (
            t.isVariableDeclaration(prev) &&
            prev.declarations.length === 1 &&
            t.isIdentifier(prev.declarations[0].id, { name: varName }) &&
            t.isStringLiteral(prev.declarations[0].init)
          ) {
            prev.declarations[0].init = t.stringLiteral(prev.declarations[0].init.value + stmt.expression.right.value);
            counts.concat++;
            continue;
          }
          // Case B: s = "a"; s += "b";
          if (
            t.isExpressionStatement(prev) &&
            t.isAssignmentExpression(prev.expression, { operator: '=' }) &&
            t.isIdentifier(prev.expression.left, { name: varName }) &&
            t.isStringLiteral(prev.expression.right)
          ) {
            prev.expression.right = t.stringLiteral(prev.expression.right.value + stmt.expression.right.value);
            counts.concat++;
            continue;
          }
        } else if (stmt.expression.operator === '=' && isPureLiteral(stmt.expression.right)) {
          // Immediately overwritten dead pure-literal store: var x = "old"; x = "new"; OR x = "old"; x = "new";
          if (
            t.isVariableDeclaration(prev) &&
            prev.declarations.length === 1 &&
            t.isIdentifier(prev.declarations[0].id, { name: varName }) &&
            isPureLiteral(prev.declarations[0].init)
          ) {
            prev.declarations[0].init = stmt.expression.right;
            counts.deadStore++;
            continue;
          }
          if (
            t.isExpressionStatement(prev) &&
            t.isAssignmentExpression(prev.expression, { operator: '=' }) &&
            t.isIdentifier(prev.expression.left, { name: varName }) &&
            isPureLiteral(prev.expression.right)
          ) {
            prev.expression.right = stmt.expression.right;
            counts.deadStore++;
            continue;
          }
        }
      }

      out.push(stmt);
    }
    return out;
  }

  ast.program.body = processList(ast.program.body);
  return counts;
}

export function runAstPlayground(inputCode: string): PlaygroundResult {
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const bytesBefore = new TextEncoder().encode(inputCode).length;

  if (!inputCode.trim()) {
    return {
      ok: true,
      output: '',
      bytesBefore: 0,
      bytesAfter: 0,
      durationMs: 0,
      probesBefore: [],
      probesAfter: [],
      appliedPasses: [],
      needsFullToolkit: false,
      complexProbes: [],
      tooLarge: false,
    };
  }

  if (bytesBefore > MAX_ONLINE_BYTES) {
    return {
      ok: false,
      output: '',
      bytesBefore,
      bytesAfter: 0,
      durationMs: 0,
      probesBefore: [],
      probesAfter: [],
      appliedPasses: [],
      needsFullToolkit: true,
      complexProbes: [],
      tooLarge: true,
    };
  }

  let ast: t.File;
  try {
    ast = parse(inputCode, {
      sourceType: 'unambiguous',
      allowReturnOutsideFunction: true,
      errorRecovery: false,
    });
  } catch (err) {
    const dt = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;
    return {
      ok: false,
      output: '',
      bytesBefore,
      bytesAfter: 0,
      durationMs: Math.max(1, Math.round(dt)),
      probesBefore: [],
      probesAfter: [],
      appliedPasses: [],
      needsFullToolkit: false,
      complexProbes: [],
      tooLarge: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }

  const probesBefore = runStaticProbes(ast);
  const totals = new Map<string, number>();
  const addPass = (name: string, count: number) => {
    if (count > 0) totals.set(name, (totals.get(name) ?? 0) + count);
  };

  // Fixpoint pure-static loop (max 8 rounds)
  for (let round = 0; round < 8; round++) {
    let roundChanged = 0;
    const c1 = passNormalizeLiterals(ast);
    addPass('normalize-string-literal', c1);
    roundChanged += c1;

    const c2 = passInlineJunkDict(ast);
    addPass('inline-junk-dict', c2);
    roundChanged += c2;

    const c3 = passConstantFold(ast);
    addPass('constant-fold', c3);
    roundChanged += c3;

    const st = passNormalizeStatements(ast);
    addPass('restore-sequence', st.sequence);
    addPass('restore-ternary', st.ternary);
    addPass('normalize-logical', st.logical);
    addPass('restore-return', st.ret);
    addPass('normalize-block', st.block);
    addPass('fold-string-concat', st.concat);
    addPass('drop-dead-store', st.deadStore);
    addPass('simplify-control-flow', st.simplifyCf);
    roundChanged +=
      st.sequence + st.ternary + st.logical + st.ret + st.block + st.concat + st.deadStore + st.simplifyCf;

    if (roundChanged === 0) break;
  }

  const probesAfter = runStaticProbes(ast);
  const output = generate(ast, { jsescOption: { minimal: true } }).code;
  const bytesAfter = new TextEncoder().encode(output).length;
  const complexProbes = probesBefore.filter((p) => p.found && p.requiresLocal);
  const dt = (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;

  return {
    ok: true,
    output,
    bytesBefore,
    bytesAfter,
    durationMs: Math.max(1, Math.round(dt)),
    probesBefore,
    probesAfter,
    appliedPasses: [...totals.entries()].map(([name, count]) => ({ name, count })),
    needsFullToolkit: complexProbes.length > 0,
    complexProbes,
    tooLarge: false,
  };
}
