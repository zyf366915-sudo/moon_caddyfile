function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TP216zyf366915_2dsudo15moon__caddyfile4Span(param0, param1) {
  this.line = param0;
  this.col = param1;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile14RequestContext(param0, param1, param2, param3, param4, param5) {
  this.scheme = param0;
  this.host = param1;
  this.port = param2;
  this.method_name = param3;
  this.path = param4;
  this.headers = param5;
}
function _M0TPB5ArrayGUssEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGURP216zyf366915_2dsudo15moon__caddyfile9DirectiveiiiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile9DirectiveE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile14RouteTraceStep(param0, param1, param2, param3) {
  this.subject = param0;
  this.matched = param1;
  this.detail = param2;
  this.span = param3;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile9Directive(param0, param1, param2, param3) {
  this.name = param0;
  this.args = param1;
  this.block = param2;
  this.span = param3;
}
function _M0TPB5ArrayGUsRP216zyf366915_2dsudo15moon__caddyfile4SpanEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGURPB5ArrayGsERP216zyf366915_2dsudo15moon__caddyfile4SpanEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile9SiteBlockE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile9SiteBlock(param0, param1, param2) {
  this.addresses = param0;
  this.directives = param1;
  this.span = param2;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile15ExpansionResult(param0, param1, param2) {
  this.caddyfile = param0;
  this.undefined_imports = param1;
  this.import_cycles = param2;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile9Caddyfile(param0, param1, param2) {
  this.global_options = param0;
  this.snippets = param1;
  this.sites = param2;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile11SiteAddress(param0, param1, param2, param3, param4, param5) {
  this.raw = param0;
  this.scheme = param1;
  this.host = param2;
  this.port = param3;
  this.path = param4;
  this.is_wildcard = param5;
}
function _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile14RouteTraceStepE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile16RouteExplanation(param0, param1, param2, param3) {
  this.matched_site = param0;
  this.matched_handler = param1;
  this.matched_args = param2;
  this.trace = param3;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile14UpstreamTarget(param0, param1, param2, param3) {
  this.site = param0;
  this.matcher = param1;
  this.upstream = param2;
  this.span = param3;
}
function _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile14UpstreamTargetE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile6Parser(param0, param1, param2) {
  this.tokens = param0;
  this.pos = param1;
  this.errors = param2;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile5Token(param0, param1) {
  this.kind = param0;
  this.span = param1;
}
function _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind4Word(param0) {
  this._0 = param0;
}
_M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind4Word.prototype.$tag = 0;
function _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind6Quoted(param0) {
  this._0 = param0;
}
_M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind6Quoted.prototype.$tag = 1;
function _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind9RawString(param0) {
  this._0 = param0;
}
_M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind9RawString.prototype.$tag = 2;
function _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind7Heredoc(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind7Heredoc.prototype.$tag = 3;
function _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind6LBrace() {}
_M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind6LBrace.prototype.$tag = 4;
var _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind6LBrace__ = new _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind6LBrace();
function _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind6RBrace() {}
_M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind6RBrace.prototype.$tag = 5;
var _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind6RBrace__ = new _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind6RBrace();
function _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind7Newline() {}
_M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind7Newline.prototype.$tag = 6;
var _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind7Newline__ = new _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind7Newline();
function _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind7Comment(param0) {
  this._0 = param0;
}
_M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind7Comment.prototype.$tag = 7;
function _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind3Eof() {}
_M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind3Eof.prototype.$tag = 8;
var _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind3Eof__ = new _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind3Eof();
function _M0TP216zyf366915_2dsudo15moon__caddyfile10ParseError(param0, param1) {
  this.message = param0;
  this.span = param1;
}
function _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile5TokenE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile10ParseErrorE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile9LexResult(param0, param1) {
  this.tokens = param0;
  this.errors = param1;
}
function _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile7SnippetE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile13GlobalOptions(param0, param1) {
  this.directives = param0;
  this.span = param1;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile7Snippet(param0, param1, param2) {
  this.name = param0;
  this.directives = param1;
  this.span = param2;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile11ParseResult(param0, param1) {
  this.caddyfile = param0;
  this.errors = param1;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile14EnvPlaceholder(param0, param1, param2) {
  this.name = param0;
  this.default_value = param1;
  this.span = param2;
}
function _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile14EnvPlaceholderE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile7Finding(param0, param1, param2, param3, param4) {
  this.rule_id = param0;
  this.severity = param1;
  this.message = param2;
  this.hint = param3;
  this.span = param4;
}
function _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile7FindingE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile11AuditReport(param0, param1, param2, param3, param4, param5, param6) {
  this.findings = param0;
  this.error_count = param1;
  this.warning_count = param2;
  this.info_count = param3;
  this.site_count = param4;
  this.snippet_count = param5;
  this.upstream_count = param6;
}
function _M0TPB5ArrayGRPB5ArrayGsEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP216zyf366915_2dsudo15moon__caddyfile9CliOutput(param0, param1) {
  this.exit_code = param0;
  this.stdout = param1;
}
function _M0DTP216zyf366915_2dsudo15moon__caddyfile10CliCommand3Fmt() {}
_M0DTP216zyf366915_2dsudo15moon__caddyfile10CliCommand3Fmt.prototype.$tag = 0;
function _M0DTP216zyf366915_2dsudo15moon__caddyfile10CliCommand5Audit(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP216zyf366915_2dsudo15moon__caddyfile10CliCommand5Audit.prototype.$tag = 1;
function _M0DTP216zyf366915_2dsudo15moon__caddyfile10CliCommand5Adapt() {}
_M0DTP216zyf366915_2dsudo15moon__caddyfile10CliCommand5Adapt.prototype.$tag = 2;
function _M0DTP216zyf366915_2dsudo15moon__caddyfile10CliCommand8Topology(param0) {
  this._0 = param0;
}
_M0DTP216zyf366915_2dsudo15moon__caddyfile10CliCommand8Topology.prototype.$tag = 3;
function _M0DTP216zyf366915_2dsudo15moon__caddyfile10CliCommand10EnvExample() {}
_M0DTP216zyf366915_2dsudo15moon__caddyfile10CliCommand10EnvExample.prototype.$tag = 4;
function _M0DTP216zyf366915_2dsudo15moon__caddyfile10CliCommand7Explain(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP216zyf366915_2dsudo15moon__caddyfile10CliCommand7Explain.prototype.$tag = 5;
function _M0DTP216zyf366915_2dsudo15moon__caddyfile10CliCommand4Help() {}
_M0DTP216zyf366915_2dsudo15moon__caddyfile10CliCommand4Help.prototype.$tag = 6;
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FP216zyf366915_2dsudo15moon__caddyfile19is__snippet__headerN6recordS1622 = new _M0TPC16string10StringView("(", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile19is__snippet__headerN6recordS1623 = new _M0TPC16string10StringView(")", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile16is__matcher__argN6recordS1205 = new _M0TPC16string10StringView("@", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile16is__matcher__argN6recordS1206 = new _M0TPC16string10StringView("/", 0, 1);
var _M0MPC16string10StringView4findN6constrS632 = 0;
var _M0FP216zyf366915_2dsudo15moon__caddyfile28audit__directives__recursiveN6recordS1942 = new _M0TPC16string10StringView("@", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile28audit__directives__recursiveN6recordS1943 = new _M0TPC16string10StringView("@", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile28audit__directives__recursiveN6recordS1944 = new _M0TPC16string10StringView("{$", 0, 2);
var _M0FP216zyf366915_2dsudo15moon__caddyfile28audit__directives__recursiveN6recordS1945 = new _M0TPC16string10StringView("{$", 0, 2);
var _M0FP216zyf366915_2dsudo15moon__caddyfile20parse__site__addressN6recordS1380 = new _M0TPC16string10StringView("https://", 0, 8);
var _M0FP216zyf366915_2dsudo15moon__caddyfile20parse__site__addressN6recordS1381 = new _M0TPC16string10StringView("http://", 0, 7);
var _M0FP216zyf366915_2dsudo15moon__caddyfile20parse__site__addressN6recordS1382 = new _M0TPC16string10StringView("*.", 0, 2);
var _M0FP216zyf366915_2dsudo15moon__caddyfile18expand__directivesN6recordS1324 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile18expand__directivesN6recordS1325 = new _M0TPC16string10StringView("*", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile18expand__directivesN6recordS1326 = new _M0TPC16string10StringView(".", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile24collect__named__matchersN6recordS1998 = new _M0TPC16string10StringView("@", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile23collect__used__matchersN6recordS2006 = new _M0TPC16string10StringView("@", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile23collect__used__matchersN6recordS2007 = new _M0TPC16string10StringView("@", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile5auditN6recordS2041 = new _M0TPC16string10StringView("0.0.0.0:", 0, 8);
var _M0FP216zyf366915_2dsudo15moon__caddyfile5auditN6recordS2042 = new _M0TPC16string10StringView(":", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile5auditN6recordS2043 = new _M0TPC16string10StringView("[::]:", 0, 5);
var _M0FP216zyf366915_2dsudo15moon__caddyfile5auditN6recordS2044 = new _M0TPC16string10StringView("@", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile27path__specificity__priorityN6recordS1026 = new _M0TPC16string10StringView("*", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile28directive__matcher__priorityN6recordS1037 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile28directive__matcher__priorityN6recordS1038 = new _M0TPC16string10StringView("@", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile21render__matcher__jsonN6recordS2172 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile21render__matcher__jsonN6recordS2173 = new _M0TPC16string10StringView("@", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile27render__routes__array__jsonN6recordS2221 = new _M0TPC16string10StringView("@", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile21render__handler__jsonN6constrS2241 = "{\"handler\": \"file_server\", \"browse\": {}}";
var _M0FP216zyf366915_2dsudo15moon__caddyfile21render__handler__jsonN6constrS2242 = "{\"handler\": \"file_server\"}";
var _M0FP216zyf366915_2dsudo15moon__caddyfile21render__handler__jsonN6recordS2243 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile21render__handler__jsonN6recordS2244 = new _M0TPC16string10StringView("/*", 0, 2);
var _M0FP216zyf366915_2dsudo15moon__caddyfile21render__handler__jsonN6recordS2245 = new _M0TPC16string10StringView("*", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile27strip__handle__path__prefixN6recordS1111 = new _M0TPC16string10StringView("/*", 0, 2);
var _M0FP216zyf366915_2dsudo15moon__caddyfile27strip__handle__path__prefixN6recordS1112 = new _M0TPC16string10StringView("*", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile27strip__handle__path__prefixN6recordS1113 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile17match__glob__pathN6recordS1105 = new _M0TPC16string10StringView("*", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile24eval__directive__matcherN6recordS1208 = new _M0TPC16string10StringView("@", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile28eval__directives__for__routeN6recordS1222 = new _M0TPC16string10StringView("@", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile28eval__directives__for__routeN6recordS1223 = new _M0TPC16string10StringView("/", 0, 1);
var _M0FP216zyf366915_2dsudo15moon__caddyfile20match__site__addressN6recordS1125 = new _M0TPC16string10StringView("*.", 0, 2);
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGUsRP216zyf366915_2dsudo15moon__caddyfile4SpanEEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGUssEE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGUsRP216zyf366915_2dsudo15moon__caddyfile4SpanEEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGUssEE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGUssEE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGUssEE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGUssEE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS632;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string6String8find__by(self, pred) {
  const _p = new _M0TPC16string10StringView(self, 0, self.length);
  const _p$2 = _p.str;
  const _p$3 = _p.start;
  const _p$4 = _p.end;
  let _tmp = _p$3;
  let _tmp$2 = 0;
  while (true) {
    const _p$5 = _tmp;
    const _p$6 = _tmp$2;
    if (_p$5 < _p$4) {
      let _p$7;
      let _p$8;
      _L: {
        const _p$9 = _p$2.charCodeAt(_p$5);
        if (_p$9 >= 55296 && _p$9 <= 56319 && (_p$5 + 1 | 0) < _p$4) {
          const _p$10 = _p$2.charCodeAt(_p$5 + 1 | 0);
          if (_p$10 >= 56320 && _p$10 <= 57343) {
            const _tmp$3 = _p$5 + 2 | 0;
            const _p$11 = (((Math.imul(_p$9 - 55296 | 0, 1024) | 0) + _p$10 | 0) - 56320 | 0) + 65536 | 0;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          } else {
            const _tmp$3 = _p$5 + 1 | 0;
            const _p$11 = _p$9;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          }
        } else {
          const _tmp$3 = _p$5 + 1 | 0;
          const _p$10 = _p$9;
          _p$7 = _tmp$3;
          _p$8 = _p$10;
          break _L;
        }
      }
      if (pred(_p$8)) {
        return _p$6;
      }
      _tmp = _p$7;
      const _p$9 = _p$8;
      _tmp$2 = _p$6 + (_p$9 <= 65535 ? 1 : 2) | 0;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0MPC16string10StringView11has__suffix(self, str) {
  const self_len = self.end - self.start | 0;
  const str_len = str.end - str.start | 0;
  if (str_len <= self_len) {
    const start = self_len - str_len | 0;
    return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
  } else {
    return false;
  }
}
function _M0MPC16string6String11has__suffix(self, str) {
  return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGUssEE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGUssEE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGUssEE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGUssEE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGUssEE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGUssEE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array4pushGUssEE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGUssEE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0MPC16string6String8contains(self, str) {
  return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC14char4Char20is__ascii__uppercase(self) {
  return self >= 65 && self <= 90;
}
function _M0MPC16string6String9to__lower(self) {
  const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__uppercase(c));
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.length);
    const head = new _M0TPC16string10StringView(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, _idx);
    const _bind_end = self.length;
    let _tmp = _idx;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind_end) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  }
}
function _M0MPC14char4Char20is__ascii__lowercase(self) {
  return self >= 97 && self <= 122;
}
function _M0MPC16string6String9to__upper(self) {
  const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__lowercase(c));
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.length);
    const head = new _M0TPC16string10StringView(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, _idx);
    const _bind_end = self.length;
    let _tmp = _idx;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind_end) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__lowercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char - 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array3popGsE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC15array5Array5clearGsE(self) {
  if (0 <= self.len) {
    self.len = 0;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MP216zyf366915_2dsudo15moon__caddyfile4Span3new(line, col) {
  return new _M0TP216zyf366915_2dsudo15moon__caddyfile4Span(line, col);
}
function _M0MP216zyf366915_2dsudo15moon__caddyfile8Severity10to__string(self) {
  switch (self) {
    case 0: {
      return "error";
    }
    case 1: {
      return "warning";
    }
    default: {
      return "info";
    }
  }
}
function _M0MP216zyf366915_2dsudo15moon__caddyfile14RequestContext11new_2einner(scheme, host, port, method_name, path, headers) {
  return new _M0TP216zyf366915_2dsudo15moon__caddyfile14RequestContext(scheme, host, port, method_name, path, headers);
}
function _M0MP216zyf366915_2dsudo15moon__caddyfile14RequestContext3new(scheme$46$opt, host, port$46$opt, method_name$46$opt, path, headers$46$opt) {
  let scheme;
  if (scheme$46$opt === undefined) {
    scheme = "https";
  } else {
    const _Some = scheme$46$opt;
    scheme = _Some;
  }
  let port;
  if (port$46$opt === undefined) {
    port = "";
  } else {
    const _Some = port$46$opt;
    port = _Some;
  }
  let method_name;
  if (method_name$46$opt === undefined) {
    method_name = "GET";
  } else {
    const _Some = method_name$46$opt;
    method_name = _Some;
  }
  let headers;
  if (headers$46$opt === undefined) {
    headers = new _M0TPB5ArrayGUssEE([], 0);
  } else {
    const _Some = headers$46$opt;
    headers = _Some;
  }
  return _M0MP216zyf366915_2dsudo15moon__caddyfile14RequestContext11new_2einner(scheme, host, port, method_name, path, headers);
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile16directive__order(cf) {
  const order = new _M0TPB5ArrayGsE(["tracing", "map", "vars", "fs", "root", "log_append", "log_skip", "log_name", "header", "copy_response_headers", "request_body", "redir", "method", "rewrite", "uri", "try_files", "basic_auth", "basicauth", "forward_auth", "request_header", "encode", "push", "intercept", "templates", "invoke", "handle", "route", "abort", "error", "copy_response", "respond", "metrics", "reverse_proxy", "php_fastcgi", "file_server", "acme_server"], 36);
  const _bind = cf.global_options;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _g = _Some;
    const _bind$2 = _g.directives;
    const _bind$3 = _bind$2.len;
    const _bind$4 = _bind$2.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const d = _bind$4[_];
        if (d.name === "order" && d.args.len >= 2) {
          const _bind$5 = d.args;
          if (0 >= _bind$5.len) {
            $panic();
          }
          const target = _bind$5.buf[0];
          const _bind$6 = d.args;
          if (1 >= _bind$6.len) {
            $panic();
          }
          const pos_kind = _bind$6.buf[1];
          const filtered = new _M0TPB5ArrayGsE([], 0);
          const _bind$7 = order.len;
          const _bind$8 = order.buf;
          let _tmp$2 = 0;
          while (true) {
            const _$2 = _tmp$2;
            if (_$2 < _bind$7) {
              const item = _bind$8[_$2];
              if (!(item === target)) {
                _M0MPC15array5Array4pushGUssEE(filtered, item);
              }
              _tmp$2 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0MPC15array5Array5clearGsE(order);
          if (pos_kind === "first") {
            _M0MPC15array5Array4pushGUssEE(order, target);
            const _bind$9 = filtered.len;
            const _bind$10 = filtered.buf;
            let _tmp$3 = 0;
            while (true) {
              const _$2 = _tmp$3;
              if (_$2 < _bind$9) {
                const item = _bind$10[_$2];
                _M0MPC15array5Array4pushGUssEE(order, item);
                _tmp$3 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            if (pos_kind === "last") {
              const _bind$9 = filtered.len;
              const _bind$10 = filtered.buf;
              let _tmp$3 = 0;
              while (true) {
                const _$2 = _tmp$3;
                if (_$2 < _bind$9) {
                  const item = _bind$10[_$2];
                  _M0MPC15array5Array4pushGUssEE(order, item);
                  _tmp$3 = _$2 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _M0MPC15array5Array4pushGUssEE(order, target);
            } else {
              if ((pos_kind === "before" || pos_kind === "after") && d.args.len >= 3) {
                const _bind$9 = d.args;
                if (2 >= _bind$9.len) {
                  $panic();
                }
                const anchor = _bind$9.buf[2];
                let inserted = false;
                const _bind$10 = filtered.len;
                const _bind$11 = filtered.buf;
                let _tmp$3 = 0;
                while (true) {
                  const _$2 = _tmp$3;
                  if (_$2 < _bind$10) {
                    const item = _bind$11[_$2];
                    if (pos_kind === "before" && item === anchor) {
                      _M0MPC15array5Array4pushGUssEE(order, target);
                      inserted = true;
                    }
                    _M0MPC15array5Array4pushGUssEE(order, item);
                    if (pos_kind === "after" && item === anchor) {
                      _M0MPC15array5Array4pushGUssEE(order, target);
                      inserted = true;
                    }
                    _tmp$3 = _$2 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                if (!inserted) {
                  _M0MPC15array5Array4pushGUssEE(order, target);
                }
              } else {
                const _bind$9 = filtered.len;
                const _bind$10 = filtered.buf;
                let _tmp$3 = 0;
                while (true) {
                  const _$2 = _tmp$3;
                  if (_$2 < _bind$9) {
                    const item = _bind$10[_$2];
                    _M0MPC15array5Array4pushGUssEE(order, item);
                    _tmp$3 = _$2 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                _M0MPC15array5Array4pushGUssEE(order, target);
              }
            }
          }
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return order;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile15directive__rank(order, name) {
  const lookup = name === "handle_path" ? "handle" : name;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < order.len) {
      if (i < 0 || i >= order.len) {
        $panic();
      }
      if (order.buf[i] === lookup) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return order.len;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile27path__specificity__priority(pattern) {
  if (pattern === "*" || pattern === "/*") {
    return 0;
  }
  const has_wild = _M0MPC16string6String11has__suffix(pattern, _M0FP216zyf366915_2dsudo15moon__caddyfile27path__specificity__priorityN6recordS1026);
  const len = pattern.length;
  return -((Math.imul(len, 2) | 0) + (has_wild ? 0 : 1) | 0) | 0;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile20find__named__matcher(directives, name) {
  const _bind = directives.len;
  const _bind$2 = directives.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      if (d.name === name) {
        return d;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile28directive__matcher__priority(d, all_site_directives) {
  if (d.args.len === 0) {
    return 0;
  }
  const _bind = d.args;
  if (0 >= _bind.len) {
    $panic();
  }
  const first = _bind.buf[0];
  if (_M0MPC16string6String11has__prefix(first, _M0FP216zyf366915_2dsudo15moon__caddyfile28directive__matcher__priorityN6recordS1037)) {
    return _M0FP216zyf366915_2dsudo15moon__caddyfile27path__specificity__priority(first);
  }
  if (first === "*") {
    return 0;
  }
  if (_M0MPC16string6String11has__prefix(first, _M0FP216zyf366915_2dsudo15moon__caddyfile28directive__matcher__priorityN6recordS1038)) {
    const _bind$2 = _M0FP216zyf366915_2dsudo15moon__caddyfile20find__named__matcher(all_site_directives, first);
    if (_bind$2 === undefined) {
      return -1;
    } else {
      const _Some = _bind$2;
      const _mdef = _Some;
      let _tmp;
      if (_mdef.args.len === 2) {
        const _bind$3 = _mdef.args;
        if (0 >= _bind$3.len) {
          $panic();
        }
        _tmp = _bind$3.buf[0] === "path";
      } else {
        _tmp = false;
      }
      if (_tmp) {
        const _bind$3 = _mdef.args;
        if (1 >= _bind$3.len) {
          $panic();
        }
        return _M0FP216zyf366915_2dsudo15moon__caddyfile27path__specificity__priority(_bind$3.buf[1]);
      }
      let _tmp$2;
      if (_mdef.block.len === 1) {
        let _tmp$3;
        const _bind$3 = _mdef.block;
        if (0 >= _bind$3.len) {
          $panic();
        }
        if (_bind$3.buf[0].name === "path") {
          const _bind$4 = _mdef.block;
          if (0 >= _bind$4.len) {
            $panic();
          }
          _tmp$3 = _bind$4.buf[0].args.len === 1;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        const _bind$3 = _mdef.block;
        if (0 >= _bind$3.len) {
          $panic();
        }
        const _bind$4 = _bind$3.buf[0].args;
        if (0 >= _bind$4.len) {
          $panic();
        }
        return _M0FP216zyf366915_2dsudo15moon__caddyfile27path__specificity__priority(_bind$4.buf[0]);
      }
      return -1;
    }
  }
  return 0;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile30sort__directives__caddy__order(directives, all_site_directives, order) {
  const indexed = new _M0TPB5ArrayGURP216zyf366915_2dsudo15moon__caddyfile9DirectiveiiiEE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < directives.len) {
      if (i < 0 || i >= directives.len) {
        $panic();
      }
      const d = directives.buf[i];
      const rank = _M0FP216zyf366915_2dsudo15moon__caddyfile15directive__rank(order, d.name);
      const prio = _M0FP216zyf366915_2dsudo15moon__caddyfile28directive__matcher__priority(d, all_site_directives);
      _M0MPC15array5Array4pushGUssEE(indexed, { _0: d, _1: rank, _2: prio, _3: i });
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const n = indexed.len;
  let i = 1;
  while (true) {
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= indexed.len) {
        $panic();
      }
      const cur = indexed.buf[_bind];
      let j = i - 1 | 0;
      while (true) {
        if (j >= 0) {
          const _bind$2 = j;
          if (_bind$2 < 0 || _bind$2 >= indexed.len) {
            $panic();
          }
          const prev = indexed.buf[_bind$2];
          const should_swap = prev._1 !== cur._1 ? prev._1 > cur._1 : prev._2 !== cur._2 ? prev._2 > cur._2 : prev._3 > cur._3;
          if (should_swap) {
            const _bind$3 = j + 1 | 0;
            if (_bind$3 < 0 || _bind$3 >= indexed.len) {
              $panic();
            }
            indexed.buf[_bind$3] = prev;
            j = j - 1 | 0;
          } else {
            break;
          }
          continue;
        } else {
          break;
        }
      }
      const _bind$2 = j + 1 | 0;
      if (_bind$2 < 0 || _bind$2 >= indexed.len) {
        $panic();
      }
      indexed.buf[_bind$2] = cur;
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const out = new _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile9DirectiveE([], 0);
  const _bind = indexed.len;
  const _bind$2 = indexed.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind) {
      const item = _bind$2[_];
      _M0MPC15array5Array4pushGUssEE(out, item._0);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(s) {
  const out = new _M0TPB5ArrayGcE([], 0);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGcE(out, _decoded_char);
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile10find__char(chars, target, start) {
  let i = start;
  while (true) {
    if (i < chars.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] === target) {
        return i;
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return -1;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, start, end) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = start;
  while (true) {
    if (i < end) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, chars.buf[_bind]);
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile20path__without__query(raw_path) {
  const chars = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(raw_path);
  const q = _M0FP216zyf366915_2dsudo15moon__caddyfile10find__char(chars, 63, 0);
  return q >= 0 ? _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, 0, q) : raw_path;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile17match__glob__path(pattern, path) {
  const clean_path = _M0FP216zyf366915_2dsudo15moon__caddyfile20path__without__query(path);
  if (pattern === "*" || pattern === "/*") {
    return true;
  }
  if (_M0MPC16string6String11has__suffix(pattern, _M0FP216zyf366915_2dsudo15moon__caddyfile17match__glob__pathN6recordS1105)) {
    const chars = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(pattern);
    const prefix = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, 0, chars.len - 1 | 0);
    return _M0MPC16string6String11has__prefix(clean_path, new _M0TPC16string10StringView(prefix, 0, prefix.length));
  }
  return pattern === clean_path;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile27strip__handle__path__prefix(pattern, path) {
  let prefix = pattern;
  if (_M0MPC16string6String11has__suffix(prefix, _M0FP216zyf366915_2dsudo15moon__caddyfile27strip__handle__path__prefixN6recordS1111)) {
    const chars = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(prefix);
    prefix = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, 0, chars.len - 2 | 0);
  } else {
    if (_M0MPC16string6String11has__suffix(prefix, _M0FP216zyf366915_2dsudo15moon__caddyfile27strip__handle__path__prefixN6recordS1112)) {
      const chars = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(prefix);
      prefix = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, 0, chars.len - 1 | 0);
    }
  }
  if (prefix.length === 0 || prefix === "/") {
    return path;
  }
  const _bind = prefix;
  if (_M0MPC16string6String11has__prefix(path, new _M0TPC16string10StringView(_bind, 0, _bind.length))) {
    const pc = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(path);
    const plen = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(prefix).len;
    const rest = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(pc, plen, pc.len);
    return rest.length === 0 ? "/" : _M0MPC16string6String11has__prefix(rest, _M0FP216zyf366915_2dsudo15moon__caddyfile27strip__handle__path__prefixN6recordS1113) ? rest : `/${rest}`;
  } else {
    return path;
  }
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile15effective__port(scheme, port) {
  if (port.length > 0) {
    return port;
  }
  return _M0MPC16string6String9to__lower(scheme) === "http" ? "80" : "443";
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile20match__site__address(addr, req) {
  const addr_port = _M0FP216zyf366915_2dsudo15moon__caddyfile15effective__port(addr.scheme, addr.port);
  const req_port = _M0FP216zyf366915_2dsudo15moon__caddyfile15effective__port(req.scheme, req.port);
  if (!(addr_port === req_port)) {
    return false;
  }
  if (addr.path.length > 0 && !_M0FP216zyf366915_2dsudo15moon__caddyfile17match__glob__path(addr.path, req.path)) {
    return false;
  }
  if (addr.host === "") {
    return true;
  }
  const req_host = _M0MPC16string6String9to__lower(req.host);
  const site_host = _M0MPC16string6String9to__lower(addr.host);
  if (site_host === req_host) {
    return true;
  }
  if (_M0MPC16string6String11has__prefix(site_host, _M0FP216zyf366915_2dsudo15moon__caddyfile20match__site__addressN6recordS1125)) {
    const chars = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(site_host);
    const suffix = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, 1, chars.len);
    return _M0MPC16string6String11has__suffix(req_host, new _M0TPC16string10StringView(suffix, 0, suffix.length)) && req_host.length > suffix.length;
  }
  return false;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile24request__header__matches(headers, key, expected) {
  const k_low = _M0MPC16string6String9to__lower(key);
  const _bind = headers.len;
  const _bind$2 = headers.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const pair = _bind$2[_];
      const _hk = pair._0;
      const _hv = pair._1;
      if (_M0MPC16string6String9to__lower(_hk) === k_low) {
        if (expected === "" || _M0FP216zyf366915_2dsudo15moon__caddyfile17match__glob__path(expected, _hv)) {
          return true;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile24eval__matcher__condition(kind, args, req) {
  if (kind === "path") {
    const _bind = args.len;
    const _bind$2 = args.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const p = _bind$2[_];
        if (_M0FP216zyf366915_2dsudo15moon__caddyfile17match__glob__path(p, req.path)) {
          return true;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return false;
  }
  if (kind === "method") {
    const _bind = args.len;
    const _bind$2 = args.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const m = _bind$2[_];
        if (_M0MPC16string6String9to__lower(m) === _M0MPC16string6String9to__lower(req.method_name)) {
          return true;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return false;
  }
  if (kind === "host") {
    const _bind = args.len;
    const _bind$2 = args.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const h = _bind$2[_];
        if (_M0MPC16string6String9to__lower(h) === _M0MPC16string6String9to__lower(req.host)) {
          return true;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return false;
  }
  if (kind === "header" && args.len >= 1) {
    if (0 >= args.len) {
      $panic();
    }
    const key = args.buf[0];
    let val;
    if (args.len >= 2) {
      if (1 >= args.len) {
        $panic();
      }
      val = args.buf[1];
    } else {
      val = "";
    }
    return _M0FP216zyf366915_2dsudo15moon__caddyfile24request__header__matches(req.headers, key, val);
  }
  if (kind === "query" && args.len >= 1) {
    const chars = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(req.path);
    const q = _M0FP216zyf366915_2dsudo15moon__caddyfile10find__char(chars, 63, 0);
    if (q < 0) {
      return false;
    }
    const query_str = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, q + 1 | 0, chars.len);
    const _bind = args.len;
    const _bind$2 = args.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const expected = _bind$2[_];
        if (!_M0MPC16string6String8contains(query_str, new _M0TPC16string10StringView(expected, 0, expected.length))) {
          return false;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return true;
  }
  return true;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile20eval__named__matcher(matcher_def, req) {
  if (matcher_def.args.len >= 2) {
    const _bind = matcher_def.args;
    if (0 >= _bind.len) {
      $panic();
    }
    const first = _bind.buf[0];
    if (first === "not" && matcher_def.args.len >= 3) {
      const inner_args = new _M0TPB5ArrayGsE([], 0);
      let _tmp = 2;
      while (true) {
        const i = _tmp;
        if (i < matcher_def.args.len) {
          const _bind$2 = matcher_def.args;
          if (i < 0 || i >= _bind$2.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGUssEE(inner_args, _bind$2.buf[i]);
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$2 = matcher_def.args;
      if (1 >= _bind$2.len) {
        $panic();
      }
      if (_M0FP216zyf366915_2dsudo15moon__caddyfile24eval__matcher__condition(_bind$2.buf[1], inner_args, req)) {
        return false;
      }
    } else {
      const cond_args = new _M0TPB5ArrayGsE([], 0);
      let _tmp = 1;
      while (true) {
        const i = _tmp;
        if (i < matcher_def.args.len) {
          const _bind$2 = matcher_def.args;
          if (i < 0 || i >= _bind$2.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGUssEE(cond_args, _bind$2.buf[i]);
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (!_M0FP216zyf366915_2dsudo15moon__caddyfile24eval__matcher__condition(first, cond_args, req)) {
        return false;
      }
    }
  }
  const _bind = matcher_def.block;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const cond = _bind$3[_];
      if (cond.name === "not") {
        if (cond.args.len >= 2) {
          const inner_args = new _M0TPB5ArrayGsE([], 0);
          let _tmp$2 = 1;
          while (true) {
            const i = _tmp$2;
            if (i < cond.args.len) {
              const _bind$4 = cond.args;
              if (i < 0 || i >= _bind$4.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGUssEE(inner_args, _bind$4.buf[i]);
              _tmp$2 = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _bind$4 = cond.args;
          if (0 >= _bind$4.len) {
            $panic();
          }
          if (_M0FP216zyf366915_2dsudo15moon__caddyfile24eval__matcher__condition(_bind$4.buf[0], inner_args, req)) {
            return false;
          }
        }
        if (cond.block.len > 0) {
          let all_inner = true;
          const _bind$4 = cond.block;
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$2 = 0;
          while (true) {
            const _$2 = _tmp$2;
            if (_$2 < _bind$5) {
              const sub = _bind$6[_$2];
              if (!_M0FP216zyf366915_2dsudo15moon__caddyfile24eval__matcher__condition(sub.name, sub.args, req)) {
                all_inner = false;
              }
              _tmp$2 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (all_inner) {
            return false;
          }
        }
      } else {
        if (!_M0FP216zyf366915_2dsudo15moon__caddyfile24eval__matcher__condition(cond.name, cond.args, req)) {
          return false;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile21is__terminal__handler(name) {
  return name === "reverse_proxy" || (name === "file_server" || (name === "respond" || (name === "redir" || (name === "abort" || (name === "error" || name === "php_fastcgi")))));
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile16is__matcher__arg(arg) {
  return _M0MPC16string6String11has__prefix(arg, _M0FP216zyf366915_2dsudo15moon__caddyfile16is__matcher__argN6recordS1205) || (_M0MPC16string6String11has__prefix(arg, _M0FP216zyf366915_2dsudo15moon__caddyfile16is__matcher__argN6recordS1206) || arg === "*");
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile24eval__directive__matcher(d, all_site_directives, req) {
  let _tmp;
  if (d.args.len > 0) {
    const _bind = d.args;
    if (0 >= _bind.len) {
      $panic();
    }
    _tmp = _M0FP216zyf366915_2dsudo15moon__caddyfile16is__matcher__arg(_bind.buf[0]);
  } else {
    _tmp = false;
  }
  if (_tmp) {
    const _bind = d.args;
    if (0 >= _bind.len) {
      $panic();
    }
    const m = _bind.buf[0];
    const rest = new _M0TPB5ArrayGsE([], 0);
    let _tmp$2 = 1;
    while (true) {
      const i = _tmp$2;
      if (i < d.args.len) {
        const _bind$2 = d.args;
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGUssEE(rest, _bind$2.buf[i]);
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (_M0MPC16string6String11has__prefix(m, _M0FP216zyf366915_2dsudo15moon__caddyfile24eval__directive__matcherN6recordS1208)) {
      const _bind$2 = _M0FP216zyf366915_2dsudo15moon__caddyfile20find__named__matcher(all_site_directives, m);
      if (_bind$2 === undefined) {
        return { _0: false, _1: `undefined named matcher ${m}`, _2: rest };
      } else {
        const _Some = _bind$2;
        const _mdef = _Some;
        return { _0: _M0FP216zyf366915_2dsudo15moon__caddyfile20eval__named__matcher(_mdef, req), _1: `named matcher ${m}`, _2: rest };
      }
    } else {
      return { _0: _M0FP216zyf366915_2dsudo15moon__caddyfile17match__glob__path(m, req.path), _1: `inline path matcher ${m}`, _2: rest };
    }
  } else {
    return { _0: true, _1: "matches all requests", _2: d.args };
  }
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile28eval__directives__for__route(directives, all_site_directives, order, preserve_source_order, req, trace) {
  const ordered = preserve_source_order ? directives : _M0FP216zyf366915_2dsudo15moon__caddyfile30sort__directives__caddy__order(directives, all_site_directives, order);
  let cur_req = req;
  let handle_group_matched = false;
  const _bind = ordered.len;
  const _bind$2 = ordered.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      _L: {
        if (_M0MPC16string6String11has__prefix(d.name, _M0FP216zyf366915_2dsudo15moon__caddyfile28eval__directives__for__routeN6recordS1222) || (d.name === "header" || (d.name === "encode" || (d.name === "log" || (d.name === "tls" || (d.name === "root" || d.name === "handle_errors")))))) {
          break _L;
        }
        if (d.name === "rewrite") {
          const _bind$3 = _M0FP216zyf366915_2dsudo15moon__caddyfile24eval__directive__matcher(d, all_site_directives, cur_req);
          const _matched = _bind$3._0;
          const _detail = _bind$3._1;
          const _rest = _bind$3._2;
          _M0MPC15array5Array4pushGUssEE(trace, new _M0TP216zyf366915_2dsudo15moon__caddyfile14RouteTraceStep("rewrite", _matched, _detail, d.span));
          if (_matched && _rest.len >= 1) {
            const _bind$4 = cur_req;
            const _tmp$2 = _bind$4.scheme;
            const _tmp$3 = _bind$4.host;
            const _tmp$4 = _bind$4.port;
            const _tmp$5 = _bind$4.method_name;
            if (0 >= _rest.len) {
              $panic();
            }
            cur_req = new _M0TP216zyf366915_2dsudo15moon__caddyfile14RequestContext(_tmp$2, _tmp$3, _tmp$4, _tmp$5, _rest.buf[0], _bind$4.headers);
          }
          break _L;
        }
        if (d.name === "uri") {
          const _bind$3 = _M0FP216zyf366915_2dsudo15moon__caddyfile24eval__directive__matcher(d, all_site_directives, cur_req);
          const _matched = _bind$3._0;
          const _detail = _bind$3._1;
          const _rest = _bind$3._2;
          _M0MPC15array5Array4pushGUssEE(trace, new _M0TP216zyf366915_2dsudo15moon__caddyfile14RouteTraceStep("uri", _matched, _detail, d.span));
          let _tmp$2;
          if (_matched) {
            let _tmp$3;
            if (_rest.len >= 2) {
              if (0 >= _rest.len) {
                $panic();
              }
              _tmp$3 = _rest.buf[0] === "strip_prefix";
            } else {
              _tmp$3 = false;
            }
            _tmp$2 = _tmp$3;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            const _bind$4 = cur_req;
            const _tmp$3 = _bind$4.scheme;
            const _tmp$4 = _bind$4.host;
            const _tmp$5 = _bind$4.port;
            const _tmp$6 = _bind$4.method_name;
            if (1 >= _rest.len) {
              $panic();
            }
            cur_req = new _M0TP216zyf366915_2dsudo15moon__caddyfile14RequestContext(_tmp$3, _tmp$4, _tmp$5, _tmp$6, _M0FP216zyf366915_2dsudo15moon__caddyfile27strip__handle__path__prefix(_rest.buf[1], cur_req.path), _bind$4.headers);
          }
          break _L;
        }
        if (d.name === "handle" || d.name === "handle_path") {
          if (handle_group_matched) {
            break _L;
          }
          const _bind$3 = _M0FP216zyf366915_2dsudo15moon__caddyfile24eval__directive__matcher(d, all_site_directives, cur_req);
          const _matched = _bind$3._0;
          const _detail = _bind$3._1;
          _M0MPC15array5Array4pushGUssEE(trace, new _M0TP216zyf366915_2dsudo15moon__caddyfile14RouteTraceStep(d.name, _matched, _detail, d.span));
          if (_matched) {
            handle_group_matched = true;
            let inner_req;
            let _tmp$2;
            if (d.name === "handle_path") {
              let _tmp$3;
              if (d.args.len > 0) {
                const _bind$4 = d.args;
                if (0 >= _bind$4.len) {
                  $panic();
                }
                _tmp$3 = _M0MPC16string6String11has__prefix(_bind$4.buf[0], _M0FP216zyf366915_2dsudo15moon__caddyfile28eval__directives__for__routeN6recordS1223);
              } else {
                _tmp$3 = false;
              }
              _tmp$2 = _tmp$3;
            } else {
              _tmp$2 = false;
            }
            if (_tmp$2) {
              const _bind$4 = cur_req;
              const _tmp$3 = _bind$4.scheme;
              const _tmp$4 = _bind$4.host;
              const _tmp$5 = _bind$4.port;
              const _tmp$6 = _bind$4.method_name;
              const _bind$5 = d.args;
              if (0 >= _bind$5.len) {
                $panic();
              }
              inner_req = new _M0TP216zyf366915_2dsudo15moon__caddyfile14RequestContext(_tmp$3, _tmp$4, _tmp$5, _tmp$6, _M0FP216zyf366915_2dsudo15moon__caddyfile27strip__handle__path__prefix(_bind$5.buf[0], cur_req.path), _bind$4.headers);
            } else {
              inner_req = cur_req;
            }
            const _bind$4 = _M0FP216zyf366915_2dsudo15moon__caddyfile28eval__directives__for__route(d.block, all_site_directives, order, false, inner_req, trace);
            const _h = _bind$4._0;
            const _h_args = _bind$4._1;
            if (_h === undefined) {
              return { _0: d.name, _1: d.args };
            } else {
              return { _0: _h, _1: _h_args };
            }
          }
          break _L;
        }
        if (d.name === "route") {
          const _bind$3 = _M0FP216zyf366915_2dsudo15moon__caddyfile24eval__directive__matcher(d, all_site_directives, cur_req);
          const _matched = _bind$3._0;
          const _detail = _bind$3._1;
          _M0MPC15array5Array4pushGUssEE(trace, new _M0TP216zyf366915_2dsudo15moon__caddyfile14RouteTraceStep("route", _matched, _detail, d.span));
          if (_matched) {
            const _bind$4 = _M0FP216zyf366915_2dsudo15moon__caddyfile28eval__directives__for__route(d.block, all_site_directives, order, true, cur_req, trace);
            const _h = _bind$4._0;
            const _h_args = _bind$4._1;
            if (_h === undefined) {
            } else {
              return { _0: _h, _1: _h_args };
            }
          }
          break _L;
        }
        if (_M0FP216zyf366915_2dsudo15moon__caddyfile21is__terminal__handler(d.name)) {
          const _bind$3 = _M0FP216zyf366915_2dsudo15moon__caddyfile24eval__directive__matcher(d, all_site_directives, cur_req);
          const _matched = _bind$3._0;
          const _detail = _bind$3._1;
          const _effective_args = _bind$3._2;
          _M0MPC15array5Array4pushGUssEE(trace, new _M0TP216zyf366915_2dsudo15moon__caddyfile14RouteTraceStep(d.name, _matched, _detail, d.span));
          if (_matched) {
            return { _0: d.name, _1: _effective_args };
          }
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: undefined, _1: new _M0TPB5ArrayGsE([], 0) };
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile13find__snippet(snippets, name) {
  const _bind = snippets.len;
  const _bind$2 = snippets.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const sn = _bind$2[_];
      if (sn.name === name) {
        return sn;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile15stack__contains(stack, name) {
  const _bind = stack.len;
  const _bind$2 = stack.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const s = _bind$2[_];
      if (s === name) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile12replace__all(text, pattern, replacement) {
  if (pattern.length === 0) {
    return text;
  }
  const t = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(text);
  const p = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(pattern);
  const tn = t.len;
  const pn = p.len;
  if (pn > tn) {
    return text;
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = 0;
  while (true) {
    if (i < tn) {
      let matched = false;
      if ((i + pn | 0) <= tn) {
        matched = true;
        let j = 0;
        while (true) {
          if (j < pn) {
            const _bind = i + j | 0;
            if (_bind < 0 || _bind >= t.len) {
              $panic();
            }
            const _tmp = t.buf[_bind];
            const _bind$2 = j;
            if (_bind$2 < 0 || _bind$2 >= p.len) {
              $panic();
            }
            if (_tmp !== p.buf[_bind$2]) {
              matched = false;
              break;
            }
            j = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      if (matched) {
        buf.val = `${buf.val}${replacement}`;
        i = i + pn | 0;
      } else {
        const _bind = i;
        if (_bind < 0 || _bind >= t.len) {
          $panic();
        }
        _M0IPB13StringBuilderPB6Logger11write__char(buf, t.buf[_bind]);
        i = i + 1 | 0;
      }
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile16substitute__args(text, args) {
  let out = text;
  const all_buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let _tmp = 0;
  while (true) {
    const idx = _tmp;
    if (idx < args.len) {
      if (idx > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(all_buf, 32);
      }
      if (idx < 0 || idx >= args.len) {
        $panic();
      }
      const _p = args.buf[idx];
      all_buf.val = `${all_buf.val}${_p}`;
      _tmp = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  out = _M0FP216zyf366915_2dsudo15moon__caddyfile12replace__all(out, "{args[:]}", all_buf.val);
  let _tmp$2 = 0;
  while (true) {
    const idx = _tmp$2;
    if (idx < args.len) {
      const k = _M0MPC13int3Int18to__string_2einner(idx, 10);
      const _tmp$3 = out;
      const _tmp$4 = `{args[${k}]}`;
      if (idx < 0 || idx >= args.len) {
        $panic();
      }
      out = _M0FP216zyf366915_2dsudo15moon__caddyfile12replace__all(_tmp$3, _tmp$4, args.buf[idx]);
      const _tmp$5 = out;
      const _tmp$6 = `{args.${k}}`;
      if (idx < 0 || idx >= args.len) {
        $panic();
      }
      out = _M0FP216zyf366915_2dsudo15moon__caddyfile12replace__all(_tmp$5, _tmp$6, args.buf[idx]);
      _tmp$2 = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile21substitute__directive(d, args) {
  const new_args = new _M0TPB5ArrayGsE([], 0);
  const _bind = d.args;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const a = _bind$3[_];
      _M0MPC15array5Array4pushGUssEE(new_args, _M0FP216zyf366915_2dsudo15moon__caddyfile16substitute__args(a, args));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const new_block = new _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile9DirectiveE([], 0);
  const _bind$4 = d.block;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const child = _bind$6[_];
      _M0MPC15array5Array4pushGUssEE(new_block, _M0FP216zyf366915_2dsudo15moon__caddyfile21substitute__directive(child, args));
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP216zyf366915_2dsudo15moon__caddyfile9Directive(_M0FP216zyf366915_2dsudo15moon__caddyfile16substitute__args(d.name, args), new_args, new_block, d.span);
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile18expand__directives(directives, snippets, stack, undefined_imports, import_cycles) {
  const out = new _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile9DirectiveE([], 0);
  const _bind = directives.len;
  const _bind$2 = directives.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      _L: {
        if (d.name === "import" && d.args.len >= 1) {
          const _bind$3 = d.args;
          if (0 >= _bind$3.len) {
            $panic();
          }
          const target = _bind$3.buf[0];
          const import_args = new _M0TPB5ArrayGsE([], 0);
          let _tmp$2 = 1;
          while (true) {
            const i = _tmp$2;
            if (i < d.args.len) {
              const _bind$4 = d.args;
              if (i < 0 || i >= _bind$4.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGUssEE(import_args, _bind$4.buf[i]);
              _tmp$2 = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (_M0FP216zyf366915_2dsudo15moon__caddyfile15stack__contains(stack, target)) {
            const cycle = new _M0TPB5ArrayGsE([], 0);
            const _bind$4 = stack.len;
            const _bind$5 = stack.buf;
            let _tmp$3 = 0;
            while (true) {
              const _$2 = _tmp$3;
              if (_$2 < _bind$4) {
                const s = _bind$5[_$2];
                _M0MPC15array5Array4pushGUssEE(cycle, s);
                _tmp$3 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _M0MPC15array5Array4pushGUssEE(cycle, target);
            _M0MPC15array5Array4pushGUssEE(import_cycles, { _0: cycle, _1: d.span });
            break _L;
          }
          const _bind$4 = _M0FP216zyf366915_2dsudo15moon__caddyfile13find__snippet(snippets, target);
          if (_bind$4 === undefined) {
            if (!_M0MPC16string6String8contains(target, _M0FP216zyf366915_2dsudo15moon__caddyfile18expand__directivesN6recordS1324) && (!_M0MPC16string6String8contains(target, _M0FP216zyf366915_2dsudo15moon__caddyfile18expand__directivesN6recordS1325) && !_M0MPC16string6String8contains(target, _M0FP216zyf366915_2dsudo15moon__caddyfile18expand__directivesN6recordS1326))) {
              _M0MPC15array5Array4pushGUssEE(undefined_imports, { _0: target, _1: d.span });
            }
            _M0MPC15array5Array4pushGUssEE(out, d);
          } else {
            const _Some = _bind$4;
            const _sn = _Some;
            _M0MPC15array5Array4pushGUssEE(stack, target);
            const substituted = new _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile9DirectiveE([], 0);
            const _bind$5 = _sn.directives;
            const _bind$6 = _bind$5.len;
            const _bind$7 = _bind$5.buf;
            let _tmp$3 = 0;
            while (true) {
              const _$2 = _tmp$3;
              if (_$2 < _bind$6) {
                const sd = _bind$7[_$2];
                _M0MPC15array5Array4pushGUssEE(substituted, _M0FP216zyf366915_2dsudo15moon__caddyfile21substitute__directive(sd, import_args));
                _tmp$3 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const expanded = _M0FP216zyf366915_2dsudo15moon__caddyfile18expand__directives(substituted, snippets, stack, undefined_imports, import_cycles);
            _M0MPC15array5Array3popGsE(stack);
            const _bind$8 = expanded.len;
            const _bind$9 = expanded.buf;
            let _tmp$4 = 0;
            while (true) {
              const _$2 = _tmp$4;
              if (_$2 < _bind$8) {
                const ed = _bind$9[_$2];
                _M0MPC15array5Array4pushGUssEE(out, ed);
                _tmp$4 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          }
        } else {
          const expanded_block = _M0FP216zyf366915_2dsudo15moon__caddyfile18expand__directives(d.block, snippets, stack, undefined_imports, import_cycles);
          _M0MPC15array5Array4pushGUssEE(out, new _M0TP216zyf366915_2dsudo15moon__caddyfile9Directive(d.name, d.args, expanded_block, d.span));
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile16expand__snippets(cf) {
  const undefined_imports = new _M0TPB5ArrayGUsRP216zyf366915_2dsudo15moon__caddyfile4SpanEE([], 0);
  const import_cycles = new _M0TPB5ArrayGURPB5ArrayGsERP216zyf366915_2dsudo15moon__caddyfile4SpanEE([], 0);
  const new_sites = new _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile9SiteBlockE([], 0);
  const _bind = cf.sites;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const site = _bind$3[_];
      const stack = new _M0TPB5ArrayGsE([], 0);
      const expanded = _M0FP216zyf366915_2dsudo15moon__caddyfile18expand__directives(site.directives, cf.snippets, stack, undefined_imports, import_cycles);
      _M0MPC15array5Array4pushGUssEE(new_sites, new _M0TP216zyf366915_2dsudo15moon__caddyfile9SiteBlock(site.addresses, expanded, site.span));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP216zyf366915_2dsudo15moon__caddyfile15ExpansionResult(new _M0TP216zyf366915_2dsudo15moon__caddyfile9Caddyfile(cf.global_options, cf.snippets, new_sites), undefined_imports, import_cycles);
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile20parse__site__address(raw) {
  let rest = raw;
  let scheme = "";
  if (_M0MPC16string6String11has__prefix(rest, _M0FP216zyf366915_2dsudo15moon__caddyfile20parse__site__addressN6recordS1380)) {
    scheme = "https";
    const c = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(rest);
    rest = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(c, 8, c.len);
  } else {
    if (_M0MPC16string6String11has__prefix(rest, _M0FP216zyf366915_2dsudo15moon__caddyfile20parse__site__addressN6recordS1381)) {
      scheme = "http";
      const c = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(rest);
      rest = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(c, 7, c.len);
    }
  }
  const chars = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(rest);
  const slash_idx = _M0FP216zyf366915_2dsudo15moon__caddyfile10find__char(chars, 47, 0);
  let host_port;
  let path;
  _L: {
    if (slash_idx >= 0) {
      host_port = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, 0, slash_idx);
      path = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, slash_idx, chars.len);
      break _L;
    } else {
      host_port = rest;
      path = "";
      break _L;
    }
  }
  const hp_chars = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(host_port);
  let host;
  let port;
  _L$2: {
    let _tmp;
    if (hp_chars.len > 0) {
      if (0 >= hp_chars.len) {
        $panic();
      }
      _tmp = hp_chars.buf[0] === 91;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      const close_idx = _M0FP216zyf366915_2dsudo15moon__caddyfile10find__char(hp_chars, 93, 1);
      if (close_idx >= 0) {
        const ipv6_host = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(hp_chars, 0, close_idx + 1 | 0);
        let _tmp$2;
        if ((close_idx + 1 | 0) < hp_chars.len) {
          const _bind = close_idx + 1 | 0;
          if (_bind < 0 || _bind >= hp_chars.len) {
            $panic();
          }
          _tmp$2 = hp_chars.buf[_bind] === 58;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          host = ipv6_host;
          port = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(hp_chars, close_idx + 2 | 0, hp_chars.len);
          break _L$2;
        } else {
          host = ipv6_host;
          port = "";
          break _L$2;
        }
      } else {
        host = host_port;
        port = "";
        break _L$2;
      }
    } else {
      const colon_idx = _M0FP216zyf366915_2dsudo15moon__caddyfile10find__char(hp_chars, 58, 0);
      if (colon_idx >= 0) {
        host = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(hp_chars, 0, colon_idx);
        port = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(hp_chars, colon_idx + 1 | 0, hp_chars.len);
        break _L$2;
      } else {
        host = host_port;
        port = "";
        break _L$2;
      }
    }
  }
  const effective_scheme = scheme.length > 0 ? scheme : port === "80" ? "http" : "https";
  const is_wildcard = _M0MPC16string6String11has__prefix(host, _M0FP216zyf366915_2dsudo15moon__caddyfile20parse__site__addressN6recordS1382) || host === "";
  return new _M0TP216zyf366915_2dsudo15moon__caddyfile11SiteAddress(raw, effective_scheme, host, port, path, is_wildcard);
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile14explain__route(cf, req) {
  const expanded = _M0FP216zyf366915_2dsudo15moon__caddyfile16expand__snippets(cf).caddyfile;
  const order = _M0FP216zyf366915_2dsudo15moon__caddyfile16directive__order(expanded);
  const trace = new _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile14RouteTraceStepE([], 0);
  let selected_site = undefined;
  let selected_addr = "";
  const _bind = expanded.sites;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const site = _bind$3[_];
      const _bind$4 = site.addresses;
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$5) {
          const raw_addr = _bind$6[_$2];
          const parsed = _M0FP216zyf366915_2dsudo15moon__caddyfile20parse__site__address(raw_addr);
          if (!parsed.is_wildcard && _M0FP216zyf366915_2dsudo15moon__caddyfile20match__site__address(parsed, req)) {
            selected_site = site;
            selected_addr = raw_addr;
            _M0MPC15array5Array4pushGUssEE(trace, new _M0TP216zyf366915_2dsudo15moon__caddyfile14RouteTraceStep(`site ${raw_addr}`, true, `exact host match for ${req.host}`, site.span));
            break;
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$7 = selected_site;
      if (_bind$7 === undefined) {
      } else {
        break;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = selected_site;
  if (_bind$4 === undefined) {
    const _bind$5 = expanded.sites;
    const _bind$6 = _bind$5.len;
    const _bind$7 = _bind$5.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$6) {
        const site = _bind$7[_];
        const _bind$8 = site.addresses;
        const _bind$9 = _bind$8.len;
        const _bind$10 = _bind$8.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$9) {
            const raw_addr = _bind$10[_$2];
            const parsed = _M0FP216zyf366915_2dsudo15moon__caddyfile20parse__site__address(raw_addr);
            if (parsed.is_wildcard && _M0FP216zyf366915_2dsudo15moon__caddyfile20match__site__address(parsed, req)) {
              selected_site = site;
              selected_addr = raw_addr;
              _M0MPC15array5Array4pushGUssEE(trace, new _M0TP216zyf366915_2dsudo15moon__caddyfile14RouteTraceStep(`site ${raw_addr}`, true, `wildcard/catch-all match for ${req.host}`, site.span));
              break;
            }
            _tmp$3 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$11 = selected_site;
        if (_bind$11 === undefined) {
        } else {
          break;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const _bind$5 = selected_site;
  if (_bind$5 === undefined) {
    _M0MPC15array5Array4pushGUssEE(trace, new _M0TP216zyf366915_2dsudo15moon__caddyfile14RouteTraceStep("site lookup", false, `no site block matched host ${req.host}`, _M0MP216zyf366915_2dsudo15moon__caddyfile4Span3new(1, 1)));
    return new _M0TP216zyf366915_2dsudo15moon__caddyfile16RouteExplanation(undefined, undefined, new _M0TPB5ArrayGsE([], 0), trace);
  } else {
    const _Some = _bind$5;
    const _site = _Some;
    const _bind$6 = _M0FP216zyf366915_2dsudo15moon__caddyfile28eval__directives__for__route(_site.directives, _site.directives, order, false, req, trace);
    const _handler = _bind$6._0;
    const _args = _bind$6._1;
    return new _M0TP216zyf366915_2dsudo15moon__caddyfile16RouteExplanation(selected_addr, _handler, _args, trace);
  }
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile34collect__upstreams__in__directives(site_label, directives, out) {
  const _bind = directives.len;
  const _bind$2 = directives.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      if (d.name === "reverse_proxy") {
        let matcher = "*";
        let start_idx = 0;
        let _tmp$2;
        if (d.args.len > 0) {
          const _bind$3 = d.args;
          if (0 >= _bind$3.len) {
            $panic();
          }
          _tmp$2 = _M0FP216zyf366915_2dsudo15moon__caddyfile16is__matcher__arg(_bind$3.buf[0]);
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          const _bind$3 = d.args;
          if (0 >= _bind$3.len) {
            $panic();
          }
          matcher = _bind$3.buf[0];
          start_idx = 1;
        }
        let found_inline = false;
        let _tmp$3 = start_idx;
        while (true) {
          const i = _tmp$3;
          if (i < d.args.len) {
            found_inline = true;
            const _tmp$4 = matcher;
            const _bind$3 = d.args;
            if (i < 0 || i >= _bind$3.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGUssEE(out, new _M0TP216zyf366915_2dsudo15moon__caddyfile14UpstreamTarget(site_label, _tmp$4, _bind$3.buf[i], d.span));
            _tmp$3 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$3 = d.block;
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$4 = 0;
        while (true) {
          const _$2 = _tmp$4;
          if (_$2 < _bind$4) {
            const sub = _bind$5[_$2];
            if (sub.name === "to") {
              const _bind$6 = sub.args;
              const _bind$7 = _bind$6.len;
              const _bind$8 = _bind$6.buf;
              let _tmp$5 = 0;
              while (true) {
                const _$3 = _tmp$5;
                if (_$3 < _bind$7) {
                  const target = _bind$8[_$3];
                  found_inline = true;
                  _M0MPC15array5Array4pushGUssEE(out, new _M0TP216zyf366915_2dsudo15moon__caddyfile14UpstreamTarget(site_label, matcher, target, sub.span));
                  _tmp$5 = _$3 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
            }
            _tmp$4 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        found_inline;
      }
      if (d.block.len > 0) {
        _M0FP216zyf366915_2dsudo15moon__caddyfile34collect__upstreams__in__directives(site_label, d.block, out);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile18extract__upstreams(cf) {
  const expanded = _M0FP216zyf366915_2dsudo15moon__caddyfile16expand__snippets(cf).caddyfile;
  const out = new _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile14UpstreamTargetE([], 0);
  const _bind = expanded.sites;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const site = _bind$3[_];
      let label;
      if (site.addresses.len > 0) {
        const _bind$4 = site.addresses;
        if (0 >= _bind$4.len) {
          $panic();
        }
        label = _bind$4.buf[0];
      } else {
        label = "(unnamed)";
      }
      _M0FP216zyf366915_2dsudo15moon__caddyfile34collect__upstreams__in__directives(label, site.directives, out);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          const _p = "\\\"";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 13: {
          const _p$4 = "\\r";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 9: {
          const _p$5 = "\\t";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  return buf.val;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile12render__text(report) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "Caddyfile Audit Summary: ";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = _M0MPC13int3Int18to__string_2einner(report.site_count, 10);
  buf.val = `${buf.val}${_p$2}`;
  const _p$3 = " site(s), ";
  buf.val = `${buf.val}${_p$3}`;
  const _p$4 = _M0MPC13int3Int18to__string_2einner(report.snippet_count, 10);
  buf.val = `${buf.val}${_p$4}`;
  const _p$5 = " snippet(s), ";
  buf.val = `${buf.val}${_p$5}`;
  const _p$6 = _M0MPC13int3Int18to__string_2einner(report.upstream_count, 10);
  buf.val = `${buf.val}${_p$6}`;
  const _p$7 = " upstream(s)\n";
  buf.val = `${buf.val}${_p$7}`;
  const _p$8 = "Findings: ";
  buf.val = `${buf.val}${_p$8}`;
  const _p$9 = _M0MPC13int3Int18to__string_2einner(report.error_count, 10);
  buf.val = `${buf.val}${_p$9}`;
  const _p$10 = " error(s), ";
  buf.val = `${buf.val}${_p$10}`;
  const _p$11 = _M0MPC13int3Int18to__string_2einner(report.warning_count, 10);
  buf.val = `${buf.val}${_p$11}`;
  const _p$12 = " warning(s), ";
  buf.val = `${buf.val}${_p$12}`;
  const _p$13 = _M0MPC13int3Int18to__string_2einner(report.info_count, 10);
  buf.val = `${buf.val}${_p$13}`;
  const _p$14 = " info\n";
  buf.val = `${buf.val}${_p$14}`;
  if (report.findings.len === 0) {
    const _p$15 = "All checks passed.\n";
    buf.val = `${buf.val}${_p$15}`;
    return buf.val;
  }
  const _bind = report.findings;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const f = _bind$3[_];
      const _p$15 = "[";
      buf.val = `${buf.val}${_p$15}`;
      const _p$16 = _M0MPC16string6String9to__upper(_M0MP216zyf366915_2dsudo15moon__caddyfile8Severity10to__string(f.severity));
      buf.val = `${buf.val}${_p$16}`;
      const _p$17 = "] ";
      buf.val = `${buf.val}${_p$17}`;
      const _p$18 = f.rule_id;
      buf.val = `${buf.val}${_p$18}`;
      const _p$19 = " (line ";
      buf.val = `${buf.val}${_p$19}`;
      const _p$20 = _M0MPC13int3Int18to__string_2einner(f.span.line, 10);
      buf.val = `${buf.val}${_p$20}`;
      const _p$21 = ":";
      buf.val = `${buf.val}${_p$21}`;
      const _p$22 = _M0MPC13int3Int18to__string_2einner(f.span.col, 10);
      buf.val = `${buf.val}${_p$22}`;
      const _p$23 = "): ";
      buf.val = `${buf.val}${_p$23}`;
      const _p$24 = f.message;
      buf.val = `${buf.val}${_p$24}`;
      const _p$25 = "\n  Hint: ";
      buf.val = `${buf.val}${_p$25}`;
      const _p$26 = f.hint;
      buf.val = `${buf.val}${_p$26}`;
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile12render__json(report) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\n";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = "  \"summary\": {\n";
  buf.val = `${buf.val}${_p$2}`;
  const _p$3 = `    \"sites\": ${_M0MPC13int3Int18to__string_2einner(report.site_count, 10)},\n`;
  buf.val = `${buf.val}${_p$3}`;
  const _p$4 = `    \"snippets\": ${_M0MPC13int3Int18to__string_2einner(report.snippet_count, 10)},\n`;
  buf.val = `${buf.val}${_p$4}`;
  const _p$5 = `    \"upstreams\": ${_M0MPC13int3Int18to__string_2einner(report.upstream_count, 10)},\n`;
  buf.val = `${buf.val}${_p$5}`;
  const _p$6 = `    \"errors\": ${_M0MPC13int3Int18to__string_2einner(report.error_count, 10)},\n`;
  buf.val = `${buf.val}${_p$6}`;
  const _p$7 = `    \"warnings\": ${_M0MPC13int3Int18to__string_2einner(report.warning_count, 10)},\n`;
  buf.val = `${buf.val}${_p$7}`;
  const _p$8 = `    \"info\": ${_M0MPC13int3Int18to__string_2einner(report.info_count, 10)}\n`;
  buf.val = `${buf.val}${_p$8}`;
  const _p$9 = "  },\n";
  buf.val = `${buf.val}${_p$9}`;
  const _p$10 = "  \"findings\": [";
  buf.val = `${buf.val}${_p$10}`;
  if (report.findings.len > 0) {
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
  }
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < report.findings.len) {
      const _bind = report.findings;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const f = _bind.buf[i];
      const _p$11 = "    {\n";
      buf.val = `${buf.val}${_p$11}`;
      const _p$12 = `      \"ruleId\": ${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(f.rule_id)},\n`;
      buf.val = `${buf.val}${_p$12}`;
      const _p$13 = `      \"severity\": ${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(_M0MP216zyf366915_2dsudo15moon__caddyfile8Severity10to__string(f.severity))},\n`;
      buf.val = `${buf.val}${_p$13}`;
      const _p$14 = `      \"line\": ${_M0MPC13int3Int18to__string_2einner(f.span.line, 10)},\n`;
      buf.val = `${buf.val}${_p$14}`;
      const _p$15 = `      \"column\": ${_M0MPC13int3Int18to__string_2einner(f.span.col, 10)},\n`;
      buf.val = `${buf.val}${_p$15}`;
      const _p$16 = `      \"message\": ${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(f.message)},\n`;
      buf.val = `${buf.val}${_p$16}`;
      const _p$17 = `      \"hint\": ${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(f.hint)}\n`;
      buf.val = `${buf.val}${_p$17}`;
      const _p$18 = "    }";
      buf.val = `${buf.val}${_p$18}`;
      if ((i + 1 | 0) < report.findings.len) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$11 = "  ]\n}\n";
  buf.val = `${buf.val}${_p$11}`;
  return buf.val;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile16render__markdown(report) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "# Caddyfile Audit Report\n\n";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = `- **Sites**: ${_M0MPC13int3Int18to__string_2einner(report.site_count, 10)} | **Snippets**: ${_M0MPC13int3Int18to__string_2einner(report.snippet_count, 10)} | **Upstreams**: ${_M0MPC13int3Int18to__string_2einner(report.upstream_count, 10)}\n`;
  buf.val = `${buf.val}${_p$2}`;
  const _p$3 = `- **Findings**: ${_M0MPC13int3Int18to__string_2einner(report.error_count, 10)} error(s), ${_M0MPC13int3Int18to__string_2einner(report.warning_count, 10)} warning(s), ${_M0MPC13int3Int18to__string_2einner(report.info_count, 10)} info\n\n`;
  buf.val = `${buf.val}${_p$3}`;
  if (report.findings.len === 0) {
    const _p$4 = "All checks passed.\n";
    buf.val = `${buf.val}${_p$4}`;
    return buf.val;
  }
  const _p$4 = "| Rule | Severity | Location | Message | Hint |\n";
  buf.val = `${buf.val}${_p$4}`;
  const _p$5 = "| :--- | :--- | :--- | :--- | :--- |\n";
  buf.val = `${buf.val}${_p$5}`;
  const _bind = report.findings;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const f = _bind$3[_];
      const _p$6 = "| `";
      buf.val = `${buf.val}${_p$6}`;
      const _p$7 = f.rule_id;
      buf.val = `${buf.val}${_p$7}`;
      const _p$8 = "` | ";
      buf.val = `${buf.val}${_p$8}`;
      const _p$9 = _M0MP216zyf366915_2dsudo15moon__caddyfile8Severity10to__string(f.severity);
      buf.val = `${buf.val}${_p$9}`;
      const _p$10 = " | L";
      buf.val = `${buf.val}${_p$10}`;
      const _p$11 = _M0MPC13int3Int18to__string_2einner(f.span.line, 10);
      buf.val = `${buf.val}${_p$11}`;
      const _p$12 = ":";
      buf.val = `${buf.val}${_p$12}`;
      const _p$13 = _M0MPC13int3Int18to__string_2einner(f.span.col, 10);
      buf.val = `${buf.val}${_p$13}`;
      const _p$14 = " | ";
      buf.val = `${buf.val}${_p$14}`;
      const _p$15 = f.message;
      buf.val = `${buf.val}${_p$15}`;
      const _p$16 = " | ";
      buf.val = `${buf.val}${_p$16}`;
      const _p$17 = f.hint;
      buf.val = `${buf.val}${_p$17}`;
      const _p$18 = " |\n";
      buf.val = `${buf.val}${_p$18}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile12sarif__level(sev) {
  switch (sev) {
    case 0: {
      return "error";
    }
    case 1: {
      return "warning";
    }
    default: {
      return "note";
    }
  }
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile21render__sarif_2einner(report, uri) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\n";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = "  \"version\": \"2.1.0\",\n";
  buf.val = `${buf.val}${_p$2}`;
  const _p$3 = "  \"$schema\": \"https://json.schemastore.org/sarif-2.1.0.json\",\n";
  buf.val = `${buf.val}${_p$3}`;
  const _p$4 = "  \"runs\": [\n";
  buf.val = `${buf.val}${_p$4}`;
  const _p$5 = "    {\n";
  buf.val = `${buf.val}${_p$5}`;
  const _p$6 = "      \"tool\": {\n";
  buf.val = `${buf.val}${_p$6}`;
  const _p$7 = "        \"driver\": {\n";
  buf.val = `${buf.val}${_p$7}`;
  const _p$8 = "          \"name\": \"moon_caddyfile\",\n";
  buf.val = `${buf.val}${_p$8}`;
  const _p$9 = "          \"version\": \"0.1.0\"\n";
  buf.val = `${buf.val}${_p$9}`;
  const _p$10 = "        }\n";
  buf.val = `${buf.val}${_p$10}`;
  const _p$11 = "      },\n";
  buf.val = `${buf.val}${_p$11}`;
  const _p$12 = "      \"results\": [";
  buf.val = `${buf.val}${_p$12}`;
  if (report.findings.len > 0) {
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
  }
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < report.findings.len) {
      const _bind = report.findings;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const f = _bind.buf[i];
      const _p$13 = "        {\n";
      buf.val = `${buf.val}${_p$13}`;
      const _p$14 = `          \"ruleId\": ${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(f.rule_id)},\n`;
      buf.val = `${buf.val}${_p$14}`;
      const _p$15 = `          \"level\": ${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(_M0FP216zyf366915_2dsudo15moon__caddyfile12sarif__level(f.severity))},\n`;
      buf.val = `${buf.val}${_p$15}`;
      const _p$16 = `          \"message\": { \"text\": ${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(`${f.message} ${f.hint}`)} },\n`;
      buf.val = `${buf.val}${_p$16}`;
      const _p$17 = "          \"locations\": [{\n";
      buf.val = `${buf.val}${_p$17}`;
      const _p$18 = "            \"physicalLocation\": {\n";
      buf.val = `${buf.val}${_p$18}`;
      const _p$19 = `              \"artifactLocation\": { \"uri\": ${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(uri)} },\n`;
      buf.val = `${buf.val}${_p$19}`;
      const _p$20 = `              \"region\": { \"startLine\": ${_M0MPC13int3Int18to__string_2einner(f.span.line, 10)}, \"startColumn\": ${_M0MPC13int3Int18to__string_2einner(f.span.col, 10)} }\n`;
      buf.val = `${buf.val}${_p$20}`;
      const _p$21 = "            }\n";
      buf.val = `${buf.val}${_p$21}`;
      const _p$22 = "          }]\n";
      buf.val = `${buf.val}${_p$22}`;
      const _p$23 = "        }";
      buf.val = `${buf.val}${_p$23}`;
      if ((i + 1 | 0) < report.findings.len) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$13 = "      ]\n";
  buf.val = `${buf.val}${_p$13}`;
  const _p$14 = "    }\n";
  buf.val = `${buf.val}${_p$14}`;
  const _p$15 = "  ]\n}\n";
  buf.val = `${buf.val}${_p$15}`;
  return buf.val;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile15render__mermaid(cf) {
  const upstreams = _M0FP216zyf366915_2dsudo15moon__caddyfile18extract__upstreams(cf);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "flowchart LR\n";
  buf.val = `${buf.val}${_p}`;
  if (upstreams.len === 0) {
    const _p$2 = "  empty[\"No reverse_proxy upstreams found\"]\n";
    buf.val = `${buf.val}${_p$2}`;
    return buf.val;
  }
  let _tmp = 0;
  while (true) {
    const idx = _tmp;
    if (idx < upstreams.len) {
      if (idx < 0 || idx >= upstreams.len) {
        $panic();
      }
      const u = upstreams.buf[idx];
      const s_id = `site_${_M0MPC13int3Int18to__string_2einner(idx, 10)}`;
      const u_id = `up_${_M0MPC13int3Int18to__string_2einner(idx, 10)}`;
      const _p$2 = "  ";
      buf.val = `${buf.val}${_p$2}`;
      buf.val = `${buf.val}${s_id}`;
      const _p$3 = "[\"";
      buf.val = `${buf.val}${_p$3}`;
      const _p$4 = u.site;
      buf.val = `${buf.val}${_p$4}`;
      const _p$5 = "\"] -->|\"";
      buf.val = `${buf.val}${_p$5}`;
      const _p$6 = u.matcher;
      buf.val = `${buf.val}${_p$6}`;
      const _p$7 = "\"| ";
      buf.val = `${buf.val}${_p$7}`;
      buf.val = `${buf.val}${u_id}`;
      const _p$8 = "[\"";
      buf.val = `${buf.val}${_p$8}`;
      const _p$9 = u.upstream;
      buf.val = `${buf.val}${_p$9}`;
      const _p$10 = "\"]\n";
      buf.val = `${buf.val}${_p$10}`;
      _tmp = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile11render__dot(cf) {
  const upstreams = _M0FP216zyf366915_2dsudo15moon__caddyfile18extract__upstreams(cf);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "digraph caddyfile {\n";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = "  rankdir=LR;\n";
  buf.val = `${buf.val}${_p$2}`;
  let _tmp = 0;
  while (true) {
    const idx = _tmp;
    if (idx < upstreams.len) {
      if (idx < 0 || idx >= upstreams.len) {
        $panic();
      }
      const u = upstreams.buf[idx];
      const _p$3 = "  ";
      buf.val = `${buf.val}${_p$3}`;
      const _p$4 = _M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(u.site);
      buf.val = `${buf.val}${_p$4}`;
      const _p$5 = " -> ";
      buf.val = `${buf.val}${_p$5}`;
      const _p$6 = _M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(u.upstream);
      buf.val = `${buf.val}${_p$6}`;
      const _p$7 = " [label=";
      buf.val = `${buf.val}${_p$7}`;
      const _p$8 = _M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(u.matcher);
      buf.val = `${buf.val}${_p$8}`;
      const _p$9 = "];\n";
      buf.val = `${buf.val}${_p$9}`;
      _tmp = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$3 = "}\n";
  buf.val = `${buf.val}${_p$3}`;
  return buf.val;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile12html__escape(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 38: {
          const _p = "&amp;";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 60: {
          const _p$2 = "&lt;";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 62: {
          const _p$3 = "&gt;";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 34: {
          const _p$4 = "&quot;";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile12render__html(report) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<!doctype html>\n<html lang=\"en\">\n<head>\n";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = "<meta charset=\"utf-8\">\n";
  buf.val = `${buf.val}${_p$2}`;
  const _p$3 = "<title>moon_caddyfile Audit Report</title>\n";
  buf.val = `${buf.val}${_p$3}`;
  const _p$4 = "<style>body{font-family:system-ui,sans-serif;max-width:960px;margin:2rem auto;padding:0 1rem;color:#1f2937}table{width:100%;border-collapse:collapse}th,td{border:1px solid #e5e7eb;padding:.5rem .75rem;text-align:left}th{background:#f9fafb}.error{color:#b91c1c;font-weight:600}.warning{color:#b45309;font-weight:600}.info{color:#1d4ed8;font-weight:600}</style>\n";
  buf.val = `${buf.val}${_p$4}`;
  const _p$5 = "</head>\n<body>\n<h1>Caddyfile Audit Report</h1>\n<p>Sites: ";
  buf.val = `${buf.val}${_p$5}`;
  const _p$6 = _M0MPC13int3Int18to__string_2einner(report.site_count, 10);
  buf.val = `${buf.val}${_p$6}`;
  const _p$7 = " | Snippets: ";
  buf.val = `${buf.val}${_p$7}`;
  const _p$8 = _M0MPC13int3Int18to__string_2einner(report.snippet_count, 10);
  buf.val = `${buf.val}${_p$8}`;
  const _p$9 = " | Upstreams: ";
  buf.val = `${buf.val}${_p$9}`;
  const _p$10 = _M0MPC13int3Int18to__string_2einner(report.upstream_count, 10);
  buf.val = `${buf.val}${_p$10}`;
  const _p$11 = "</p>\n<table><thead><tr><th>Rule</th><th>Severity</th><th>Line</th><th>Message</th><th>Hint</th></tr></thead><tbody>\n";
  buf.val = `${buf.val}${_p$11}`;
  const _bind = report.findings;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const f = _bind$3[_];
      const sev = _M0MP216zyf366915_2dsudo15moon__caddyfile8Severity10to__string(f.severity);
      const _p$12 = "<tr><td><code>";
      buf.val = `${buf.val}${_p$12}`;
      const _p$13 = _M0FP216zyf366915_2dsudo15moon__caddyfile12html__escape(f.rule_id);
      buf.val = `${buf.val}${_p$13}`;
      const _p$14 = "</code></td><td class=\"";
      buf.val = `${buf.val}${_p$14}`;
      buf.val = `${buf.val}${sev}`;
      const _p$15 = "\">";
      buf.val = `${buf.val}${_p$15}`;
      buf.val = `${buf.val}${sev}`;
      const _p$16 = "</td><td>L";
      buf.val = `${buf.val}${_p$16}`;
      const _p$17 = _M0MPC13int3Int18to__string_2einner(f.span.line, 10);
      buf.val = `${buf.val}${_p$17}`;
      const _p$18 = ":";
      buf.val = `${buf.val}${_p$18}`;
      const _p$19 = _M0MPC13int3Int18to__string_2einner(f.span.col, 10);
      buf.val = `${buf.val}${_p$19}`;
      const _p$20 = "</td><td>";
      buf.val = `${buf.val}${_p$20}`;
      const _p$21 = _M0FP216zyf366915_2dsudo15moon__caddyfile12html__escape(f.message);
      buf.val = `${buf.val}${_p$21}`;
      const _p$22 = "</td><td>";
      buf.val = `${buf.val}${_p$22}`;
      const _p$23 = _M0FP216zyf366915_2dsudo15moon__caddyfile12html__escape(f.hint);
      buf.val = `${buf.val}${_p$23}`;
      const _p$24 = "</td></tr>\n";
      buf.val = `${buf.val}${_p$24}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$12 = "</tbody></table>\n</body>\n</html>\n";
  buf.val = `${buf.val}${_p$12}`;
  return buf.val;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile17str__contains__ci(haystack, needle) {
  const _tmp = _M0MPC16string6String9to__lower(haystack);
  const _bind = _M0MPC16string6String9to__lower(needle);
  return _M0MPC16string6String8contains(_tmp, new _M0TPC16string10StringView(_bind, 0, _bind.length));
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile19has__wildcard__cors(directives) {
  const _bind = directives.len;
  const _bind$2 = directives.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      if (d.name === "header") {
        let _tmp$2;
        if (d.args.len >= 2) {
          let _tmp$3;
          const _bind$3 = d.args;
          if (0 >= _bind$3.len) {
            $panic();
          }
          if (_M0FP216zyf366915_2dsudo15moon__caddyfile17str__contains__ci(_bind$3.buf[0], "access-control-allow-origin")) {
            const _bind$4 = d.args;
            if (1 >= _bind$4.len) {
              $panic();
            }
            _tmp$3 = _bind$4.buf[1] === "*";
          } else {
            _tmp$3 = false;
          }
          _tmp$2 = _tmp$3;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          return true;
        }
        const _bind$3 = d.block;
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$4) {
            const sub = _bind$5[_$2];
            let _tmp$4;
            if (_M0FP216zyf366915_2dsudo15moon__caddyfile17str__contains__ci(sub.name, "access-control-allow-origin")) {
              let _tmp$5;
              if (sub.args.len >= 1) {
                const _bind$6 = sub.args;
                if (0 >= _bind$6.len) {
                  $panic();
                }
                _tmp$5 = _bind$6.buf[0] === "*";
              } else {
                _tmp$5 = false;
              }
              _tmp$4 = _tmp$5;
            } else {
              _tmp$4 = false;
            }
            if (_tmp$4) {
              return true;
            }
            _tmp$3 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      if (d.block.len > 0 && _M0FP216zyf366915_2dsudo15moon__caddyfile19has__wildcard__cors(d.block)) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile17has__header__name(directives, target) {
  const _bind = directives.len;
  const _bind$2 = directives.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      if (d.name === "header") {
        if (d.args.len >= 1) {
          const _bind$3 = d.args;
          const _bind$4 = _bind$3.len;
          const _bind$5 = _bind$3.buf;
          let _tmp$2 = 0;
          while (true) {
            const _$2 = _tmp$2;
            if (_$2 < _bind$4) {
              const a = _bind$5[_$2];
              if (_M0FP216zyf366915_2dsudo15moon__caddyfile17str__contains__ci(a, target)) {
                return true;
              }
              _tmp$2 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
        const _bind$3 = d.block;
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$4) {
            const sub = _bind$5[_$2];
            if (_M0FP216zyf366915_2dsudo15moon__caddyfile17str__contains__ci(sub.name, target)) {
              return true;
            }
            const _bind$6 = sub.args;
            const _bind$7 = _bind$6.len;
            const _bind$8 = _bind$6.buf;
            let _tmp$3 = 0;
            while (true) {
              const _$3 = _tmp$3;
              if (_$3 < _bind$7) {
                const a = _bind$8[_$3];
                if (_M0FP216zyf366915_2dsudo15moon__caddyfile17str__contains__ci(a, target)) {
                  return true;
                }
                _tmp$3 = _$3 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      if (d.block.len > 0 && _M0FP216zyf366915_2dsudo15moon__caddyfile17has__header__name(d.block, target)) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser3new(tokens, errors) {
  return new _M0TP216zyf366915_2dsudo15moon__caddyfile6Parser(tokens, 0, errors);
}
function _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser4peek(self) {
  if (self.pos < self.tokens.len) {
    const _bind = self.tokens;
    const _bind$2 = self.pos;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    return _bind.buf[_bind$2];
  } else {
    return new _M0TP216zyf366915_2dsudo15moon__caddyfile5Token(_M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind3Eof__, _M0MP216zyf366915_2dsudo15moon__caddyfile4Span3new(1, 1));
  }
}
function _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser7advance(self) {
  const tok = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser4peek(self);
  if (self.pos < self.tokens.len) {
    self.pos = self.pos + 1 | 0;
  }
  return tok;
}
function _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser29skip__newlines__and__comments(self) {
  _L: while (true) {
    _L$2: {
      const _bind = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser4peek(self).kind;
      switch (_bind.$tag) {
        case 6: {
          break _L$2;
        }
        case 7: {
          break _L$2;
        }
        default: {
          return;
        }
      }
    }
    _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser7advance(self);
    continue;
  }
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile11token__text(kind) {
  let s;
  _L: {
    switch (kind.$tag) {
      case 0: {
        const _Word = kind;
        const _s = _Word._0;
        s = _s;
        break _L;
      }
      case 1: {
        const _Quoted = kind;
        const _s$2 = _Quoted._0;
        s = _s$2;
        break _L;
      }
      case 2: {
        const _RawString = kind;
        const _s$3 = _RawString._0;
        s = _s$3;
        break _L;
      }
      case 3: {
        const _Heredoc = kind;
        const _s$4 = _Heredoc._1;
        s = _s$4;
        break _L;
      }
      default: {
        return undefined;
      }
    }
  }
  return s;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile19is__snippet__header(s) {
  if (s.length >= 3 && (_M0MPC16string6String11has__prefix(s, _M0FP216zyf366915_2dsudo15moon__caddyfile19is__snippet__headerN6recordS1622) && _M0MPC16string6String11has__suffix(s, _M0FP216zyf366915_2dsudo15moon__caddyfile19is__snippet__headerN6recordS1623))) {
    const chars = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(s);
    const inner = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, 1, chars.len - 1 | 0);
    return inner.length > 0 ? inner : undefined;
  } else {
    return undefined;
  }
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile23split__comma__addresses(s) {
  const out = new _M0TPB5ArrayGsE([], 0);
  const chars = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(s);
  const n = chars.len;
  let start = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      if (chars.buf[i] === 44) {
        if (i > start) {
          _M0MPC15array5Array4pushGUssEE(out, _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, start, i));
        }
        start = i + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (start < n) {
    _M0MPC15array5Array4pushGUssEE(out, _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, start, n));
  }
  let had_trailing_comma;
  if (n > 0) {
    const _bind = n - 1 | 0;
    if (_bind < 0 || _bind >= chars.len) {
      $panic();
    }
    had_trailing_comma = chars.buf[_bind] === 44;
  } else {
    had_trailing_comma = false;
  }
  return { _0: out, _1: had_trailing_comma };
}
function _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser16parse__directive(self) {
  _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser29skip__newlines__and__comments(self);
  const first = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser4peek(self);
  const _bind = _M0FP216zyf366915_2dsudo15moon__caddyfile11token__text(first.kind);
  let name;
  if (_bind === undefined) {
    return undefined;
  } else {
    const _Some = _bind;
    const _s = _Some;
    _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser7advance(self);
    name = _s;
  }
  const args = new _M0TPB5ArrayGsE([], 0);
  let block = new _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile9DirectiveE([], 0);
  _L: while (true) {
    const tok = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser4peek(self);
    _L$2: {
      _L$3: {
        const _bind$2 = tok.kind;
        switch (_bind$2.$tag) {
          case 6: {
            break _L$3;
          }
          case 7: {
            break _L$3;
          }
          case 8: {
            break _L$3;
          }
          case 5: {
            break _L$3;
          }
          case 4: {
            _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser7advance(self);
            block = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser18parse__block__body(self, tok.span);
            break _L;
          }
          default: {
            const _bind$3 = _M0FP216zyf366915_2dsudo15moon__caddyfile11token__text(tok.kind);
            if (_bind$3 === undefined) {
              break _L;
            } else {
              const _Some = _bind$3;
              const _arg = _Some;
              _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser7advance(self);
              _M0MPC15array5Array4pushGUssEE(args, _arg);
            }
          }
        }
        break _L$2;
      }
      break;
    }
    continue;
  }
  _L$2: while (true) {
    const _bind$2 = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser4peek(self).kind;
    switch (_bind$2.$tag) {
      case 7: {
        _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser7advance(self);
        break;
      }
      case 6: {
        _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser7advance(self);
        break _L$2;
      }
      default: {
        break _L$2;
      }
    }
    continue;
  }
  return new _M0TP216zyf366915_2dsudo15moon__caddyfile9Directive(name, args, block, first.span);
}
function _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser18parse__block__body(self, open_span) {
  const directives = new _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile9DirectiveE([], 0);
  _L: while (true) {
    _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser29skip__newlines__and__comments(self);
    const _bind = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser4peek(self).kind;
    switch (_bind.$tag) {
      case 5: {
        _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser7advance(self);
        break _L;
      }
      case 8: {
        _M0MPC15array5Array4pushGUssEE(self.errors, new _M0TP216zyf366915_2dsudo15moon__caddyfile10ParseError(`Unclosed block \`{\` starting at line ${_M0MPC13int3Int18to__string_2einner(open_span.line, 10)}`, open_span));
        break _L;
      }
      default: {
        const _bind$2 = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser16parse__directive(self);
        if (_bind$2 === undefined) {
          const bad = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser7advance(self);
          _M0MPC15array5Array4pushGUssEE(self.errors, new _M0TP216zyf366915_2dsudo15moon__caddyfile10ParseError("Unexpected token inside block", bad.span));
        } else {
          const _Some = _bind$2;
          const _d = _Some;
          _M0MPC15array5Array4pushGUssEE(directives, _d);
        }
      }
    }
    continue;
  }
  return directives;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile3lex(source) {
  const chars = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(source);
  const n = chars.len;
  const tokens = new _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile5TokenE([], 0);
  const errors = new _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile10ParseErrorE([], 0);
  let i = 0;
  let line = 1;
  let col = 1;
  while (true) {
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const c = chars.buf[_bind];
      if (c === 32 || (c === 9 || c === 13)) {
        i = i + 1 | 0;
        if (c !== 13) {
          col = col + 1 | 0;
        }
        continue;
      }
      if (c === 10) {
        _M0MPC15array5Array4pushGUssEE(tokens, new _M0TP216zyf366915_2dsudo15moon__caddyfile5Token(_M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind7Newline__, _M0MP216zyf366915_2dsudo15moon__caddyfile4Span3new(line, col)));
        i = i + 1 | 0;
        line = line + 1 | 0;
        col = 1;
        continue;
      }
      if (c === 35) {
        const start_span = _M0MP216zyf366915_2dsudo15moon__caddyfile4Span3new(line, col);
        i = i + 1 | 0;
        col = col + 1 | 0;
        const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        while (true) {
          let _tmp;
          if (i < n) {
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            _tmp = chars.buf[_bind$2] !== 10;
          } else {
            _tmp = false;
          }
          if (_tmp) {
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$2] !== 13) {
              const _bind$3 = i;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              _M0IPB13StringBuilderPB6Logger11write__char(buf, chars.buf[_bind$3]);
              col = col + 1 | 0;
            }
            i = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0MPC15array5Array4pushGUssEE(tokens, new _M0TP216zyf366915_2dsudo15moon__caddyfile5Token(new _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind7Comment(buf.val), start_span));
        continue;
      }
      if (c === 123) {
        let is_standalone;
        if ((i + 1 | 0) >= n) {
          is_standalone = true;
        } else {
          const _bind$2 = i + 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          const next = chars.buf[_bind$2];
          is_standalone = next === 32 || (next === 9 || next === 13) || (next === 10 || next === 35);
        }
        if (is_standalone) {
          _M0MPC15array5Array4pushGUssEE(tokens, new _M0TP216zyf366915_2dsudo15moon__caddyfile5Token(_M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind6LBrace__, _M0MP216zyf366915_2dsudo15moon__caddyfile4Span3new(line, col)));
          i = i + 1 | 0;
          col = col + 1 | 0;
          continue;
        }
      }
      if (c === 125) {
        let is_standalone;
        if ((i + 1 | 0) >= n) {
          is_standalone = true;
        } else {
          const _bind$2 = i + 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          const next = chars.buf[_bind$2];
          is_standalone = next === 32 || (next === 9 || next === 13) || (next === 10 || next === 35);
        }
        if (is_standalone) {
          _M0MPC15array5Array4pushGUssEE(tokens, new _M0TP216zyf366915_2dsudo15moon__caddyfile5Token(_M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind6RBrace__, _M0MP216zyf366915_2dsudo15moon__caddyfile4Span3new(line, col)));
          i = i + 1 | 0;
          col = col + 1 | 0;
          continue;
        }
      }
      if (c === 34) {
        const start_span = _M0MP216zyf366915_2dsudo15moon__caddyfile4Span3new(line, col);
        i = i + 1 | 0;
        col = col + 1 | 0;
        const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        let closed = false;
        while (true) {
          if (i < n) {
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            const ch = chars.buf[_bind$2];
            if (ch === 92 && (i + 1 | 0) < n) {
              const _bind$3 = i + 1 | 0;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              const next = chars.buf[_bind$3];
              switch (next) {
                case 110: {
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
                  break;
                }
                case 116: {
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
                  break;
                }
                case 114: {
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, 13);
                  break;
                }
                case 34: {
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
                  break;
                }
                case 92: {
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, 92);
                  break;
                }
                default: {
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, 92);
                  _M0IPB13StringBuilderPB6Logger11write__char(buf, next);
                }
              }
              i = i + 2 | 0;
              col = col + 2 | 0;
            } else {
              if (ch === 34) {
                i = i + 1 | 0;
                col = col + 1 | 0;
                closed = true;
                break;
              } else {
                if (ch === 10) {
                  line = line + 1 | 0;
                  col = 1;
                } else {
                  col = col + 1 | 0;
                }
                _M0IPB13StringBuilderPB6Logger11write__char(buf, ch);
                i = i + 1 | 0;
              }
            }
            continue;
          } else {
            break;
          }
        }
        if (!closed) {
          _M0MPC15array5Array4pushGUssEE(errors, new _M0TP216zyf366915_2dsudo15moon__caddyfile10ParseError("Unterminated double-quoted string", start_span));
        }
        _M0MPC15array5Array4pushGUssEE(tokens, new _M0TP216zyf366915_2dsudo15moon__caddyfile5Token(new _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind6Quoted(buf.val), start_span));
        continue;
      }
      if (c === 96) {
        const start_span = _M0MP216zyf366915_2dsudo15moon__caddyfile4Span3new(line, col);
        i = i + 1 | 0;
        col = col + 1 | 0;
        const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        let closed = false;
        while (true) {
          if (i < n) {
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            const ch = chars.buf[_bind$2];
            if (ch === 96) {
              i = i + 1 | 0;
              col = col + 1 | 0;
              closed = true;
              break;
            } else {
              if (ch === 10) {
                line = line + 1 | 0;
                col = 1;
              } else {
                col = col + 1 | 0;
              }
              _M0IPB13StringBuilderPB6Logger11write__char(buf, ch);
              i = i + 1 | 0;
            }
            continue;
          } else {
            break;
          }
        }
        if (!closed) {
          _M0MPC15array5Array4pushGUssEE(errors, new _M0TP216zyf366915_2dsudo15moon__caddyfile10ParseError("Unterminated raw backtick string", start_span));
        }
        _M0MPC15array5Array4pushGUssEE(tokens, new _M0TP216zyf366915_2dsudo15moon__caddyfile5Token(new _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind9RawString(buf.val), start_span));
        continue;
      }
      let _tmp;
      if (c === 60) {
        let _tmp$2;
        if ((i + 1 | 0) < n) {
          const _bind$2 = i + 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp$2 = chars.buf[_bind$2] === 60;
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        const start_span = _M0MP216zyf366915_2dsudo15moon__caddyfile4Span3new(line, col);
        i = i + 2 | 0;
        col = col + 2 | 0;
        const marker_buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        while (true) {
          let _tmp$2;
          if (i < n) {
            let _tmp$3;
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$2] !== 10) {
              const _bind$3 = i;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              const _p = chars.buf[_bind$3];
              _tmp$3 = !(_p === 32 || (_p === 9 || _p === 13));
            } else {
              _tmp$3 = false;
            }
            _tmp$2 = _tmp$3;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            _M0IPB13StringBuilderPB6Logger11write__char(marker_buf, chars.buf[_bind$2]);
            i = i + 1 | 0;
            col = col + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const marker = marker_buf.val;
        const marker_len = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(marker).len;
        while (true) {
          let _tmp$2;
          if (i < n) {
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            _tmp$2 = chars.buf[_bind$2] !== 10;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            i = i + 1 | 0;
            col = col + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        let _tmp$2;
        if (i < n) {
          const _bind$2 = i;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp$2 = chars.buf[_bind$2] === 10;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          i = i + 1 | 0;
          line = line + 1 | 0;
          col = 1;
        }
        const body_lines = new _M0TPB5ArrayGsE([], 0);
        let found_end = false;
        let closing_indent = "";
        while (true) {
          if (i < n) {
            const line_start = i;
            while (true) {
              let _tmp$3;
              if (i < n) {
                const _bind$2 = i;
                if (_bind$2 < 0 || _bind$2 >= chars.len) {
                  $panic();
                }
                _tmp$3 = chars.buf[_bind$2] !== 10;
              } else {
                _tmp$3 = false;
              }
              if (_tmp$3) {
                i = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            let line_end = i;
            let _tmp$3;
            if (line_end > line_start) {
              const _bind$2 = line_end - 1 | 0;
              if (_bind$2 < 0 || _bind$2 >= chars.len) {
                $panic();
              }
              _tmp$3 = chars.buf[_bind$2] === 13;
            } else {
              _tmp$3 = false;
            }
            if (_tmp$3) {
              line_end = line_end - 1 | 0;
            }
            let ws_end = line_start;
            while (true) {
              let _tmp$4;
              if (ws_end < line_end) {
                const _bind$2 = ws_end;
                if (_bind$2 < 0 || _bind$2 >= chars.len) {
                  $panic();
                }
                const _p = chars.buf[_bind$2];
                _tmp$4 = _p === 32 || (_p === 9 || _p === 13);
              } else {
                _tmp$4 = false;
              }
              if (_tmp$4) {
                ws_end = ws_end + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const rest = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, ws_end, line_end);
            let is_closing;
            if (marker_len > 0 && _M0MPC16string6String11has__prefix(rest, new _M0TPC16string10StringView(marker, 0, marker.length))) {
              const after_idx = ws_end + marker_len | 0;
              if (after_idx >= line_end) {
                is_closing = true;
              } else {
                if (after_idx < 0 || after_idx >= chars.len) {
                  $panic();
                }
                const next_ch = chars.buf[after_idx];
                is_closing = next_ch === 32 || (next_ch === 9 || next_ch === 13) || (next_ch === 35 || (next_ch === 123 || next_ch === 125));
              }
            } else {
              is_closing = false;
            }
            if (is_closing) {
              found_end = true;
              closing_indent = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, line_start, ws_end);
              i = ws_end + marker_len | 0;
              col = ((ws_end - line_start | 0) + marker_len | 0) + 1 | 0;
              break;
            }
            const current_line = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, line_start, line_end);
            _M0MPC15array5Array4pushGUssEE(body_lines, current_line);
            let _tmp$4;
            if (i < n) {
              const _bind$2 = i;
              if (_bind$2 < 0 || _bind$2 >= chars.len) {
                $panic();
              }
              _tmp$4 = chars.buf[_bind$2] === 10;
            } else {
              _tmp$4 = false;
            }
            if (_tmp$4) {
              i = i + 1 | 0;
              line = line + 1 | 0;
              col = 1;
            }
            continue;
          } else {
            break;
          }
        }
        if (!found_end) {
          _M0MPC15array5Array4pushGUssEE(errors, new _M0TP216zyf366915_2dsudo15moon__caddyfile10ParseError(`Unterminated heredoc (expected marker \`${marker}\`)`, start_span));
        }
        const indent_len = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(closing_indent).len;
        const body_buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        let _tmp$3 = 0;
        while (true) {
          const idx = _tmp$3;
          if (idx < body_lines.len) {
            if (idx > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(body_buf, 10);
            }
            if (idx < 0 || idx >= body_lines.len) {
              $panic();
            }
            const raw_line = body_lines.buf[idx];
            let _tmp$4;
            if (indent_len > 0) {
              const _bind$2 = closing_indent;
              _tmp$4 = _M0MPC16string6String11has__prefix(raw_line, new _M0TPC16string10StringView(_bind$2, 0, _bind$2.length));
            } else {
              _tmp$4 = false;
            }
            if (_tmp$4) {
              const lc = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(raw_line);
              const _p = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(lc, indent_len, lc.len);
              body_buf.val = `${body_buf.val}${_p}`;
            } else {
              body_buf.val = `${body_buf.val}${raw_line}`;
            }
            _tmp$3 = idx + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0MPC15array5Array4pushGUssEE(tokens, new _M0TP216zyf366915_2dsudo15moon__caddyfile5Token(new _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind7Heredoc(marker, body_buf.val), start_span));
        continue;
      }
      if (c === 92) {
        let k = i + 1 | 0;
        while (true) {
          let _tmp$2;
          if (k < n) {
            const _bind$2 = k;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            const _p = chars.buf[_bind$2];
            _tmp$2 = _p === 32 || (_p === 9 || _p === 13);
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            k = k + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        let _tmp$2;
        if (k < n) {
          const _bind$2 = k;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp$2 = chars.buf[_bind$2] === 10;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          i = k + 1 | 0;
          line = line + 1 | 0;
          col = 1;
          continue;
        }
      }
      const start_span = _M0MP216zyf366915_2dsudo15moon__caddyfile4Span3new(line, col);
      const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      while (true) {
        if (i < n) {
          const _bind$2 = i;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          const ch = chars.buf[_bind$2];
          if (ch === 32 || (ch === 9 || ch === 13) || ch === 10) {
            break;
          }
          let _tmp$2;
          if (ch === 92) {
            let _tmp$3;
            if ((i + 1 | 0) < n) {
              let _tmp$4;
              const _bind$3 = i + 1 | 0;
              if (_bind$3 < 0 || _bind$3 >= chars.len) {
                $panic();
              }
              if (chars.buf[_bind$3] === 10) {
                _tmp$4 = true;
              } else {
                let _tmp$5;
                const _bind$4 = i + 1 | 0;
                if (_bind$4 < 0 || _bind$4 >= chars.len) {
                  $panic();
                }
                if (chars.buf[_bind$4] === 13) {
                  let _tmp$6;
                  if ((i + 2 | 0) < n) {
                    const _bind$5 = i + 2 | 0;
                    if (_bind$5 < 0 || _bind$5 >= chars.len) {
                      $panic();
                    }
                    _tmp$6 = chars.buf[_bind$5] === 10;
                  } else {
                    _tmp$6 = false;
                  }
                  _tmp$5 = _tmp$6;
                } else {
                  _tmp$5 = false;
                }
                _tmp$4 = _tmp$5;
              }
              _tmp$3 = _tmp$4;
            } else {
              _tmp$3 = false;
            }
            _tmp$2 = _tmp$3;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            const _bind$3 = i + 1 | 0;
            if (_bind$3 < 0 || _bind$3 >= chars.len) {
              $panic();
            }
            if (chars.buf[_bind$3] === 13) {
              i = i + 3 | 0;
            } else {
              i = i + 2 | 0;
            }
            line = line + 1 | 0;
            col = 1;
            break;
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, ch);
          i = i + 1 | 0;
          col = col + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGUssEE(tokens, new _M0TP216zyf366915_2dsudo15moon__caddyfile5Token(new _M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind4Word(buf.val), start_span));
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGUssEE(tokens, new _M0TP216zyf366915_2dsudo15moon__caddyfile5Token(_M0DTP216zyf366915_2dsudo15moon__caddyfile9TokenKind3Eof__, _M0MP216zyf366915_2dsudo15moon__caddyfile4Span3new(line, col)));
  return new _M0TP216zyf366915_2dsudo15moon__caddyfile9LexResult(tokens, errors);
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile5parse(source) {
  const lex_res = _M0FP216zyf366915_2dsudo15moon__caddyfile3lex(source);
  const parser = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser3new(lex_res.tokens, lex_res.errors);
  let global_options = undefined;
  const snippets = new _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile7SnippetE([], 0);
  const sites = new _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile9SiteBlockE([], 0);
  _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser29skip__newlines__and__comments(parser);
  const _bind = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser4peek(parser).kind;
  if (_bind.$tag === 4) {
    const open = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser7advance(parser);
    const directives = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser18parse__block__body(parser, open.span);
    global_options = new _M0TP216zyf366915_2dsudo15moon__caddyfile13GlobalOptions(directives, open.span);
  }
  _L: while (true) {
    _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser29skip__newlines__and__comments(parser);
    const tok = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser4peek(parser);
    const _bind$2 = tok.kind;
    switch (_bind$2.$tag) {
      case 8: {
        break _L;
      }
      case 5: {
        _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser7advance(parser);
        _M0MPC15array5Array4pushGUssEE(parser.errors, new _M0TP216zyf366915_2dsudo15moon__caddyfile10ParseError("Unexpected closing brace `}` at top level", tok.span));
        continue _L;
      }
      case 4: {
        const open = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser7advance(parser);
        _M0MPC15array5Array4pushGUssEE(parser.errors, new _M0TP216zyf366915_2dsudo15moon__caddyfile10ParseError("Unexpected global options block `{` after site or snippet definitions", open.span));
        _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser18parse__block__body(parser, open.span);
        continue _L;
      }
    }
    const start_span = tok.span;
    const raw_headers = new _M0TPB5ArrayGsE([], 0);
    let expect_more_addr = false;
    let saw_lbrace = false;
    let lbrace_span = start_span;
    _L$2: while (true) {
      const cur = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser4peek(parser);
      _L$3: {
        _L$4: {
          const _bind$3 = cur.kind;
          switch (_bind$3.$tag) {
            case 4: {
              const open$2 = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser7advance(parser);
              saw_lbrace = true;
              lbrace_span = open$2.span;
              break _L$2;
            }
            case 7: {
              _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser7advance(parser);
              break;
            }
            case 6: {
              _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser7advance(parser);
              if (!expect_more_addr) {
                break _L$2;
              }
              break;
            }
            case 8: {
              break _L$4;
            }
            case 5: {
              break _L$4;
            }
            default: {
              const _bind$4 = _M0FP216zyf366915_2dsudo15moon__caddyfile11token__text(cur.kind);
              if (_bind$4 === undefined) {
                break _L$2;
              } else {
                const _Some = _bind$4;
                const _text = _Some;
                _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser7advance(parser);
                const _bind$5 = _M0FP216zyf366915_2dsudo15moon__caddyfile23split__comma__addresses(_text);
                const _parts = _bind$5._0;
                const _had_comma = _bind$5._1;
                const _bind$6 = _parts.len;
                const _bind$7 = _parts.buf;
                let _tmp = 0;
                while (true) {
                  const _ = _tmp;
                  if (_ < _bind$6) {
                    const part = _bind$7[_];
                    if (part.length > 0) {
                      _M0MPC15array5Array4pushGUssEE(raw_headers, part);
                    }
                    _tmp = _ + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                expect_more_addr = _had_comma;
              }
            }
          }
          break _L$3;
        }
        break;
      }
      continue;
    }
    if (raw_headers.len === 0) {
      continue;
    }
    if (raw_headers.len === 1 && saw_lbrace) {
      if (0 >= raw_headers.len) {
        $panic();
      }
      const _bind$3 = _M0FP216zyf366915_2dsudo15moon__caddyfile19is__snippet__header(raw_headers.buf[0]);
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _snippet_name = _Some;
        const directives = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser18parse__block__body(parser, lbrace_span);
        _M0MPC15array5Array4pushGUssEE(snippets, new _M0TP216zyf366915_2dsudo15moon__caddyfile7Snippet(_snippet_name, directives, start_span));
        continue;
      }
    }
    if (saw_lbrace) {
      const directives = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser18parse__block__body(parser, lbrace_span);
      _M0MPC15array5Array4pushGUssEE(sites, new _M0TP216zyf366915_2dsudo15moon__caddyfile9SiteBlock(raw_headers, directives, start_span));
    } else {
      const directives = new _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile9DirectiveE([], 0);
      _L$3: while (true) {
        _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser29skip__newlines__and__comments(parser);
        const _bind$3 = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser4peek(parser).kind;
        switch (_bind$3.$tag) {
          case 8: {
            break _L$3;
          }
          case 5: {
            const bad = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser7advance(parser);
            _M0MPC15array5Array4pushGUssEE(parser.errors, new _M0TP216zyf366915_2dsudo15moon__caddyfile10ParseError("Unexpected closing brace `}` in implicit site block", bad.span));
            break _L$3;
          }
          default: {
            const _bind$4 = _M0MP216zyf366915_2dsudo15moon__caddyfile6Parser16parse__directive(parser);
            if (_bind$4 === undefined) {
              break _L$3;
            } else {
              const _Some = _bind$4;
              const _d = _Some;
              _M0MPC15array5Array4pushGUssEE(directives, _d);
            }
          }
        }
        continue;
      }
      _M0MPC15array5Array4pushGUssEE(sites, new _M0TP216zyf366915_2dsudo15moon__caddyfile9SiteBlock(raw_headers, directives, start_span));
    }
    continue;
  }
  return new _M0TP216zyf366915_2dsudo15moon__caddyfile11ParseResult(new _M0TP216zyf366915_2dsudo15moon__caddyfile9Caddyfile(global_options, snippets, sites), parser.errors);
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile14needs__quoting(s) {
  if (s.length === 0) {
    return true;
  }
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 32 || (_decoded_char === 9 || (_decoded_char === 10 || (_decoded_char === 13 || (_decoded_char === 34 || _decoded_char === 35))))) {
        return true;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile20format__token__value(s) {
  if (!_M0FP216zyf366915_2dsudo15moon__caddyfile14needs__quoting(s)) {
    return s;
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          const _p = "\\\"";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 92: {
          const _p$2 = "\\\\";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 10: {
          const _p$3 = "\\n";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 9: {
          const _p$4 = "\\t";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 13: {
          const _p$5 = "\\r";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
  return buf.val;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile13write__indent(buf, depth) {
  let i = 0;
  while (true) {
    if (i < depth) {
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 9);
      i = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile17format__directive(buf, d, depth) {
  _M0FP216zyf366915_2dsudo15moon__caddyfile13write__indent(buf, depth);
  const _p = _M0FP216zyf366915_2dsudo15moon__caddyfile20format__token__value(d.name);
  buf.val = `${buf.val}${_p}`;
  const _bind = d.args;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const arg = _bind$3[_];
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
      const _p$2 = _M0FP216zyf366915_2dsudo15moon__caddyfile20format__token__value(arg);
      buf.val = `${buf.val}${_p$2}`;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (d.block.len > 0) {
    const _p$2 = " {\n";
    buf.val = `${buf.val}${_p$2}`;
    const _bind$4 = d.block;
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const child = _bind$6[_];
        _M0FP216zyf366915_2dsudo15moon__caddyfile17format__directive(buf, child, depth + 1 | 0);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP216zyf366915_2dsudo15moon__caddyfile13write__indent(buf, depth);
    const _p$3 = "}\n";
    buf.val = `${buf.val}${_p$3}`;
    return;
  } else {
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
    return;
  }
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile6format(cf) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let wrote_section = false;
  const _bind = cf.global_options;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _g = _Some;
    const _p = "{\n";
    buf.val = `${buf.val}${_p}`;
    const _bind$2 = _g.directives;
    const _bind$3 = _bind$2.len;
    const _bind$4 = _bind$2.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const d = _bind$4[_];
        _M0FP216zyf366915_2dsudo15moon__caddyfile17format__directive(buf, d, 1);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$2 = "}\n";
    buf.val = `${buf.val}${_p$2}`;
    wrote_section = true;
  }
  const _bind$2 = cf.snippets;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const sn = _bind$4[_];
      if (wrote_section) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 40);
      const _p = sn.name;
      buf.val = `${buf.val}${_p}`;
      const _p$2 = ") {\n";
      buf.val = `${buf.val}${_p$2}`;
      const _bind$5 = sn.directives;
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$6) {
          const d = _bind$7[_$2];
          _M0FP216zyf366915_2dsudo15moon__caddyfile17format__directive(buf, d, 1);
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$3 = "}\n";
      buf.val = `${buf.val}${_p$3}`;
      wrote_section = true;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$5 = cf.sites;
  const _bind$6 = _bind$5.len;
  const _bind$7 = _bind$5.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$6) {
      const site = _bind$7[_];
      if (wrote_section) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
      }
      let _tmp$3 = 0;
      while (true) {
        const idx = _tmp$3;
        if (idx < site.addresses.len) {
          if (idx > 0) {
            const _p = ", ";
            buf.val = `${buf.val}${_p}`;
          }
          const _bind$8 = site.addresses;
          if (idx < 0 || idx >= _bind$8.len) {
            $panic();
          }
          const _p = _bind$8.buf[idx];
          buf.val = `${buf.val}${_p}`;
          _tmp$3 = idx + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p = " {\n";
      buf.val = `${buf.val}${_p}`;
      const _bind$8 = site.directives;
      const _bind$9 = _bind$8.len;
      const _bind$10 = _bind$8.buf;
      let _tmp$4 = 0;
      while (true) {
        const _$2 = _tmp$4;
        if (_$2 < _bind$9) {
          const d = _bind$10[_$2];
          _M0FP216zyf366915_2dsudo15moon__caddyfile17format__directive(buf, d, 1);
          _tmp$4 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$2 = "}\n";
      buf.val = `${buf.val}${_p$2}`;
      wrote_section = true;
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile14format__source(source) {
  const res = _M0FP216zyf366915_2dsudo15moon__caddyfile5parse(source);
  return { _0: _M0FP216zyf366915_2dsudo15moon__caddyfile6format(res.caddyfile), _1: res.errors };
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile33extract__placeholders__from__text(text, span, out) {
  const chars = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(text);
  const n = chars.len;
  let i = 0;
  while (true) {
    if ((i + 2 | 0) < n) {
      let _tmp;
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] === 123) {
        const _bind$2 = i + 1 | 0;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        _tmp = chars.buf[_bind$2] === 36;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        let j = i + 2 | 0;
        while (true) {
          let _tmp$2;
          if (j < n) {
            const _bind$2 = j;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            _tmp$2 = chars.buf[_bind$2] !== 125;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            j = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        let _tmp$2;
        if (j < n) {
          const _bind$2 = j;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp$2 = chars.buf[_bind$2] === 125;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          const inner = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, i + 2 | 0, j);
          const inner_chars = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(inner);
          const colon = _M0FP216zyf366915_2dsudo15moon__caddyfile10find__char(inner_chars, 58, 0);
          if (colon >= 0) {
            const name = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(inner_chars, 0, colon);
            const def_val = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(inner_chars, colon + 1 | 0, inner_chars.len);
            if (name.length > 0) {
              _M0MPC15array5Array4pushGUssEE(out, new _M0TP216zyf366915_2dsudo15moon__caddyfile14EnvPlaceholder(name, def_val, span));
            }
          } else {
            if (inner.length > 0) {
              _M0MPC15array5Array4pushGUssEE(out, new _M0TP216zyf366915_2dsudo15moon__caddyfile14EnvPlaceholder(inner, undefined, span));
            }
          }
          i = j + 1 | 0;
          continue;
        }
      }
      i = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile28collect__env__in__directives(directives, out) {
  const _bind = directives.len;
  const _bind$2 = directives.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      _M0FP216zyf366915_2dsudo15moon__caddyfile33extract__placeholders__from__text(d.name, d.span, out);
      const _bind$3 = d.args;
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$4) {
          const a = _bind$5[_$2];
          _M0FP216zyf366915_2dsudo15moon__caddyfile33extract__placeholders__from__text(a, d.span, out);
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (d.block.len > 0) {
        _M0FP216zyf366915_2dsudo15moon__caddyfile28collect__env__in__directives(d.block, out);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile26extract__env__placeholders(cf) {
  const out = new _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile14EnvPlaceholderE([], 0);
  const _bind = cf.global_options;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _g = _Some;
    _M0FP216zyf366915_2dsudo15moon__caddyfile28collect__env__in__directives(_g.directives, out);
  }
  const _bind$2 = cf.snippets;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const sn = _bind$4[_];
      _M0FP216zyf366915_2dsudo15moon__caddyfile28collect__env__in__directives(sn.directives, out);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$5 = cf.sites;
  const _bind$6 = _bind$5.len;
  const _bind$7 = _bind$5.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$6) {
      const site = _bind$7[_];
      const _bind$8 = site.addresses;
      const _bind$9 = _bind$8.len;
      const _bind$10 = _bind$8.buf;
      let _tmp$3 = 0;
      while (true) {
        const _$2 = _tmp$3;
        if (_$2 < _bind$9) {
          const addr = _bind$10[_$2];
          _M0FP216zyf366915_2dsudo15moon__caddyfile33extract__placeholders__from__text(addr, site.span, out);
          _tmp$3 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP216zyf366915_2dsudo15moon__caddyfile28collect__env__in__directives(site.directives, out);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile20render__env__example(cf) {
  const refs = _M0FP216zyf366915_2dsudo15moon__caddyfile26extract__env__placeholders(cf);
  const seen = new _M0TPB5ArrayGsE([], 0);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "# Generated by moon_caddyfile\n";
  buf.val = `${buf.val}${_p}`;
  const _bind = refs.len;
  const _bind$2 = refs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const r = _bind$2[_];
      _L: {
        if (_M0FP216zyf366915_2dsudo15moon__caddyfile15stack__contains(seen, r.name)) {
          break _L;
        }
        _M0MPC15array5Array4pushGUssEE(seen, r.name);
        const _p$2 = r.name;
        buf.val = `${buf.val}${_p$2}`;
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 61);
        const _bind$3 = r.default_value;
        if (_bind$3 === undefined) {
        } else {
          const _Some = _bind$3;
          const _v = _Some;
          buf.val = `${buf.val}${_v}`;
        }
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile28audit__directives__recursive(directives, defined_matchers, findings) {
  const _bind = directives.len;
  const _bind$2 = directives.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      if (d.name === "file_server") {
        let has_browse = false;
        const _bind$3 = d.args;
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$4) {
            const a = _bind$5[_$2];
            if (a === "browse") {
              has_browse = true;
            }
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$6 = d.block;
        const _bind$7 = _bind$6.len;
        const _bind$8 = _bind$6.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$7) {
            const sub = _bind$8[_$2];
            if (sub.name === "browse") {
              has_browse = true;
            }
            _tmp$3 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (has_browse) {
          _M0MPC15array5Array4pushGUssEE(findings, new _M0TP216zyf366915_2dsudo15moon__caddyfile7Finding("CF006", 1, "`file_server browse` exposes directory listings publicly", "Remove `browse` unless public directory indexing is intentionally required.", d.span));
        }
      }
      if (d.name === "reverse_proxy") {
        let has_target = false;
        let start_idx;
        let _tmp$2;
        if (d.args.len > 0) {
          const _bind$3 = d.args;
          if (0 >= _bind$3.len) {
            $panic();
          }
          _tmp$2 = _M0FP216zyf366915_2dsudo15moon__caddyfile16is__matcher__arg(_bind$3.buf[0]);
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          start_idx = 1;
        } else {
          start_idx = 0;
        }
        if (d.args.len > start_idx) {
          has_target = true;
        }
        const _bind$3 = d.block;
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$4) {
            const sub = _bind$5[_$2];
            if (sub.name === "to" && sub.args.len > 0) {
              has_target = true;
            }
            _tmp$3 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (!has_target) {
          _M0MPC15array5Array4pushGUssEE(findings, new _M0TP216zyf366915_2dsudo15moon__caddyfile7Finding("CF008", 0, "`reverse_proxy` directive has no upstream target configured", "Specify at least one upstream address (e.g. `reverse_proxy localhost:8080`) or a `to` subdirective.", d.span));
        }
      }
      let _tmp$2;
      if (!_M0MPC16string6String11has__prefix(d.name, _M0FP216zyf366915_2dsudo15moon__caddyfile28audit__directives__recursiveN6recordS1942)) {
        let _tmp$3;
        if (d.args.len > 0) {
          const _bind$3 = d.args;
          if (0 >= _bind$3.len) {
            $panic();
          }
          _tmp$3 = _M0MPC16string6String11has__prefix(_bind$3.buf[0], _M0FP216zyf366915_2dsudo15moon__caddyfile28audit__directives__recursiveN6recordS1943);
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        const _bind$3 = d.args;
        if (0 >= _bind$3.len) {
          $panic();
        }
        const matcher_ref = _bind$3.buf[0];
        if (!_M0FP216zyf366915_2dsudo15moon__caddyfile15stack__contains(defined_matchers, matcher_ref)) {
          _M0MPC15array5Array4pushGUssEE(findings, new _M0TP216zyf366915_2dsudo15moon__caddyfile7Finding("CF009", 1, `Directive \`${d.name}\` references undefined named matcher \`${matcher_ref}\``, `Define \`${matcher_ref} { ... }\` in the same site block before referencing it.`, d.span));
        }
      }
      if (d.name === "basicauth" || d.name === "basic_auth") {
        const _bind$3 = d.block;
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$4) {
            const sub = _bind$5[_$2];
            if (sub.args.len >= 1) {
              const _bind$6 = sub.args;
              if (0 >= _bind$6.len) {
                $panic();
              }
              const val = _bind$6.buf[0];
              if (!_M0MPC16string6String11has__prefix(val, _M0FP216zyf366915_2dsudo15moon__caddyfile28audit__directives__recursiveN6recordS1944)) {
                _M0MPC15array5Array4pushGUssEE(findings, new _M0TP216zyf366915_2dsudo15moon__caddyfile7Finding("CF010", 1, `Hardcoded credential hash in \`${d.name}\` for user \`${sub.name}\``, "Use an environment placeholder such as `{$BASIC_AUTH_HASH}` instead of committing credentials.", sub.span));
              }
            }
            _tmp$3 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      if (d.name === "header" || d.name === "header_up") {
        let _tmp$3;
        if (d.args.len >= 2) {
          let _tmp$4;
          const _bind$3 = d.args;
          if (0 >= _bind$3.len) {
            $panic();
          }
          if (_M0FP216zyf366915_2dsudo15moon__caddyfile17str__contains__ci(_bind$3.buf[0], "authorization")) {
            const _bind$4 = d.args;
            if (1 >= _bind$4.len) {
              $panic();
            }
            _tmp$4 = !_M0MPC16string6String8contains(_bind$4.buf[1], _M0FP216zyf366915_2dsudo15moon__caddyfile28audit__directives__recursiveN6recordS1945);
          } else {
            _tmp$4 = false;
          }
          _tmp$3 = _tmp$4;
        } else {
          _tmp$3 = false;
        }
        if (_tmp$3) {
          _M0MPC15array5Array4pushGUssEE(findings, new _M0TP216zyf366915_2dsudo15moon__caddyfile7Finding("CF010", 1, "Potential hardcoded secret in `Authorization` header", "Inject tokens from environment variables via `{$API_TOKEN}`.", d.span));
        }
      }
      if (d.name === "tls_insecure_skip_verify") {
        _M0MPC15array5Array4pushGUssEE(findings, new _M0TP216zyf366915_2dsudo15moon__caddyfile7Finding("CF012", 1, "`tls_insecure_skip_verify` disables upstream TLS certificate validation", "Provide a trusted CA via `tls_trusted_ca_certs` instead of disabling certificate verification.", d.span));
      }
      if (d.block.len > 0) {
        _M0FP216zyf366915_2dsudo15moon__caddyfile28audit__directives__recursive(d.block, defined_matchers, findings);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile27collect__imported__snippets(directives, imported) {
  const _bind = directives.len;
  const _bind$2 = directives.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      if (d.name === "import" && d.args.len >= 1) {
        const _bind$3 = d.args;
        if (0 >= _bind$3.len) {
          $panic();
        }
        if (!_M0FP216zyf366915_2dsudo15moon__caddyfile15stack__contains(imported, _bind$3.buf[0])) {
          const _bind$4 = d.args;
          if (0 >= _bind$4.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGUssEE(imported, _bind$4.buf[0]);
        }
      }
      if (d.block.len > 0) {
        _M0FP216zyf366915_2dsudo15moon__caddyfile27collect__imported__snippets(d.block, imported);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile24collect__named__matchers(directives, defined) {
  const _bind = directives.len;
  const _bind$2 = directives.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      if (_M0MPC16string6String11has__prefix(d.name, _M0FP216zyf366915_2dsudo15moon__caddyfile24collect__named__matchersN6recordS1998)) {
        _M0MPC15array5Array4pushGUssEE(defined, d.name);
      }
      if (d.block.len > 0) {
        _M0FP216zyf366915_2dsudo15moon__caddyfile24collect__named__matchers(d.block, defined);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile23collect__used__matchers(directives, used) {
  const _bind = directives.len;
  const _bind$2 = directives.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      let _tmp$2;
      if (!_M0MPC16string6String11has__prefix(d.name, _M0FP216zyf366915_2dsudo15moon__caddyfile23collect__used__matchersN6recordS2006)) {
        let _tmp$3;
        if (d.args.len > 0) {
          const _bind$3 = d.args;
          if (0 >= _bind$3.len) {
            $panic();
          }
          _tmp$3 = _M0MPC16string6String11has__prefix(_bind$3.buf[0], _M0FP216zyf366915_2dsudo15moon__caddyfile23collect__used__matchersN6recordS2007);
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        const _bind$3 = d.args;
        if (0 >= _bind$3.len) {
          $panic();
        }
        if (!_M0FP216zyf366915_2dsudo15moon__caddyfile15stack__contains(used, _bind$3.buf[0])) {
          const _bind$4 = d.args;
          if (0 >= _bind$4.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGUssEE(used, _bind$4.buf[0]);
        }
      }
      if (d.block.len > 0) {
        _M0FP216zyf366915_2dsudo15moon__caddyfile23collect__used__matchers(d.block, used);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile18has__header__value(directives, key, expected_val) {
  const _bind = directives.len;
  const _bind$2 = directives.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      if (d.name === "header") {
        let _tmp$2;
        if (d.args.len >= 2) {
          let _tmp$3;
          const _bind$3 = d.args;
          if (0 >= _bind$3.len) {
            $panic();
          }
          if (_M0FP216zyf366915_2dsudo15moon__caddyfile17str__contains__ci(_bind$3.buf[0], key)) {
            const _bind$4 = d.args;
            if (1 >= _bind$4.len) {
              $panic();
            }
            _tmp$3 = _M0MPC16string6String9to__lower(_bind$4.buf[1]) === _M0MPC16string6String9to__lower(expected_val);
          } else {
            _tmp$3 = false;
          }
          _tmp$2 = _tmp$3;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          return true;
        }
        const _bind$3 = d.block;
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$4) {
            const sub = _bind$5[_$2];
            let _tmp$4;
            if (_M0FP216zyf366915_2dsudo15moon__caddyfile17str__contains__ci(sub.name, key)) {
              let _tmp$5;
              if (sub.args.len >= 1) {
                const _bind$6 = sub.args;
                if (0 >= _bind$6.len) {
                  $panic();
                }
                _tmp$5 = _M0MPC16string6String9to__lower(_bind$6.buf[0]) === _M0MPC16string6String9to__lower(expected_val);
              } else {
                _tmp$5 = false;
              }
              _tmp$4 = _tmp$5;
            } else {
              _tmp$4 = false;
            }
            if (_tmp$4) {
              return true;
            }
            _tmp$3 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      if (d.block.len > 0 && _M0FP216zyf366915_2dsudo15moon__caddyfile18has__header__value(d.block, key, expected_val)) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile19has__reverse__proxy(directives) {
  const _bind = directives.len;
  const _bind$2 = directives.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      if (d.name === "reverse_proxy") {
        return true;
      }
      if (d.block.len > 0 && _M0FP216zyf366915_2dsudo15moon__caddyfile19has__reverse__proxy(d.block)) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile5audit(cf) {
  const findings = new _M0TPB5ArrayGRP216zyf366915_2dsudo15moon__caddyfile7FindingE([], 0);
  const expansion = _M0FP216zyf366915_2dsudo15moon__caddyfile16expand__snippets(cf);
  const expanded_cf = expansion.caddyfile;
  const _bind = expansion.undefined_imports;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const item = _bind$3[_];
      const _name = item._0;
      const _span = item._1;
      _M0MPC15array5Array4pushGUssEE(findings, new _M0TP216zyf366915_2dsudo15moon__caddyfile7Finding("CF001", 0, `Undefined snippet \`${_name}\` referenced by \`import\``, `Define \`(${_name}) { ... }\` before importing it or verify the snippet name.`, _span));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = expansion.import_cycles;
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const item = _bind$6[_];
      const _cycle = item._0;
      const _span = item._1;
      const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      let _tmp$3 = 0;
      while (true) {
        const i = _tmp$3;
        if (i < _cycle.len) {
          if (i > 0) {
            const _p = " -> ";
            buf.val = `${buf.val}${_p}`;
          }
          if (i < 0 || i >= _cycle.len) {
            $panic();
          }
          const _p = _cycle.buf[i];
          buf.val = `${buf.val}${_p}`;
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGUssEE(findings, new _M0TP216zyf366915_2dsudo15moon__caddyfile7Finding("CF002", 0, `Circular snippet import detected: ${buf.val}`, "Break the recursive `import` chain between snippets.", _span));
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$7 = expanded_cf.global_options;
  if (_bind$7 === undefined) {
  } else {
    const _Some = _bind$7;
    const _g = _Some;
    const _bind$8 = _g.directives;
    const _bind$9 = _bind$8.len;
    const _bind$10 = _bind$8.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$9) {
        const d = _bind$10[_];
        let _tmp$4;
        if (d.name === "auto_https") {
          let _tmp$5;
          if (d.args.len > 0) {
            const _bind$11 = d.args;
            if (0 >= _bind$11.len) {
              $panic();
            }
            _tmp$5 = _bind$11.buf[0] === "off";
          } else {
            _tmp$5 = false;
          }
          _tmp$4 = _tmp$5;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          _M0MPC15array5Array4pushGUssEE(findings, new _M0TP216zyf366915_2dsudo15moon__caddyfile7Finding("CF004", 1, "`auto_https off` disables automatic TLS certificate management", "Only disable `auto_https` when TLS is terminated by an upstream load balancer.", d.span));
        }
        if (d.name === "admin" && d.args.len > 0) {
          const _bind$11 = d.args;
          if (0 >= _bind$11.len) {
            $panic();
          }
          const listen = _bind$11.buf[0];
          if (_M0MPC16string6String11has__prefix(listen, _M0FP216zyf366915_2dsudo15moon__caddyfile5auditN6recordS2041) || (_M0MPC16string6String11has__prefix(listen, _M0FP216zyf366915_2dsudo15moon__caddyfile5auditN6recordS2042) || _M0MPC16string6String11has__prefix(listen, _M0FP216zyf366915_2dsudo15moon__caddyfile5auditN6recordS2043))) {
            _M0MPC15array5Array4pushGUssEE(findings, new _M0TP216zyf366915_2dsudo15moon__caddyfile7Finding("CF015", 1, `Global \`admin ${listen}\` exposes the Caddy Admin API on all network interfaces`, "Bind `admin` to `localhost:2019` or disable it with `admin off` in production.", d.span));
          }
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const imported_snippets = new _M0TPB5ArrayGsE([], 0);
  const _bind$8 = cf.snippets;
  const _bind$9 = _bind$8.len;
  const _bind$10 = _bind$8.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$9) {
      const sn = _bind$10[_];
      _M0FP216zyf366915_2dsudo15moon__caddyfile27collect__imported__snippets(sn.directives, imported_snippets);
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$11 = cf.sites;
  const _bind$12 = _bind$11.len;
  const _bind$13 = _bind$11.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$12) {
      const site = _bind$13[_];
      _M0FP216zyf366915_2dsudo15moon__caddyfile27collect__imported__snippets(site.directives, imported_snippets);
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$14 = cf.snippets;
  const _bind$15 = _bind$14.len;
  const _bind$16 = _bind$14.buf;
  let _tmp$5 = 0;
  while (true) {
    const _ = _tmp$5;
    if (_ < _bind$15) {
      const sn = _bind$16[_];
      if (!_M0FP216zyf366915_2dsudo15moon__caddyfile15stack__contains(imported_snippets, sn.name)) {
        _M0MPC15array5Array4pushGUssEE(findings, new _M0TP216zyf366915_2dsudo15moon__caddyfile7Finding("CF016", 2, `Snippet \`(${sn.name})\` is defined but never imported`, `Remove unused snippets or reference it with \`import ${sn.name}\`.`, sn.span));
      }
      _tmp$5 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const seen_addresses = new _M0TPB5ArrayGsE([], 0);
  const _bind$17 = expanded_cf.sites;
  const _bind$18 = _bind$17.len;
  const _bind$19 = _bind$17.buf;
  let _tmp$6 = 0;
  while (true) {
    const _ = _tmp$6;
    if (_ < _bind$18) {
      const site = _bind$19[_];
      const _bind$20 = site.addresses;
      const _bind$21 = _bind$20.len;
      const _bind$22 = _bind$20.buf;
      let _tmp$7 = 0;
      while (true) {
        const _$2 = _tmp$7;
        if (_$2 < _bind$21) {
          const addr = _bind$22[_$2];
          if (_M0FP216zyf366915_2dsudo15moon__caddyfile15stack__contains(seen_addresses, addr)) {
            _M0MPC15array5Array4pushGUssEE(findings, new _M0TP216zyf366915_2dsudo15moon__caddyfile7Finding("CF003", 1, `Duplicate site address \`${addr}\` declared multiple times`, "Merge duplicate site blocks into a single block to avoid ambiguous routing.", site.span));
          } else {
            _M0MPC15array5Array4pushGUssEE(seen_addresses, addr);
          }
          _tmp$7 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let is_plain_http = false;
      let is_https_site = false;
      const _bind$23 = site.addresses;
      const _bind$24 = _bind$23.len;
      const _bind$25 = _bind$23.buf;
      let _tmp$8 = 0;
      while (true) {
        const _$2 = _tmp$8;
        if (_$2 < _bind$24) {
          const addr = _bind$25[_$2];
          const parsed = _M0FP216zyf366915_2dsudo15moon__caddyfile20parse__site__address(addr);
          if (parsed.scheme === "http") {
            is_plain_http = true;
          } else {
            let _tmp$9;
            if (parsed.scheme === "https") {
              let _tmp$10;
              const _p = parsed.host;
              const _p$2 = "localhost";
              if (!(_p === _p$2)) {
                const _p$3 = parsed.host;
                const _p$4 = "127.0.0.1";
                _tmp$10 = !(_p$3 === _p$4);
              } else {
                _tmp$10 = false;
              }
              _tmp$9 = _tmp$10;
            } else {
              _tmp$9 = false;
            }
            if (_tmp$9) {
              is_https_site = true;
            }
          }
          _tmp$8 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (is_plain_http && _M0FP216zyf366915_2dsudo15moon__caddyfile19has__reverse__proxy(site.directives)) {
        _M0MPC15array5Array4pushGUssEE(findings, new _M0TP216zyf366915_2dsudo15moon__caddyfile7Finding("CF005", 1, "Plain `http://` site exposes a `reverse_proxy` without TLS encryption", "Serve over HTTPS (remove `http://` or terminate TLS) for production traffic.", site.span));
      }
      if (is_https_site) {
        const missing = new _M0TPB5ArrayGsE([], 0);
        if (!_M0FP216zyf366915_2dsudo15moon__caddyfile17has__header__name(site.directives, "Strict-Transport-Security")) {
          _M0MPC15array5Array4pushGUssEE(missing, "Strict-Transport-Security");
        }
        if (!_M0FP216zyf366915_2dsudo15moon__caddyfile17has__header__name(site.directives, "X-Content-Type-Options")) {
          _M0MPC15array5Array4pushGUssEE(missing, "X-Content-Type-Options");
        }
        if (!_M0FP216zyf366915_2dsudo15moon__caddyfile17has__header__name(site.directives, "X-Frame-Options")) {
          _M0MPC15array5Array4pushGUssEE(missing, "X-Frame-Options");
        }
        if (missing.len > 0) {
          const mbuf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          let _tmp$9 = 0;
          while (true) {
            const i = _tmp$9;
            if (i < missing.len) {
              if (i > 0) {
                const _p = ", ";
                mbuf.val = `${mbuf.val}${_p}`;
              }
              if (i < 0 || i >= missing.len) {
                $panic();
              }
              const _p = missing.buf[i];
              mbuf.val = `${mbuf.val}${_p}`;
              _tmp$9 = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0MPC15array5Array4pushGUssEE(findings, new _M0TP216zyf366915_2dsudo15moon__caddyfile7Finding("CF007", 2, `HTTPS site is missing recommended security headers: ${mbuf.val}`, "Add a `header` block setting HSTS, `X-Content-Type-Options nosniff`, and `X-Frame-Options DENY`.", site.span));
        }
      }
      if (_M0FP216zyf366915_2dsudo15moon__caddyfile19has__wildcard__cors(site.directives) && _M0FP216zyf366915_2dsudo15moon__caddyfile18has__header__value(site.directives, "Access-Control-Allow-Credentials", "true")) {
        _M0MPC15array5Array4pushGUssEE(findings, new _M0TP216zyf366915_2dsudo15moon__caddyfile7Finding("CF011", 1, "Wildcard `Access-Control-Allow-Origin: *` combined with `Access-Control-Allow-Credentials: true`", "Specify explicit trusted origins instead of `*` when credentials are enabled.", site.span));
      }
      let catchall_handle_count = 0;
      const _bind$26 = site.directives;
      const _bind$27 = _bind$26.len;
      const _bind$28 = _bind$26.buf;
      let _tmp$9 = 0;
      while (true) {
        const _$2 = _tmp$9;
        if (_$2 < _bind$27) {
          const d = _bind$28[_$2];
          if (d.name === "handle" && d.args.len === 0) {
            catchall_handle_count = catchall_handle_count + 1 | 0;
            if (catchall_handle_count > 1) {
              _M0MPC15array5Array4pushGUssEE(findings, new _M0TP216zyf366915_2dsudo15moon__caddyfile7Finding("CF013", 1, "Multiple unconditional catch-all `handle` blocks in the same site; later block is shadowed", "Merge fallback logic into a single catch-all `handle` block.", d.span));
            }
          }
          _tmp$9 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const defined_matchers = new _M0TPB5ArrayGsE([], 0);
      _M0FP216zyf366915_2dsudo15moon__caddyfile24collect__named__matchers(site.directives, defined_matchers);
      const used_matchers = new _M0TPB5ArrayGsE([], 0);
      _M0FP216zyf366915_2dsudo15moon__caddyfile23collect__used__matchers(site.directives, used_matchers);
      const _bind$29 = site.directives;
      const _bind$30 = _bind$29.len;
      const _bind$31 = _bind$29.buf;
      let _tmp$10 = 0;
      while (true) {
        const _$2 = _tmp$10;
        if (_$2 < _bind$30) {
          const d = _bind$31[_$2];
          if (_M0MPC16string6String11has__prefix(d.name, _M0FP216zyf366915_2dsudo15moon__caddyfile5auditN6recordS2044) && !_M0FP216zyf366915_2dsudo15moon__caddyfile15stack__contains(used_matchers, d.name)) {
            _M0MPC15array5Array4pushGUssEE(findings, new _M0TP216zyf366915_2dsudo15moon__caddyfile7Finding("CF014", 2, `Named matcher \`${d.name}\` is declared but never referenced`, `Attach \`${d.name}\` to a directive or remove the unused matcher.`, d.span));
          }
          _tmp$10 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP216zyf366915_2dsudo15moon__caddyfile28audit__directives__recursive(site.directives, defined_matchers, findings);
      _tmp$6 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let error_count = 0;
  let warning_count = 0;
  let info_count = 0;
  const _bind$20 = findings.len;
  const _bind$21 = findings.buf;
  let _tmp$7 = 0;
  while (true) {
    const _ = _tmp$7;
    if (_ < _bind$20) {
      const f = _bind$21[_];
      const _bind$22 = f.severity;
      switch (_bind$22) {
        case 0: {
          error_count = error_count + 1 | 0;
          break;
        }
        case 1: {
          warning_count = warning_count + 1 | 0;
          break;
        }
        default: {
          info_count = info_count + 1 | 0;
        }
      }
      _tmp$7 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const upstreams = _M0FP216zyf366915_2dsudo15moon__caddyfile18extract__upstreams(cf);
  return new _M0TP216zyf366915_2dsudo15moon__caddyfile11AuditReport(findings, error_count, warning_count, info_count, cf.sites.len, cf.snippets.len, upstreams.len);
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile15cli__help__text() {
  return `moon_caddyfile v0.5.0 — Caddyfile parser, formatter, adapter, router & security auditor\n\nCommands:\n  fmt                                               Canonicalize Caddyfile\n  audit [--format text|json|md|sarif|html] [--fail-on never|error|warning] [--uri <path>]\n  adapt                                             Compile to Caddy v2 JSON\n  topology [--format mermaid|dot]                   Render upstream topology\n  env                                               Generate .env.example\n  explain --host <host> [--scheme https] [--method GET] [--path /]\n  help                                              Show this help\n`;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile13audit__source(source) {
  const parsed = _M0FP216zyf366915_2dsudo15moon__caddyfile5parse(source);
  return { _0: _M0FP216zyf366915_2dsudo15moon__caddyfile5audit(parsed.caddyfile), _1: parsed.errors };
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile27render__json__string__array(items) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < items.len) {
      if (i > 0) {
        const _p = ", ";
        buf.val = `${buf.val}${_p}`;
      }
      if (i < 0 || i >= items.len) {
        $panic();
      }
      const _p = _M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(items.buf[i]);
      buf.val = `${buf.val}${_p}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
  return buf.val;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile33directive__args__without__matcher(d) {
  let start;
  let _tmp;
  if (d.args.len > 0) {
    const _bind = d.args;
    if (0 >= _bind.len) {
      $panic();
    }
    _tmp = _M0FP216zyf366915_2dsudo15moon__caddyfile16is__matcher__arg(_bind.buf[0]);
  } else {
    _tmp = false;
  }
  if (_tmp) {
    start = 1;
  } else {
    start = 0;
  }
  const out = new _M0TPB5ArrayGsE([], 0);
  let _tmp$2 = start;
  while (true) {
    const i = _tmp$2;
    if (i < d.args.len) {
      const _bind = d.args;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUssEE(out, _bind.buf[i]);
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile15is__all__digits(s) {
  if (s.length === 0) {
    return false;
  }
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char < 48 || _decoded_char > 57) {
        return false;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile21render__matcher__json(d, all_site_directives) {
  let _tmp;
  if (d.args.len === 0) {
    _tmp = true;
  } else {
    const _bind = d.args;
    if (0 >= _bind.len) {
      $panic();
    }
    _tmp = !_M0FP216zyf366915_2dsudo15moon__caddyfile16is__matcher__arg(_bind.buf[0]);
  }
  if (_tmp) {
    return undefined;
  }
  const _bind = d.args;
  if (0 >= _bind.len) {
    $panic();
  }
  const m = _bind.buf[0];
  if (m === "*" || m === "/*") {
    return undefined;
  }
  if (_M0MPC16string6String11has__prefix(m, _M0FP216zyf366915_2dsudo15moon__caddyfile21render__matcher__jsonN6recordS2172)) {
    return `{\"path\": [${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(m)}]}`;
  }
  if (_M0MPC16string6String11has__prefix(m, _M0FP216zyf366915_2dsudo15moon__caddyfile21render__matcher__jsonN6recordS2173)) {
    const _bind$2 = _M0FP216zyf366915_2dsudo15moon__caddyfile20find__named__matcher(all_site_directives, m);
    if (_bind$2 === undefined) {
      return undefined;
    } else {
      const _Some = _bind$2;
      const _mdef = _Some;
      const parts = new _M0TPB5ArrayGsE([], 0);
      if (_mdef.args.len >= 2) {
        const _bind$3 = _mdef.args;
        if (0 >= _bind$3.len) {
          $panic();
        }
        const kind = _bind$3.buf[0];
        const vals = new _M0TPB5ArrayGsE([], 0);
        let _tmp$2 = 1;
        while (true) {
          const i = _tmp$2;
          if (i < _mdef.args.len) {
            const _bind$4 = _mdef.args;
            if (i < 0 || i >= _bind$4.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGUssEE(vals, _bind$4.buf[i]);
            _tmp$2 = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (kind === "path" || (kind === "method" || kind === "host")) {
          _M0MPC15array5Array4pushGUssEE(parts, `${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(kind)}: ${_M0FP216zyf366915_2dsudo15moon__caddyfile27render__json__string__array(vals)}`);
        } else {
          if (kind === "header" && vals.len >= 1) {
            let hval;
            if (vals.len >= 2) {
              if (1 >= vals.len) {
                $panic();
              }
              hval = vals.buf[1];
            } else {
              hval = "*";
            }
            if (0 >= vals.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGUssEE(parts, `\"header\": {${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(vals.buf[0])}: [${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(hval)}]}`);
          }
        }
      }
      const _bind$3 = _mdef.block;
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const cond = _bind$5[_];
          if (cond.name === "path" || (cond.name === "method" || cond.name === "host")) {
            _M0MPC15array5Array4pushGUssEE(parts, `${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(cond.name)}: ${_M0FP216zyf366915_2dsudo15moon__caddyfile27render__json__string__array(cond.args)}`);
          } else {
            if (cond.name === "header" && cond.args.len >= 1) {
              let hval;
              if (cond.args.len >= 2) {
                const _bind$6 = cond.args;
                if (1 >= _bind$6.len) {
                  $panic();
                }
                hval = _bind$6.buf[1];
              } else {
                hval = "*";
              }
              const _bind$6 = cond.args;
              if (0 >= _bind$6.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGUssEE(parts, `\"header\": {${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(_bind$6.buf[0])}: [${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(hval)}]}`);
            } else {
              if (cond.name === "query" && cond.args.len >= 1) {
                const qparts = new _M0TPB5ArrayGsE([], 0);
                const _bind$6 = cond.args;
                const _bind$7 = _bind$6.len;
                const _bind$8 = _bind$6.buf;
                let _tmp$3 = 0;
                while (true) {
                  const _$2 = _tmp$3;
                  if (_$2 < _bind$7) {
                    const kv = _bind$8[_$2];
                    const chars = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(kv);
                    const eq = _M0FP216zyf366915_2dsudo15moon__caddyfile10find__char(chars, 61, 0);
                    if (eq > 0) {
                      const k = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, 0, eq);
                      const v = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, eq + 1 | 0, chars.len);
                      _M0MPC15array5Array4pushGUssEE(qparts, `${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(k)}: [${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(v)}]`);
                    }
                    _tmp$3 = _$2 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                if (qparts.len > 0) {
                  const qbuf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  const _p = "\"query\": {";
                  qbuf.val = `${qbuf.val}${_p}`;
                  let _tmp$4 = 0;
                  while (true) {
                    const i = _tmp$4;
                    if (i < qparts.len) {
                      if (i > 0) {
                        const _p$2 = ", ";
                        qbuf.val = `${qbuf.val}${_p$2}`;
                      }
                      if (i < 0 || i >= qparts.len) {
                        $panic();
                      }
                      const _p$2 = qparts.buf[i];
                      qbuf.val = `${qbuf.val}${_p$2}`;
                      _tmp$4 = i + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  _M0IPB13StringBuilderPB6Logger11write__char(qbuf, 125);
                  _M0MPC15array5Array4pushGUssEE(parts, qbuf.val);
                }
              } else {
                if (cond.name === "not" && cond.args.len >= 2) {
                  const inner_vals = new _M0TPB5ArrayGsE([], 0);
                  let _tmp$3 = 1;
                  while (true) {
                    const i = _tmp$3;
                    if (i < cond.args.len) {
                      const _bind$6 = cond.args;
                      if (i < 0 || i >= _bind$6.len) {
                        $panic();
                      }
                      _M0MPC15array5Array4pushGUssEE(inner_vals, _bind$6.buf[i]);
                      _tmp$3 = i + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  const _bind$6 = cond.args;
                  if (0 >= _bind$6.len) {
                    $panic();
                  }
                  _M0MPC15array5Array4pushGUssEE(parts, `\"not\": [{${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(_bind$6.buf[0])}: ${_M0FP216zyf366915_2dsudo15moon__caddyfile27render__json__string__array(inner_vals)}}]`);
                }
              }
            }
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (parts.len === 0) {
        return undefined;
      }
      const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
      let _tmp$3 = 0;
      while (true) {
        const i = _tmp$3;
        if (i < parts.len) {
          if (i > 0) {
            const _p = ", ";
            buf.val = `${buf.val}${_p}`;
          }
          if (i < 0 || i >= parts.len) {
            $panic();
          }
          const _p = parts.buf[i];
          buf.val = `${buf.val}${_p}`;
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
      return buf.val;
    }
  }
  return undefined;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile27render__routes__array__json(directives, all_site_directives, order, preserve_source_order) {
  const ordered = preserve_source_order ? directives : _M0FP216zyf366915_2dsudo15moon__caddyfile30sort__directives__caddy__order(directives, all_site_directives, order);
  const routes = new _M0TPB5ArrayGsE([], 0);
  const _bind = ordered.len;
  const _bind$2 = ordered.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const d = _bind$2[_];
      _L: {
        if (_M0MPC16string6String11has__prefix(d.name, _M0FP216zyf366915_2dsudo15moon__caddyfile27render__routes__array__jsonN6recordS2221) || (d.name === "tls" || (d.name === "log" || d.name === "handle_errors"))) {
          break _L;
        }
        const _bind$3 = _M0FP216zyf366915_2dsudo15moon__caddyfile21render__handler__json(d, all_site_directives, order, 0);
        if (_bind$3 === undefined) {
        } else {
          const _Some = _bind$3;
          const _handler_json = _Some;
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
          const _bind$4 = _M0FP216zyf366915_2dsudo15moon__caddyfile21render__matcher__json(d, all_site_directives);
          if (_bind$4 === undefined) {
          } else {
            const _Some$2 = _bind$4;
            const _m_json = _Some$2;
            const _p = `\"match\": [${_m_json}], `;
            buf.val = `${buf.val}${_p}`;
          }
          const _p = `\"handle\": [${_handler_json}]}`;
          buf.val = `${buf.val}${_p}`;
          _M0MPC15array5Array4pushGUssEE(routes, buf.val);
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return routes;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile21render__handler__json(d, all_site_directives, order, handle_group_id) {
  const args = _M0FP216zyf366915_2dsudo15moon__caddyfile33directive__args__without__matcher(d);
  if (d.name === "reverse_proxy") {
    const upstreams = new _M0TPB5ArrayGsE([], 0);
    const _bind = args.len;
    const _bind$2 = args.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const a = _bind$2[_];
        _M0MPC15array5Array4pushGUssEE(upstreams, a);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$3 = d.block;
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const sub = _bind$5[_];
        if (sub.name === "to") {
          const _bind$6 = sub.args;
          const _bind$7 = _bind$6.len;
          const _bind$8 = _bind$6.buf;
          let _tmp$3 = 0;
          while (true) {
            const _$2 = _tmp$3;
            if (_$2 < _bind$7) {
              const a = _bind$8[_$2];
              _M0MPC15array5Array4pushGUssEE(upstreams, a);
              _tmp$3 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"handler\": \"reverse_proxy\", \"upstreams\": [";
    buf.val = `${buf.val}${_p}`;
    let _tmp$3 = 0;
    while (true) {
      const i = _tmp$3;
      if (i < upstreams.len) {
        if (i > 0) {
          const _p$2 = ", ";
          buf.val = `${buf.val}${_p$2}`;
        }
        if (i < 0 || i >= upstreams.len) {
          $panic();
        }
        const _p$2 = `{\"dial\": ${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(upstreams.buf[i])}}`;
        buf.val = `${buf.val}${_p$2}`;
        _tmp$3 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$2 = "]}";
    buf.val = `${buf.val}${_p$2}`;
    return buf.val;
  }
  if (d.name === "file_server") {
    let browse = false;
    const _bind = args.len;
    const _bind$2 = args.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const a = _bind$2[_];
        if (a === "browse") {
          browse = true;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$3 = d.block;
    const _bind$4 = _bind$3.len;
    const _bind$5 = _bind$3.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const sub = _bind$5[_];
        if (sub.name === "browse") {
          browse = true;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (browse) {
      return _M0FP216zyf366915_2dsudo15moon__caddyfile21render__handler__jsonN6constrS2241;
    }
    return _M0FP216zyf366915_2dsudo15moon__caddyfile21render__handler__jsonN6constrS2242;
  }
  if (d.name === "respond") {
    let body = "";
    let status = "200";
    if (args.len === 1) {
      if (0 >= args.len) {
        $panic();
      }
      if (_M0FP216zyf366915_2dsudo15moon__caddyfile15is__all__digits(args.buf[0])) {
        if (0 >= args.len) {
          $panic();
        }
        status = args.buf[0];
      } else {
        if (0 >= args.len) {
          $panic();
        }
        body = args.buf[0];
      }
    } else {
      if (args.len >= 2) {
        if (0 >= args.len) {
          $panic();
        }
        body = args.buf[0];
        if (1 >= args.len) {
          $panic();
        }
        if (_M0FP216zyf366915_2dsudo15moon__caddyfile15is__all__digits(args.buf[1])) {
          if (1 >= args.len) {
            $panic();
          }
          status = args.buf[1];
        }
      }
    }
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"handler\": \"static_response\", \"status_code\": ";
    buf.val = `${buf.val}${_p}`;
    const _p$2 = status;
    buf.val = `${buf.val}${_p$2}`;
    if (body.length > 0) {
      const _p$3 = `, \"body\": ${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(body)}`;
      buf.val = `${buf.val}${_p$3}`;
    }
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
    return buf.val;
  }
  if (d.name === "redir" && args.len >= 1) {
    if (0 >= args.len) {
      $panic();
    }
    const target = args.buf[0];
    let status;
    let _tmp;
    if (args.len >= 2) {
      if (1 >= args.len) {
        $panic();
      }
      _tmp = _M0FP216zyf366915_2dsudo15moon__caddyfile15is__all__digits(args.buf[1]);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      if (1 >= args.len) {
        $panic();
      }
      status = args.buf[1];
    } else {
      let _tmp$2;
      if (args.len >= 2) {
        if (1 >= args.len) {
          $panic();
        }
        _tmp$2 = args.buf[1] === "permanent";
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        status = "301";
      } else {
        status = "302";
      }
    }
    return `{\"handler\": \"static_response\", \"status_code\": ${status}, \"headers\": {\"Location\": [${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(target)}]}}`;
  }
  if (d.name === "header") {
    const pairs = new _M0TPB5ArrayGUssEE([], 0);
    if (args.len >= 2) {
      if (0 >= args.len) {
        $panic();
      }
      const _tmp = args.buf[0];
      if (1 >= args.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUssEE(pairs, { _0: _tmp, _1: args.buf[1] });
    }
    const _bind = d.block;
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const sub = _bind$3[_];
        if (sub.args.len >= 1) {
          const _tmp$2 = sub.name;
          const _bind$4 = sub.args;
          if (0 >= _bind$4.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGUssEE(pairs, { _0: _tmp$2, _1: _bind$4.buf[0] });
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (pairs.len === 0) {
      return undefined;
    }
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"handler\": \"headers\", \"response\": {\"set\": {";
    buf.val = `${buf.val}${_p}`;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < pairs.len) {
        if (i > 0) {
          const _p$2 = ", ";
          buf.val = `${buf.val}${_p$2}`;
        }
        if (i < 0 || i >= pairs.len) {
          $panic();
        }
        const _tmp$3 = _M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(pairs.buf[i]._0);
        if (i < 0 || i >= pairs.len) {
          $panic();
        }
        const _p$2 = `${_tmp$3}: [${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(pairs.buf[i]._1)}]`;
        buf.val = `${buf.val}${_p$2}`;
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$2 = "}}}";
    buf.val = `${buf.val}${_p$2}`;
    return buf.val;
  }
  if (d.name === "encode" && args.len >= 1) {
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"handler\": \"encode\", \"encodings\": {";
    buf.val = `${buf.val}${_p}`;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < args.len) {
        if (i > 0) {
          const _p$2 = ", ";
          buf.val = `${buf.val}${_p$2}`;
        }
        if (i < 0 || i >= args.len) {
          $panic();
        }
        const _p$2 = `${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(args.buf[i])}: {}`;
        buf.val = `${buf.val}${_p$2}`;
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$2 = "}}";
    buf.val = `${buf.val}${_p$2}`;
    return buf.val;
  }
  if (d.name === "rewrite" && args.len >= 1) {
    if (0 >= args.len) {
      $panic();
    }
    return `{\"handler\": \"rewrite\", \"uri\": ${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(args.buf[0])}}`;
  }
  let _tmp;
  if (d.name === "uri") {
    let _tmp$2;
    if (args.len >= 2) {
      if (0 >= args.len) {
        $panic();
      }
      _tmp$2 = args.buf[0] === "strip_prefix";
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (1 >= args.len) {
      $panic();
    }
    return `{\"handler\": \"rewrite\", \"strip_path_prefix\": ${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(args.buf[1])}}`;
  }
  if (d.name === "root" && args.len >= 1) {
    if (0 >= args.len) {
      $panic();
    }
    return `{\"handler\": \"vars\", \"root\": ${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(args.buf[0])}}`;
  }
  if (d.name === "handle" || (d.name === "handle_path" || d.name === "route")) {
    const preserve = d.name === "route";
    const inner_routes = _M0FP216zyf366915_2dsudo15moon__caddyfile27render__routes__array__json(d.block, all_site_directives, order, preserve);
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"handler\": \"subroute\"";
    buf.val = `${buf.val}${_p}`;
    if (d.name === "handle" || d.name === "handle_path") {
      const _p$2 = `, \"group\": \"group${_M0MPC13int3Int18to__string_2einner(handle_group_id, 10)}\"`;
      buf.val = `${buf.val}${_p$2}`;
    }
    const _p$2 = ", \"routes\": [";
    buf.val = `${buf.val}${_p$2}`;
    let wrote = false;
    let _tmp$2;
    if (d.name === "handle_path") {
      let _tmp$3;
      if (d.args.len > 0) {
        const _bind = d.args;
        if (0 >= _bind.len) {
          $panic();
        }
        _tmp$3 = _M0MPC16string6String11has__prefix(_bind.buf[0], _M0FP216zyf366915_2dsudo15moon__caddyfile21render__handler__jsonN6recordS2243);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      const _bind = d.args;
      if (0 >= _bind.len) {
        $panic();
      }
      let prefix = _bind.buf[0];
      if (_M0MPC16string6String11has__suffix(prefix, _M0FP216zyf366915_2dsudo15moon__caddyfile21render__handler__jsonN6recordS2244)) {
        const chars = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(prefix);
        prefix = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, 0, chars.len - 2 | 0);
      } else {
        if (_M0MPC16string6String11has__suffix(prefix, _M0FP216zyf366915_2dsudo15moon__caddyfile21render__handler__jsonN6recordS2245)) {
          const chars = _M0FP216zyf366915_2dsudo15moon__caddyfile9chars__of(prefix);
          prefix = _M0FP216zyf366915_2dsudo15moon__caddyfile17slice__to__string(chars, 0, chars.len - 1 | 0);
        }
      }
      if (prefix.length > 0) {
        const _p$3 = `{\"handle\": [{\"handler\": \"rewrite\", \"strip_path_prefix\": ${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(prefix)}}]}`;
        buf.val = `${buf.val}${_p$3}`;
        wrote = true;
      }
    }
    const _bind = inner_routes.len;
    const _bind$2 = inner_routes.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind) {
        const r = _bind$2[_];
        if (wrote) {
          const _p$3 = ", ";
          buf.val = `${buf.val}${_p$3}`;
        }
        buf.val = `${buf.val}${r}`;
        wrote = true;
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$3 = "]}";
    buf.val = `${buf.val}${_p$3}`;
    return buf.val;
  }
  return undefined;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile19write__json__indent(buf, depth) {
  let i = 0;
  while (true) {
    if (i < depth) {
      const _p = "  ";
      buf.val = `${buf.val}${_p}`;
      i = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile15to__caddy__json(cf) {
  const expanded = _M0FP216zyf366915_2dsudo15moon__caddyfile16expand__snippets(cf).caddyfile;
  const order = _M0FP216zyf366915_2dsudo15moon__caddyfile16directive__order(expanded);
  let admin_disabled = false;
  let admin_listen = "";
  let auto_https_off = false;
  let global_email = "";
  const _bind = expanded.global_options;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _g = _Some;
    const _bind$2 = _g.directives;
    const _bind$3 = _bind$2.len;
    const _bind$4 = _bind$2.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const d = _bind$4[_];
        if (d.name === "admin" && d.args.len >= 1) {
          const _bind$5 = d.args;
          if (0 >= _bind$5.len) {
            $panic();
          }
          if (_bind$5.buf[0] === "off") {
            admin_disabled = true;
          } else {
            const _bind$6 = d.args;
            if (0 >= _bind$6.len) {
              $panic();
            }
            admin_listen = _bind$6.buf[0];
          }
        } else {
          let _tmp$2;
          if (d.name === "auto_https") {
            let _tmp$3;
            if (d.args.len >= 1) {
              const _bind$5 = d.args;
              if (0 >= _bind$5.len) {
                $panic();
              }
              _tmp$3 = _bind$5.buf[0] === "off";
            } else {
              _tmp$3 = false;
            }
            _tmp$2 = _tmp$3;
          } else {
            _tmp$2 = false;
          }
          if (_tmp$2) {
            auto_https_off = true;
          } else {
            if (d.name === "email" && d.args.len >= 1) {
              const _bind$5 = d.args;
              if (0 >= _bind$5.len) {
                $panic();
              }
              global_email = _bind$5.buf[0];
            }
          }
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const server_ports = new _M0TPB5ArrayGsE([], 0);
  const server_routes = new _M0TPB5ArrayGRPB5ArrayGsEE([], 0);
  const _bind$2 = expanded.sites;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const site = _bind$4[_];
      const hosts = new _M0TPB5ArrayGsE([], 0);
      let listen_port = "443";
      if (site.addresses.len > 0) {
        const _bind$5 = site.addresses;
        if (0 >= _bind$5.len) {
          $panic();
        }
        const first_addr = _M0FP216zyf366915_2dsudo15moon__caddyfile20parse__site__address(_bind$5.buf[0]);
        listen_port = _M0FP216zyf366915_2dsudo15moon__caddyfile15effective__port(first_addr.scheme, first_addr.port);
      }
      const _bind$5 = site.addresses;
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$6) {
          const raw = _bind$7[_$2];
          const parsed = _M0FP216zyf366915_2dsudo15moon__caddyfile20parse__site__address(raw);
          if (parsed.host.length > 0 && !_M0FP216zyf366915_2dsudo15moon__caddyfile15stack__contains(hosts, parsed.host)) {
            _M0MPC15array5Array4pushGUssEE(hosts, parsed.host);
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const inner_routes = _M0FP216zyf366915_2dsudo15moon__caddyfile27render__routes__array__json(site.directives, site.directives, order, false);
      const route_buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0IPB13StringBuilderPB6Logger11write__char(route_buf, 123);
      if (hosts.len > 0) {
        const _p = `\"match\": [{\"host\": ${_M0FP216zyf366915_2dsudo15moon__caddyfile27render__json__string__array(hosts)}}], `;
        route_buf.val = `${route_buf.val}${_p}`;
      }
      const _p = "\"handle\": [{\"handler\": \"subroute\", \"routes\": [";
      route_buf.val = `${route_buf.val}${_p}`;
      let _tmp$3 = 0;
      while (true) {
        const i = _tmp$3;
        if (i < inner_routes.len) {
          if (i > 0) {
            const _p$2 = ", ";
            route_buf.val = `${route_buf.val}${_p$2}`;
          }
          if (i < 0 || i >= inner_routes.len) {
            $panic();
          }
          const _p$2 = inner_routes.buf[i];
          route_buf.val = `${route_buf.val}${_p$2}`;
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$2 = "]}]";
      route_buf.val = `${route_buf.val}${_p$2}`;
      if (hosts.len > 0) {
        const _p$3 = ", \"terminal\": true";
        route_buf.val = `${route_buf.val}${_p$3}`;
      }
      _M0IPB13StringBuilderPB6Logger11write__char(route_buf, 125);
      const site_route_json = route_buf.val;
      const listen_key = `:${listen_port}`;
      let found_idx = -1;
      let _tmp$4 = 0;
      while (true) {
        const i = _tmp$4;
        if (i < server_ports.len) {
          if (i < 0 || i >= server_ports.len) {
            $panic();
          }
          if (server_ports.buf[i] === listen_key) {
            found_idx = i;
            break;
          }
          _tmp$4 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (found_idx >= 0) {
        const _bind$8 = found_idx;
        if (_bind$8 < 0 || _bind$8 >= server_routes.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGUssEE(server_routes.buf[_bind$8], site_route_json);
      } else {
        _M0MPC15array5Array4pushGUssEE(server_ports, listen_key);
        _M0MPC15array5Array4pushGUssEE(server_routes, new _M0TPB5ArrayGsE([site_route_json], 1));
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\n";
  buf.val = `${buf.val}${_p}`;
  if (admin_disabled) {
    _M0FP216zyf366915_2dsudo15moon__caddyfile19write__json__indent(buf, 1);
    const _p$2 = "\"admin\": {\"disabled\": true},\n";
    buf.val = `${buf.val}${_p$2}`;
  } else {
    if (admin_listen.length > 0) {
      _M0FP216zyf366915_2dsudo15moon__caddyfile19write__json__indent(buf, 1);
      const _p$2 = `\"admin\": {\"listen\": ${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(admin_listen)}},\n`;
      buf.val = `${buf.val}${_p$2}`;
    }
  }
  _M0FP216zyf366915_2dsudo15moon__caddyfile19write__json__indent(buf, 1);
  const _p$2 = "\"apps\": {\n";
  buf.val = `${buf.val}${_p$2}`;
  _M0FP216zyf366915_2dsudo15moon__caddyfile19write__json__indent(buf, 2);
  const _p$3 = "\"http\": {\n";
  buf.val = `${buf.val}${_p$3}`;
  _M0FP216zyf366915_2dsudo15moon__caddyfile19write__json__indent(buf, 3);
  const _p$4 = "\"servers\": {\n";
  buf.val = `${buf.val}${_p$4}`;
  let _tmp$2 = 0;
  while (true) {
    const s_idx = _tmp$2;
    if (s_idx < server_ports.len) {
      _M0FP216zyf366915_2dsudo15moon__caddyfile19write__json__indent(buf, 4);
      const _p$5 = `\"srv${_M0MPC13int3Int18to__string_2einner(s_idx, 10)}\": {\n`;
      buf.val = `${buf.val}${_p$5}`;
      _M0FP216zyf366915_2dsudo15moon__caddyfile19write__json__indent(buf, 5);
      if (s_idx < 0 || s_idx >= server_ports.len) {
        $panic();
      }
      const _p$6 = `\"listen\": [${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(server_ports.buf[s_idx])}],\n`;
      buf.val = `${buf.val}${_p$6}`;
      if (auto_https_off) {
        _M0FP216zyf366915_2dsudo15moon__caddyfile19write__json__indent(buf, 5);
        const _p$7 = "\"automatic_https\": {\"disable\": true},\n";
        buf.val = `${buf.val}${_p$7}`;
      }
      _M0FP216zyf366915_2dsudo15moon__caddyfile19write__json__indent(buf, 5);
      const _p$7 = "\"routes\": [\n";
      buf.val = `${buf.val}${_p$7}`;
      if (s_idx < 0 || s_idx >= server_routes.len) {
        $panic();
      }
      const routes = server_routes.buf[s_idx];
      let _tmp$3 = 0;
      while (true) {
        const r_idx = _tmp$3;
        if (r_idx < routes.len) {
          _M0FP216zyf366915_2dsudo15moon__caddyfile19write__json__indent(buf, 6);
          if (r_idx < 0 || r_idx >= routes.len) {
            $panic();
          }
          const _p$8 = routes.buf[r_idx];
          buf.val = `${buf.val}${_p$8}`;
          if ((r_idx + 1 | 0) < routes.len) {
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
          _tmp$3 = r_idx + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP216zyf366915_2dsudo15moon__caddyfile19write__json__indent(buf, 5);
      const _p$8 = "]\n";
      buf.val = `${buf.val}${_p$8}`;
      _M0FP216zyf366915_2dsudo15moon__caddyfile19write__json__indent(buf, 4);
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
      if ((s_idx + 1 | 0) < server_ports.len) {
        _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
      _tmp$2 = s_idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP216zyf366915_2dsudo15moon__caddyfile19write__json__indent(buf, 3);
  const _p$5 = "}\n";
  buf.val = `${buf.val}${_p$5}`;
  _M0FP216zyf366915_2dsudo15moon__caddyfile19write__json__indent(buf, 2);
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
  if (global_email.length > 0) {
    const _p$6 = ",\n";
    buf.val = `${buf.val}${_p$6}`;
    _M0FP216zyf366915_2dsudo15moon__caddyfile19write__json__indent(buf, 2);
    const _p$7 = `\"tls\": {\"automation\": {\"policies\": [{\"issuers\": [{\"module\": \"acme\", \"email\": ${_M0FP216zyf366915_2dsudo15moon__caddyfile12json__escape(global_email)}}]}]}}\n`;
    buf.val = `${buf.val}${_p$7}`;
  } else {
    _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
  }
  _M0FP216zyf366915_2dsudo15moon__caddyfile19write__json__indent(buf, 1);
  const _p$6 = "}\n}\n";
  buf.val = `${buf.val}${_p$6}`;
  return buf.val;
}
function _M0FP216zyf366915_2dsudo15moon__caddyfile20run__cli__on__source(cmd, source) {
  switch (cmd.$tag) {
    case 6: {
      return new _M0TP216zyf366915_2dsudo15moon__caddyfile9CliOutput(0, _M0FP216zyf366915_2dsudo15moon__caddyfile15cli__help__text());
    }
    case 0: {
      const _bind = _M0FP216zyf366915_2dsudo15moon__caddyfile14format__source(source);
      const _formatted = _bind._0;
      const _errors = _bind._1;
      const code = _errors.len > 0 ? 2 : 0;
      return new _M0TP216zyf366915_2dsudo15moon__caddyfile9CliOutput(code, _formatted);
    }
    case 2: {
      const parsed = _M0FP216zyf366915_2dsudo15moon__caddyfile5parse(source);
      const code$2 = parsed.errors.len > 0 ? 2 : 0;
      return new _M0TP216zyf366915_2dsudo15moon__caddyfile9CliOutput(code$2, _M0FP216zyf366915_2dsudo15moon__caddyfile15to__caddy__json(parsed.caddyfile));
    }
    case 3: {
      const _Topology = cmd;
      const _fmt = _Topology._0;
      const parsed$2 = _M0FP216zyf366915_2dsudo15moon__caddyfile5parse(source);
      let out;
      if (_fmt === 0) {
        out = _M0FP216zyf366915_2dsudo15moon__caddyfile15render__mermaid(parsed$2.caddyfile);
      } else {
        out = _M0FP216zyf366915_2dsudo15moon__caddyfile11render__dot(parsed$2.caddyfile);
      }
      return new _M0TP216zyf366915_2dsudo15moon__caddyfile9CliOutput(0, out);
    }
    case 4: {
      const parsed$3 = _M0FP216zyf366915_2dsudo15moon__caddyfile5parse(source);
      return new _M0TP216zyf366915_2dsudo15moon__caddyfile9CliOutput(0, _M0FP216zyf366915_2dsudo15moon__caddyfile20render__env__example(parsed$3.caddyfile));
    }
    case 5: {
      const _Explain = cmd;
      const _scheme = _Explain._0;
      const _host = _Explain._1;
      const _method_name = _Explain._2;
      const _path = _Explain._3;
      const parsed$4 = _M0FP216zyf366915_2dsudo15moon__caddyfile5parse(source);
      const req = _M0MP216zyf366915_2dsudo15moon__caddyfile14RequestContext3new(_scheme, _host, undefined, _method_name, _path, undefined);
      const exp = _M0FP216zyf366915_2dsudo15moon__caddyfile14explain__route(parsed$4.caddyfile, req);
      const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _bind$2 = exp.matched_site;
      if (_bind$2 === undefined) {
        const _p = "site: <none>\n";
        buf.val = `${buf.val}${_p}`;
      } else {
        const _Some = _bind$2;
        const _s = _Some;
        const _p = `site: ${_s}\n`;
        buf.val = `${buf.val}${_p}`;
      }
      const _bind$3 = exp.matched_handler;
      if (_bind$3 === undefined) {
        const _p = "handler: <none>\n";
        buf.val = `${buf.val}${_p}`;
      } else {
        const _Some = _bind$3;
        const _h = _Some;
        const _p = `handler: ${_h}\n`;
        buf.val = `${buf.val}${_p}`;
      }
      const _bind$4 = exp.trace;
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$5) {
          const step = _bind$6[_];
          const tag = step.matched ? "MATCH" : "SKIP ";
          const _p = `  [${tag}] ${step.subject} — ${step.detail} (L${_M0MPC13int3Int18to__string_2einner(step.span.line, 10)})\n`;
          buf.val = `${buf.val}${_p}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$7 = exp.matched_handler;
      const code$3 = _bind$7 === undefined ? 1 : 0;
      return new _M0TP216zyf366915_2dsudo15moon__caddyfile9CliOutput(code$3, buf.val);
    }
    default: {
      const _Audit = cmd;
      const _fmt$2 = _Audit._0;
      const _fail_on = _Audit._1;
      const _uri = _Audit._2;
      const _bind$8 = _M0FP216zyf366915_2dsudo15moon__caddyfile13audit__source(source);
      const _report = _bind$8._0;
      const _parse_errors = _bind$8._1;
      let rendered;
      switch (_fmt$2) {
        case 0: {
          rendered = _M0FP216zyf366915_2dsudo15moon__caddyfile12render__text(_report);
          break;
        }
        case 1: {
          rendered = _M0FP216zyf366915_2dsudo15moon__caddyfile12render__json(_report);
          break;
        }
        case 2: {
          rendered = _M0FP216zyf366915_2dsudo15moon__caddyfile16render__markdown(_report);
          break;
        }
        case 3: {
          rendered = _M0FP216zyf366915_2dsudo15moon__caddyfile21render__sarif_2einner(_report, _uri);
          break;
        }
        default: {
          rendered = _M0FP216zyf366915_2dsudo15moon__caddyfile12render__html(_report);
        }
      }
      let exit_code;
      if (_parse_errors.len > 0) {
        exit_code = 2;
      } else {
        switch (_fail_on) {
          case 0: {
            exit_code = 0;
            break;
          }
          case 1: {
            exit_code = _report.error_count > 0 ? 1 : 0;
            break;
          }
          default: {
            exit_code = _report.error_count > 0 || _report.warning_count > 0 ? 1 : 0;
          }
        }
      }
      return new _M0TP216zyf366915_2dsudo15moon__caddyfile9CliOutput(exit_code, rendered);
    }
  }
}
function _M0FP416zyf366915_2dsudo15moon__caddyfile3cmd3web14fmt__caddyfile(source) {
  const _bind = _M0FP216zyf366915_2dsudo15moon__caddyfile14format__source(source);
  const _formatted = _bind._0;
  const _errors = _bind._1;
  if (_errors.len > 0) {
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "# Parse errors:\n";
    buf.val = `${buf.val}${_p}`;
    const _bind$2 = _errors.len;
    const _bind$3 = _errors.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const e = _bind$3[_];
        const _p$2 = `# L${_M0MPC13int3Int18to__string_2einner(e.span.line, 10)}:${_M0MPC13int3Int18to__string_2einner(e.span.col, 10)} ${e.message}\n`;
        buf.val = `${buf.val}${_p$2}`;
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    buf.val = `${buf.val}${_formatted}`;
    return buf.val;
  } else {
    return _formatted;
  }
}
function _M0FP416zyf366915_2dsudo15moon__caddyfile3cmd3web16audit__caddyfile(source, format) {
  const _bind = _M0FP216zyf366915_2dsudo15moon__caddyfile13audit__source(source);
  const _report = _bind._0;
  _L: {
    switch (format) {
      case "json": {
        return _M0FP216zyf366915_2dsudo15moon__caddyfile12render__json(_report);
      }
      case "markdown": {
        break _L;
      }
      case "md": {
        break _L;
      }
      case "sarif": {
        return _M0FP216zyf366915_2dsudo15moon__caddyfile21render__sarif_2einner(_report, "Caddyfile");
      }
      case "html": {
        return _M0FP216zyf366915_2dsudo15moon__caddyfile12render__html(_report);
      }
      default: {
        return _M0FP216zyf366915_2dsudo15moon__caddyfile12render__text(_report);
      }
    }
  }
  return _M0FP216zyf366915_2dsudo15moon__caddyfile16render__markdown(_report);
}
function _M0FP416zyf366915_2dsudo15moon__caddyfile3cmd3web16adapt__caddyfile(source) {
  const parsed = _M0FP216zyf366915_2dsudo15moon__caddyfile5parse(source);
  return _M0FP216zyf366915_2dsudo15moon__caddyfile15to__caddy__json(parsed.caddyfile);
}
function _M0FP416zyf366915_2dsudo15moon__caddyfile3cmd3web19topology__caddyfile(source, format) {
  const parsed = _M0FP216zyf366915_2dsudo15moon__caddyfile5parse(source);
  if (format === "dot") {
    return _M0FP216zyf366915_2dsudo15moon__caddyfile11render__dot(parsed.caddyfile);
  } else {
    return _M0FP216zyf366915_2dsudo15moon__caddyfile15render__mermaid(parsed.caddyfile);
  }
}
function _M0FP416zyf366915_2dsudo15moon__caddyfile3cmd3web23env__example__caddyfile(source) {
  const parsed = _M0FP216zyf366915_2dsudo15moon__caddyfile5parse(source);
  return _M0FP216zyf366915_2dsudo15moon__caddyfile20render__env__example(parsed.caddyfile);
}
function _M0FP416zyf366915_2dsudo15moon__caddyfile3cmd3web18explain__caddyfile(source, scheme, host, method_name, path) {
  const out = _M0FP216zyf366915_2dsudo15moon__caddyfile20run__cli__on__source(new _M0DTP216zyf366915_2dsudo15moon__caddyfile10CliCommand7Explain(scheme, host, method_name, path), source);
  return out.stdout;
}
export { _M0FP416zyf366915_2dsudo15moon__caddyfile3cmd3web14fmt__caddyfile as fmt_caddyfile, _M0FP416zyf366915_2dsudo15moon__caddyfile3cmd3web16audit__caddyfile as audit_caddyfile, _M0FP416zyf366915_2dsudo15moon__caddyfile3cmd3web16adapt__caddyfile as adapt_caddyfile, _M0FP416zyf366915_2dsudo15moon__caddyfile3cmd3web19topology__caddyfile as topology_caddyfile, _M0FP416zyf366915_2dsudo15moon__caddyfile3cmd3web23env__example__caddyfile as env_example_caddyfile, _M0FP416zyf366915_2dsudo15moon__caddyfile3cmd3web18explain__caddyfile as explain_caddyfile }
