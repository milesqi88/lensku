import type { Locale } from '../data/site';

export interface AstSample {
  id: string;
  label: Record<Locale, string>;
  code: string;
}

export const AST_SAMPLES: readonly AstSample[] = [
  {
    id: 'junk-dict',
    label: {
      en: '1. Junk Dict & Constant Folding',
      zh: '1. 字典花指令 + 常量折叠',
      ja: '1. 辞書難読化 + 定数畳み込み',
    },
    code: `function formatScore(items) {
  var _0xd = {
    add: function (x, y) { return x + y; },
    mul: function (x, y) { return x * y; },
    eq: function (x, y) { return x === y; },
    sep: "\\x2d",
    prefix: "\\x53\\x43\\x4f\\x52\\x45\\x3a"
  };
  var out = [];
  if (!items || _0xd["eq"](items.length, +[])) return "\\x45\\x4d\\x50\\x54\\x59";
  var sum = +[], i = +[];
  for (; i < items.length; i++) {
    var v = items[i];
    v < +[] ? (sum = _0xd["add"](sum, _0xd["mul"](v, -0x1))) : (sum = _0xd["add"](sum, v));
  }
  var tag = "unused";
  tag = "gn".split("").reverse().join("");
  var label = _0xd["prefix"];
  label += "ok";
  ![] ? out.push("dead") : (out.push(label), out.push(sum), out.push(tag));
  return out.join(_0xd["sep"]);
}`,
  },
  {
    id: 'syntax-fold',
    label: {
      en: '2. Statement & Hex Normalization',
      zh: '2. 语句展开 + 十六进制还原',
      ja: '2. 文展開 + 16進数正規化',
    },
    code: `function checkToken(token, debug) {
  var mode = ![] ? "\\x6f\\x66\\x66" : "\\x73\\x74\\x72\\x69\\x63\\x74";
  var limit = 0x10 + (0x2 * 0x4);
  debug && console.log("\\x6d\\x6f\\x64\\x65\\x3a", mode);
  if (!token || token.length < limit) return console.warn("\\x74\\x6f\\x6f\\x20\\x73\\x68\\x6f\\x72\\x74"), ![];
  return !![] && token.indexOf("\\x76\\x31\\x5f") === +[];
}`,
  },
  {
    id: 'complex-cfg',
    label: {
      en: '3. String Array + Switch Flattening (Complex)',
      zh: '3. 字符串数组 + 控制流平坦化（复杂样例）',
      ja: '3. 文字列配列 + 制御フロー平坦化（複雑）',
    },
    code: `function _0xarr() {
  var a = ["\\x70\\x75\\x73\\x68", "\\x6a\\x6f\\x69\\x6e", "\\x73\\x74\\x61\\x72\\x74", "\\x64\\x6f\\x6e\\x65", "a", "b", "c", "d", "e"];
  _0xarr = function () { return a; };
  return a;
}
function _0xdec(i) { return _0xarr()[i - 0x10]; }
(function (fn, target) {
  var arr = fn();
  while (!![]) { if (target === 0x2a) break; arr.push(arr.shift()); }
})(_0xarr, 0x2a);

function runStateMachine(flag) {
  var _0xd = { sep: "\\x2d", eq: function (a, b) { return a === b; } };
  var state = 0x0, out = [];
  while (state !== 0x3) {
    switch (state) {
      case 0x0:
        out.push(_0xdec(0x12)), state = _0xd["eq"](flag, !![]) ? 0x1 : 0x2;
        break;
      case 0x1:
        out.push("branch-A"), state = 0x3;
        break;
      case 0x2:
        out.push("branch-B"), state = 0x3;
        break;
    }
  }
  return out.join(_0xd["sep"]);
}`,
  },
];
