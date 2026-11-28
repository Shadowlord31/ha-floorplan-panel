/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Dt = globalThis, we = Dt.ShadowRoot && (Dt.ShadyCSS === void 0 || Dt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, _e = Symbol(), We = /* @__PURE__ */ new WeakMap();
let Yn = class {
  constructor(e, n, i) {
    if (this._$cssResult$ = !0, i !== _e) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = n;
  }
  get styleSheet() {
    let e = this.o;
    const n = this.t;
    if (we && e === void 0) {
      const i = n !== void 0 && n.length === 1;
      i && (e = We.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && We.set(n, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Wt = (t) => new Yn(typeof t == "string" ? t : t + "", void 0, _e), Nt = (t, ...e) => {
  const n = t.length === 1 ? t[0] : e.reduce((i, r, o) => i + ((s) => {
    if (s._$cssResult$ === !0) return s.cssText;
    if (typeof s == "number") return s;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + s + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + t[o + 1], t[0]);
  return new Yn(n, t, _e);
}, Di = (t, e) => {
  if (we) t.adoptedStyleSheets = e.map((n) => n instanceof CSSStyleSheet ? n : n.styleSheet);
  else for (const n of e) {
    const i = document.createElement("style"), r = Dt.litNonce;
    r !== void 0 && i.setAttribute("nonce", r), i.textContent = n.cssText, t.appendChild(i);
  }
}, qe = we ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let n = "";
  for (const i of e.cssRules) n += i.cssText;
  return Wt(n);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Ui, defineProperty: ji, getOwnPropertyDescriptor: Bi, getOwnPropertyNames: Wi, getOwnPropertySymbols: qi, getPrototypeOf: Vi } = Object, Xt = globalThis, Ve = Xt.trustedTypes, Ki = Ve ? Ve.emptyScript : "", Gi = Xt.reactiveElementPolyfillSupport, Tt = (t, e) => t, qt = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? Ki : null;
      break;
    case Object:
    case Array:
      t = t == null ? t : JSON.stringify(t);
  }
  return t;
}, fromAttribute(t, e) {
  let n = t;
  switch (e) {
    case Boolean:
      n = t !== null;
      break;
    case Number:
      n = t === null ? null : Number(t);
      break;
    case Object:
    case Array:
      try {
        n = JSON.parse(t);
      } catch {
        n = null;
      }
  }
  return n;
} }, xe = (t, e) => !Ui(t, e), Ke = { attribute: !0, type: String, converter: qt, reflect: !1, useDefault: !1, hasChanged: xe };
Symbol.metadata ??= Symbol("metadata"), Xt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let yt = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, n = Ke) {
    if (n.state && (n.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((n = Object.create(n)).wrapped = !0), this.elementProperties.set(e, n), !n.noAccessor) {
      const i = Symbol(), r = this.getPropertyDescriptor(e, i, n);
      r !== void 0 && ji(this.prototype, e, r);
    }
  }
  static getPropertyDescriptor(e, n, i) {
    const { get: r, set: o } = Bi(this.prototype, e) ?? { get() {
      return this[n];
    }, set(s) {
      this[n] = s;
    } };
    return { get: r, set(s) {
      const a = r?.call(this);
      o?.call(this, s), this.requestUpdate(e, a, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Ke;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Tt("elementProperties"))) return;
    const e = Vi(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Tt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Tt("properties"))) {
      const n = this.properties, i = [...Wi(n), ...qi(n)];
      for (const r of i) this.createProperty(r, n[r]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const n = litPropertyMetadata.get(e);
      if (n !== void 0) for (const [i, r] of n) this.elementProperties.set(i, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [n, i] of this.elementProperties) {
      const r = this._$Eu(n, i);
      r !== void 0 && this._$Eh.set(r, n);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const n = [];
    if (Array.isArray(e)) {
      const i = new Set(e.flat(1 / 0).reverse());
      for (const r of i) n.unshift(qe(r));
    } else e !== void 0 && n.push(qe(e));
    return n;
  }
  static _$Eu(e, n) {
    const i = n.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), n = this.constructor.elementProperties;
    for (const i of n.keys()) this.hasOwnProperty(i) && (e.set(i, this[i]), delete this[i]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Di(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, n, i) {
    this._$AK(e, i);
  }
  _$ET(e, n) {
    const i = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, i);
    if (r !== void 0 && i.reflect === !0) {
      const o = (i.converter?.toAttribute !== void 0 ? i.converter : qt).toAttribute(n, i.type);
      this._$Em = e, o == null ? this.removeAttribute(r) : this.setAttribute(r, o), this._$Em = null;
    }
  }
  _$AK(e, n) {
    const i = this.constructor, r = i._$Eh.get(e);
    if (r !== void 0 && this._$Em !== r) {
      const o = i.getPropertyOptions(r), s = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : qt;
      this._$Em = r;
      const a = s.fromAttribute(n, o.type);
      this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
    }
  }
  requestUpdate(e, n, i, r = !1, o) {
    if (e !== void 0) {
      const s = this.constructor;
      if (r === !1 && (o = this[e]), i ??= s.getPropertyOptions(e), !((i.hasChanged ?? xe)(o, n) || i.useDefault && i.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(s._$Eu(e, i)))) return;
      this.C(e, n, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, n, { useDefault: i, reflect: r, wrapped: o }, s) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, s ?? n ?? this[e]), o !== !0 || s !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (n = void 0), this._$AL.set(e, n)), r === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (n) {
      Promise.reject(n);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [r, o] of this._$Ep) this[r] = o;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [r, o] of i) {
        const { wrapped: s } = o, a = this[r];
        s !== !0 || this._$AL.has(r) || a === void 0 || this.C(r, void 0, o, a);
      }
    }
    let e = !1;
    const n = this._$AL;
    try {
      e = this.shouldUpdate(n), e ? (this.willUpdate(n), this._$EO?.forEach((i) => i.hostUpdate?.()), this.update(n)) : this._$EM();
    } catch (i) {
      throw e = !1, this._$EM(), i;
    }
    e && this._$AE(n);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((n) => n.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq &&= this._$Eq.forEach((n) => this._$ET(n, this[n])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
yt.elementStyles = [], yt.shadowRootOptions = { mode: "open" }, yt[Tt("elementProperties")] = /* @__PURE__ */ new Map(), yt[Tt("finalized")] = /* @__PURE__ */ new Map(), Gi?.({ ReactiveElement: yt }), (Xt.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ke = globalThis, Ge = (t) => t, Vt = ke.trustedTypes, Xe = Vt ? Vt.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, Jn = "$lit$", Y = `lit$${Math.random().toFixed(9).slice(2)}$`, Qn = "?" + Y, Xi = `<${Qn}>`, lt = document, It = () => lt.createComment(""), Rt = (t) => t === null || typeof t != "object" && typeof t != "function", Se = Array.isArray, Zi = (t) => Se(t) || typeof t?.[Symbol.iterator] == "function", oe = `[ 	
\f\r]`, kt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ze = /-->/g, Ye = />/g, nt = RegExp(`>|${oe}(?:([^\\s"'>=/]+)(${oe}*=${oe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Je = /'/g, Qe = /"/g, ti = /^(?:script|style|textarea|title)$/i, ei = (t) => (e, ...n) => ({ _$litType$: t, strings: e, values: n }), S = ei(1), $ = ei(2), K = Symbol.for("lit-noChange"), y = Symbol.for("lit-nothing"), tn = /* @__PURE__ */ new WeakMap(), ot = lt.createTreeWalker(lt, 129);
function ni(t, e) {
  if (!Se(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Xe !== void 0 ? Xe.createHTML(e) : e;
}
const Yi = (t, e) => {
  const n = t.length - 1, i = [];
  let r, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", s = kt;
  for (let a = 0; a < n; a++) {
    const l = t[a];
    let c, u, p = -1, h = 0;
    for (; h < l.length && (s.lastIndex = h, u = s.exec(l), u !== null); ) h = s.lastIndex, s === kt ? u[1] === "!--" ? s = Ze : u[1] !== void 0 ? s = Ye : u[2] !== void 0 ? (ti.test(u[2]) && (r = RegExp("</" + u[2], "g")), s = nt) : u[3] !== void 0 && (s = nt) : s === nt ? u[0] === ">" ? (s = r ?? kt, p = -1) : u[1] === void 0 ? p = -2 : (p = s.lastIndex - u[2].length, c = u[1], s = u[3] === void 0 ? nt : u[3] === '"' ? Qe : Je) : s === Qe || s === Je ? s = nt : s === Ze || s === Ye ? s = kt : (s = nt, r = void 0);
    const f = s === nt && t[a + 1].startsWith("/>") ? " " : "";
    o += s === kt ? l + Xi : p >= 0 ? (i.push(c), l.slice(0, p) + Jn + l.slice(p) + Y + f) : l + Y + (p === -2 ? a : f);
  }
  return [ni(t, o + (t[n] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class Ot {
  constructor({ strings: e, _$litType$: n }, i) {
    let r;
    this.parts = [];
    let o = 0, s = 0;
    const a = e.length - 1, l = this.parts, [c, u] = Yi(e, n);
    if (this.el = Ot.createElement(c, i), ot.currentNode = this.el.content, n === 2 || n === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (r = ot.nextNode()) !== null && l.length < a; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const p of r.getAttributeNames()) if (p.endsWith(Jn)) {
          const h = u[s++], f = r.getAttribute(p).split(Y), b = /([.?@])?(.*)/.exec(h);
          l.push({ type: 1, index: o, name: b[2], strings: f, ctor: b[1] === "." ? Qi : b[1] === "?" ? tr : b[1] === "@" ? er : Zt }), r.removeAttribute(p);
        } else p.startsWith(Y) && (l.push({ type: 6, index: o }), r.removeAttribute(p));
        if (ti.test(r.tagName)) {
          const p = r.textContent.split(Y), h = p.length - 1;
          if (h > 0) {
            r.textContent = Vt ? Vt.emptyScript : "";
            for (let f = 0; f < h; f++) r.append(p[f], It()), ot.nextNode(), l.push({ type: 2, index: ++o });
            r.append(p[h], It());
          }
        }
      } else if (r.nodeType === 8) if (r.data === Qn) l.push({ type: 2, index: o });
      else {
        let p = -1;
        for (; (p = r.data.indexOf(Y, p + 1)) !== -1; ) l.push({ type: 7, index: o }), p += Y.length - 1;
      }
      o++;
    }
  }
  static createElement(e, n) {
    const i = lt.createElement("template");
    return i.innerHTML = e, i;
  }
}
function vt(t, e, n = t, i) {
  if (e === K) return e;
  let r = i !== void 0 ? n._$Co?.[i] : n._$Cl;
  const o = Rt(e) ? void 0 : e._$litDirective$;
  return r?.constructor !== o && (r?._$AO?.(!1), o === void 0 ? r = void 0 : (r = new o(t), r._$AT(t, n, i)), i !== void 0 ? (n._$Co ??= [])[i] = r : n._$Cl = r), r !== void 0 && (e = vt(t, r._$AS(t, e.values), r, i)), e;
}
class Ji {
  constructor(e, n) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = n;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: n }, parts: i } = this._$AD, r = (e?.creationScope ?? lt).importNode(n, !0);
    ot.currentNode = r;
    let o = ot.nextNode(), s = 0, a = 0, l = i[0];
    for (; l !== void 0; ) {
      if (s === l.index) {
        let c;
        l.type === 2 ? c = new _t(o, o.nextSibling, this, e) : l.type === 1 ? c = new l.ctor(o, l.name, l.strings, this, e) : l.type === 6 && (c = new nr(o, this, e)), this._$AV.push(c), l = i[++a];
      }
      s !== l?.index && (o = ot.nextNode(), s++);
    }
    return ot.currentNode = lt, r;
  }
  p(e) {
    let n = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, n), n += i.strings.length - 2) : i._$AI(e[n])), n++;
  }
}
class _t {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, n, i, r) {
    this.type = 2, this._$AH = y, this._$AN = void 0, this._$AA = e, this._$AB = n, this._$AM = i, this.options = r, this._$Cv = r?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const n = this._$AM;
    return n !== void 0 && e?.nodeType === 11 && (e = n.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, n = this) {
    e = vt(this, e, n), Rt(e) ? e === y || e == null || e === "" ? (this._$AH !== y && this._$AR(), this._$AH = y) : e !== this._$AH && e !== K && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Zi(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== y && Rt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(lt.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: n, _$litType$: i } = e, r = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = Ot.createElement(ni(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === r) this._$AH.p(n);
    else {
      const o = new Ji(r, this), s = o.u(this.options);
      o.p(n), this.T(s), this._$AH = o;
    }
  }
  _$AC(e) {
    let n = tn.get(e.strings);
    return n === void 0 && tn.set(e.strings, n = new Ot(e)), n;
  }
  k(e) {
    Se(this._$AH) || (this._$AH = [], this._$AR());
    const n = this._$AH;
    let i, r = 0;
    for (const o of e) r === n.length ? n.push(i = new _t(this.O(It()), this.O(It()), this, this.options)) : i = n[r], i._$AI(o), r++;
    r < n.length && (this._$AR(i && i._$AB.nextSibling, r), n.length = r);
  }
  _$AR(e = this._$AA.nextSibling, n) {
    for (this._$AP?.(!1, !0, n); e !== this._$AB; ) {
      const i = Ge(e).nextSibling;
      Ge(e).remove(), e = i;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Zt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, n, i, r, o) {
    this.type = 1, this._$AH = y, this._$AN = void 0, this.element = e, this.name = n, this._$AM = r, this.options = o, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = y;
  }
  _$AI(e, n = this, i, r) {
    const o = this.strings;
    let s = !1;
    if (o === void 0) e = vt(this, e, n, 0), s = !Rt(e) || e !== this._$AH && e !== K, s && (this._$AH = e);
    else {
      const a = e;
      let l, c;
      for (e = o[0], l = 0; l < o.length - 1; l++) c = vt(this, a[i + l], n, l), c === K && (c = this._$AH[l]), s ||= !Rt(c) || c !== this._$AH[l], c === y ? e = y : e !== y && (e += (c ?? "") + o[l + 1]), this._$AH[l] = c;
    }
    s && !r && this.j(e);
  }
  j(e) {
    e === y ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Qi extends Zt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === y ? void 0 : e;
  }
}
class tr extends Zt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== y);
  }
}
class er extends Zt {
  constructor(e, n, i, r, o) {
    super(e, n, i, r, o), this.type = 5;
  }
  _$AI(e, n = this) {
    if ((e = vt(this, e, n, 0) ?? y) === K) return;
    const i = this._$AH, r = e === y && i !== y || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, o = e !== y && (i === y || r);
    r && this.element.removeEventListener(this.name, this, i), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class nr {
  constructor(e, n, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = n, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    vt(this, e);
  }
}
const ir = { I: _t }, rr = ke.litHtmlPolyfillSupport;
rr?.(Ot, _t), (ke.litHtmlVersions ??= []).push("3.3.3");
const sr = (t, e, n) => {
  const i = n?.renderBefore ?? e;
  let r = i._$litPart$;
  if (r === void 0) {
    const o = n?.renderBefore ?? null;
    i._$litPart$ = r = new _t(e.insertBefore(It(), o), o, void 0, n ?? {});
  }
  return r._$AI(t), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ae = globalThis;
let Q = class extends yt {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const n = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = sr(n, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return K;
  }
};
Q._$litElement$ = !0, Q.finalized = !0, Ae.litElementHydrateSupport?.({ LitElement: Q });
const or = Ae.litElementPolyfillSupport;
or?.({ LitElement: Q });
(Ae.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ar = { attribute: !0, type: String, converter: qt, reflect: !1, hasChanged: xe }, lr = (t = ar, e, n) => {
  const { kind: i, metadata: r } = n;
  let o = globalThis.litPropertyMetadata.get(r);
  if (o === void 0 && globalThis.litPropertyMetadata.set(r, o = /* @__PURE__ */ new Map()), i === "setter" && ((t = Object.create(t)).wrapped = !0), o.set(n.name, t), i === "accessor") {
    const { name: s } = n;
    return { set(a) {
      const l = e.get.call(this);
      e.set.call(this, a), this.requestUpdate(s, l, t, !0, a);
    }, init(a) {
      return a !== void 0 && this.C(s, void 0, t, a), a;
    } };
  }
  if (i === "setter") {
    const { name: s } = n;
    return function(a) {
      const l = this[s];
      e.call(this, a), this.requestUpdate(s, l, t, !0, a);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function M(t) {
  return (e, n) => typeof n == "object" ? lr(t, e, n) : ((i, r, o) => {
    const s = r.hasOwnProperty(o);
    return r.constructor.createProperty(o, i), s ? Object.getOwnPropertyDescriptor(r, o) : void 0;
  })(t, e, n);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function ct(t) {
  return M({ ...t, state: !0, attribute: !1 });
}
function Yt(t) {
  return (e) => {
    customElements.get(t) || customElements.define(t, e);
  };
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const cr = { CHILD: 2 }, Jt = (t) => (...e) => ({ _$litDirective$: t, values: e });
let Qt = class {
  constructor(e) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(e, n, i) {
    this._$Ct = e, this._$AM = n, this._$Ci = i;
  }
  _$AS(e, n) {
    return this.update(e, n);
  }
  update(e, n) {
    return this.render(...n);
  }
};
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { I: dr } = ir, en = (t) => t, nn = () => document.createComment(""), St = (t, e, n) => {
  const i = t._$AA.parentNode, r = e === void 0 ? t._$AB : e._$AA;
  if (n === void 0) {
    const o = i.insertBefore(nn(), r), s = i.insertBefore(nn(), r);
    n = new dr(o, s, t, t.options);
  } else {
    const o = n._$AB.nextSibling, s = n._$AM, a = s !== t;
    if (a) {
      let l;
      n._$AQ?.(t), n._$AM = t, n._$AP !== void 0 && (l = t._$AU) !== s._$AU && n._$AP(l);
    }
    if (o !== r || a) {
      let l = n._$AA;
      for (; l !== o; ) {
        const c = en(l).nextSibling;
        en(i).insertBefore(l, r), l = c;
      }
    }
  }
  return n;
}, it = (t, e, n = t) => (t._$AI(e, n), t), hr = {}, ii = (t, e = hr) => t._$AH = e, pr = (t) => t._$AH, ae = (t) => {
  t._$AR(), t._$AA.remove();
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const rn = (t, e, n) => {
  const i = /* @__PURE__ */ new Map();
  for (let r = e; r <= n; r++) i.set(t[r], r);
  return i;
}, gt = Jt(class extends Qt {
  constructor(t) {
    if (super(t), t.type !== cr.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(t, e, n) {
    let i;
    n === void 0 ? n = e : e !== void 0 && (i = e);
    const r = [], o = [];
    let s = 0;
    for (const a of t) r[s] = i ? i(a, s) : s, o[s] = n(a, s), s++;
    return { values: o, keys: r };
  }
  render(t, e, n) {
    return this.dt(t, e, n).values;
  }
  update(t, [e, n, i]) {
    const r = pr(t), { values: o, keys: s } = this.dt(e, n, i);
    if (!Array.isArray(r)) return this.ut = s, o;
    const a = this.ut ??= [], l = [];
    let c, u, p = 0, h = r.length - 1, f = 0, b = o.length - 1;
    for (; p <= h && f <= b; ) if (r[p] === null) p++;
    else if (r[h] === null) h--;
    else if (a[p] === s[f]) l[f] = it(r[p], o[f]), p++, f++;
    else if (a[h] === s[b]) l[b] = it(r[h], o[b]), h--, b--;
    else if (a[p] === s[b]) l[b] = it(r[p], o[b]), St(t, l[b + 1], r[p]), p++, b--;
    else if (a[h] === s[f]) l[f] = it(r[h], o[f]), St(t, r[p], r[h]), h--, f++;
    else if (c === void 0 && (c = rn(s, f, b), u = rn(a, p, h)), c.has(a[p])) if (c.has(a[h])) {
      const g = u.get(s[f]), m = g !== void 0 ? r[g] : null;
      if (m === null) {
        const w = St(t, r[p]);
        it(w, o[f]), l[f] = w;
      } else l[f] = it(m, o[f]), St(t, r[p], m), r[g] = null;
      f++;
    } else ae(r[h]), h--;
    else ae(r[p]), p++;
    for (; f <= b; ) {
      const g = St(t, l[b + 1]);
      it(g, o[f]), l[f++] = g;
    }
    for (; p <= h; ) {
      const g = r[p++];
      g !== null && ae(g);
    }
    return this.ut = s, ii(t, l), K;
  }
});
/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ur = Jt(class extends Qt {
  constructor() {
    super(...arguments), this.key = y;
  }
  render(t, e) {
    return this.key = t, e;
  }
  update(t, [e, n]) {
    return e !== this.key && (ii(t), this.key = e), n;
  }
});
class sn {
  constructor(e) {
    this._hass = e;
  }
  getEntityState(e) {
    return this._hass.states[e];
  }
}
class fr {
  constructor(e, n, i) {
    this._historyService = e, this._fallback = n, this._timestamp = i, this._historicalStates = this._historyService.getStateAt(this._timestamp);
  }
  getEntityState(e) {
    const n = this._historicalStates.get(e);
    if (n) return n;
    const i = this._fallback.getEntityState(e);
    return i ? { ...i, attributes: { ...i.attributes ?? {} } } : void 0;
  }
}
function yr(t, e, n, i) {
  return t ? n ? new fr(e, new sn(t), i) : new sn(t) : { getEntityState: () => {
  } };
}
function gr(t, e, n, i, r) {
  if (!t) return;
  const o = yr(t, n, i, r), s = {};
  for (const a of e)
    s[a] = o.getEntityState(a);
  return {
    states: s,
    formatEntityState: (a) => t.formatEntityState(a),
    formatEntityAttributeValue: t.formatEntityAttributeValue ? (a, l) => t.formatEntityAttributeValue(a, l) : void 0
  };
}
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const mr = {}, on = Jt(class extends Qt {
  constructor() {
    super(...arguments), this.ot = mr;
  }
  render(t, e) {
    return e();
  }
  update(t, [e, n]) {
    if (Array.isArray(e)) {
      if (Array.isArray(this.ot) && this.ot.length === e.length && e.every((i, r) => i === this.ot[r])) return K;
    } else if (this.ot === e) return K;
    return this.ot = Array.isArray(e) ? Array.from(e) : e, this.render(e, n);
  }
}), br = /* @__PURE__ */ new Set([
  // colour
  "rgb",
  "rgba",
  "hsl",
  "hsla",
  "hwb",
  "lab",
  "lch",
  "oklab",
  "oklch",
  "color",
  "color-mix",
  "light-dark",
  // custom properties / environment
  "var",
  "env",
  // maths (calc & friends can appear inside colour components)
  "calc",
  "clamp",
  "min",
  "max",
  "abs",
  "round",
  "mod",
  "rem",
  "sin",
  "cos",
  "tan",
  "asin",
  "acos",
  "atan",
  "atan2",
  "pow",
  "sqrt",
  "hypot",
  "log",
  "exp",
  // gradients (valid for the stage `background`)
  "linear-gradient",
  "radial-gradient",
  "conic-gradient",
  "repeating-linear-gradient",
  "repeating-radial-gradient",
  "repeating-conic-gradient"
]), $r = /^[a-z0-9#%.,/_() +*-]+$/i, vr = /([a-z][a-z0-9-]*)\s*\(/gi;
function P(t) {
  if (typeof t != "string") return;
  const e = t.trim();
  if (!e || !$r.test(e) || e.includes("/*") || e.includes("*/") || !/^[a-z#]/i.test(e)) return;
  let n = 0;
  for (let r = 0; r < e.length; r++) {
    const o = e[r];
    if (o === "(") n++;
    else if (o === ")" && --n < 0) return;
  }
  if (n !== 0) return;
  const i = new RegExp(vr.source, "gi");
  for (let r; r = i.exec(e); )
    if (!br.has(r[1].toLowerCase())) return;
  return e;
}
function q(t, e) {
  return P(t) ?? e;
}
function L(t, e) {
  if (t == null || typeof t == "string" && t.trim() === "") return e;
  const n = typeof t == "number" ? t : Number(t);
  return Number.isFinite(n) ? n : e;
}
function j(t) {
  if (typeof t != "string") return;
  const e = t.trim().replace(/[^a-zA-Z0-9_-]/g, "");
  return e === "" ? void 0 : e;
}
const wr = {
  white: [255, 255, 255],
  black: [0, 0, 0],
  red: [255, 0, 0],
  green: [0, 128, 0],
  lime: [0, 255, 0],
  blue: [0, 0, 255],
  navy: [0, 0, 128],
  yellow: [255, 255, 0],
  orange: [255, 165, 0],
  gold: [255, 215, 0],
  purple: [128, 0, 128],
  pink: [255, 192, 203],
  brown: [165, 42, 42],
  maroon: [128, 0, 0],
  olive: [128, 128, 0],
  teal: [0, 128, 128],
  cyan: [0, 255, 255],
  aqua: [0, 255, 255],
  magenta: [255, 0, 255],
  fuchsia: [255, 0, 255],
  silver: [192, 192, 192],
  gray: [128, 128, 128],
  grey: [128, 128, 128],
  lightgray: [211, 211, 211],
  lightgrey: [211, 211, 211],
  darkgray: [169, 169, 169],
  darkgrey: [169, 169, 169],
  transparent: [255, 255, 255]
};
function _r(t) {
  const e = t.trim().toLowerCase(), n = wr[e];
  if (n) return n;
  const i = /^#([0-9a-f]{3,8})$/i.exec(e);
  if (i) {
    const o = i[1];
    return o.length === 3 || o.length === 4 ? [0, 1, 2].map((s) => parseInt(o[s] + o[s], 16)) : o.length === 6 || o.length === 8 ? [0, 2, 4].map((s) => parseInt(o.slice(s, s + 2), 16)) : void 0;
  }
  const r = /^rgba?\(([^)]*)\)$/.exec(e);
  if (r) {
    const o = r[1].split(/[\s,/]+/).filter((a) => a !== "");
    if (o.length < 3) return;
    const s = o.slice(0, 3).map((a) => {
      if (a.endsWith("%")) {
        const l = Number(a.slice(0, -1));
        return Number.isFinite(l) ? l / 100 * 255 : NaN;
      }
      return Number(a);
    });
    return s.some((a) => !Number.isFinite(a)) ? void 0 : s.map((a) => Math.max(0, Math.min(255, a)));
  }
}
function Ee([t, e, n]) {
  const i = (r) => {
    const o = r / 255;
    return o <= 0.03928 ? o / 12.92 : ((o + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * i(t) + 0.7152 * i(e) + 0.0722 * i(n);
}
const xr = "#212121", kr = "#ffffff", Sr = Ee([33, 33, 33]), Ar = Ee([255, 255, 255]);
function Er(t) {
  if (typeof t != "string") return;
  const e = _r(t);
  if (!e) return;
  const n = Ee(e), i = (r) => (Math.max(n, r) + 0.05) / (Math.min(n, r) + 0.05);
  return i(Sr) >= i(Ar) ? xr : kr;
}
const Tr = /^[a-z0-9]+(?:-[a-z0-9]+)*:[a-z0-9]+(?:-[a-z0-9]+)*$/i;
function Ct(t) {
  if (typeof t != "string") return;
  const e = t.trim();
  return Tr.test(e) ? e : void 0;
}
function tt(t) {
  if (typeof t != "string") return;
  const e = t.trim().replace(/[^a-zA-Z0-9_.-]/g, "");
  return e === "" ? void 0 : e;
}
const Te = "default", Cr = 10, ri = [
  {
    id: Te,
    label: "Default",
    description: "Follows your Home Assistant theme",
    vars: {}
  },
  {
    id: "odnetnin",
    label: "Odnetnin",
    description: "Playful and chunky — thick outlines on warm paper",
    vars: {
      "--fp-skin-bg": "#fffdf7",
      "--fp-skin-card-bg": "#fffdf7",
      "--fp-skin-wall": "#3b3b3b",
      "--fp-skin-wall-width": "10",
      "--fp-skin-wall-filter": "none",
      "--fp-skin-accent": "#e4444c",
      // White, not the charcoal ink: on this red it reads at 4.0 where the
      // charcoal manages 2.8. The skin whose accent is dark enough to want
      // dark ink is the one that would get this wrong by reusing active-ink.
      "--fp-skin-accent-ink": "#ffffff",
      "--fp-skin-active": "#ffcb05",
      "--fp-skin-active-ink": "#3b3b3b",
      "--fp-skin-text": "#3b3b3b",
      "--fp-skin-badge-bg": "#ffffff",
      "--fp-skin-badge-border": "#3b3b3b",
      "--fp-skin-badge-border-width": "2px",
      // Rounded square rather than a circle, and a hard offset shadow instead
      // of a blur — the two together are what read as "printed sticker".
      "--fp-skin-badge-radius": "30%",
      "--fp-skin-badge-shadow": "0 2px 0 #3b3b3b",
      "--fp-skin-furniture": "#b9b3a7",
      "--fp-skin-glow": "#ffe9a8"
    }
  },
  {
    id: "pastel",
    label: "Pastel",
    description: "Soft and low-contrast — muted mauve on blush",
    vars: {
      "--fp-skin-bg": "#fdf7f9",
      "--fp-skin-card-bg": "#fdf7f9",
      "--fp-skin-wall": "#8b8296",
      "--fp-skin-wall-width": "7",
      "--fp-skin-wall-filter": "none",
      "--fp-skin-accent": "#a8c8ec",
      "--fp-skin-accent-ink": "#4a4453",
      "--fp-skin-active": "#ffd6a5",
      "--fp-skin-active-ink": "#4a4453",
      "--fp-skin-text": "#4a4453",
      "--fp-skin-badge-bg": "#ffffff",
      "--fp-skin-badge-border": "#e6dced",
      "--fp-skin-badge-border-width": "1.5px",
      "--fp-skin-badge-radius": "50%",
      "--fp-skin-badge-shadow": "0 1px 4px rgba(120, 100, 130, 0.18)",
      "--fp-skin-furniture": "#d8cfe0",
      "--fp-skin-glow": "#ffe8d6"
    }
  },
  {
    id: "tron",
    label: "Tron",
    description: "Neon lines on near-black — thin walls that glow",
    vars: {
      "--fp-skin-bg": "#05080c",
      "--fp-skin-card-bg": "#05080c",
      "--fp-skin-wall": "#7de3ff",
      // Thin, because a neon line is the light rather than the mass. The glow
      // does the work the width would have done.
      "--fp-skin-wall-width": "5",
      "--fp-skin-wall-filter": "drop-shadow(0 0 4px #22d3ee)",
      "--fp-skin-accent": "#22d3ee",
      "--fp-skin-accent-ink": "#05080c",
      "--fp-skin-active": "#ff9f1c",
      "--fp-skin-active-ink": "#05080c",
      "--fp-skin-text": "#cdf6ff",
      "--fp-skin-badge-bg": "#0b1220",
      "--fp-skin-badge-border": "#22d3ee",
      "--fp-skin-badge-border-width": "1.5px",
      "--fp-skin-badge-radius": "50%",
      "--fp-skin-badge-shadow": "0 0 8px rgba(34, 211, 238, 0.5)",
      "--fp-skin-furniture": "#1e4b57",
      "--fp-skin-glow": "#7de3ff"
    }
  }
], Ce = "var(--fp-skin-bg, var(--card-background-color, #fff))", si = "var(--fp-skin-wall, var(--primary-text-color))", Mr = "var(--fp-skin-text, var(--primary-text-color))", N = "var(--fp-skin-accent, var(--primary-color, #03a9f4))", le = "var(--fp-skin-active, var(--state-light-active-color, var(--state-active-color, #fdd835)))", rt = "var(--fp-skin-badge-bg, var(--card-background-color, #fff))";
function Ir(t) {
  if (typeof t == "string")
    return ri.find((e) => e.id === t);
}
function Rr(t) {
  const e = Ir(t);
  return e && e.id !== Te ? e.id : void 0;
}
const Or = Wt(
  ri.filter((t) => t.id !== Te).map(
    (t) => `:host([data-skin="${t.id}"]){` + Object.entries(t.vars).map(([e, n]) => `${e}:${n};`).join("") + "}"
  ).join(`
`)
), Lr = Nt`
  :host {
    --fp-skin-bg: var(--card-background-color, #fff);
    --fp-skin-card-bg: var(--ha-card-background, var(--card-background-color, #fff));
    --fp-skin-wall: var(--primary-text-color);
    --fp-skin-wall-width: 8;
    --fp-skin-wall-filter: none;
    --fp-skin-accent: var(--primary-color, #03a9f4);
    --fp-skin-accent-ink: var(--text-primary-color, #fff);
    --fp-skin-active: var(--state-light-active-color, var(--state-active-color, #fdd835));
    --fp-skin-active-ink: var(--text-primary-color, #212121);
    --fp-skin-text: var(--primary-text-color);
    --fp-skin-badge-bg: var(--card-background-color, #fff);
    --fp-skin-badge-border: var(--divider-color, #ccc);
    --fp-skin-badge-border-width: 1.5px;
    --fp-skin-badge-radius: 50%;
    --fp-skin-badge-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
    --fp-skin-furniture: #9e9e9e;
    --fp-skin-glow: #ffd9a0;
  }
`, Pr = 6e4, zr = /* @__PURE__ */ new Set(["unavailable", "unknown"]);
function oi(t) {
  return zr.has(t);
}
function Me(t) {
  if (t === "") return;
  const e = Number(t);
  return Number.isFinite(e) ? e : void 0;
}
function ai(t) {
  let e = 0;
  for (const n of t)
    if (!oi(n.newState)) {
      if (Me(n.newState) === void 0) return !1;
      e++;
    }
  return e > 0;
}
function Nr(t, e, n) {
  const i = t.map((c) => Me(c.newState)), r = i.filter((c) => c !== void 0);
  if (!r.length) return t;
  const o = (Math.max(...r) - Math.min(...r)) / e;
  if (!(o > 0) && !t.some((c) => oi(c.newState)))
    return t.length ? [t[0], t[t.length - 1]] : [];
  const s = [t[0]];
  let a = i[0], l = t[0].timestamp;
  for (let c = 1; c < t.length - 1; c++) {
    const u = i[c];
    if (u === void 0) {
      s.push(t[c]), a = void 0, l = t[c].timestamp;
      continue;
    }
    if (a === void 0) {
      s.push(t[c]), a = u, l = t[c].timestamp;
      continue;
    }
    const p = i[c - 1], h = i[c + 1], f = p !== void 0 && h !== void 0 && (u > p && u >= h || u < p && u <= h);
    (Math.abs(u - a) >= o || f && Math.abs(u - a) >= o / 2 || t[c].timestamp - l >= n) && (s.push(t[c]), a = u, l = t[c].timestamp);
  }
  return t.length > 1 && s.push(t[t.length - 1]), s;
}
function Hr(t, e = {}) {
  const n = e.numericSteps ?? 0;
  return !(n > 0) || t.length < 3 || !ai(t) ? t : Nr(t, n, e.maxGapMs ?? Pr);
}
function Fr(t, e = {}) {
  if (!(e.numericSteps ?? 0) || t.length === 0) return t;
  const n = /* @__PURE__ */ new Map();
  for (const r of t) {
    const o = n.get(r.entityId);
    o ? o.push(r) : n.set(r.entityId, [r]);
  }
  const i = /* @__PURE__ */ new Set();
  for (const r of n.values())
    for (const o of Hr(r, e)) i.add(o);
  return t.filter((r) => i.has(r));
}
function Dr(t, e) {
  if (!(e > 2) || t.length <= e || !ai(t)) return t;
  const n = t.map((s) => Me(s.newState)), i = /* @__PURE__ */ new Set([0, t.length - 1]);
  for (let s = 0; s < t.length; s++)
    n[s] === void 0 && i.add(s);
  const r = [];
  let o;
  for (let s = 0; s < t.length; s++) {
    const a = n[s];
    if (a === void 0) {
      o = void 0;
      continue;
    }
    s > 0 && s < t.length - 1 && o !== void 0 && r.push({ i: s, delta: Math.abs(a - o) }), o = a;
  }
  r.sort((s, a) => a.delta - s.delta);
  for (const { i: s } of r) {
    if (i.size >= e) break;
    i.add(s);
  }
  return t.filter((s, a) => i.has(a));
}
function Lt(t) {
  const e = typeof t.color == "string" ? P(t.color) : void 0;
  if (e) return e;
  const n = t.attributes?.color, i = typeof n == "string" ? P(n) : void 0;
  if (i) return i;
  const r = String(t.newState ?? "").trim().toLowerCase();
  return t.entityId.startsWith("light.") ? r === "off" ? rt : le : t.entityId.startsWith("cover.") ? r === "closed" ? rt : N : t.entityId.startsWith("sensor.") || t.entityId.startsWith("binary_sensor.") ? r === "off" ? rt : N : t.entityId.startsWith("fan.") ? r === "off" ? rt : le : t.entityId.startsWith("media_player.") ? r === "idle" ? rt : le : r === "on" || r === "open" || r === "playing" || r === "home" || r === "locked" || r === "unlocked" ? N : rt;
}
class Ur {
  constructor(e = {}) {
    this._cache = /* @__PURE__ */ new Map(), this._events = [], this._eventsByEntity = /* @__PURE__ */ new Map(), this._maxCacheEntries = 8, this._loadCommitId = 0, this._loader = e.loader ?? (async () => []);
  }
  configure(e = {}) {
    this._context = e;
  }
  async loadHistory(e, n, i = {}) {
    const r = ++this._loadCommitId, o = i.scopeKey ?? "all", s = `${e}:${n}:${o}:${i.numericSteps ?? 0}`;
    if (this._cache.has(s)) {
      if (r === this._loadCommitId) {
        const h = this._cache.get(s);
        this._events = h, this._eventsByEntity = this._groupEventsByEntity(h);
      }
      return;
    }
    const a = i.hass ?? this._context?.hass, l = i.watched ?? this._context?.watched, u = (a && Array.isArray(l) ? await this._loadFromHass(a, e, n, l) : await this._loader(e, n, { ...this._context, ...i, hass: a, watched: l })).slice().sort((h, f) => h.timestamp - f.timestamp).map((h) => ({
      ...h,
      attributes: h.attributes ?? {}
    })), p = Fr(u, { numericSteps: i.numericSteps });
    if (r === this._loadCommitId) {
      if (this._cache.set(s, p), this._cache.size > this._maxCacheEntries) {
        const h = this._cache.keys().next().value;
        h && this._cache.delete(h);
      }
      this._events = p, this._eventsByEntity = this._groupEventsByEntity(p);
    }
  }
  async loadFromHass(e, n, i, r) {
    return this._loadFromHass(e, n, i, r);
  }
  async _loadFromHass(e, n, i, r) {
    if (!r.length) return [];
    const o = e.callWS, s = e.callApi, a = new Date(n * 1e3).toISOString(), l = new Date(i * 1e3).toISOString(), c = new Set(r), u = {
      type: "history/history_during_period",
      start_time: a,
      end_time: l,
      minimal_response: !1,
      no_attributes: !1,
      significant_changes_only: !1,
      entity_ids: r
    };
    let p;
    if (typeof o == "function")
      try {
        p = await o(u);
      } catch (h) {
        console.warn("[easy-floorplan] Replay WS history query failed", { startTime: a, endTime: l, watchedCount: r.length, error: h });
      }
    if (!p && typeof s == "function")
      try {
        p = await s("GET", `history/period/${encodeURIComponent(a)}`, {
          end_time: l,
          filter_entity_id: r.join(","),
          minimal_response: !1,
          no_attributes: !1,
          significant_changes_only: !1
        });
      } catch (h) {
        console.warn("[easy-floorplan] Replay REST history query failed", { startTime: a, endTime: l, watchedCount: r.length, error: h });
      }
    if (!p)
      throw new Error(`Unable to load history via websocket or REST API (ws:${typeof o == "function" ? "yes" : "no"}, api:${typeof s == "function" ? "yes" : "no"}).`);
    return this._normalizeHistoryPayload(p, n, i, c);
  }
  _normalizeHistoryPayload(e, n, i, r) {
    const o = /* @__PURE__ */ new Map(), s = (h, f) => {
      if (typeof h == "number")
        return Number.isFinite(h) ? h > 1e12 ? h / 1e3 : h : Number.NaN;
      if (typeof h == "string") {
        const b = Number(h);
        if (Number.isFinite(b)) return b > 1e12 ? b / 1e3 : b;
        const g = Date.parse(h) / 1e3;
        return Number.isFinite(g) ? g : Number.NaN;
      }
      return Date.parse(f) / 1e3;
    }, a = (h, f) => {
      for (const b of f) {
        const g = h[b];
        if (g !== void 0) return g;
      }
    }, l = (h, f) => {
      const b = f.filter((g) => !!g && typeof g == "object");
      b.length && o.set(h, b.map((g) => {
        const m = a(g, ["state", "s"]), w = a(g, ["attributes", "a"]), A = a(g, ["last_updated", "lu"]), d = a(g, ["last_changed", "lc"]);
        return {
          state: typeof m == "string" || typeof m == "number" || typeof m == "boolean" ? String(m) : void 0,
          attributes: w && typeof w == "object" ? w : void 0,
          last_updated: typeof A == "string" || typeof A == "number" ? A : void 0,
          last_changed: typeof d == "string" || typeof d == "number" ? d : void 0
        };
      }));
    };
    if (Array.isArray(e))
      for (const h of e) {
        if (!h || typeof h != "object") continue;
        const f = h, b = typeof f.entity_id == "string" ? f.entity_id : void 0, g = Array.isArray(f.states) ? f.states : Array.isArray(f.history) ? f.history : [];
        b && g.length && l(b, g);
      }
    else if (e && typeof e == "object")
      for (const [h, f] of Object.entries(e)) {
        if (Array.isArray(f) && f.length) {
          l(h, f);
          continue;
        }
        if (f && typeof f == "object") {
          const b = f;
          Array.isArray(b.states) && b.states.length && l(h, b.states);
        }
      }
    if (!o.size)
      throw new Error("History payload contained no parseable state rows.");
    const c = [], u = new Date(i * 1e3).toISOString();
    for (const [h, f] of o.entries())
      if (f.length && r.has(h)) {
        if (f.length === 1) {
          const b = f[0], g = s(b.last_updated ?? b.last_changed, u);
          if (!Number.isFinite(g) || g < n || g > i)
            continue;
          c.push({
            timestamp: g,
            entityId: h,
            oldState: b.state ?? "unknown",
            newState: b.state ?? "unknown",
            attributes: b.attributes ?? {}
          });
          continue;
        }
        for (let b = 1; b < f.length; b += 1) {
          const g = f[b - 1], m = f[b], w = s(g.last_updated ?? g.last_changed, u), A = s(m.last_updated ?? m.last_changed, u);
          if (!Number.isFinite(w) || !Number.isFinite(A) || A < n || w > i)
            continue;
          const d = g.state !== m.state, v = !this._attributesEqual(g.attributes ?? {}, m.attributes ?? {});
          !d && !v || c.push({
            timestamp: A,
            entityId: h,
            oldState: g.state ?? "unknown",
            newState: m.state ?? "unknown",
            attributes: {
              ...g.attributes ?? {},
              ...m.attributes ?? {}
            }
          });
        }
      }
    return c.sort((h, f) => h.timestamp - f.timestamp);
  }
  _attributesEqual(e, n) {
    if (e === n) return !0;
    if (!e || !n) return !e && !n;
    if (typeof e != typeof n) return !1;
    if (Array.isArray(e) || Array.isArray(n)) {
      if (!Array.isArray(e) || !Array.isArray(n) || e.length !== n.length) return !1;
      for (let a = 0; a < e.length; a += 1)
        if (!this._attributesEqual(e[a], n[a])) return !1;
      return !0;
    }
    if (typeof e != "object") return !1;
    const i = e, r = n, o = Object.keys(i), s = Object.keys(r);
    if (o.length !== s.length) return !1;
    for (const a of o)
      if (!(a in r) || !this._attributesEqual(i[a], r[a])) return !1;
    return !0;
  }
  clearCache() {
    this._loadCommitId += 1, this._cache.clear(), this._events = [], this._eventsByEntity.clear();
  }
  getStateAt(e) {
    const n = /* @__PURE__ */ new Map();
    for (const [i, r] of this._eventsByEntity.entries()) {
      const o = this._findLastEventAtOrBefore(r, e);
      if (o) {
        n.set(i, this._toHassEntity(i, o.newState, o.attributes, o.timestamp));
        continue;
      }
      const s = r[0];
      s && n.set(i, this._toHassEntity(i, s.oldState, s.attributes, 0));
    }
    return n;
  }
  _groupEventsByEntity(e) {
    const n = /* @__PURE__ */ new Map();
    for (const i of e) {
      const r = n.get(i.entityId) ?? [];
      r.push(i), n.set(i.entityId, r);
    }
    for (const i of n.values())
      i.sort((r, o) => r.timestamp - o.timestamp);
    return n;
  }
  _findLastEventAtOrBefore(e, n) {
    let i = 0, r = e.length - 1, o;
    for (; i <= r; ) {
      const s = i + r >> 1, a = e[s];
      a.timestamp <= n ? (o = a, i = s + 1) : r = s - 1;
    }
    return o;
  }
  _toHassEntity(e, n, i, r) {
    const o = Number.isFinite(r) ? r : Date.now() / 1e3;
    return {
      entity_id: e,
      state: n,
      attributes: i ?? {},
      last_changed: new Date(o * 1e3).toISOString(),
      last_updated: new Date(o * 1e3).toISOString(),
      context: { id: "history", parent_id: null, user_id: null }
    };
  }
  getEvents() {
    return this._events.slice();
  }
  getEventBefore(e) {
    if (!this._events.length) return;
    let n = 0, i = this._events.length - 1, r = -1;
    for (; n <= i; ) {
      const o = n + i >> 1;
      this._events[o].timestamp <= e ? (r = o, n = o + 1) : i = o - 1;
    }
    return r >= 0 ? this._events[r] : void 0;
  }
  getEventAfter(e) {
    if (!this._events.length) return;
    let n = 0, i = this._events.length - 1, r = this._events.length;
    for (; n <= i; ) {
      const o = n + i >> 1;
      this._events[o].timestamp >= e ? (r = o, i = o - 1) : n = o + 1;
    }
    return r < this._events.length ? this._events[r] : void 0;
  }
}
var jr = Object.defineProperty, Br = Object.getOwnPropertyDescriptor, dt = (t, e, n, i) => {
  for (var r = i > 1 ? void 0 : i ? Br(e, n) : e, o = t.length - 1, s; o >= 0; o--)
    (s = t[o]) && (r = (i ? s(e, n, r) : s(r)) || r);
  return i && r && jr(e, n, r), r;
};
let V = class extends Q {
  constructor() {
    super(...arguments), this.events = [], this.startTime = 0, this.endTime = 0, this.currentTime = 0, this.expanded = !1, this._dragging = !1, this._hidden = /* @__PURE__ */ new Set();
  }
  _toggleLane(t) {
    const e = new Set(this._hidden);
    e.delete(t) || e.add(t), this._hidden = e;
  }
  _showAllLanes() {
    this._hidden = /* @__PURE__ */ new Set();
  }
  _seek(t) {
    this.dispatchEvent(new CustomEvent("seek", { detail: { timestamp: t }, bubbles: !0, composed: !0 }));
  }
  _formatTimestamp(t) {
    return Number.isFinite(t) ? new Intl.DateTimeFormat(void 0, {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit"
    }).format(new Date(t * 1e3)) : "—";
  }
  _getMarkerLeft(t) {
    return `${(t - this.startTime) / Math.max(1, this.endTime - this.startTime) * 100}%`;
  }
  /**
   * Keep markers visually centered while preventing edge overflow that can
   * trigger horizontal scrollbars in tight containers.
   */
  _getMarkerLeftClamped(t, e) {
    const n = this._getMarkerLeft(t);
    return `clamp(${e}px, ${n}, calc(100% - ${e}px))`;
  }
  /** This timestamp as a 0-100 position in the window, unitless for calc(). */
  _pct(t) {
    return (t - this.startTime) / Math.max(1, this.endTime - this.startTime) * 100;
  }
  _markerStyle(t, e = "0px") {
    const n = Lt(t), i = `left:${this._getMarkerLeftClamped(t.timestamp, 7)};--stack-offset:${e};--marker-pct:${this._pct(t.timestamp)};`;
    return n ? `${i}background:${n};box-shadow:0 0 0 2px ${n}22;` : i;
  }
  _formatEventTitle(t) {
    return `${this._formatTimestamp(t.timestamp)} · ${t.entityId}: ${t.oldState} → ${t.newState}`;
  }
  _formatClusterTitle(t) {
    return t.map((e) => this._formatEventTitle(e)).join(`
`);
  }
  _visibleEvents() {
    if (!this.events.length) return [];
    const t = this.startTime, e = this.endTime;
    return this.events.filter((n) => n.timestamp >= t && n.timestamp <= e);
  }
  /**
   * The events this timeline draws — every discrete state change, and the
   * largest moves of each numeric sensor up to what a lane can show. Replay
   * itself still reads the full series; this only decides what gets a marker.
   */
  /** Each entity's lane, display-thinned. Hidden lanes are still in here, so
   *  the expanded view can keep their label on screen to switch back on. */
  _laneSeries() {
    const t = /* @__PURE__ */ new Map();
    for (const e of this._visibleEvents()) {
      const n = t.get(e.entityId);
      n ? n.push(e) : t.set(e.entityId, [e]);
    }
    for (const [e, n] of t)
      t.set(e, Dr(n, V.MAX_MARKERS_PER_LANE));
    return t;
  }
  /**
   * What the summary bar draws: every lane that is switched on. Hiding a lane
   * takes its events out of here too, which is the point — a summary that
   * still counted a lane you had switched off would not be a summary of what
   * you are looking at.
   */
  _drawnEvents() {
    const t = [];
    for (const [e, n] of this._laneSeries())
      this._hidden.has(e) || t.push(...n);
    return t.sort((e, n) => e.timestamp - n.timestamp);
  }
  _groupEventsByTimestamp() {
    const t = this._drawnEvents(), e = /* @__PURE__ */ new Map();
    for (const n of t) {
      const i = e.get(n.timestamp);
      i ? i.push(n) : e.set(n.timestamp, [n]);
    }
    return Array.from(e.entries()).map(([n, i]) => ({
      timestamp: n,
      events: i,
      left: this._getMarkerLeft(n)
    }));
  }
  _getEntityLabel(t) {
    const e = t.attributes ?? {};
    return ((typeof e.friendly_name == "string" ? e.friendly_name : void 0)?.trim() || t.entityId).replace(/^./, (r) => r.toUpperCase());
  }
  _seekFromClientX(t) {
    const e = this.expanded ? ".timeline-track-overlay" : ".timeline", n = this.shadowRoot?.querySelector(e)?.getBoundingClientRect();
    if (!n) return;
    const i = Math.max(1, this.endTime - this.startTime), r = Math.min(1, Math.max(0, (t - n.left) / n.width)), o = Math.round(this.startTime + r * i);
    this._seek(o);
  }
  _handleTimelineClick(t) {
    this._seekFromClientX(t.clientX);
  }
  _handleKeyDown(t) {
    const e = Math.max(1, this.endTime - this.startTime), n = Math.max(1, Math.round(e / 100));
    switch (t.key) {
      case "ArrowLeft":
      case "ArrowDown":
        this._seek(Math.max(this.startTime, this.currentTime - n)), t.preventDefault();
        break;
      case "ArrowRight":
      case "ArrowUp":
        this._seek(Math.min(this.endTime, this.currentTime + n)), t.preventDefault();
        break;
      case "Home":
        this._seek(this.startTime), t.preventDefault();
        break;
      case "End":
        this._seek(this.endTime), t.preventDefault();
        break;
    }
  }
  /**
   * The way back. Switching a lane off in the expanded view and then
   * collapsing would otherwise strand it: the summary bar has no labels to
   * click, so nothing on screen would say anything was missing.
   */
  _renderHiddenNotice() {
    if (!this._hidden.size) return y;
    const t = this._hidden.size;
    return S`
      <div class="lanes-hidden">
        <span>${t} lane${t === 1 ? "" : "s"} hidden</span>
        <button class="lanes-hidden-show" @click=${() => this._showAllLanes()}>Show all</button>
      </div>
    `;
  }
  _renderExpandedTimeline(t) {
    const e = this._laneSeries(), n = Array.from(e.keys()), i = (this.currentTime - this.startTime) / t * 100;
    return S`
      <div
        class="timeline-expanded timeline-interactive"
        style="--playhead-pct:${this._pct(this.currentTime)}"
        role="slider"
        tabindex="0"
        aria-label="Replay timeline"
        aria-valuemin=${this.startTime}
        aria-valuemax=${this.endTime}
        aria-valuenow=${this.currentTime}
        aria-valuetext=${this._formatTimestamp(this.currentTime)}
        @click=${(r) => this._handleTimelineClick(r)}
        @pointerdown=${(r) => this._handlePointerDown(r)}
        @pointermove=${(r) => this._handlePointerMove(r)}
        @pointerup=${(r) => this._handlePointerUp(r)}
        @pointerleave=${(r) => this._handlePointerUp(r)}
        @keydown=${this._handleKeyDown}
      >
        <div class="timeline-track-overlay" style="grid-row:1 / span ${n.length};" aria-hidden="true">
          <div class="playhead playhead-expanded" style="left:${i}%">
            <span class="playhead-time">${this._formatTimestamp(this.currentTime)}</span>
          </div>
        </div>
        ${on([this.events, this.startTime, this.endTime, this._hidden], () => n.map((r, o) => {
      const s = e.get(r) ?? [], a = o + 1, l = this._getEntityLabel(s[0]), c = this._hidden.has(r);
      return S`
            <button
              class="lane-label ${c ? "lane-off" : ""}"
              style="grid-row:${a};"
              aria-pressed=${c ? "false" : "true"}
              title=${c ? `Show ${l} on the timeline` : `Hide ${l} from the timeline`}
              @click=${(u) => {
        u.stopPropagation(), this._toggleLane(r);
      }}
            ><span class="lane-dot" aria-hidden="true"></span><span class="lane-name">${l}</span></button>
            <div class="lane lane-track ${c ? "lane-off" : ""}" style="grid-row:${a};">
              ${(c ? [] : s).map((u) => {
        const p = Lt(u), h = this._getMarkerLeftClamped(u.timestamp, 4);
        return S`
                  <button
                    class="marker"
                    style=${`left:${h};--marker-pct:${this._pct(u.timestamp)};${p ? `background:${p};box-shadow:0 0 0 2px ${p}22;` : ""}`}
                    title=${this._formatEventTitle(u)}
                    @click=${(f) => {
          f.stopPropagation(), this._seek(u.timestamp);
        }}
                  ></button>
                `;
      })}
            </div>
          `;
    }))}
      </div>
    `;
  }
  _handlePointerDown(t) {
    this._dragging = !0, this._updateFromPointer(t);
  }
  _handlePointerMove(t) {
    this._dragging && this._updateFromPointer(t);
  }
  _handlePointerUp(t) {
    this._dragging && (this._dragging = !1, this._updateFromPointer(t));
  }
  _updateFromPointer(t) {
    this._seekFromClientX(t.clientX);
  }
  render() {
    if (!this.events.length)
      return S`<div class="timeline-empty">No history available.</div>`;
    const t = Math.max(1, this.endTime - this.startTime);
    return this.expanded ? S`${this._renderHiddenNotice()}${this._renderExpandedTimeline(t)}` : S`
      ${this._renderHiddenNotice()}
      <div
        class="timeline timeline-interactive"
        style="--playhead-pct:${this._pct(this.currentTime)}"
        role="slider"
        tabindex="0"
        aria-label="Replay timeline"
        aria-valuemin=${this.startTime}
        aria-valuemax=${this.endTime}
        aria-valuenow=${this.currentTime}
        aria-valuetext=${this._formatTimestamp(this.currentTime)}
        @click=${(e) => this._handleTimelineClick(e)}
        @pointerdown=${(e) => this._handlePointerDown(e)}
        @pointermove=${(e) => this._handlePointerMove(e)}
        @pointerup=${(e) => this._handlePointerUp(e)}
        @pointerleave=${(e) => this._handlePointerUp(e)}
        @keydown=${this._handleKeyDown}
      >
        <div class="track"></div>
        <div class="playhead" style="left:${this._pct(this.currentTime)}%">
          <span class="playhead-time">${this._formatTimestamp(this.currentTime)}</span>
        </div>
        ${on([this.events, this.startTime, this.endTime], () => this._groupEventsByTimestamp().map((e) => S`
          <div
            class="marker-cluster"
            style="left:${this._getMarkerLeftClamped(e.timestamp, 7)};--marker-pct:${this._pct(e.timestamp)};"
            title=${this._formatClusterTitle(e.events)}
            @click=${(n) => {
      n.stopPropagation(), this._seek(e.timestamp);
    }}
          >
            ${e.events.map((n, i) => {
      const r = i === 0 ? "-2px" : i === 1 ? "2px" : i === 2 ? "-4px" : "4px";
      return S`
                <button
                  class="marker"
                  style=${this._markerStyle(n, r)}
                  title=${this._formatEventTitle(n)}
                  @click=${(o) => {
        o.stopPropagation(), this._seek(n.timestamp);
      }}
                ></button>
              `;
    })}
          </div>
        `))}
      </div>
    `;
  }
};
V.MAX_MARKERS_PER_LANE = 150;
V.styles = Nt`
    :host { display: block; }
    .timeline { position: relative; height: 24px; margin: 8px 0; cursor: pointer; }
    .timeline-expanded {
      position: relative;
      display: grid;
      grid-template-columns: minmax(90px, 140px) 1fr;
      column-gap: 8px;
      row-gap: 6px;
      margin: 8px 0;
      cursor: pointer;
      align-items: center;
    }
    .timeline-track-overlay {
      grid-column: 2;
      grid-row: 1 / -1;
      position: relative;
      align-self: stretch;
      pointer-events: none;
      z-index: 0;
    }
    .timeline-interactive { touch-action: none; }
    .lane {
      position: relative;
      z-index: 1;
      grid-column: 2;
      width: 100%;
      min-width: 0;
    }
    /*
     * The lane label is the switch for its lane, so it has to look like one
     * before it is hovered: a button box, a pointer cursor, and a dot standing
     * in for the lane's markers that fills when the lane is on and hollows out
     * when it is off. Discoverability is the whole point — a bare text label
     * that happens to be clickable is not discoverable.
     */
    .lane-label {
      grid-column: 1;
      display: flex;
      align-items: center;
      gap: 6px;
      font: inherit;
      font-size: 11px;
      text-align: left;
      color: var(--secondary-text-color, #666);
      background: none;
      border: 1px solid transparent;
      border-radius: 4px;
      padding: 1px 4px;
      margin: 0;
      cursor: pointer;
      overflow: hidden;
      white-space: nowrap;
      min-width: 0;
    }
    .lane-name {
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .lane-dot {
      flex: none;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      border: 1px solid currentColor;
      background: currentColor;
    }
    .lane-label:hover,
    .lane-label:focus-visible {
      color: var(--primary-text-color);
      border-color: var(--divider-color, #ccc);
      background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
    }
    /* Switched off: the row stays, so there is something to click to get it
       back, but it reads as absent rather than empty. */
    .lane-label.lane-off {
      opacity: 0.55;
      text-decoration: line-through;
    }
    .lane-label.lane-off .lane-dot {
      background: transparent;
    }
    .lane-track.lane-off {
      opacity: 0.35;
    }
    .lanes-hidden {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 4px;
      font-size: 11px;
      color: var(--secondary-text-color, #666);
    }
    .lanes-hidden-show {
      font: inherit;
      cursor: pointer;
      padding: 1px 6px;
      border-radius: 4px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
    }
    .lane-track {
      position: relative;
      height: 14px;
      border-radius: 999px;
      background: var(--divider-color, #ddd);
    }
    .track { position: absolute; inset: 0; border-radius: 999px; background: var(--divider-color, #ddd); }
    .playhead { position: absolute; top: -2px; width: 2px; height: calc(100% + 4px); background: ${Wt(N)}; }
    .playhead-expanded { top: 0; bottom: 0; height: auto; transform: translateX(-50%); }
    /*
     * The clock rides the playhead rather than sitting in the header: while a
     * replay runs this is the only part of the card the eye is on, and a time
     * three inches away from it does not read as "where we are now".
     */
    .playhead-time {
      position: absolute;
      bottom: calc(100% + 4px);
      left: 50%;
      transform: translateX(-50%);
      padding: 1px 5px;
      border-radius: 4px;
      font-size: 11px;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      pointer-events: none;
      background: ${Wt(N)};
      color: var(--fp-skin-accent-ink, var(--text-primary-color, #fff));
    }
    .marker-cluster {
      position: absolute;
      top: 50%;
      transform: translate(-50%, -50%);
      width: 14px;
      height: 20px;
      cursor: pointer;
      pointer-events: auto;
    }
    .marker {
      position: absolute;
      left: 50%;
      top: calc(50% + var(--stack-offset, 0px));
      transform: translate(-50%, -50%);
      width: 8px;
      height: 8px;
      border-radius: 50%;
      border: none;
      background: var(--divider-color, #bbb);
      padding: 0;
      box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08);
    }
    /*
     * "Passed" — a marker the playhead has already crossed — used to be a class
     * written per marker, which meant every one of them re-rendered on every
     * frame of playback: 8,000 nodes rebuilt 20 times a second. Both numbers
     * are now plain custom properties, so the whole effect is one variable
     * written on the container and the markers themselves never change.
     *
     * clamp() is doing the comparison: the difference is scaled far past 1, so
     * it saturates to exactly 1 when the playhead is ahead of the marker and 0
     * when it is behind — a step function built out of arithmetic, because CSS
     * has no way to ask whether one length is greater than another.
     */
    .marker,
    .marker-cluster {
      --passed: clamp(0, (var(--playhead-pct, 0) - var(--marker-pct, 0) + 0.000001) * 1000000, 1);
    }
    .marker {
      transform: translate(-50%, -50%) scale(calc(1 + 0.2 * var(--passed)));
    }
    .timeline-empty { font-size: 12px; color: var(--secondary-text-color, #666); }
  `;
dt([
  M({ attribute: !1 })
], V.prototype, "events", 2);
dt([
  M({ type: Number })
], V.prototype, "startTime", 2);
dt([
  M({ type: Number })
], V.prototype, "endTime", 2);
dt([
  M({ type: Number })
], V.prototype, "currentTime", 2);
dt([
  M({ type: Boolean })
], V.prototype, "expanded", 2);
dt([
  ct()
], V.prototype, "_hidden", 2);
V = dt([
  Yt("easy-floorplan-history-timeline")
], V);
const an = -6, Wr = 6, li = 0.45, ge = 1, qr = "scale", Vr = "dim", ln = 0.92, cn = 80, dn = 260, Kr = 0.25, Gr = 4, Xr = 10, Zr = 1, ci = 14, Yr = 3, Jr = 140, Qr = "var(--fp-skin-glow, #ffd9a0)", hn = 0.18, me = 0.6, pn = 0.5, un = 0.45, ts = 0.5, es = 14, di = 34, fn = 34, ns = 16, hi = 80, pi = 0, ui = 360, is = "var(--fp-skin-furniture, #9e9e9e)", yn = 1e3, gn = 600;
function rs() {
  return { overlayScale: "plan" };
}
function ss(t) {
  return {
    ...t,
    walls: t.walls ?? [],
    openings: t.openings ?? [],
    items: t.items ?? [],
    texts: t.texts ?? [],
    furniture: t.furniture ?? [],
    trackers: t.trackers ?? [],
    areas: t.areas ?? []
  };
}
function os(t) {
  const e = /* @__PURE__ */ new Set();
  return t.map((n, i) => {
    let r = n.id || `floor_${i + 1}`;
    for (; e.has(r); ) r = `${r}_${i + 1}`;
    return e.add(r), r === n.id ? n : { ...n, id: r };
  });
}
function at(t) {
  return t.floors && t.floors.length ? os(t.floors.map(ss)) : [
    {
      id: "floor_main",
      name: "Floor 1",
      walls: t.walls ?? [],
      openings: t.openings ?? [],
      items: t.items ?? [],
      texts: t.texts ?? [],
      furniture: t.furniture ?? [],
      trackers: t.trackers ?? [],
      areas: t.areas ?? []
    }
  ];
}
function mn(t, e) {
  if (!e) return null;
  const n = t?.[e.entity]?.state;
  if (n == null || n === "unavailable" || n === "unknown") return !1;
  const i = n === "on" || n === "open" || n === "home" || n === "detected";
  return e.invert ? !i : i;
}
function bn(t, e) {
  if (!t || e == null || !Number.isFinite(e)) return null;
  const n = t.max - t.min;
  if (n === 0) return null;
  const i = (e - t.min) / n, r = Math.max(0, Math.min(1, i));
  return t.invert ? 1 - r : r;
}
const as = "airHandler", ls = "air handler", cs = "utility", ds = [
  "hvac",
  "ahu",
  "furnace",
  "ventilation"
], hs = {
  w: 60,
  h: 56
}, ps = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 7.142857
  },
  {
    line: [
      8,
      8,
      92,
      92
    ],
    role: "detail",
    opacity: 0.8
  },
  {
    line: [
      8,
      92,
      92,
      8
    ],
    role: "detail",
    opacity: 0.8
  }
], us = {
  id: as,
  name: ls,
  category: cs,
  keywords: ds,
  size: hs,
  parts: ps
}, fs = "bathtub", ys = "bathtub", gs = "bath", ms = [
  "bath",
  "tub"
], bs = {
  w: 150,
  h: 76
}, $s = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 5.263158
  },
  {
    rect: [
      6,
      12,
      88,
      76
    ],
    rx: 12,
    role: "line"
  },
  {
    circle: [
      14,
      50,
      5.5
    ],
    role: "thin"
  }
], vs = {
  id: fs,
  name: ys,
  category: gs,
  keywords: ms,
  size: bs,
  parts: $s
}, ws = "bed", _s = "bed", xs = "bedroom", ks = [
  "double",
  "mattress",
  "sleep"
], Ss = {
  w: 150,
  h: 200
}, As = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 2.666667
  },
  {
    line: [
      0,
      26,
      100,
      26
    ],
    role: "line"
  },
  {
    rect: [
      10,
      6,
      34,
      14
    ],
    rx: 2,
    role: "thin"
  },
  {
    rect: [
      56,
      6,
      34,
      14
    ],
    rx: 2,
    role: "thin"
  }
], Es = {
  id: ws,
  name: _s,
  category: xs,
  keywords: ks,
  size: Ss,
  parts: As
}, Ts = "chair", Cs = "chair", Ms = "living", Is = [
  "seat"
], Rs = {
  w: 44,
  h: 44
}, Os = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 9.090909
  },
  {
    line: [
      0,
      22,
      100,
      22
    ],
    role: "line"
  }
], Ls = {
  id: Ts,
  name: Cs,
  category: Ms,
  keywords: Is,
  size: Rs,
  parts: Os
}, Ps = "cornerShowerCurved", zs = "curved corner shower", Ns = "bath", Hs = [
  "shower",
  "corner",
  "cubicle",
  "stall",
  "dusche"
], Fs = {
  w: 100,
  h: 100
}, Ds = [
  {
    path: [
      [
        "M",
        100,
        0
      ],
      [
        "L",
        100,
        100
      ],
      [
        "L",
        94,
        100
      ],
      [
        "C",
        47,
        105,
        -5,
        53,
        0,
        6
      ],
      [
        "L",
        0,
        0
      ],
      [
        "Z"
      ]
    ],
    role: "body"
  }
], Us = {
  id: Ps,
  name: zs,
  category: Ns,
  keywords: Hs,
  size: Fs,
  parts: Ds
}, js = "desk", Bs = "desk", Ws = "living", qs = [
  "office",
  "workstation"
], Vs = {
  w: 120,
  h: 60
}, Ks = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 6.666667
  },
  {
    line: [
      0,
      55,
      100,
      55
    ],
    role: "detail"
  }
], Gs = {
  id: js,
  name: Bs,
  category: Ws,
  keywords: qs,
  size: Vs,
  parts: Ks
}, Xs = "dishwasher", Zs = "dishwasher", Ys = "kitchen", Js = [
  "dishes"
], Qs = {
  w: 60,
  h: 60
}, to = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 6.666667
  },
  {
    rect: [
      10,
      24,
      80,
      62
    ],
    rx: 5,
    role: "detail",
    opacity: 0.8
  },
  {
    line: [
      6,
      88,
      94,
      88
    ],
    role: "line"
  }
], eo = {
  id: Xs,
  name: Zs,
  category: Ys,
  keywords: Js,
  size: Qs,
  parts: to
}, no = "dryer", io = "dryer", ro = "utility", so = [
  "tumble dryer",
  "laundry"
], oo = {
  w: 60,
  h: 62
}, ao = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 6.666667
  },
  {
    line: [
      6,
      18,
      94,
      18
    ],
    role: "detail"
  },
  {
    circle: [
      50,
      56,
      30
    ],
    role: "line"
  },
  {
    circle: [
      50,
      56,
      13.5
    ],
    role: "detail"
  }
], lo = {
  id: no,
  name: io,
  category: ro,
  keywords: so,
  size: oo,
  parts: ao
}, co = "fishTank", ho = "fish tank", po = "living", uo = [
  "aquarium",
  "fish",
  "water"
], fo = {
  w: 100,
  h: 40
}, yo = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 10
  },
  {
    rect: [
      5,
      12,
      90,
      76
    ],
    role: "hint"
  },
  {
    ellipse: [
      32,
      40,
      7,
      9
    ],
    role: "thin"
  },
  {
    path: [
      [
        "M",
        39,
        40
      ],
      [
        "L",
        44,
        32
      ],
      [
        "L",
        44,
        48
      ],
      [
        "Z"
      ]
    ],
    role: "solid"
  },
  {
    ellipse: [
      68,
      60,
      7,
      9
    ],
    role: "thin"
  },
  {
    path: [
      [
        "M",
        61,
        60
      ],
      [
        "L",
        56,
        52
      ],
      [
        "L",
        56,
        68
      ],
      [
        "Z"
      ]
    ],
    role: "solid"
  },
  {
    circle: [
      82,
      32,
      4
    ],
    role: "hint"
  }
], go = {
  id: co,
  name: ho,
  category: po,
  keywords: uo,
  size: fo,
  parts: yo
}, mo = "fridge", bo = "fridge", $o = "kitchen", vo = [
  "refrigerator",
  "freezer"
], wo = {
  w: 60,
  h: 64
}, _o = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 6.666667
  },
  {
    line: [
      0,
      40,
      100,
      40
    ],
    role: "line"
  },
  {
    line: [
      84,
      12,
      84,
      30
    ],
    role: "line"
  },
  {
    line: [
      84,
      50,
      84,
      84
    ],
    role: "line"
  }
], xo = {
  id: mo,
  name: bo,
  category: $o,
  keywords: vo,
  size: wo,
  parts: _o
}, ko = "hotTub", So = "hot tub", Ao = "bath", Eo = [
  "jacuzzi",
  "spa",
  "whirlpool"
], To = {
  w: 120,
  h: 120
}, Co = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 3.333333
  },
  {
    circle: [
      50,
      50,
      36
    ],
    role: "line"
  },
  {
    circle: [
      27.68,
      27.68,
      5
    ],
    role: "hint",
    space: "square"
  },
  {
    circle: [
      72.32,
      27.68,
      5
    ],
    role: "hint",
    space: "square"
  },
  {
    circle: [
      27.68,
      72.32,
      5
    ],
    role: "hint",
    space: "square"
  },
  {
    circle: [
      72.32,
      72.32,
      5
    ],
    role: "hint",
    space: "square"
  }
], Mo = {
  id: ko,
  name: So,
  category: Ao,
  keywords: Eo,
  size: To,
  parts: Co
}, Io = "piano", Ro = "piano", Oo = "living", Lo = [
  "upright",
  "keyboard",
  "music"
], Po = {
  w: 140,
  h: 60
}, zo = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 6.666667
  },
  {
    line: [
      4,
      70,
      96,
      70
    ],
    role: "thin"
  },
  {
    repeat: 7,
    step: [
      12.5,
      0
    ],
    part: {
      line: [
        12.5,
        70,
        12.5,
        94
      ],
      role: "hint"
    }
  },
  {
    line: [
      4,
      22,
      96,
      22
    ],
    role: "hint",
    opacity: 0.5
  }
], No = {
  id: Io,
  name: Ro,
  category: Oo,
  keywords: Lo,
  size: Po,
  parts: zo
}, Ho = "plant", Fo = "plant", Do = "living", Uo = [
  "pot",
  "tree",
  "greenery"
], jo = {
  w: 44,
  h: 44
}, Bo = "ellipse", Wo = [
  {
    ellipse: [
      50,
      50,
      50,
      50
    ],
    role: "body"
  },
  {
    circle: [
      50,
      38,
      18
    ],
    role: "thin"
  },
  {
    circle: [
      34,
      58,
      18
    ],
    role: "thin"
  },
  {
    circle: [
      66,
      58,
      18
    ],
    role: "thin"
  }
], qo = {
  id: Ho,
  name: Fo,
  category: Do,
  keywords: Uo,
  size: jo,
  footprint: Bo,
  parts: Wo
}, Vo = "quarterTub", Ko = "corner hot tub", Go = "bath", Xo = [
  "hottub",
  "jacuzzi",
  "corner",
  "quarter",
  "spa",
  "whirlpool"
], Zo = {
  w: 140,
  h: 140
}, Yo = [
  {
    path: [
      [
        "M",
        100,
        0
      ],
      [
        "L",
        100,
        100
      ],
      [
        "C",
        50,
        100,
        0,
        50,
        0,
        0
      ],
      [
        "Z"
      ]
    ],
    role: "body"
  },
  {
    path: [
      [
        "M",
        85,
        5
      ],
      [
        "C",
        90,
        5,
        95,
        10,
        95,
        15
      ],
      [
        "L",
        95,
        95
      ],
      [
        "C",
        55,
        95,
        5,
        45,
        5,
        5
      ],
      [
        "Z"
      ]
    ],
    role: "line"
  },
  {
    path: [
      [
        "M",
        20,
        5
      ],
      [
        "C",
        75,
        10,
        90,
        25,
        95,
        80
      ]
    ],
    role: "detail"
  }
], Jo = {
  id: Vo,
  name: Ko,
  category: Go,
  keywords: Xo,
  size: Zo,
  parts: Yo
}, Qo = "roundTable", ta = "round table", ea = "living", na = [
  "dining",
  "circular"
], ia = {
  w: 100,
  h: 100
}, ra = "ellipse", sa = [
  {
    ellipse: [
      50,
      50,
      50,
      50
    ],
    role: "body"
  }
], oa = {
  id: Qo,
  name: ta,
  category: ea,
  keywords: na,
  size: ia,
  footprint: ra,
  parts: sa
}, aa = "rug", la = "rug", ca = "living", da = [
  "carpet",
  "mat"
], ha = {
  w: 180,
  h: 120
}, pa = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 12,
    role: "body",
    fillOpacity: 0.08,
    dash: [
      8,
      5
    ]
  },
  {
    rect: [
      10,
      10,
      80,
      80
    ],
    rx: 8,
    role: "detail",
    opacity: 0.6
  }
], ua = {
  id: aa,
  name: la,
  category: ca,
  keywords: da,
  size: ha,
  parts: pa
}, fa = "sectional", ya = "sectional (L)", ga = "living", ma = [
  "couch",
  "sofa",
  "corner",
  "chaise"
], ba = {
  w: 230,
  h: 180
}, $a = [
  {
    polygon: [
      [
        0,
        0
      ],
      [
        100,
        0
      ],
      [
        100,
        100
      ],
      [
        58,
        100
      ],
      [
        58,
        55
      ],
      [
        0,
        55
      ]
    ],
    role: "body"
  },
  {
    line: [
      0,
      16,
      100,
      16
    ],
    role: "line"
  },
  {
    line: [
      9,
      16,
      9,
      55
    ],
    role: "line"
  },
  {
    line: [
      58,
      16,
      58,
      100
    ],
    role: "line"
  }
], va = {
  id: fa,
  name: ya,
  category: ga,
  keywords: ma,
  size: ba,
  parts: $a
}, wa = "sink", _a = "sink", xa = "kitchen", ka = [
  "basin",
  "tap",
  "faucet"
], Sa = {
  w: 64,
  h: 48
}, Aa = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 8.333333
  },
  {
    rect: [
      12,
      18,
      76,
      50
    ],
    rx: 8.333333,
    role: "line"
  },
  {
    circle: [
      50,
      10,
      5
    ],
    role: "line"
  }
], Ea = {
  id: wa,
  name: _a,
  category: xa,
  keywords: ka,
  size: Sa,
  parts: Aa
}, Ta = "sofa", Ca = "sofa", Ma = "living", Ia = [
  "couch",
  "settee",
  "seat"
], Ra = {
  w: 170,
  h: 72
}, Oa = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 5.555556
  },
  {
    line: [
      0,
      30,
      100,
      30
    ],
    role: "line"
  },
  {
    line: [
      12,
      30,
      12,
      100
    ],
    role: "line"
  },
  {
    line: [
      88,
      30,
      88,
      100
    ],
    role: "line"
  }
], La = {
  id: Ta,
  name: Ca,
  category: Ma,
  keywords: Ia,
  size: Ra,
  parts: Oa
}, Pa = "stairs", za = "stairs", Na = "utility", Ha = [
  "steps",
  "staircase"
], Fa = {
  w: 90,
  h: 170
}, Da = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 4.444444
  },
  {
    repeat: 6,
    step: [
      0,
      14.285714
    ],
    part: {
      line: [
        0,
        14.285714,
        100,
        14.285714
      ],
      role: "thin"
    }
  },
  {
    line: [
      50,
      96.470588,
      50,
      3.529412
    ],
    role: "thin"
  },
  {
    path: [
      [
        "M",
        38,
        16
      ],
      [
        "L",
        50,
        2.352941
      ],
      [
        "L",
        62,
        16
      ]
    ],
    role: "thin"
  }
], Ua = {
  id: Pa,
  name: za,
  category: Na,
  keywords: Ha,
  size: Fa,
  parts: Da
}, ja = "stove", Ba = "stove", Wa = "kitchen", qa = [
  "cooker",
  "hob",
  "oven",
  "range"
], Va = {
  w: 64,
  h: 64
}, Ka = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 6.25
  },
  {
    circle: [
      28,
      28,
      16
    ],
    role: "line"
  },
  {
    circle: [
      72,
      28,
      16
    ],
    role: "line"
  },
  {
    circle: [
      28,
      72,
      16
    ],
    role: "line"
  },
  {
    circle: [
      72,
      72,
      16
    ],
    role: "line"
  }
], Ga = {
  id: ja,
  name: Ba,
  category: Wa,
  keywords: qa,
  size: Va,
  parts: Ka
}, Xa = "table", Za = "table", Ya = "living", Ja = [
  "dining"
], Qa = {
  w: 120,
  h: 80
}, tl = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 5
  }
], el = {
  id: Xa,
  name: Za,
  category: Ya,
  keywords: Ja,
  size: Qa,
  parts: tl
}, nl = "toilet", il = "toilet", rl = "bath", sl = [
  "wc",
  "loo",
  "lavatory"
], ol = {
  w: 48,
  h: 68
}, al = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 8.333333
  },
  {
    rect: [
      10,
      0,
      80,
      22
    ],
    rx: 6.25,
    role: "line"
  },
  {
    ellipse: [
      50,
      68,
      34,
      30
    ],
    role: "line"
  }
], ll = {
  id: nl,
  name: il,
  category: rl,
  keywords: sl,
  size: ol,
  parts: al
}, cl = "tv", dl = "tv", hl = "living", pl = [
  "television",
  "screen",
  "media"
], ul = {
  w: 110,
  h: 18
}, fl = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 22.222222
  },
  {
    line: [
      32,
      100,
      68,
      200
    ],
    role: "line"
  }
], yl = {
  id: cl,
  name: dl,
  category: hl,
  keywords: pl,
  size: ul,
  parts: fl
}, gl = "vanity", ml = "vanity", bl = "bath", $l = [
  "washbasin",
  "sink",
  "bathroom"
], vl = {
  w: 110,
  h: 55
}, wl = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 7.272727
  },
  {
    ellipse: [
      50,
      56,
      20,
      26
    ],
    role: "line"
  },
  {
    circle: [
      50,
      14,
      5
    ],
    role: "thin"
  }
], _l = {
  id: gl,
  name: ml,
  category: bl,
  keywords: $l,
  size: vl,
  parts: wl
}, xl = "wardrobe", kl = "wardrobe", Sl = "bedroom", Al = [
  "closet",
  "armoire",
  "cupboard"
], El = {
  w: 120,
  h: 55
}, Tl = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 7.272727
  },
  {
    line: [
      50,
      0,
      50,
      100
    ],
    role: "line"
  },
  {
    line: [
      44,
      40,
      44,
      60
    ],
    role: "line"
  },
  {
    line: [
      56,
      40,
      56,
      60
    ],
    role: "line"
  }
], Cl = {
  id: xl,
  name: kl,
  category: Sl,
  keywords: Al,
  size: El,
  parts: Tl
}, Ml = "washer", Il = "washer", Rl = "utility", Ol = [
  "washing machine",
  "laundry"
], Ll = {
  w: 60,
  h: 62
}, Pl = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 6.666667
  },
  {
    line: [
      6,
      18,
      94,
      18
    ],
    role: "detail"
  },
  {
    circle: [
      50,
      56,
      30
    ],
    role: "line"
  },
  {
    circle: [
      16,
      9,
      4.5
    ],
    role: "thin"
  }
], zl = {
  id: Ml,
  name: Il,
  category: Rl,
  keywords: Ol,
  size: Ll,
  parts: Pl
}, Nl = "waterHeater", Hl = "water heater", Fl = "utility", Dl = [
  "boiler",
  "cylinder",
  "tank"
], Ul = {
  w: 52,
  h: 52
}, jl = "ellipse", Bl = [
  {
    ellipse: [
      50,
      50,
      50,
      50
    ],
    role: "body"
  },
  {
    circle: [
      50,
      50,
      17
    ],
    role: "thin"
  }
], Wl = {
  id: Nl,
  name: Hl,
  category: Fl,
  keywords: Dl,
  size: Ul,
  footprint: jl,
  parts: Bl
}, ql = [
  "living",
  "bedroom",
  "kitchen",
  "bath",
  "utility",
  "other"
], te = (t) => Object.assign(/* @__PURE__ */ Object.create(null), t), Ie = (t, e) => typeof e == "string" && Object.prototype.hasOwnProperty.call(t, e) ? t[e] : void 0, $n = te({
  body: { width: 2, opacity: 1, fillOpacity: 0.12 },
  line: { width: 2, opacity: 1, fillOpacity: 0 },
  thin: { width: 1.5, opacity: 1, fillOpacity: 0 },
  detail: { width: 1.5, opacity: 0.7, fillOpacity: 0 },
  hint: { width: 1, opacity: 0.6, fillOpacity: 0 },
  solid: { width: 0, opacity: 0.7, fillOpacity: 1 }
}), Vl = [0, 0, 100, 100], Kl = 64, fi = 256, Gl = 256, Xl = 0.25, vn = 8, X = (t) => typeof t == "number" && Number.isFinite(t) ? t : null, mt = (t, e, n) => Math.min(n, Math.max(e, t));
function J(t, e) {
  if (!Array.isArray(t) || t.length !== e) return null;
  const n = [];
  for (const i of t) {
    const r = X(i);
    if (r === null) return null;
    n.push(r);
  }
  return n;
}
function Zl(t) {
  if (!Array.isArray(t) || t.length < 2 || t.length > fi) return null;
  const e = [];
  for (const n of t) {
    const i = J(n, 2);
    if (!i) return null;
    e.push([i[0], i[1]]);
  }
  return e;
}
const Yl = te({ M: 2, L: 2, Q: 4, C: 6, Z: 0 });
function Jl(t) {
  if (!Array.isArray(t) || !t.length || t.length > Gl) return null;
  const e = [];
  for (const n of t) {
    if (!Array.isArray(n) || typeof n[0] != "string") return null;
    const i = n[0].toUpperCase(), r = Ie(Yl, i);
    if (r === void 0) return null;
    const o = J(n.slice(1), r);
    if (!o) return null;
    e.push([i, ...o]);
  }
  return e[0]?.[0] !== "M" ? null : e;
}
function ut(t, e) {
  const n = Ie($n, t.role) ? t.role : e, i = $n[n], r = X(t.width), o = X(t.opacity), s = X(t.fillOpacity), a = Array.isArray(t.dash) ? t.dash.map(X) : null, l = a && a.length && a.length <= 8 && a.every((c) => c !== null) ? a.map((c) => mt(c, 0, 100)) : void 0;
  return {
    role: n,
    width: r === null ? i.width : n === "solid" ? mt(r, 0, vn) : mt(r, Xl, vn),
    opacity: o === null ? i.opacity : mt(o, 0, 1),
    fillOpacity: s === null ? i.fillOpacity : mt(s, 0, 1),
    dash: l
  };
}
function wn(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return null;
  const e = t, n = e.space === "square" ? "square" : "box";
  if ("line" in e) {
    const i = J(e.line, 4);
    return i ? { kind: "line", a: [i[0], i[1]], b: [i[2], i[3]], space: n, style: ut(e, "line") } : null;
  }
  if ("rect" in e) {
    const i = J(e.rect, 4);
    return !i || i[2] < 0 || i[3] < 0 ? null : {
      kind: "rect",
      x: i[0],
      y: i[1],
      w: i[2],
      h: i[3],
      rx: Math.max(0, X(e.rx) ?? 0),
      space: n,
      style: ut(e, "body")
    };
  }
  if ("circle" in e) {
    const i = J(e.circle, 3);
    return !i || i[2] < 0 ? null : { kind: "circle", cx: i[0], cy: i[1], r: i[2], space: n, style: ut(e, "line") };
  }
  if ("ellipse" in e) {
    const i = J(e.ellipse, 4);
    return !i || i[2] < 0 || i[3] < 0 ? null : {
      kind: "ellipse",
      cx: i[0],
      cy: i[1],
      rx: i[2],
      ry: i[3],
      space: n,
      style: ut(e, "line")
    };
  }
  if ("polygon" in e || "polyline" in e) {
    const i = "polygon" in e, r = Zl(i ? e.polygon : e.polyline);
    return r ? { kind: "poly", closed: i, pts: r, space: n, style: ut(e, i ? "body" : "line") } : null;
  }
  if ("path" in e) {
    const i = Jl(e.path);
    return i ? { kind: "path", cmds: i, space: n, style: ut(e, "line") } : null;
  }
  return null;
}
function Ql(t, e, n) {
  switch (t.kind) {
    case "line":
      return { ...t, a: [t.a[0] + e, t.a[1] + n], b: [t.b[0] + e, t.b[1] + n] };
    case "rect":
      return { ...t, x: t.x + e, y: t.y + n };
    case "circle":
      return { ...t, cx: t.cx + e, cy: t.cy + n };
    case "ellipse":
      return { ...t, cx: t.cx + e, cy: t.cy + n };
    case "poly":
      return { ...t, pts: t.pts.map(([i, r]) => [i + e, r + n]) };
    case "path":
      return {
        ...t,
        cmds: t.cmds.map((i) => {
          if (i[0] === "Z") return i;
          const r = i.slice(1).map((o, s) => o + (s % 2 === 0 ? e : n));
          return [i[0], ...r];
        })
      };
  }
}
function tc(t) {
  if (t && typeof t == "object" && "repeat" in t) {
    const n = t, i = X(n.repeat), r = J(n.step, 2), o = wn(n.part);
    if (i === null || !r || !o) return [];
    const s = mt(Math.round(i), 1, Kl);
    return Array.from({ length: s }, (a, l) => Ql(o, r[0] * l, r[1] * l));
  }
  const e = wn(t);
  return e ? [e] : [];
}
function Re(t, e, n) {
  const i = (h) => null;
  if (!t || typeof t != "object" || Array.isArray(t))
    return i();
  const r = t, o = typeof r.id == "string" && r.id.trim() ? r.id.trim() : e, s = j(o);
  if (!s || s !== o || !Array.isArray(r.parts)) return i();
  const a = [];
  for (const h of r.parts)
    for (const f of tc(h)) {
      if (a.length >= fi) break;
      a.push(f);
    }
  if (!a.length)
    return i();
  const l = r.size && typeof r.size == "object" ? r.size : {}, c = X(l.w), u = X(l.h), p = J(r.viewBox, 4);
  return {
    id: s,
    name: typeof r.name == "string" && r.name.trim() ? r.name.trim().slice(0, 60) : s,
    category: typeof r.category == "string" && ql.includes(r.category) ? r.category : "other",
    keywords: Array.isArray(r.keywords) ? r.keywords.filter((h) => typeof h == "string").slice(0, 12) : [],
    size: { w: c && c > 0 ? c : 60, h: u && u > 0 ? u : 60 },
    viewBox: p && p[2] > 0 && p[3] > 0 ? p : Vl,
    footprint: r.footprint === "ellipse" ? "ellipse" : "rect",
    parts: a
  };
}
const ec = Re({
  id: "unknown",
  name: "unknown",
  size: { w: 60, h: 60 },
  parts: [{ rect: [0, 0, 100, 100], rx: 6.666667 }]
}), Pt = (() => {
  const t = /* @__PURE__ */ Object.assign({ "../ef-furniture/airHandler.json": us, "../ef-furniture/bathtub.json": vs, "../ef-furniture/bed.json": Es, "../ef-furniture/chair.json": Ls, "../ef-furniture/cornerShowerCurved.json": Us, "../ef-furniture/desk.json": Gs, "../ef-furniture/dishwasher.json": eo, "../ef-furniture/dryer.json": lo, "../ef-furniture/fishTank.json": go, "../ef-furniture/fridge.json": xo, "../ef-furniture/hotTub.json": Mo, "../ef-furniture/piano.json": No, "../ef-furniture/plant.json": qo, "../ef-furniture/quarterTub.json": Jo, "../ef-furniture/roundTable.json": oa, "../ef-furniture/rug.json": ua, "../ef-furniture/sectional.json": va, "../ef-furniture/sink.json": Ea, "../ef-furniture/sofa.json": La, "../ef-furniture/stairs.json": Ua, "../ef-furniture/stove.json": Ga, "../ef-furniture/table.json": el, "../ef-furniture/toilet.json": ll, "../ef-furniture/tv.json": yl, "../ef-furniture/vanity.json": _l, "../ef-furniture/wardrobe.json": Cl, "../ef-furniture/washer.json": zl, "../ef-furniture/waterHeater.json": Wl }), e = te({});
  for (const [n, i] of Object.entries(t)) {
    const r = Re(i, n.split("/").pop()?.replace(/\.json$/, ""));
    r && (e[r.id] = r);
  }
  return e;
})();
function yi(t, e) {
  return Ie(t, e);
}
let _n, xn = Pt;
function kn(t) {
  if (!t || typeof t != "object") return Pt;
  if (t === _n) return xn;
  const e = te({});
  Object.assign(e, Pt);
  for (const [n, i] of Object.entries(t)) {
    const r = Re(i, n);
    r && (e[r.id] = r);
  }
  return _n = t, xn = e, e;
}
function Sn(t, e, n, i) {
  const [r, o, s, a] = t.viewBox, l = i === "square" ? Math.min(e, n) : e, c = i === "square" ? Math.min(e, n) : n, u = l / s, p = c / a;
  return {
    x: (h) => (h - r) * u - l / 2,
    y: (h) => (h - o) * p - c / 2,
    len: (h) => h * Math.min(u, p),
    sx: (h) => h * u,
    sy: (h) => h * p
  };
}
const O = (t) => Number.isFinite(t) ? t : 0;
function nc(t, e) {
  const n = t.fillOpacity > 0 ? e : "none", i = t.role === "solid" ? "none" : e;
  return { fill: n, stroke: i, style: t };
}
function ic(t, e, n) {
  const { fill: i, stroke: r, style: o } = nc(t.style, n), s = o.opacity < 1 ? o.opacity : y, a = o.dash?.length ? o.dash.join(" ") : y, l = o.fillOpacity > 0 && o.fillOpacity < 1 ? o.fillOpacity : y, c = o.role === "solid" ? y : o.width;
  switch (t.kind) {
    case "line":
      return $`<line x1=${O(e.x(t.a[0]))} y1=${O(e.y(t.a[1]))}
                       x2=${O(e.x(t.b[0]))} y2=${O(e.y(t.b[1]))}
                       fill="none" stroke=${r} stroke-width=${c}
                       stroke-dasharray=${a} opacity=${s} />`;
    case "rect":
      return $`<rect x=${O(e.x(t.x))} y=${O(e.y(t.y))}
                       width=${O(e.sx(t.w))} height=${O(e.sy(t.h))}
                       rx=${t.rx > 0 ? O(e.len(t.rx)) : y}
                       fill=${i} fill-opacity=${l}
                       stroke=${r} stroke-width=${c}
                       stroke-dasharray=${a} opacity=${s} />`;
    case "circle":
      return $`<circle cx=${O(e.x(t.cx))} cy=${O(e.y(t.cy))} r=${O(e.len(t.r))}
                         fill=${i} fill-opacity=${l}
                         stroke=${r} stroke-width=${c} opacity=${s} />`;
    case "ellipse":
      return $`<ellipse cx=${O(e.x(t.cx))} cy=${O(e.y(t.cy))}
                          rx=${O(e.sx(t.rx))} ry=${O(e.sy(t.ry))}
                          fill=${i} fill-opacity=${l}
                          stroke=${r} stroke-width=${c} opacity=${s} />`;
    case "poly": {
      const u = t.pts.map(([p, h]) => `${O(e.x(p))},${O(e.y(h))}`).join(" ");
      return t.closed ? $`<polygon points=${u}
                       fill=${i} fill-opacity=${l}
                       stroke=${r} stroke-width=${c}
                       stroke-linejoin="round" opacity=${s} />` : $`<polyline points=${u} fill="none"
                        stroke=${r} stroke-width=${c}
                        stroke-linejoin="round" opacity=${s} />`;
    }
    case "path": {
      const u = t.cmds.map(
        (p) => p[0] === "Z" ? "Z" : `${p[0]} ${p.slice(1).map((h, f) => f % 2 === 0 ? O(e.x(h)) : O(e.y(h))).join(" ")}`
      ).join(" ");
      return $`<path d=${u}
                       fill=${i} fill-opacity=${l}
                       stroke=${r} stroke-width=${c}
                       stroke-linejoin="round" opacity=${s} />`;
    }
  }
}
function rc(t, e, n, i) {
  const r = Sn(t, e, n, "box"), o = Sn(t, e, n, "square");
  return t.parts.map((s) => ic(s, s.space === "square" ? o : r, i));
}
const sc = /* @__PURE__ */ new Set(["light", "switch", "fan", "input_boolean"]);
function oc(t) {
  const e = t?.split(".")[0] ?? "";
  return sc.has(e) ? { action: "toggle" } : { action: "more-info" };
}
function Z(t) {
  return t !== void 0 && t.action !== "none";
}
function gi(t, e) {
  return e === "tap" ? t.tap_action ?? oc(t.entity) : e === "hold" ? t.hold_action : t.double_tap_action;
}
function ac(t, e) {
  if (!e || e.action === "none") return !1;
  switch (e.action) {
    case "toggle":
      return !!t.entity;
    case "more-info":
      return !!(e.entity ?? t.entity);
    case "navigate":
      return !!e.navigation_path;
    case "url":
      return !!e.url_path;
    case "perform-action":
    case "call-service":
      return mi(e) !== null;
    case "fire-dom-event":
      return !0;
    default:
      return !1;
  }
}
function lc(t) {
  return ["tap", "hold", "double_tap"].some(
    (e) => ac(t, gi(t, e))
  );
}
function mi(t) {
  const e = t.perform_action ?? t.service;
  if (!e || !e.includes(".")) return null;
  const [n, i] = e.split(".", 2);
  return { domain: n, service: i, data: t.data ?? t.service_data, target: t.target };
}
function At(t, e, n, i) {
  if (!(!i || i.action === "none")) {
    if (i.confirmation) {
      const r = typeof i.confirmation == "object" && i.confirmation.text || `Are you sure you want to ${i.action}?`;
      if (!globalThis.confirm?.(r)) return;
    }
    switch (i.action) {
      case "toggle":
        n.entity && e.callService("homeassistant", "toggle", { entity_id: n.entity });
        break;
      case "more-info": {
        const r = i.entity ?? n.entity;
        r && t.dispatchEvent(
          new CustomEvent("hass-more-info", { detail: { entityId: r }, bubbles: !0, composed: !0 })
        );
        break;
      }
      case "navigate":
        if (i.navigation_path) {
          history.pushState(null, "", i.navigation_path);
          const r = new Event("location-changed");
          r.detail = { replace: !1 }, window.dispatchEvent(r);
        }
        break;
      case "url":
        i.url_path && window.open(i.url_path);
        break;
      case "perform-action":
      case "call-service": {
        const r = mi(i);
        r && e.callService(r.domain, r.service, r.data, r.target);
        break;
      }
      case "fire-dom-event":
        t.dispatchEvent(new CustomEvent("ll-custom", { detail: i, bubbles: !0, composed: !0 }));
        break;
    }
  }
}
const cc = 0.75, Kt = 8, dc = 400;
function ce(t, e) {
  return typeof t == "number" && Number.isFinite(t) && t > 0 ? t : e;
}
function hc(t) {
  let e = 0;
  for (let n = 0, i = t.length - 1; n < t.length; i = n++)
    e += t[i].x * t[n].y - t[n].x * t[i].y;
  return e / 2;
}
function pc(t, e, n, i) {
  const r = i.x - n.x, o = i.y - n.y, s = r * r + o * o;
  if (s === 0) return Math.hypot(t - n.x, e - n.y);
  let a = ((t - n.x) * r + (e - n.y) * o) / s;
  return a = Math.max(0, Math.min(1, a)), Math.hypot(t - (n.x + a * r), e - (n.y + a * o));
}
function uc(t, e) {
  const n = [];
  for (let i = 0; i < t.length; i++) {
    const r = t[i], o = r.b.x - r.a.x, s = r.b.y - r.a.y, a = Math.hypot(o, s);
    if (a <= e) continue;
    const l = [0, 1], c = e / a;
    for (let u = 0; u < t.length; u++) {
      if (u === i) continue;
      const p = t[u], h = p.b.x - p.a.x, f = p.b.y - p.a.y, b = o * f - s * h;
      if (Math.abs(b) > 1e-9) {
        const g = ((p.a.x - r.a.x) * f - (p.a.y - r.a.y) * h) / b, m = ((p.a.x - r.a.x) * s - (p.a.y - r.a.y) * o) / b, w = e / Math.max(Math.hypot(h, f), 1e-9);
        g > c && g < 1 - c && m >= -w && m <= 1 + w && l.push(g);
        continue;
      }
      for (const g of [p.a, p.b]) {
        const m = ((g.x - r.a.x) * o + (g.y - r.a.y) * s) / (a * a);
        if (m <= c || m >= 1 - c) continue;
        const w = r.a.x + m * o, A = r.a.y + m * s;
        Math.hypot(g.x - w, g.y - A) <= e && l.push(m);
      }
    }
    l.sort((u, p) => u - p);
    for (let u = 1; u < l.length; u++) {
      const p = l[u - 1], h = l[u];
      h - p <= c || n.push({
        a: { x: r.a.x + p * o, y: r.a.y + p * s },
        b: { x: r.a.x + h * o, y: r.a.y + h * s }
      });
    }
  }
  return n;
}
function fc(t, e) {
  const n = [], i = /* @__PURE__ */ new Map(), r = (c) => Math.floor(c / e), o = (c) => {
    const u = r(c.x), p = r(c.y);
    for (let g = -1; g <= 1; g++)
      for (let m = -1; m <= 1; m++)
        for (const w of i.get(`${u + g}:${p + m}`) ?? [])
          if (Math.hypot(n[w].x - c.x, n[w].y - c.y) <= e) return w;
    const h = n.push({ x: c.x, y: c.y }) - 1, f = `${u}:${p}`, b = i.get(f);
    return b ? b.push(h) : i.set(f, [h]), h;
  }, s = /* @__PURE__ */ new Map(), a = (c) => {
    let u = s.get(c);
    return u || s.set(c, u = /* @__PURE__ */ new Set()), u;
  };
  for (const c of t) {
    const u = o(c.a), p = o(c.b);
    u !== p && (a(u).add(p), a(p).add(u));
  }
  const l = n.map(
    (c, u) => [...s.get(u) ?? []].sort(
      (p, h) => Math.atan2(n[p].y - c.y, n[p].x - c.x) - Math.atan2(n[h].y - c.y, n[h].x - c.x)
    )
  );
  return { points: n, neighbors: l };
}
function yc(t, e) {
  const { points: n, neighbors: i } = fc(t, e), r = /* @__PURE__ */ new Set(), o = [];
  for (let s = 0; s < n.length; s++)
    for (const a of i[s]) {
      if (r.has(`${s}>${a}`)) continue;
      const l = [];
      let c = s, u = a, p = !1;
      for (let h = 0; h <= n.length * n.length + 4; h++) {
        r.add(`${c}>${u}`), l.push(c);
        const f = i[u], b = f.indexOf(c), g = f[(b - 1 + f.length) % f.length];
        if (c = u, u = g, c === s && u === a) {
          p = !0;
          break;
        }
      }
      p && l.length >= 3 && o.push(l.map((h) => ({ x: n[h].x, y: n[h].y })));
    }
  return o;
}
function gc(t, e, n) {
  for (let i = 0, r = t.length - 1; i < t.length; r = i++)
    for (const o of e)
      if (pc(o.x, o.y, t[r], t[i]) <= n) return !0;
  return !1;
}
function mc(t, e, n = {}) {
  const i = ce(n.weldEps, cc), r = ce(n.openingEps, Kt), o = ce(n.minArea, dc);
  if (t.length < 3) return [];
  const s = uc(
    t.map((l) => ({ a: { x: l.x1, y: l.y1 }, b: { x: l.x2, y: l.y2 } })),
    i
  );
  return yc(s, i).map((l) => ({ ring: l, area: hc(l) })).filter((l) => l.area >= o && !gc(l.ring, e, r)).sort((l, c) => c.area - l.area).map((l) => l.ring);
}
const An = /* @__PURE__ */ new WeakMap();
function bc(t, e) {
  const n = An.get(t);
  if (n && n.openings === e) return n.out;
  const i = mc(t, e);
  return An.set(t, { openings: e, out: i }), i;
}
const F = 8, $c = 0.05, Mt = "—";
function zt(t, e) {
  if (!e || !t) return Mt;
  const n = t.states[e];
  return n ? t.formatEntityState(n) : Mt;
}
function vc(t, e, n) {
  if (t.formatEntityState !== e.formatEntityState || t.formatEntityAttributeValue !== e.formatEntityAttributeValue) return !0;
  for (const i of n)
    if (t.states[i] !== e.states[i]) return !0;
  return !1;
}
function wc(t) {
  const e = /* @__PURE__ */ new Set();
  (t.sunDimming || t.sunlight && !ne(t)) && e.add("sun.sun");
  for (const n of at(t)) {
    for (const i of n.openings) {
      i.entity && e.add(i.entity), i.shutterEntity && e.add(i.shutterEntity), i.secondaryEntity && e.add(i.secondaryEntity);
      for (const r of i.extraEntities ?? []) r && e.add(r);
      i.shutterSecondaryEntity && e.add(i.shutterSecondaryEntity);
    }
    for (const i of n.items) {
      i.entity && e.add(i.entity), i.hideEntity && e.add(i.hideEntity), i.hideStateEntity && e.add(i.hideStateEntity), i.hideBadgeEntity && e.add(i.hideBadgeEntity);
      for (const r of ee(i)) r.entity && e.add(r.entity);
    }
    for (const i of n.texts)
      i.entity && e.add(i.entity);
    for (const i of n.furniture)
      i.entity && e.add(i.entity);
    for (const i of n.areas)
      i.entity && e.add(i.entity);
    for (const i of n.trackers)
      for (const r of [i.xSensor, i.ySensor])
        r?.entity && e.add(r.entity), r?.presence?.entity && e.add(r.presence.entity);
  }
  return e;
}
function Oe(t, e, n) {
  if (!e || !t) return Mt;
  const i = t.states[e];
  if (!i) return Mt;
  const r = t.formatEntityAttributeValue;
  if (typeof r == "function") return r(i, n);
  const o = i.attributes?.[n];
  return o == null || o === "" ? Mt : String(o);
}
function _c(t, e, n) {
  const i = n.entity || (n.attribute ? e.entity : void 0);
  return i ? n.attribute ? Oe(t, i, n.attribute) : zt(t, i) : "";
}
function ee(t) {
  return [...t.secondaryEntity || t.secondaryAttribute ? [{ entity: t.secondaryEntity, attribute: t.secondaryAttribute }] : [], ...t.readings ?? []];
}
function xc(t, e) {
  return e.attribute ? Oe(t, e.entity, e.attribute) : zt(t, e.entity);
}
function kc(t, e) {
  if (!e.entity) return e.text ?? "";
  const n = e.attribute ? Oe(t, e.entity, e.attribute) : zt(t, e.entity);
  return e.text ? `${e.text} ${n}` : n;
}
function Le(t, e) {
  return bi(t, e)?.color;
}
function bi(t, e) {
  if (!t?.length) return;
  const n = typeof e == "number" ? e : Number(e), i = typeof e != "boolean" && e !== "" && e != null && Number.isFinite(n), r = e == null ? "" : String(e).trim().toLowerCase();
  let o, s, a;
  for (const l of t)
    !l || typeof l != "object" || typeof l.color != "string" || (typeof l.state == "string" && l.state !== "" ? o === void 0 && r !== "" && l.state.trim().toLowerCase() === r && (o = l) : typeof l.above == "number" ? i && n > l.above && (!s || l.above > (s.above ?? -1 / 0)) && (s = l) : a === void 0 && (a = l));
  return o ?? s ?? a;
}
function Sc(t, e) {
  if (!t.entity) return;
  const n = Le(t.stateColor, e);
  if (n) return P(n);
  if (t.activeColor && et(t.entity, e)) return P(t.activeColor);
}
function En(t, e) {
  if (!t.entity) return;
  const n = Le(t.stateColor, e);
  if (n) return P(n);
  if (t.activeColor && et(t.entity, e)) return P(t.activeColor);
}
function $i(t, e) {
  if (!e || e.state !== "on") return;
  const n = e.attributes ?? {}, i = n.brightness, r = typeof i == "number" && Number.isFinite(i) ? Math.max(0, Math.min(255, i)) : void 0, o = r === void 0 ? me : hn + (me - hn) * (r / 255), s = L(t.glowRadius, Jr) * (r === void 0 ? 1 : pn + (1 - pn) * (r / 255)), a = n.rgb_color;
  if (Array.isArray(a) && a.length >= 3) {
    const [l, c, u] = a;
    if ([l, c, u].every((p) => typeof p == "number" && Number.isFinite(p))) {
      const p = (f) => Math.max(0, Math.min(255, Math.round(f))), h = P(`rgb(${p(l)}, ${p(c)}, ${p(u)})`);
      if (h) return { color: h, opacity: o, radius: s };
    }
  }
  return { color: q(t.glowColor, Qr), opacity: o, radius: s };
}
function Ac(t) {
  if (!t || t.state !== "on") return;
  const e = t.attributes ?? {}, n = e.rgb_color;
  if (!Array.isArray(n) || n.length < 3) return;
  const [i, r, o] = n;
  if (![i, r, o].every((u) => typeof u == "number" && Number.isFinite(u))) return;
  const s = e.brightness, a = typeof s == "number" && Number.isFinite(s) ? Math.max(0, Math.min(255, s)) : void 0, l = a === void 0 ? 1 : un + (1 - un) * (a / 255), c = (u) => Math.max(0, Math.min(255, Math.round(u * l)));
  return P(`rgb(${c(i)}, ${c(r)}, ${c(o)})`);
}
function Pe(t, e, n) {
  const i = n.x2 - n.x1, r = n.y2 - n.y1, o = i * i + r * r, s = o === 0 ? 0 : Math.max(0, Math.min(1, ((t - n.x1) * i + (e - n.y1) * r) / o)), a = n.x1 + s * i, l = n.y1 + s * r;
  return Math.hypot(t - a, e - l);
}
function ze(t, e, n, i, r) {
  const o = r.x2 - r.x1, s = r.y2 - r.y1, a = n * s - i * o;
  if (Math.abs(a) < 1e-12) return;
  const l = r.x1 - t, c = r.y1 - e, u = (l * s - c * o) / a, p = (l * i - c * n) / a;
  if (!(u <= 1e-9 || p < 0 || p > 1))
    return u;
}
function Ec(t, e, n, i, r) {
  const o = t.x2 - t.x1, s = t.y2 - t.y1, a = [-o, o, -s, s], l = [t.x1 - e, i - t.x1, t.y1 - n, r - t.y1];
  let c = 0, u = 1;
  for (let p = 0; p < 4; p++) {
    if (a[p] === 0) {
      if (l[p] < 0) return;
      continue;
    }
    const h = l[p] / a[p];
    if (a[p] < 0) {
      if (h > u) return;
      h > c && (c = h);
    } else {
      if (h < c) return;
      h < u && (u = h);
    }
  }
  return {
    ...t,
    x1: t.x1 + c * o,
    y1: t.y1 + c * s,
    x2: t.x1 + u * o,
    y2: t.y1 + u * s
  };
}
function vi(t, e, n, i) {
  if (D(t) === "fixed") return 0;
  const r = Math.max(0, Math.min(1, e)), o = Math.max(0, Math.min(1, n ?? e));
  if (D(t) === "swing") {
    const s = Ht(t);
    if (s > 2) {
      let a = r + o;
      for (let l = 2; l < s; l++) a += Math.max(0, Math.min(1, i?.[l - 2] ?? e));
      return a / s;
    }
    return s === 2 ? (r + o) / 2 : r * He(t);
  }
  if (D(t) === "awning") return r;
  switch (Fe(t)) {
    case "biparting":
      return (r + o) / 2;
    case "biparting-bypass":
    case "converging":
      return (r + o) / 4;
    default:
      return r;
  }
}
function Tc(t, e, n, i, r) {
  return i !== void 0 && i <= 0 ? [0, 0] : Li(t) && D(t) !== "roll" ? [0, 1] : Cc(t, e, n, r);
}
function Cc(t, e, n, i) {
  const r = vi(t, e, n, i), o = [(1 - r) / 2, (1 + r) / 2];
  if (He(t) < 1) {
    const c = [0, r];
    return t.flipH ? [1 - c[1], 1 - c[0]] : c;
  }
  if (D(t) !== "swing" || Ht(t) !== 2) return o;
  const s = Math.max(0, Math.min(1, e)), a = Math.max(0, Math.min(1, n ?? e)), l = [0.5 - s / 2, 0.5 + a / 2];
  return t.flipH ? [1 - l[1], 1 - l[0]] : l;
}
function wi(t, e, n) {
  const i = [];
  for (const o of e) {
    const s = n(o), a = (c) => Math.max(0, Math.min(1, c)), l = typeof s == "number" ? [(1 - a(s)) / 2, (1 + a(s)) / 2] : [a(Math.min(s[0], s[1])), a(Math.max(s[0], s[1]))];
    l[1] > l[0] && i.push({ o, span: l });
  }
  if (!i.length) return t;
  const r = [];
  for (const o of t) {
    const s = o.x2 - o.x1, a = o.y2 - o.y1, l = s * s + a * a;
    if (l === 0) {
      r.push(o);
      continue;
    }
    const c = Math.sqrt(l), u = [];
    for (const { o: m, span: w } of i) {
      if (Pe(m.x, m.y, o) > Kt) continue;
      const A = ((m.x - o.x1) * s + (m.y - o.y1) * a) / l, d = Math.cos(m.angle * Math.PI / 180) * s + Math.sin(m.angle * Math.PI / 180) * a >= 0 ? 1 : -1, v = (H) => d * (H - 0.5) * m.length / c, x = A + v(w[0]), E = A + v(w[1]), k = Math.max(0, Math.min(x, E)), I = Math.min(1, Math.max(x, E));
      I > k && u.push([k, I]);
    }
    if (!u.length) {
      r.push(o);
      continue;
    }
    u.sort((m, w) => m[0] - w[0]);
    const p = [u[0]];
    for (const m of u.slice(1)) {
      const w = p[p.length - 1];
      m[0] <= w[1] ? w[1] = Math.max(w[1], m[1]) : p.push(m);
    }
    const h = (m) => ({ x: o.x1 + s * m, y: o.y1 + a * m });
    let f = 0, b = 0;
    const g = (m, w) => {
      if ((w - m) * c < F / 2) return;
      const A = h(m), d = h(w);
      r.push({ id: `${o.id}#${b++}`, x1: A.x, y1: A.y, x2: d.x, y2: d.y });
    };
    for (const [m, w] of p)
      g(f, m), f = w;
    g(f, 1);
  }
  return r;
}
function _i(t, e, n, i) {
  const r = i.filter((p) => {
    const h = Pe(t, e, p);
    return h < n && h > F;
  });
  if (!r.length) return;
  const o = n * 1.01, s = [
    { id: "b1", x1: t - o, y1: e - o, x2: t + o, y2: e - o },
    { id: "b2", x1: t + o, y1: e - o, x2: t + o, y2: e + o },
    { id: "b3", x1: t + o, y1: e + o, x2: t - o, y2: e + o },
    { id: "b4", x1: t - o, y1: e + o, x2: t - o, y2: e - o }
  ], a = r.map((p) => Ec(p, t - o, e - o, t + o, e + o)).filter((p) => p !== void 0);
  if (!a.length) return;
  const l = [...a, ...s], c = [];
  for (const p of l)
    for (const [h, f] of [
      [p.x1, p.y1],
      [p.x2, p.y2]
    ]) {
      const b = Math.atan2(f - e, h - t);
      for (const g of [b - 1e-4, b, b + 1e-4]) {
        const m = Math.cos(g), w = Math.sin(g);
        let A = 1 / 0;
        for (const d of l) {
          const v = ze(t, e, m, w, d);
          v !== void 0 && v < A && (A = v);
        }
        A < 1 / 0 && c.push({ x: t + m * A, y: e + w * A, a: g });
      }
    }
  c.sort((p, h) => p.a - h.a);
  const u = (p) => Math.round(p * 100) / 100;
  return c.map(({ x: p, y: h }) => ({ x: u(p), y: u(h) }));
}
function Mc(t, e, n, i) {
  const r = e.radius, o = i?.length ? _i(t.x, t.y, r, i) : void 0, s = `${n}-clip`;
  return $`
    ${o ? $`<clipPath id=${s}>
                <polygon points=${o.map((a) => `${a.x},${a.y}`).join(" ")} />
              </clipPath>` : y}
    <radialGradient id=${n} gradientUnits="userSpaceOnUse"
                    cx=${t.x} cy=${t.y} r=${r}>
      <stop offset="0" stop-color=${e.color} stop-opacity=${e.opacity} />
      <stop offset="1" stop-color=${e.color} stop-opacity="0" />
    </radialGradient>
    <circle class="fp-glow" cx=${t.x} cy=${t.y} r=${r}
            fill=${`url(#${n})`}
            clip-path=${o ? `url(#${s})` : y} />`;
}
function Ic(t, e, n, i, r, o) {
  const s = t.map((l) => {
    if (!l.glow) return;
    const c = $i(l, e?.[l.entity]);
    if (c)
      return {
        // Normalized against the glow's own ceiling, so a full-brightness lamp
        // clears the dim entirely and a dim one clears proportionally.
        strength: Math.max(0, Math.min(1, c.opacity / me)),
        // Straight off the paint, so the clearing tracks the pool as it shrinks
        // with brightness (issue #123) instead of staying at the configured size.
        radius: c.radius
      };
  });
  if (!s.some((l) => l !== void 0)) return y;
  const a = F;
  return $`
    <defs>
      <mask id=${r} maskUnits="userSpaceOnUse"
            x=${-a} y=${-a} width=${n + a * 2} height=${i + a * 2}>
        <rect x=${-a} y=${-a} width=${n + a * 2} height=${i + a * 2}
              fill="white" />
        ${t.map((l, c) => {
    const u = s[c];
    if (u === void 0) return y;
    const { strength: p, radius: h } = u, f = `${r}-${c}`, b = o?.length ? _i(l.x, l.y, h, o) : void 0, g = `${f}-clip`;
    return $`
            ${b ? $`<clipPath id=${g}>
                        <polygon points=${b.map((m) => `${m.x},${m.y}`).join(" ")} />
                      </clipPath>` : y}
            <radialGradient id=${f} gradientUnits="userSpaceOnUse"
                            cx=${l.x} cy=${l.y} r=${h}>
              <stop offset="0" stop-color="#000" stop-opacity=${p} />
              <stop offset="1" stop-color="#000" stop-opacity="0" />
            </radialGradient>
            <circle cx=${l.x} cy=${l.y} r=${h} fill=${`url(#${f})`}
                    clip-path=${b ? `url(#${g})` : y} />`;
  })}
      </mask>
    </defs>`;
}
function Rc(t, e, n, i, r = Pt) {
  const o = F;
  return $`
    <defs>
      <mask id=${i} maskUnits="userSpaceOnUse"
            x=${-o} y=${-o} width=${e + o * 2} height=${n + o * 2}>
        <rect x=${-o} y=${-o} width=${e + o * 2} height=${n + o * 2}
              fill="white" />
        ${t.map((s) => {
    const a = s.angle ? `rotate(${s.angle} ${s.x} ${s.y})` : void 0, l = yi(r, s.type)?.footprint === "ellipse", c = 1 - ts;
    return l ? $`<ellipse cx=${s.x} cy=${s.y} rx=${s.w / 2} ry=${s.h / 2}
                           fill="#000" fill-opacity=${c} transform=${a ?? y} />` : $`<rect x=${s.x - s.w / 2} y=${s.y - s.h / 2} width=${s.w} height=${s.h}
                        fill="#000" fill-opacity=${c} transform=${a ?? y} />`;
  })}
      </mask>
    </defs>`;
}
function Oc(t, e, n) {
  return t.enableHideByEntity ? (t.hideEntity || t.entity, Ne(
    e,
    t.hideMode,
    t.hideState,
    t.hideOperator,
    t.hideThreshold,
    t.hideInvert
  )) : t.hideWhenInactive ? t.entity ? !et(t.entity, e) : !0 : !1;
}
function Lc(t, e) {
  return t.showOnlyWhenZoomed ? e ? t.area ? t.area !== e.id && t.area !== e.name : !rh(e.points ?? [], t.x, t.y) : !0 : !1;
}
function Pc(t, e, n) {
  if (!t.enableHideBadgeByEntity) return !1;
  let i = e;
  if (n) {
    const r = t.hideBadgeEntity || t.entity;
    r && n.states[r] && (i = t.hideBadgeAttribute && n.states[r].attributes ? String(n.states[r].attributes[t.hideBadgeAttribute]) : n.states[r].state);
  }
  return Ne(
    i,
    t.hideBadgeMode,
    t.hideBadgeMatch,
    // Ensure this property is correctly mapped in your types, or use hideBadgeState
    t.hideBadgeOperator,
    t.hideBadgeThreshold,
    t.hideBadgeInvert
  );
}
const zc = 12;
function Nc(t, e) {
  const n = [];
  if (e.showName) {
    const r = e.entity ? t?.states[e.entity]?.attributes?.friendly_name : void 0, o = e.name || r || e.entity;
    o && n.push(o);
  }
  let i = !1;
  if (e.enableHideStateByEntity && t) {
    const r = e.hideStateEntity || e.entity;
    let o;
    r && t.states[r] && (o = e.hideStateAttribute && t.states[r].attributes ? t.states[r].attributes[e.hideStateAttribute] : t.states[r].state), i = Ne(
      o,
      e.hideStateMode,
      e.hideStateMatch,
      e.hideStateOperator,
      e.hideStateThreshold,
      e.hideStateInvert
    );
  }
  if (e.entity && (e.showState ?? e.kind === "sensor") && !i && n.push(xc(t, e)), !i)
    for (const r of ee(e)) {
      if (r.showState === !1) continue;
      const o = _c(t, e, r);
      o && n.push(o);
    }
  return n.join(" · ");
}
const Tn = /* @__PURE__ */ new Set(["unavailable", "unknown"]);
function Ne(t, e = "state", n, i = "==", r, o = !1) {
  if (t == null || t === "") return !1;
  let s = !1;
  if (e === "threshold") {
    if (r == null) return !1;
    const a = Number(t);
    if (!Number.isFinite(a)) return !1;
    switch (i) {
      case "<":
        s = a < r;
        break;
      case "<=":
        s = a <= r;
        break;
      case "==":
        s = a === r;
        break;
      case "!=":
        s = a !== r;
        break;
      case ">=":
        s = a >= r;
        break;
      case ">":
        s = a > r;
        break;
      default:
        return !1;
    }
  } else {
    if (n == null || String(n).trim() === "") return !1;
    const a = String(t).trim().toLowerCase(), l = String(n).trim().toLowerCase();
    if (Tn.has(a) && !Tn.has(l))
      return !1;
    s = i === "!=" ? a !== l : a === l;
  }
  return o ? !s : s;
}
function Hc(t) {
  const e = t.labelPosition;
  return e === "left" || e === "right" ? e : "below";
}
function Fc(t) {
  return Math.min(40, Math.max(8, L(t, zc)));
}
function Dc(t, e) {
  if (!t.disableLabelColor) return e;
  if (t.useCustomLabelColor)
    return P(t.labelCustomColor) ?? void 0;
}
function Uc(t) {
  return Math.min(40, Math.max(8, L(t, ci)));
}
function jc(t) {
  return Math.min(Cr, Math.max(2, L(t, F)));
}
function Bc(t) {
  return t === void 0 ? "" : `stroke-width:${jc(t)};`;
}
function Wc(t) {
  return t === "plan" ? "plan" : "fixed";
}
function U(t, e) {
  return e === "plan" ? `calc(${t} * var(--fp-u, 1px))` : `${t}px`;
}
function qc(t, e) {
  return e !== "plan" && t === void 0 ? "" : `font-size:${U(Uc(t), e)};`;
}
function Cn(t) {
  switch (t) {
    case "light":
      return "mdi:lightbulb";
    case "switch":
      return "mdi:toggle-switch";
    case "sensor":
      return "mdi:gauge";
    case "binary_sensor":
      return "mdi:radiobox-marked";
    case "climate":
      return "mdi:thermostat";
    case "cover":
      return "mdi:window-shutter";
    case "media_player":
      return "mdi:television";
    case "fan":
      return "mdi:fan";
    case "camera":
      return "mdi:cctv";
    case "lock":
      return "mdi:lock";
    case "humidifier":
      return "mdi:air-humidifier";
    case "vacuum":
      return "mdi:robot-vacuum";
    default:
      return "mdi:circle";
  }
}
const Vc = {
  media_player: { on: "mdi:television-play", off: "mdi:television-off" },
  fan: { on: "mdi:fan", off: "mdi:fan-off" },
  lock: { on: "mdi:lock-open-variant", off: "mdi:lock" },
  camera: { on: "mdi:cctv", off: "mdi:cctv-off" },
  humidifier: { on: "mdi:air-humidifier", off: "mdi:air-humidifier-off" },
  vacuum: { on: "mdi:robot-vacuum", off: "mdi:robot-vacuum-variant" }
}, Kc = {
  paused: "mdi:television-pause",
  idle: "mdi:television"
}, Gc = {
  off: "mdi:power",
  heat: "mdi:fire",
  cool: "mdi:snowflake",
  heat_cool: "mdi:sun-snowflake-variant",
  auto: "mdi:thermostat-auto",
  dry: "mdi:water-percent",
  fan_only: "mdi:fan"
}, Xc = {
  "clear-night": "mdi:weather-night",
  cloudy: "mdi:weather-cloudy",
  exceptional: "mdi:alert-circle-outline",
  fog: "mdi:weather-fog",
  hail: "mdi:weather-hail",
  lightning: "mdi:weather-lightning",
  "lightning-rainy": "mdi:weather-lightning-rainy",
  partlycloudy: "mdi:weather-partly-cloudy",
  pouring: "mdi:weather-pouring",
  rainy: "mdi:weather-rainy",
  snowy: "mdi:weather-snowy",
  "snowy-rainy": "mdi:weather-snowy-rainy",
  sunny: "mdi:weather-sunny",
  windy: "mdi:weather-windy",
  "windy-variant": "mdi:weather-windy-variant"
}, Zc = {
  battery: { on: "mdi:battery-alert", off: "mdi:battery" },
  battery_charging: { on: "mdi:battery-charging", off: "mdi:battery" },
  carbon_monoxide: { on: "mdi:smoke-detector-alert", off: "mdi:smoke-detector" },
  cold: { on: "mdi:snowflake", off: "mdi:thermometer" },
  connectivity: { on: "mdi:check-network-outline", off: "mdi:close-network-outline" },
  door: { on: "mdi:door-open", off: "mdi:door-closed" },
  garage_door: { on: "mdi:garage-open", off: "mdi:garage" },
  gas: { on: "mdi:alert-circle", off: "mdi:check-circle" },
  heat: { on: "mdi:fire", off: "mdi:thermometer" },
  light: { on: "mdi:brightness-7", off: "mdi:brightness-5" },
  lock: { on: "mdi:lock-open", off: "mdi:lock" },
  moisture: { on: "mdi:water", off: "mdi:water-off" },
  motion: { on: "mdi:motion-sensor", off: "mdi:motion-sensor-off" },
  occupancy: { on: "mdi:home", off: "mdi:home-outline" },
  opening: { on: "mdi:square-outline", off: "mdi:square" },
  plug: { on: "mdi:power-plug", off: "mdi:power-plug-off" },
  power: { on: "mdi:power-plug", off: "mdi:power-plug-off" },
  presence: { on: "mdi:home", off: "mdi:home-outline" },
  problem: { on: "mdi:alert-circle", off: "mdi:check-circle" },
  running: { on: "mdi:play", off: "mdi:stop" },
  safety: { on: "mdi:alert-circle", off: "mdi:check-circle" },
  smoke: { on: "mdi:smoke-detector-variant-alert", off: "mdi:smoke-detector-variant" },
  sound: { on: "mdi:music-note", off: "mdi:music-note-off" },
  tamper: { on: "mdi:vibrate", off: "mdi:check-circle" },
  vibration: { on: "mdi:vibrate", off: "mdi:crop-portrait" },
  window: { on: "mdi:window-open", off: "mdi:window-closed" }
}, Yc = {
  temperature: "mdi:thermometer",
  humidity: "mdi:water-percent",
  battery: "mdi:battery",
  power: "mdi:flash",
  energy: "mdi:lightning-bolt",
  illuminance: "mdi:brightness-5",
  pressure: "mdi:gauge",
  carbon_dioxide: "mdi:molecule-co2",
  pm25: "mdi:air-filter",
  signal_strength: "mdi:wifi",
  voltage: "mdi:sine-wave",
  current: "mdi:current-ac"
}, Jc = {
  garage: { on: "mdi:garage-open", off: "mdi:garage" },
  garage_door: { on: "mdi:garage-open", off: "mdi:garage" },
  door: { on: "mdi:door-open", off: "mdi:door-closed" },
  gate: { on: "mdi:gate-open", off: "mdi:gate" },
  window: { on: "mdi:window-open", off: "mdi:window-closed" },
  blind: { on: "mdi:blinds-open", off: "mdi:blinds" },
  shade: { on: "mdi:roller-shade", off: "mdi:roller-shade-closed" },
  shutter: { on: "mdi:window-shutter-open", off: "mdi:window-shutter" },
  curtain: { on: "mdi:curtains", off: "mdi:curtains-closed" },
  awning: { on: "mdi:awning-outline", off: "mdi:awning-outline" }
};
function Qc(t) {
  return t === "on" || t === "open" || t === "home" || t === "playing";
}
const td = {
  lock: /* @__PURE__ */ new Set(["unlocked", "unlocking", "open", "opening"]),
  vacuum: /* @__PURE__ */ new Set(["cleaning", "returning"]),
  camera: /* @__PURE__ */ new Set(["recording", "streaming"]),
  // A climate entity's state *is* its HVAC mode (issue #206) — "cool",
  // "heat", "dry"… never the generic "on" the fallback test looks for, so
  // every mode but the literal "off" read as off forever: the active
  // highlight never lit, and a configured iconAnimation never played on a
  // unit that was very much running. Every mode HA's own climate.HVACMode
  // enum defines, off excluded.
  climate: /* @__PURE__ */ new Set(["auto", "cool", "dry", "fan_only", "heat", "heat_cool"]),
  // Same trap, one domain over: a paused or idle player is still switched
  // on, just not mid-playback, and "playing" alone left everything else
  // reading as off. "standby" is the one state that means the device itself
  // dropped to low power, so it stays out.
  media_player: /* @__PURE__ */ new Set(["on", "idle", "playing", "paused", "buffering"])
};
function et(t, e) {
  if (!e || e === "unavailable" || e === "unknown") return !1;
  const n = t?.split(".")[0] ?? "", i = td[n];
  return i ? i.has(e) : Qc(e);
}
const ed = {
  fan: "spin",
  media_player: "pulse",
  vacuum: "pulse"
};
function nd(t) {
  return ed[t?.split(".")[0] ?? ""];
}
const id = /* @__PURE__ */ new Set(["idle", "off"]);
function rd(t) {
  const e = t?.hvac_action;
  return typeof e != "string" ? !0 : !id.has(e);
}
function sd(t, e, n) {
  const i = t.iconAnimation ?? "auto";
  if (i !== "none" && et(t.entity, e)) {
    if (t.entity?.split(".")[0] === "climate") {
      if (!rd(n)) return;
      if (e === "fan_only") return "spin";
    }
    return i === "spin" || i === "pulse" ? i : nd(t.entity);
  }
}
function xi(t, e, n, i) {
  const r = t.split(".")[0];
  if (r === "climate")
    return Gc[i ?? ""] ?? (n ? "mdi:thermostat" : "mdi:power");
  if (r === "weather") return Xc[i ?? ""] ?? "mdi:weather-cloudy";
  if (r === "media_player" && i) {
    const s = Kc[i];
    if (s) return s;
  }
  const o = Vc[r];
  if (o) return n ? o.on : o.off;
  if (e) {
    if (r === "binary_sensor") {
      const s = Zc[e];
      return s ? n ? s.on : s.off : void 0;
    }
    if (r === "sensor") return Yc[e];
    if (r === "cover") {
      const s = Jc[e];
      return s ? n ? s.on : s.off : void 0;
    }
  }
}
function ki(t, e) {
  if (e)
    return t.attribute ? e.attributes?.[t.attribute] : e.state;
}
function od(t, e, n) {
  const i = Ct(bi(t.stateColor, ki(t, e))?.icon);
  if (i) return i;
  const r = Ct(t.icon);
  if (r) return r;
  if (!t.entity) return Cn(t.kind);
  if (n) return n;
  const o = e?.attributes?.icon;
  return o || (xi(
    t.entity,
    e?.attributes?.device_class,
    et(t.entity, e?.state),
    e?.state
  ) ?? Cn(t.kind));
}
function ad(t) {
  const e = Math.round(t);
  let n = Math.round(e * 0.62);
  return n % 2 !== e % 2 && (n += 1), Math.max(2, n);
}
function Mn(t) {
  return t.badgeContent === "icon" || t.badgeContent === "value" || t.badgeContent === "none" ? t.badgeContent : t.showIcon === !1 ? "none" : "icon";
}
function de(t) {
  const e = t.pressEffect;
  return e === "scale" || e === "ripple" || e === "flash" || e === "none" ? e : qr;
}
function ld(t, e, n) {
  if (t.goToFloor !== "up" && t.goToFloor !== "down") return;
  const i = e.findIndex((o) => o.id === n);
  return i < 0 ? void 0 : e[i + (t.goToFloor === "up" ? 1 : -1)]?.id;
}
function cd(t) {
  const e = t.offlineStyle;
  return e === "dim" || e === "strike" || e === "none" ? e : Vr;
}
function In(t, e) {
  return t.entity ? e === void 0 || xt(e) : !1;
}
const dd = {
  climate: { attribute: "current_temperature", unit: "°" },
  water_heater: { attribute: "current_temperature", unit: "°" },
  humidifier: { attribute: "current_humidity", unit: "%" }
};
function Et(t) {
  if (t == null || typeof t == "boolean" || typeof t == "string" && t.trim() === "") return;
  const e = typeof t == "number" ? t : Number(t);
  return Number.isFinite(e) ? e : void 0;
}
function hd(t) {
  if (typeof t != "string") return "";
  const e = t.trim();
  return e === "°C" || e === "°F" || e === "K" ? "°" : e === "ppm" || e === "ppb" ? "" : e.length <= 3 ? e : "";
}
function Ut(t) {
  return Math.abs(t) < 10 && !Number.isInteger(t) ? t.toFixed(1) : String(Math.round(t));
}
function pd(t, e) {
  return e === "W" && Math.abs(t) >= 1e3 ? { n: t / 1e3, unit: "kW" } : { n: t, unit: e };
}
function Rn(t, e) {
  const n = pd(t, hd(e));
  return Ut(n.n) + n.unit;
}
function ud(t, e) {
  return yd(t, e)?.text;
}
function fd(t) {
  return t === "primary" ? "primary" : t === "secondary" ? 0 : typeof t == "number" && Number.isInteger(t) && t >= 0 ? t : void 0;
}
function yd(t, e) {
  if (!t || !e.entity) return;
  const n = ee(e), i = () => {
    const a = t.states[e.entity], l = a?.attributes, c = dd[e.entity.split(".")[0]];
    if (e.attribute) {
      const p = Et(l?.[e.attribute]);
      if (p !== void 0)
        return Ut(p) + (e.attribute === c?.attribute ? c.unit : "");
    }
    if (c) {
      const p = Et(l?.[c.attribute]);
      if (p !== void 0) return Ut(p) + c.unit;
    }
    const u = Et(a?.state);
    return u === void 0 ? void 0 : Rn(u, l?.unit_of_measurement);
  }, r = (a) => {
    const l = n[a];
    if (!l) return;
    const c = l.entity || (l.attribute ? e.entity : void 0);
    if (!c) return;
    const u = t.states[c], p = u?.attributes;
    if (l.attribute) {
      const f = Et(p?.[l.attribute]);
      return f === void 0 ? void 0 : Ut(f);
    }
    const h = Et(u?.state);
    return h === void 0 ? void 0 : Rn(h, p?.unit_of_measurement);
  }, o = fd(e.badgeEntity);
  if (o === "primary") {
    const a = i();
    return a === void 0 ? void 0 : { text: a, source: "primary" };
  }
  if (typeof o == "number") {
    const a = r(o);
    return a === void 0 ? void 0 : { text: a, source: o };
  }
  const s = i();
  if (s !== void 0) return { text: s, source: "primary" };
  for (let a = 0; a < n.length; a++) {
    const l = r(a);
    if (l !== void 0) return { text: l, source: a };
  }
}
const gd = { ".": 0.28, "-": 0.38, "°": 0.45, "%": 1, k: 0.58 }, md = 0.7, bd = 0.85;
function On(t) {
  let e = 0;
  for (const n of t)
    e += gd[n] ?? (n >= "0" && n <= "9" ? md : bd);
  return e;
}
function $d(t, e) {
  const n = Math.round(L(t, di)), i = Math.max(0, n - 6), r = On(e) > 0 ? i / On(e) : n;
  let o = Math.round(Math.min(n * 0.46, r));
  return o % 2 !== n % 2 && (o -= 1), Math.max(6, o);
}
function D(t) {
  return t.motion ?? "swing";
}
function He(t) {
  if (D(t) !== "swing" || Ei(t) !== "single") return 1;
  const e = t.sashSpan;
  return typeof e != "number" || !Number.isFinite(e) ? 1 : Math.max($c, Math.min(1, e));
}
function Si(t) {
  const e = t.type === "door" && D(t) === "swing";
  return t.invert ? !e : e;
}
function vd(t) {
  return { sx: t.flipH ? -1 : 1, sy: t.flipV ? -1 : 1 };
}
function Fe(t) {
  return D(t) === "slide" ? t.sliderStyle ?? "single" : "single";
}
function wd(t) {
  return t === "biparting" || t === "biparting-bypass" || t === "converging";
}
function _d(t) {
  return D(t) === "swing" ? Ht(t) >= 2 : wd(Fe(t));
}
function Ht(t) {
  if (D(t) !== "swing") return 1;
  switch (Ei(t)) {
    case "double":
      return 2;
    case "triple":
      return 3;
    case "quad":
      return 4;
    default:
      return 1;
  }
}
function xd(t, e) {
  return e === 0 ? t : e === 1 ? Ai(t) : { ...t, entity: t.extraEntities?.[e - 2] };
}
function Ai(t) {
  return { ...t, entity: t.secondaryEntity };
}
function Ln(t) {
  return t === "window" ? "double" : "single";
}
function Ei(t) {
  return D(t) === "swing" ? t.sash ?? Ln(t.type) : Ln(t.type);
}
function Pn(t) {
  return t.shutterStyle === "roll" || t.shutterStyle === "swing" ? t.shutterStyle : t.shutterEntity?.split(".")[0] === "binary_sensor" ? "swing" : "roll";
}
function bt(t, e = !1) {
  if (!t || xt(t.state)) return 0;
  const n = t.attributes?.current_position;
  if (typeof n == "number" && Number.isFinite(n)) {
    const r = Math.max(0, Math.min(1, n / 100));
    return e ? 1 - r : r;
  }
  const i = t.state === "open" || t.state === "opening" || t.state === "closing" || t.state === "on";
  return (e ? !i : i) ? 1 : 0;
}
function he(t, e = !1) {
  return !t || xt(t.state) ? !1 : bt(t, e) > 0 || t.state === "opening" || t.state === "closing";
}
const kd = 3;
function Sd(t, e) {
  return t.split(".")[0] === "cover" && e & kd ? "cover-toggle" : "more-info";
}
function Ti(t, e, n) {
  const i = t.entity || void 0, r = t.shutterEntity || void 0, o = !!(i && r && t.tapTarget === "shutter"), s = o ? r : i ?? r, a = i && r ? o ? i : r : void 0, l = e === "tap" ? t.tap_action : e === "hold" ? t.hold_action : t.double_tap_action;
  if (l) return { entity: l.entity ?? s, config: l };
  if (e === "tap")
    return s ? {
      entity: s,
      config: {
        action: (
          // Pointing the tap at the shutter opens its dialog; it does not
          // drive the motor. Choosing *which* entity answers is not the same
          // as choosing to move hardware on a tap, and that second decision
          // stays where it is explicit — `tap_action: toggle` (issue #47).
          !o && Sd(s, n(s)) === "cover-toggle" ? "toggle" : "more-info"
        )
      }
    } : void 0;
  if (e === "hold" && a) return { entity: a, config: { action: "more-info" } };
}
function jt(t, e) {
  const n = e === "tap" ? t.tap_action : e === "hold" ? t.hold_action : t.double_tap_action;
  if (n)
    return { entity: n.entity ?? t.entity, config: n };
}
function Ad(t) {
  return ["tap", "hold", "double_tap"].some(
    (e) => Z(jt(t, e)?.config)
  );
}
function Ed(t, e) {
  return ["tap", "hold", "double_tap"].some(
    (n) => Z(Ti(t, n, e)?.config)
  );
}
function xt(t) {
  return t === "unavailable" || t === "unknown";
}
function Td(t, e) {
  if (!t.entity || e === void 0) return Si(t);
  if (Cd(t.entity, e)) return !1;
  const n = Md(t.entity, e);
  return t.invert ? !n : n;
}
function Cd(t, e) {
  return xt(e) ? !0 : t.split(".")[0] === "lock" && e === "jammed";
}
function Md(t, e) {
  return t.split(".")[0] === "lock" ? et(t, e) : e === "on" || e === "open" || e === "opening" || e === "closing";
}
function Id(t) {
  return t === "opening" || t === "closing";
}
function Bt(t, e) {
  if (!t.entity || !e) return Si(t) ? 1 : 0;
  if (xt(e.state)) return 0;
  const n = e.attributes?.current_position;
  if (typeof n == "number" && Number.isFinite(n)) {
    const i = Math.max(0, Math.min(1, n / 100));
    return t.invert ? 1 - i : i;
  }
  return Td(t, e.state) ? 1 : 0;
}
function pe(t, e) {
  return !t.entity || !e || xt(e.state) ? !1 : Id(e.state) || Bt(t, e) > 0;
}
function zn(t, e, n) {
  const i = t / 2, r = 5, o = Math.max(3, Math.round(t / 12)), s = [];
  for (let a = 1; a < o; a++) {
    const l = -i + t * a / o;
    s.push(
      $`<line x1=${l} y1=${-r / 2} x2=${l} y2=${r / 2}
            stroke=${Ce} stroke-width="0.75" />`
    );
  }
  return $`<g class="fp-roll-curtain" style="transform:scaleY(${1 - n});">
      <rect x=${-i} y=${-r / 2} width=${t} height=${r}
            style="fill:${e};" />
      ${s}
    </g>`;
}
function Rd(t, e, n, i, r = 1, o = n, s = i) {
  const a = t / 2, l = 3, c = r * (e / 2 + l / 2), u = (p, h) => {
    const f = [], b = Math.max(2, Math.round(h / 14));
    for (let g = 1; g < b; g++) {
      const m = p + h * g / b;
      f.push(
        $`<line x1=${m} y1=${-l / 2} x2=${m} y2=${l / 2}
              stroke=${Ce} stroke-width="0.75" />`
      );
    }
    return f;
  };
  return $`
      <g transform="translate(${-a} ${c})">
        <g class="fp-door-leaf" style="transform:rotate(${r * 90 * i}deg);">
          <rect x="0" y=${-l / 2} width=${a} height=${l} style="fill:${n};" />
          ${u(0, a)}
        </g>
      </g>
      <g transform="translate(${a} ${c})">
        <g class="fp-leaf-r" style="transform:rotate(${-r * 90 * s}deg);">
          <rect x=${-a} y=${-l / 2} width=${a} height=${l} style="fill:${o};" />
          ${u(-a, a)}
        </g>
      </g>`;
}
const Ci = 22, Nn = 14, Hn = 22, Fn = 15;
function Mi(t, e = 0) {
  const n = t.flipV ? -1 : 1, i = t.angle * Math.PI / 180, r = { x: -Math.sin(i) * n, y: Math.cos(i) * n };
  return e === 90 ? { x: -r.y, y: r.x } : e === 180 ? { x: -r.x, y: -r.y } : e === 270 ? { x: r.y, y: -r.x } : r;
}
function Ii(t, e = Ci) {
  const n = (t.flipV ? -1 : 1) * e, i = t.angle * Math.PI / 180;
  return { x: t.x - Math.sin(i) * n, y: t.y + Math.cos(i) * n };
}
function Od(t) {
  return !!(t.entity && t.shutterEntity) && (t.showShutterIcon ?? !0);
}
const Ld = { on: "mdi:window-shutter-open", off: "mdi:window-shutter" }, Dn = {
  door: { on: "mdi:door-open", off: "mdi:door-closed" },
  window: { on: "mdi:window-open", off: "mdi:window-closed" }
};
function Ri(t, e, n, i, r, o) {
  const s = Ct(e);
  if (s) return s;
  const a = Ct(o);
  if (a) return a;
  const l = Ct(n?.attributes?.icon);
  return l || (xi(t, n?.attributes?.device_class, i) ?? (i ? r.on : r.off));
}
function Pd(t, e, n, i) {
  return Ri(
    t.shutterEntity ?? "",
    t.shutterIcon,
    e,
    n,
    Ld,
    i
  );
}
function zd(t) {
  return !!t.entity && (t.showIcon ?? !1);
}
function Nd(t, e, n, i) {
  return Ri(
    t.entity ?? "",
    t.icon,
    e,
    n,
    Dn[t.type] ?? Dn.door,
    i
  );
}
function Hd(t) {
  return Ii(t, -Ci);
}
function Fd(t, e = 0) {
  const n = Mi(t, e);
  return { x: -n.x, y: -n.y };
}
function Dd(t, e) {
  const { color: n, open: i = !0, active: r = !1, accent: o = N } = e, s = t.length / 2, a = F + 4, l = P(e.inactive) ?? n, c = Math.max(0, Math.min(1, e.amount ?? (i ? 1 : 0))), u = e.second ? Math.max(0, Math.min(1, e.second.amount)) : c, p = (d, v) => q(d ? o : v === 0 ? l : n, N), h = p(r, c), f = e.second ? p(!!e.second.active, u) : h, b = (e.more ?? []).map((d) => Math.max(0, Math.min(1, d.amount))), g = (e.more ?? []).map((d, v) => p(!!d.active, b[v]));
  let m;
  if (D(t) === "swing") {
    const d = Ht(t), v = He(t), x = d > 1 ? t.length / d : t.length * v, E = Math.PI / 2 * x, k = Array.from({ length: d }, (T, C) => {
      const _ = C === 0 ? c : C === 1 ? u : b[C - 2] ?? c, W = C === 0 ? h : C === 1 ? f : g[C - 2] ?? h;
      return { index: C, amt: _, tone: W, hingeRight: d > 1 && (t.leafHinges?.[C] ? t.leafHinges[C] === "right" : C === d - 1) };
    }), I = (T, C, _) => $`<path class="fp-door-arc" d=${T}
              fill="none" stroke-width="1.5" stroke-dasharray=${E}
              style="stroke:${C};stroke-dashoffset:${E * (1 - _)};" />`, H = t.type === "window" ? $`
        <line x1=${-s} y1=${-a / 2} x2=${-s} y2=${a / 2}
              stroke=${n} stroke-width="2" />
        <line x1=${s} y1=${-a / 2} x2=${s} y2=${a / 2}
              stroke=${n} stroke-width="2" />` : y;
    m = $`
        ${H}
        ${d > 1 ? (
      // Equal leaves side by side (floorplan-panel: 2..4). All hang on
      // their left edge but the last, which hangs on the right; for two
      // that is the classic pair meeting in the middle, each tracing
      // its own quarter circle outward.
      $`${k.map((T) => {
        const C = -s + T.index * x, _ = C + x;
        return T.hingeRight ? I(`M ${C} 0 A ${x} ${x} 0 0 1 ${_} ${-x}`, T.tone, T.amt) : I(`M ${_} 0 A ${x} ${x} 0 0 0 ${C} ${-x}`, T.tone, T.amt);
      })}`
    ) : (
      // Hinged at the −x jamb, so the tip starts `leafW` along the wall
      // and ends `leafW` out from it. At full span that is exactly the
      // arc this drew before `sashSpan` existed.
      I(`M ${-s + x} 0 A ${x} ${x} 0 0 0 ${-s} ${-x}`, h, c)
    )}
        ${// The pane the sash does not cover: fixed glass, drawn in the base
    // colour because it never opens and so is never the active part.
    // Nothing at full span, which is every opening that predates this.
    v < 1 ? $`<line x1=${-s + x} y1="0" x2=${s} y2="0"
              stroke=${n} stroke-width=${t.type === "window" ? 1.5 : 2.5} />` : y}
        <!-- leaves hinged at their left edge, the last at its right (flipH mirrors them) -->
        ${k.map((T) => {
      const C = -s + T.index * x;
      return T.hingeRight ? $`<g transform="translate(${C + x} 0)">
          <g class="fp-leaf-r" style="transform:rotate(${90 * T.amt}deg);">
            <rect x=${-x} y="-1.25" width=${x} height="2.5" style="fill:${T.tone};" />
          </g>
        </g>` : $`<g transform="translate(${C} 0)">
          <g class="fp-door-leaf" style="transform:rotate(${-90 * T.amt}deg);">
            <rect x="0" y="-1.25" width=${x} height="2.5" style="fill:${T.tone};" />
          </g>
        </g>`;
    })}
      `;
  } else if (D(t) === "fixed") {
    const d = t.type === "window" ? 1.5 : 2.5;
    m = $`
        ${t.type === "window" ? $`
        <line x1=${-s} y1=${-a / 2} x2=${-s} y2=${a / 2}
              stroke=${n} stroke-width="2" />
        <line x1=${s} y1=${-a / 2} x2=${s} y2=${a / 2}
              stroke=${n} stroke-width="2" />` : y}
        <line x1=${-s} y1="0" x2=${s} y2="0"
              stroke=${n} stroke-width=${d} />`;
  } else if (D(t) === "awning") {
    const d = Math.min(12, t.length * 0.16), v = 5, x = s - d / 2 - 1, E = Math.max(0, x - d / 2), k = Math.min(s * 0.62, 34) * c, I = Math.min(k * 0.16, E * 0.4), H = c > 0.02;
    m = $`
        <!-- jambs, as any window -->
        <line x1=${-s} y1=${-a / 2} x2=${-s} y2=${a / 2}
              stroke=${n} stroke-width="2" />
        <line x1=${s} y1=${-a / 2} x2=${s} y2=${a / 2}
              stroke=${n} stroke-width="2" />
        <!-- The glass line: solid while the sash is shut and sitting in it,
             broken once the sash has swung out and left the gap behind. -->
        <line x1=${-s} y1="0" x2=${s} y2="0"
              stroke=${h} stroke-width="1.5"
              stroke-dasharray=${H ? "6 4" : y} />
        ${H ? (
      // A polyline, not a polygon, and that is the whole point of the
      // broken line above it. A closed shape strokes its own base back
      // along y=0 — straight over the dashes, solid — and the only
      // glass left uncovered would be the sliver outside `bx`, which
      // is exactly where the knuckles sit. The line would have been
      // dashed in the markup and solid on the screen at every size.
      $`<polyline
                    points="${-E},0 ${-E + I},${-k} ${E - I},${-k} ${E},0"
                    fill="none" stroke=${h} stroke-width="1.5"
                    stroke-linejoin="round" />`
    ) : y}
        <!-- Hinge knuckles, drawn whether or not it is open: they are what says
             this window is top-hung rather than fixed when it happens to be
             shut, and the request asked for them by name. -->
        ${[-x, x].map(
      (T) => $`
          <rect x=${T - d / 2} y=${-v / 2} width=${d} height=${v}
                fill="none" stroke=${h} stroke-width="1.25" />
          <line x1=${T} y1=${-v / 2} x2=${T} y2=${v / 2}
                stroke=${h} stroke-width="1.25" />`
    )}`;
  } else if (D(t) === "roll")
    m = $`
        <!-- jambs -->
        <line x1=${-s} y1=${-a / 2} x2=${-s} y2=${a / 2}
              stroke=${n} stroke-width="2" />
        <line x1=${s} y1=${-a / 2} x2=${s} y2=${a / 2}
              stroke=${n} stroke-width="2" />
        <!-- Track: stays when the curtain is up so the gap still reads as an
             opening — and wears the accent while the cover is open or moving
             (issue #154). Wide open the curtain has scaled away to nothing, so
             this line is the *only* mark left: drawn in the base colour it read
             exactly like a shut garage, which is the one thing it must not do.
             Full strength when accented, since a 0.6 tint of the accent reads
             as neither colour. -->
        <line x1=${-s} y1="0" x2=${s} y2="0"
              stroke=${h} stroke-width="0.75" opacity=${r ? 1 : 0.6} />
        ${zn(t.length, h, c)}`;
  else {
    const d = t.type === "window" ? 1.5 : 2.5, v = $`
        <line x1=${-s} y1=${-a / 2} x2=${-s} y2=${a / 2}
              stroke=${n} stroke-width="2" />
        <line x1=${s} y1=${-a / 2} x2=${s} y2=${a / 2}
              stroke=${n} stroke-width="2" />`, x = Fe(t);
    if (x === "bypass") {
      const k = -s * c;
      m = $`
        ${v}
        <!-- tracks -->
        <line x1=${-s} y1=${-1.75} x2=${s} y2=${-1.75}
              stroke=${n} stroke-width="0.75" opacity="0.6" />
        <line x1=${-s} y1=${1.75} x2=${s} y2=${1.75}
              stroke=${n} stroke-width="0.75" opacity="0.6" />
        <!-- fixed panel: left half, front track -->
        <rect x=${-s} y=${1.75 - d / 2} width=${s} height=${d} style="fill:${h};" />
        <!-- moving panel: right half, back track -->
        <g class="fp-slide-panel" style="transform:translateX(${k}px);">
          <rect x="0" y=${-1.75 - d / 2} width=${s} height=${d} style="fill:${h};" />
        </g>`;
    } else if (x === "biparting")
      m = $`
        ${v}
        <!-- track -->
        <line x1=${-s} y1="0" x2=${s} y2="0"
              stroke=${n} stroke-width="0.75" opacity="0.6" />
        <g class="fp-slide-panel" style="transform:translateX(${-s * c}px);">
          <rect x=${-s} y=${-d / 2} width=${s} height=${d} style="fill:${h};" />
        </g>
        <g class="fp-slide-panel" style="transform:translateX(${s * u}px);">
          <rect x="0" y=${-d / 2} width=${s} height=${d} style="fill:${f};" />
        </g>`;
    else if (x === "biparting-bypass") {
      const k = s / 2;
      m = $`
        ${v}
        <!-- tracks -->
        <line x1=${-s} y1=${-1.75} x2=${s} y2=${-1.75}
              stroke=${n} stroke-width="0.75" opacity="0.6" />
        <line x1=${-s} y1=${1.75} x2=${s} y2=${1.75}
              stroke=${n} stroke-width="0.75" opacity="0.6" />
        <!-- fixed panels: outer quarters, front track. Never accented, even
             wide open — the accent marks what has moved, and lighting these
             would accent exactly the half that is still glazed shut. -->
        <rect x=${-s} y=${1.75 - d / 2} width=${k} height=${d} fill=${n} />
        <rect x=${s - k} y=${1.75 - d / 2} width=${k} height=${d} fill=${n} />
        <!-- moving panels: inner quarters, back track -->
        <g class="fp-slide-panel" style="transform:translateX(${-k * c}px);">
          <rect x=${-k} y=${-1.75 - d / 2} width=${k} height=${d} style="fill:${h};" />
        </g>
        <g class="fp-slide-panel" style="transform:translateX(${k * u}px);">
          <rect x="0" y=${-1.75 - d / 2} width=${k} height=${d} style="fill:${f};" />
        </g>`;
    } else if (x === "converging") {
      const k = s / 2;
      m = $`
        ${v}
        <!-- tracks -->
        <line x1=${-s} y1=${-1.75} x2=${s} y2=${-1.75}
              stroke=${n} stroke-width="0.75" opacity="0.6" />
        <line x1=${-s} y1=${1.75} x2=${s} y2=${1.75}
              stroke=${n} stroke-width="0.75" opacity="0.6" />
        <!-- both panels move, so both take the accent on their own state:
             front track travels right, back track left, and they meet. -->
        <g class="fp-slide-panel" style="transform:translateX(${k * c}px);">
          <rect x=${-s} y=${1.75 - d / 2} width=${s} height=${d} style="fill:${h};" />
        </g>
        <g class="fp-slide-panel" style="transform:translateX(${-k * u}px);">
          <rect x="0" y=${-1.75 - d / 2} width=${s} height=${d} style="fill:${f};" />
        </g>`;
    } else {
      const E = t.length * c;
      m = $`
        ${v}
        <!-- track -->
        <line x1=${-s} y1="0" x2=${s} y2="0"
              stroke=${n} stroke-width="0.75" opacity="0.6" />
        <g class="fp-slide-panel" style="transform:translateX(${E}px);">
          <rect x=${-s} y=${-d / 2} width=${t.length} height=${d} style="fill:${h};" />
        </g>`;
    }
  }
  if (e.shutter) {
    const d = Math.max(0, Math.min(1, e.shutter.amount)), v = (H, T) => q(H ? e.shutter.accent ?? o : T === 0 ? l : n, N), x = v(e.shutter.active, d), E = e.shutter.second, k = E ? Math.max(0, Math.min(1, E.amount)) : d, I = E ? v(E.active, k) : x;
    m = $`${m}${e.shutter.style === "swing" ? Rd(
      t.length,
      a,
      x,
      d,
      e.shutter.flip ? -1 : 1,
      I,
      k
    ) : zn(t.length, x, d)}`;
  }
  const { sx: w, sy: A } = vd(t);
  return $`<g class=${`fp-opening fp-opening-${j(t.type) ?? "unknown"}`}
                data-id=${j(t.id) ?? y}
                data-entity=${tt(t.entity) ?? y}
                transform="translate(${t.x} ${t.y}) rotate(${t.angle})">
      <g transform="scale(${w} ${A})">${m}</g>
    </g>`;
}
function Un(t) {
  if (typeof t != "number" || !Number.isFinite(t)) return 0;
  const e = (t % 360 + 360) % 360;
  return e === 90 || e === 180 || e === 270 ? e : 0;
}
function Ud(t, e) {
  const n = Un(t.rotation);
  if (e === void 0) return n;
  const i = e ? t.rotationPortrait : t.rotationLandscape;
  return i == null ? n : Un(i);
}
function jd(t, e) {
  return typeof t.addEventListener == "function" ? (t.addEventListener("change", e), () => t.removeEventListener?.("change", e)) : typeof t.addListener == "function" ? (t.addListener(e), () => t.removeListener?.(e)) : () => {
  };
}
function st(t, e, n) {
  return n === 90 || n === 270 ? { w: e, h: t } : { w: t, h: e };
}
function $t(t, e, n, i, r) {
  switch (r) {
    case 90:
      return { x: i - e, y: t };
    case 180:
      return { x: n - t, y: i - e };
    case 270:
      return { x: e, y: n - t };
    default:
      return { x: t, y: e };
  }
}
function Bd(t, e, n) {
  switch (n) {
    case 90:
      return `translate(${e} 0) rotate(90)`;
    case 180:
      return `translate(${t} ${e}) rotate(180)`;
    case 270:
      return `translate(0 ${t}) rotate(-90)`;
    default:
      return "";
  }
}
function Wd(t, e = li, n = ge) {
  const i = Math.min(e, n), r = Math.max(e, n);
  if (!(typeof t == "number" || typeof t == "string" && t.trim() !== "")) return r;
  const s = typeof t == "number" ? t : Number(t);
  if (!Number.isFinite(s)) return r;
  const a = Wr - an, l = Math.max(0, Math.min(1, (s - an) / a)), c = l * l * (3 - 2 * l);
  return i + (r - i) * c;
}
const qd = 135, jn = 12;
function De(t) {
  if (!(typeof t == "number" || typeof t == "string" && t.trim() !== "")) return;
  const n = typeof t == "number" ? t : Number(t);
  return Number.isFinite(n) ? n : void 0;
}
function Vd(t) {
  const e = De(t);
  if (e === void 0) return 1;
  if (e <= 0) return 0;
  if (e >= jn) return 1;
  const n = e / jn;
  return n * n * (3 - 2 * n);
}
function Kd(t, e = 0) {
  const n = (t + e) * Math.PI / 180;
  return { x: Math.sin(n), y: -Math.cos(n) };
}
function Gd(t, e) {
  return ne(t) ? t.sunBearing : De(e) ?? qd;
}
function ne(t) {
  return typeof t.sunBearing == "number" && Number.isFinite(t.sunBearing);
}
function Xd(t, e) {
  return ne(t) ? 1 : Vd(e);
}
const Oi = 0.34, Zd = 30, Yd = 0.95, Jd = 0.16, Qd = 0.37, be = "var(--fp-skin-sunlight, #ffd9a0)", $e = "var(--fp-skin-sunshade, #000)";
function th(t) {
  return Math.max(0.02, Math.min(1.5, L(t, Oi)));
}
function eh(t, e, n, i) {
  let r = i;
  for (const o of n) {
    const s = ze(t.x, t.y, e.x, e.y, o);
    s !== void 0 && s > 1 && s < r && (r = s);
  }
  return r;
}
function nh(t) {
  const e = De(t);
  if (e === void 0) return 1;
  const n = (r) => r * Math.PI / 180, i = Math.tan(n(Zd)) / Math.tan(n(Math.max(1, Math.min(89, e))));
  return Math.max(0.45, Math.min(1.9, i));
}
function ih(t, e, n) {
  return t.sunlight === !1 || n !== void 0 && n <= 0 ? 0 : Li(t) ? 1 : Math.max(0, Math.min(1, e));
}
function Li(t) {
  return t.glazed ?? t.type === "window";
}
function Pi(t) {
  const e = t.angle * Math.PI / 180, n = Math.cos(e) * t.length / 2, i = Math.sin(e) * t.length / 2;
  return [
    { x: t.x - n, y: t.y - i },
    { x: t.x + n, y: t.y + i }
  ];
}
function rh(t, e, n) {
  let i = !1;
  for (let r = 0, o = t.length - 1; r < t.length; o = r++) {
    const s = t[r], a = t[o];
    s.y > n != a.y > n && e < (a.x - s.x) * (n - s.y) / (a.y - s.y) + s.x && (i = !i);
  }
  return i;
}
function sh(t, e, n) {
  for (const i of e) {
    const r = ze(t.x, t.y, -n.x, -n.y, i);
    if (r === void 0) continue;
    if (!(r <= Kt && Pe(t.x, t.y, i) <= Kt)) return !1;
  }
  return !0;
}
function oh(t, e) {
  return Kd(Gd(t, e) + 180, t.north ?? 0);
}
function zi(t, e, n, i) {
  return [
    t,
    e,
    { x: e.x + n.x * i, y: e.y + n.y * i },
    { x: t.x + n.x * i, y: t.y + n.y * i }
  ];
}
function ah(t, e, n, i = 1) {
  const [r, o] = Pi(t), s = Math.max(0, Math.min(1, i)), a = (r.x + o.x) / 2, l = (r.y + o.y) / 2, c = (u) => ({ x: a + (u.x - a) * s, y: l + (u.y - l) * s });
  return zi(c(r), c(o), e, n);
}
function lh(t, e, n) {
  return zi({ x: t.x1, y: t.y1 }, { x: t.x2, y: t.y2 }, e, n);
}
function Bn(t) {
  return t.map((e) => `${e.x},${e.y}`).join(" ");
}
function ch(t, e, n, i, r, o) {
  const { dir: s, openAmount: a, shutterOpen: l, strength: c = 1 } = o, u = {
    light: o.light ?? be,
    // `?? ` would swallow the explicit null that means "no shade at all".
    shade: o.shade === void 0 ? $e : o.shade
  };
  if (c <= 0) return y;
  const p = Math.min(n, i) * th(o.reach), h = (_) => ih(_, a(_), l(_)), f = wi(t, e, h), b = f.map((_) => lh(_, s, p)), g = e.map((_, W) => {
    if (!(h(_) > 0 && sh(_, t, s))) return;
    const pt = eh(_, s, f, p), [je, Be] = Pi(_), Ni = Be.x - je.x, Hi = Be.y - je.y, Fi = Math.abs(Ni * s.y - Hi * s.x) * h(_) / 2;
    return {
      // The outline runs past the falloff, so the ellipse is what bounds the
      // patch and never the polygon's flat far edge.
      points: Bn(ah(_, s, pt + _.length, h(_))),
      cx: _.x,
      cy: _.y,
      along: pt,
      across: Math.max(1, Fi * Yd),
      angle: Math.atan2(s.y, s.x) * 180 / Math.PI,
      lightId: `${r}-b${W}`,
      shadeId: `${r}-s${W}`,
      fadeId: `${r}-f${W}`
    };
  });
  if (!g.some((_) => _ !== void 0)) return y;
  const m = b.map(Bn), w = F, A = `${r}-shade`, d = `${r}-shadow`, v = -w, x = -w, E = n + w * 2, k = i + w * 2, I = (_, W = y) => $`<rect x=${v} y=${x} width=${E} height=${k} fill=${_}>${W}</rect>`, H = (_, W) => $`<polygon points=${_} fill=${W} stroke=${W} stroke-width=${F} />`, T = (_, W, pt) => $`<radialGradient id=${W} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1"
              gradientTransform=${`translate(${_.cx} ${_.cy}) rotate(${_.angle}) scale(${_.along} ${_.across})`}>
          <stop offset="0" stop-color=${pt} stop-opacity="1" />
          <stop offset="0.45" stop-color=${pt} stop-opacity="0.55" />
          <stop offset="1" stop-color=${pt} stop-opacity="0" />
        </radialGradient>`, C = u.shade === null ? y : $`
      <!-- Where the shade shows: everywhere, minus the patches of light, plus
           back wherever a wall stands in one. The order is the whole logic. -->
      <mask id=${A} maskUnits="userSpaceOnUse" x=${v} y=${x} width=${E} height=${k}>
        ${I("#fff")}
        ${g.map((_) => _ ? T(_, _.shadeId, "#000") : y)}
        ${g.map(
    (_) => _ ? $`<polygon points=${_.points} fill=${`url(#${_.shadeId})`} />` : y
  )}
        ${m.map((_) => H(_, "#fff"))}
      </mask>`;
  return $`
    <defs>
      ${C}
      <!-- The wall shadows again, for the warm patches themselves. -->
      <mask id=${d} maskUnits="userSpaceOnUse" x=${v} y=${x} width=${E} height=${k}>
        ${I("#fff")}
        ${m.map((_) => H(_, "#000"))}
      </mask>
    </defs>
    <g class="fp-sunlight">
      ${u.shade === null ? y : $`<rect x=${v} y=${x} width=${E} height=${k}
            style=${`fill:${q(u.shade, $e)};`}
            opacity=${Jd * c} mask=${`url(#${A})`} />`}
      <g mask=${`url(#${d})`} opacity=${Qd * c}>
        ${g.map(
    (_) => _ ? T(_, _.lightId, q(u.light, be)) : y
  )}
        ${g.map(
    (_) => _ ? $`<polygon class="fp-sunbeam" points=${_.points}
                            fill=${`url(#${_.lightId})`} />` : y
  )}
      </g>
    </g>`;
}
function dh(t) {
  switch (t) {
    case "contain":
      return "xMidYMid meet";
    case "cover":
      return "xMidYMid slice";
    default:
      return "none";
  }
}
function hh(t, e, n, i) {
  const r = F + 4, o = F;
  return $`
    <defs>
      <mask id=${i} maskUnits="userSpaceOnUse"
            x=${-o} y=${-o} width=${e + o * 2} height=${n + o * 2}>
        <rect x=${-o} y=${-o} width=${e + o * 2} height=${n + o * 2}
              fill="white" />
        ${t.map((s) => {
    const a = s.length / 2;
    return $`<rect x=${s.x - a} y=${s.y - r / 2}
                           width=${s.length} height=${r} fill="black"
                           transform="rotate(${s.angle} ${s.x} ${s.y})" />`;
  })}
      </mask>
    </defs>`;
}
function ph(t) {
  if (!t.length) return { x: 0, y: 0 };
  const e = t.reduce((n, i) => ({ x: n.x + i.x, y: n.y + i.y }), { x: 0, y: 0 });
  return { x: e.x / t.length, y: e.y / t.length };
}
const ve = { scale: 1, txPercent: 0, tyPercent: 0 };
function uh(t, e, n, i, r = 0.15, o = Gr, s) {
  if (!t.length) return ve;
  const a = t.map((k) => $t(k.x, k.y, e, n, i)), l = st(e, n, i), c = a.map((k) => k.x), u = a.map((k) => k.y), p = Math.min(...c), h = Math.max(...c), f = Math.min(...u), b = Math.max(...u), g = Math.max(h - p, b - f) * r, m = Math.max(h - p + g * 2, 1), w = Math.max(b - f + g * 2, 1), A = Math.max(1, Math.min(o, Math.min(l.w / m, l.h / w))), d = s ?? A;
  if (!Number.isFinite(d)) return ve;
  const v = (p + h) / 2 / l.w, x = (f + b) / 2 / l.h, E = (k) => Math.min(0, Math.max(100 * (1 - d), k));
  return {
    scale: d,
    txPercent: E(50 - d * v * 100),
    tyPercent: E(50 - d * x * 100)
  };
}
function fh(t) {
  const e = t.zoom;
  if (!(typeof e != "number" || !Number.isFinite(e)))
    return Math.max(1, Math.min(Xr, e));
}
function yh(t, e) {
  if (!Number.isFinite(t) || t <= 1) return 1;
  const n = typeof e == "number" && Number.isFinite(e) && e > 0 ? e : Zr;
  return 1 / t * n;
}
const ue = 12, gh = 1.5, mh = 0.4;
function bh(t) {
  return $`
    <defs>
      <pattern id=${t} width=${ue} height=${ue}
               patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line class="fp-dead-space-line" x1="0" y1="0" x2="0" y2=${ue}
              stroke=${si} stroke-width=${gh} />
      </pattern>
    </defs>`;
}
function $h(t, e) {
  const n = t.map((i) => `${i.x},${i.y}`).join(" ");
  return $`<polygon class="fp-dead-space" points=${n}
                      fill=${`url(#${e})`} fill-rule="nonzero"
                      fill-opacity=${mh} stroke="none" />`;
}
function vh(t, e) {
  const n = t.points.map((o) => `${o.x},${o.y}`).join(" "), i = e !== void 0 && (t.highlight ?? "fill") !== "border", r = i ? t.activeOpacity ?? t.opacity : t.opacity;
  return $`<polygon class="fp-area" data-id=${j(t.id) ?? y}
                       data-entity=${tt(t.entity) ?? y}
                       points=${n}
                       fill=${i ? e : q(t.color, N)}
                       fill-opacity=${L(r, Kr)}
                       stroke=${t.type === "balcony" ? q(t.color, N) : "none"}
                       stroke-width=${t.type === "balcony" ? 3 : 0}
                       stroke-dasharray=${t.type === "balcony" ? "10 6" : y} />`;
}
function wh(t, e, n) {
  const i = e !== void 0 && (t.highlight ?? "fill") !== "fill", r = i ? e : t.borderColor ? q(t.borderColor, "none") : void 0;
  if (r === void 0 || r === "none") return y;
  const o = t.points.map((a) => `${a.x},${a.y}`).join(" "), s = L(
    t.borderWidth,
    i ? F / 2 : Yr
  );
  return !i || n === void 0 ? $`<polygon class="fp-area-border" data-id=${j(t.id) ?? y}
                        data-entity=${tt(t.entity) ?? y}
                        points=${o} fill="none"
                        stroke=${r} stroke-width=${s} />` : $`
    <clipPath id=${n}><polygon points=${o} /></clipPath>
    <polygon class="fp-area-border" data-id=${j(t.id) ?? y}
             data-entity=${tt(t.entity) ?? y}
             points=${o} fill="none" clip-path=${`url(#${n})`}
             stroke=${r} stroke-width=${s * 2} />`;
}
function _h(t, e, n = Pt) {
  const i = e ?? t.color ?? is, r = rc(yi(n, t.type) ?? ec, t.w, t.h, i), o = t.hand === "left" ? " scale(-1 1)" : "";
  return $`<g class=${`fp-furniture fp-furniture-${j(t.type) ?? "unknown"}`}
                data-id=${j(t.id) ?? y}
                data-entity=${tt(t.entity) ?? y}
                transform="translate(${t.x} ${t.y}) rotate(${t.angle ?? 0})${o}">${r}</g>`;
}
function Wn(t, e, n, i, r, o = 3, s = "fixed") {
  function a(h) {
    return (h % 360 + 360) % 360;
  }
  function l(h, f, b) {
    return Math.max(Math.min(h, b), f);
  }
  const c = U(L(n, hi), s), u = a(L(i, pi)), p = l(L(r, ui), 0, 360);
  return S`
    <div
      class="ripple ${t ? "active" : ""}"
      style="width:${c};height:${c};--fp-ripple-color:${q(e, N)};--fp-ripple-direction:${u};--fp-ripple-width:${p}"
    >
      <span class="dot"></span>
      ${Array.from(
    { length: o },
    (h, f) => S`<span class="ring" style="animation-delay:${(f * 0.6).toFixed(2)}s;"></span>`
  )}
    </div>
  `;
}
function qn(t, e) {
  if (!e || !t) return null;
  const n = t[e]?.state;
  if (n == null || n === "unavailable" || n === "unknown") return null;
  const i = Number(n);
  return Number.isFinite(i) ? i : null;
}
function xh(t, e) {
  const n = t.color ?? N, i = (t.dotSize ?? es) / 2, r = t.x + t.w / 2, o = t.y + t.h / 2, s = t.angle ?? 0, a = bn(t.xSensor, e.xReading), l = bn(t.ySensor, e.yReading), c = a != null, u = l != null, p = e.xPresent === !1 || e.yPresent === !1, h = t.w / 2, f = t.h / 2, b = $``;
  let g;
  if (p)
    g = $``;
  else if (c && u) {
    const m = -h + a * t.w, w = -f + l * t.h, A = `0,${-i} ${i * 0.9},${i * 0.7} ${-i * 0.9},${i * 0.7}`, d = Math.max(i * 3.5, Math.min(t.w, t.h) * 0.45);
    g = $`
      <g class="tracker-marker" style="transform:translate(${m}px, ${w}px);">
        <circle class="tracker-ring" cx="0" cy="0" r="0"
                fill="none" stroke=${n} stroke-width="1.5"
                style="--fp-tracker-ring-max:${d}px;" />
        <circle class="tracker-ring" cx="0" cy="0" r="0"
                fill="none" stroke=${n} stroke-width="1.5"
                style="--fp-tracker-ring-max:${d}px; animation-delay:0.7s;" />
        <polygon class="tracker-dot" points=${A} fill=${n} />
      </g>`;
  } else if (c || u)
    if (c) {
      const m = -h + a * t.w;
      g = $`
        <g class="tracker-line" style="transform:translate(${m}px, 0);">
          <line class="tracker-line-stroke" x1="0" y1=${-f} x2="0" y2=${f}
                stroke=${n} stroke-width="1.5" />
          <line class="tracker-band" x1="0" y1=${-f} x2="0" y2=${f}
                stroke=${n} stroke-width="3" stroke-linecap="round" />
          <line class="tracker-band" x1="0" y1=${-f} x2="0" y2=${f}
                stroke=${n} stroke-width="3" stroke-linecap="round"
                style="animation-delay:0.8s;" />
        </g>`;
    } else {
      const m = -f + l * t.h;
      g = $`
        <g class="tracker-line tracker-line-h" style="transform:translate(0, ${m}px);">
          <line class="tracker-line-stroke" x1=${-h} y1="0" x2=${h} y2="0"
                stroke=${n} stroke-width="1.5" />
          <line class="tracker-band" x1=${-h} y1="0" x2=${h} y2="0"
                stroke=${n} stroke-width="3" stroke-linecap="round" />
          <line class="tracker-band" x1=${-h} y1="0" x2=${h} y2="0"
                stroke=${n} stroke-width="3" stroke-linecap="round"
                style="animation-delay:0.8s;" />
        </g>`;
    }
  else
    g = $``;
  return $`
    <g class="tracker fp-tracker ${""}"
       data-id=${j(t.id) ?? y}
       transform="translate(${r} ${o}) rotate(${s})">
      ${b}${g}
    </g>`;
}
class ie {
  static currentFloorEntityIds(e, n) {
    const i = e ? at(e) : [], r = i.find((s) => s.id === n) ?? i[0];
    if (!r) return [];
    const o = /* @__PURE__ */ new Set();
    for (const s of r.openings)
      s.entity && o.add(s.entity), s.secondaryEntity && o.add(s.secondaryEntity), s.shutterEntity && o.add(s.shutterEntity), s.shutterSecondaryEntity && o.add(s.shutterSecondaryEntity);
    for (const s of r.items) {
      s.entity && o.add(s.entity);
      for (const a of ee(s))
        a.entity && o.add(a.entity);
    }
    for (const s of r.furniture)
      s.entity && o.add(s.entity);
    for (const s of r.areas)
      s.entity && o.add(s.entity);
    for (const s of r.trackers)
      for (const a of [s.xSensor, s.ySensor])
        a?.entity && o.add(a.entity), a?.presence?.entity && o.add(a.presence.entity);
    return Array.from(o).sort();
  }
  static scopeKey(e, n) {
    const i = ie.currentFloorEntityIds(e, n);
    return i.length ? i.join("|") : "none";
  }
}
function kh(t) {
  const e = Date.now() / 1e3, n = t?.historyReplay?.lookbackSeconds, i = typeof n == "number" && Number.isFinite(n) && n > 0 ? n : 3600;
  return { start: Math.max(0, e - i), end: e };
}
function Vn(t, e) {
  const n = Math.max(0, Math.min(t, e)), i = Math.max(0, Math.max(t, e));
  return {
    start: n,
    end: Math.max(n, i)
  };
}
function Sh(t, e) {
  return ie.currentFloorEntityIds(t, e);
}
function Ah(t, e) {
  return ie.scopeKey(t, e);
}
function Eh(t, e, n) {
  const r = Math.max(1, n - e) / 30, o = t?.historyReplay?.defaultSpeed;
  return Math.max(0.25, o ?? r);
}
function Th(t) {
  const e = Date.parse(t);
  return Number.isNaN(e) ? Date.now() / 1e3 : e / 1e3;
}
function Kn(t) {
  if (!Number.isFinite(t) || t <= 0) return "";
  const e = new Date(t * 1e3), n = e.getFullYear(), i = `${e.getMonth() + 1}`.padStart(2, "0"), r = `${e.getDate()}`.padStart(2, "0"), o = `${e.getHours()}`.padStart(2, "0"), s = `${e.getMinutes()}`.padStart(2, "0");
  return `${n}-${i}-${r}T${o}:${s}`;
}
function Ch(t) {
  const e = Math.min(3, Math.max(-2, t));
  return Number((10 ** e).toPrecision(4));
}
function Mh(t, e, n) {
  if (!t) return;
  if (n.has(e))
    return n.get(e);
  const i = at(t);
  let r;
  for (const o of i) {
    for (const s of o.items ?? [])
      if (s.entity === e)
        return r = s.activeColor ?? s.rippleColor, n.set(e, r), r;
    for (const s of o.openings ?? [])
      if (s.entity === e)
        return r = s.activeColor, n.set(e, r), r;
    for (const s of o.furniture ?? [])
      if (s.entity === e)
        return r = s.activeColor, n.set(e, r), r;
  }
  n.set(e, void 0);
}
function Ih(t, e, n, i, r) {
  if (!e) return Lt(t);
  const o = P(Mh(e, t.entityId, i)), s = et(t.entityId, t.newState);
  if (r && o) return s ? o : "#ffffff";
  const a = Lt(t);
  return s ? a : "#ffffff";
}
function Rh(t, e) {
  if (!Number.isFinite(t)) return "—";
  try {
    return e.format(new Date(t * 1e3));
  } catch {
    return new Date(t * 1e3).toISOString();
  }
}
var Oh = Object.defineProperty, Lh = Object.getOwnPropertyDescriptor, z = (t, e, n, i) => {
  for (var r = i > 1 ? void 0 : i ? Lh(e, n) : e, o = t.length - 1, s; o >= 0; o--)
    (s = t[o]) && (r = (i ? s(e, n, r) : s(r)) || r);
  return i && r && Oh(e, n, r), r;
};
function Ph(t) {
  const e = t.state.playbackController, n = t.state, r = n.enabled || n.startTime > 0 ? void 0 : t.getDefaultWindow(), o = r ? r.start : n.startTime, s = r ? r.end : n.endTime, a = t.formatReplayTime(
    r ? r.end : e.currentTime
  );
  return {
    events: n.historyEvents,
    startTime: r ? r.start : e.startTime,
    endTime: r ? r.end : e.endTime,
    currentTime: r ? r.end : e.currentTime,
    visible: n.historyVisible,
    enabled: n.enabled,
    ready: n.ready,
    playing: e.playing,
    timelineExpanded: n.timelineExpanded,
    logExpanded: n.logExpanded,
    speedExpanded: n.speedExpanded,
    error: n.error,
    rangeWarning: n.rangeWarning,
    panelId: n.panelId,
    replaySpeed: e.speed,
    currentTimeLabel: a,
    startInputValue: Kn(o),
    endInputValue: Kn(s),
    onToggleVisible: (l) => t.toggleHistoryVisible(l),
    onRangeChange: (l, c) => {
      t.handleRangeChange(l, { target: { value: c } });
    },
    onZoom: (l) => t.zoomWindow(l),
    onJump: (l) => t.jumpReplay(l),
    onStep: (l) => t.stepReplay(l),
    onPlayToggle: () => e.playing ? t.pauseReplay() : t.playReplay(),
    onToggleSpeedPanel: () => t.toggleSpeedPanel(),
    onSpeedSliderInput: (l) => t.setReplaySpeed(Ch(l)),
    onSpeedChange: (l) => t.setReplaySpeed(l),
    onToggleTimeline: () => t.toggleTimeline(),
    onToggleLog: () => t.toggleLog(),
    onSeek: (l) => t.seekReplay(l)
  };
}
function zh(t) {
  return S`
    <easy-floorplan-replay-panel
      .events=${t.events}
      .startTime=${t.startTime}
      .endTime=${t.endTime}
      .currentTime=${t.currentTime}
      .visible=${t.visible}
      .enabled=${t.enabled}
      .ready=${t.ready}
      .playing=${t.playing}
      .timelineExpanded=${t.timelineExpanded}
      .logExpanded=${t.logExpanded}
      .speedExpanded=${t.speedExpanded}
      .error=${t.error}
      .rangeWarning=${t.rangeWarning}
      .panelId=${t.panelId}
      .replaySpeed=${t.replaySpeed}
      .currentTimeLabel=${t.currentTimeLabel}
      .startInputValue=${t.startInputValue}
      .endInputValue=${t.endInputValue}
      @toggle-visible=${(e) => t.onToggleVisible(!!(e.detail?.visible ?? !0))}
      @range-change=${(e) => {
    const n = e.detail?.kind ?? "start";
    e.detail?.value && t.onRangeChange(n, e.detail.value);
  }}
      @zoom=${(e) => t.onZoom(e.detail?.direction ?? 1)}
      @jump=${(e) => t.onJump(e.detail?.delta ?? 0)}
      @step=${(e) => t.onStep(e.detail?.direction ?? 1)}
      @play-toggle=${() => t.onPlayToggle()}
      @toggle-speed-panel=${() => t.onToggleSpeedPanel()}
      @speed-slider-input=${(e) => {
    const n = Number(e.detail?.value ?? 0);
    Number.isFinite(n) && t.onSpeedSliderInput(n);
  }}
      @speed-change=${(e) => {
    const n = Number(e.detail?.value ?? 1);
    Number.isFinite(n) && t.onSpeedChange(n);
  }}
      @toggle-timeline=${() => t.onToggleTimeline()}
      @toggle-log=${() => t.onToggleLog()}
      @seek=${(e) => t.onSeek(e.detail?.timestamp ?? t.currentTime)}
    ></easy-floorplan-replay-panel>
  `;
}
let R = class extends Q {
  constructor() {
    super(...arguments), this.events = [], this.startTime = 0, this.endTime = 0, this.currentTime = 0, this.visible = !1, this.enabled = !1, this.ready = !1, this.playing = !1, this.timelineExpanded = !1, this.logExpanded = !1, this.speedExpanded = !1, this.panelId = "replay-panel", this.replaySpeed = 1, this.currentTimeLabel = "—", this.startInputValue = "", this.endInputValue = "";
  }
  updated(t) {
    super.updated(t), (t.has("events") || t.has("currentTime") || t.has("logExpanded")) && this._logRef && this._syncLogToCurrentEvent();
  }
  _dispatch(t, e) {
    this.dispatchEvent(new CustomEvent(t, { detail: e, bubbles: !0, composed: !0 }));
  }
  _getCurrentEvent() {
    if (!this.events.length) return;
    const t = this.currentTime;
    let e = 0, n = this.events.length - 1, i = -1;
    for (; e <= n; ) {
      const r = e + n >> 1;
      this.events[r].timestamp <= t ? (i = r, e = r + 1) : n = r - 1;
    }
    return i >= 0 ? this.events[i] : void 0;
  }
  _renderEventItem(t, e) {
    const n = t.timestamp <= this.currentTime, i = (typeof t.color == "string" ? t.color : void 0) ?? (typeof t.attributes?.color == "string" ? t.attributes.color : void 0) ?? Lt(t), r = P(i), o = r ? `background:${r}; box-shadow:0 0 0 2px ${r}22;` : y;
    return S`
      <li class="replay-event-item ${n ? "replay-event-passed" : ""} ${e ? "replay-event-current" : ""}" data-timestamp=${t.timestamp}>
        <span class="replay-event-dot" style=${o}></span>
        <span class="replay-event-time">${new Date(t.timestamp * 1e3).toLocaleTimeString([], { hour: "numeric", minute: "2-digit", second: "2-digit" })}</span>
        <span class="replay-event-icon"><ha-icon icon="mdi:swap-horizontal"></ha-icon></span>
        <span class="replay-event-entity">${t.entityId}</span>
        <span class="replay-event-change">${t.oldState} → ${t.newState}</span>
      </li>
    `;
  }
  _syncLogToCurrentEvent() {
    if (!this._logRef) return;
    const t = this._logRef.querySelector(".replay-event-item.replay-event-current");
    t && t.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  render() {
    if (!this.visible)
      return S`
        <div class="replay-panel-toggle">
          <button
            class="replay-show-toggle"
            aria-expanded="false"
            aria-label="Show replay history"
            aria-controls=${this.panelId}
            @click=${() => this._dispatch("toggle-visible", { visible: !0 })}
          >
            Replay
          </button>
        </div>
      `;
    const t = this._getCurrentEvent();
    return S`
      <div class="replay-panel" id=${this.panelId}>
        <!-- Closing the panel is how you get back to now, so the button says
             so. It used to say "hide", next to a separate Live button that did
             the returning; one control does both because they were never two
             things (see ReplayController.toggleHistoryVisible). -->
        <button
          class="replay-hide-toggle"
          aria-label="Close replay and return to live"
          aria-controls=${this.panelId}
          @click=${() => this._dispatch("toggle-visible", { visible: !1 })}
        >
          live
        </button>
        <div class="replay-header">
          <div class="replay-meta">
            <span class="replay-time">${this.currentTimeLabel}</span>
          </div>
          <div class="replay-status">
            ${this.error ? S`<span class="replay-error">${this.error}</span>` : y}
            ${this.rangeWarning ? S`<span class="replay-loading">${this.rangeWarning}</span>` : y}
            ${!this.ready && this.enabled && !this.error ? S`<span class="replay-loading">Loading history…</span>` : y}
          </div>
        </div>
        <div class="replay-range">
          <label class="replay-range-field">
            <span>Start</span>
            <input
              type="datetime-local"
              .value=${this.startInputValue}
              @change=${(e) => this._dispatch("range-change", { kind: "start", value: e.target.value })}
            />
          </label>
          <label class="replay-range-field">
            <span>End</span>
            <input
              type="datetime-local"
              .value=${this.endInputValue}
              @change=${(e) => this._dispatch("range-change", { kind: "end", value: e.target.value })}
            />
          </label>
          <div class="replay-range-tools">
            <button class="replay-icon-button" aria-label="Zoom out range" title="Zoom out range" @click=${() => this._dispatch("zoom", { direction: -1 })}>
              <ha-icon icon="mdi:magnify-minus-outline"></ha-icon>
            </button>
            <button class="replay-icon-button" aria-label="Zoom in range" title="Zoom in range" @click=${() => this._dispatch("zoom", { direction: 1 })}>
              <ha-icon icon="mdi:magnify-plus-outline"></ha-icon>
            </button>
          </div>
        </div>
        <div class="replay-toolbar">
          <div class="replay-transport" role="group" aria-label="Replay transport controls">
            <button class="replay-icon-button" aria-label="Jump back 30 seconds" title="Jump back 30 seconds" @click=${() => this._dispatch("jump", { delta: -30 })}>
              <ha-icon icon="mdi:rewind-30"></ha-icon>
            </button>
            <button class="replay-icon-button" aria-label="Step back one event" title="Step back" @click=${() => this._dispatch("step", { direction: -1 })}>
              <ha-icon icon="mdi:skip-previous"></ha-icon>
            </button>
            <button class="replay-run-button" title=${this.playing ? "Pause replay" : "Run replay"} @click=${() => this._dispatch("play-toggle")}>
              <ha-icon icon=${this.playing ? "mdi:pause" : "mdi:play"}></ha-icon>
              <span>${this.playing ? "Pause" : "Run"}</span>
            </button>
            <button class="replay-icon-button" aria-label="Step forward one event" title="Step forward" @click=${() => this._dispatch("step", { direction: 1 })}>
              <ha-icon icon="mdi:skip-next"></ha-icon>
            </button>
            <button class="replay-icon-button" aria-label="Jump forward 30 seconds" title="Jump forward 30 seconds" @click=${() => this._dispatch("jump", { delta: 30 })}>
              <ha-icon icon="mdi:fast-forward-30"></ha-icon>
            </button>
          </div>
          <div class="replay-toolbar-toggles">
            <button
              class="replay-speed-toggle"
              aria-expanded=${this.speedExpanded}
              @click=${() => this._dispatch("toggle-speed-panel")}
            >
              Speed ${this.replaySpeed.toFixed(2)}x
              <ha-icon icon=${this.speedExpanded ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
            </button>
          </div>
        </div>
        ${this.speedExpanded ? S`<div class="replay-speed-panel">
              <label class="replay-speed-field replay-speed-group">
                <span>Playback speed</span>
                <input
                  class="replay-speed-slider"
                  type="range"
                  min="-2"
                  max="3"
                  step="0.01"
                  .value=${String(Math.log10(this.replaySpeed || 1))}
                  @input=${(e) => this._dispatch("speed-slider-input", { value: Number(e.target.value) })}
                />
                <input
                  class="replay-speed"
                  type="number"
                  min="0.01"
                  max="1000"
                  step="0.01"
                  .value=${this.replaySpeed.toString()}
                  @change=${(e) => this._dispatch("speed-change", { value: Number(e.target.value || 1) })}
                />
              </label>
            </div>` : y}
        <div class="replay-lanes">
          <div class="replay-view-tools">
            <button class="replay-timeline-toggle" @click=${() => this._dispatch("toggle-timeline")}>
              ${this.timelineExpanded ? "Collapse lanes" : "Expand lanes"}
            </button>
          </div>
          <div class="replay-timeline-wrap">
            <easy-floorplan-history-timeline
              .events=${this.events}
              .startTime=${this.startTime}
              .endTime=${this.endTime}
              .currentTime=${this.currentTime}
              .expanded=${this.timelineExpanded}
              @seek=${(e) => this._dispatch("seek", { timestamp: e.detail.timestamp })}
            ></easy-floorplan-history-timeline>
          </div>
        </div>
        <div class=${`replay-event-log ${this.logExpanded ? "expanded" : "collapsed"}`} role="log" aria-label="Replay event log">
          <button class="replay-log-toggle" @click=${() => this._dispatch("toggle-log")}>
            ${this.logExpanded ? "Hide log" : "Show log"}
          </button>
          ${this.logExpanded ? S`<ul
                class="replay-event-list"
                ${(e) => {
      this._logRef = e instanceof HTMLUListElement ? e : void 0, this._logRef && this.events.length && this._syncLogToCurrentEvent();
    }}
              >${gt(this.events, (e, n) => `${e.timestamp}-${e.entityId}-${e.newState}-${n}`, (e) => this._renderEventItem(e, t?.timestamp === e.timestamp))}</ul>` : y}
          ${!this.logExpanded && !this.events.length ? S`<div class="replay-empty">No history events yet.</div>` : y}
        </div>
      </div>
    `;
  }
};
R.styles = Nt`
    .replay-panel {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 12px 12px 10px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 12px;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
      overflow-x: hidden;
    }
    .replay-panel-toggle {
      display: flex;
      justify-content: flex-start;
      margin: 0 0 4px;
    }
    /* Shaped like the floor buttons, and carrying the same skin tokens, so the
       card's two bits of chrome read as one set rather than two. */
    .replay-hide-toggle,
    .replay-show-toggle {
      border: 1px solid var(--fp-skin-badge-border, var(--divider-color, #ccc));
      border-radius: 6px;
      background: var(--fp-skin-badge-bg, var(--card-background-color, #fff));
      color: var(--fp-skin-text, var(--primary-text-color));
      padding: 4px 8px;
      font-size: 12px;
      line-height: 1;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
      cursor: pointer;
      white-space: nowrap;
    }
    .replay-hide-toggle {
      position: absolute;
      top: 6px;
      right: 6px;
      z-index: 1;
      padding: 2px 8px;
      font-size: 11px;
      text-transform: lowercase;
    }
    .replay-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      padding-right: 52px;
    }
    .replay-meta {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    /*
     * The moment being drawn, painted as its own thing rather than set in a
     * line of grey text. This is the one fact the panel exists to report --
     * with the panel open the plan is always showing the past, so "where in
     * time am I" is the only question left -- and a plain timestamp beside a
     * row of controls does not read as an answer to it. Matches the clock
     * riding the timeline playhead, which wears the same accent.
     */
    .replay-time {
      font-size: 12px;
      font-variant-numeric: tabular-nums;
      padding: 3px 9px;
      border-radius: 999px;
      background: var(--fp-skin-accent, var(--primary-color, #03a9f4));
      color: var(--fp-skin-accent-ink, var(--text-primary-color, #fff));
      font-weight: 600;
    }
    .replay-status {
      font-size: 12px;
      color: var(--secondary-text-color, #666);
    }
    .replay-toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: end;
      justify-content: space-between;
    }
    .replay-toolbar-toggles {
      display: flex;
      gap: 6px;
      align-items: center;
      flex-wrap: wrap;
      justify-content: flex-end;
    }
    .replay-lanes {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
    }
    .replay-transport {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      align-items: center;
    }
    .replay-speed-toggle {
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 999px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      padding: 4px 10px;
      font-size: 12px;
      line-height: 1.2;
      cursor: pointer;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .replay-icon-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 30px;
      height: 28px;
      padding: 2px 6px;
    }
    .replay-icon-button ha-icon,
    .replay-speed-toggle ha-icon,
    .replay-run-button ha-icon {
      --mdc-icon-size: 16px;
    }
    .replay-speed-panel {
      border: 1px solid var(--divider-color, #ddd);
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      padding: 8px 10px;
      min-width: 0;
    }
    .replay-range {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: end;
    }
    .replay-range-tools {
      display: flex;
      gap: 4px;
    }
    .replay-view-tools {
      display: flex;
      gap: 6px;
      align-items: center;
    }
    .replay-timeline-wrap {
      max-height: 220px;
      overflow-y: auto;
      overflow-x: hidden;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      min-width: 0;
    }
    .replay-range-field,
    .replay-speed-field {
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 12px;
      color: var(--secondary-text-color, #666);
    }
    .replay-range-field {
      flex: 1 1 210px;
      min-width: 180px;
    }
    .replay-speed-group {
      flex: 1 1 auto;
      min-width: 0;
      max-width: 100%;
      margin-left: 0;
    }
    .replay-range input,
    .replay-speed-slider,
    .replay-speed-field input {
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      padding: 4px 8px;
      font-size: 12px;
      min-width: 150px;
    }
    .replay-toolbar button,
    .replay-range-tools button,
    .replay-toolbar select,
    .replay-speed-field input {
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 6px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      padding: 4px 8px;
      font-size: 12px;
      line-height: 1;
    }
    .replay-speed-slider {
      padding: 0;
      width: 100%;
      min-width: 0;
      max-width: 100%;
    }
    .replay-speed {
      width: 92px;
      min-width: 0;
      align-self: flex-start;
    }
    .replay-run-button {
      min-width: 82px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .replay-toolbar button,
    .replay-range-tools button {
      cursor: pointer;
    }
    @media (max-width: 720px) {
      .replay-toolbar {
        align-items: stretch;
      }
      .replay-speed-group {
        margin-left: 0;
        max-width: 100%;
      }
    }
    .replay-event-log {
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      padding: 8px 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .replay-event-log.collapsed {
      padding-bottom: 8px;
    }
    .replay-timeline-toggle,
    .replay-log-toggle {
      align-self: flex-start;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 999px;
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
      color: var(--primary-text-color);
      padding: 4px 8px;
      font-size: 11px;
      cursor: pointer;
    }
    .replay-event-log ul {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
      max-height: 180px;
      overflow: auto;
      overscroll-behavior: contain;
    }
    .replay-event-item {
      display: grid;
      grid-template-columns: auto auto auto minmax(0, 1fr) auto;
      gap: 8px;
      align-items: center;
      font-size: 12px;
      color: var(--secondary-text-color, #666);
      user-select: text;
      cursor: text;
      padding: 2px 0;
    }
    .replay-event-passed {
      color: var(--primary-text-color);
    }
    .replay-event-current {
      background: var(--secondary-background-color, rgba(0, 0, 0, 0.03));
      border-radius: 6px;
      padding: 4px 6px;
      margin: -4px -6px;
    }
    .replay-event-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--divider-color, #ccc);
      flex-shrink: 0;
    }
    .replay-event-time {
      color: var(--secondary-text-color, #666);
      white-space: nowrap;
    }
    .replay-event-entity {
      color: var(--primary-text-color);
      font-weight: 600;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .replay-event-icon {
      display: inline-flex;
      align-items: center;
      color: var(--secondary-text-color, #666);
    }
    .replay-event-icon ha-icon {
      --mdc-icon-size: 16px;
    }
    .replay-event-change {
      color: var(--secondary-text-color, #666);
      white-space: nowrap;
      text-align: right;
    }
    .replay-panel-hidden {
      border: 1px dashed var(--divider-color, #ccc);
      border-radius: 8px;
      background: var(--card-background-color, #fff);
      padding: 8px 10px;
    }
    .replay-toolbar-hidden {
      justify-content: flex-end;
      margin: 0;
    }
    .replay-empty {
      font-size: 12px;
      color: var(--secondary-text-color, #666);
    }
  `;
z([
  M({ attribute: !1 })
], R.prototype, "events", 2);
z([
  M({ type: Number })
], R.prototype, "startTime", 2);
z([
  M({ type: Number })
], R.prototype, "endTime", 2);
z([
  M({ type: Number })
], R.prototype, "currentTime", 2);
z([
  M({ type: Boolean })
], R.prototype, "visible", 2);
z([
  M({ type: Boolean })
], R.prototype, "enabled", 2);
z([
  M({ type: Boolean })
], R.prototype, "ready", 2);
z([
  M({ type: Boolean })
], R.prototype, "playing", 2);
z([
  M({ type: Boolean })
], R.prototype, "timelineExpanded", 2);
z([
  M({ type: Boolean })
], R.prototype, "logExpanded", 2);
z([
  M({ type: Boolean })
], R.prototype, "speedExpanded", 2);
z([
  M({ type: String })
], R.prototype, "error", 2);
z([
  M({ type: String })
], R.prototype, "rangeWarning", 2);
z([
  M({ type: String })
], R.prototype, "panelId", 2);
z([
  M({ type: Number })
], R.prototype, "replaySpeed", 2);
z([
  M({ type: String })
], R.prototype, "currentTimeLabel", 2);
z([
  M({ type: String })
], R.prototype, "startInputValue", 2);
z([
  M({ type: String })
], R.prototype, "endInputValue", 2);
R = z([
  Yt("easy-floorplan-replay-panel")
], R);
const Nh = "--fp-color-", Hh = 24;
function re(t) {
  return typeof t != "string" ? "" : t.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "");
}
function Fh(t) {
  return Nh + re(t);
}
function Ue(t) {
  if (!Array.isArray(t)) return [];
  const e = /* @__PURE__ */ new Set(), n = [];
  for (const i of t) {
    if (!i || typeof i != "object") continue;
    const { name: r, color: o } = i, s = re(r), a = P(o);
    if (!(!s || !a || e.has(s)) && (e.add(s), n.push({ name: r.trim(), color: a }), n.length >= Hh))
      break;
  }
  return n;
}
function Dh(t) {
  return Ue(t).map((e) => `${Fh(e.name)}:${e.color};`).join("");
}
function Uh(t) {
  return Ue(t).map((e) => `${re(e.name)}=${e.color}`).join(",");
}
const jh = /^[Vv][Aa][Rr]\(\s*--fp-color-([\p{L}\p{N}-]+)\s*(?:,((?:[^()]|\([^()]*\))*))?\)$/u;
function Bh(t) {
  return Wh(t)?.slug;
}
function Wh(t) {
  if (typeof t != "string") return;
  const e = jh.exec(t.trim());
  if (!e) return;
  const n = e[2]?.trim();
  return { slug: e[1], fallback: n || void 0 };
}
function qh(t, e) {
  const n = Bh(t);
  if (!n) return t;
  const i = Ue(e).find((r) => re(r.name) === n);
  return i ? i.color : t;
}
const Vh = 500, Kh = 250;
class Gh extends HTMLElement {
  constructor() {
    super(...arguments), this.holdTime = Vh, this.held = !1, this.cancelled = !1;
  }
  connectedCallback() {
    Object.assign(this.style, {
      position: "fixed",
      width: "0",
      height: "0"
    }), ["touchcancel", "mouseout", "mouseup", "touchmove", "mousewheel", "wheel", "scroll"].forEach(
      (e) => {
        document.addEventListener(
          e,
          () => {
            this.cancelled = !0, this.timer && (clearTimeout(this.timer), this.timer = void 0);
          },
          { passive: !0 }
        );
      }
    );
  }
  bind(e, n = {}) {
    e.actionHandler && Xh(n, e.actionHandler.options) || (e.actionHandler ? (e.removeEventListener("touchstart", e.actionHandler.start), e.removeEventListener("touchend", e.actionHandler.end), e.removeEventListener("touchcancel", e.actionHandler.end), e.removeEventListener("mousedown", e.actionHandler.start), e.removeEventListener("click", e.actionHandler.end), e.removeEventListener("keydown", e.actionHandler.handleKeyDown)) : e.addEventListener("contextmenu", (i) => {
      i.preventDefault(), i.stopPropagation();
    }), e.actionHandler = { options: n }, !n.disabled && (e.actionHandler.start = () => {
      this.cancelled = !1, this.held = !1, n.hasHold && (this.timer = window.setTimeout(() => {
        this.held = !0;
      }, this.holdTime));
    }, e.actionHandler.end = (i) => {
      if (["touchend", "touchcancel"].includes(i.type) && this.cancelled) {
        this.timer && clearTimeout(this.timer), this.timer = void 0;
        return;
      }
      if ((i.type === "touchend" || i.type === "touchcancel") && (i.cancelable && i.preventDefault(), i.type === "touchcancel")) {
        this.timer && clearTimeout(this.timer), this.timer = void 0;
        return;
      }
      const r = i.target;
      n.hasHold && this.timer && (clearTimeout(this.timer), this.timer = void 0), n.hasHold && this.held ? Ft(r, "hold") : n.hasDoubleClick ? i.type === "click" && i.detail < 2 || !this.dblClickTimeout ? this.dblClickTimeout = window.setTimeout(() => {
        this.dblClickTimeout = void 0, Ft(r, "tap");
      }, Kh) : (clearTimeout(this.dblClickTimeout), this.dblClickTimeout = void 0, Ft(r, "double_tap")) : Ft(r, "tap");
    }, e.actionHandler.handleKeyDown = (i) => {
      ["Enter", " "].includes(i.key) && (i.preventDefault(), i.currentTarget.actionHandler.end(i));
    }, e.addEventListener("touchstart", e.actionHandler.start, { passive: !0 }), e.addEventListener("touchend", e.actionHandler.end), e.addEventListener("touchcancel", e.actionHandler.end), e.addEventListener("mousedown", e.actionHandler.start, { passive: !0 }), e.addEventListener("click", e.actionHandler.end), e.addEventListener("keydown", e.actionHandler.handleKeyDown)));
  }
}
function Xh(t, e) {
  return t.hasHold === e.hasHold && t.hasDoubleClick === e.hasDoubleClick && t.disabled === e.disabled;
}
function Ft(t, e) {
  t.dispatchEvent(
    new CustomEvent("action", { detail: { action: e }, bubbles: !0, composed: !0 })
  );
}
function Zh() {
  const t = document.body, e = t.querySelector("action-handler-fp-ef");
  if (e) return e;
  const n = document.createElement("action-handler-fp-ef");
  return t.appendChild(n), n;
}
customElements.get("action-handler-fp-ef") || customElements.define("action-handler-fp-ef", Gh);
const Yh = (t, e) => {
  Zh().bind(t, e);
}, ft = Jt(
  class extends Qt {
    update(t, [e]) {
      return Yh(t.element, e), K;
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    render(t) {
    }
  }
), G = class G {
  constructor(e = {}) {
    this.playing = !1, this._startTime = e.startTime ?? 0, this._endTime = e.endTime ?? Number.MAX_SAFE_INTEGER, this.currentTime = this._startTime, this.speed = this._normalizeSpeed(e.initialSpeed ?? 1);
  }
  get startTime() {
    return this._startTime;
  }
  get endTime() {
    return this._endTime;
  }
  _normalizeSpeed(e) {
    return Number.isFinite(e) ? Math.min(G._MAX_SPEED, Math.max(G._MIN_SPEED, e)) : Number.isNaN(e) ? 1 : G._MAX_SPEED;
  }
  play() {
    this.playing = !0;
  }
  pause() {
    this.playing = !1;
  }
  seek(e) {
    this.currentTime = this._clamp(e);
  }
  rewind(e) {
    this.seek(this.currentTime - e);
  }
  fastForward(e) {
    this.seek(this.currentTime + e);
  }
  setPlaybackSpeed(e) {
    Number.isFinite(e) && (this.speed = Math.min(G._MAX_SPEED, Math.max(G._MIN_SPEED, e)));
  }
  tick(e) {
    if (!this.playing) return;
    const n = e / 1e3;
    this.currentTime = this._clamp(this.currentTime + n * this.speed);
  }
  _clamp(e) {
    return Math.min(this._endTime, Math.max(this._startTime, e));
  }
};
G._MIN_SPEED = 0.01, G._MAX_SPEED = 1e3;
let Gt = G, Jh = 0;
class Qh {
  constructor(e) {
    this._card = e, this._historyService = new Ur(), this.state = {
      playbackController: new Gt(),
      configured: !1,
      enabled: !1,
      ready: !1,
      error: void 0,
      historyEvents: [],
      configuredColorCache: /* @__PURE__ */ new Map(),
      loadRequested: !1,
      startTime: 0,
      endTime: 0,
      logExpanded: !1,
      timelineExpanded: !1,
      speedExpanded: !1,
      historyVisible: !1,
      rangeWarning: void 0,
      loadToken: 0,
      uiLastUpdateFrameMs: 0,
      loopId: void 0,
      lastReplayFrame: void 0,
      panelId: `fp-replay-panel-${Jh++}`
    };
  }
  logReplay(e, n) {
    this._card.getConfig()?.historyReplay?.debug && console.log(e, n ?? {});
  }
  getDefaultWindow() {
    return kh(this._card.getConfig());
  }
  normalizeWindow(e, n) {
    return Vn(e, n);
  }
  historyService() {
    return this._historyService;
  }
  clearHistoryCache() {
    this._historyService.clearCache();
  }
  syncHistoryServiceContext() {
    this._historyService.configure({
      hass: this._card.getHass(),
      watched: this.watchedEntities()
    });
  }
  watchedEntities() {
    return Sh(this._card.getConfig(), this._card.getActiveFloorId());
  }
  scopeKey() {
    return Ah(this._card.getConfig(), this._card.getActiveFloorId());
  }
  speedForRange(e, n) {
    return Eh(this._card.getConfig(), e, n);
  }
  currentTime() {
    return this.state.playbackController.currentTime;
  }
  isHistoryVisible() {
    return this.state.historyVisible;
  }
  isReplayReady() {
    return this.state.ready;
  }
  isReplayEnabled() {
    return this.state.enabled;
  }
  /**
   * Whether the replay panel is on screen: the config offers it, and it is
   * open. Both halves, because a panel that is not rendered can neither be
   * read nor closed -- so nothing behind it may draw on the plan or keep a
   * clock running.
   */
  isReplayShowing() {
    return this._replayOffered() && this.state.historyVisible;
  }
  /** Whether the config puts a replay control on the card at all. */
  _replayOffered() {
    return !!this._card.getConfig()?.historyReplay?.enabled;
  }
  /**
   * Bring replay back in line with a config that no longer offers it.
   *
   * Switching `historyReplay.enabled` off takes the panel off screen but not,
   * on its own, the state behind it: the plan went on rendering history with
   * no control left anywhere to leave it. Called from setConfig, so it also
   * covers the ordinary case of a shut panel, where it just makes sure no
   * clock is ticking against a plan nobody is replaying.
   */
  syncToConfig() {
    this.isReplayShowing() || (this.state.historyVisible = !1, this.state.playbackController.pause(), this.stopReplayLoop());
  }
  /**
   * What the plan should draw from: history at `currentTime`, or the live
   * states Home Assistant is pushing.
   *
   * The panel being open is the whole answer. Closed, replay is not a mode the
   * plan is quietly in -- it is off, whatever the controller has loaded and
   * wherever the head happens to sit, so a plan nobody has asked to rewind is
   * indistinguishable from one with the feature switched off entirely.
   *
   * "Open" means on screen, which takes the config as well as the panel --
   * see {@link isReplayShowing}.
   *
   * Deliberately blunt, because the subtle version kept failing. Replay leaked
   * into a live plan through any path that started it without anyone opening
   * the panel -- switching floors was enough, and that path parked the head at
   * the *start* of the window rather than the end -- and the symptom was
   * silent: every watched entity with a recorded state drew from an hour ago,
   * so lights that were on drew off and a presence sensor that was tripping
   * drew still, while a light toggled from the plan really did switch, because
   * the service call is live either way. Nothing on a closed panel said why
   * (issue #256).
   */
  getRenderState() {
    return {
      enabled: this.isReplayShowing() && this.state.enabled,
      currentTime: this.state.playbackController.currentTime,
      historyVisible: this.state.historyVisible
    };
  }
  clearConfigColorCache() {
    this.state.configuredColorCache.clear();
  }
  pausePlayback() {
    this.state.playbackController.pause();
  }
  formatReplayTime(e) {
    return Rh(e, new Intl.DateTimeFormat(void 0, {
      dateStyle: "short",
      timeStyle: "medium"
    }));
  }
  handleRangeChange(e, n) {
    const i = n.target, r = Th(i.value);
    e === "start" ? this.state.startTime = r : this.state.endTime = r, this.updateWindow(this.state.startTime, this.state.endTime);
  }
  updateWindow(e, n) {
    const { start: i, end: r } = Vn(e, n), o = r - i;
    this.state.rangeWarning = o < 60 ? "Very small replay window may hide expected transitions." : void 0;
    const s = this.state.playbackController.playing;
    this.state.startTime = i, this.state.endTime = r, this.clearHistoryCache(), this.state.playbackController.pause(), this.stopReplayLoop(), this._card.requestUpdate(), !(!this._card.getHass() || !this.state.historyVisible) && this.startReplay({ preserveCurrentTime: !0, keepPlaying: s });
  }
  resetForFloorChange() {
    this.state.historyEvents = [], this.state.enabled = !1, this.state.ready = !1, this.state.error = void 0, this.state.loadRequested = !1, this.state.loadToken += 1, this.clearHistoryCache(), this.stopReplayLoop(), this._card.requestUpdate(), this._card.getHass() && this.state.historyVisible && this.startReplay({ preserveCurrentTime: !0, keepPlaying: this.state.playbackController.playing });
  }
  zoomWindow(e) {
    const n = Math.max(60, this.state.endTime - this.state.startTime), i = this.state.playbackController.currentTime, r = e > 0 ? Math.max(60, n * 0.8) : n * 1.25, o = r / 2, s = Math.max(0, i - o), a = s + r;
    this.updateWindow(s, a);
  }
  /**
   * Opening and closing the panel is the whole of turning replay on and off.
   *
   * There is no separate enable switch and no button back to now, because
   * those used to be separate questions whose answers could disagree: the plan
   * could be showing an hour ago with nothing on screen saying so. Opening
   * loads the window and parks the head at its start, so replay begins where
   * the calendar says it does; closing stops the clock and hands the plan back
   * to Home Assistant.
   *
   * Closing is not a teardown. The window and its events stay loaded, so
   * reopening on the same range costs no second history fetch -- it just
   * cannot reach the plan while the panel is shut (see {@link getRenderState}).
   */
  toggleHistoryVisible(e) {
    const n = e && this._replayOffered();
    if (this.state.historyVisible = n, !n) {
      this.state.playbackController.pause(), this.stopReplayLoop(), this.logReplay("[easy-floorplan] Replay closed, plan is live"), this._card.requestUpdate();
      return;
    }
    this._card.requestUpdate(), this._card.getHass() && this.startReplay();
  }
  toggleSpeedPanel() {
    this.state.speedExpanded = !this.state.speedExpanded, this._card.requestUpdate();
  }
  toggleTimeline() {
    this.state.timelineExpanded = !this.state.timelineExpanded, this._card.requestUpdate();
  }
  toggleLog() {
    this.state.logExpanded = !this.state.logExpanded, this._card.requestUpdate();
  }
  async startReplay(e = {}) {
    if (!this._card.getHass() || !this._card.getConfig()?.historyReplay) return;
    const n = this.state.startTime || this.getDefaultWindow().start, i = this.state.endTime || this.getDefaultWindow().end, { start: r, end: o } = this.normalizeWindow(n, i);
    this.state.startTime = r, this.state.endTime = o, this.state.enabled = !0, this.state.loadRequested = !0, this.state.error = void 0, this.state.ready = !1;
    const s = e.preserveCurrentTime ? Math.min(o, Math.max(r, this.state.playbackController.currentTime)) : r;
    this.state.playbackController = new Gt({
      startTime: r,
      endTime: o,
      initialSpeed: this.speedForRange(r, o)
    }), this.state.playbackController.seek(s), e.keepPlaying && this.state.playbackController.play();
    const a = ++this.state.loadToken;
    this.logReplay("[easy-floorplan] Starting replay", { start: r, end: o, lookback: o - r }), await this.loadReplayRange(r, o, a), e.keepPlaying && this.state.enabled && this.state.playbackController.playing && this.startReplayLoop(), this._card.requestUpdate();
  }
  async loadReplayRange(e, n, i) {
    try {
      const r = this.scopeKey();
      if (await this._historyService.loadHistory(e, n, { scopeKey: r, hass: this._card.getHass(), watched: this.watchedEntities(), numericSteps: this._card.getConfig()?.historyReplay?.numericSteps }), i !== this.state.loadToken) return;
      const o = new Set(this.watchedEntities()), s = this._historyService.getEvents();
      this.state.historyEvents = s.filter((a) => o.has(a.entityId)).map((a) => ({
        ...a,
        color: Ih(a, this._card.getConfig(), this._card.getHass(), this.state.configuredColorCache, this.state.configured)
      })), this.state.ready = !0, this.state.loadRequested = !1, this.state.error = void 0, this.logReplay("[easy-floorplan] Replay history loaded", { eventCount: this.state.historyEvents.length }), this._card.requestUpdate();
    } catch (r) {
      if (i !== this.state.loadToken) return;
      this.state.ready = !1, this.state.loadRequested = !1, this.state.error = r instanceof Error ? r.message : "Unable to load history.", console.error("[easy-floorplan] Replay history loading failed", r);
    }
  }
  seekReplay(e) {
    this.state.playbackController.seek(e), this.logReplay("[easy-floorplan] Replay seek", { timestamp: e }), this._card.requestUpdate();
  }
  jumpReplay(e) {
    this.state.playbackController.seek(this.state.playbackController.currentTime + e), this.logReplay("[easy-floorplan] Replay jump", { seconds: e }), this._card.requestUpdate();
  }
  stepReplay(e) {
    if (!this.state.historyEvents.length) return;
    const n = this.state.playbackController.currentTime, i = 1e-4, r = e > 0 ? this._historyService.getEventAfter(n + i) : this._historyService.getEventBefore(n - i);
    r ? this.state.playbackController.seek(r.timestamp) : this.state.playbackController.seek(e > 0 ? this.state.playbackController.endTime : this.state.playbackController.startTime), this._card.requestUpdate();
  }
  setReplaySpeed(e) {
    this.state.playbackController.setPlaybackSpeed(e), this.logReplay("[easy-floorplan] Replay speed", { speed: e }), this._card.requestUpdate();
  }
  playReplay() {
    if (!this.state.enabled) {
      this.startReplay({ preserveCurrentTime: !0, keepPlaying: !0 });
      return;
    }
    if (!this.state.ready) {
      const e = this.state.startTime || this.state.playbackController.startTime, n = this.state.endTime || this.state.playbackController.endTime;
      this.loadReplayRange(e, n, ++this.state.loadToken);
    }
    this.state.playbackController.currentTime >= this.state.playbackController.endTime && this.state.playbackController.seek(this.state.playbackController.startTime), this.state.playbackController.play(), this.startReplayLoop(), this.logReplay("[easy-floorplan] Replay play", { currentTime: this.state.playbackController.currentTime }), this._card.requestUpdate();
  }
  pauseReplay() {
    this.state.playbackController.pause(), this.stopReplayLoop(), this.logReplay("[easy-floorplan] Replay pause", { currentTime: this.state.playbackController.currentTime }), this._card.requestUpdate();
  }
  startReplayLoop() {
    if (this.state.loopId) return;
    this.state.lastReplayFrame = void 0, this.state.uiLastUpdateFrameMs = 0;
    const e = (n) => {
      if (this.state.playbackController.playing && (this.state.lastReplayFrame === void 0 ? this.state.lastReplayFrame = n : (this.state.playbackController.tick(n - this.state.lastReplayFrame), this.state.lastReplayFrame = n, (this.state.uiLastUpdateFrameMs === 0 || n - this.state.uiLastUpdateFrameMs >= 50) && (this.state.uiLastUpdateFrameMs = n, this._card.requestUpdate())), this.state.playbackController.currentTime >= this.state.playbackController.endTime)) {
        this.pauseReplay();
        return;
      }
      this.state.loopId = window.requestAnimationFrame(e);
    };
    this.state.loopId = window.requestAnimationFrame(e);
  }
  stopReplayLoop() {
    this.state.loopId && (window.cancelAnimationFrame(this.state.loopId), this.state.loopId = void 0), this.state.lastReplayFrame = void 0;
  }
  requestUpdate() {
    this._card.requestUpdate();
  }
}
var tp = Object.defineProperty, ep = Object.getOwnPropertyDescriptor, ht = (t, e, n, i) => {
  for (var r = i > 1 ? void 0 : i ? ep(e, n) : e, o = t.length - 1, s; o >= 0; o--)
    (s = t[o]) && (r = (i ? s(e, n, r) : s(r)) || r);
  return i && r && tp(e, n, r), r;
};
const Gn = /* @__PURE__ */ new Map();
function Xn(t) {
  return t.map((e) => e.id).join("|");
}
let B = class extends Q {
  constructor() {
    super(...arguments), this._wallMaskId = `fp-wall-mask-${B._nextWallMaskId++}`, this._glowIdBase = `fp-glow-${B._nextGlowId++}`, this._watchedEntities = /* @__PURE__ */ new Set(), this._replayController = new Qh({
      getConfig: () => this._config,
      getHass: () => this.hass,
      getActiveFloorId: () => this._activeFloorId,
      requestUpdate: () => this.requestUpdate()
    }), this._onOrientation = (t) => {
      this._portrait = t.matches;
    }, this._featuresOf = (t) => this.hass?.states[t]?.attributes?.supported_features ?? 0, this._lastAreaTapAt = 0;
  }
  _syncHistoryServiceContext() {
    this._replayController.syncHistoryServiceContext();
  }
  _replayCacheKey() {
    const t = this._config?.historyReplay;
    return JSON.stringify([
      t?.enabled ?? !1,
      t?.lookbackSeconds ?? null,
      t?.defaultSpeed ?? null,
      [...this._watchedEntities].sort()
    ]);
  }
  connectedCallback() {
    if (super.connectedCallback(), typeof window > "u" || !window.matchMedia) return;
    const t = window.matchMedia("(orientation: portrait)");
    this._onOrientation(t), this._unsubscribeOrientation = jd(t, this._onOrientation);
  }
  setConfig(t) {
    if (!t || typeof t != "object") throw new Error("Invalid configuration");
    const e = t;
    for (const i of ["walls", "openings", "items", "texts", "furniture", "trackers", "areas", "floors"])
      if (e[i] != null && !Array.isArray(e[i]))
        throw new Error(`Invalid configuration: "${i}" must be a list`);
    for (const i of ["width", "height", "grid", "rotation", "rotationPortrait", "rotationLandscape"])
      if (e[i] != null && typeof e[i] != "number")
        throw new Error(`Invalid configuration: "${i}" must be a number`);
    this._config = {
      ...t,
      width: t.width ?? yn,
      height: t.height ?? gn,
      walls: t.walls ?? [],
      openings: t.openings ?? [],
      items: t.items ?? [],
      texts: t.texts ?? [],
      furniture: t.furniture ?? []
    }, this._watchedEntities = wc(this._config), this._syncHistoryServiceContext(), this._replayController.clearConfigColorCache();
    const n = this._replayCacheKey();
    if (n !== this._lastReplayCacheKey && (this._lastReplayCacheKey = n, this._replayController.historyService().clearCache()), this._replayController.syncToConfig(), !this._activeFloorId) {
      const i = at(this._config), r = Gn.get(Xn(i));
      r && i.some((o) => o.id === r) && (this._activeFloorId = r);
    }
  }
  /**
   * HA pushes a fresh `hass` on every state change anywhere in the instance —
   * for most updates nothing on this plan moved. Skip those renders entirely.
   */
  shouldUpdate(t) {
    if (!(t.size === 1 && t.has("hass"))) return !0;
    const e = t.get("hass");
    return !e || !this.hass ? !0 : vc(e, this.hass, this._watchedEntities);
  }
  /**
   * Carry the skin as an attribute on the host, where `skinPalettes` picks it
   * up (issue #155). It has to be the host and not the template, because the
   * point is to sit *above* the `<ha-card>` a card-mod rule targets — see
   * skins.ts. Only ever a `findSkin` match, so an unrecognised `skin:` puts no
   * attribute on the element at all.
   */
  willUpdate(t) {
    if (!t.has("_config")) return;
    const e = Rr(this._config?.skin);
    e ? this.setAttribute("data-skin", e) : this.removeAttribute("data-skin");
  }
  updated(t) {
    super.updated(t), (t.has("hass") || t.has("_activeFloorId")) && this._syncHistoryServiceContext();
  }
  getCardSize() {
    return 6;
  }
  static async getConfigElement() {
    return await Promise.resolve().then(() => rp), document.createElement("fp-ef-editor");
  }
  static getStubConfig() {
    return rs();
  }
  /**
   * Sections-view sizing (grid rows ≈ 56px): room for the 5:3 default canvas.
   * An instance method — HA calls it on the card element (getConfigElement /
   * getStubConfig are the static ones, called before any instance exists).
   */
  getGridOptions() {
    return { columns: 12, rows: 8, min_columns: 6, min_rows: 4 };
  }
  _isOn(t, e) {
    return et(t.entity, e?.states[t.entity]?.state);
  }
  /** How far open an opening should be drawn (0..1), from its entity (or default). */
  _openingAmount(t, e) {
    const n = t.entity ? e?.states[t.entity] : void 0;
    return Bt(t, n);
  }
  /** Whether an opening wears its accent: drawn open, or a cover still in transit. */
  _openingActive(t, e) {
    const n = t.entity ? e?.states[t.entity] : void 0;
    return pe(t, n);
  }
  /**
   * The second leaf's own state for an opening with a sensor on each — a
   * two-panel slider (issue #145) or a hinged double (issue #159).
   * `undefined` — no second sensor, or a shape with only one leaf — leaves both
   * on the first entity, so nothing about a single-sensor opening changes.
   */
  _openingSecond(t, e) {
    if (!t.secondaryEntity || !_d(t)) return;
    const n = Ai(t), i = e?.states[t.secondaryEntity];
    return { amount: Bt(n, i), active: pe(n, i) };
  }
  /** floorplan-panel: states of leaves 3 and 4; a leaf without a sensor follows the first. */
  _openingMore(t, e) {
    const n = Ht(t);
    if (n < 3 || !t.extraEntities?.some(Boolean)) return;
    const i = [];
    for (let r = 2; r < n; r++) {
      const o = t.extraEntities[r - 2];
      if (!o) {
        i.push({ amount: this._openingAmount(t, e), active: this._openingActive(t, e) });
        continue;
      }
      const s = xd(t, r), a = e?.states[o];
      i.push({ amount: Bt(s, a), active: pe(s, a) });
    }
    return i;
  }
  /**
   * The same for a hinged shutter's other panel (issue #159). Read from its
   * own key and its own resolvers — the shutter answers to `shutterInvert` and
   * is drawn from `shutterAmount` / `shutterActive`, not the sash's — and only
   * for a `swing` shutter, since a roll curtain has no second panel to drive.
   */
  _shutterSecond(t, e) {
    if (!t.shutterSecondaryEntity || Pn(t) !== "swing") return;
    const n = e?.states[t.shutterSecondaryEntity];
    return {
      amount: bt(n, t.shutterInvert),
      active: he(n, t.shutterInvert)
    };
  }
  _itemIcon(t, e) {
    return od(
      t,
      e?.states[t.entity],
      this.hass?.entities?.[t.entity]?.icon
    );
  }
  _label(t, e) {
    return t.name ?? e?.states[t.entity]?.attributes?.friendly_name ?? t.entity ?? "";
  }
  disconnectedCallback() {
    this._replayController.stopReplayLoop(), this._unsubscribeOrientation?.(), this._unsubscribeOrientation = void 0, super.disconnectedCallback();
  }
  _handleItemAction(t, e) {
    this.hass && At(this, this.hass, e, gi(e, t.detail.action));
  }
  /** What a gesture on this opening would do, if anything. */
  _openingPress(t, e) {
    return Ti(t, e, this._featuresOf);
  }
  /**
   * Pressing an opening (issue #74 follow-up). Which entity answers — the
   * window/door or its shutter — is {@link openingActionForGesture}'s call;
   * from here it is the same Lovelace dispatch every device uses.
   */
  _onOpeningAction(t, e) {
    if (!this.hass) return;
    const n = this._openingPress(e, t.detail.action);
    n && At(this, this.hass, { entity: n.entity }, n.config);
  }
  /**
   * The shutter badge (issue #74 follow-up): the shutter entity's own icon,
   * beside an opening that binds both a window/door and a shutter.
   *
   * HTML rather than SVG, like the device badges: it holds a real `ha-icon`.
   * And like them it follows `overlayScale` (#148) — fixed pixels by default,
   * so it stays legible whatever canvas units the author chose, or canvas
   * units under `plan`, so it shrinks with the drawing instead of towering
   * over a scaled-down one. Both offsets follow the same choice, or the badge
   * would drift off the opening at one scale and sit on it at another.
   *
   * The glyph carries the open/closed reading on its own — HA's shutter icons
   * come in pairs — and the accent says the same thing again in colour.
   *
   * Tapping it opens the shutter, whatever the opening's own tap does. That is
   * the point of drawing it: the entity the opening symbol does not lead with
   * gets a control of its own, instead of living behind a press-and-hold
   * nobody can see.
   */
  _renderShutterMark(t, e, n, i, r) {
    const o = t.shutterEntity, s = r?.states[o], a = bt(s, t.shutterInvert) > 0, l = he(s, t.shutterInvert), c = Pd(t, s, a, this.hass?.entities?.[o]?.icon), u = P(t.shutterActiveColor ?? t.activeColor) ?? N, p = Ii(t), h = $t(p.x, p.y, e.width, e.height, n), f = st(e.width, e.height, n), b = Mi(t, n), g = U(Nn, i), m = `translate(calc(${b.x} * ${g}), calc(${b.y} * ${g}))`, w = U(Hn, i), A = r?.states[o]?.attributes?.friendly_name ?? o;
    return S`
      <div
        class="shutter-mark ${l ? "on" : "off"}"
        data-entity=${tt(o) ?? y}
        style="left:${h.x / f.w * 100}%; top:${h.y / f.h * 100}%;
               width:${w};height:${w};
               transform:translate(-50%,-50%) ${m};--fp-active:${u};"
        title="${A} · ${zt(r, o)}"
        role="button"
        tabindex="0"
        @action=${() => {
      this.hass && At(this, this.hass, { entity: o }, { action: "more-info" });
    }}
        .actionHandler=${ft({})}
      >
        <ha-icon
          icon=${c}
          style="--mdc-icon-size:${U(Fn, i)};"
        ></ha-icon>
      </div>
    `;
  }
  /**
   * The opening's own badge (issue #154 follow-up) — the same circle as the
   * shutter's, for the entity the opening symbol itself draws.
   *
   * Opt-in, because most symbols need no help: a leaf that has swung and a
   * panel that has slid are both still on screen, in the accent, saying so. A
   * roll-up is the one that isn't — its curtain leaves the floor plane, and
   * wide open the gap holds a single coloured line. That line is honest and
   * easy to miss, so this puts the entity's own open/closed glyph beside it.
   *
   * It sits on the far side of the wall from the shutter's badge, which is
   * what keeps the two from stacking on an opening that draws both.
   */
  _renderOpeningMark(t, e, n, i, r) {
    const o = t.entity, s = r?.states[o], a = this._openingAmount(t, r) > 0, l = this._openingActive(t, r), c = Nd(t, s, a, this.hass?.entities?.[o]?.icon), u = P(t.activeColor) ?? N, p = Hd(t), h = $t(p.x, p.y, e.width, e.height, n), f = st(e.width, e.height, n), b = Fd(t, n), g = U(Nn, i), m = `translate(calc(${b.x} * ${g}), calc(${b.y} * ${g}))`, w = U(Hn, i), A = r?.states[o]?.attributes?.friendly_name ?? o;
    return S`
      <div
        class="shutter-mark ${l ? "on" : "off"}"
        data-entity=${tt(o) ?? y}
        style="left:${h.x / f.w * 100}%; top:${h.y / f.h * 100}%;
               width:${w};height:${w};
               transform:translate(-50%,-50%) ${m};--fp-active:${u};"
        title="${A} · ${zt(r, o)}"
        role="button"
        tabindex="0"
        @action=${() => {
      this.hass && At(this, this.hass, { entity: o }, { action: "more-info" });
    }}
        .actionHandler=${ft({})}
      >
        <ha-icon
          icon=${c}
          style="--mdc-icon-size:${U(Fn, i)};"
        ></ha-icon>
      </div>
    `;
  }
  /**
   * Switch to a floor, from the switcher or from a staircase (issue #121).
   *
   * Shared so the two cannot drift apart on the things that are easy to
   * forget: remembering the choice for the next preview the editor builds, and
   * dropping a zoom that belonged to the floor being left.
   */
  _goToFloor(t, e) {
    const n = this._activeFloorId === e, i = this._shownFloorId();
    this._activeFloorId = e, Gn.set(Xn(t), e), this._zoomedAreaId && this._emitAreaTap(this._zoomedAreaId, !1, i), this._zoomedAreaId = void 0, !(n || !this.hass || !this._config?.historyReplay?.enabled) && this._replayController.resetForFloorChange();
  }
  /** floorplan-panel: ID der angezeigten Etage, mit demselben Fallback wie render(). */
  _shownFloorId() {
    if (!this._config) return this._activeFloorId;
    const t = at(this._config);
    return (t.find((e) => e.id === this._activeFloorId) ?? t.find((e) => e.id === this._config?.defaultFloor) ?? t[0])?.id;
  }
  /** floorplan-panel: service floorplan_panel.show_room — jump to a room (id or name) and zoom in. */
  showRoom(t, e) {
    if (!this._config) return !1;
    const n = at(this._config), i = t.toLowerCase();
    for (const r of n) {
      if (e && r.id !== e) continue;
      const o = r.areas.find((s) => s.id === t || (s.name ?? "").toLowerCase() === i);
      if (o)
        return this._goToFloor(n, r.id), this._zoomedAreaId = o.id, this._emitAreaTap(o.id, !0), !0;
    }
    return !1;
  }
  /** floorplan-panel: service floorplan_panel.reset_view — zoom back out. */
  resetView() {
    if (!this._zoomedAreaId) return;
    const t = this._zoomedAreaId;
    this._zoomedAreaId = void 0, this._emitAreaTap(t, !1);
  }
  _emitAreaTap(t, e, n = this._shownFloorId()) {
    this.dispatchEvent(
      new CustomEvent("fp-area-tap", {
        detail: { areaId: t, floorId: n, zoomed: e },
        bubbles: !0,
        composed: !0
      })
    );
  }
  _onAreaClick(t) {
    const e = Date.now();
    t.id === this._lastAreaTapId && e - this._lastAreaTapAt < 350 || (this._lastAreaTapAt = e, this._lastAreaTapId = t.id, this._zoomedAreaId = this._zoomedAreaId === t.id ? void 0 : t.id, this.dispatchEvent(
      new CustomEvent("fp-area-tap", {
        detail: { areaId: t.id, floorId: this._shownFloorId(), zoomed: this._zoomedAreaId === t.id },
        bubbles: !0,
        composed: !0
      })
    ));
  }
  /**
   * A gesture on a room (issue #181): its configured action, or — for a tap
   * with nothing configured — the zoom the room has always done.
   *
   * The fallback is what keeps this backwards compatible. Every plan drawn
   * before areas had actions has three unset gestures, so every tap still
   * zooms and hold and double-tap still do nothing.
   */
  _onAreaAction(t, e) {
    const n = jt(e, t.detail.action);
    if (!n) {
      t.detail.action === "tap" && this._onAreaClick(e);
      return;
    }
    this.hass && At(this, this.hass, { entity: n.entity }, n.config);
  }
  _renderBadge(t, e, n) {
    const i = L(t.size, di), r = U(i, e), o = t.entity ? n?.states[t.entity] : void 0, s = sd(t, o?.state, o?.attributes), a = Mn(t) === "value" ? ud(n, t) : void 0;
    return S`
      <div
        class="badge"
        style="width:${r};height:${r};transform:rotate(${L(t.angle, 0)}deg);"
      >
        ${a ? S`<span
              class="badge-value"
              style="font-size:${U($d(i, a), e)};"
              >${a}</span
            >` : S`<ha-icon
              class=${s ? `anim-${s}` : ""}
              icon=${this._itemIcon(t, n)}
              style="--mdc-icon-size:${U(ad(i), e)};"
            ></ha-icon>`}
      </div>
    `;
  }
  /**
   * Start the ink ripple at the point that was actually touched (issue #134).
   * Positions are real screen pixels off the event, so they are unaffected by
   * overlayScale — the ink lands where the finger did at any plan scale.
   *
   * The position cannot come from CSS — only the event knows where the finger
   * landed — so it is handed over as two custom properties and the animation
   * itself stays in the stylesheet.
   *
   * Restarting needs the reflow: re-adding a class whose animation is still
   * running is a no-op, so a quick second tap would draw nothing at all.
   * Listeners are passive and only write style, so the gesture detection in
   * `actionHandler` is untouched.
   */
  _startInk(t) {
    const e = t.currentTarget, n = e?.querySelector(".press-ink");
    if (!n) return;
    const i = e.getBoundingClientRect();
    n.style.setProperty("--fp-ink-x", `${t.clientX - i.left}px`), n.style.setProperty("--fp-ink-y", `${t.clientY - i.top}px`), n.classList.remove("inking"), n.offsetWidth, n.classList.add("inking");
  }
  _renderItem(t, e, n, i, r) {
    const o = this._isOn(t, r), s = Nc(r, t), a = t.entity ? r?.states[t.entity] : void 0, l = ki(t, a), c = P(Le(t.stateColor, l)), u = Dc(t, c), p = !!this.hass && In(t, a?.state), h = Pc(t, a?.state, r), f = Mn(t) !== "none", b = t.display ?? "badge", g = Ac(a), m = P(t.activeColor) ?? g, w = o || p ? void 0 : P(t.inactiveColor), A = t.rippleColor ?? c ?? t.activeColor ?? g ?? N, d = Er(
      qh(
        c ?? (o ? m : w),
        this._config?.palette
      )
    ), v = t.rippleSize ?? hi, x = t.rippleDirection ?? pi, E = t.rippleWidth ?? ui, k = h ? "visibility: hidden; pointer-events: none;" : "";
    let I = y;
    b === "ripple" ? I = S`<span style="${k}">
        ${Wn(o, A, v, x, E, 3, i)}
      </span>` : b === "iconRipple" ? I = S`<div class="stack" style="${k}">
        ${Wn(o, A, v, x, E, 3, i)}
        ${f ? S`<div class="stack-icon">${this._renderBadge(t, i, r)}</div>` : y}
      </div>` : f && (I = S`<span style="${k}">
        ${this._renderBadge(t, i, r)}
      </span>`);
    const H = $t(t.x, t.y, e.width, e.height, n), T = st(e.width, e.height, n), C = lc(t);
    return S`
      <div
        class="item fp-item ${o ? "on" : "off"} ${p ? "offline" : ""} ${c ? "state-colored" : ""} ${w ? "inactive-colored" : ""} ${C ? "interactive" : ""}"
        data-id=${j(t.id) ?? y}
        data-entity=${tt(t.entity) ?? y}
        data-kind=${j(t.kind) ?? y}
        style="left:${H.x / T.w * 100}%; top:${H.y / T.h * 100}%;${c ? `--fp-state:${c};` : ""}${m ? `--fp-active:${m};` : ""}${w ? `--fp-inactive:${w};` : ""}${d ? `--fp-ink:${d};` : ""}"
        title=${this._label(t, r)}
        role=${C ? "button" : y}
        tabindex=${C ? "0" : y}
        @action=${(_) => this._handleItemAction(_, t)}
        .actionHandler=${ft({
      hasHold: Z(t.hold_action),
      hasDoubleClick: Z(t.double_tap_action),
      // Unbinds the gesture listeners outright, so keyboard activation
      // cannot reach an action that would do nothing.
      disabled: !C
    })}
        @pointerdown=${C && de(e) === "ripple" ? (_) => this._startInk(_) : y}
      >
        ${I}
        ${C && de(e) === "ripple" ? S`<span class="press-ink" aria-hidden="true"></span>` : y}
        ${s ? S`<span
              class="label ${I === y ? "inflow" : ""} label-${Hc(t)}"
              style="font-size:${U(Fc(t.labelSize), i)};${u ? `color:${u};` : ""}"
              >${s}</span
            >` : y}
      </div>
    `;
  }
  _renderAreaLabel(t, e, n, i) {
    if (!t.name || (t.showName ?? !0) === !1) return y;
    const r = ph(t.points), o = $t(r.x, r.y, e.width, e.height, n), s = st(e.width, e.height, n), a = qc(t.labelSize, i);
    return S`
      <div
        class="area-label"
        style="left:${o.x / s.w * 100}%; top:${o.y / s.h * 100}%;${a}"
      >
        ${t.name}
      </div>
    `;
  }
  _renderText(t, e, n, i) {
    const r = $t(t.x, t.y, e.width, e.height, n), o = st(e.width, e.height, n);
    return S`
      <div
        class="text fp-text"
        data-id=${j(t.id) ?? y}
        style="left:${r.x / o.w * 100}%; top:${r.y / o.h * 100}%;
               font-size:${U(L(t.size, ns), i)};
               color:${q(t.color, Mr)};
               transform:translate(-50%,-50%) scale(var(--fp-inv-zoom,1)) rotate(${L(t.angle, 0)}deg);"
      >
        ${kc(this.hass, t)}
      </div>
    `;
  }
  render() {
    if (!this._config) return S`${y}`;
    const t = this._config, e = this._replayController.getRenderState(), n = gr(this.hass, this._watchedEntities, this._replayController.historyService(), e.enabled, e.currentTime), i = at(t), r = i.find((d) => d.id === this._activeFloorId) ?? i.find((d) => d.id === t.defaultFloor) ?? i[0], o = Ud(t, this._portrait), s = st(L(t.width, yn), L(t.height, gn), o), a = Bd(t.width, t.height, o), l = Wc(t.overlayScale), c = t.sunDimming ? Wd(
      n?.states["sun.sun"]?.attributes?.elevation,
      L(t.sunBrightnessMin, li),
      L(t.sunBrightnessMax, ge)
    ) : ge, u = t.showDeadSpaces ? bc(r.walls, r.openings) : [], h = (t.sunDimming || r.items.some((d) => d.glow)) && this.optionen?.wandverdeckung !== !1 ? wi(
      r.walls,
      r.openings,
      (d) => (
        // Both leaves, and the travel each style actually has (issue #145):
        // asking `entity` alone left a door whose *second* panel was open
        // still blocking light outright. Glass admits it whole regardless
        // of sash — a closed window is not a hole, but light still gets
        // through it. A shutter rolled down overrides that, same as it
        // does for sunlight.
        Tc(
          d,
          this._openingAmount(d, n),
          this._openingSecond(d, n)?.amount,
          d.shutterEntity ? bt(n?.states[d.shutterEntity], d.shutterInvert) : void 0,
          this._openingMore(d, n)?.map((v) => v.amount)
        )
      )
    ) : this.optionen?.wandverdeckung === !1 ? void 0 : r.walls, f = `${this._glowIdBase}-sundim`, b = t.sunDimming ? Ic(
      r.items,
      n?.states,
      t.width,
      t.height,
      f,
      h
    ) : y, g = r.areas?.find((d) => d.id === this._zoomedAreaId), m = g ? uh(
      g.points,
      t.width,
      t.height,
      o,
      void 0,
      void 0,
      // A room may say how close to go; without one the fit decides,
      // exactly as it always has (issue #222).
      fh(g)
    ) : ve, w = t.compactHeader === !0, A = w && !!t.title;
    return S`
      <!-- The skin (issue #122) rides on the card rather than on .plan, so the
           floor switcher and the card's own background follow it too — a Tron
           plan floating on a white card would read as a bug. Every token the
           card draws with is declared on :host, so this only ever overrides. -->
      <!-- No skin style here: the palette comes from data-skin on the host, so
           a card-mod rule on this element still wins (issue #155). -->
      <!-- The card header is a fixed ~76px whether the title is "U8" or a
           sentence, and every part of it lives inside ha-card's shadow root
           where no rule of ours reaches. compactHeader therefore does not
           shrink it — it declines it, and draws the title inside the stage
           instead, where it costs no layout height at all (issue #152). -->
      <!-- The palette (issue #265) rides here, above everything that could
           name one of its colours — the floor switcher and the card background
           as well as the plan. Inline rather than on :host like the skin
           tokens, because unlike a skin it is per-config data and there is no
           fixed set of rules to write ahead of time. It declares only
           --fp-color-* names, so a card-mod rule on this element still owns
           every --fp-skin-* token exactly as issue #155 left it. -->
      <ha-card
        .header=${w ? y : t.title ?? y}
        style=${Dh(t.palette) || y}
      >
        <div class="card-shell ${this._replayController.isHistoryVisible() ? "replay-visible" : ""}">
          ${this._config.historyReplay?.enabled ? this._renderReplayPanel() : y}
          <div
            class="stage press-${de(t)} offline-${cd(t)} ${A ? "compact-title" : ""}"
            style="aspect-ratio: ${s.w} / ${s.h};"
          >
          <!-- The plan box: exactly the canvas ratio, fitted inside whatever
               height the card was actually given, and centred there (closes
               #115). Sized off the container's height so it shrinks when the
               height is the binding axis — clamping a full-width box with
               max-height instead would break the ratio rather than the box.

               The stage carries the same aspect-ratio so it still has a
               definite height in a content-sized (masonry) card; without it,
               size containment leaves 100cqh with nothing to resolve against
               and the plan collapses to nothing. -->
          <div
            class="plan ${l === "plan" ? "scale-plan" : ""}"
            style="aspect-ratio: ${s.w} / ${s.h};
                   width: min(100%, calc(100cqh * ${s.w} / ${s.h}));
                   --fp-plan-w: ${s.w};
                   background:${q(t.background, Ce)};"
          >
          <!-- preserveAspectRatio="none" is correct here, and it took a wrong
               fix to see why. Fitting the plan into a card that is the wrong
               shape for it is .plan's job, not this line's (#115): .plan
               carries the canvas ratio, so the SVG's box always matches its
               viewBox, and "none" and "meet" are equivalent while that holds.

               "none" is still the deliberate choice, because it is the one
               that fails safely. The .items overlay is HTML, positioned with
               raw left/top percentages of .plan, and it does not letterbox. So
               if anything ever overrides .plan's ratio (card-mod, a grid row
               count), "meet" letterboxes the SVG away from the overlay and
               every icon drifts off the wall it was placed on, while "none"
               stretches both layers identically: distorted, but aligned. -->
          <!-- Zoom-to-room (tap an area). One wrapper around both the SVG and
               the HTML overlay so a CSS transform here reframes both layers
               identically — see areaZoomTransform. Wraps the keyed() skin
               block below rather than sitting inside it, so a skin change
               (which rebuilds that subtree) never disturbs this transform. -->
          <div
            class="plan-zoom"
            style="transform: translate(${m.txPercent}%, ${m.tyPercent}%) scale(${m.scale});"
          >
          <!-- Keyed on the skin (issue #122). A skin changes custom properties on
               an ancestor, and Chromium does not repaint an SVG element whose
               colour comes from a var() inside a presentation attribute or an
               inline style unless something else about it changes — Lit writes
               the same attribute string either way, so switching skins left
               every door, window and room fill painted in the previous skin's
               colours while the computed values were already correct. Keying
               rebuilds the subtree instead, which repaints by construction.
               Only on a skin change; ordinary state updates are untouched.

               Recolouring a palette entry (issue #265) is the same change seen
               from the other end — a custom property moving under a var() in a
               presentation attribute — so it is in this key too. -->
          ${ur(
      `${t.skin ?? ""}|${Uh(t.palette)}`,
      $`<svg viewBox="0 0 ${s.w} ${s.h}" preserveAspectRatio="none">
            <g transform=${a || y}>
            ${r.image ? $`<image href=${r.image} x="0" y="0" width=${t.width} height=${t.height}
                          preserveAspectRatio=${dh(r.imageFit)}
                          opacity=${r.imageOpacity ?? 1} />` : y}
            ${r.areas?.map((d) => {
        const v = Ad(d);
        return $`<g class="area-tap-target"
                    role=${v ? "button" : y}
                    tabindex=${v ? "0" : y}
                    @action=${(x) => this._onAreaAction(x, d)}
                    .actionHandler=${ft({
          // Only wait out the timers when a gesture can resolve:
          // otherwise every tap on an ordinary room would sit for
          // 500ms before zooming.
          hasHold: Z(jt(d, "hold")?.config),
          hasDoubleClick: Z(jt(d, "double_tap")?.config)
        })}>
                  ${vh(d, En(d, d.entity ? n?.states[d.entity]?.state : void 0))}
                </g>`;
      })}
            <!-- Dead spaces (issue #88): the regions the walls seal off that no
                 door or window reaches, hatched. Above the room fills, so a
                 region someone has also drawn an area over still reads as
                 unreachable; below everything else, because it describes the
                 floor rather than anything standing on it. -->
            ${u.length ? $`${bh(`${this._wallMaskId}-dead`)}
                    ${u.map(
        (d) => $h(d, `${this._wallMaskId}-dead`)
      )}` : y}
            <!-- Light pools (issue #6). Above the room fills but below the
                 furniture and walls, so light reads as cast onto the floor
                 rather than painted over the plan. Isolated as one layer: the
                 pools screen-blend with each other (two lamps brighten where
                 they meet) without screening against the plan beneath, which
                 would wash out on a light theme. -->
            ${Rc(
        r.furniture,
        t.width,
        t.height,
        `${this._glowIdBase}-mask`,
        kn(t.symbols)
      )}
            <g class="fp-glows${this.optionen?.schein === "einfach" ? " schein-einfach" : ""}"
               mask=${r.furniture.length ? `url(#${this._glowIdBase}-mask)` : y}>
              ${r.items.map((d, v) => {
        if (!d.glow || this.optionen?.schein === "aus") return y;
        const x = $i(d, n?.states[d.entity]);
        return x ? Mc(d, x, `${this._glowIdBase}-${v}`, h) : y;
      })}
            </g>
            ${r.furniture.map((d) => {
        const v = _h(
          d,
          Sc(d, d.entity ? n?.states[d.entity]?.state : void 0),
          kn(t.symbols)
        ), x = ld(d, i, r.id);
        if (!x) return v;
        const E = i.find((k) => k.id === x)?.name;
        return $`<g class="fp-furniture-link" role="button" tabindex="0"
                    @action=${() => this._goToFloor(i, x)}
                    .actionHandler=${ft({
          // A staircase has one gesture. Saying so keeps a tap from
          // sitting out the hold and double-tap timers before it
          // does anything.
          hasHold: !1,
          hasDoubleClick: !1
        })}>
                  <!-- An SVG tooltip is a <title> child, not a title=
                       attribute: the attribute does nothing here. -->
                  <title>${E ? `Go to ${E}` : "Go to the next floor"}</title>
                  ${v}
                </g>`;
      })}
            <!-- Sunlight through the openings. Under the walls on purpose:
                 light lands on the floor, and the walls stay crisp lines over
                 it rather than being tinted by the patches they let in. The
                 sun dimming further down is the whole-sky reading and still
                 has the last word — at night there is nothing to let in. -->
            ${t.sunlight ? ch(
        r.walls,
        r.openings,
        t.width,
        t.height,
        `${this._wallMaskId}-sun`,
        {
          // Both halves of the sun come from the same entity while
          // the plan follows it: the azimuth says where the light
          // comes from, the elevation whether there is any at all.
          // A plan that pins its own angle keeps its light on —
          // see sunlightStrengthOf.
          dir: oh(
            t,
            n?.states["sun.sun"]?.attributes?.azimuth
          ),
          strength: Xd(
            t,
            n?.states["sun.sun"]?.attributes?.elevation
          ),
          // How far a patch carries, shortened as the sun climbs
          // (issue #185): a midday sun drops its light almost
          // straight down and lays a short patch, an evening one
          // rakes it across the room. A pinned bearing states a
          // picture rather than reading the sky, so it keeps the
          // plain reach — same rule as the strength above.
          // Coerced here so the elevation still scales a sane
          // base — cssNumber is what the sun brightness above
          // already uses on its own hand-edited numbers. The
          // bounds live at the sink, in sunReachFraction.
          reach: L(t.sunReach, Oi) * (ne(t) ? 1 : nh(n?.states["sun.sun"]?.attributes?.elevation)),
          // The gap each style actually clears, both leaves
          // included — the same reading the lamps get above, and
          // for the same reason (#145): `entity` alone leaves a
          // door whose *second* panel is open reading as shut,
          // and a converging pair reading as twice as clear as it
          // draws. Glazing and shutters are applied on top of
          // this, inside openingSunFraction.
          openAmount: (d) => vi(
            d,
            this._openingAmount(d, n),
            this._openingSecond(d, n)?.amount,
            this._openingMore(d, n)?.map((v) => v.amount)
          ),
          // A shutter that is all the way down stops the light, as
          // one does. Undefined where none is bound, so an opening
          // without a shutter is judged on itself alone.
          shutterOpen: (d) => d.shutterEntity ? bt(n?.states[d.shutterEntity], d.shutterInvert) : void 0,
          light: t.sunlightColor ?? be,
          shade: t.sunShade === !1 ? null : t.sunShadeColor ?? $e
        }
      ) : y}
            ${hh(r.openings, t.width, t.height, this._wallMaskId)}
            ${r.walls.map(
        (d) => $`
                <g class="fp-wall-neon"><line x1=${d.x1} y1=${d.y1} x2=${d.x2} y2=${d.y2}
                      class="wall fp-wall" data-id=${j(d.id) ?? y}
                      mask=${`url(#${this._wallMaskId})`}
                      style=${Bc(d.thickness)} stroke-linecap="round" /></g>`
      )}
            <!-- Room outlines, above the walls they trace. An area polygon runs
                 down the centerline of the room's walls, so an outline drawn
                 with the fill is buried under the wall and never seen. Drawn
                 here it colors the wall instead. Same mask as the walls above,
                 so a doorway is a gap in the outline exactly as it is a gap in
                 the wall. Each live outline is clipped to its own room, so a
                 shared wall splits down the middle rather than going to
                 whichever area happens to sit later in the config. -->
            <g mask=${`url(#${this._wallMaskId})`}>
              ${r.areas?.map(
        (d, v) => wh(
          d,
          En(d, d.entity ? n?.states[d.entity]?.state : void 0),
          `${this._wallMaskId}-area-${v}`
        )
      )}
            </g>
            ${gt(
        // Keyed by id: switching floors must create fresh DOM nodes.
        // Unkeyed, Lit morphs floor A's openings into floor B's, and the
        // 0.5s leaf/panel transitions animate the leftover state — a
        // window briefly plays a door swing (issue #50).
        r.openings,
        (d, v) => d.id || v,
        (d) => {
          const v = this._openingAmount(d, n), x = d.shutterEntity ? n?.states[d.shutterEntity] : void 0, E = Dd(d, {
            color: si,
            // The closed tone (issue #228). Absent, the moving parts stay
            // the wall colour, which is what a closed opening always was —
            // and that is also what an opening whose contact has dropped
            // out falls back to, so a dead sensor does not draw the same
            // emphatic "shut" as a door that really is (issue #162).
            // Guarded on `hass` for the same reason the device path is:
            // before the first states arrive every opening would read as
            // offline and the closed colour would flash off on load.
            inactive: this.hass && In(d, d.entity ? n?.states[d.entity]?.state : void 0) ? void 0 : d.inactiveColor,
            open: v > 0,
            amount: v,
            active: this._openingActive(d, n),
            accent: d.activeColor ?? N,
            // Per-leaf state for a two-sensor biparting slider (issue #145).
            second: this._openingSecond(d, n),
            more: this._openingMore(d, n),
            // External roller shutter layer (issue #74). No entity bound
            // yet → previewed shut, like a static plan.
            shutter: d.shutterEntity ? {
              amount: bt(x, d.shutterInvert),
              active: he(x, d.shutterInvert),
              style: Pn(d),
              // The shutter's own accent, falling back to the
              // opening's and then to the skin's.
              accent: d.shutterActiveColor ?? d.activeColor ?? N,
              flip: d.shutterFlipV,
              // Per-panel state for a two-contact hinged shutter
              // (issue #159).
              second: this._shutterSecond(d, n)
            } : void 0
          });
          if (!Ed(d, this._featuresOf)) return E;
          const k = d.length / 2, I = F + 4;
          return $`<g class="fp-opening" role="button" tabindex="0"
                    @action=${(H) => this._onOpeningAction(H, d)}
                    .actionHandler=${ft({
            // Only wait out the hold/double-tap timers when a gesture
            // actually resolves: otherwise every tap on a plain
            // contact sensor would sit for 500ms before answering.
            hasHold: Z(this._openingPress(d, "hold")?.config),
            hasDoubleClick: Z(this._openingPress(d, "double_tap")?.config)
          })}>
                  ${E}
                  <rect class="fp-opening-hit" x=${d.x - k} y=${d.y - I / 2}
                        width=${d.length} height=${I}
                        transform="rotate(${d.angle} ${d.x} ${d.y})" />
                </g>`;
        }
      )}
            ${gt(
        r.trackers ?? [],
        (d, v) => d.id || v,
        (d) => xh(d, {
          xReading: qn(n?.states, d.xSensor?.entity),
          yReading: qn(n?.states, d.ySensor?.entity),
          xPresent: mn(n?.states, d.xSensor?.presence),
          yPresent: mn(n?.states, d.ySensor?.presence)
        })
      )}
            <!-- Sun dimming (issue #113). Last inside the rotated group, so it
                 covers the whole plan; the device overlay below is HTML and
                 stays at full brightness, keeping icons and state readable at
                 night. pointer-events:none is not optional — this rect spans
                 the canvas, and without it every tappable opening underneath
                 stops responding (the lesson from #108). -->
            ${t.sunDimming ? $`${b}<rect class="fp-sun-dim"
                            x=${-F} y=${-F}
                            width=${t.width + F * 2}
                            height=${t.height + F * 2}
                            fill="#000"
                            mask=${b === y ? y : `url(#${f})`}
                            opacity=${1 - c} />` : y}
            </g>
          </svg>`
    )}
          <div
            class="items"
            style="--fp-inv-zoom:${yh(m.scale, t.zoomedOverlayScale)};"
          >
            ${r.areas?.map((d) => this._renderAreaLabel(d, t, o, l))}
            ${r.texts.map((d) => this._renderText(d, t, o, l))}
            ${gt(
      // Keyed like the openings above: a floor switch must build fresh
      // nodes rather than morph one floor's badges into another's.
      r.openings.filter((d) => Od(d)),
      (d, v) => `${d.id || v}-shutter`,
      (d) => this._renderShutterMark(d, t, o, l, n)
    )}
            ${gt(
      r.openings.filter((d) => zd(d)),
      (d, v) => `${d.id || v}-opening`,
      (d) => this._renderOpeningMark(d, t, o, l, n)
    )}
            ${gt(
      // No entity filter: devices that exist physically but have no HA
      // entity still deserve their badge (issue #39). Keyed by id so a
      // floor switch builds fresh DOM (see the openings comment).
      // "Only when active" devices drop out here (issue #55), and so do
      // the ones that only show inside their own room (#222) — the
      // editor still draws them, dimmed, so they stay editable.
      r.items.filter(
        (d) => !Oc(
          d,
          d.entity ? n?.states[d.entity]?.state : void 0
        ) && !Lc(d, g)
      ),
      (d, v) => d.id || v,
      (d) => this._renderItem(d, t, o, l, n)
    )}
          </div>
          </div>
          ${m.scale > 1 ? S`<button
                class="zoom-out"
                title="Zoom out"
                aria-label="Zoom out"
                @click=${() => this.resetView()}
              >
                <ha-icon icon="mdi:magnify-minus-outline"></ha-icon>
              </button>` : y}
          ${A ? S`<div class="plan-title">${t.title}</div>` : y}
          ${i.length > 1 ? this._renderFloorSwitcher(i, r, w) : y}
        </div>
        </div>
      </ha-card>
    `;
  }
  _renderReplayPanel() {
    return zh(Ph(this._replayController));
  }
  _renderFloorSwitcher(t, e, n = !1) {
    return S`
      <div class="floor-switcher ${n ? "row" : ""}">
        ${t.map((i) => {
      const r = i.id === e.id ? P(i.color) : void 0;
      return S`
            <button
              class=${i.id === e.id ? "active" : ""}
              title=${i.name}
              style=${r ? `background:${r};border-color:${r};` : y}
              @click=${() => this._goToFloor(t, i.id)}
            >
              ${i.short || i.name}
            </button>
          `;
    })}
      </div>
    `;
  }
};
B._nextWallMaskId = 0;
B._nextGlowId = 0;
B.styles = [
  Lr,
  Or,
  Nt`
    ha-card {
      height: 100%;
      box-sizing: border-box;
      overflow: hidden;
      /* The skin paints the card, not just the plan: .plan is only the canvas
         box, and on a card that isn't the canvas's shape the rest would stay
         the Home Assistant theme's colour. Unskinned this is ha-card's own
         default chain, so nothing changes. */
      background: var(--fp-skin-card-bg, var(--ha-card-background, var(--card-background-color, #fff)));
      /* The title sits on that background, and ha-card colours it from this
         variable rather than inheriting — so a dark skin under a light Home
         Assistant theme would print a dark title on near-black. The default is
         ha-card's own. */
      --ha-card-header-color: var(--fp-skin-text, var(--primary-text-color));
      /* A column, so the stage takes the height left over after the card's
         own header rather than the card's whole height. With a title set, a
         full-height stage measures past the bottom of the card by exactly the
         header, and the plan is cut off by that much. */
      display: flex;
      flex-direction: column;
    }
    .card-shell {
      display: flex;
      flex-direction: column;
      gap: 12px;
      /* In fixed-height dashboards (e.g. Sections rows), replay controls can
         extend past the visible card area. Keep content reachable by letting
         this inner shell scroll inside the card instead of clipping. */
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      overflow-x: hidden;
    }
    .card-shell.replay-visible {
      display: grid;
      grid-template-rows: auto minmax(0, 1fr);
    }
    .card-shell.replay-visible .stage {
      min-height: 0;
    }
    .stage {
      position: relative;
      width: 100%;
      /* Takes the space the header leaves, and may shrink below its content:
         without min-height a flex item floors at its content size and the
         plan pushes the stage past the card again. */
      flex: 1 1 auto;
      min-height: 0;
      padding: 0;
      /* Centres the plan box in whatever the card was given, and makes the
         stage's own height queryable so the plan can size against it. */
      display: flex;
      align-items: center;
      justify-content: center;
      container-type: size;
    }
    .plan {
      position: relative;
      height: auto;
    }
    /*
     * overlayScale: plan. The container is .plan, not .stage: since #115 the
     * stage is only the box the plan is *centred in*, and it is wider than the
     * plan on any card that isn't the canvas's ratio. Measuring the stage would
     * oversize every label by exactly the letterboxing.
     *
     * --fp-u -- one canvas unit as a length -- is declared on the overlay
     * *inside* .plan rather than on .plan itself. Both work today: --fp-u is an
     * unregistered custom property, so its value is substituted as a token
     * stream and the cqw resolves wherever it is finally used -- always a
     * descendant of .plan. Declaring it here is what stays correct if --fp-u is
     * ever registered with @property, which would resolve the cqw at the
     * declaring element instead. (.plan's own width reads 100cqh against
     * .stage, since container units look at an element's *ancestor* container;
     * adding inline-size containment to .plan doesn't disturb it.)
     *
     * inline-size containment is enough for cqw and is cheaper than the size
     * containment .stage needs; .plan's height comes from its inline
     * aspect-ratio, so nothing here depends on the overlay's own size.
     */
    .plan.scale-plan {
      container-type: inline-size;
    }
    /*
     * The unit itself, declared twice on purpose.
     *
     * The fallback in var(--fp-u, 1px) is not the safety net it looks like: it
     * fires when the property is *unset*, never when its value fails to
     * resolve. A browser with no container queries parses the calc quite
     * happily -- a custom property takes almost any token stream -- and then
     * every property using it is invalid at computed-value time, so each falls
     * back to its own initial value. Width becomes auto, and a badge collapses
     * to its borders: about 3px, with its label landing on top of it because
     * the item's box collapsed with it.
     *
     * So the plain value is declared first, and the container-query one only
     * where it can actually be computed. One pixel per canvas unit is exactly
     * what overlayScale fixed draws, which is the right thing to degrade to: a
     * plan that looks like it did before canvas units existed, rather than one
     * with 3px badges.
     *
     * The guard tests the unit as well as the property, because they are two
     * features and only one of them is what the declaration is made of. A
     * browser with container-type but no cqw would pass a check for the
     * property and then fail on the value, which is the exact collapse this is
     * here to stop. Test what is actually used; it costs one more clause.
     */
    .plan.scale-plan .items {
      --fp-u: 1px;
    }
    @supports (container-type: inline-size) and (width: 1cqw) {
      .plan.scale-plan .items {
        --fp-u: calc(100cqw / var(--fp-plan-w));
      }
    }
    /* The measures that aren't config-driven, so they never reach an inline
       style. Label padding goes to em rather than canvas units because it
       should track the label's own size either way.
       Hairlines are deliberately left alone: a badge border and the label's
       drop shadow are 1px-ish either way, and scaling them with the plan puts
       them below a pixel on exactly the small cards this mode is for. Skins
       own those tokens now in any case. */
    .plan.scale-plan .label {
      padding: 0.08em 0.33em;
      border-radius: 0.33em;
    }
    .plan.scale-plan .item > .label {
      top: calc(100% + 0.17em);
    }
    /* The side positions measure their gap in em too, so it tracks the label
       with the plan exactly as the below position's does. Restating top
       because the rule above sets it for every label. */
    .plan.scale-plan .item > .label.label-left,
    .plan.scale-plan .item > .label.label-right {
      top: 50%;
    }
    .plan.scale-plan .item > .label.label-left {
      right: calc(100% + 0.33em);
    }
    .plan.scale-plan .item > .label.label-right {
      left: calc(100% + 0.33em);
    }
    .floor-switcher {
      position: absolute;
      top: 8px;
      right: 8px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      pointer-events: auto;
      z-index: 1;
    }
    /* Compact chrome (issue #152): the buttons run across the top strip
       instead of down the side, so they share it with the title chip rather
       than each claiming their own band. Wrapped, because a plan with eight
       floors is exactly the case a row is worst at — better a second short
       row than buttons off the edge of the card. Right-aligned so the row
       grows back toward the title rather than through it. */
    .floor-switcher.row {
      flex-direction: row;
      flex-wrap: wrap;
      justify-content: flex-end;
    }
    /* Room for the title chip on the left, so a long floor name and a long
       title don't meet in the middle — the chip's own max-width leaves the
       same margin from the other side. Only when there *is* a chip: a compact
       card with no title has the whole strip, and reserving 44% of it would
       wrap the buttons for nothing. */
    .stage.compact-title .floor-switcher.row {
      left: 44%;
    }
    .floor-switcher button {
      cursor: pointer;
      border: 1px solid var(--fp-skin-badge-border, var(--divider-color, #ccc));
      background: var(--fp-skin-badge-bg, var(--card-background-color, #fff));
      color: var(--fp-skin-text, var(--primary-text-color));
      border-radius: 6px;
      padding: 4px 8px;
      font-size: 12px;
      line-height: 1;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
      max-width: 120px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .floor-switcher button.active {
      background: var(--fp-skin-accent, var(--primary-color, #03a9f4));
      /* Its own ink, not the badge's: this sits on --fp-skin-accent, and the
         skin whose accent wants dark ink is not necessarily the one whose
         active badge does. Left at the theme's text-on-primary, Pastel and
         Tron print near-white on a pale blue and a bright cyan. */
      color: var(--fp-skin-accent-ink, var(--text-primary-color, #fff));
      border-color: var(--fp-skin-accent, var(--primary-color, #03a9f4));
    }
    /* The title, drawn inside the plan (issue #152). Styled as a chip rather
       than as a heading: it is sitting *on* the drawing, and 24px of bare text
       over a wall reads as part of the plan. Same tokens as the floor buttons
       beside it, so a skin carries both. */
    .plan-title {
      position: absolute;
      top: 8px;
      left: 8px;
      z-index: 1;
      /* Stops short of the floor row's own edge, so a long title ellipsises
         rather than running under the buttons. */
      max-width: 40%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      border: 1px solid var(--fp-skin-badge-border, var(--divider-color, #ccc));
      background: var(--fp-skin-badge-bg, var(--card-background-color, #fff));
      color: var(--fp-skin-text, var(--primary-text-color));
      border-radius: 6px;
      padding: 4px 8px;
      font-size: 13px;
      font-weight: 500;
      line-height: 1;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
    }
    /* Zoom-to-room (tap an area). One wrapper around both the SVG and the
       HTML overlay so a transform here reframes both layers identically —
       transform-origin:0 0 matches the translate-percent math in
       areaZoomTransform(). Setting a transform (even the identity) makes this
       div establish the containing block for its absolutely-positioned
       svg/.items children, so it needs the same inset:0 they'd otherwise use. */
    .plan-zoom {
      position: absolute;
      inset: 0;
      transform-origin: 0 0;
      transition: transform 0.4s ease;
    }
    @media (prefers-reduced-motion: reduce) {
      .plan-zoom {
        transition: none;
      }
    }
    .zoom-out {
      position: absolute;
      top: 8px;
      left: 8px;
      z-index: 1;
      cursor: pointer;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      border-radius: 6px;
      padding: 4px;
      line-height: 0;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
    }
    /* The compact title has that corner. The zoom-out button is the transient
       one — it exists only while a room is zoomed — so it is the one that
       moves, dropping below the chip rather than landing on top of it. */
    .stage.compact-title .zoom-out {
      top: 38px;
    }
    .area-tap-target {
      cursor: pointer;
    }
    /* A staircase that changes floor (issue #121). The pointer is the whole
       affordance — the symbol already draws an arrow saying which way it
       goes — and it only exists on a piece that has somewhere to lead. */
    .fp-furniture-link {
      cursor: pointer;
    }
    .fp-furniture-link:focus-visible {
      outline: 2px solid var(--fp-skin-accent, var(--primary-color, #03a9f4));
      outline-offset: 2px;
    }
    svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }
    /* Sunlight through the openings. Paint only — the plan underneath stays
       pressable, which is what pointer-events:none is here for (#108). */
    .fp-sunlight {
      pointer-events: none;
    }
    /* No fill declaration here, deliberately. CSS beats the presentation attribute — the same rule the
       wall below relies on — and a patch of sunlight is filled with a
       *gradient* the renderer builds per opening. A flat colour declared here
       silently discards it: the markup keeps saying url(#…), the computed
       style says rgb(…), and the light comes out as a hard slab no matter
       what shape the falloff is given. That is issue #185, and it survived
       four rewrites of the falloff because every one of them was correct and
       none of them was ever used.

       The skin still applies: --fp-skin-sunlight is read by SUN_LIGHT_COLOR
       and lands on the gradient's own stops. */
    .wall {
      stroke: var(--fp-skin-wall, var(--primary-text-color));
      /* CSS beats the presentation attribute, so the skin sets the wall's
         weight while WALL_THICKNESS keeps owning the geometry the doorway
         mask and the opening symbols are cut from. Capped at 10 for that
         reason — see MAX_SKIN_WALL_WIDTH. */
      stroke-width: var(--fp-skin-wall-width, 8);
    }
    /* Neon, for the skins that want it. Everyone else gets none, which costs
       nothing.

       Two things about where this sits, and both matter.

       It is *outside* the doorway mask. CSS applies filter before mask, so a
       filter on the wall itself is computed from the uncut wall: the mask then
       removes the wall body but not the outer halo, and the leftover fringe
       runs straight through every opening. The doorway cut clears
       WALL_THICKNESS + 4 (12 units, so +-6 from the centreline) while a
       drop-shadow of blur 4 reaches about +-8.5, and that difference is
       exactly what leaked. Measured on a Tron render: 35.6 luminance inside an
       opening against a 7.8 background, versus 7.8 with the filter out here.

       It is also *per wall*, not one group around the whole collection.
       Wrapping them all together would composite the strokes before filtering,
       so two walls meeting at a corner glow once instead of twice and every
       joint quietly dims. Per-wall keeps the accumulation the card has always
       had, and keeps the editor honest, since _renderWall wraps each wall the
       same way. See issue #203. */
    .fp-wall-neon {
      filter: var(--fp-skin-wall-filter, none);
    }
    /* Dead-space hatching (issue #88). It spans whole regions of the plan, so
       without this it swallows every tap inside one — and a sealed region is
       exactly where a tappable door might sit on the boundary. Same lesson as
       the light pools below (#108). */
    .fp-dead-space {
      pointer-events: none;
    }
    /* Sun dimming (issue #113): decoration, never a pointer target. The
       transition matters — HA steps the sun elevation every ~30s, and without
       it dusk arrives as a series of visible jumps rather than a fade. */
    .fp-sun-dim {
      pointer-events: none;
      transition: opacity 2s linear;
    }
    @media (prefers-reduced-motion: reduce) {
      .fp-sun-dim { transition: none; }
    }
    /* Light pools (issue #6). "isolation" gives the layer its own compositing
       group, so the pools blend with each other but not with the plan beneath
       — screening against a light theme's white background would wash them
       out entirely. Inside that group "screen" makes overlapping lights add,
       so two lamps brighten where they meet instead of the topmost winning. */
    .fp-glows {
      isolation: isolate;
      /* Light is decoration and must never take a click: these are filled
         circles drawn over the plan, so without this they swallow every tap
         inside the pool — devices stop responding under a lit lamp, and in
         the editor whole rooms become unselectable (issue #108). */
      pointer-events: none;
    }
    .schein-einfach .fp-glow {
      mix-blend-mode: normal;
    }
    .fp-glow {
      mix-blend-mode: screen;
      /* Follow the light rather than snapping: a dimmer ramp reads as a ramp. */
      transition: opacity 0.4s ease;
    }
    @media (prefers-reduced-motion: reduce) {
      .fp-glow {
        transition: none;
      }
    }
    .fp-door-leaf,
    .fp-leaf-r {
      transform-box: fill-box;
      transition: transform 0.5s ease;
    }
    .fp-door-leaf {
      transform-origin: left center;
    }
    .fp-leaf-r {
      transform-origin: right center;
    }
    .fp-door-leaf rect,
    .fp-leaf-r rect {
      transition: fill 0.5s ease;
    }
    .fp-door-arc {
      transition: stroke-dashoffset 0.5s ease, stroke 0.5s ease;
    }
    .fp-opening {
      cursor: pointer;
    }
    .fp-opening-hit {
      fill: transparent;
      pointer-events: all;
    }
    /* Shutter badge (issue #74 follow-up): screen-sized, so it stays legible
       whatever canvas units the plan is drawn in — the same reason device
       badges are sized in pixels. Sits in the .items overlay, which is
       pointer-events:none, so it takes its own back. */
    .shutter-mark {
      position: absolute;
      /* transform is set inline: the pixel push along the wall normal. */
      pointer-events: auto;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      /* width/height are inline: they follow overlayScale (#148). */
      border-radius: 50%;
      background: var(--fp-skin-paper, var(--card-background-color, #fff));
      border: 1px solid var(--fp-skin-wall, var(--primary-text-color, #212121));
      color: var(--fp-skin-wall, var(--primary-text-color, #212121));
      opacity: 0.75;
      transition: color 0.3s ease, opacity 0.3s ease, border-color 0.3s ease;
      -webkit-tap-highlight-color: transparent;
      -webkit-touch-callout: none;
      user-select: none;
    }
    /* Open: the accent, said twice — the glyph is already the "open" half of
       HA's icon pair, and the colour repeats it for a glance across the room. */
    .shutter-mark.on {
      color: var(--fp-active, var(--fp-skin-accent, var(--primary-color, #03a9f4)));
      border-color: var(--fp-active, var(--fp-skin-accent, var(--primary-color, #03a9f4)));
      opacity: 1;
    }
    .shutter-mark ha-icon {
      /* --mdc-icon-size is inline, for the same reason. */
      display: flex;
    }
    .fp-slide-panel {
      transform-box: fill-box;
      transition: transform 0.5s ease;
    }
    .fp-slide-panel rect {
      transition: fill 0.5s ease;
    }
    /* Roll-up curtain (garage / roller shutter): thins onto the track line. */
    .fp-roll-curtain {
      transform-box: fill-box;
      transform-origin: center;
      transition: transform 0.5s ease;
    }
    .fp-roll-curtain rect {
      transition: fill 0.5s ease;
    }
    .items {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    /* A device's hit area is what you can *see* of it — the badge and its
       label — not the box its decoration happens to fill.

       A presence ripple is 80–110px of mostly empty air, and the anchor grew
       to hold it: a 30px motion icon behaved like a 110px square button, which
       also swallowed taps meant for the plan underneath it. The ring is
       decoration; it says "presence here", it is not a control. So the anchor
       stops taking pointer events and the parts that are the device take them
       back. */
    .item {
      position: absolute;
      /* Counter-scaled against the zoom-to-room transform (--fp-inv-zoom,
         set on .items) so a badge stays a constant, legible screen size
         instead of ballooning with the room it's tapped into. Same duration
         and easing as .plan-zoom's own transition, so the zoom and its
         counter-scale animate in lockstep — without this the custom property
         changes in a single frame while the plan takes 0.4s to catch up, and
         every badge is briefly the wrong size mid-transition. */
      transform: translate(-50%, -50%) scale(var(--fp-inv-zoom, 1));
      transition: transform 0.4s ease;
      pointer-events: none;
      /* Not a hand: a device with nothing bound, or tap_action set to none,
         is not a button (issue #134). Only .interactive gets the pointer. */
      cursor: default;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .item .badge,
    .item .label {
      pointer-events: auto;
    }
    /* .stack-icon spans the whole ripple (inset: 0), so it has to stay out of
       the way too — the badge inside it is the target, not its wrapper. */
    .stack-icon,
    .ripple,
    .press-ink {
      pointer-events: none;
    }
    /* A ripple-only device draws no badge, so its centre has to answer for it,
       or switching the badge off would leave the device unclickable. The dot
       is 8px across; this gives it a real touch target without drawing one.
       Deliberately a fixed size, and not scaled by overlayScale (#148): a
       minimum touch target is about fingers, which do not shrink with the
       plan. */
    .item.interactive .ripple .dot {
      pointer-events: auto;
      position: relative;
    }
    .item.interactive .ripple .dot::after {
      content: "";
      position: absolute;
      left: 50%;
      top: 50%;
      width: ${fn}px;
      height: ${fn}px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
    }
    .item.interactive {
      cursor: pointer;
      /* Stops the long-press magnifier / text selection on touch from firing
         over a device you are only trying to press. */
      -webkit-tap-highlight-color: transparent;
      -webkit-touch-callout: none;
      user-select: none;
    }

    /* ---- Press feedback (issue #134) -------------------------------------
       Chosen plan-wide; the stage carries press-scale / press-ripple /
       press-flash / press-none and each rule below is scoped to its own.
       Only .interactive devices respond, so nothing animates that would not
       then do something. */

    /* Scale: the transform has to repeat the translate, since .item is
       centred on its own anchor and a bare scale() would drop that and jump
       the device down-right by half its size. Also has to repeat the
       zoom-to-room counter-scale (--fp-inv-zoom) and multiply rather than
       replace it — restating scale(${ln}) alone would drop the
       counter-scale along with the translate, and a badge held down at 4x
       zoom would balloon to roughly 4x its resting size instead of shrinking. */
    .press-scale .item.interactive {
      transition: transform ${dn}ms cubic-bezier(0.2, 0.8, 0.3, 1);
    }
    .press-scale .item.interactive:active {
      transform: translate(-50%, -50%) scale(calc(var(--fp-inv-zoom, 1) * ${ln}));
      transition-duration: ${cn}ms;
    }

    /* Flash: drop-shadow rather than a box-shadow or a background, so the halo
       follows whatever the device actually draws — the badge's circle, a bare
       ripple ring, the label — instead of a rectangle around it. */
    .press-flash .item.interactive {
      transition: filter ${dn}ms ease-out;
    }
    .press-flash .item.interactive:active {
      filter: drop-shadow(0 0 5px var(--fp-skin-accent, var(--primary-color, #03a9f4)));
      transition-duration: ${cn}ms;
    }

    /* Ink: a circle spreading from the touch point. Positioned by
       _startInk, which is the only thing that knows where the finger landed. */
    .press-ink {
      position: absolute;
      left: var(--fp-ink-x, 50%);
      top: var(--fp-ink-y, 50%);
      width: 0;
      height: 0;
      border-radius: 50%;
      /* Decoration: it must never swallow the tap it is reporting. */
      pointer-events: none;
      opacity: 0;
      background: currentColor;
    }
    .press-ink.inking {
      animation: fp-press-ink 520ms ease-out;
    }
    @keyframes fp-press-ink {
      from {
        width: 0;
        height: 0;
        margin: 0;
        opacity: 0.32;
      }
      to {
        width: 120px;
        height: 120px;
        margin: -60px 0 0 -60px;
        opacity: 0;
      }
    }

    /* Reduced motion keeps the feedback and drops the movement: the halo, with
       no transition. Removing the effect outright would answer an
       accessibility preference by taking the affordance away. */
    @media (prefers-reduced-motion: reduce) {
      .press-scale .item.interactive,
      .press-flash .item.interactive,
      .press-ripple .item.interactive {
        transition: none;
      }
      .press-scale .item.interactive:active {
        transform: translate(-50%, -50%) scale(var(--fp-inv-zoom, 1));
      }
      .press-scale .item.interactive:active,
      .press-ripple .item.interactive:active,
      .press-flash .item.interactive:active {
        filter: drop-shadow(0 0 5px var(--fp-skin-accent, var(--primary-color, #03a9f4)));
      }
      .press-ink.inking {
        animation: none;
      }
    }
    /*
     * The item's x/y anchors its icon, not its icon-plus-label. Were the label
     * in flow, it would make the column taller and the translate would
     * push the icon up by half the label's height -- so an item showing state
     * would sit higher than a bare one beside it, at the same y. The label hangs
     * below instead, out of flow, and every icon lands on its own y.
     */
    .item > .label {
      position: absolute;
      top: calc(100% + 2px);
      left: 50%;
      transform: translateX(-50%);
      white-space: nowrap;
    }
    /* Label beside the badge instead of under it (issue #180). A reading under
       a badge grows in both directions at once and meets whatever is next to
       it; hung off one side it grows one way, which is what a row of devices
       along a wall needs.

       Vertically centred on the badge rather than baseline-aligned with it:
       the label is one line and the badge is a circle, so centres are what the
       eye actually pairs up. .inflow (a label-only device) ignores all of
       this — with no badge there is no side to sit on. */
    .item > .label.label-left,
    .item > .label.label-right {
      top: 50%;
      transform: translateY(-50%);
    }
    .item > .label.label-left {
      left: auto;
      right: calc(100% + 4px);
    }
    .item > .label.label-right {
      left: calc(100% + 4px);
    }
    /* Label-only items (showIcon: false) have no badge to hang under, so the
       absolute label would drop to y + 2px on a zero-height item. Put it back
       in flow so it becomes the item's box and centers on (x, y) as before. */
    .label.inflow {
      position: static;
      transform: none;
    }
    .badge {
      position: relative; /* anchors the offline mark (issue #162) */
      width: 34px;
      height: 34px;
      border-radius: var(--fp-skin-badge-radius, 50%);
      background: var(--fp-skin-badge-bg, var(--card-background-color, #fff));
      border: var(--fp-skin-badge-border-width, 1.5px) solid
        var(--fp-skin-badge-border, var(--divider-color, #ccc));
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--fp-skin-text, var(--primary-text-color));
      box-shadow: var(--fp-skin-badge-shadow, 0 1px 3px rgba(0, 0, 0, 0.2));
    }
    /* The reading standing in for the icon (issue #106). Inherits the badge's
       text color, so every rule that recolours a badge — active, --fp-state —
       carries the number with it and needs no counterpart here. The negative
       tracking buys back the width a 4-glyph reading like 1.2kW needs. */
    .badge-value {
      font-weight: 600;
      line-height: 1;
      letter-spacing: -0.02em;
      white-space: nowrap;
    }
    /*
     * --fp-active is the item's own activeColor (issue #79) when it sets one;
     * otherwise this falls through to the theme's active color, which is
     * exactly what every badge used before the option existed.
     */
    .item.on .badge {
      background: var(--fp-active, var(--fp-skin-active, var(--state-light-active-color, var(--state-active-color, #fdd835))));
      border-color: var(--fp-active, var(--fp-skin-active, var(--state-light-active-color, var(--state-active-color, #fdd835))));
      /* --fp-ink is contrastText's answer for a colour we could read; when the
         active colour came from the skin there is no per-item colour to read,
         so the skin states its own ink. A pastel badge under a dark Home
         Assistant theme would otherwise take that theme's near-white text. */
      color: var(--fp-ink, var(--fp-skin-active-ink, var(--text-primary-color, #212121)));
    }
    /* The off colour (issue #228). Its own class rather than a var() fallback
       on the base .badge rule, so a plan that never sets one emits nothing new
       and looks exactly as it did. Declared before .state-colored, which still
       wins — a threshold rule is the more specific statement. */
    .item.inactive-colored .badge {
      background: var(--fp-inactive);
      border-color: var(--fp-inactive);
      color: var(--fp-ink, var(--text-primary-color, #212121));
    }
    /* A resolved state colour paints the badge whatever the on/off state —
       thresholds exist for sensors, which are never "on". Declared *after* the
       .on rule (equal specificity) so state rules win over the active colour. */
    .item.state-colored .badge {
      background: var(--fp-state);
      border-color: var(--fp-state);
      color: var(--fp-ink, var(--text-primary-color, #212121));
    }

    /* ---- Offline devices (issue #162) ------------------------------------
       Until now a device whose entity had dropped out was drawn exactly like
       one that is simply switched off — a dead bulb and a bulb someone turned
       off were the same picture, and the plan gave that answer confidently.
       Chosen plan-wide, so the stage carries offline-dim / offline-strike /
       offline-none, exactly as it carries the press effect.

       Nothing here recolours the badge, and nothing needs to: an offline
       entity is never entityIsActive, so it has already fallen back to the
       resting badge. What is added is the *fading*, which says "we have no
       reading" rather than "the reading is off".

       That "already fallen back" is load-bearing, and issue #228 is the first
       thing that could have broken it: inactiveColor paints on exactly the
       not-active test an offline entity also fails. It is gated on this one
       too, in _renderItem — otherwise a dead device would be drawn in the
       loudest colour on the plan, and offline-none would make it identical to
       a device that really is shut.

       offline-none declares nothing at all, which is the point of it. */
    .offline-dim .item.offline {
      opacity: 0.45;
    }
    /* Strike sits a little brighter than a plain dim, so that the mark drawn
       across it still reads as red rather than as pink: the whole device is
       one composited group, so the mark fades with everything else. */
    .offline-strike .item.offline {
      opacity: 0.6;
    }
    /* The diagonal, drawn across the badge itself rather than the item, so it
       crosses out the icon and not the label hanging underneath. A little
       wider than the badge at each end, the way the "no" symbol overhangs. A
       device drawn as a bare ripple, or as a label with no badge at all, has
       nothing to cross and keeps the fade alone. */
    .offline-strike .item.offline .badge::after {
      content: "";
      position: absolute;
      left: -12%;
      right: -12%;
      top: 50%;
      height: 2px;
      margin-top: -1px;
      border-radius: 1px;
      /* Down to the right, the way every mdi "-off" glyph and the reporter's
         own mock-up draw it. */
      transform: rotate(45deg);
      background: var(--fp-offline-mark, var(--error-color, #db4437));
    }
    ha-icon {
      --mdc-icon-size: 22px;
    }
    /* Icon motion while the entity is active (issue #48). */
    ha-icon.anim-spin {
      animation: fp-icon-spin 2s linear infinite;
    }
    ha-icon.anim-pulse {
      animation: fp-icon-pulse 1.6s ease-in-out infinite;
    }
    @keyframes fp-icon-spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }
    @keyframes fp-icon-pulse {
      0%,
      100% {
        opacity: 1;
      }
      50% {
        opacity: 0.4;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      ha-icon.anim-spin,
      ha-icon.anim-pulse {
        animation: none;
      }
    }
    .label {
      /* Positioning (out-of-flow anchor + inflow fallback) lives in the
         .item > .label rules above, from #41. */
      font-size: 12px;
      line-height: 1;
      padding: 1px 4px;
      border-radius: 4px;
      background: var(--fp-skin-badge-bg, var(--card-background-color, #fff));
      color: var(--fp-skin-text, var(--primary-text-color));
      white-space: nowrap;
    }
    .text {
      position: absolute;
      pointer-events: none;
      white-space: nowrap;
      font-weight: 500;
      line-height: 1;
      /* Keeps its own counter-scale (inline, see _renderText) in step with
         .plan-zoom's transition — same reasoning as .item's transform. */
      transition: transform 0.4s ease;
    }
    .area-label {
      position: absolute;
      pointer-events: none;
      white-space: nowrap;
      transform: translate(-50%, -50%) scale(var(--fp-inv-zoom, 1));
      /* Same lockstep-with-.plan-zoom reasoning as .item and .text above. */
      transition: transform 0.4s ease;
      font-weight: 600;
      /* The default size stays a normal rule so card-mod can still override it
         — room names had no config option before overlayScale landed, and this
         selector was the only way to change them. An area's own labelSize, and
         overlayScale: plan, come through as an inline style that wins over
         this. Keep in step with DEFAULT_AREA_LABEL_SIZE. */
      font-size: ${ci}px;
      letter-spacing: 0.02em;
      text-transform: uppercase;
      line-height: 1;
      color: var(--fp-skin-text, var(--primary-text-color));
      opacity: 0.7;
      text-shadow:
        0 1px 2px var(--fp-skin-bg, var(--card-background-color, #fff)),
        0 -1px 2px var(--fp-skin-bg, var(--card-background-color, #fff));
    }
    .stack {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .stack-icon {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .ripple {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .ripple .ring {
      position: absolute;
      inset: 0;
      border-radius: 50%;
      border: 2px solid var(--fp-ripple-color);
      opacity: 0;

      /* Keep only the angular slice the ring should travel along */
      -webkit-mask: conic-gradient(
        from calc(var(--fp-ripple-direction) * 1deg - var(--fp-ripple-width) * 1deg / 2),
        #000 0deg,
        #000 calc(var(--fp-ripple-width) * 1deg),
        transparent calc(var(--fp-ripple-width) * 1deg)
      );
      mask: conic-gradient(
        from calc(var(--fp-ripple-direction) * 1deg - var(--fp-ripple-width) * 1deg / 2),
        #000 0deg,
        #000 calc(var(--fp-ripple-width) * 1deg),
        transparent calc(var(--fp-ripple-width) * 1deg)
      );
    }
    .ripple.active .ring {
      animation: fp-ripple 1.8s ease-out infinite;
    }
    .ripple .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--fp-ripple-color);
      opacity: 0.4;
    }
    .ripple.active .dot {
      opacity: 0.9;
    }
    @keyframes fp-ripple {
      0% {
        transform: scale(0.15);
        opacity: 0.7;
      }
      100% {
        transform: scale(1);
        opacity: 0;
      }
    }
    /* === Tracker animations (live card). The zone outline is editor-only —
       renderTracker is called with editing:false here, so only the marker /
       line and ripples render. Movement transitions on the group's transform
       so the dot/triangle glides between sensor updates rather than jumping. === */
    .tracker-marker {
      transition: transform 0.4s ease-out;
    }
    .tracker-dot {
      animation: fp-tracker-pulse 1.4s ease-in-out infinite;
      transform-box: fill-box;
      transform-origin: center;
    }
    .tracker-ring {
      animation: fp-tracker-ring 2.2s ease-out infinite;
      opacity: 0;
    }
    .tracker-line {
      transition: transform 0.4s ease-out;
    }
    .tracker-line-stroke {
      opacity: 0.45;
      animation: fp-tracker-pulse 1.6s ease-in-out infinite;
    }
    .tracker-band {
      opacity: 0;
      animation: fp-tracker-band 2.2s ease-out infinite;
    }
    @keyframes fp-tracker-pulse {
      0%,
      100% {
        transform: scale(0.9);
        opacity: 0.7;
      }
      50% {
        transform: scale(1.1);
        opacity: 1;
      }
    }
    @keyframes fp-tracker-ring {
      0% {
        r: 0;
        opacity: 0.7;
      }
      100% {
        r: var(--fp-tracker-ring-max, 60px);
        opacity: 0;
      }
    }
    @keyframes fp-tracker-band {
      0% {
        opacity: 0.5;
        stroke-width: 1.5;
      }
      100% {
        opacity: 0;
        stroke-width: 14;
      }
    }
  `
];
ht([
  M({ attribute: !1 })
], B.prototype, "hass", 2);
ht([
  M({ attribute: !1 })
], B.prototype, "optionen", 2);
ht([
  ct()
], B.prototype, "_config", 2);
ht([
  ct()
], B.prototype, "_activeFloorId", 2);
ht([
  ct()
], B.prototype, "_zoomedAreaId", 2);
ht([
  ct()
], B.prototype, "_portrait", 2);
B = ht([
  Yt("fp-ef-card")
], B);
var np = Object.defineProperty, ip = Object.getOwnPropertyDescriptor, se = (t, e, n, i) => {
  for (var r = i > 1 ? void 0 : i ? ip(e, n) : e, o = t.length - 1, s; o >= 0; o--)
    (s = t[o]) && (r = (i ? s(e, n, r) : s(r)) || r);
  return i && r && np(e, n, r), r;
};
const fe = "floorplan_panel", Zn = 3e3, ye = (t, e) => `${t}:${e}`;
let wt = class extends Q {
  constructor() {
    super(...arguments), this._rooms = /* @__PURE__ */ new Map(), this._subscribing = !1, this._loading = !1, this._suppress = !1;
  }
  static getStubConfig() {
    return {};
  }
  setConfig(t) {
  }
  getCardSize() {
    return 6;
  }
  getGridOptions() {
    return { columns: 12, rows: 8, min_columns: 6, min_rows: 4 };
  }
  connectedCallback() {
    super.connectedCallback(), this.hass && this._start();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._unsub?.(), this._unsub = void 0, clearTimeout(this._pendingTimer);
  }
  willUpdate() {
    this.hass && this.isConnected && !this._unsub && !this._subscribing && !this._loading && this._start();
  }
  updated() {
    const t = this._card();
    if (t) {
      if (t.hass = this.hass, this._plan && this._configured !== this._plan) {
        this._configured = this._plan;
        try {
          t.setConfig(structuredClone(this._plan.ef ?? { type: "custom:fp-ef-card" }));
        } catch (e) {
          this._error = e?.message ?? String(e);
          return;
        }
        this._applied = void 0;
      }
      this._sync();
    }
  }
  _card() {
    return this.renderRoot.querySelector("fp-ef-card");
  }
  async _start() {
    const t = this.hass;
    if (t) {
      this._subscribing = !0;
      try {
        await this._load(), this._unsub = await t.connection.subscribeMessage((e) => void this._onEvent(e), { type: `${fe}/subscribe` }).then((e) => () => void e());
      } catch (e) {
        this._error = e?.message ?? String(e);
      } finally {
        this._subscribing = !1;
      }
    }
  }
  async _load() {
    const t = this.hass;
    if (t) {
      this._loading = !0;
      try {
        const [e, n] = await Promise.all([
          t.callWS({ type: `${fe}/plan/get` }),
          t.callWS({ type: `${fe}/rooms` })
        ]);
        this._rooms = new Map(n.rooms.map((i) => [ye(i.floor, i.room), i])), this._error = void 0, this._plan = e.plan, this._applied = void 0, this.requestUpdate();
      } finally {
        this._loading = !1;
      }
    }
  }
  async _onEvent(t) {
    if (!(t.type !== "plan_updated" && t.type !== "rooms_updated"))
      try {
        await this._load();
      } catch (e) {
        this._error = e?.message ?? String(e);
      }
  }
  /** Der aktive Schalter laut Zustand, oder null. */
  _activeKey() {
    const t = this.hass?.states ?? {};
    for (const [e, n] of this._rooms) if (t[n.entity_id]?.state === "on") return e;
    return null;
  }
  /** Zoom dem Schalterzustand angleichen – nur, wenn sich der aktive Schalter geändert hat. */
  _sync() {
    const t = this._card();
    if (!t || !this._plan || !this.hass) return;
    const e = this._activeKey();
    if (this._pending) {
      if (Date.now() < this._pending.until) {
        if (e !== this._pending.key) return;
        this._applied = e, this._pending = void 0;
        return;
      }
      this._pending = void 0;
    }
    if (e !== this._applied) {
      this._applied = e, this._suppress = !0;
      try {
        if (e) {
          const [n, ...i] = e.split(":");
          t.showRoom(i.join(":"), n);
        } else t.resetView();
      } finally {
        this._suppress = !1;
      }
    }
  }
  _onAreaTap(t) {
    if (t.stopPropagation(), this._suppress || !this.hass) return;
    const { areaId: e, floorId: n, zoomed: i } = t.detail, r = this._rooms.get(ye(n, e));
    if (!r) return;
    const o = i ? ye(n, e) : null;
    this._pending = { key: o, until: Date.now() + Zn }, clearTimeout(this._pendingTimer), this._pendingTimer = setTimeout(() => this._sync(), Zn + 50), this.hass.callService("switch", i ? "turn_on" : "turn_off", { entity_id: r.entity_id });
  }
  render() {
    return this._error ? S`<ha-card><div class="msg">Grundriss: ${this._error}</div></ha-card>` : this._plan ? S`<fp-ef-card @fp-area-tap=${this._onAreaTap}></fp-ef-card>` : S`<ha-card><div class="msg">Lade …</div></ha-card>`;
  }
};
wt.styles = Nt`
    :host {
      display: block;
    }
    fp-ef-card {
      display: block;
    }
    .msg {
      padding: 16px;
      color: var(--secondary-text-color);
    }
  `;
se([
  M({ attribute: !1 })
], wt.prototype, "hass", 2);
se([
  ct()
], wt.prototype, "_plan", 2);
se([
  ct()
], wt.prototype, "_error", 2);
wt = se([
  Yt("floorplan-panel-card")
], wt);
window.customCards = window.customCards || [];
window.customCards.some((t) => t.type === "floorplan-panel-card") || window.customCards.push({
  type: "floorplan-panel-card",
  name: "Floorplan Panel",
  description: "Grundriss aus der Integration Floorplan Panel; Räume lassen sich über Schalter steuern.",
  preview: !1
});
const rp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null
}, Symbol.toStringTag, { value: "Module" }));
