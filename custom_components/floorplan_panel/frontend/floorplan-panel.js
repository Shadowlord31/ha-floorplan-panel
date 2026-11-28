var Ho = Object.defineProperty;
var jo = (e, t, i) => t in e ? Ho(e, t, { enumerable: !0, configurable: !0, writable: !0, value: i }) : e[t] = i;
var Z = (e, t, i) => jo(e, typeof t != "symbol" ? t + "" : t, i);
function Ct(e) {
  return (t) => {
    customElements.get(e) || customElements.define(e, t);
  };
}
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ft = globalThis, xi = ft.ShadowRoot && (ft.ShadyCSS === void 0 || ft.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, wi = Symbol(), Qi = /* @__PURE__ */ new WeakMap();
let wr = class {
  constructor(t, i, n) {
    if (this._$cssResult$ = !0, n !== wi) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = i;
  }
  get styleSheet() {
    let t = this.o;
    const i = this.t;
    if (xi && t === void 0) {
      const n = i !== void 0 && i.length === 1;
      n && (t = Qi.get(i)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), n && Qi.set(i, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const $r = (e) => new wr(typeof e == "string" ? e : e + "", void 0, wi), ct = (e, ...t) => {
  const i = e.length === 1 ? e[0] : t.reduce((n, r, o) => n + ((s) => {
    if (s._$cssResult$ === !0) return s.cssText;
    if (typeof s == "number") return s;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + s + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + e[o + 1], e[0]);
  return new wr(i, e, wi);
}, Bo = (e, t) => {
  if (xi) e.adoptedStyleSheets = t.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of t) {
    const n = document.createElement("style"), r = ft.litNonce;
    r !== void 0 && n.setAttribute("nonce", r), n.textContent = i.cssText, e.appendChild(n);
  }
}, Ji = xi ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((t) => {
  let i = "";
  for (const n of t.cssRules) i += n.cssText;
  return $r(i);
})(e) : e;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Uo, defineProperty: Wo, getOwnPropertyDescriptor: Ko, getOwnPropertyNames: qo, getOwnPropertySymbols: Go, getPrototypeOf: Vo } = Object, Tt = globalThis, en = Tt.trustedTypes, Yo = en ? en.emptyScript : "", Zo = Tt.reactiveElementPolyfillSupport, et = (e, t) => e, xt = { toAttribute(e, t) {
  switch (t) {
    case Boolean:
      e = e ? Yo : null;
      break;
    case Object:
    case Array:
      e = e == null ? e : JSON.stringify(e);
  }
  return e;
}, fromAttribute(e, t) {
  let i = e;
  switch (t) {
    case Boolean:
      i = e !== null;
      break;
    case Number:
      i = e === null ? null : Number(e);
      break;
    case Object:
    case Array:
      try {
        i = JSON.parse(e);
      } catch {
        i = null;
      }
  }
  return i;
} }, $i = (e, t) => !Uo(e, t), tn = { attribute: !0, type: String, converter: xt, reflect: !1, useDefault: !1, hasChanged: $i };
Symbol.metadata ??= Symbol("metadata"), Tt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Ie = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, i = tn) {
    if (i.state && (i.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((i = Object.create(i)).wrapped = !0), this.elementProperties.set(t, i), !i.noAccessor) {
      const n = Symbol(), r = this.getPropertyDescriptor(t, n, i);
      r !== void 0 && Wo(this.prototype, t, r);
    }
  }
  static getPropertyDescriptor(t, i, n) {
    const { get: r, set: o } = Ko(this.prototype, t) ?? { get() {
      return this[i];
    }, set(s) {
      this[i] = s;
    } };
    return { get: r, set(s) {
      const l = r?.call(this);
      o?.call(this, s), this.requestUpdate(t, l, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? tn;
  }
  static _$Ei() {
    if (this.hasOwnProperty(et("elementProperties"))) return;
    const t = Vo(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(et("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(et("properties"))) {
      const i = this.properties, n = [...qo(i), ...Go(i)];
      for (const r of n) this.createProperty(r, i[r]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const i = litPropertyMetadata.get(t);
      if (i !== void 0) for (const [n, r] of i) this.elementProperties.set(n, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [i, n] of this.elementProperties) {
      const r = this._$Eu(i, n);
      r !== void 0 && this._$Eh.set(r, i);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const i = [];
    if (Array.isArray(t)) {
      const n = new Set(t.flat(1 / 0).reverse());
      for (const r of n) i.unshift(Ji(r));
    } else t !== void 0 && i.push(Ji(t));
    return i;
  }
  static _$Eu(t, i) {
    const n = i.attribute;
    return n === !1 ? void 0 : typeof n == "string" ? n : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), i = this.constructor.elementProperties;
    for (const n of i.keys()) this.hasOwnProperty(n) && (t.set(n, this[n]), delete this[n]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Bo(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, i, n) {
    this._$AK(t, n);
  }
  _$ET(t, i) {
    const n = this.constructor.elementProperties.get(t), r = this.constructor._$Eu(t, n);
    if (r !== void 0 && n.reflect === !0) {
      const o = (n.converter?.toAttribute !== void 0 ? n.converter : xt).toAttribute(i, n.type);
      this._$Em = t, o == null ? this.removeAttribute(r) : this.setAttribute(r, o), this._$Em = null;
    }
  }
  _$AK(t, i) {
    const n = this.constructor, r = n._$Eh.get(t);
    if (r !== void 0 && this._$Em !== r) {
      const o = n.getPropertyOptions(r), s = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : xt;
      this._$Em = r;
      const l = s.fromAttribute(i, o.type);
      this[r] = l ?? this._$Ej?.get(r) ?? l, this._$Em = null;
    }
  }
  requestUpdate(t, i, n, r = !1, o) {
    if (t !== void 0) {
      const s = this.constructor;
      if (r === !1 && (o = this[t]), n ??= s.getPropertyOptions(t), !((n.hasChanged ?? $i)(o, i) || n.useDefault && n.reflect && o === this._$Ej?.get(t) && !this.hasAttribute(s._$Eu(t, n)))) return;
      this.C(t, i, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, i, { useDefault: n, reflect: r, wrapped: o }, s) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, s ?? i ?? this[t]), o !== !0 || s !== void 0) || (this._$AL.has(t) || (this.hasUpdated || n || (i = void 0), this._$AL.set(t, i)), r === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (i) {
      Promise.reject(i);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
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
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [r, o] of n) {
        const { wrapped: s } = o, l = this[r];
        s !== !0 || this._$AL.has(r) || l === void 0 || this.C(r, void 0, o, l);
      }
    }
    let t = !1;
    const i = this._$AL;
    try {
      t = this.shouldUpdate(i), t ? (this.willUpdate(i), this._$EO?.forEach((n) => n.hostUpdate?.()), this.update(i)) : this._$EM();
    } catch (n) {
      throw t = !1, this._$EM(), n;
    }
    t && this._$AE(i);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((i) => i.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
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
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((i) => this._$ET(i, this[i])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
Ie.elementStyles = [], Ie.shadowRootOptions = { mode: "open" }, Ie[et("elementProperties")] = /* @__PURE__ */ new Map(), Ie[et("finalized")] = /* @__PURE__ */ new Map(), Zo?.({ ReactiveElement: Ie }), (Tt.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ki = globalThis, nn = (e) => e, wt = ki.trustedTypes, rn = wt ? wt.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, kr = "$lit$", fe = `lit$${Math.random().toFixed(9).slice(2)}$`, Sr = "?" + fe, Xo = `<${Sr}>`, we = document, rt = () => we.createComment(""), ot = (e) => e === null || typeof e != "object" && typeof e != "function", Si = Array.isArray, Qo = (e) => Si(e) || typeof e?.[Symbol.iterator] == "function", Bt = `[ 	
\f\r]`, Ge = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, on = /-->/g, sn = />/g, _e = RegExp(`>|${Bt}(?:([^\\s"'>=/]+)(${Bt}*=${Bt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), an = /'/g, ln = /"/g, Ar = /^(?:script|style|textarea|title)$/i, Er = (e) => (t, ...i) => ({ _$litType$: e, strings: t, values: i }), p = Er(1), _ = Er(2), $e = Symbol.for("lit-noChange"), m = Symbol.for("lit-nothing"), cn = /* @__PURE__ */ new WeakMap(), xe = we.createTreeWalker(we, 129);
function Cr(e, t) {
  if (!Si(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return rn !== void 0 ? rn.createHTML(t) : t;
}
const Jo = (e, t) => {
  const i = e.length - 1, n = [];
  let r, o = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", s = Ge;
  for (let l = 0; l < i; l++) {
    const a = e[l];
    let c, h, d = -1, u = 0;
    for (; u < a.length && (s.lastIndex = u, h = s.exec(a), h !== null); ) u = s.lastIndex, s === Ge ? h[1] === "!--" ? s = on : h[1] !== void 0 ? s = sn : h[2] !== void 0 ? (Ar.test(h[2]) && (r = RegExp("</" + h[2], "g")), s = _e) : h[3] !== void 0 && (s = _e) : s === _e ? h[0] === ">" ? (s = r ?? Ge, d = -1) : h[1] === void 0 ? d = -2 : (d = s.lastIndex - h[2].length, c = h[1], s = h[3] === void 0 ? _e : h[3] === '"' ? ln : an) : s === ln || s === an ? s = _e : s === on || s === sn ? s = Ge : (s = _e, r = void 0);
    const f = s === _e && e[l + 1].startsWith("/>") ? " " : "";
    o += s === Ge ? a + Xo : d >= 0 ? (n.push(c), a.slice(0, d) + kr + a.slice(d) + fe + f) : a + fe + (d === -2 ? l : f);
  }
  return [Cr(e, o + (e[i] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), n];
};
class st {
  constructor({ strings: t, _$litType$: i }, n) {
    let r;
    this.parts = [];
    let o = 0, s = 0;
    const l = t.length - 1, a = this.parts, [c, h] = Jo(t, i);
    if (this.el = st.createElement(c, n), xe.currentNode = this.el.content, i === 2 || i === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (r = xe.nextNode()) !== null && a.length < l; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const d of r.getAttributeNames()) if (d.endsWith(kr)) {
          const u = h[s++], f = r.getAttribute(d).split(fe), g = /([.?@])?(.*)/.exec(u);
          a.push({ type: 1, index: o, name: g[2], strings: f, ctor: g[1] === "." ? ts : g[1] === "?" ? is : g[1] === "@" ? ns : It }), r.removeAttribute(d);
        } else d.startsWith(fe) && (a.push({ type: 6, index: o }), r.removeAttribute(d));
        if (Ar.test(r.tagName)) {
          const d = r.textContent.split(fe), u = d.length - 1;
          if (u > 0) {
            r.textContent = wt ? wt.emptyScript : "";
            for (let f = 0; f < u; f++) r.append(d[f], rt()), xe.nextNode(), a.push({ type: 2, index: ++o });
            r.append(d[u], rt());
          }
        }
      } else if (r.nodeType === 8) if (r.data === Sr) a.push({ type: 2, index: o });
      else {
        let d = -1;
        for (; (d = r.data.indexOf(fe, d + 1)) !== -1; ) a.push({ type: 7, index: o }), d += fe.length - 1;
      }
      o++;
    }
  }
  static createElement(t, i) {
    const n = we.createElement("template");
    return n.innerHTML = t, n;
  }
}
function De(e, t, i = e, n) {
  if (t === $e) return t;
  let r = n !== void 0 ? i._$Co?.[n] : i._$Cl;
  const o = ot(t) ? void 0 : t._$litDirective$;
  return r?.constructor !== o && (r?._$AO?.(!1), o === void 0 ? r = void 0 : (r = new o(e), r._$AT(e, i, n)), n !== void 0 ? (i._$Co ??= [])[n] = r : i._$Cl = r), r !== void 0 && (t = De(e, r._$AS(e, t.values), r, n)), t;
}
class es {
  constructor(t, i) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = i;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: i }, parts: n } = this._$AD, r = (t?.creationScope ?? we).importNode(i, !0);
    xe.currentNode = r;
    let o = xe.nextNode(), s = 0, l = 0, a = n[0];
    for (; a !== void 0; ) {
      if (s === a.index) {
        let c;
        a.type === 2 ? c = new Ue(o, o.nextSibling, this, t) : a.type === 1 ? c = new a.ctor(o, a.name, a.strings, this, t) : a.type === 6 && (c = new rs(o, this, t)), this._$AV.push(c), a = n[++l];
      }
      s !== a?.index && (o = xe.nextNode(), s++);
    }
    return xe.currentNode = we, r;
  }
  p(t) {
    let i = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(t, n, i), i += n.strings.length - 2) : n._$AI(t[i])), i++;
  }
}
class Ue {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, i, n, r) {
    this.type = 2, this._$AH = m, this._$AN = void 0, this._$AA = t, this._$AB = i, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const i = this._$AM;
    return i !== void 0 && t?.nodeType === 11 && (t = i.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, i = this) {
    t = De(this, t, i), ot(t) ? t === m || t == null || t === "" ? (this._$AH !== m && this._$AR(), this._$AH = m) : t !== this._$AH && t !== $e && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Qo(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== m && ot(this._$AH) ? this._$AA.nextSibling.data = t : this.T(we.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: i, _$litType$: n } = t, r = typeof n == "number" ? this._$AC(t) : (n.el === void 0 && (n.el = st.createElement(Cr(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === r) this._$AH.p(i);
    else {
      const o = new es(r, this), s = o.u(this.options);
      o.p(i), this.T(s), this._$AH = o;
    }
  }
  _$AC(t) {
    let i = cn.get(t.strings);
    return i === void 0 && cn.set(t.strings, i = new st(t)), i;
  }
  k(t) {
    Si(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let n, r = 0;
    for (const o of t) r === i.length ? i.push(n = new Ue(this.O(rt()), this.O(rt()), this, this.options)) : n = i[r], n._$AI(o), r++;
    r < i.length && (this._$AR(n && n._$AB.nextSibling, r), i.length = r);
  }
  _$AR(t = this._$AA.nextSibling, i) {
    for (this._$AP?.(!1, !0, i); t !== this._$AB; ) {
      const n = nn(t).nextSibling;
      nn(t).remove(), t = n;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class It {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, i, n, r, o) {
    this.type = 1, this._$AH = m, this._$AN = void 0, this.element = t, this.name = i, this._$AM = r, this.options = o, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = m;
  }
  _$AI(t, i = this, n, r) {
    const o = this.strings;
    let s = !1;
    if (o === void 0) t = De(this, t, i, 0), s = !ot(t) || t !== this._$AH && t !== $e, s && (this._$AH = t);
    else {
      const l = t;
      let a, c;
      for (t = o[0], a = 0; a < o.length - 1; a++) c = De(this, l[n + a], i, a), c === $e && (c = this._$AH[a]), s ||= !ot(c) || c !== this._$AH[a], c === m ? t = m : t !== m && (t += (c ?? "") + o[a + 1]), this._$AH[a] = c;
    }
    s && !r && this.j(t);
  }
  j(t) {
    t === m ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class ts extends It {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === m ? void 0 : t;
  }
}
class is extends It {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== m);
  }
}
class ns extends It {
  constructor(t, i, n, r, o) {
    super(t, i, n, r, o), this.type = 5;
  }
  _$AI(t, i = this) {
    if ((t = De(this, t, i, 0) ?? m) === $e) return;
    const n = this._$AH, r = t === m && n !== m || t.capture !== n.capture || t.once !== n.once || t.passive !== n.passive, o = t !== m && (n === m || r);
    r && this.element.removeEventListener(this.name, this, n), o && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class rs {
  constructor(t, i, n) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    De(this, t);
  }
}
const os = { I: Ue }, ss = ki.litHtmlPolyfillSupport;
ss?.(st, Ue), (ki.litHtmlVersions ??= []).push("3.3.3");
const as = (e, t, i) => {
  const n = i?.renderBefore ?? t;
  let r = n._$litPart$;
  if (r === void 0) {
    const o = i?.renderBefore ?? null;
    n._$litPart$ = r = new Ue(t.insertBefore(rt(), o), o, void 0, i ?? {});
  }
  return r._$AI(e), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ai = globalThis;
let ge = class extends Ie {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = as(i, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return $e;
  }
};
ge._$litElement$ = !0, ge.finalized = !0, Ai.litElementHydrateSupport?.({ LitElement: ge });
const ls = Ai.litElementPolyfillSupport;
ls?.({ LitElement: ge });
(Ai.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const cs = { attribute: !0, type: String, converter: xt, reflect: !1, hasChanged: $i }, ds = (e = cs, t, i) => {
  const { kind: n, metadata: r } = i;
  let o = globalThis.litPropertyMetadata.get(r);
  if (o === void 0 && globalThis.litPropertyMetadata.set(r, o = /* @__PURE__ */ new Map()), n === "setter" && ((e = Object.create(e)).wrapped = !0), o.set(i.name, e), n === "accessor") {
    const { name: s } = i;
    return { set(l) {
      const a = t.get.call(this);
      t.set.call(this, l), this.requestUpdate(s, a, e, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(s, void 0, e, l), l;
    } };
  }
  if (n === "setter") {
    const { name: s } = i;
    return function(l) {
      const a = this[s];
      t.call(this, l), this.requestUpdate(s, a, e, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + n);
};
function J(e) {
  return (t, i) => typeof i == "object" ? ds(e, t, i) : ((n, r, o) => {
    const s = r.hasOwnProperty(o);
    return r.constructor.createProperty(o, n), s ? Object.getOwnPropertyDescriptor(r, o) : void 0;
  })(e, t, i);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function A(e) {
  return J({ ...e, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const hs = (e, t, i) => (i.configurable = !0, i.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(e, t, i), i);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function Ei(e, t) {
  return (i, n, r) => {
    const o = (s) => s.renderRoot?.querySelector(e) ?? null;
    return hs(i, n, { get() {
      return o(this);
    } });
  };
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const us = { CHILD: 2 }, Tr = (e) => (...t) => ({ _$litDirective$: e, values: t });
let Ir = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, i, n) {
    this._$Ct = t, this._$AM = i, this._$Ci = n;
  }
  _$AS(t, i) {
    return this.update(t, i);
  }
  update(t, i) {
    return this.render(...i);
  }
};
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { I: ps } = os, dn = (e) => e, hn = () => document.createComment(""), Ve = (e, t, i) => {
  const n = e._$AA.parentNode, r = t === void 0 ? e._$AB : t._$AA;
  if (i === void 0) {
    const o = n.insertBefore(hn(), r), s = n.insertBefore(hn(), r);
    i = new ps(o, s, e, e.options);
  } else {
    const o = i._$AB.nextSibling, s = i._$AM, l = s !== e;
    if (l) {
      let a;
      i._$AQ?.(e), i._$AM = e, i._$AP !== void 0 && (a = e._$AU) !== s._$AU && i._$AP(a);
    }
    if (o !== r || l) {
      let a = i._$AA;
      for (; a !== o; ) {
        const c = dn(a).nextSibling;
        dn(n).insertBefore(a, r), a = c;
      }
    }
  }
  return i;
}, ve = (e, t, i = e) => (e._$AI(t, i), e), fs = {}, Or = (e, t = fs) => e._$AH = t, ms = (e) => e._$AH, Ut = (e) => {
  e._$AR(), e._$AA.remove();
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const un = (e, t, i) => {
  const n = /* @__PURE__ */ new Map();
  for (let r = t; r <= i; r++) n.set(e[r], r);
  return n;
}, Wt = Tr(class extends Ir {
  constructor(e) {
    if (super(e), e.type !== us.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(e, t, i) {
    let n;
    i === void 0 ? i = t : t !== void 0 && (n = t);
    const r = [], o = [];
    let s = 0;
    for (const l of e) r[s] = n ? n(l, s) : s, o[s] = i(l, s), s++;
    return { values: o, keys: r };
  }
  render(e, t, i) {
    return this.dt(e, t, i).values;
  }
  update(e, [t, i, n]) {
    const r = ms(e), { values: o, keys: s } = this.dt(t, i, n);
    if (!Array.isArray(r)) return this.ut = s, o;
    const l = this.ut ??= [], a = [];
    let c, h, d = 0, u = r.length - 1, f = 0, g = o.length - 1;
    for (; d <= u && f <= g; ) if (r[d] === null) d++;
    else if (r[u] === null) u--;
    else if (l[d] === s[f]) a[f] = ve(r[d], o[f]), d++, f++;
    else if (l[u] === s[g]) a[g] = ve(r[u], o[g]), u--, g--;
    else if (l[d] === s[g]) a[g] = ve(r[d], o[g]), Ve(e, a[g + 1], r[d]), d++, g--;
    else if (l[u] === s[f]) a[f] = ve(r[u], o[f]), Ve(e, r[d], r[u]), u--, f++;
    else if (c === void 0 && (c = un(s, f, g), h = un(l, d, u)), c.has(l[d])) if (c.has(l[u])) {
      const v = h.get(s[f]), y = v !== void 0 ? r[v] : null;
      if (y === null) {
        const k = Ve(e, r[d]);
        ve(k, o[f]), a[f] = k;
      } else a[f] = ve(y, o[f]), Ve(e, r[d], y), r[v] = null;
      f++;
    } else Ut(r[u]), u--;
    else Ut(r[d]), d++;
    for (; f <= g; ) {
      const v = Ve(e, a[g + 1]);
      ve(v, o[f]), a[f++] = v;
    }
    for (; d <= u; ) {
      const v = r[d++];
      v !== null && Ut(v);
    }
    return this.ut = s, Or(e, a), $e;
  }
});
/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const gs = Tr(class extends Ir {
  constructor() {
    super(...arguments), this.key = m;
  }
  render(e, t) {
    return this.key = e, t;
  }
  update(e, [t, i]) {
    return t !== this.key && (Or(e), this.key = t), i;
  }
}), ys = "airHandler", bs = "air handler", _s = "utility", vs = [
  "hvac",
  "ahu",
  "furnace",
  "ventilation"
], xs = {
  w: 60,
  h: 56
}, ws = [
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
], $s = {
  id: ys,
  name: bs,
  category: _s,
  keywords: vs,
  size: xs,
  parts: ws
}, ks = "bathtub", Ss = "bathtub", As = "bath", Es = [
  "bath",
  "tub"
], Cs = {
  w: 150,
  h: 76
}, Ts = [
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
], Is = {
  id: ks,
  name: Ss,
  category: As,
  keywords: Es,
  size: Cs,
  parts: Ts
}, Os = "bed", Ms = "bed", Ls = "bedroom", Ps = [
  "double",
  "mattress",
  "sleep"
], Fs = {
  w: 150,
  h: 200
}, Ns = [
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
], Rs = {
  id: Os,
  name: Ms,
  category: Ls,
  keywords: Ps,
  size: Fs,
  parts: Ns
}, Ds = "chair", zs = "chair", Hs = "living", js = [
  "seat"
], Bs = {
  w: 44,
  h: 44
}, Us = [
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
], Ws = {
  id: Ds,
  name: zs,
  category: Hs,
  keywords: js,
  size: Bs,
  parts: Us
}, Ks = "cornerShowerCurved", qs = "curved corner shower", Gs = "bath", Vs = [
  "shower",
  "corner",
  "cubicle",
  "stall",
  "dusche"
], Ys = {
  w: 100,
  h: 100
}, Zs = [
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
], Xs = {
  id: Ks,
  name: qs,
  category: Gs,
  keywords: Vs,
  size: Ys,
  parts: Zs
}, Qs = "desk", Js = "desk", ea = "living", ta = [
  "office",
  "workstation"
], ia = {
  w: 120,
  h: 60
}, na = [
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
], ra = {
  id: Qs,
  name: Js,
  category: ea,
  keywords: ta,
  size: ia,
  parts: na
}, oa = "dishwasher", sa = "dishwasher", aa = "kitchen", la = [
  "dishes"
], ca = {
  w: 60,
  h: 60
}, da = [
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
], ha = {
  id: oa,
  name: sa,
  category: aa,
  keywords: la,
  size: ca,
  parts: da
}, ua = "dryer", pa = "dryer", fa = "utility", ma = [
  "tumble dryer",
  "laundry"
], ga = {
  w: 60,
  h: 62
}, ya = [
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
], ba = {
  id: ua,
  name: pa,
  category: fa,
  keywords: ma,
  size: ga,
  parts: ya
}, _a = "fishTank", va = "fish tank", xa = "living", wa = [
  "aquarium",
  "fish",
  "water"
], $a = {
  w: 100,
  h: 40
}, ka = [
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
], Sa = {
  id: _a,
  name: va,
  category: xa,
  keywords: wa,
  size: $a,
  parts: ka
}, Aa = "fridge", Ea = "fridge", Ca = "kitchen", Ta = [
  "refrigerator",
  "freezer"
], Ia = {
  w: 60,
  h: 64
}, Oa = [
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
], Ma = {
  id: Aa,
  name: Ea,
  category: Ca,
  keywords: Ta,
  size: Ia,
  parts: Oa
}, La = "hotTub", Pa = "hot tub", Fa = "bath", Na = [
  "jacuzzi",
  "spa",
  "whirlpool"
], Ra = {
  w: 120,
  h: 120
}, Da = [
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
], za = {
  id: La,
  name: Pa,
  category: Fa,
  keywords: Na,
  size: Ra,
  parts: Da
}, Ha = "piano", ja = "piano", Ba = "living", Ua = [
  "upright",
  "keyboard",
  "music"
], Wa = {
  w: 140,
  h: 60
}, Ka = [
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
], qa = {
  id: Ha,
  name: ja,
  category: Ba,
  keywords: Ua,
  size: Wa,
  parts: Ka
}, Ga = "plant", Va = "plant", Ya = "living", Za = [
  "pot",
  "tree",
  "greenery"
], Xa = {
  w: 44,
  h: 44
}, Qa = "ellipse", Ja = [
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
], el = {
  id: Ga,
  name: Va,
  category: Ya,
  keywords: Za,
  size: Xa,
  footprint: Qa,
  parts: Ja
}, tl = "quarterTub", il = "corner hot tub", nl = "bath", rl = [
  "hottub",
  "jacuzzi",
  "corner",
  "quarter",
  "spa",
  "whirlpool"
], ol = {
  w: 140,
  h: 140
}, sl = [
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
], al = {
  id: tl,
  name: il,
  category: nl,
  keywords: rl,
  size: ol,
  parts: sl
}, ll = "roundTable", cl = "round table", dl = "living", hl = [
  "dining",
  "circular"
], ul = {
  w: 100,
  h: 100
}, pl = "ellipse", fl = [
  {
    ellipse: [
      50,
      50,
      50,
      50
    ],
    role: "body"
  }
], ml = {
  id: ll,
  name: cl,
  category: dl,
  keywords: hl,
  size: ul,
  footprint: pl,
  parts: fl
}, gl = "rug", yl = "rug", bl = "living", _l = [
  "carpet",
  "mat"
], vl = {
  w: 180,
  h: 120
}, xl = [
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
], wl = {
  id: gl,
  name: yl,
  category: bl,
  keywords: _l,
  size: vl,
  parts: xl
}, $l = "sectional", kl = "sectional (L)", Sl = "living", Al = [
  "couch",
  "sofa",
  "corner",
  "chaise"
], El = {
  w: 230,
  h: 180
}, Cl = [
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
], Tl = {
  id: $l,
  name: kl,
  category: Sl,
  keywords: Al,
  size: El,
  parts: Cl
}, Il = "sink", Ol = "sink", Ml = "kitchen", Ll = [
  "basin",
  "tap",
  "faucet"
], Pl = {
  w: 64,
  h: 48
}, Fl = [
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
], Nl = {
  id: Il,
  name: Ol,
  category: Ml,
  keywords: Ll,
  size: Pl,
  parts: Fl
}, Rl = "sofa", Dl = "sofa", zl = "living", Hl = [
  "couch",
  "settee",
  "seat"
], jl = {
  w: 170,
  h: 72
}, Bl = [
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
], Ul = {
  id: Rl,
  name: Dl,
  category: zl,
  keywords: Hl,
  size: jl,
  parts: Bl
}, Wl = "stairs", Kl = "stairs", ql = "utility", Gl = [
  "steps",
  "staircase"
], Vl = {
  w: 90,
  h: 170
}, Yl = [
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
], Zl = {
  id: Wl,
  name: Kl,
  category: ql,
  keywords: Gl,
  size: Vl,
  parts: Yl
}, Xl = "stove", Ql = "stove", Jl = "kitchen", ec = [
  "cooker",
  "hob",
  "oven",
  "range"
], tc = {
  w: 64,
  h: 64
}, ic = [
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
], nc = {
  id: Xl,
  name: Ql,
  category: Jl,
  keywords: ec,
  size: tc,
  parts: ic
}, rc = "table", oc = "table", sc = "living", ac = [
  "dining"
], lc = {
  w: 120,
  h: 80
}, cc = [
  {
    rect: [
      0,
      0,
      100,
      100
    ],
    rx: 5
  }
], dc = {
  id: rc,
  name: oc,
  category: sc,
  keywords: ac,
  size: lc,
  parts: cc
}, hc = "toilet", uc = "toilet", pc = "bath", fc = [
  "wc",
  "loo",
  "lavatory"
], mc = {
  w: 48,
  h: 68
}, gc = [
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
], yc = {
  id: hc,
  name: uc,
  category: pc,
  keywords: fc,
  size: mc,
  parts: gc
}, bc = "tv", _c = "tv", vc = "living", xc = [
  "television",
  "screen",
  "media"
], wc = {
  w: 110,
  h: 18
}, $c = [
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
], kc = {
  id: bc,
  name: _c,
  category: vc,
  keywords: xc,
  size: wc,
  parts: $c
}, Sc = "vanity", Ac = "vanity", Ec = "bath", Cc = [
  "washbasin",
  "sink",
  "bathroom"
], Tc = {
  w: 110,
  h: 55
}, Ic = [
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
], Oc = {
  id: Sc,
  name: Ac,
  category: Ec,
  keywords: Cc,
  size: Tc,
  parts: Ic
}, Mc = "wardrobe", Lc = "wardrobe", Pc = "bedroom", Fc = [
  "closet",
  "armoire",
  "cupboard"
], Nc = {
  w: 120,
  h: 55
}, Rc = [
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
], Dc = {
  id: Mc,
  name: Lc,
  category: Pc,
  keywords: Fc,
  size: Nc,
  parts: Rc
}, zc = "washer", Hc = "washer", jc = "utility", Bc = [
  "washing machine",
  "laundry"
], Uc = {
  w: 60,
  h: 62
}, Wc = [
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
], Kc = {
  id: zc,
  name: Hc,
  category: jc,
  keywords: Bc,
  size: Uc,
  parts: Wc
}, qc = "waterHeater", Gc = "water heater", Vc = "utility", Yc = [
  "boiler",
  "cylinder",
  "tank"
], Zc = {
  w: 52,
  h: 52
}, Xc = "ellipse", Qc = [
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
], Jc = {
  id: qc,
  name: Gc,
  category: Vc,
  keywords: Yc,
  size: Zc,
  footprint: Xc,
  parts: Qc
}, ed = /* @__PURE__ */ new Set([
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
]), td = /^[a-z0-9#%.,/_() +*-]+$/i, id = /([a-z][a-z0-9-]*)\s*\(/gi;
function Q(e) {
  if (typeof e != "string") return;
  const t = e.trim();
  if (!t || !td.test(t) || t.includes("/*") || t.includes("*/") || !/^[a-z#]/i.test(t)) return;
  let i = 0;
  for (let r = 0; r < t.length; r++) {
    const o = t[r];
    if (o === "(") i++;
    else if (o === ")" && --i < 0) return;
  }
  if (i !== 0) return;
  const n = new RegExp(id.source, "gi");
  for (let r; r = n.exec(t); )
    if (!ed.has(r[1].toLowerCase())) return;
  return t;
}
function ce(e, t) {
  return Q(e) ?? t;
}
function z(e, t) {
  if (e == null || typeof e == "string" && e.trim() === "") return t;
  const i = typeof e == "number" ? e : Number(e);
  return Number.isFinite(i) ? i : t;
}
function be(e) {
  if (typeof e != "string") return;
  const t = e.trim().replace(/[^a-zA-Z0-9_-]/g, "");
  return t === "" ? void 0 : t;
}
const nd = {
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
function rd(e) {
  const t = e.trim().toLowerCase(), i = nd[t];
  if (i) return i;
  const n = /^#([0-9a-f]{3,8})$/i.exec(t);
  if (n) {
    const o = n[1];
    return o.length === 3 || o.length === 4 ? [0, 1, 2].map((s) => parseInt(o[s] + o[s], 16)) : o.length === 6 || o.length === 8 ? [0, 2, 4].map((s) => parseInt(o.slice(s, s + 2), 16)) : void 0;
  }
  const r = /^rgba?\(([^)]*)\)$/.exec(t);
  if (r) {
    const o = r[1].split(/[\s,/]+/).filter((l) => l !== "");
    if (o.length < 3) return;
    const s = o.slice(0, 3).map((l) => {
      if (l.endsWith("%")) {
        const a = Number(l.slice(0, -1));
        return Number.isFinite(a) ? a / 100 * 255 : NaN;
      }
      return Number(l);
    });
    return s.some((l) => !Number.isFinite(l)) ? void 0 : s.map((l) => Math.max(0, Math.min(255, l)));
  }
}
function Ci([e, t, i]) {
  const n = (r) => {
    const o = r / 255;
    return o <= 0.03928 ? o / 12.92 : ((o + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * n(e) + 0.7152 * n(t) + 0.0722 * n(i);
}
const od = "#212121", sd = "#ffffff", ad = Ci([33, 33, 33]), ld = Ci([255, 255, 255]);
function cd(e) {
  if (typeof e != "string") return;
  const t = rd(e);
  if (!t) return;
  const i = Ci(t), n = (r) => (Math.max(i, r) + 0.05) / (Math.min(i, r) + 0.05);
  return n(ad) >= n(ld) ? od : sd;
}
const dd = /^[a-z0-9]+(?:-[a-z0-9]+)*:[a-z0-9]+(?:-[a-z0-9]+)*$/i;
function tt(e) {
  if (typeof e != "string") return;
  const t = e.trim();
  return dd.test(t) ? t : void 0;
}
function Ot(e) {
  if (typeof e != "string") return;
  const t = e.trim().replace(/[^a-zA-Z0-9_.-]/g, "");
  return t === "" ? void 0 : t;
}
const ri = [
  "living",
  "bedroom",
  "kitchen",
  "bath",
  "utility",
  "other"
], Mt = (e) => Object.assign(/* @__PURE__ */ Object.create(null), e), Ti = (e, t) => typeof t == "string" && Object.prototype.hasOwnProperty.call(e, t) ? e[t] : void 0, pn = Mt({
  body: { width: 2, opacity: 1, fillOpacity: 0.12 },
  line: { width: 2, opacity: 1, fillOpacity: 0 },
  thin: { width: 1.5, opacity: 1, fillOpacity: 0 },
  detail: { width: 1.5, opacity: 0.7, fillOpacity: 0 },
  hint: { width: 1, opacity: 0.6, fillOpacity: 0 },
  solid: { width: 0, opacity: 0.7, fillOpacity: 1 }
}), hd = [0, 0, 100, 100], ud = 64, Mr = 256, pd = 256, fd = 0.25, fn = 8, ae = (e) => typeof e == "number" && Number.isFinite(e) ? e : null, Oe = (e, t, i) => Math.min(i, Math.max(t, e));
function me(e, t) {
  if (!Array.isArray(e) || e.length !== t) return null;
  const i = [];
  for (const n of e) {
    const r = ae(n);
    if (r === null) return null;
    i.push(r);
  }
  return i;
}
function md(e) {
  if (!Array.isArray(e) || e.length < 2 || e.length > Mr) return null;
  const t = [];
  for (const i of e) {
    const n = me(i, 2);
    if (!n) return null;
    t.push([n[0], n[1]]);
  }
  return t;
}
const gd = Mt({ M: 2, L: 2, Q: 4, C: 6, Z: 0 });
function yd(e) {
  if (!Array.isArray(e) || !e.length || e.length > pd) return null;
  const t = [];
  for (const i of e) {
    if (!Array.isArray(i) || typeof i[0] != "string") return null;
    const n = i[0].toUpperCase(), r = Ti(gd, n);
    if (r === void 0) return null;
    const o = me(i.slice(1), r);
    if (!o) return null;
    t.push([n, ...o]);
  }
  return t[0]?.[0] !== "M" ? null : t;
}
function Te(e, t) {
  const i = Ti(pn, e.role) ? e.role : t, n = pn[i], r = ae(e.width), o = ae(e.opacity), s = ae(e.fillOpacity), l = Array.isArray(e.dash) ? e.dash.map(ae) : null, a = l && l.length && l.length <= 8 && l.every((c) => c !== null) ? l.map((c) => Oe(c, 0, 100)) : void 0;
  return {
    role: i,
    width: r === null ? n.width : i === "solid" ? Oe(r, 0, fn) : Oe(r, fd, fn),
    opacity: o === null ? n.opacity : Oe(o, 0, 1),
    fillOpacity: s === null ? n.fillOpacity : Oe(s, 0, 1),
    dash: a
  };
}
function mn(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return null;
  const t = e, i = t.space === "square" ? "square" : "box";
  if ("line" in t) {
    const n = me(t.line, 4);
    return n ? { kind: "line", a: [n[0], n[1]], b: [n[2], n[3]], space: i, style: Te(t, "line") } : null;
  }
  if ("rect" in t) {
    const n = me(t.rect, 4);
    return !n || n[2] < 0 || n[3] < 0 ? null : {
      kind: "rect",
      x: n[0],
      y: n[1],
      w: n[2],
      h: n[3],
      rx: Math.max(0, ae(t.rx) ?? 0),
      space: i,
      style: Te(t, "body")
    };
  }
  if ("circle" in t) {
    const n = me(t.circle, 3);
    return !n || n[2] < 0 ? null : { kind: "circle", cx: n[0], cy: n[1], r: n[2], space: i, style: Te(t, "line") };
  }
  if ("ellipse" in t) {
    const n = me(t.ellipse, 4);
    return !n || n[2] < 0 || n[3] < 0 ? null : {
      kind: "ellipse",
      cx: n[0],
      cy: n[1],
      rx: n[2],
      ry: n[3],
      space: i,
      style: Te(t, "line")
    };
  }
  if ("polygon" in t || "polyline" in t) {
    const n = "polygon" in t, r = md(n ? t.polygon : t.polyline);
    return r ? { kind: "poly", closed: n, pts: r, space: i, style: Te(t, n ? "body" : "line") } : null;
  }
  if ("path" in t) {
    const n = yd(t.path);
    return n ? { kind: "path", cmds: n, space: i, style: Te(t, "line") } : null;
  }
  return null;
}
function bd(e, t, i) {
  switch (e.kind) {
    case "line":
      return { ...e, a: [e.a[0] + t, e.a[1] + i], b: [e.b[0] + t, e.b[1] + i] };
    case "rect":
      return { ...e, x: e.x + t, y: e.y + i };
    case "circle":
      return { ...e, cx: e.cx + t, cy: e.cy + i };
    case "ellipse":
      return { ...e, cx: e.cx + t, cy: e.cy + i };
    case "poly":
      return { ...e, pts: e.pts.map(([n, r]) => [n + t, r + i]) };
    case "path":
      return {
        ...e,
        cmds: e.cmds.map((n) => {
          if (n[0] === "Z") return n;
          const r = n.slice(1).map((o, s) => o + (s % 2 === 0 ? t : i));
          return [n[0], ...r];
        })
      };
  }
}
function _d(e) {
  if (e && typeof e == "object" && "repeat" in e) {
    const i = e, n = ae(i.repeat), r = me(i.step, 2), o = mn(i.part);
    if (n === null || !r || !o) return [];
    const s = Oe(Math.round(n), 1, ud);
    return Array.from({ length: s }, (l, a) => bd(o, r[0] * a, r[1] * a));
  }
  const t = mn(e);
  return t ? [t] : [];
}
function Lt(e, t, i) {
  const n = (u) => (i?.push(u), null);
  if (!e || typeof e != "object" || Array.isArray(e))
    return n("A symbol has to be a JSON object.");
  const r = e, o = typeof r.id == "string" && r.id.trim() ? r.id.trim() : t, s = be(o);
  if (!s || s !== o)
    return n('`id` is missing, or uses characters a CSS class cannot: letters, digits, "-" and "_" only.');
  if (!Array.isArray(r.parts)) return n("`parts` has to be an array of shapes.");
  const l = [];
  for (const u of r.parts)
    for (const f of _d(u)) {
      if (l.length >= Mr) break;
      l.push(f);
    }
  if (!l.length)
    return n(
      "No drawable parts. Each one needs a known shape (line, rect, circle, ellipse, polygon, polyline, path) with the right number of finite numbers."
    );
  const a = r.size && typeof r.size == "object" ? r.size : {}, c = ae(a.w), h = ae(a.h), d = me(r.viewBox, 4);
  return {
    id: s,
    name: typeof r.name == "string" && r.name.trim() ? r.name.trim().slice(0, 60) : s,
    category: typeof r.category == "string" && ri.includes(r.category) ? r.category : "other",
    keywords: Array.isArray(r.keywords) ? r.keywords.filter((u) => typeof u == "string").slice(0, 12) : [],
    size: { w: c && c > 0 ? c : 60, h: h && h > 0 ? h : 60 },
    viewBox: d && d[2] > 0 && d[3] > 0 ? d : hd,
    footprint: r.footprint === "ellipse" ? "ellipse" : "rect",
    parts: l
  };
}
const vd = Lt({
  id: "unknown",
  name: "unknown",
  size: { w: 60, h: 60 },
  parts: [{ rect: [0, 0, 100, 100], rx: 6.666667 }]
}), de = (() => {
  const e = /* @__PURE__ */ Object.assign({ "../ef-furniture/airHandler.json": $s, "../ef-furniture/bathtub.json": Is, "../ef-furniture/bed.json": Rs, "../ef-furniture/chair.json": Ws, "../ef-furniture/cornerShowerCurved.json": Xs, "../ef-furniture/desk.json": ra, "../ef-furniture/dishwasher.json": ha, "../ef-furniture/dryer.json": ba, "../ef-furniture/fishTank.json": Sa, "../ef-furniture/fridge.json": Ma, "../ef-furniture/hotTub.json": za, "../ef-furniture/piano.json": qa, "../ef-furniture/plant.json": el, "../ef-furniture/quarterTub.json": al, "../ef-furniture/roundTable.json": ml, "../ef-furniture/rug.json": wl, "../ef-furniture/sectional.json": Tl, "../ef-furniture/sink.json": Nl, "../ef-furniture/sofa.json": Ul, "../ef-furniture/stairs.json": Zl, "../ef-furniture/stove.json": nc, "../ef-furniture/table.json": dc, "../ef-furniture/toilet.json": yc, "../ef-furniture/tv.json": kc, "../ef-furniture/vanity.json": Oc, "../ef-furniture/wardrobe.json": Dc, "../ef-furniture/washer.json": Kc, "../ef-furniture/waterHeater.json": Jc }), t = Mt({});
  for (const [i, n] of Object.entries(e)) {
    const r = Lt(n, i.split("/").pop()?.replace(/\.json$/, ""));
    r && (t[r.id] = r);
  }
  return t;
})();
function Pt(e, t) {
  return Ti(e, t);
}
let gn, yn = de;
function xd(e) {
  if (!e || typeof e != "object") return de;
  if (e === gn) return yn;
  const t = Mt({});
  Object.assign(t, de);
  for (const [i, n] of Object.entries(e)) {
    const r = Lt(n, i);
    r && (t[r.id] = r);
  }
  return gn = e, yn = t, t;
}
function wd(e) {
  const t = (i) => {
    const n = ri.indexOf(i);
    return n < 0 ? ri.length : n;
  };
  return Object.values(e).sort(
    (i, n) => t(i.category) - t(n.category) || i.name.localeCompare(n.name)
  );
}
function $d(e, t) {
  const i = t.trim().toLowerCase();
  return i ? e.id.toLowerCase().includes(i) || e.name.toLowerCase().includes(i) || e.category.includes(i) || e.keywords.some((n) => n.toLowerCase().includes(i)) : !0;
}
function kd(e, t = de) {
  return Pt(t, e)?.size ?? { w: 60, h: 60 };
}
function bn(e, t, i, n) {
  const [r, o, s, l] = e.viewBox, a = n === "square" ? Math.min(t, i) : t, c = n === "square" ? Math.min(t, i) : i, h = a / s, d = c / l;
  return {
    x: (u) => (u - r) * h - a / 2,
    y: (u) => (u - o) * d - c / 2,
    len: (u) => u * Math.min(h, d),
    sx: (u) => u * h,
    sy: (u) => u * d
  };
}
const D = (e) => Number.isFinite(e) ? e : 0;
function Sd(e, t) {
  const i = e.fillOpacity > 0 ? t : "none", n = e.role === "solid" ? "none" : t;
  return { fill: i, stroke: n, style: e };
}
function Ad(e, t, i) {
  const { fill: n, stroke: r, style: o } = Sd(e.style, i), s = o.opacity < 1 ? o.opacity : m, l = o.dash?.length ? o.dash.join(" ") : m, a = o.fillOpacity > 0 && o.fillOpacity < 1 ? o.fillOpacity : m, c = o.role === "solid" ? m : o.width;
  switch (e.kind) {
    case "line":
      return _`<line x1=${D(t.x(e.a[0]))} y1=${D(t.y(e.a[1]))}
                       x2=${D(t.x(e.b[0]))} y2=${D(t.y(e.b[1]))}
                       fill="none" stroke=${r} stroke-width=${c}
                       stroke-dasharray=${l} opacity=${s} />`;
    case "rect":
      return _`<rect x=${D(t.x(e.x))} y=${D(t.y(e.y))}
                       width=${D(t.sx(e.w))} height=${D(t.sy(e.h))}
                       rx=${e.rx > 0 ? D(t.len(e.rx)) : m}
                       fill=${n} fill-opacity=${a}
                       stroke=${r} stroke-width=${c}
                       stroke-dasharray=${l} opacity=${s} />`;
    case "circle":
      return _`<circle cx=${D(t.x(e.cx))} cy=${D(t.y(e.cy))} r=${D(t.len(e.r))}
                         fill=${n} fill-opacity=${a}
                         stroke=${r} stroke-width=${c} opacity=${s} />`;
    case "ellipse":
      return _`<ellipse cx=${D(t.x(e.cx))} cy=${D(t.y(e.cy))}
                          rx=${D(t.sx(e.rx))} ry=${D(t.sy(e.ry))}
                          fill=${n} fill-opacity=${a}
                          stroke=${r} stroke-width=${c} opacity=${s} />`;
    case "poly": {
      const h = e.pts.map(([d, u]) => `${D(t.x(d))},${D(t.y(u))}`).join(" ");
      return e.closed ? _`<polygon points=${h}
                       fill=${n} fill-opacity=${a}
                       stroke=${r} stroke-width=${c}
                       stroke-linejoin="round" opacity=${s} />` : _`<polyline points=${h} fill="none"
                        stroke=${r} stroke-width=${c}
                        stroke-linejoin="round" opacity=${s} />`;
    }
    case "path": {
      const h = e.cmds.map(
        (d) => d[0] === "Z" ? "Z" : `${d[0]} ${d.slice(1).map((u, f) => f % 2 === 0 ? D(t.x(u)) : D(t.y(u))).join(" ")}`
      ).join(" ");
      return _`<path d=${h}
                       fill=${n} fill-opacity=${a}
                       stroke=${r} stroke-width=${c}
                       stroke-linejoin="round" opacity=${s} />`;
    }
  }
}
function Ed(e, t, i, n) {
  const r = bn(e, t, i, "box"), o = bn(e, t, i, "square");
  return e.parts.map((s) => Ad(s, s.space === "square" ? o : r, n));
}
function _n(e) {
  return !!e?.haArea && (e.filterEntities ?? !0);
}
const Cd = 0.45, Td = 1, Lr = "scale", Pr = "dim", oi = 0.25, vn = 4, Id = 10, xn = 1, Od = 14, Md = 3, Ft = 140, Fr = "var(--fp-skin-glow, #ffd9a0)", wn = 0.18, si = 0.6, $n = 0.5, kn = 0.45, Ld = 0.5, Ii = 14, Le = 34, Sn = 34, mt = 16, Oi = 80, Mi = 0, Li = 360, Pd = "var(--fp-skin-furniture, #9e9e9e)", gt = 1e3, ai = 600, Pi = 20, An = 50;
function Fd(e, t) {
  return e ?? t;
}
function En(e, t) {
  return t <= 0 ? 100 : Math.round(e / t * 100);
}
function Kt(e, t) {
  return Math.max(1, Math.round(t * e / 100));
}
function Cn(e) {
  const t = e?.floors;
  return !t || typeof t != "object" ? [] : Object.values(t).filter((i) => !!i && typeof i.floor_id == "string" && typeof i.name == "string").sort((i, n) => (i.level ?? 0) - (n.level ?? 0) || i.name.localeCompare(n.name));
}
function Nd(e) {
  const t = e?.areas;
  return !t || typeof t != "object" ? [] : Object.values(t).filter((i) => !!i && typeof i.area_id == "string" && typeof i.name == "string").sort((i, n) => i.name.localeCompare(n.name));
}
function Rd(e, t) {
  if (!("name" in e)) return e;
  const i = (e.name ?? "").toString().trim(), n = Dd(t, i);
  return { ...e, name: n ? n.name : i || void 0, haArea: n?.area_id };
}
function Dd(e, t) {
  const i = (t ?? "").trim();
  if (!i) return;
  const n = e.find((l) => l.name === i);
  if (n) return n;
  const r = i.toLowerCase(), o = e.find((l) => l.name.toLowerCase() === r);
  if (o) return o;
  const s = r.replace(/\s+/g, " ");
  return e.find((l) => l.name.trim().toLowerCase().replace(/\s+/g, " ") === s);
}
function zd(e, t) {
  const i = e, n = i?.entities?.[t];
  return n ? n.area_id ? n.area_id : (n.device_id ? i?.devices?.[n.device_id] : void 0)?.area_id ?? void 0 : void 0;
}
function qt(e, t) {
  const n = e?.entities;
  return !n || typeof n != "object" ? [] : Object.keys(n).filter((r) => zd(e, r) === t);
}
function Hd(e) {
  return {
    type: e,
    width: gt,
    height: ai,
    grid: Pi,
    walls: [],
    openings: [],
    items: [],
    texts: [],
    furniture: [],
    trackers: [],
    areas: []
  };
}
function H(e) {
  return `${e}_${Math.random().toString(36).slice(2, 9)}`;
}
function li(e, t) {
  if (e === t) return !0;
  if (Array.isArray(e) || Array.isArray(t))
    return !Array.isArray(e) || !Array.isArray(t) || e.length !== t.length ? !1 : e.every((r, o) => li(r, t[o]));
  if (typeof e != "object" || typeof t != "object" || e === null || t === null) return !1;
  const i = e, n = t;
  for (const r of /* @__PURE__ */ new Set([...Object.keys(i), ...Object.keys(n)]))
    if (!li(i[r], n[r])) return !1;
  return !0;
}
function jd(e, t = []) {
  return {
    id: H("floor"),
    name: e,
    walls: t,
    openings: [],
    items: [],
    texts: [],
    furniture: [],
    trackers: [],
    areas: []
  };
}
function Bd(e) {
  return {
    ...e,
    walls: e.walls ?? [],
    openings: e.openings ?? [],
    items: e.items ?? [],
    texts: e.texts ?? [],
    furniture: e.furniture ?? [],
    trackers: e.trackers ?? [],
    areas: e.areas ?? []
  };
}
function Ud(e) {
  const t = /* @__PURE__ */ new Set();
  return e.map((i, n) => {
    let r = i.id || `floor_${n + 1}`;
    for (; t.has(r); ) r = `${r}_${n + 1}`;
    return t.add(r), r === i.id ? i : { ...i, id: r };
  });
}
function Wd(e, t, i) {
  const n = e.findIndex((l) => l.id === t), r = n + i;
  if (n < 0 || r < 0 || r >= e.length) return null;
  const o = [...e], [s] = o.splice(n, 1);
  return o.splice(r, 0, s), o;
}
function Nr(e) {
  return e.floors && e.floors.length ? Ud(e.floors.map(Bd)) : [
    {
      id: "floor_main",
      name: "Floor 1",
      walls: e.walls ?? [],
      openings: e.openings ?? [],
      items: e.items ?? [],
      texts: e.texts ?? [],
      furniture: e.furniture ?? [],
      trackers: e.trackers ?? [],
      areas: e.areas ?? []
    }
  ];
}
function Tn(e, t) {
  if (!t) return null;
  const i = e?.[t.entity]?.state;
  if (i == null || i === "unavailable" || i === "unknown") return !1;
  const n = i === "on" || i === "open" || i === "home" || i === "detected";
  return t.invert ? !n : n;
}
function In(e, t) {
  if (!e || t == null || !Number.isFinite(t)) return null;
  const i = e.max - e.min;
  if (i === 0) return null;
  const n = (t - e.min) / i, r = Math.max(0, Math.min(1, n));
  return e.invert ? 1 - r : r;
}
const Kd = /* @__PURE__ */ new Set(["light", "switch", "fan", "input_boolean"]);
function qd(e) {
  const t = e?.split(".")[0] ?? "";
  return Kd.has(t) ? { action: "toggle" } : { action: "more-info" };
}
const Fi = "default", Rr = 10, $t = [
  {
    id: Fi,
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
], Ni = "var(--fp-skin-bg, var(--card-background-color, #fff))", Dr = "var(--fp-skin-wall, var(--primary-text-color))", Gd = "var(--fp-skin-text, var(--primary-text-color))", se = "var(--fp-skin-accent, var(--primary-color, #03a9f4))";
function zr(e) {
  if (typeof e == "string")
    return $t.find((t) => t.id === e);
}
function Vd(e) {
  const t = zr(e);
  return t ? Object.entries(t.vars).map(([i, n]) => `${i}:${n};`).join("") : "";
}
$r(
  $t.filter((e) => e.id !== Fi).map(
    (e) => `:host([data-skin="${e.id}"]){` + Object.entries(e.vars).map(([t, i]) => `${t}:${i};`).join("") + "}"
  ).join(`
`)
);
const Yd = ct`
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
`, Zd = 0.75, Hr = 8, Xd = 400;
function Gt(e, t) {
  return typeof e == "number" && Number.isFinite(e) && e > 0 ? e : t;
}
function Qd(e) {
  let t = 0;
  for (let i = 0, n = e.length - 1; i < e.length; n = i++)
    t += e[n].x * e[i].y - e[i].x * e[n].y;
  return t / 2;
}
function Jd(e, t, i, n) {
  const r = n.x - i.x, o = n.y - i.y, s = r * r + o * o;
  if (s === 0) return Math.hypot(e - i.x, t - i.y);
  let l = ((e - i.x) * r + (t - i.y) * o) / s;
  return l = Math.max(0, Math.min(1, l)), Math.hypot(e - (i.x + l * r), t - (i.y + l * o));
}
function eh(e, t) {
  const i = [];
  for (let n = 0; n < e.length; n++) {
    const r = e[n], o = r.b.x - r.a.x, s = r.b.y - r.a.y, l = Math.hypot(o, s);
    if (l <= t) continue;
    const a = [0, 1], c = t / l;
    for (let h = 0; h < e.length; h++) {
      if (h === n) continue;
      const d = e[h], u = d.b.x - d.a.x, f = d.b.y - d.a.y, g = o * f - s * u;
      if (Math.abs(g) > 1e-9) {
        const v = ((d.a.x - r.a.x) * f - (d.a.y - r.a.y) * u) / g, y = ((d.a.x - r.a.x) * s - (d.a.y - r.a.y) * o) / g, k = t / Math.max(Math.hypot(u, f), 1e-9);
        v > c && v < 1 - c && y >= -k && y <= 1 + k && a.push(v);
        continue;
      }
      for (const v of [d.a, d.b]) {
        const y = ((v.x - r.a.x) * o + (v.y - r.a.y) * s) / (l * l);
        if (y <= c || y >= 1 - c) continue;
        const k = r.a.x + y * o, M = r.a.y + y * s;
        Math.hypot(v.x - k, v.y - M) <= t && a.push(y);
      }
    }
    a.sort((h, d) => h - d);
    for (let h = 1; h < a.length; h++) {
      const d = a[h - 1], u = a[h];
      u - d <= c || i.push({
        a: { x: r.a.x + d * o, y: r.a.y + d * s },
        b: { x: r.a.x + u * o, y: r.a.y + u * s }
      });
    }
  }
  return i;
}
function th(e, t) {
  const i = [], n = /* @__PURE__ */ new Map(), r = (c) => Math.floor(c / t), o = (c) => {
    const h = r(c.x), d = r(c.y);
    for (let v = -1; v <= 1; v++)
      for (let y = -1; y <= 1; y++)
        for (const k of n.get(`${h + v}:${d + y}`) ?? [])
          if (Math.hypot(i[k].x - c.x, i[k].y - c.y) <= t) return k;
    const u = i.push({ x: c.x, y: c.y }) - 1, f = `${h}:${d}`, g = n.get(f);
    return g ? g.push(u) : n.set(f, [u]), u;
  }, s = /* @__PURE__ */ new Map(), l = (c) => {
    let h = s.get(c);
    return h || s.set(c, h = /* @__PURE__ */ new Set()), h;
  };
  for (const c of e) {
    const h = o(c.a), d = o(c.b);
    h !== d && (l(h).add(d), l(d).add(h));
  }
  const a = i.map(
    (c, h) => [...s.get(h) ?? []].sort(
      (d, u) => Math.atan2(i[d].y - c.y, i[d].x - c.x) - Math.atan2(i[u].y - c.y, i[u].x - c.x)
    )
  );
  return { points: i, neighbors: a };
}
function ih(e, t) {
  const { points: i, neighbors: n } = th(e, t), r = /* @__PURE__ */ new Set(), o = [];
  for (let s = 0; s < i.length; s++)
    for (const l of n[s]) {
      if (r.has(`${s}>${l}`)) continue;
      const a = [];
      let c = s, h = l, d = !1;
      for (let u = 0; u <= i.length * i.length + 4; u++) {
        r.add(`${c}>${h}`), a.push(c);
        const f = n[h], g = f.indexOf(c), v = f[(g - 1 + f.length) % f.length];
        if (c = h, h = v, c === s && h === l) {
          d = !0;
          break;
        }
      }
      d && a.length >= 3 && o.push(a.map((u) => ({ x: i[u].x, y: i[u].y })));
    }
  return o;
}
function nh(e, t, i) {
  for (let n = 0, r = e.length - 1; n < e.length; r = n++)
    for (const o of t)
      if (Jd(o.x, o.y, e[r], e[n]) <= i) return !0;
  return !1;
}
function rh(e, t, i = {}) {
  const n = Gt(i.weldEps, Zd), r = Gt(i.openingEps, Hr), o = Gt(i.minArea, Xd);
  if (e.length < 3) return [];
  const s = eh(
    e.map((a) => ({ a: { x: a.x1, y: a.y1 }, b: { x: a.x2, y: a.y2 } })),
    n
  );
  return ih(s, n).map((a) => ({ ring: a, area: Qd(a) })).filter((a) => a.area >= o && !nh(a.ring, t, r)).sort((a, c) => c.area - a.area).map((a) => a.ring);
}
const On = /* @__PURE__ */ new WeakMap();
function oh(e, t) {
  const i = On.get(e);
  if (i && i.openings === t) return i.out;
  const n = rh(e, t);
  return On.set(e, { openings: t, out: n }), n;
}
const te = 8, jr = 0.05, it = "—";
function Ri(e, t) {
  if (!t || !e) return it;
  const i = e.states[t];
  return i ? e.formatEntityState(i) : it;
}
function sh(e, t, i) {
  if (e.formatEntityState !== t.formatEntityState || e.formatEntityAttributeValue !== t.formatEntityAttributeValue) return !0;
  for (const n of i)
    if (e.states[n] !== t.states[n]) return !0;
  return !1;
}
function Je(e) {
  const t = /* @__PURE__ */ new Set();
  (e.sunDimming || e.sunlight && !Au(e)) && t.add("sun.sun");
  for (const i of Nr(e)) {
    for (const n of i.openings) {
      n.entity && t.add(n.entity), n.shutterEntity && t.add(n.shutterEntity), n.secondaryEntity && t.add(n.secondaryEntity);
      for (const r of n.extraEntities ?? []) r && t.add(r);
      n.shutterSecondaryEntity && t.add(n.shutterSecondaryEntity);
    }
    for (const n of i.items) {
      n.entity && t.add(n.entity), n.hideEntity && t.add(n.hideEntity), n.hideStateEntity && t.add(n.hideStateEntity), n.hideBadgeEntity && t.add(n.hideBadgeEntity);
      for (const r of ke(n)) r.entity && t.add(r.entity);
    }
    for (const n of i.texts)
      n.entity && t.add(n.entity);
    for (const n of i.furniture)
      n.entity && t.add(n.entity);
    for (const n of i.areas)
      n.entity && t.add(n.entity);
    for (const n of i.trackers)
      for (const r of [n.xSensor, n.ySensor])
        r?.entity && t.add(r.entity), r?.presence?.entity && t.add(r.presence.entity);
  }
  return t;
}
function Di(e, t, i) {
  if (!t || !e) return it;
  const n = e.states[t];
  if (!n) return it;
  const r = e.formatEntityAttributeValue;
  if (typeof r == "function") return r(n, i);
  const o = n.attributes?.[i];
  return o == null || o === "" ? it : String(o);
}
function ah(e, t, i) {
  const n = i.entity || (i.attribute ? t.entity : void 0);
  return n ? i.attribute ? Di(e, n, i.attribute) : Ri(e, n) : "";
}
function ke(e) {
  return [...e.secondaryEntity || e.secondaryAttribute ? [{ entity: e.secondaryEntity, attribute: e.secondaryAttribute }] : [], ...e.readings ?? []];
}
function lh(e, t) {
  return t.attribute ? Di(e, t.entity, t.attribute) : Ri(e, t.entity);
}
function Br(e, t) {
  if (!t.entity) return t.text ?? "";
  const i = t.attribute ? Di(e, t.entity, t.attribute) : Ri(e, t.entity);
  return t.text ? `${t.text} ${i}` : i;
}
function ch(e, t) {
  return Ur(e, t)?.color;
}
function Ur(e, t) {
  if (!e?.length) return;
  const i = typeof t == "number" ? t : Number(t), n = typeof t != "boolean" && t !== "" && t != null && Number.isFinite(i), r = t == null ? "" : String(t).trim().toLowerCase();
  let o, s, l;
  for (const a of e)
    !a || typeof a != "object" || typeof a.color != "string" || (typeof a.state == "string" && a.state !== "" ? o === void 0 && r !== "" && a.state.trim().toLowerCase() === r && (o = a) : typeof a.above == "number" ? n && i > a.above && (!s || a.above > (s.above ?? -1 / 0)) && (s = a) : l === void 0 && (l = a));
  return o ?? s ?? l;
}
function dh(e, t) {
  if (!t || t.state !== "on") return;
  const i = t.attributes ?? {}, n = i.brightness, r = typeof n == "number" && Number.isFinite(n) ? Math.max(0, Math.min(255, n)) : void 0, o = r === void 0 ? si : wn + (si - wn) * (r / 255), s = z(e.glowRadius, Ft) * (r === void 0 ? 1 : $n + (1 - $n) * (r / 255)), l = i.rgb_color;
  if (Array.isArray(l) && l.length >= 3) {
    const [a, c, h] = l;
    if ([a, c, h].every((d) => typeof d == "number" && Number.isFinite(d))) {
      const d = (f) => Math.max(0, Math.min(255, Math.round(f))), u = Q(`rgb(${d(a)}, ${d(c)}, ${d(h)})`);
      if (u) return { color: u, opacity: o, radius: s };
    }
  }
  return { color: ce(e.glowColor, Fr), opacity: o, radius: s };
}
function hh(e) {
  if (!e || e.state !== "on") return;
  const t = e.attributes ?? {}, i = t.rgb_color;
  if (!Array.isArray(i) || i.length < 3) return;
  const [n, r, o] = i;
  if (![n, r, o].every((h) => typeof h == "number" && Number.isFinite(h))) return;
  const s = t.brightness, l = typeof s == "number" && Number.isFinite(s) ? Math.max(0, Math.min(255, s)) : void 0, a = l === void 0 ? 1 : kn + (1 - kn) * (l / 255), c = (h) => Math.max(0, Math.min(255, Math.round(h * a)));
  return Q(`rgb(${c(n)}, ${c(r)}, ${c(o)})`);
}
function uh(e, t) {
  return t ? dh(e, t) : {
    color: ce(e.glowColor, Fr),
    opacity: si,
    radius: z(e.glowRadius, Ft)
  };
}
function Wr(e, t, i) {
  const n = i.x2 - i.x1, r = i.y2 - i.y1, o = n * n + r * r, s = o === 0 ? 0 : Math.max(0, Math.min(1, ((e - i.x1) * n + (t - i.y1) * r) / o)), l = i.x1 + s * n, a = i.y1 + s * r;
  return Math.hypot(e - l, t - a);
}
function ph(e, t, i, n, r) {
  const o = r.x2 - r.x1, s = r.y2 - r.y1, l = i * s - n * o;
  if (Math.abs(l) < 1e-12) return;
  const a = r.x1 - e, c = r.y1 - t, h = (a * s - c * o) / l, d = (a * n - c * i) / l;
  if (!(h <= 1e-9 || d < 0 || d > 1))
    return h;
}
function fh(e, t, i, n, r) {
  const o = e.x2 - e.x1, s = e.y2 - e.y1, l = [-o, o, -s, s], a = [e.x1 - t, n - e.x1, e.y1 - i, r - e.y1];
  let c = 0, h = 1;
  for (let d = 0; d < 4; d++) {
    if (l[d] === 0) {
      if (a[d] < 0) return;
      continue;
    }
    const u = a[d] / l[d];
    if (l[d] < 0) {
      if (u > h) return;
      u > c && (c = u);
    } else {
      if (u < c) return;
      u < h && (h = u);
    }
  }
  return {
    ...e,
    x1: e.x1 + c * o,
    y1: e.y1 + c * s,
    x2: e.x1 + h * o,
    y2: e.y1 + h * s
  };
}
function mh(e, t, i, n) {
  if (j(e) === "fixed") return 0;
  const r = Math.max(0, Math.min(1, t)), o = Math.max(0, Math.min(1, i ?? t));
  if (j(e) === "swing") {
    const s = ye(e);
    if (s > 2) {
      let l = r + o;
      for (let a = 2; a < s; a++) l += Math.max(0, Math.min(1, n?.[a - 2] ?? t));
      return l / s;
    }
    return s === 2 ? (r + o) / 2 : r * zi(e);
  }
  if (j(e) === "awning") return r;
  switch (Nt(e)) {
    case "biparting":
      return (r + o) / 2;
    case "biparting-bypass":
    case "converging":
      return (r + o) / 4;
    default:
      return r;
  }
}
function gh(e, t, i, n, r) {
  return n !== void 0 && n <= 0 ? [0, 0] : so(e) && j(e) !== "roll" ? [0, 1] : yh(e, t, i, r);
}
function yh(e, t, i, n) {
  const r = mh(e, t, i, n), o = [(1 - r) / 2, (1 + r) / 2];
  if (zi(e) < 1) {
    const c = [0, r];
    return e.flipH ? [1 - c[1], 1 - c[0]] : c;
  }
  if (j(e) !== "swing" || ye(e) !== 2) return o;
  const s = Math.max(0, Math.min(1, t)), l = Math.max(0, Math.min(1, i ?? t)), a = [0.5 - s / 2, 0.5 + l / 2];
  return e.flipH ? [1 - a[1], 1 - a[0]] : a;
}
function bh(e, t, i) {
  const n = [];
  for (const o of t) {
    const s = i(o), l = (c) => Math.max(0, Math.min(1, c)), a = typeof s == "number" ? [(1 - l(s)) / 2, (1 + l(s)) / 2] : [l(Math.min(s[0], s[1])), l(Math.max(s[0], s[1]))];
    a[1] > a[0] && n.push({ o, span: a });
  }
  if (!n.length) return e;
  const r = [];
  for (const o of e) {
    const s = o.x2 - o.x1, l = o.y2 - o.y1, a = s * s + l * l;
    if (a === 0) {
      r.push(o);
      continue;
    }
    const c = Math.sqrt(a), h = [];
    for (const { o: y, span: k } of n) {
      if (Wr(y.x, y.y, o) > Hr) continue;
      const M = ((y.x - o.x1) * s + (y.y - o.y1) * l) / a, x = Math.cos(y.angle * Math.PI / 180) * s + Math.sin(y.angle * Math.PI / 180) * l >= 0 ? 1 : -1, C = (ee) => x * (ee - 0.5) * y.length / c, S = M + C(k[0]), N = M + C(k[1]), L = Math.max(0, Math.min(S, N)), Y = Math.min(1, Math.max(S, N));
      Y > L && h.push([L, Y]);
    }
    if (!h.length) {
      r.push(o);
      continue;
    }
    h.sort((y, k) => y[0] - k[0]);
    const d = [h[0]];
    for (const y of h.slice(1)) {
      const k = d[d.length - 1];
      y[0] <= k[1] ? k[1] = Math.max(k[1], y[1]) : d.push(y);
    }
    const u = (y) => ({ x: o.x1 + s * y, y: o.y1 + l * y });
    let f = 0, g = 0;
    const v = (y, k) => {
      if ((k - y) * c < te / 2) return;
      const M = u(y), x = u(k);
      r.push({ id: `${o.id}#${g++}`, x1: M.x, y1: M.y, x2: x.x, y2: x.y });
    };
    for (const [y, k] of d)
      v(f, y), f = k;
    v(f, 1);
  }
  return r;
}
function _h(e, t, i, n) {
  const r = n.filter((d) => {
    const u = Wr(e, t, d);
    return u < i && u > te;
  });
  if (!r.length) return;
  const o = i * 1.01, s = [
    { id: "b1", x1: e - o, y1: t - o, x2: e + o, y2: t - o },
    { id: "b2", x1: e + o, y1: t - o, x2: e + o, y2: t + o },
    { id: "b3", x1: e + o, y1: t + o, x2: e - o, y2: t + o },
    { id: "b4", x1: e - o, y1: t + o, x2: e - o, y2: t - o }
  ], l = r.map((d) => fh(d, e - o, t - o, e + o, t + o)).filter((d) => d !== void 0);
  if (!l.length) return;
  const a = [...l, ...s], c = [];
  for (const d of a)
    for (const [u, f] of [
      [d.x1, d.y1],
      [d.x2, d.y2]
    ]) {
      const g = Math.atan2(f - t, u - e);
      for (const v of [g - 1e-4, g, g + 1e-4]) {
        const y = Math.cos(v), k = Math.sin(v);
        let M = 1 / 0;
        for (const x of a) {
          const C = ph(e, t, y, k, x);
          C !== void 0 && C < M && (M = C);
        }
        M < 1 / 0 && c.push({ x: e + y * M, y: t + k * M, a: v });
      }
    }
  c.sort((d, u) => d.a - u.a);
  const h = (d) => Math.round(d * 100) / 100;
  return c.map(({ x: d, y: u }) => ({ x: h(d), y: h(u) }));
}
function vh(e, t, i, n) {
  const r = t.radius, o = n?.length ? _h(e.x, e.y, r, n) : void 0, s = `${i}-clip`;
  return _`
    ${o ? _`<clipPath id=${s}>
                <polygon points=${o.map((l) => `${l.x},${l.y}`).join(" ")} />
              </clipPath>` : m}
    <radialGradient id=${i} gradientUnits="userSpaceOnUse"
                    cx=${e.x} cy=${e.y} r=${r}>
      <stop offset="0" stop-color=${t.color} stop-opacity=${t.opacity} />
      <stop offset="1" stop-color=${t.color} stop-opacity="0" />
    </radialGradient>
    <circle class="fp-glow" cx=${e.x} cy=${e.y} r=${r}
            fill=${`url(#${i})`}
            clip-path=${o ? `url(#${s})` : m} />`;
}
function xh(e, t, i, n, r = de) {
  const o = te;
  return _`
    <defs>
      <mask id=${n} maskUnits="userSpaceOnUse"
            x=${-o} y=${-o} width=${t + o * 2} height=${i + o * 2}>
        <rect x=${-o} y=${-o} width=${t + o * 2} height=${i + o * 2}
              fill="white" />
        ${e.map((s) => {
    const l = s.angle ? `rotate(${s.angle} ${s.x} ${s.y})` : void 0, a = Pt(r, s.type)?.footprint === "ellipse", c = 1 - Ld;
    return a ? _`<ellipse cx=${s.x} cy=${s.y} rx=${s.w / 2} ry=${s.h / 2}
                           fill="#000" fill-opacity=${c} transform=${l ?? m} />` : _`<rect x=${s.x - s.w / 2} y=${s.y - s.h / 2} width=${s.w} height=${s.h}
                        fill="#000" fill-opacity=${c} transform=${l ?? m} />`;
  })}
      </mask>
    </defs>`;
}
function wh(e, t, i) {
  return e.enableHideByEntity ? (e.hideEntity || e.entity, qr(
    t,
    e.hideMode,
    e.hideState,
    e.hideOperator,
    e.hideThreshold,
    e.hideInvert
  )) : e.hideWhenInactive ? e.entity ? !dt(e.entity, t) : !0 : !1;
}
const Kr = 12;
function $h(e, t) {
  const i = [];
  if (t.showName) {
    const r = t.entity ? e?.states[t.entity]?.attributes?.friendly_name : void 0, o = t.name || r || t.entity;
    o && i.push(o);
  }
  let n = !1;
  if (t.enableHideStateByEntity && e) {
    const r = t.hideStateEntity || t.entity;
    let o;
    r && e.states[r] && (o = t.hideStateAttribute && e.states[r].attributes ? e.states[r].attributes[t.hideStateAttribute] : e.states[r].state), n = qr(
      o,
      t.hideStateMode,
      t.hideStateMatch,
      t.hideStateOperator,
      t.hideStateThreshold,
      t.hideStateInvert
    );
  }
  if (t.entity && (t.showState ?? t.kind === "sensor") && !n && i.push(lh(e, t)), !n)
    for (const r of ke(t)) {
      if (r.showState === !1) continue;
      const o = ah(e, t, r);
      o && i.push(o);
    }
  return i.join(" · ");
}
const Mn = /* @__PURE__ */ new Set(["unavailable", "unknown"]);
function qr(e, t = "state", i, n = "==", r, o = !1) {
  if (e == null || e === "") return !1;
  let s = !1;
  if (t === "threshold") {
    if (r == null) return !1;
    const l = Number(e);
    if (!Number.isFinite(l)) return !1;
    switch (n) {
      case "<":
        s = l < r;
        break;
      case "<=":
        s = l <= r;
        break;
      case "==":
        s = l === r;
        break;
      case "!=":
        s = l !== r;
        break;
      case ">=":
        s = l >= r;
        break;
      case ">":
        s = l > r;
        break;
      default:
        return !1;
    }
  } else {
    if (i == null || String(i).trim() === "") return !1;
    const l = String(e).trim().toLowerCase(), a = String(i).trim().toLowerCase();
    if (Mn.has(l) && !Mn.has(a))
      return !1;
    s = n === "!=" ? l !== a : l === a;
  }
  return o ? !s : s;
}
function kh(e) {
  return e.showName || (e.showState ?? e.kind === "sensor") ? !0 : ke(e).some((t) => t.showState !== !1 && (t.entity || t.attribute));
}
function Gr(e) {
  const t = e.labelPosition;
  return t === "left" || t === "right" ? t : "below";
}
function Sh(e, t) {
  const i = $h(e, t);
  return i ? { text: i, live: !0 } : { text: t.name || t.entity || t.kind, live: !1 };
}
function Ah(e) {
  return Math.min(40, Math.max(8, z(e, Kr)));
}
function Eh(e, t) {
  if (!e.disableLabelColor) return t;
  if (e.useCustomLabelColor)
    return Q(e.labelCustomColor) ?? void 0;
}
function Ch(e) {
  return Math.min(Rr, Math.max(2, z(e, te)));
}
function Th(e) {
  return e === void 0 ? "" : `stroke-width:${Ch(e)};`;
}
function Vr(e) {
  return e === "plan" ? "plan" : "fixed";
}
function X(e, t) {
  return t === "plan" ? `calc(${e} * var(--fp-u, 1px))` : `${e}px`;
}
function Ln(e) {
  switch (e) {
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
const Ih = {
  media_player: { on: "mdi:television-play", off: "mdi:television-off" },
  fan: { on: "mdi:fan", off: "mdi:fan-off" },
  lock: { on: "mdi:lock-open-variant", off: "mdi:lock" },
  camera: { on: "mdi:cctv", off: "mdi:cctv-off" },
  humidifier: { on: "mdi:air-humidifier", off: "mdi:air-humidifier-off" },
  vacuum: { on: "mdi:robot-vacuum", off: "mdi:robot-vacuum-variant" }
}, Oh = {
  paused: "mdi:television-pause",
  idle: "mdi:television"
}, Mh = {
  off: "mdi:power",
  heat: "mdi:fire",
  cool: "mdi:snowflake",
  heat_cool: "mdi:sun-snowflake-variant",
  auto: "mdi:thermostat-auto",
  dry: "mdi:water-percent",
  fan_only: "mdi:fan"
}, Lh = {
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
}, Ph = {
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
}, Fh = {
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
}, Nh = {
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
function Rh(e) {
  return e === "on" || e === "open" || e === "home" || e === "playing";
}
const Dh = {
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
function dt(e, t) {
  if (!t || t === "unavailable" || t === "unknown") return !1;
  const i = e?.split(".")[0] ?? "", n = Dh[i];
  return n ? n.has(t) : Rh(t);
}
const zh = {
  fan: "spin",
  media_player: "pulse",
  vacuum: "pulse"
};
function Yr(e) {
  return zh[e?.split(".")[0] ?? ""];
}
const Hh = /* @__PURE__ */ new Set(["idle", "off"]);
function jh(e) {
  const t = e?.hvac_action;
  return typeof t != "string" ? !0 : !Hh.has(t);
}
function Bh(e, t, i) {
  const n = e.iconAnimation ?? "auto";
  if (n !== "none" && dt(e.entity, t)) {
    if (e.entity?.split(".")[0] === "climate") {
      if (!jh(i)) return;
      if (t === "fan_only") return "spin";
    }
    return n === "spin" || n === "pulse" ? n : Yr(e.entity);
  }
}
const Uh = /* @__PURE__ */ new Set(["motion", "occupancy", "presence", "vibration"]);
function Zr(e, t) {
  const i = e?.split(".")[0];
  return i === "device_tracker" || i === "person" ? !0 : i === "binary_sensor" && !!t && Uh.has(t);
}
function Xr(e, t, i, n) {
  const r = e.split(".")[0];
  if (r === "climate")
    return Mh[n ?? ""] ?? (i ? "mdi:thermostat" : "mdi:power");
  if (r === "weather") return Lh[n ?? ""] ?? "mdi:weather-cloudy";
  if (r === "media_player" && n) {
    const s = Oh[n];
    if (s) return s;
  }
  const o = Ih[r];
  if (o) return i ? o.on : o.off;
  if (t) {
    if (r === "binary_sensor") {
      const s = Ph[t];
      return s ? i ? s.on : s.off : void 0;
    }
    if (r === "sensor") return Fh[t];
    if (r === "cover") {
      const s = Nh[t];
      return s ? i ? s.on : s.off : void 0;
    }
  }
}
function Qr(e, t) {
  if (t)
    return e.attribute ? t.attributes?.[e.attribute] : t.state;
}
function ci(e, t, i) {
  const n = tt(Ur(e.stateColor, Qr(e, t))?.icon);
  if (n) return n;
  const r = tt(e.icon);
  if (r) return r;
  if (!e.entity) return Ln(e.kind);
  if (i) return i;
  const o = t?.attributes?.icon;
  return o || (Xr(
    e.entity,
    t?.attributes?.device_class,
    dt(e.entity, t?.state),
    t?.state
  ) ?? Ln(e.kind));
}
function Wh(e) {
  const t = Math.round(e);
  let i = Math.round(t * 0.62);
  return i % 2 !== t % 2 && (i += 1), Math.max(2, i);
}
function di(e) {
  return e.badgeContent === "icon" || e.badgeContent === "value" || e.badgeContent === "none" ? e.badgeContent : e.showIcon === !1 ? "none" : "icon";
}
function Kh(e) {
  const t = e.pressEffect;
  return t === "scale" || t === "ripple" || t === "flash" || t === "none" ? t : Lr;
}
function qh(e) {
  const t = e.offlineStyle;
  return t === "dim" || t === "strike" || t === "none" ? t : Pr;
}
function Gh(e, t) {
  return e.entity ? t === void 0 || We(t) : !1;
}
const Vh = {
  climate: { attribute: "current_temperature", unit: "°" },
  water_heater: { attribute: "current_temperature", unit: "°" },
  humidifier: { attribute: "current_humidity", unit: "%" }
};
function Ye(e) {
  if (e == null || typeof e == "boolean" || typeof e == "string" && e.trim() === "") return;
  const t = typeof e == "number" ? e : Number(e);
  return Number.isFinite(t) ? t : void 0;
}
function Yh(e) {
  if (typeof e != "string") return "";
  const t = e.trim();
  return t === "°C" || t === "°F" || t === "K" ? "°" : t === "ppm" || t === "ppb" ? "" : t.length <= 3 ? t : "";
}
function yt(e) {
  return Math.abs(e) < 10 && !Number.isInteger(e) ? e.toFixed(1) : String(Math.round(e));
}
function Zh(e, t) {
  return t === "W" && Math.abs(e) >= 1e3 ? { n: e / 1e3, unit: "kW" } : { n: e, unit: t };
}
function Pn(e, t) {
  const i = Zh(e, Yh(t));
  return yt(i.n) + i.unit;
}
function Xh(e, t) {
  return eo(e, t)?.text;
}
function Jr(e) {
  return e === "primary" ? "primary" : e === "secondary" ? 0 : typeof e == "number" && Number.isInteger(e) && e >= 0 ? e : void 0;
}
function eo(e, t) {
  if (!e || !t.entity) return;
  const i = ke(t), n = () => {
    const l = e.states[t.entity], a = l?.attributes, c = Vh[t.entity.split(".")[0]];
    if (t.attribute) {
      const d = Ye(a?.[t.attribute]);
      if (d !== void 0)
        return yt(d) + (t.attribute === c?.attribute ? c.unit : "");
    }
    if (c) {
      const d = Ye(a?.[c.attribute]);
      if (d !== void 0) return yt(d) + c.unit;
    }
    const h = Ye(l?.state);
    return h === void 0 ? void 0 : Pn(h, a?.unit_of_measurement);
  }, r = (l) => {
    const a = i[l];
    if (!a) return;
    const c = a.entity || (a.attribute ? t.entity : void 0);
    if (!c) return;
    const h = e.states[c], d = h?.attributes;
    if (a.attribute) {
      const f = Ye(d?.[a.attribute]);
      return f === void 0 ? void 0 : yt(f);
    }
    const u = Ye(h?.state);
    return u === void 0 ? void 0 : Pn(u, d?.unit_of_measurement);
  }, o = Jr(t.badgeEntity);
  if (o === "primary") {
    const l = n();
    return l === void 0 ? void 0 : { text: l, source: "primary" };
  }
  if (typeof o == "number") {
    const l = r(o);
    return l === void 0 ? void 0 : { text: l, source: o };
  }
  const s = n();
  if (s !== void 0) return { text: s, source: "primary" };
  for (let l = 0; l < i.length; l++) {
    const a = r(l);
    if (a !== void 0) return { text: a, source: l };
  }
}
const Qh = { ".": 0.28, "-": 0.38, "°": 0.45, "%": 1, k: 0.58 }, Jh = 0.7, eu = 0.85;
function Fn(e) {
  let t = 0;
  for (const i of e)
    t += Qh[i] ?? (i >= "0" && i <= "9" ? Jh : eu);
  return t;
}
function tu(e, t) {
  const i = Math.round(z(e, Le)), n = Math.max(0, i - 6), r = Fn(t) > 0 ? n / Fn(t) : i;
  let o = Math.round(Math.min(i * 0.46, r));
  return o % 2 !== i % 2 && (o -= 1), Math.max(6, o);
}
function Nn(e) {
  const t = e.split(".")[0];
  switch (t) {
    case "light":
    case "switch":
    case "sensor":
    case "binary_sensor":
    case "climate":
    case "cover":
    case "media_player":
    case "fan":
    case "camera":
    case "lock":
    case "humidifier":
    case "vacuum":
      return t;
    default:
      return "generic";
  }
}
function j(e) {
  return e.motion ?? "swing";
}
function zi(e) {
  if (j(e) !== "swing" || nt(e) !== "single") return 1;
  const t = e.sashSpan;
  return typeof t != "number" || !Number.isFinite(t) ? 1 : Math.max(jr, Math.min(1, t));
}
function Hi(e) {
  const t = e.type === "door" && j(e) === "swing";
  return e.invert ? !t : t;
}
function iu(e) {
  return { sx: e.flipH ? -1 : 1, sy: e.flipV ? -1 : 1 };
}
function Nt(e) {
  return j(e) === "slide" ? e.sliderStyle ?? "single" : "single";
}
function to(e) {
  return e === "biparting" || e === "biparting-bypass" || e === "converging";
}
function hi(e) {
  return j(e) === "swing" ? ye(e) >= 2 : to(Nt(e));
}
function ye(e) {
  if (j(e) !== "swing") return 1;
  switch (nt(e)) {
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
function nu(e) {
  return { ...e, entity: e.secondaryEntity };
}
function ui(e) {
  return e === "window" ? "double" : "single";
}
function nt(e) {
  return j(e) === "swing" ? e.sash ?? ui(e.type) : ui(e.type);
}
function bt(e) {
  return e.shutterStyle === "roll" || e.shutterStyle === "swing" ? e.shutterStyle : e.shutterEntity?.split(".")[0] === "binary_sensor" ? "swing" : "roll";
}
function pi(e, t = !1) {
  if (!e || We(e.state)) return 0;
  const i = e.attributes?.current_position;
  if (typeof i == "number" && Number.isFinite(i)) {
    const r = Math.max(0, Math.min(1, i / 100));
    return t ? 1 - r : r;
  }
  const n = e.state === "open" || e.state === "opening" || e.state === "closing" || e.state === "on";
  return (t ? !n : n) ? 1 : 0;
}
function ru(e, t = !1) {
  return !e || We(e.state) ? !1 : pi(e, t) > 0 || e.state === "opening" || e.state === "closing";
}
const ou = /* @__PURE__ */ new Set(["window", "blind", "shade", "shutter", "curtain", "awning"]), su = /* @__PURE__ */ new Set(["blind", "shade", "curtain"]), au = /* @__PURE__ */ new Set(["garage", "garage_door", "shutter"]);
function lu(e) {
  const t = e ?? "";
  return {
    type: ou.has(t) ? "window" : "door",
    motion: au.has(t) ? "roll" : su.has(t) ? "slide" : void 0
  };
}
const cu = 3;
function du(e, t) {
  return e.split(".")[0] === "cover" && t & cu ? "cover-toggle" : "more-info";
}
function hu(e, t, i) {
  const n = e.entity || void 0, r = e.shutterEntity || void 0, o = !!(n && r && e.tapTarget === "shutter"), s = o ? r : n ?? r, l = t === "tap" ? e.tap_action : t === "hold" ? e.hold_action : e.double_tap_action;
  return l ? { entity: l.entity ?? s, config: l } : s ? {
    entity: s,
    config: {
      action: (
        // Pointing the tap at the shutter opens its dialog; it does not
        // drive the motor. Choosing *which* entity answers is not the same
        // as choosing to move hardware on a tap, and that second decision
        // stays where it is explicit — `tap_action: toggle` (issue #47).
        !o && du(s, i(s)) === "cover-toggle" ? "toggle" : "more-info"
      )
    }
  } : void 0;
}
function We(e) {
  return e === "unavailable" || e === "unknown";
}
function uu(e, t) {
  if (!e.entity || t === void 0) return Hi(e);
  if (pu(e.entity, t)) return !1;
  const i = fu(e.entity, t);
  return e.invert ? !i : i;
}
function pu(e, t) {
  return We(t) ? !0 : e.split(".")[0] === "lock" && t === "jammed";
}
function fu(e, t) {
  return e.split(".")[0] === "lock" ? dt(e, t) : t === "on" || t === "open" || t === "opening" || t === "closing";
}
function mu(e) {
  return e === "opening" || e === "closing";
}
function _t(e, t) {
  if (!e.entity || !t) return Hi(e) ? 1 : 0;
  if (We(t.state)) return 0;
  const i = t.attributes?.current_position;
  if (typeof i == "number" && Number.isFinite(i)) {
    const n = Math.max(0, Math.min(1, i / 100));
    return e.invert ? 1 - n : n;
  }
  return uu(e, t.state) ? 1 : 0;
}
function gu(e, t) {
  return !e.entity || !t || We(t.state) ? !1 : mu(t.state) || _t(e, t) > 0;
}
function Rn(e, t, i) {
  const n = e / 2, r = 5, o = Math.max(3, Math.round(e / 12)), s = [];
  for (let l = 1; l < o; l++) {
    const a = -n + e * l / o;
    s.push(
      _`<line x1=${a} y1=${-r / 2} x2=${a} y2=${r / 2}
            stroke=${Ni} stroke-width="0.75" />`
    );
  }
  return _`<g class="fp-roll-curtain" style="transform:scaleY(${1 - i});">
      <rect x=${-n} y=${-r / 2} width=${e} height=${r}
            style="fill:${t};" />
      ${s}
    </g>`;
}
function yu(e, t, i, n, r = 1, o = i, s = n) {
  const l = e / 2, a = 3, c = r * (t / 2 + a / 2), h = (d, u) => {
    const f = [], g = Math.max(2, Math.round(u / 14));
    for (let v = 1; v < g; v++) {
      const y = d + u * v / g;
      f.push(
        _`<line x1=${y} y1=${-a / 2} x2=${y} y2=${a / 2}
              stroke=${Ni} stroke-width="0.75" />`
      );
    }
    return f;
  };
  return _`
      <g transform="translate(${-l} ${c})">
        <g class="fp-door-leaf" style="transform:rotate(${r * 90 * n}deg);">
          <rect x="0" y=${-a / 2} width=${l} height=${a} style="fill:${i};" />
          ${h(0, l)}
        </g>
      </g>
      <g transform="translate(${l} ${c})">
        <g class="fp-leaf-r" style="transform:rotate(${-r * 90 * s}deg);">
          <rect x=${-l} y=${-a / 2} width=${l} height=${a} style="fill:${o};" />
          ${h(-l, l)}
        </g>
      </g>`;
}
const io = 22, Dn = 14, zn = 22, Hn = 15;
function no(e, t = 0) {
  const i = e.flipV ? -1 : 1, n = e.angle * Math.PI / 180, r = { x: -Math.sin(n) * i, y: Math.cos(n) * i };
  return t === 90 ? { x: -r.y, y: r.x } : t === 180 ? { x: -r.x, y: -r.y } : t === 270 ? { x: r.y, y: -r.x } : r;
}
function ro(e, t = io) {
  const i = (e.flipV ? -1 : 1) * t, n = e.angle * Math.PI / 180;
  return { x: e.x - Math.sin(n) * i, y: e.y + Math.cos(n) * i };
}
function bu(e) {
  return !!(e.entity && e.shutterEntity) && (e.showShutterIcon ?? !0);
}
const _u = { on: "mdi:window-shutter-open", off: "mdi:window-shutter" }, jn = {
  door: { on: "mdi:door-open", off: "mdi:door-closed" },
  window: { on: "mdi:window-open", off: "mdi:window-closed" }
};
function oo(e, t, i, n, r, o) {
  const s = tt(t);
  if (s) return s;
  const l = tt(o);
  if (l) return l;
  const a = tt(i?.attributes?.icon);
  return a || (Xr(e, i?.attributes?.device_class, n) ?? (n ? r.on : r.off));
}
function vu(e, t, i, n) {
  return oo(
    e.shutterEntity ?? "",
    e.shutterIcon,
    t,
    i,
    _u,
    n
  );
}
function xu(e) {
  return !!e.entity && (e.showIcon ?? !1);
}
function wu(e, t, i, n) {
  return oo(
    e.entity ?? "",
    e.icon,
    t,
    i,
    jn[e.type] ?? jn.door,
    n
  );
}
function $u(e) {
  return ro(e, -io);
}
function ku(e, t = 0) {
  const i = no(e, t);
  return { x: -i.x, y: -i.y };
}
function Su(e, t) {
  const { color: i, open: n = !0, active: r = !1, accent: o = se } = t, s = e.length / 2, l = te + 4, a = Q(t.inactive) ?? i, c = Math.max(0, Math.min(1, t.amount ?? (n ? 1 : 0))), h = t.second ? Math.max(0, Math.min(1, t.second.amount)) : c, d = (x, C) => ce(x ? o : C === 0 ? a : i, se), u = d(r, c), f = t.second ? d(!!t.second.active, h) : u, g = (t.more ?? []).map((x) => Math.max(0, Math.min(1, x.amount))), v = (t.more ?? []).map((x, C) => d(!!x.active, g[C]));
  let y;
  if (j(e) === "swing") {
    const x = ye(e), C = zi(e), S = x > 1 ? e.length / x : e.length * C, N = Math.PI / 2 * S, L = Array.from({ length: x }, (F, R) => {
      const pe = R === 0 ? c : R === 1 ? h : g[R - 2] ?? c, jt = R === 0 ? u : R === 1 ? f : v[R - 2] ?? u;
      return { index: R, amt: pe, tone: jt, hingeRight: x > 1 && (e.leafHinges?.[R] ? e.leafHinges[R] === "right" : R === x - 1) };
    }), Y = (F, R, pe) => _`<path class="fp-door-arc" d=${F}
              fill="none" stroke-width="1.5" stroke-dasharray=${N}
              style="stroke:${R};stroke-dashoffset:${N * (1 - pe)};" />`, ee = e.type === "window" ? _`
        <line x1=${-s} y1=${-l / 2} x2=${-s} y2=${l / 2}
              stroke=${i} stroke-width="2" />
        <line x1=${s} y1=${-l / 2} x2=${s} y2=${l / 2}
              stroke=${i} stroke-width="2" />` : m;
    y = _`
        ${ee}
        ${x > 1 ? (
      // Equal leaves side by side (floorplan-panel: 2..4). All hang on
      // their left edge but the last, which hangs on the right; for two
      // that is the classic pair meeting in the middle, each tracing
      // its own quarter circle outward.
      _`${L.map((F) => {
        const R = -s + F.index * S, pe = R + S;
        return F.hingeRight ? Y(`M ${R} 0 A ${S} ${S} 0 0 1 ${pe} ${-S}`, F.tone, F.amt) : Y(`M ${pe} 0 A ${S} ${S} 0 0 0 ${R} ${-S}`, F.tone, F.amt);
      })}`
    ) : (
      // Hinged at the −x jamb, so the tip starts `leafW` along the wall
      // and ends `leafW` out from it. At full span that is exactly the
      // arc this drew before `sashSpan` existed.
      Y(`M ${-s + S} 0 A ${S} ${S} 0 0 0 ${-s} ${-S}`, u, c)
    )}
        ${// The pane the sash does not cover: fixed glass, drawn in the base
    // colour because it never opens and so is never the active part.
    // Nothing at full span, which is every opening that predates this.
    C < 1 ? _`<line x1=${-s + S} y1="0" x2=${s} y2="0"
              stroke=${i} stroke-width=${e.type === "window" ? 1.5 : 2.5} />` : m}
        <!-- leaves hinged at their left edge, the last at its right (flipH mirrors them) -->
        ${L.map((F) => {
      const R = -s + F.index * S;
      return F.hingeRight ? _`<g transform="translate(${R + S} 0)">
          <g class="fp-leaf-r" style="transform:rotate(${90 * F.amt}deg);">
            <rect x=${-S} y="-1.25" width=${S} height="2.5" style="fill:${F.tone};" />
          </g>
        </g>` : _`<g transform="translate(${R} 0)">
          <g class="fp-door-leaf" style="transform:rotate(${-90 * F.amt}deg);">
            <rect x="0" y="-1.25" width=${S} height="2.5" style="fill:${F.tone};" />
          </g>
        </g>`;
    })}
      `;
  } else if (j(e) === "fixed") {
    const x = e.type === "window" ? 1.5 : 2.5;
    y = _`
        ${e.type === "window" ? _`
        <line x1=${-s} y1=${-l / 2} x2=${-s} y2=${l / 2}
              stroke=${i} stroke-width="2" />
        <line x1=${s} y1=${-l / 2} x2=${s} y2=${l / 2}
              stroke=${i} stroke-width="2" />` : m}
        <line x1=${-s} y1="0" x2=${s} y2="0"
              stroke=${i} stroke-width=${x} />`;
  } else if (j(e) === "awning") {
    const x = Math.min(12, e.length * 0.16), C = 5, S = s - x / 2 - 1, N = Math.max(0, S - x / 2), L = Math.min(s * 0.62, 34) * c, Y = Math.min(L * 0.16, N * 0.4), ee = c > 0.02;
    y = _`
        <!-- jambs, as any window -->
        <line x1=${-s} y1=${-l / 2} x2=${-s} y2=${l / 2}
              stroke=${i} stroke-width="2" />
        <line x1=${s} y1=${-l / 2} x2=${s} y2=${l / 2}
              stroke=${i} stroke-width="2" />
        <!-- The glass line: solid while the sash is shut and sitting in it,
             broken once the sash has swung out and left the gap behind. -->
        <line x1=${-s} y1="0" x2=${s} y2="0"
              stroke=${u} stroke-width="1.5"
              stroke-dasharray=${ee ? "6 4" : m} />
        ${ee ? (
      // A polyline, not a polygon, and that is the whole point of the
      // broken line above it. A closed shape strokes its own base back
      // along y=0 — straight over the dashes, solid — and the only
      // glass left uncovered would be the sliver outside `bx`, which
      // is exactly where the knuckles sit. The line would have been
      // dashed in the markup and solid on the screen at every size.
      _`<polyline
                    points="${-N},0 ${-N + Y},${-L} ${N - Y},${-L} ${N},0"
                    fill="none" stroke=${u} stroke-width="1.5"
                    stroke-linejoin="round" />`
    ) : m}
        <!-- Hinge knuckles, drawn whether or not it is open: they are what says
             this window is top-hung rather than fixed when it happens to be
             shut, and the request asked for them by name. -->
        ${[-S, S].map(
      (F) => _`
          <rect x=${F - x / 2} y=${-C / 2} width=${x} height=${C}
                fill="none" stroke=${u} stroke-width="1.25" />
          <line x1=${F} y1=${-C / 2} x2=${F} y2=${C / 2}
                stroke=${u} stroke-width="1.25" />`
    )}`;
  } else if (j(e) === "roll")
    y = _`
        <!-- jambs -->
        <line x1=${-s} y1=${-l / 2} x2=${-s} y2=${l / 2}
              stroke=${i} stroke-width="2" />
        <line x1=${s} y1=${-l / 2} x2=${s} y2=${l / 2}
              stroke=${i} stroke-width="2" />
        <!-- Track: stays when the curtain is up so the gap still reads as an
             opening — and wears the accent while the cover is open or moving
             (issue #154). Wide open the curtain has scaled away to nothing, so
             this line is the *only* mark left: drawn in the base colour it read
             exactly like a shut garage, which is the one thing it must not do.
             Full strength when accented, since a 0.6 tint of the accent reads
             as neither colour. -->
        <line x1=${-s} y1="0" x2=${s} y2="0"
              stroke=${u} stroke-width="0.75" opacity=${r ? 1 : 0.6} />
        ${Rn(e.length, u, c)}`;
  else {
    const x = e.type === "window" ? 1.5 : 2.5, C = _`
        <line x1=${-s} y1=${-l / 2} x2=${-s} y2=${l / 2}
              stroke=${i} stroke-width="2" />
        <line x1=${s} y1=${-l / 2} x2=${s} y2=${l / 2}
              stroke=${i} stroke-width="2" />`, S = Nt(e);
    if (S === "bypass") {
      const L = -s * c;
      y = _`
        ${C}
        <!-- tracks -->
        <line x1=${-s} y1=${-1.75} x2=${s} y2=${-1.75}
              stroke=${i} stroke-width="0.75" opacity="0.6" />
        <line x1=${-s} y1=${1.75} x2=${s} y2=${1.75}
              stroke=${i} stroke-width="0.75" opacity="0.6" />
        <!-- fixed panel: left half, front track -->
        <rect x=${-s} y=${1.75 - x / 2} width=${s} height=${x} style="fill:${u};" />
        <!-- moving panel: right half, back track -->
        <g class="fp-slide-panel" style="transform:translateX(${L}px);">
          <rect x="0" y=${-1.75 - x / 2} width=${s} height=${x} style="fill:${u};" />
        </g>`;
    } else if (S === "biparting")
      y = _`
        ${C}
        <!-- track -->
        <line x1=${-s} y1="0" x2=${s} y2="0"
              stroke=${i} stroke-width="0.75" opacity="0.6" />
        <g class="fp-slide-panel" style="transform:translateX(${-s * c}px);">
          <rect x=${-s} y=${-x / 2} width=${s} height=${x} style="fill:${u};" />
        </g>
        <g class="fp-slide-panel" style="transform:translateX(${s * h}px);">
          <rect x="0" y=${-x / 2} width=${s} height=${x} style="fill:${f};" />
        </g>`;
    else if (S === "biparting-bypass") {
      const L = s / 2;
      y = _`
        ${C}
        <!-- tracks -->
        <line x1=${-s} y1=${-1.75} x2=${s} y2=${-1.75}
              stroke=${i} stroke-width="0.75" opacity="0.6" />
        <line x1=${-s} y1=${1.75} x2=${s} y2=${1.75}
              stroke=${i} stroke-width="0.75" opacity="0.6" />
        <!-- fixed panels: outer quarters, front track. Never accented, even
             wide open — the accent marks what has moved, and lighting these
             would accent exactly the half that is still glazed shut. -->
        <rect x=${-s} y=${1.75 - x / 2} width=${L} height=${x} fill=${i} />
        <rect x=${s - L} y=${1.75 - x / 2} width=${L} height=${x} fill=${i} />
        <!-- moving panels: inner quarters, back track -->
        <g class="fp-slide-panel" style="transform:translateX(${-L * c}px);">
          <rect x=${-L} y=${-1.75 - x / 2} width=${L} height=${x} style="fill:${u};" />
        </g>
        <g class="fp-slide-panel" style="transform:translateX(${L * h}px);">
          <rect x="0" y=${-1.75 - x / 2} width=${L} height=${x} style="fill:${f};" />
        </g>`;
    } else if (S === "converging") {
      const L = s / 2;
      y = _`
        ${C}
        <!-- tracks -->
        <line x1=${-s} y1=${-1.75} x2=${s} y2=${-1.75}
              stroke=${i} stroke-width="0.75" opacity="0.6" />
        <line x1=${-s} y1=${1.75} x2=${s} y2=${1.75}
              stroke=${i} stroke-width="0.75" opacity="0.6" />
        <!-- both panels move, so both take the accent on their own state:
             front track travels right, back track left, and they meet. -->
        <g class="fp-slide-panel" style="transform:translateX(${L * c}px);">
          <rect x=${-s} y=${1.75 - x / 2} width=${s} height=${x} style="fill:${u};" />
        </g>
        <g class="fp-slide-panel" style="transform:translateX(${-L * h}px);">
          <rect x="0" y=${-1.75 - x / 2} width=${s} height=${x} style="fill:${f};" />
        </g>`;
    } else {
      const N = e.length * c;
      y = _`
        ${C}
        <!-- track -->
        <line x1=${-s} y1="0" x2=${s} y2="0"
              stroke=${i} stroke-width="0.75" opacity="0.6" />
        <g class="fp-slide-panel" style="transform:translateX(${N}px);">
          <rect x=${-s} y=${-x / 2} width=${e.length} height=${x} style="fill:${u};" />
        </g>`;
    }
  }
  if (t.shutter) {
    const x = Math.max(0, Math.min(1, t.shutter.amount)), C = (ee, F) => ce(ee ? t.shutter.accent ?? o : F === 0 ? a : i, se), S = C(t.shutter.active, x), N = t.shutter.second, L = N ? Math.max(0, Math.min(1, N.amount)) : x, Y = N ? C(N.active, L) : S;
    y = _`${y}${t.shutter.style === "swing" ? yu(
      e.length,
      l,
      S,
      x,
      t.shutter.flip ? -1 : 1,
      Y,
      L
    ) : Rn(e.length, S, x)}`;
  }
  const { sx: k, sy: M } = iu(e);
  return _`<g class=${`fp-opening fp-opening-${be(e.type) ?? "unknown"}`}
                data-id=${be(e.id) ?? m}
                data-entity=${Ot(e.entity) ?? m}
                transform="translate(${e.x} ${e.y}) rotate(${e.angle})">
      <g transform="scale(${k} ${M})">${y}</g>
    </g>`;
}
function Vt(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return 0;
  const t = (e % 360 + 360) % 360;
  return t === 90 || t === 180 || t === 270 ? t : 0;
}
const Bn = 135;
function Au(e) {
  return typeof e.sunBearing == "number" && Number.isFinite(e.sunBearing);
}
const Un = 0.34;
function so(e) {
  return e.glazed ?? e.type === "window";
}
function ji(e, t, i) {
  let n = !1;
  for (let r = 0, o = e.length - 1; r < e.length; o = r++) {
    const s = e[r], l = e[o];
    s.y > i != l.y > i && t < (l.x - s.x) * (i - s.y) / (l.y - s.y) + s.x && (n = !n);
  }
  return n;
}
function Eu(e) {
  switch (e) {
    case "contain":
      return "xMidYMid meet";
    case "cover":
      return "xMidYMid slice";
    default:
      return "none";
  }
}
function Cu(e, t, i, n) {
  const r = te + 4, o = te;
  return _`
    <defs>
      <mask id=${n} maskUnits="userSpaceOnUse"
            x=${-o} y=${-o} width=${t + o * 2} height=${i + o * 2}>
        <rect x=${-o} y=${-o} width=${t + o * 2} height=${i + o * 2}
              fill="white" />
        ${e.map((s) => {
    const l = s.length / 2;
    return _`<rect x=${s.x - l} y=${s.y - r / 2}
                           width=${s.length} height=${r} fill="black"
                           transform="rotate(${s.angle} ${s.x} ${s.y})" />`;
  })}
      </mask>
    </defs>`;
}
function ao(e) {
  if (!e.length) return { x: 0, y: 0 };
  const t = e.reduce((i, n) => ({ x: i.x + n.x, y: i.y + n.y }), { x: 0, y: 0 });
  return { x: t.x / e.length, y: t.y / e.length };
}
const Yt = 12, Tu = 1.5, Iu = 0.4;
function Ou(e) {
  return _`
    <defs>
      <pattern id=${e} width=${Yt} height=${Yt}
               patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line class="fp-dead-space-line" x1="0" y1="0" x2="0" y2=${Yt}
              stroke=${Dr} stroke-width=${Tu} />
      </pattern>
    </defs>`;
}
function Mu(e, t) {
  const i = e.map((n) => `${n.x},${n.y}`).join(" ");
  return _`<polygon class="fp-dead-space" points=${i}
                      fill=${`url(#${t})`} fill-rule="nonzero"
                      fill-opacity=${Iu} stroke="none" />`;
}
function Lu(e, t) {
  const i = e.points.map((r) => `${r.x},${r.y}`).join(" "), n = e.opacity;
  return _`<polygon class="fp-area" data-id=${be(e.id) ?? m}
                       data-entity=${Ot(e.entity) ?? m}
                       points=${i}
                       fill=${ce(e.color, se)}
                       fill-opacity=${z(n, oi)}
                       stroke=${e.type === "balcony" ? ce(e.color, se) : "none"}
                       stroke-width=${e.type === "balcony" ? 3 : 0}
                       stroke-dasharray=${e.type === "balcony" ? "10 6" : m} />`;
}
function Pu(e, t, i) {
  const n = e.borderColor ? ce(e.borderColor, "none") : void 0;
  if (n === void 0 || n === "none") return m;
  const r = e.points.map((s) => `${s.x},${s.y}`).join(" "), o = z(
    e.borderWidth,
    Md
  );
  return _`<polygon class="fp-area-border" data-id=${be(e.id) ?? m}
                        data-entity=${Ot(e.entity) ?? m}
                        points=${r} fill="none"
                        stroke=${n} stroke-width=${o} />`;
}
function Wn(e, t, i = de) {
  const n = e.color ?? Pd, r = Ed(Pt(i, e.type) ?? vd, e.w, e.h, n), o = e.hand === "left" ? " scale(-1 1)" : "";
  return _`<g class=${`fp-furniture fp-furniture-${be(e.type) ?? "unknown"}`}
                data-id=${be(e.id) ?? m}
                data-entity=${Ot(e.entity) ?? m}
                transform="translate(${e.x} ${e.y}) rotate(${e.angle ?? 0})${o}">${r}</g>`;
}
function Kn(e, t, i, n, r, o = 3, s = "fixed") {
  function l(u) {
    return (u % 360 + 360) % 360;
  }
  function a(u, f, g) {
    return Math.max(Math.min(u, g), f);
  }
  const c = X(z(i, Oi), s), h = l(z(n, Mi)), d = a(z(r, Li), 0, 360);
  return p`
    <div
      class="ripple ${"active"}"
      style="width:${c};height:${c};--fp-ripple-color:${ce(t, se)};--fp-ripple-direction:${h};--fp-ripple-width:${d}"
    >
      <span class="dot"></span>
      ${Array.from(
    { length: o },
    (u, f) => p`<span class="ring" style="animation-delay:${(f * 0.6).toFixed(2)}s;"></span>`
  )}
    </div>
  `;
}
function qn(e, t) {
  if (!t || !e) return null;
  const i = e[t]?.state;
  if (i == null || i === "unavailable" || i === "unknown") return null;
  const n = Number(i);
  return Number.isFinite(n) ? n : null;
}
function Fu(e, t) {
  const i = e.color ?? se, n = (e.dotSize ?? Ii) / 2, r = e.x + e.w / 2, o = e.y + e.h / 2, s = e.angle ?? 0, l = In(e.xSensor, t.xReading), a = In(e.ySensor, t.yReading), c = l != null, h = a != null, d = t.xPresent === !1 || t.yPresent === !1, u = e.w / 2, f = e.h / 2, g = _`<rect class="tracker-zone ${d ? "presence-gated" : ""}"
                x=${-u} y=${-f} width=${e.w} height=${e.h}
                fill=${i} fill-opacity="0.08" stroke=${i} stroke-width="1.5"
                stroke-dasharray="6 4" rx="4" pointer-events="none" />`;
  let v;
  if (d)
    v = _``;
  else if (c && h) {
    const y = -u + l * e.w, k = -f + a * e.h, M = `0,${-n} ${n * 0.9},${n * 0.7} ${-n * 0.9},${n * 0.7}`, x = Math.max(n * 3.5, Math.min(e.w, e.h) * 0.45);
    v = _`
      <g class="tracker-marker" style="transform:translate(${y}px, ${k}px);">
        <circle class="tracker-ring" cx="0" cy="0" r="0"
                fill="none" stroke=${i} stroke-width="1.5"
                style="--fp-tracker-ring-max:${x}px;" />
        <circle class="tracker-ring" cx="0" cy="0" r="0"
                fill="none" stroke=${i} stroke-width="1.5"
                style="--fp-tracker-ring-max:${x}px; animation-delay:0.7s;" />
        <polygon class="tracker-dot" points=${M} fill=${i} />
      </g>`;
  } else if (c || h)
    if (c) {
      const y = -u + l * e.w;
      v = _`
        <g class="tracker-line" style="transform:translate(${y}px, 0);">
          <line class="tracker-line-stroke" x1="0" y1=${-f} x2="0" y2=${f}
                stroke=${i} stroke-width="1.5" />
          <line class="tracker-band" x1="0" y1=${-f} x2="0" y2=${f}
                stroke=${i} stroke-width="3" stroke-linecap="round" />
          <line class="tracker-band" x1="0" y1=${-f} x2="0" y2=${f}
                stroke=${i} stroke-width="3" stroke-linecap="round"
                style="animation-delay:0.8s;" />
        </g>`;
    } else {
      const y = -f + a * e.h;
      v = _`
        <g class="tracker-line tracker-line-h" style="transform:translate(0, ${y}px);">
          <line class="tracker-line-stroke" x1=${-u} y1="0" x2=${u} y2="0"
                stroke=${i} stroke-width="1.5" />
          <line class="tracker-band" x1=${-u} y1="0" x2=${u} y2="0"
                stroke=${i} stroke-width="3" stroke-linecap="round" />
          <line class="tracker-band" x1=${-u} y1="0" x2=${u} y2="0"
                stroke=${i} stroke-width="3" stroke-linecap="round"
                style="animation-delay:0.8s;" />
        </g>`;
    }
  else
    v = _`<circle class="tracker-placeholder" cx="0" cy="0" r=${n}
                          fill=${i} fill-opacity="0.25" />`;
  return _`
    <g class="tracker fp-tracker ${"editing"}"
       data-id=${be(e.id) ?? m}
       transform="translate(${r} ${o}) rotate(${s})">
      ${g}${v}
    </g>`;
}
function Gn(e, t, i, n) {
  let r = null, o = n;
  for (const s of i) {
    const l = s.x2 - s.x1, a = s.y2 - s.y1, c = l * l + a * a;
    if (c === 0) continue;
    let h = ((e - s.x1) * l + (t - s.y1) * a) / c;
    h = Math.max(0, Math.min(1, h));
    const d = s.x1 + h * l, u = s.y1 + h * a, f = Math.hypot(e - d, t - u);
    f < o && (o = f, r = { x: d, y: u, angle: Math.atan2(a, l) * 180 / Math.PI });
  }
  return r;
}
const lo = "--fp-color-", co = 24;
function K(e) {
  return typeof e != "string" ? "" : e.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "");
}
function ho(e) {
  return lo + K(e);
}
function Vn(e) {
  return `var(${ho(e)})`;
}
function at(e) {
  if (!Array.isArray(e)) return [];
  const t = /* @__PURE__ */ new Set(), i = [];
  for (const n of e) {
    if (!n || typeof n != "object") continue;
    const { name: r, color: o } = n, s = K(r), l = Q(o);
    if (!(!s || !l || t.has(s)) && (t.add(s), i.push({ name: r.trim(), color: l }), i.length >= co))
      break;
  }
  return i;
}
function Nu(e) {
  return at(e).map((t) => `${ho(t.name)}:${t.color};`).join("");
}
function Ru(e) {
  return at(e).map((t) => `${K(t.name)}=${t.color}`).join(",");
}
const Du = /^[Vv][Aa][Rr]\(\s*--fp-color-([\p{L}\p{N}-]+)\s*(?:,((?:[^()]|\([^()]*\))*))?\)$/u;
function uo(e) {
  return fi(e)?.slug;
}
function fi(e) {
  if (typeof e != "string") return;
  const t = Du.exec(e.trim());
  if (!t) return;
  const i = t[2]?.trim();
  return { slug: t[1], fallback: i || void 0 };
}
function Zt(e, t) {
  const i = uo(e);
  if (!i) return e;
  const n = at(t).find((r) => K(r.name) === i);
  return n ? n.color : e;
}
function Yn(e, t, i) {
  if (!t) return e;
  const n = (r) => {
    if (typeof r == "string") {
      const o = fi(r);
      if (o?.slug !== t) return r;
      const s = fi(i);
      return o.fallback && s && !s.fallback ? `var(${lo}${s.slug}, ${o.fallback})` : i;
    }
    return Array.isArray(r) ? r.map(n) : r && typeof r == "object" ? Object.fromEntries(Object.entries(r).map(([o, s]) => [o, n(s)])) : r;
  };
  return n(e);
}
const Me = 26, zu = 0.75;
function Hu(e, t, i, n = zu) {
  const r = e.find((l) => l.id === t);
  if (!r) return;
  const o = [];
  i !== 2 && o.push({ x: r.x1, y: r.y1, which: 1 }), i !== 1 && o.push({ x: r.x2, y: r.y2, which: 2 });
  const s = [];
  for (const l of e)
    if (l.id !== r.id)
      for (const a of [1, 2]) {
        const c = a === 1 ? l.x1 : l.x2, h = a === 1 ? l.y1 : l.y2, d = o.find((u) => Math.hypot(c - u.x, h - u.y) <= n);
        d && s.push({ id: l.id, end: a, which: d.which, x0: c, y0: h });
      }
  return s.length ? s : void 0;
}
function po(e, t, i, n) {
  let r = null, o = n;
  for (const s of e) {
    const l = Math.hypot(t - s.x, i - s.y);
    l < o && (o = l, r = { x: s.x, y: s.y });
  }
  return r;
}
function fo(e, t, i, n) {
  const r = e.flatMap((o) => [
    { x: o.x1, y: o.y1 },
    { x: o.x2, y: o.y2 }
  ]);
  return po(r, t, i, n);
}
function ju(e, t, i, n, r) {
  const o = e.walls.flatMap((l) => [
    { x: l.x1, y: l.y1 },
    { x: l.x2, y: l.y2 }
  ]), s = (e.areas ?? []).flatMap(
    (l) => l.points.filter((a, c) => !(r && r.areaId === l.id && r.vertexIndex === c)).map((a) => ({ x: a.x, y: a.y }))
  );
  return po([...o, ...s], t, i, n);
}
function Zn(e, t, i) {
  const n = e.areas ?? [];
  for (let r = n.length - 1; r >= 0; r--)
    if (ji(n[r].points, t, i)) return n[r];
}
function Bu(e, t) {
  if (t <= 0) return [];
  const i = ao(e);
  if (t === 1) return [i];
  const n = e.map((d) => d.x), r = e.map((d) => d.y), o = Math.min(...n), s = Math.max(...n), l = Math.min(...r), a = Math.max(...r), c = Math.max(s - o, 1), h = Math.max(a - l, 1);
  for (let d = 1; d <= 8; d++) {
    const u = t * d, f = Math.max(1, Math.round(Math.sqrt(u * c / h))), g = Math.max(1, Math.ceil(u / f)), v = c / (f + 1), y = h / (g + 1), k = [];
    for (let M = 1; M <= g; M++)
      for (let x = 1; x <= f; x++) {
        const C = o + x * v, S = l + M * y;
        ji(e, C, S) && k.push({ x: C, y: S });
      }
    if (k.length >= t)
      return Array.from(
        { length: t },
        (M, x) => k[Math.floor(x * k.length / t)]
      );
  }
  return Array.from({ length: t }, (d, u) => {
    const f = u / t * Math.PI * 2, g = Math.min(c, h) * 0.15 * (1 + Math.floor(u / 6));
    return { x: i.x + Math.cos(f) * g, y: i.y + Math.sin(f) * g };
  });
}
function Uu(e, t, i, n, r, o, s, l, a = Me) {
  if (s) return { x: o(n), y: o(r) };
  const c = fo(e, n, r, a);
  if (c) return c;
  const h = n - t, d = r - i, u = Math.tan(l * Math.PI / 180);
  return Math.abs(d) <= Math.abs(h) * u ? { x: o(n), y: i } : Math.abs(h) <= Math.abs(d) * u ? { x: t, y: o(r) } : { x: o(n), y: o(r) };
}
function Wu(e, t) {
  const i = Math.min(t.x0, t.x1), n = Math.max(t.x0, t.x1), r = Math.min(t.y0, t.y1), o = Math.max(t.y0, t.y1), s = (a, c) => a >= i && a <= n && c >= r && c <= o, l = [];
  for (const a of e.walls)
    s((a.x1 + a.x2) / 2, (a.y1 + a.y2) / 2) && l.push({ kind: "wall", id: a.id });
  for (const a of e.openings) s(a.x, a.y) && l.push({ kind: "opening", id: a.id });
  for (const a of e.items) s(a.x, a.y) && l.push({ kind: "item", id: a.id });
  for (const a of e.texts) s(a.x, a.y) && l.push({ kind: "text", id: a.id });
  for (const a of e.furniture) s(a.x, a.y) && l.push({ kind: "furniture", id: a.id });
  for (const a of e.trackers ?? [])
    s(a.x + a.w / 2, a.y + a.h / 2) && l.push({ kind: "tracker", id: a.id });
  for (const a of e.areas ?? []) {
    const c = ao(a.points);
    s(c.x, c.y) && l.push({ kind: "area", id: a.id });
  }
  return l;
}
function Ku(e, t, i, n) {
  return {
    walls: e.walls.map((r) => {
      const o = n.get(`wall:${r.id}`);
      return o && o.kind === "wall" ? { ...r, x1: o.x1 + t, y1: o.y1 + i, x2: o.x2 + t, y2: o.y2 + i } : r;
    }),
    openings: e.openings.map((r) => {
      const o = n.get(`opening:${r.id}`);
      return o && o.kind === "pt" ? { ...r, x: o.x + t, y: o.y + i } : r;
    }),
    items: e.items.map((r) => {
      const o = n.get(`item:${r.id}`);
      return o && o.kind === "pt" ? { ...r, x: o.x + t, y: o.y + i } : r;
    }),
    texts: e.texts.map((r) => {
      const o = n.get(`text:${r.id}`);
      return o && o.kind === "pt" ? { ...r, x: o.x + t, y: o.y + i } : r;
    }),
    furniture: e.furniture.map((r) => {
      const o = n.get(`furniture:${r.id}`);
      return o && o.kind === "pt" ? { ...r, x: o.x + t, y: o.y + i } : r;
    }),
    trackers: (e.trackers ?? []).map((r) => {
      const o = n.get(`tracker:${r.id}`);
      return o && o.kind === "pt" ? { ...r, x: o.x + t, y: o.y + i } : r;
    }),
    areas: (e.areas ?? []).map((r) => {
      const o = n.get(`area:${r.id}`);
      return o && o.kind === "polygon" ? { ...r, points: o.points.map((s) => ({ x: s.x + t, y: s.y + i })) } : r;
    })
  };
}
const qu = [
  "item",
  "text",
  "opening",
  "furniture",
  "wall",
  "tracker",
  // Room polygons are the largest thing on the plan and usually cover
  // everything else in the room, so they pick last — but they *are* in the
  // list, so cycling can still reach them.
  "area"
], Ze = {
  wall: 11,
  /** Padding around an item badge / text box so small glyphs stay grabbable. */
  pad: 4
};
function ut(e, t, i, n, r) {
  const o = -(r || 0) * Math.PI / 180, s = e - i, l = t - n;
  return { x: s * Math.cos(o) - l * Math.sin(o), y: s * Math.sin(o) + l * Math.cos(o) };
}
function Gu(e, t, i) {
  const n = i.x2 - i.x1, r = i.y2 - i.y1, o = n * n + r * r;
  if (o === 0) return Math.hypot(e - i.x1, t - i.y1);
  let s = ((e - i.x1) * n + (t - i.y1) * r) / o;
  return s = Math.max(0, Math.min(1, s)), Math.hypot(e - (i.x1 + s * n), t - (i.y1 + s * r));
}
function Vu(e, t, i, n) {
  const r = [], o = (s, l, a, c) => r.push({ sel: { kind: s, id: l }, rank: qu.indexOf(s), order: a, locked: !!c });
  return e.items.forEach((s, l) => {
    const a = (s.size ?? n.itemSize) / 2 + Ze.pad;
    Math.abs(t - s.x) <= a && Math.abs(i - s.y) <= a && o("item", s.id, l, s.locked);
  }), e.texts.forEach((s, l) => {
    const a = s.size ?? n.textSize, c = a * 0.6 * Math.max(1, Br(n.hass, s).length) / 2 + Ze.pad, h = a / 2 + Ze.pad, d = ut(t, i, s.x, s.y, s.angle ?? 0);
    Math.abs(d.x) <= c && Math.abs(d.y) <= h && o("text", s.id, l, s.locked);
  }), e.openings.forEach((s, l) => {
    const a = ut(t, i, s.x, s.y, s.angle ?? 0);
    Math.abs(a.x) <= s.length / 2 && Math.abs(a.y) <= n.wallThickness / 2 + Ze.pad && o("opening", s.id, l, s.locked);
  }), e.furniture.forEach((s, l) => {
    const a = ut(t, i, s.x, s.y, s.angle ?? 0);
    Math.abs(a.x) <= s.w / 2 && Math.abs(a.y) <= s.h / 2 && o("furniture", s.id, l, s.locked);
  }), e.walls.forEach((s, l) => {
    Gu(t, i, s) <= Ze.wall && o("wall", s.id, l, s.locked);
  }), (e.trackers ?? []).forEach((s, l) => {
    const a = ut(t, i, s.x + s.w / 2, s.y + s.h / 2, s.angle ?? 0);
    Math.abs(a.x) <= s.w / 2 && Math.abs(a.y) <= s.h / 2 && o("tracker", s.id, l, s.locked);
  }), (e.areas ?? []).forEach((s, l) => {
    ji(s.points, t, i) && o("area", s.id, l, s.locked);
  }), r.sort((s, l) => Number(s.locked) - Number(l.locked) || s.rank - l.rank || l.order - s.order).map((s) => s.sel);
}
function mo(e, t) {
  switch (t.kind) {
    case "wall":
      return e.walls.find((i) => i.id === t.id);
    case "opening":
      return e.openings.find((i) => i.id === t.id);
    case "item":
      return e.items.find((i) => i.id === t.id);
    case "text":
      return e.texts.find((i) => i.id === t.id);
    case "furniture":
      return e.furniture.find((i) => i.id === t.id);
    case "tracker":
      return (e.trackers ?? []).find((i) => i.id === t.id);
    case "area":
      return (e.areas ?? []).find((i) => i.id === t.id);
  }
}
function Xe(e, t) {
  return !!mo(e, t)?.locked;
}
function Yu(e, t) {
  return t.filter((i) => {
    const n = mo(e, i);
    return !!n && !n.locked;
  });
}
function Zu(e, t, i) {
  if (!e.length) return null;
  if (!i || t.length !== 1) return e[0];
  const n = e.findIndex((r) => r.kind === t[0].kind && r.id === t[0].id);
  return n < 0 ? e[0] : e[(n + 1) % e.length];
}
const Xu = {
  request: (e) => requestAnimationFrame(e),
  cancel: (e) => cancelAnimationFrame(e)
};
class Qu {
  constructor(t, i) {
    this.frames = t, this.deliver = i, this._pending = null, this._hasPending = !1, this._handle = null;
  }
  /** True while a value is queued for delivery. */
  get pending() {
    return this._hasPending;
  }
  /** Queue a value, replacing any still waiting for this frame. */
  push(t) {
    this._pending = t, this._hasPending = !0, this._handle === null && (this._handle = this.frames.request(() => {
      this._handle = null, this._deliverPending();
    }));
  }
  /**
   * Deliver the newest queued value now. For the end of a gesture: pointerup
   * must land on the last position the pointer actually reported, not on
   * whatever the previous frame happened to catch.
   */
  settle() {
    this._cancelFrame(), this._deliverPending();
  }
  /** Drop anything queued without delivering it (the gesture was canceled). */
  cancel() {
    this._cancelFrame(), this._pending = null, this._hasPending = !1;
  }
  _cancelFrame() {
    this._handle !== null && (this.frames.cancel(this._handle), this._handle = null);
  }
  _deliverPending() {
    if (!this._hasPending) return;
    const t = this._pending;
    this._pending = null, this._hasPending = !1, this.deliver(t);
  }
}
const Xn = "Apply needs Home Assistant's card editor — use Save instead.", Ju = "Save this card once first — it isn't on the dashboard yet.", ep = 200;
function tp(e) {
  let t = e;
  for (let i = 0; t && i < ep; i++) {
    const n = t;
    if (typeof n._params?.saveCardConfig == "function") return n;
    t = t.parentNode ?? t.host ?? null;
  }
  return null;
}
async function ip(e) {
  const t = tp(e);
  if (!t) return { ok: !1, error: Xn };
  if (t._params?.isNew) return { ok: !1, error: Ju };
  const i = t._cardConfig;
  if (!i || typeof i != "object")
    return { ok: !1, error: Xn };
  try {
    await t._params.saveCardConfig(i);
  } catch (n) {
    return { ok: !1, error: `Could not save — ${n instanceof Error ? n.message : String(n)}` };
  }
  return typeof t._markDirtyStateClean == "function" ? t._markDirtyStateClean() : typeof t._dirty == "boolean" && (t._dirty = !1), { ok: !0 };
}
function Qn(e) {
  if (e.length !== 4) return;
  const t = [...new Set(e.map((n) => n.x))], i = [...new Set(e.map((n) => n.y))];
  if (!(t.length !== 2 || i.length !== 2))
    return { x: Math.min(...t), y: Math.min(...i), w: Math.abs(t[0] - t[1]), h: Math.abs(i[0] - i[1]) };
}
const np = [
  ["room", "Zimmer"],
  ["balcony", "Balkon"],
  ["hallway", "Flur"],
  ["staircase", "Treppenhaus"],
  ["bathroom", "Bad"],
  ["custom", "Eigene Bezeichnung"]
];
var rp = Object.defineProperty, op = Object.getOwnPropertyDescriptor, Bi = (e, t, i, n) => {
  for (var r = n > 1 ? void 0 : n ? op(t, i) : t, o = e.length - 1, s; o >= 0; o--)
    (s = e[o]) && (r = (n ? s(t, i, r) : s(r)) || r);
  return n && r && rp(t, i, r), r;
};
let lt = class extends ge {
  _patch(e) {
    this.dispatchEvent(new CustomEvent("area-patch", { detail: e, bubbles: !0, composed: !0 }));
  }
  _resize(e, t) {
    const i = this.area.points, n = i && Qn(i);
    !i || !n || !(e >= 1) || !(t >= 1) || this._patch({
      points: i.map((r) => ({ x: r.x === n.x ? n.x : n.x + e, y: r.y === n.y ? n.y : n.y + t }))
    });
  }
  render() {
    const e = this.area, t = e.points && Qn(e.points);
    return p`
      <label class="field">
        <span>Type</span>
        <select @change=${(i) => this._patch({ type: i.target.value })}>
          ${np.map(([i, n]) => p`<option value=${i} ?selected=${(e.type ?? "room") === i}>${n}</option>`)}
        </select>
      </label>
      ${e.type === "custom" ? p`<label class="field">
            <span>Label</span>
            <input
              type="text"
              .value=${e.typeLabel ?? ""}
              @change=${(i) => this._patch({ typeLabel: i.target.value.trim() || void 0 })}
            />
          </label>` : m}
      ${t ? p`<div class="dims">
            <label class="field"><span>Width</span>
              <input type="number" min="1" .value=${String(Math.round(t.w))}
                @change=${(i) => this._resize(Number(i.target.value), t.h)} /></label>
            <label class="field"><span>Height</span>
              <input type="number" min="1" .value=${String(Math.round(t.h))}
                @change=${(i) => this._resize(t.w, Number(i.target.value))} /></label>
          </div>` : m}
    `;
  }
};
lt.styles = ct`
    :host {
      display: block;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 2px;
      margin-bottom: 8px;
      font-size: 13px;
    }
    select,
    input {
      font: inherit;
      padding: 6px;
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      background: var(--card-background-color);
      color: var(--primary-text-color);
      box-sizing: border-box;
      width: 100%;
    }
    .dims {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .muted,
    small {
      color: var(--secondary-text-color);
      font-size: 12px;
    }
  `;
Bi([
  J({ attribute: !1 })
], lt.prototype, "hass", 2);
Bi([
  J({ attribute: !1 })
], lt.prototype, "area", 2);
lt = Bi([
  Ct("fp-ef-area-extras")
], lt);
function Jn(e) {
  return "text" in e.selector || "number" in e.selector;
}
function sp(e, t, i) {
  const n = {};
  for (const r of i)
    t[r.name] !== e[r.name] && (n[r.name] = t[r.name]);
  return n;
}
function er(e, t) {
  const i = {};
  for (const n of t) {
    if (!(n.name in e)) continue;
    let r = e[n.name];
    if ("text" in n.selector || "icon" in n.selector || "entity" in n.selector || "attribute" in n.selector)
      (r === "" || r == null) && (r = n.required ? "" : void 0);
    else if ("number" in n.selector) {
      const o = typeof r == "string" && r !== "" ? Number(r) : r;
      if (typeof o != "number" || !Number.isFinite(o)) {
        if (n.required) continue;
        r = void 0;
      } else {
        const s = n.selector.number;
        let l = n.name === "angle" ? (o % 360 + 360) % 360 : o;
        s.min !== void 0 && l < s.min && (l = s.min), s.max !== void 0 && l > s.max && (l = s.max), r = l;
      }
    } else "boolean" in n.selector && (r = !!r);
    i[n.name] = r;
  }
  return i;
}
const Ee = (e) => e, pt = ["binary_sensor", "cover", "lock"];
function re(e, t) {
  return { fields: t.map((n) => e.fields.find((r) => r.name === n)).filter((n) => !!n), data: e.data, toPatch: e.toPatch };
}
const ht = () => ({
  name: "angle",
  label: "Angle",
  selector: { number: { min: 0, max: 360, step: 1, mode: "slider", unit_of_measurement: "°" } }
}), b = (e, t) => ({ value: e, label: t }), P = (...e) => ({
  select: { mode: "dropdown", options: e }
});
function go(e = de) {
  return wd(e);
}
function ap(e, t = de) {
  return Pt(t, e)?.name ?? e;
}
function lp(e, t = () => 0) {
  const i = j(e), n = Nt(e), r = hi(e), o = [
    { name: "type", label: "Type", selector: P(b("door", "Door"), b("window", "Window")) },
    {
      name: "motion",
      label: "Motion",
      selector: P(
        b("swing", "Swing"),
        b("slide", "Slide"),
        // Not "garage / shutter": an external shutter is the Shutter field
        // below, a layer over any opening, and naming it here read as the
        // place to set one up.
        b("roll", "Roll up (garage)"),
        ...e.type === "window" ? [b("fixed", "Fixed (does not open)"), b("awning", "Top-hinged (awning)")] : []
      )
    },
    { name: "length", label: "Length", required: !0, selector: { number: { min: 1, mode: "box" } } }
  ];
  if (i === "swing") {
    const s = e.type === "door";
    o.push({
      name: "sash",
      label: s ? "Leaves" : "Sashes",
      helper: s ? "Double = two leaves meeting in the middle, hinged at each jamb. Three or four: equal leaves side by side" : "Single = one full-width sash (issue #73). Three or four: equal sashes side by side",
      selector: s ? P(
        b("single", "Single (one leaf)"),
        b("double", "Double (two leaves)"),
        b("triple", "Triple (three leaves)"),
        b("quad", "Quad (four leaves)")
      ) : P(
        b("double", "Double (two leaves)"),
        b("single", "Single sash"),
        b("triple", "Triple (three sashes)"),
        b("quad", "Quad (four sashes)")
      )
    });
  }
  if (i === "swing" && nt(e) === "single" && o.push({
    name: "sashSpan",
    label: e.type === "door" ? "Leaf width" : "Sash width",
    helper: e.type === "door" ? "Share of the opening that actually swings — the rest is a fixed panel" : "Share of the opening that actually opens — the rest is fixed glass",
    selector: { number: { min: jr, max: 1, step: 0.05, mode: "slider" } }
  }), e.type === "door" && o.push({
    name: "glazed",
    label: "Glazed",
    helper: "Lets sunlight through even when shut — a patio or French door",
    selector: { boolean: {} }
  }), o.push({
    name: "sunlight",
    label: "Lets sunlight in",
    helper: "Off makes it wall to the sun — for a solid door the plan draws open",
    selector: { boolean: {} }
  }), i === "swing" && nt(e) === "single" && o.push({
    name: "hinge",
    label: "Hinge",
    selector: P(b("left", "Left"), b("right", "Right"))
  }), i === "swing") {
    const s = ye(e);
    for (let l = 0; s > 1 && l < s; l++)
      o.push({
        name: `leafHinge${l + 1}`,
        label: `Hinge leaf ${l + 1}`,
        selector: P(b("", "Default"), b("left", "Left"), b("right", "Right"))
      });
  }
  if (i === "swing" && o.push({
    name: "opens",
    label: "Opens",
    selector: P(b("this", "This side"), b("other", "Other side"))
  }), i === "slide" && (r || o.push({
    name: "slide",
    label: "Slide",
    selector: P(b("left", "To left"), b("right", "To right"))
  }), o.push({
    name: "style",
    label: "Style",
    selector: P(
      b("single", "Single"),
      b("bypass", "Bypass (stack)"),
      b("biparting", "Biparting (into the walls)"),
      b("biparting-bypass", "Biparting (over fixed panels)"),
      b("converging", "Converging (both panels stack in the middle)")
    )
  })), o.push({
    name: "entity",
    label: "Entity",
    // Says locks are usable, because nothing else would: a lock is neither a
    // contact nor a cover, and its states are `locked` / `unlocked` rather
    // than anything that looks like open/closed (issue #176).
    helper: r ? "Contact, cover or lock. Drives the first leaf; type and motion follow its device class" : "Contact, cover or lock — a lock reads unlocked as open. Type and motion follow its device class",
    selector: { entity: { filter: [{ domain: pt }] } }
  }), r && e.entity && o.push({
    name: "secondaryEntity",
    label: "Second leaf",
    helper: "Its own sensor for the other leaf — leave empty to move both together",
    selector: { entity: { filter: [{ domain: pt }] } }
  }), i === "swing" && e.entity) {
    const s = ye(e);
    s >= 3 && o.push({
      name: "leaf3Entity",
      label: "Third leaf",
      helper: "Its own sensor — leave empty to follow the first leaf",
      selector: { entity: { filter: [{ domain: pt }] } }
    }), s >= 4 && o.push({
      name: "leaf4Entity",
      label: "Fourth leaf",
      helper: "Its own sensor — leave empty to follow the first leaf",
      selector: { entity: { filter: [{ domain: pt }] } }
    });
  }
  return o.push({
    name: "shutterEntity",
    label: "Shutter",
    helper: "External shutter over this opening — a cover, or a contact sensor",
    selector: { entity: { filter: [{ domain: ["cover", "binary_sensor"] }] } }
  }), e.shutterEntity && (o.push({
    name: "shutterStyle",
    label: "Shutter type",
    helper: "Hinged panels fold back against the wall; roll-up slats disappear upward",
    selector: P(b("swing", "Hinged (louvered panels)"), b("roll", "Roll-up (slats)"))
  }), bt(e) === "swing" && o.push({
    name: "shutterSide",
    label: "Shutter side",
    helper: "Which side of the wall the panels hang on",
    selector: P(b("far", "Away from the sash"), b("near", "Same side as the sash"))
  }), bt(e) === "swing" && o.push({
    name: "shutterSecondaryEntity",
    label: "Second shutter panel",
    helper: "Its own contact for the other panel — leave empty to fold both together",
    selector: { entity: { filter: [{ domain: ["binary_sensor", "cover"] }] } }
  }), o.push({
    name: "shutterInvert",
    label: "Invert shutter animation",
    selector: { boolean: {} }
  })), o.push({
    name: "invert",
    label: e.type === "door" ? "Invert door animation" : "Invert window animation",
    helper: e.entity ? void 0 : (
      // Only a swing door draws open with no sensor to ask
      // (openingDefaultOpen) — everything else, door or window, draws shut.
      e.type === "door" && j(e) === "swing" ? "No sensor bound — draws shut instead of open" : "No sensor bound — draws open instead of shut"
    ),
    selector: { boolean: {} }
  }), o.push(ht()), e.entity && (o.push({
    name: "showIcon",
    label: "Show icon",
    helper: j(e) === "roll" ? "A raised roll-up leaves only a line — this puts its state beside it, and opens its dialog when tapped" : "Shows this opening's state beside it, and opens its dialog when tapped",
    selector: { boolean: {} }
  }), e.showIcon && o.push({
    name: "icon",
    label: "Icon",
    helper: "Overrides the entity's own icon, which changes with its state",
    selector: { icon: {} }
  })), e.entity && e.shutterEntity && (o.push({
    name: "showShutterIcon",
    label: "Shutter icon",
    helper: "Shows the shutter's state beside the opening, and opens it when tapped",
    selector: { boolean: {} }
  }), (e.showShutterIcon ?? !0) && o.push({
    name: "shutterIcon",
    label: "Icon",
    helper: "Overrides the shutter entity's own icon, which changes with its state",
    selector: { icon: {} }
  }), o.push({
    name: "tapTarget",
    label: "Tap opens",
    helper: "The other one moves to press-and-hold. Opens the dialog; use Tap action below to move the shutter itself",
    selector: P(
      b("opening", e.type === "door" ? "The door" : "The window"),
      b("shutter", "The shutter")
    )
  })), (e.entity || e.shutterEntity) && o.push(
    {
      name: "tap_action",
      label: "Tap action",
      selector: {
        ui_action: {
          default_action: hu(e, "tap", t)?.config.action ?? "none"
        }
      }
    },
    {
      name: "hold_action",
      label: "Hold action",
      // With both bound, holding reaches whichever entity the tap does not.
      // With only one, there is nothing left for hold to open.
      helper: e.entity && e.shutterEntity ? "Opens the entity the tap doesn't" : void 0,
      selector: {
        ui_action: {
          default_action: e.entity && e.shutterEntity ? "more-info" : "none"
        }
      }
    },
    {
      name: "double_tap_action",
      label: "Double-tap action",
      selector: { ui_action: { default_action: "none" } }
    }
  ), {
    fields: o,
    data: {
      type: e.type,
      motion: i,
      length: e.length,
      hinge: e.flipH ? "right" : "left",
      opens: e.flipV ? "other" : "this",
      slide: e.flipH ? "right" : "left",
      style: n,
      sash: nt(e),
      entity: e.entity ?? "",
      secondaryEntity: e.secondaryEntity ?? "",
      leafHinge1: e.leafHinges?.[0] ?? "",
      leafHinge2: e.leafHinges?.[1] ?? "",
      leafHinge3: e.leafHinges?.[2] ?? "",
      leafHinge4: e.leafHinges?.[3] ?? "",
      leaf3Entity: e.extraEntities?.[0] ?? "",
      leaf4Entity: e.extraEntities?.[1] ?? "",
      glazed: so(e),
      sunlight: e.sunlight ?? !0,
      shutterEntity: e.shutterEntity ?? "",
      shutterSecondaryEntity: e.shutterSecondaryEntity ?? "",
      shutterStyle: bt(e),
      shutterSide: e.shutterFlipV ? "near" : "far",
      shutterInvert: e.shutterInvert ?? !1,
      showShutterIcon: e.showShutterIcon ?? !0,
      shutterIcon: e.shutterIcon ?? "",
      showIcon: e.showIcon ?? !1,
      icon: e.icon ?? "",
      tapTarget: e.tapTarget ?? "opening",
      invert: e.invert ?? !1,
      angle: e.angle,
      tap_action: e.tap_action,
      hold_action: e.hold_action,
      double_tap_action: e.double_tap_action
    },
    toPatch(s) {
      const l = {};
      for (const [a, c] of Object.entries(s))
        if (a === "shutterEntity")
          l.shutterEntity = c, c || (l.shutterStyle = void 0, l.shutterFlipV = void 0, l.shutterInvert = void 0, l.shutterActiveColor = void 0, l.shutterSecondaryEntity = void 0, l.tapTarget = void 0, l.showShutterIcon = void 0, l.shutterIcon = void 0);
        else if (a === "sunlight")
          l.sunlight = c ? void 0 : !1;
        else if (a === "glazed")
          l.glazed = e.type === "door" && c ? !0 : void 0;
        else if (a === "entity")
          l.entity = c, c || (l.showIcon = void 0, l.icon = void 0);
        else if (a === "shutterSide") l.shutterFlipV = c === "near" || void 0;
        else if (a === "shutterInvert") l.shutterInvert = c || void 0;
        else if (a === "tapTarget") l.tapTarget = c === "shutter" ? "shutter" : void 0;
        else if (a === "showShutterIcon") l.showShutterIcon = c ? void 0 : !1;
        else if (a === "showIcon")
          l.showIcon = c ? !0 : void 0, c || (l.icon = void 0);
        else if (a === "motion") {
          const h = c === "slide" || c === "roll" || c === "fixed" || c === "awning" ? c : void 0;
          l.motion = h, c !== "slide" && (l.sliderStyle = void 0), c !== "swing" && (l.sashSpan = void 0), c !== "swing" && (l.extraEntities = void 0), c !== "swing" && (l.leafHinges = void 0), hi({
            ...e,
            motion: h,
            sliderStyle: c === "slide" ? e.sliderStyle : void 0
          }) || (l.secondaryEntity = void 0);
        } else if (a === "sashSpan")
          l.sashSpan = typeof c == "number" && c < 1 ? c : void 0;
        else if (a === "sash") {
          l.sash = c === ui(e.type) ? void 0 : c;
          const h = ye({ ...e, sash: c, motion: "swing" });
          if (h < 2 && (l.secondaryEntity = void 0), h < 2 && (l.leafHinges = void 0), h < 3) l.extraEntities = void 0;
          else if (e.extraEntities && e.extraEntities.length > h - 2) {
            const d = e.extraEntities.slice(0, h - 2);
            l.extraEntities = d.some(Boolean) ? d : void 0;
          }
          h > 1 && (l.sashSpan = void 0);
        } else if (/^leafHinge[1-4]$/.test(a)) {
          const h = l.leafHinges ?? e.leafHinges, d = [0, 1, 2, 3].map((u) => h?.[u] ?? "");
          for (d[Number(a.slice(-1)) - 1] = c || ""; d.length && !d[d.length - 1]; ) d.pop();
          l.leafHinges = d.length ? d : void 0;
        } else if (a === "leaf3Entity" || a === "leaf4Entity") {
          const h = l.extraEntities ?? e.extraEntities, d = [0, 1].map((u) => h?.[u] ?? "");
          for (d[a === "leaf3Entity" ? 0 : 1] = c || ""; d.length && !d[d.length - 1]; ) d.pop();
          l.extraEntities = d.length ? d : void 0;
        } else a === "shutterStyle" ? (l.shutterStyle = c, c !== "swing" && (l.shutterSecondaryEntity = void 0)) : a === "hinge" || a === "slide" ? l.flipH = c === "right" || void 0 : a === "opens" ? l.flipV = c === "other" || void 0 : a === "style" ? (l.sliderStyle = c === "single" ? void 0 : c, to(c) || (l.secondaryEntity = void 0)) : a === "invert" ? l.invert = c || void 0 : l[a] = c;
      return l;
    }
  };
}
function Ui(e, t) {
  return e?.entities.length ? { entity: { include_entities: t && !e.entities.includes(t) ? [...e.entities, t] : e.entities } } : { entity: {} };
}
function Wi(e, t) {
  if (!e?.entities.length) return t;
  const n = `Only entities in ${e.name ? `the ${e.name} area` : "this area"} — turn off “Filter entities” on the area to see all`;
  return t ? `${t}. ${n}` : n;
}
function vt(e) {
  if ((e.display ?? "badge") === "ripple") return "none";
  const t = di(e);
  if (t !== "icon") return t;
  const i = e.iconAnimation ?? "auto";
  return i === "spin" || i === "pulse" ? i : i === "auto" ? Yr(e.entity) ?? "icon" : "icon";
}
function Ki(e) {
  return (e.display ?? "badge") !== "badge";
}
function yo(e, t) {
  const i = {
    badgeContent: e === "value" ? "value" : e === "none" ? "none" : "icon",
    // Touching the badge retires the `showIcon` boolean it replaced (issue
    // #106), so a migrated config carries one setting rather than two that
    // could later be edited into disagreeing. Configs nobody touches keep
    // working through badgeContentOf's fallback.
    showIcon: void 0,
    display: t ? e === "none" ? "ripple" : "iconRipple" : "badge"
  };
  return e !== "value" && e !== "none" && (i.iconAnimation = e === "icon" ? "none" : e), i;
}
function cp(e, t) {
  return {
    fields: [
      {
        name: "entity",
        label: "Entity",
        required: !0,
        helper: Wi(t),
        selector: Ui(t, e.entity)
      },
      {
        name: "attribute",
        label: "Attribute",
        helper: "Show this attribute instead of the state (e.g. current_temperature)",
        selector: { attribute: { entity_id: e.entity } }
      }
    ],
    data: { entity: e.entity ?? "", attribute: e.attribute ?? "" },
    toPatch: Ee
  };
}
function dp(e) {
  return {
    fields: [
      { name: "name", label: "Name", selector: { text: {} } },
      {
        name: "showName",
        label: "Show name",
        helper: "Adds the name to the label line",
        selector: { boolean: {} }
      }
    ],
    data: { name: e.name ?? "", showName: e.showName ?? !1 },
    toPatch: Ee
  };
}
function hp(e) {
  return {
    fields: [
      {
        name: "showState",
        label: "Show state",
        helper: "Adds this entity's own state to the label line",
        selector: { boolean: {} }
      }
    ],
    data: { showState: e.showState ?? e.kind === "sensor" },
    toPatch: Ee
  };
}
function up(e) {
  const t = [
    {
      name: "labelPosition",
      label: "Label position",
      helper: "Beside the badge instead of under it — a long reading then grows one way only",
      selector: P(b("below", "Below"), b("left", "Left"), b("right", "Right"))
    },
    {
      name: "labelSize",
      label: "Label size",
      selector: { number: { min: 8, max: 40, step: 1, mode: "slider", unit_of_measurement: "px" } }
    },
    {
      name: "disableLabelColor",
      label: "Disable label color",
      helper: "Keeps the text in its default color even if the icon changes color",
      selector: { boolean: {} }
    }
  ];
  return e.disableLabelColor && t.push({
    name: "useCustomLabelColor",
    label: "Own color",
    helper: "Override the theme default with a fixed custom color",
    selector: { boolean: {} }
  }), {
    fields: t,
    data: {
      labelPosition: Gr(e),
      labelSize: e.labelSize ?? Kr,
      disableLabelColor: e.disableLabelColor ?? !1,
      useCustomLabelColor: e.useCustomLabelColor ?? !1,
      labelCustomColor: e.labelCustomColor ?? ""
    },
    toPatch: (i) => {
      const n = { ...i }, r = n.disableLabelColor ?? e.disableLabelColor ?? !1, o = n.useCustomLabelColor ?? e.useCustomLabelColor ?? !1;
      return n.labelPosition === "below" && (n.labelPosition = void 0), n.disableLabelColor === !1 && (n.disableLabelColor = void 0), n.useCustomLabelColor === !1 && (n.useCustomLabelColor = void 0), r ? o || (n.labelCustomColor = void 0) : (n.useCustomLabelColor = void 0, n.labelCustomColor = void 0), n.labelCustomColor === "" && (n.labelCustomColor = void 0), n;
    }
  };
}
function pp(e, t) {
  const i = [
    {
      name: "badgeMode",
      label: "Badge shows",
      helper: "Animations play only while the entity is active. Value puts the reading in the badge, falling back to the icon when there is no number",
      selector: P(
        b("icon", "Icon, still"),
        b("spin", "Icon, spinning"),
        b("pulse", "Icon, pulsing"),
        b("value", "Value"),
        b("none", "Nothing")
      )
    }
  ], n = ke(e);
  return vt(e) === "value" && n.length && i.push({
    name: "badgeEntity",
    label: "Badge reads",
    helper: "Which of this device's readings the badge shows",
    selector: P(
      b("primary", t?.primaryLabel || e.entity || "Main entity"),
      ...n.map(
        (r, o) => b(
          String(o),
          t?.readingLabels?.[o] || r.entity || (r.attribute ? `${e.entity || "this device"} · ${r.attribute}` : `Reading ${o + 1}`)
        )
      )
    )
  }), i.push(
    {
      name: "size",
      label: "Size",
      selector: { number: { min: 16, max: 160, step: 2, mode: "slider", unit_of_measurement: "px" } }
    },
    ht()
  ), {
    fields: i,
    data: {
      badgeMode: vt(e),
      // The dropdown's values are strings, so the stored index (or the legacy
      // "secondary") is spelled the same way here; toPatch turns it back into
      // a number. Opens on what the badge is *actually* reading when nothing
      // is chosen, which is the whole point of badgeSource (issue #136).
      badgeEntity: String(Jr(e.badgeEntity) ?? t?.source ?? "primary"),
      size: e.size ?? Le,
      angle: e.angle ?? 0
    },
    // "Badge shows" is the editor's spelling of three config keys (issue
    // #127) — expand it back, carrying the ripple state off the item since
    // that control lives in another group now.
    toPatch: (r) => {
      let o = r;
      if ("badgeEntity" in o && typeof o.badgeEntity == "string" && o.badgeEntity !== "primary" && (o = { ...o, badgeEntity: Number(o.badgeEntity) }), !("badgeMode" in o)) return o;
      const { badgeMode: s, ...l } = o;
      return {
        ...l,
        ...yo(s ?? vt(e), Ki(e))
      };
    }
  };
}
function fp(e, t) {
  const i = Ki(e), n = Zr(e.entity, t), r = e.kind === "light" || e.entity?.startsWith("light.");
  if (!n && !r) return;
  const o = [];
  return n && (o.push({
    name: "ripple",
    label: "Ripple",
    // "Detected" rather than "the sensor is on": this is offered to a
    // device_tracker and a person too, and neither of those is a sensor.
    // It stays vague about *what* is detected because a vibration sensor
    // rings for a knock, not for presence (issue #202).
    helper: "Draws a pulsing ring while this device detects something",
    selector: { boolean: {} }
  }), i && (o.push({
    name: "rippleSize",
    label: "Ripple size",
    selector: {
      number: { min: 40, max: 400, step: 4, mode: "slider", unit_of_measurement: "px" }
    }
  }), o.push({
    name: "rippleDirection",
    label: "Ripple direction",
    selector: {
      number: { min: 0, max: 360, step: 1, mode: "slider", unit_of_measurement: "°" }
    }
  }), o.push({
    name: "rippleWidth",
    label: "Ripple width",
    selector: {
      number: { min: 0, max: 360, step: 1, mode: "slider", unit_of_measurement: "°" }
    }
  }))), r && (o.push({
    name: "glow",
    label: "Cast light",
    helper: "Pools the light's own color onto the plan; overlapping lights mix",
    selector: { boolean: {} }
  }), e.glow && o.push(
    {
      name: "glowRadius",
      label: "Light radius",
      selector: { number: { min: 20, max: 600, step: 10, mode: "slider" } }
    },
    {
      name: "glowColor",
      label: "Light color",
      helper: "Only for bulbs that can't report a color; others use their own",
      selector: { text: {} }
    }
  )), {
    fields: o,
    data: {
      ripple: i,
      rippleSize: e.rippleSize ?? Oi,
      rippleDirection: e.rippleDirection ?? Mi,
      rippleWidth: e.rippleWidth ?? Li,
      glow: e.glow ?? !1,
      glowRadius: e.glowRadius ?? Ft,
      glowColor: e.glowColor ?? ""
    },
    // "Ripple" is the other half of #127's three-key spelling — same expansion
    // as the badge group's, with the badge mode read off the item.
    toPatch: (s) => {
      if (!("ripple" in s)) return s;
      const { ripple: l, ...a } = s;
      return { ...a, ...yo(vt(e), !!l) };
    }
  };
}
function mp(e) {
  const t = [
    {
      name: "showOnlyWhenZoomed",
      label: "Only show when zoomed into area",
      helper: "Hidden on the full plan, and shown once the room it sits in is zoomed into",
      selector: { boolean: {} }
    },
    {
      name: "enableHideByEntity",
      label: "Hide by condition (Entire Object)",
      selector: { boolean: {} }
    }
  ];
  if (e.enableHideByEntity) {
    const i = e.hideEntity || e.entity;
    t.push(
      {
        name: "hideEntity",
        label: "Evaluation Entity (Optional)",
        helper: "Leave empty to use the main object entity",
        selector: { entity: {} }
      },
      {
        name: "hideAttribute",
        label: "Evaluation Attribute (Optional)",
        helper: "Leave empty to use the entity's state instead of an attribute",
        selector: { attribute: { entity_id: i } }
      },
      {
        name: "hideMode",
        label: "Condition Type",
        selector: { select: { mode: "dropdown", options: [{ value: "state", label: "State Match" }, { value: "threshold", label: "Numeric Threshold" }] } }
      },
      {
        name: "hideOperator",
        label: "Operator",
        selector: {
          select: {
            mode: "dropdown",
            options: e.hideMode === "threshold" ? [{ value: "<", label: "<" }, { value: "<=", label: "<=" }, { value: "==", label: "==" }, { value: "!=", label: "!=" }, { value: ">=", label: ">=" }, { value: ">", label: ">" }] : [{ value: "==", label: "==" }, { value: "!=", label: "!=" }]
          }
        }
      }
    ), e.hideMode === "threshold" ? t.push({
      name: "hideThreshold",
      label: "Threshold Value",
      selector: { number: { mode: "box", step: "any" } }
    }) : t.push({
      name: "hideState",
      label: "Hide State",
      helper: e.hideAttribute ? "Enter the exact attribute value that triggers the hide action" : "Select the state that triggers the hide action",
      selector: e.hideAttribute || !i ? { text: {} } : { state: { entity_id: i } }
    }), t.push({
      name: "hideInvert",
      label: "Invert condition",
      helper: "Hide when condition is NOT met",
      selector: { boolean: {} }
    });
  }
  if (t.push({
    name: "enableHideStateByEntity",
    label: "Hide State by condition",
    helper: "Hides only the state text below the icon based on a condition",
    selector: { boolean: {} }
  }), e.enableHideStateByEntity) {
    const i = e.hideStateEntity || e.entity;
    t.push(
      {
        name: "hideStateEntity",
        label: "State Eval. Entity (Optional)",
        helper: "Leave empty to use the main object entity",
        selector: { entity: {} }
      },
      {
        name: "hideStateAttribute",
        label: "State Eval. Attribute (Optional)",
        helper: "Leave empty to use the entity's state instead of an attribute",
        selector: { attribute: { entity_id: i } }
      },
      {
        name: "hideStateMode",
        label: "Condition Type",
        selector: { select: { mode: "dropdown", options: [{ value: "state", label: "State Match" }, { value: "threshold", label: "Numeric Threshold" }] } }
      },
      {
        name: "hideStateOperator",
        label: "Operator",
        selector: {
          select: {
            mode: "dropdown",
            options: e.hideStateMode === "threshold" ? [{ value: "<", label: "<" }, { value: "<=", label: "<=" }, { value: "==", label: "==" }, { value: "!=", label: "!=" }, { value: ">=", label: ">=" }, { value: ">", label: ">" }] : [{ value: "==", label: "==" }, { value: "!=", label: "!=" }]
          }
        }
      }
    ), e.hideStateMode === "threshold" ? t.push({
      name: "hideStateThreshold",
      label: "Threshold Value",
      selector: { number: { mode: "box", step: "any" } }
    }) : t.push({
      name: "hideStateMatch",
      label: "Hide State Match",
      helper: e.hideStateAttribute ? "Enter the exact attribute value that triggers hiding the text" : "Select the state that triggers hiding the text",
      selector: e.hideStateAttribute || !i ? { text: {} } : { state: { entity_id: i } }
    }), t.push({
      name: "hideStateInvert",
      label: "Invert condition",
      helper: "Hide text when condition is NOT met",
      selector: { boolean: {} }
    });
  }
  if (t.push({
    name: "enableHideBadgeByEntity",
    label: "Hide Badge by condition",
    helper: "Hides only the badge (icon/bubble) based on a condition",
    selector: { boolean: {} }
  }), e.enableHideBadgeByEntity) {
    const i = e.hideBadgeEntity || e.entity;
    t.push(
      {
        name: "hideBadgeEntity",
        label: "Badge Eval. Entity (Optional)",
        helper: "Leave empty to use the main object entity",
        selector: { entity: {} }
      },
      {
        name: "hideBadgeAttribute",
        label: "Badge Eval. Attribute (Optional)",
        helper: "Leave empty to use the entity's state instead of an attribute",
        selector: { attribute: { entity_id: i } }
      },
      {
        name: "hideBadgeMode",
        label: "Condition Type",
        selector: { select: { mode: "dropdown", options: [{ value: "state", label: "State Match" }, { value: "threshold", label: "Numeric Threshold" }] } }
      },
      {
        name: "hideBadgeOperator",
        label: "Operator",
        selector: {
          select: {
            mode: "dropdown",
            options: e.hideBadgeMode === "threshold" ? [{ value: "<", label: "<" }, { value: "<=", label: "<=" }, { value: "==", label: "==" }, { value: "!=", label: "!=" }, { value: ">=", label: ">=" }, { value: ">", label: ">" }] : [{ value: "==", label: "==" }, { value: "!=", label: "!=" }]
          }
        }
      }
    ), e.hideBadgeMode === "threshold" ? t.push({
      name: "hideBadgeThreshold",
      label: "Threshold Value",
      selector: { number: { mode: "box", step: "any" } }
    }) : t.push({
      name: "hideBadgeMatch",
      label: "Hide Badge Match",
      helper: e.hideBadgeAttribute ? "Enter the exact attribute value that triggers hiding the badge" : "Select the state that triggers hiding the badge",
      selector: e.hideBadgeAttribute || !i ? { text: {} } : { state: { entity_id: i } }
    }), t.push({
      name: "hideBadgeInvert",
      label: "Invert condition",
      helper: "Hide badge when condition is NOT met",
      selector: { boolean: {} }
    });
  }
  return {
    fields: t,
    data: {
      showOnlyWhenZoomed: e.showOnlyWhenZoomed ?? !1,
      enableHideByEntity: e.enableHideByEntity ?? !1,
      hideEntity: e.hideEntity ?? "",
      hideAttribute: e.hideAttribute ?? "",
      hideMode: e.hideMode ?? "state",
      hideState: e.hideState ?? "",
      hideOperator: e.hideOperator ?? "==",
      hideThreshold: e.hideThreshold ?? 0,
      hideInvert: e.hideInvert ?? !1,
      enableHideStateByEntity: e.enableHideStateByEntity ?? !1,
      hideStateEntity: e.hideStateEntity ?? "",
      hideStateAttribute: e.hideStateAttribute ?? "",
      hideStateMode: e.hideStateMode ?? "state",
      hideStateMatch: e.hideStateMatch ?? "",
      hideStateOperator: e.hideStateOperator ?? "==",
      hideStateThreshold: e.hideStateThreshold ?? 0,
      hideStateInvert: e.hideStateInvert ?? !1,
      enableHideBadgeByEntity: e.enableHideBadgeByEntity ?? !1,
      hideBadgeEntity: e.hideBadgeEntity ?? "",
      hideBadgeAttribute: e.hideBadgeAttribute ?? "",
      hideBadgeMode: e.hideBadgeMode ?? "state",
      hideBadgeMatch: e.hideBadgeMatch ?? "",
      hideBadgeOperator: e.hideBadgeOperator ?? "==",
      hideBadgeThreshold: e.hideBadgeThreshold ?? 0,
      hideBadgeInvert: e.hideBadgeInvert ?? !1
    },
    // Off is the default, so it leaves no key behind — an untouched device's
    // YAML stays as short as it was before this switch existed.
    //
    // Only when the user actually touched it, though. `_renderForm` diffs the
    // form against the event and passes on just the keys that changed, and
    // `_updateItem` merges with a spread — so a key that is merely *present*
    // and undefined overwrites what the config had. Writing it unconditionally
    // meant every one of this group's two dozen other fields silently switched
    // this one off. The sibling forms all prune inside a walk of
    // `Object.entries(patch)`, which has the same guard built in.
    toPatch: (i) => "showOnlyWhenZoomed" in i ? { ...i, showOnlyWhenZoomed: i.showOnlyWhenZoomed || void 0 } : i
  };
}
function gp(e) {
  return {
    fields: [
      {
        name: "hideWhenInactive",
        label: "Only when active",
        helper: "Hide on the card while the entity is off/idle (still editable here)",
        selector: { boolean: {} }
      },
      {
        name: "tap_action",
        label: "Tap action",
        selector: { ui_action: { default_action: qd(e.entity).action } }
      },
      { name: "hold_action", label: "Hold action", selector: { ui_action: { default_action: "none" } } },
      {
        name: "double_tap_action",
        label: "Double-tap action",
        selector: { ui_action: { default_action: "none" } }
      }
    ],
    data: {
      hideWhenInactive: e.hideWhenInactive ?? !1,
      tap_action: e.tap_action,
      hold_action: e.hold_action,
      double_tap_action: e.double_tap_action
    },
    toPatch: Ee
  };
}
function yp(e, t) {
  const i = [
    {
      name: "text",
      label: "Text",
      // Required only while nothing else fills the label. A text with no words
      // and no entity is an invisible element, which is what this guarded
      // against; with a reading bound the words are optional, and demanding
      // them for a label that is only ever a number would be asking for a
      // placeholder to delete.
      required: !e.entity,
      helper: e.entity ? "Shown in front of the reading — leave empty for the value alone" : void 0,
      selector: { text: {} }
    },
    {
      name: "entity",
      label: "Entity",
      helper: Wi(t, "Shows this entity's value, formatted as HA formats it"),
      selector: Ui(t, e.entity)
    }
  ];
  return e.entity && i.push({
    name: "attribute",
    label: "Attribute",
    helper: "Show this attribute instead of the state (e.g. current_temperature)",
    selector: { attribute: { entity_id: e.entity } }
  }), i.push(
    {
      name: "size",
      label: "Size",
      selector: { number: { min: 8, max: 200, mode: "slider", unit_of_measurement: "px" } }
    },
    ht()
  ), {
    fields: i,
    data: {
      text: e.text ?? "",
      entity: e.entity ?? "",
      attribute: e.attribute ?? "",
      size: e.size ?? mt,
      angle: e.angle ?? 0
    },
    toPatch: (n) => "entity" in n && !n.entity ? { ...n, attribute: void 0 } : n
  };
}
function bp(e, t, i = de) {
  const n = go(i);
  return {
    fields: [
      {
        name: "type",
        label: "Type",
        selector: { select: { mode: "dropdown", options: n.some((o) => o.id === e.type) ? n.map((o) => ({ value: o.id, label: o.name })) : [{ value: e.type, label: `${e.type} (missing)` }, ...n.map((o) => ({ value: o.id, label: o.name }))] } }
      },
      // L-shaped sectional only (#40): which side the chaise extends on,
      // facing the sofa from the front. Conditional, in the same shape
      // openingForm uses for its hinge / slide fields.
      ...e.type === "sectional" ? [
        {
          name: "hand",
          label: "Chaise side",
          helper: "Facing the sofa from the front",
          selector: P(b("right", "right"), b("left", "left"))
        }
      ] : [],
      { name: "w", label: "Width", required: !0, selector: { number: { min: 10, mode: "box" } } },
      { name: "h", label: "Height", required: !0, selector: { number: { min: 10, mode: "box" } } },
      ht(),
      // Optional entity that makes the drawing live (issue #82) — a soil
      // sensor on a plant, a contact sensor on a cabinet. Last, because most
      // furniture is decoration and never binds anything.
      {
        name: "entity",
        label: "Entity",
        helper: Wi(t, "Optional — lets the drawing change color with a sensor"),
        selector: Ui(t, e.entity)
      },
      // Clicking it changes floor (issue #121). Offered on any piece rather
      // than only on the built-in `stairs`, because a plan can draw its own
      // staircase and a rule keyed on one symbol id would leave those out.
      // Empty on everything by default, so it is a row and not a nag.
      {
        name: "goToFloor",
        label: "Go to floor",
        helper: "Clicking this piece changes floor — for a staircase",
        selector: P(b("", "Nothing"), b("up", "Up one floor"), b("down", "Down one floor"))
      }
    ],
    data: {
      type: e.type,
      ...e.type === "sectional" ? { hand: e.hand ?? "right" } : {},
      w: e.w,
      h: e.h,
      angle: e.angle ?? 0,
      entity: e.entity ?? "",
      goToFloor: e.goToFloor ?? ""
    },
    // "" is the empty option, and means the piece is ordinary furniture.
    toPatch: (o) => "goToFloor" in o && !o.goToFloor ? { ...o, goToFloor: void 0 } : o
  };
}
function _p(e) {
  return {
    fields: [
      { name: "w", label: "Width", required: !0, selector: { number: { min: 10, mode: "box" } } },
      { name: "h", label: "Height", required: !0, selector: { number: { min: 10, mode: "box" } } },
      { name: "x", label: "X", required: !0, selector: { number: { mode: "box" } } },
      { name: "y", label: "Y", required: !0, selector: { number: { mode: "box" } } },
      ht(),
      {
        name: "dotSize",
        label: "Dot size",
        selector: { number: { min: 6, max: 80, mode: "slider", unit_of_measurement: "px" } }
      }
    ],
    data: {
      w: e.w,
      h: e.h,
      x: Math.round(e.x),
      y: Math.round(e.y),
      angle: e.angle ?? 0,
      dotSize: e.dotSize ?? Ii
    },
    toPatch: Ee
  };
}
function vp(e, t = []) {
  return {
    fields: [{ name: "name", label: "Name", selector: t.length ? {
      select: {
        options: t.map((n) => ({ value: n, label: n })),
        custom_value: !0,
        mode: "dropdown",
        sort: !1
      }
    } : { text: {} } }],
    data: { name: e.name ?? "" },
    toPatch: Ee
  };
}
function xp(e) {
  return {
    fields: [
      { name: "showName", label: "Show name", selector: { boolean: {} } },
      // Only while the name renders — same rule the item form uses for its
      // label size.
      ...e.showName ?? !0 ? [
        {
          name: "labelSize",
          label: "Name size",
          selector: {
            number: { min: 8, max: 40, step: 1, mode: "slider", unit_of_measurement: "px" }
          }
        }
      ] : [],
      {
        name: "opacity",
        label: "Fill opacity",
        selector: { number: { min: 0, max: 1, step: 0.05, mode: "slider" } }
      },
      // How close tapping the room goes (issue #222). Only worth asking while
      // a tap still zooms: an area with its own `tap_action` has replaced the
      // zoom outright, and a number that does nothing is worse than no number.
      //
      // A toggle *and* a slider, rather than the slider alone resting at the
      // fit's ceiling. That earlier shape made "fit" and an explicit 4 the
      // same position, so a room whose fit is 1.15 — the ordinary case, and
      // the one this feature exists for — could not be told to zoom to 4 at
      // all. "Fit" is not a number on this scale; it is the absence of one,
      // and it needs its own control to say so.
      ...e.tap_action ? [] : [
        {
          name: "fitZoom",
          label: "Fit the room to the card",
          helper: "Off lets you set how close a tap goes",
          selector: { boolean: {} }
        },
        ...e.zoom === void 0 ? [] : [
          {
            name: "zoom",
            label: "Zoom level",
            helper: "How close a tap goes",
            selector: {
              number: {
                min: 1,
                max: Id,
                step: 0.5,
                mode: "slider"
              }
            }
          }
        ]
      ],
      // Optional entity that makes the room itself live (issue #6) — a presence
      // sensor that lights the room while it is occupied. Last, because most
      // areas are just outlines and never bind anything.
      {
        name: "entity",
        label: "Entity",
        helper: "Optional — lets the room fill change color with a sensor",
        selector: { entity: {} }
      },
      // Only meaningful once something drives the colour. Offered here rather
      // than in the editor's colour rows because both are plain selectors, and
      // "Active opacity" belongs beside "Fill opacity".
      ...e.entity ? [
        {
          name: "activeOpacity",
          label: "Active opacity",
          helper: "Fill opacity while the entity resolves a color",
          selector: { number: { min: 0, max: 1, step: 0.05, mode: "slider" } }
        },
        {
          name: "highlight",
          label: "Highlight",
          helper: "Border only outlines the room without tinting what's inside",
          selector: P(
            b("fill", "Fill"),
            b("border", "Border only"),
            b("both", "Fill and border")
          )
        }
      ] : [],
      // Actions on the room itself (issue #181). Tap already does something —
      // it zooms — so its default is named here rather than left blank: the
      // dropdown says "Zoom to room", which is what leaving it alone gives
      // you, on the same principle as the opening's "Tap opens".
      {
        name: "tap_action",
        label: "Tap action",
        helper: "Replaces the zoom. Put an action on hold or double-tap to keep both",
        selector: { ui_action: { default_action: "none" } }
      },
      { name: "hold_action", label: "Hold action", selector: { ui_action: { default_action: "none" } } },
      {
        name: "double_tap_action",
        label: "Double-tap action",
        selector: { ui_action: { default_action: "none" } }
      }
    ],
    data: {
      showName: e.showName ?? !0,
      labelSize: e.labelSize ?? Od,
      opacity: e.opacity ?? oi,
      entity: e.entity ?? "",
      activeOpacity: e.activeOpacity ?? e.opacity ?? oi,
      highlight: e.highlight ?? "fill",
      // "Fit" is the absence of a number, so it gets its own boolean; the
      // slider only appears once that is off, and then always shows a real
      // stored value.
      fitZoom: e.zoom === void 0,
      zoom: e.zoom ?? vn,
      tap_action: e.tap_action,
      hold_action: e.hold_action,
      double_tap_action: e.double_tap_action
    },
    toPatch: (t) => {
      let i = t;
      if ("highlight" in i && i.highlight === "fill" && (i = { ...i, highlight: void 0 }), "fitZoom" in i) {
        const { fitZoom: n, ...r } = i;
        i = { ...r, zoom: n ? void 0 : vn };
      }
      return i;
    }
  };
}
function wp(e) {
  const t = (i, n) => ({
    name: i,
    label: n,
    required: !0,
    selector: { number: { mode: "box" } }
  });
  return {
    fields: [
      t("x1", "Start X"),
      t("y1", "Start Y"),
      t("x2", "End X"),
      t("y2", "End Y"),
      {
        name: "thickness",
        label: "Thickness",
        // Capped at MAX_SKIN_WALL_WIDTH, not a rounder number: past that a
        // wall stops being fully cleared by its own door or window (the
        // doorway mask's cut is sized off the shared WALL_THICKNESS
        // constant, not per-wall — see render.ts's wallThickness).
        selector: {
          number: { min: 2, max: Rr, step: 1, mode: "slider", unit_of_measurement: "px" }
        }
      }
    ],
    data: {
      x1: Math.round(e.x1),
      y1: Math.round(e.y1),
      x2: Math.round(e.x2),
      y2: Math.round(e.y2),
      thickness: e.thickness ?? te
    },
    // Keep the default out of the YAML so untouched walls stay terse.
    toPatch: (i) => "thickness" in i && i.thickness === te ? { ...i, thickness: void 0 } : i
  };
}
function $p(e) {
  return {
    fields: [
      { name: "title", label: "Title", selector: { text: {} } },
      { name: "width", label: "Canvas width", required: !0, selector: { number: { min: 1, mode: "box" } } },
      { name: "height", label: "Canvas height", required: !0, selector: { number: { min: 1, mode: "box" } } },
      {
        name: "grid",
        label: "Grid size",
        required: !0,
        helper: `Gap between grid lines, in canvas units (canvas is ${e.width}×${e.height}). Smaller = finer grid.`,
        selector: { number: { min: 1, mode: "box" } }
      }
    ],
    data: { title: e.title ?? "", width: e.width, height: e.height, grid: e.grid ?? Pi },
    toPatch: Ee
  };
}
function kp(e) {
  return {
    fields: [
      {
        name: "pressEffect",
        label: "Press effect",
        helper: "Feedback when a device is pressed. Only devices that do something respond",
        selector: P(
          b("scale", "Press in"),
          b("ripple", "Ink ripple"),
          b("flash", "Flash"),
          b("none", "None")
        )
      }
    ],
    data: { pressEffect: Kh(e) },
    // The default stays out of the YAML, as the skin's does.
    toPatch: (t) => "pressEffect" in t && t.pressEffect === Lr ? { ...t, pressEffect: void 0 } : t
  };
}
function Sp(e) {
  const t = e.historyReplay?.enabled ?? !1;
  return {
    fields: [
      {
        name: "historyReplayEnabled",
        label: "Enable history replay",
        helper: "Shows replay controls and loads mapped-entity history from Home Assistant",
        selector: { boolean: {} }
      }
    ],
    data: { historyReplayEnabled: t },
    toPatch: (i) => "historyReplayEnabled" in i ? i.historyReplayEnabled ? {
      historyReplay: {
        enabled: !0,
        lookbackSeconds: e.historyReplay?.lookbackSeconds,
        defaultSpeed: e.historyReplay?.defaultSpeed
      }
    } : { historyReplay: void 0 } : {}
  };
}
function Ap(e) {
  const t = zr(e.skin) ?? $t[0];
  return {
    fields: [
      {
        name: "skin",
        label: "Skin",
        helper: t.description,
        selector: P(...$t.map((i) => b(i.id, i.label)))
      }
    ],
    // An id we don't ship reads back as Default, matching what it renders as.
    data: { skin: t.id },
    toPatch: (i) => (
      // Default is the absence of a skin, so it stays out of the YAML.
      "skin" in i && i.skin === Fi ? { ...i, skin: void 0 } : i
    )
  };
}
function Ep(e) {
  return {
    fields: [
      {
        name: "rotation",
        label: "Rotate display",
        helper: "Rotates the live card only — editing stays as drawn",
        selector: P(b("0", "0°"), b("90", "90°"), b("180", "180°"), b("270", "270°"))
      },
      // Per-orientation overrides (issue #237). Two dropdowns with a "same as
      // above" default rather than a switch plus two angles: the switch would
      // be a third control whose only job is to say whether the other two
      // count, and "same as above" says that per orientation and for free.
      {
        name: "rotationPortrait",
        label: "…on a portrait screen",
        helper: "Overrides the angle above while the screen is taller than it is wide",
        selector: P(
          b("", "Same as above"),
          b("0", "0°"),
          b("90", "90°"),
          b("180", "180°"),
          b("270", "270°")
        )
      },
      {
        name: "rotationLandscape",
        label: "…on a landscape screen",
        helper: "Overrides the angle above while the screen is wider than it is tall",
        selector: P(
          b("", "Same as above"),
          b("0", "0°"),
          b("90", "90°"),
          b("180", "180°"),
          b("270", "270°")
        )
      },
      {
        name: "overlayScale",
        label: "Badge & label size",
        // Canvas units lead because they are what a plan wants and what a new
        // plan is created with; fixed pixels are what an older plan is still
        // laid out in, and the right answer for a card shown bigger than its
        // canvas or a wall tablet that wants a px floor under its text.
        helper: `Canvas units scale badges and labels with the drawing. Fixed pixels keep their size whatever width the card gets — suits a card rendered larger than its ${e.width}-wide canvas, or a wall tablet`,
        selector: P(b("plan", "Canvas units"), b("fixed", "Fixed pixels"))
      },
      {
        name: "compactHeader",
        label: "Compact header",
        // Says what it costs as well as what it saves — the title lands on the
        // drawing, and on a plan that fills the card that is a real trade.
        helper: "Draws the title inside the plan and the floor buttons in a row, instead of spending a header row on them",
        selector: { boolean: {} }
      },
      {
        name: "zoomedOverlayScale",
        label: "Zoomed badge size",
        helper: "Badges, labels and text while zoomed in to a room, as a multiple of their size at full plan. 1 keeps them the same",
        selector: { number: { min: 0.5, max: 3, step: 0.1, mode: "slider" } }
      },
      {
        name: "offlineStyle",
        label: "Offline devices",
        helper: "How a device is drawn when its entity is unavailable or missing",
        selector: P(
          b("dim", "Dimmed"),
          b("strike", "Dimmed and crossed out"),
          b("none", "No different")
        )
      }
    ],
    data: {
      rotation: String(Vt(e.rotation)),
      // "" is "same as above" — the absence of an override, not an angle.
      // `== null` for the same reason resolvePlanRotation uses it: a key
      // written with no value (`rotationPortrait:`) parses to `null`, and
      // reading that as an angle would show 0° here — then write it into the
      // YAML as a real override the moment this panel is saved, turning a
      // stray empty key into an instruction the plan never had.
      rotationPortrait: e.rotationPortrait == null ? "" : String(Vt(e.rotationPortrait)),
      rotationLandscape: e.rotationLandscape == null ? "" : String(Vt(e.rotationLandscape)),
      overlayScale: Vr(e.overlayScale),
      compactHeader: e.compactHeader ?? !1,
      zoomedOverlayScale: e.zoomedOverlayScale ?? xn,
      offlineStyle: qh(e)
    },
    toPatch: (t) => {
      let i = t;
      "rotation" in i && (i = { ...i, rotation: i.rotation === "0" ? void 0 : Number(i.rotation) });
      for (const n of ["rotationPortrait", "rotationLandscape"])
        n in i && (i = { ...i, [n]: i[n] === "" ? void 0 : Number(i[n]) });
      return "compactHeader" in i && !i.compactHeader && (i = { ...i, compactHeader: void 0 }), "offlineStyle" in i && i.offlineStyle === Pr && (i = { ...i, offlineStyle: void 0 }), "zoomedOverlayScale" in i && i.zoomedOverlayScale === xn && (i = { ...i, zoomedOverlayScale: void 0 }), i;
    }
  };
}
function Cp(e) {
  return {
    fields: [
      {
        name: "showDeadSpaces",
        label: "Mark dead spaces",
        helper: "Hatches any space the walls close off that no door or window opens onto",
        selector: { boolean: {} }
      }
    ],
    data: { showDeadSpaces: e.showDeadSpaces ?? !1 },
    // Off is the default, so it stays out of the YAML until switched on.
    toPatch: (t) => "showDeadSpaces" in t && !t.showDeadSpaces ? { ...t, showDeadSpaces: void 0 } : t
  };
}
function Tp(e) {
  const t = [
    {
      name: "sunDimming",
      label: "Follow the sun",
      helper: "Dims the plan at night, using your Home Assistant's own sunrise and sunset",
      selector: { boolean: {} }
    }
  ];
  return e.sunDimming && t.push(
    {
      name: "sunBrightnessMin",
      label: "Night brightness",
      selector: { number: { min: 0, max: 1, step: 0.05, mode: "slider" } }
    },
    {
      name: "sunBrightnessMax",
      label: "Day brightness",
      selector: { number: { min: 0, max: 1, step: 0.05, mode: "slider" } }
    }
  ), {
    fields: t,
    data: {
      sunDimming: e.sunDimming ?? !1,
      sunBrightnessMin: e.sunBrightnessMin ?? Cd,
      sunBrightnessMax: e.sunBrightnessMax ?? Td
    },
    // Off is the default, so keep the whole feature out of the YAML until it
    // is switched on — including the two sliders it drags along with it.
    toPatch: (i) => "sunDimming" in i && !i.sunDimming ? { ...i, sunDimming: void 0, sunBrightnessMin: void 0, sunBrightnessMax: void 0 } : i
  };
}
function Ip(e) {
  const t = [
    {
      name: "sunlight",
      label: "Let the sun in",
      helper: "Light through every window and open door; the rooms it never reaches go a shade darker",
      selector: { boolean: {} }
    }
  ];
  return e.sunlight && (t.push(
    {
      name: "north",
      label: "North",
      helper: "Which way north points on this plan, so the sun angle describes the house",
      selector: {
        number: { min: 0, max: 359, step: 1, mode: "slider", unit_of_measurement: "°" }
      }
    },
    {
      name: "sunShade",
      label: "Shade the rest",
      helper: "Darkens everywhere the light does not reach. Off shows the patches alone",
      selector: { boolean: {} }
    },
    {
      name: "sunReach",
      label: "Reach",
      helper: "How far a patch carries before it fades out, as a share of the plan's shorter side",
      selector: {
        number: { min: 0.05, max: 1, step: 0.01, mode: "slider" }
      }
    },
    {
      name: "sunFollows",
      label: "Follow the real sun",
      helper: "Swings through the day and goes out at night. Off keeps the light where you put it, always on",
      selector: { boolean: {} }
    }
  ), typeof e.sunBearing == "number" && t.push({
    name: "sunBearing",
    label: "Sun from",
    helper: "Compass bearing of the light: 0 = north, 90 = east, 180 = south",
    selector: {
      number: { min: 0, max: 359, step: 5, mode: "slider", unit_of_measurement: "°" }
    }
  })), {
    fields: t,
    data: {
      sunlight: e.sunlight ?? !1,
      sunShade: e.sunShade ?? !0,
      north: e.north ?? 0,
      sunReach: e.sunReach ?? Un,
      sunFollows: typeof e.sunBearing != "number",
      sunBearing: e.sunBearing ?? Bn
    },
    toPatch: (i) => {
      const n = { ...i };
      return "sunlight" in n && !n.sunlight ? {
        ...n,
        sunlight: void 0,
        north: void 0,
        sunBearing: void 0,
        sunReach: void 0,
        sunShade: void 0,
        sunlightColor: void 0,
        sunShadeColor: void 0
      } : ("sunFollows" in n && (n.sunBearing = n.sunFollows ? void 0 : e.sunBearing ?? Bn, delete n.sunFollows), "north" in n && !n.north && (n.north = void 0), "sunReach" in n && n.sunReach === Un && (n.sunReach = void 0), "sunShade" in n && n.sunShade && (n.sunShade = void 0), n);
    }
  };
}
function Op(e) {
  const t = [
    { name: "image", label: "Bg image", helper: "/local/floorplan.png or URL", selector: { text: {} } }
  ];
  return e.image && (t.push({
    name: "imageFit",
    label: "Image fit",
    helper: "Per floor, so scans of different resolutions can each fit properly",
    selector: P(
      b("stretch", "Stretch to canvas (may distort)"),
      b("contain", "Fit inside (keep proportions)"),
      b("cover", "Fill canvas (keep proportions, crop)")
    )
  }), t.push({
    name: "imageOpacity",
    label: "Image opacity",
    selector: { number: { min: 0, max: 1, step: 0.05, mode: "slider" } }
  })), {
    fields: t,
    data: {
      image: e.image ?? "",
      imageFit: e.imageFit ?? "stretch",
      imageOpacity: e.imageOpacity ?? 1
    },
    // "stretch" is the default, so keep it out of the YAML.
    toPatch: (i) => "imageFit" in i && i.imageFit === "stretch" ? { ...i, imageFit: void 0 } : i
  };
}
var Mp = Object.defineProperty, Lp = Object.getOwnPropertyDescriptor, E = (e, t, i, n) => {
  for (var r = n > 1 ? void 0 : n ? Lp(t, i) : t, o = e.length - 1, s; o >= 0; o--)
    (s = e[o]) && (r = (n ? s(t, i, r) : s(r)) || r);
  return n && r && Mp(t, i, r), r;
};
const Pp = (e) => e.label, Fp = (e) => e.helper, Xt = {
  select: { icon: "mdi:cursor-default", label: "Select" },
  wall: { icon: "mdi:wall", label: "Wall" },
  door: { icon: "mdi:door", label: "Door" },
  window: { icon: "mdi:window-closed-variant", label: "Window" },
  tracker: { icon: "mdi:crosshairs-gps", label: "Tracker" },
  area: { icon: "mdi:vector-polygon", label: "Area" }
}, Np = {
  wall: "mdi:wall",
  opening: "mdi:door",
  item: "mdi:lightbulb-outline",
  text: "mdi:format-text",
  furniture: "mdi:sofa-outline",
  tracker: "mdi:crosshairs-gps",
  area: "mdi:floor-plan"
}, tr = 35, ir = 12, Rp = 8, Dp = 2e3, zp = 10;
function nr(e) {
  return e.some((t) => {
    const i = t, n = i.tagName?.toLowerCase();
    return n === "input" || n === "textarea" || n === "select" || n === "ha-form" || n === "ha-entity-picker" || n === "ha-icon-picker" || i.isContentEditable === !0;
  });
}
let $ = class extends ge {
  constructor() {
    super(...arguments), this._wallMaskId = `fp-edit-wall-mask-${$._nextWallMaskId++}`, this.panelMode = !1, this.panelError = "", this._watchedEntities = /* @__PURE__ */ new Set(), this._tool = "select", this._selection = [], this._draft = null, this._draftTracker = null, this._areaShape = "polygon", this._draftArea = null, this._areaHover = null, this._freeWalls = !1, this._defaultOpeningLength = 60, this._marquee = null, this._history = [], this._future = [], this._zoom = 1, this._floorMenuOpen = !1, this._addMenuOpen = !1, this._addQuery = "", this._symbolDraft = "", this._symbolError = "", this._paletteError = "", this._projectOpen = !1, this._openGroups = /* @__PURE__ */ new Set(), this._fullscreen = !1, this._applyState = "idle", this._applyError = "", this._applyResetTimer = null, this._drag = null, this._dragMoves = new Qu(Xu, (e) => {
      this._drag && this._applyDrag(e);
    }), this._dragDirty = !1, this._pickAnchor = null, this._hideLabels = !1, this._pinchPts = /* @__PURE__ */ new Map(), this._pinch = null, this._gesturePointer = null, this._marqueeAdd = !1, this._clipboard = null, this._onKeyDown = (e) => this._handleKeyDown(e), this._onHostKeyDown = (e) => {
      e.key !== "Escape" || !this._fullscreen || nr(e.composedPath()) && (e.preventDefault(), e.stopPropagation(), this._canvasWrap?.focus({ preventScroll: !0 }));
    }, this._onFocusIn = (e) => {
      this._fullscreen && !this.panelMode && !e.composedPath().includes(this) && (this._fullscreen = !1);
    }, this._preventGesture = (e) => e.preventDefault(), this._onWrapPointerDown = (e) => {
      if (e.pointerType !== "touch" || (this._pinchPts.set(e.pointerId, { x: e.clientX, y: e.clientY }), this._pinchPts.size !== 2)) return;
      this._cancelGesture();
      const t = this._canvasWrap, i = t?.getBoundingClientRect(), [n, r] = [...this._pinchPts.values()];
      this._pinch = {
        d0: Math.max(Math.hypot(r.x - n.x, r.y - n.y), 1),
        z0: this._zoom,
        cx: (n.x + r.x) / 2 - (i?.left ?? 0) + (t?.scrollLeft ?? 0),
        cy: (n.y + r.y) / 2 - (i?.top ?? 0) + (t?.scrollTop ?? 0)
      }, e.stopPropagation();
    }, this._onWrapPointerMove = (e) => {
      if (!this._pinch || !this._pinchPts.has(e.pointerId) || (this._pinchPts.set(e.pointerId, { x: e.clientX, y: e.clientY }), this._pinchPts.size < 2)) return;
      e.preventDefault(), e.stopPropagation();
      const [t, i] = [...this._pinchPts.values()], n = this._pinch;
      this._setZoom(n.z0 * (Math.hypot(i.x - t.x, i.y - t.y) / n.d0)), this.updateComplete.then(() => {
        const r = this._canvasWrap;
        if (!r || this._pinch !== n) return;
        const o = r.getBoundingClientRect(), s = this._zoom / n.z0;
        r.scrollLeft = n.cx * s - ((t.x + i.x) / 2 - o.left), r.scrollTop = n.cy * s - ((t.y + i.y) / 2 - o.top);
      });
    }, this._onWrapPointerEnd = (e) => {
      e.pointerType === "touch" && (this._pinchPts.delete(e.pointerId), this._pinchPts.size < 2 && (this._pinch = null));
    }, this._guides = [], this._liveEditKey = null, this._ctx = null, this._onContextMenu = (e) => {
      e.preventDefault(), this._tool === "select" && (this._ctx = { x: e.clientX, y: e.clientY });
    }, this._onEditorPointerDown = () => {
      this._liveEditKey = null;
    }, this._gridCache = null, this._apply = async () => {
      if (this._applyState === "saving") return;
      this._applyResetTimer !== null && clearTimeout(this._applyResetTimer), this._applyState = "saving", this._applyError = "", await this.updateComplete, await new Promise((t) => setTimeout(t, 0));
      const e = await ip(this);
      if (!e.ok) {
        this._applyState = "idle", this._applyError = e.error;
        return;
      }
      this._applyState = "saved", this._applyResetTimer = setTimeout(() => {
        this._applyResetTimer = null, this._applyState = "idle";
      }, Dp);
    }, this._addSymbol = () => {
      let e;
      try {
        e = JSON.parse(this._symbolDraft);
      } catch (n) {
        this._symbolError = `Not valid JSON — ${n.message}`;
        return;
      }
      const t = [], i = Lt(e, void 0, t);
      if (!i) {
        this._symbolError = t[0] ?? "Not a usable symbol.";
        return;
      }
      this._patchConfig({ symbols: { ...this._config.symbols ?? {}, [i.id]: e } }), this._symbolDraft = "", this._symbolError = "";
    };
  }
  willUpdate() {
    this.panelMode && !this._fullscreen && (this._fullscreen = !0);
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("keydown", this._onKeyDown, !0), this.addEventListener("keydown", this._onHostKeyDown), window.addEventListener("focusin", this._onFocusIn);
  }
  disconnectedCallback() {
    window.removeEventListener("keydown", this._onKeyDown, !0), this.removeEventListener("keydown", this._onHostKeyDown), window.removeEventListener("focusin", this._onFocusIn), this._applyResetTimer !== null && clearTimeout(this._applyResetTimer), this._dragMoves.cancel(), this._flushDrag(), this._drag = null, this._gesturePointer = null, this._resetPinch(), super.disconnectedCallback();
  }
  setConfig(e) {
    const t = { ...Hd(e.type || "custom:easy-floorplan-card"), ...e }, i = Nr(t).map((n) => structuredClone(n));
    this._config = {
      ...t,
      floors: i,
      walls: [],
      openings: [],
      items: [],
      texts: [],
      furniture: [],
      trackers: []
    }, (!this._activeFloorId || !i.some((n) => n.id === this._activeFloorId)) && (this._activeFloorId = t.defaultFloor && i.some((n) => n.id === t.defaultFloor) ? t.defaultFloor : i[0].id), this._lastEmitted && e !== this._lastEmitted && !li(e, this._lastEmitted) && (this._history = [], this._future = [], this._liveEditKey = null), this._watchedEntities = Je(this._config);
  }
  /**
   * HA replaces `hass` on every state change in the instance; the editor's
   * render is expensive (full SVG + panels). Skip ticks that can't change
   * anything we draw. Entity pickers keep the `hass` they last rendered with —
   * acceptable, the registry data they browse changes rarely.
   */
  shouldUpdate(e) {
    if (!(e.size === 1 && e.has("hass"))) return !0;
    const t = e.get("hass");
    if (!t || !this.hass) return !0;
    const i = (n) => n.floors;
    return i(t) !== i(this.hass) ? !0 : sh(t, this.hass, this._watchedEntities);
  }
  // ---- active floor access -----------------------------------------------
  _floor() {
    const e = this._config.floors ?? [];
    return e.find((t) => t.id === this._activeFloorId) ?? e[0];
  }
  /**
   * The shipped symbol library with this config's own `symbols:` merged over
   * it (issue #90). Memoized on the config's identity inside `symbolCatalog`,
   * so calling it per cell in the picker costs one lookup.
   */
  _symbols() {
    return xd(this._config.symbols);
  }
  /** Discrete change to the active floor's elements (snapshots for undo). */
  _commitFloor(e) {
    this._commit({ ...this._config, floors: this._patchFloors(e) });
  }
  /** Live change to the active floor's elements (no history snapshot — for dragging). */
  _emitFloor(e) {
    const t = { ...this._config, floors: this._patchFloors(e) };
    if (this._drag) {
      this._config = t, this._watchedEntities = Je(t), this._dragDirty = !0;
      return;
    }
    this._emit(t);
  }
  /** Hand the host what a drag accumulated — once, on release. */
  _flushDrag() {
    this._dragDirty && (this._dragDirty = !1, this._emit(this._config));
  }
  _patchFloors(e) {
    const t = this._config.floors ?? [], i = t.find((n) => n.id === this._activeFloorId) ?? t[0];
    return t.map((n) => i && n.id === i.id ? { ...n, ...e } : n);
  }
  firstUpdated() {
    this._ensureHaComponents();
    for (const t of [
      "ha-form",
      "ha-entity-picker",
      "ha-entity-attribute-picker",
      "ha-icon-picker",
      "ha-combo-box"
    ])
      customElements.get(t) || customElements.whenDefined(t).then(() => this.requestUpdate());
    const e = this._canvasWrap;
    if (e) {
      e.addEventListener("pointerdown", this._onWrapPointerDown, { capture: !0 }), e.addEventListener("pointermove", this._onWrapPointerMove, { capture: !0 }), e.addEventListener("pointerup", this._onWrapPointerEnd, { capture: !0 }), e.addEventListener("pointercancel", this._onWrapPointerEnd, { capture: !0 });
      for (const t of ["gesturestart", "gesturechange", "gestureend"])
        e.addEventListener(t, this._preventGesture);
    }
  }
  /**
   * Defensive pinch-state reset (review feedback on #57). The listeners
   * themselves stay attached on purpose: they live on an element inside our
   * own shadow root (no leak — they die with the instance), and HA's dialog
   * reparents the editor, which fires disconnected/connected without a second
   * firstUpdated — removing them here would permanently kill pinch after a
   * reparent. Clearing the *points* is what matters: a pointerup lost to the
   * reparent would leave a stale entry behind, and the next single tap would
   * read as a phantom second finger.
   */
  _resetPinch() {
    this._pinchPts.clear(), this._pinch = null;
  }
  /**
   * Promote the expanded editor into the top layer. `position: fixed` alone is
   * not enough: HA's edit dialog puts a `transform` on its surface to offset
   * the safe areas, and any transform makes that surface the containing block
   * for fixed descendants — so a "full-viewport" overlay would fill the narrow
   * dialog instead. A popover escapes it. Collapsing drops the attribute, which
   * hides the popover on its own. Browsers without the API keep the fixed
   * fallback, which is already correct on the mobile dialog (transform: none).
   */
  updated() {
    if (!this._fullscreen || this.panelMode) return;
    const e = this._editorEl;
    if (!(!e?.isConnected || typeof e.showPopover != "function") && !e.matches(":popover-open"))
      try {
        e.showPopover();
      } catch {
      }
  }
  /**
   * `ha-form` and the pickers are only defined once HA loads an editor that
   * imports them. The button-card editor statically imports ha-form (and the
   * ui_action selector chain); the entities editor defines ha-entity-picker
   * for the custom tracker rows. Every selector rendered by ha-form
   * lazy-loads its own picker after that.
   */
  async _ensureHaComponents() {
    if (customElements.get("ha-form") && customElements.get("ha-entity-picker")) return;
    const e = await window.loadCardHelpers?.();
    if (e) {
      for (const t of [{ type: "button" }, { type: "entities", entities: [] }])
        try {
          await (await e.createCardElement(t))?.constructor?.getConfigElement?.();
        } catch {
        }
      this.requestUpdate();
    }
  }
  get grid() {
    return this._config.grid ?? Pi;
  }
  /**
   * Resolved placement snap step. `snap` is tri-state in the config: unset
   * means "follow the grid" (the default behaviour), `0` is free placement,
   * any other number is a custom step. See {@link resolveSnap}.
   */
  get _resolvedSnap() {
    return Fd(this._config.snap, this.grid);
  }
  /** Which radio option the panel's "Snap to" control shows as active. */
  get _snapMode() {
    const e = this._config.snap;
    return e == null ? "grid" : e === 0 ? "off" : "custom";
  }
  _setSnapMode(e) {
    if (e === "grid")
      this._patchConfig({ snap: void 0 });
    else if (e === "off")
      this._patchConfig({ snap: 0 });
    else {
      const t = this._config.snap;
      this._patchConfig({
        snap: t && t > 0 ? t : Kt(An, this.grid)
      });
    }
  }
  /** Grid update plus a custom-snap rescale so its percentage of the grid is preserved. */
  _gridPatch(e) {
    const t = { grid: e };
    if (this._snapMode === "custom") {
      const i = En(this._config.snap, this.grid);
      t.snap = Kt(i, e);
    }
    return t;
  }
  _setGuides(e) {
    JSON.stringify(e) !== JSON.stringify(this._guides) && (this._guides = e);
  }
  /** Snap to the step, but pull onto the x/y of a nearby wall end or room corner and remember the guide lines. */
  _alignedSnap(e, t, i) {
    const n = this._floor();
    let r = this._snap(e), o = this._snap(t);
    if (this._resolvedSnap <= 0)
      return this._setGuides([]), { x: r, y: o };
    const s = [];
    for (const h of n.walls) s.push({ x: h.x1, y: h.y1 }, { x: h.x2, y: h.y2 });
    for (const h of n.areas ?? []) for (const d of h.points) s.push(d);
    const l = [];
    let a = ir, c = ir;
    for (const h of s)
      i?.(h) || (Math.abs(h.x - e) <= a && (a = Math.abs(h.x - e), r = h.x, l[0] = { axis: "x", value: h.x }), Math.abs(h.y - t) <= c && (c = Math.abs(h.y - t), o = h.y, l[1] = { axis: "y", value: h.y }));
    return this._setGuides(l.filter(Boolean)), { x: r, y: o };
  }
  _snap(e) {
    const t = this._resolvedSnap;
    return t > 0 ? Math.round(e / t) * t : e;
  }
  _toVirtual(e, t = !0) {
    const n = this._svg.getScreenCTM();
    if (!n) return { x: 0, y: 0 };
    const r = new DOMPoint(e.clientX, e.clientY).matrixTransform(n.inverse());
    return t ? { x: this._snap(r.x), y: this._snap(r.y) } : { x: r.x, y: r.y };
  }
  /** Nearest existing wall endpoint within ENDPOINT_SNAP, or null. */
  _nearestCorner(e, t) {
    return fo(this._floor().walls, e, t, Me);
  }
  /** Snap a raw point to a nearby existing wall endpoint, else to the snap step. */
  _snapWallPoint(e, t) {
    return this._nearestCorner(e, t) ?? this._alignedSnap(e, t);
  }
  /**
   * Snap a raw point for Area drawing/editing: nearby wall corner or another
   * Area's vertex wins (so adjacent rooms can share an exact boundary point),
   * else the grid/snap step. `exclude` drops one vertex from the candidate
   * set — the one currently being dragged, so it can't snap to itself.
   */
  _snapAreaPoint(e, t, i) {
    return ju(this._floor(), e, t, Me, i) ?? this._alignedSnap(e, t, (n) => {
      const r = i ? this._floor().areas?.find((o) => o.id === i.areaId)?.points : void 0;
      return !!r && r[i.vertexIndex] === n;
    });
  }
  /**
   * Like {@link _snapWallPoint}, but ignores endpoints in `moving` (keys
   * `${wallId}:${end}`) — the corner cluster being dragged must not attract
   * itself.
   */
  _snapWallPointExcluding(e, t, i) {
    let n = null, r = Me;
    for (const o of this._floor().walls)
      for (const s of [1, 2]) {
        if (i.has(`${o.id}:${s}`)) continue;
        const l = s === 1 ? o.x1 : o.x2, a = s === 1 ? o.y1 : o.y2, c = Math.hypot(e - l, t - a);
        c < r && (r = c, n = { x: l, y: a });
      }
    return n ?? this._alignedSnap(
      e,
      t,
      (o) => this._floor().walls.some(
        (s) => i.has(`${s.id}:1`) && s.x1 === o.x && s.y1 === o.y || i.has(`${s.id}:2`) && s.x2 === o.x && s.y2 === o.y
      )
    );
  }
  /** See {@link snapWallEnd}: corners win, then axis gravity, then the snap step. */
  _snapWallEnd(e, t, i, n) {
    const r = Uu(
      this._floor().walls,
      e,
      t,
      i,
      n,
      (l) => this._snap(l),
      this._freeWalls,
      zp,
      Me
    );
    if (this._nearestCorner(i, n))
      return this._setGuides([]), r;
    const o = this._alignedSnap(i, n), s = this._guides.filter((l) => l.axis === "x" ? r.x !== e : r.y !== t);
    return this._setGuides(s), {
      x: s.some((l) => l.axis === "x") ? o.x : r.x,
      y: s.some((l) => l.axis === "y") ? o.y : r.y
    };
  }
  _emit(e) {
    this._drag && (this._drag.emitted = !0), this._config = e, this._watchedEntities = Je(e);
    const t = { ...e };
    for (const i of ["walls", "openings", "items", "texts", "furniture", "trackers", "areas"])
      t[i]?.length || delete t[i];
    this._lastEmitted = structuredClone(t), this.dispatchEvent(
      new CustomEvent("config-changed", { detail: { config: t }, bubbles: !0, composed: !0 })
    );
  }
  _pushHistory(e = null) {
    this._history = [...this._history, structuredClone(this._config)].slice(-60), this._future = [], this._liveEditKey = e;
  }
  /** Discrete change: snapshot for undo, then emit. */
  _commit(e) {
    this._pushHistory(), this._emit(e);
  }
  _undo() {
    if (this._liveEditKey = null, !this._history.length) return;
    this._future = [structuredClone(this._config), ...this._future];
    const e = this._history[this._history.length - 1];
    this._history = this._history.slice(0, -1), this._selection = [], this._emit(e);
  }
  _redo() {
    if (this._liveEditKey = null, !this._future.length) return;
    this._history = [...this._history, structuredClone(this._config)];
    const e = this._future[0];
    this._future = this._future.slice(1), this._selection = [], this._emit(e);
  }
  // ---- selection ----------------------------------------------------------
  /** The element whose properties show in the panel (the most recent selection). */
  _primary() {
    return this._selection[this._selection.length - 1] ?? null;
  }
  _selectOne(e) {
    this._selection = [e], this._liveEditKey = null;
  }
  _toggleSel(e) {
    this._selection = this._isSel(e.kind, e.id) ? this._selection.filter((t) => !(t.kind === e.kind && t.id === e.id)) : [...this._selection, e], this._liveEditKey = null;
  }
  _clearSel() {
    this._selection = [], this._liveEditKey = null;
  }
  /** Pointer-driven selection: modifier toggles; plain click selects unless already in the set. */
  _selectForPointer(e, t) {
    if (e.shiftKey || e.ctrlKey || e.metaKey) {
      this._toggleSel(t);
      return;
    }
    this._isSel(t.kind, t.id) || this._selectOne(t);
  }
  _idsOfKind(e) {
    return new Set(this._selection.filter((t) => t.kind === e).map((t) => t.id));
  }
  _mergeSel(e, t) {
    const i = [...e];
    for (const n of t) i.some((r) => r.kind === n.kind && r.id === n.id) || i.push(n);
    return i;
  }
  // ---- keyboard nudging ---------------------------------------------------
  _handleKeyDown(e) {
    const t = this.checkVisibility;
    if (t && !t.call(this)) return;
    const i = e.composedPath();
    if (!i.includes(this)) {
      this._fullscreen && !this.panelMode && e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), this._fullscreen = !1);
      return;
    }
    if (nr(i)) return;
    const n = e.ctrlKey || e.metaKey, r = e.key.toLowerCase(), o = !!(this._drag || this._draft || this._draftTracker || this._draftArea || this._marquee);
    if (e.key === "Backspace" && this._draftArea?.points.length) {
      e.preventDefault();
      const c = this._draftArea.points.slice(0, -1);
      this._draftArea = c.length ? { points: c } : null;
      return;
    }
    if (o && e.key !== "Escape" && !(n && r === "c")) return;
    if (n && r === "c") {
      this._selection.length && (e.preventDefault(), this._copy());
      return;
    }
    if (n && r === "v") {
      this._clipboard && (e.preventDefault(), this._paste());
      return;
    }
    if (n && r === "d") {
      this._selection.length && (e.preventDefault(), this._duplicate());
      return;
    }
    if (n && r === "z") {
      e.preventDefault(), e.shiftKey ? this._redo() : this._undo();
      return;
    }
    if (n && r === "y") {
      e.preventDefault(), this._redo();
      return;
    }
    if (e.key === "Escape") {
      if (this._floorMenuOpen || this._addMenuOpen) {
        e.preventDefault(), e.stopPropagation(), this._floorMenuOpen = !1, this._addMenuOpen = !1, this._addQuery = "";
        return;
      }
      this._draft || this._draftTracker || this._draftArea || this._marquee || this._drag ? (e.preventDefault(), e.stopPropagation(), this._cancelGesture()) : this._selection.length ? (e.preventDefault(), e.stopPropagation(), this._clearSel()) : this._fullscreen && !this.panelMode && (e.preventDefault(), e.stopPropagation(), this._fullscreen = !1);
      return;
    }
    if ((e.key === "Delete" || e.key === "Backspace") && this._selection.length) {
      e.preventDefault(), this._deleteSelected();
      return;
    }
    if (!this._selection.length) return;
    const l = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1]
    }[e.key];
    if (!l) return;
    e.preventDefault();
    const a = e.shiftKey ? this.grid : this._resolvedSnap || 1;
    this._nudge(l[0] * a, l[1] * a);
  }
  _nudge(e, t) {
    if (!this._selection.length) return;
    const i = this._floor();
    if (!Yu(i, this._selection).length) return;
    const n = (d) => {
      const u = this._idsOfKind(d);
      for (const f of u) Xe(i, { kind: d, id: f }) && u.delete(f);
      return u;
    }, r = n("wall"), o = n("opening"), s = n("item"), l = n("text"), a = n("furniture"), c = n("tracker"), h = n("area");
    this._commitFloor({
      walls: i.walls.map(
        (d) => r.has(d.id) ? { ...d, x1: d.x1 + e, y1: d.y1 + t, x2: d.x2 + e, y2: d.y2 + t } : d
      ),
      openings: i.openings.map((d) => o.has(d.id) ? { ...d, x: d.x + e, y: d.y + t } : d),
      items: i.items.map((d) => s.has(d.id) ? { ...d, x: d.x + e, y: d.y + t } : d),
      texts: i.texts.map((d) => l.has(d.id) ? { ...d, x: d.x + e, y: d.y + t } : d),
      furniture: i.furniture.map(
        (d) => a.has(d.id) ? { ...d, x: d.x + e, y: d.y + t } : d
      ),
      trackers: (i.trackers ?? []).map(
        (d) => c.has(d.id) ? { ...d, x: d.x + e, y: d.y + t } : d
      ),
      areas: (i.areas ?? []).map(
        (d) => h.has(d.id) ? { ...d, points: d.points.map((u) => ({ x: u.x + e, y: u.y + t })) } : d
      )
    });
  }
  // ---- canvas (SVG) pointer handling: drawing walls/openings -------------
  /**
   * Best-effort pointer capture. `setPointerCapture` throws NotFoundError when
   * the pointer id isn't active (synthetic events, or HA's dialog re-targeting
   * the pointer), which would abort the rest of the calling handler — we hit
   * exactly that with the tracker tool's drag-to-draw. Capture is an
   * enhancement (smooth dragging past the canvas edge), never a requirement,
   * so failures are safe to swallow.
   */
  _capturePointer(e, t = e.target) {
    try {
      t?.setPointerCapture?.(e.pointerId);
    } catch {
    }
  }
  /** Best-effort release; pointerup releases capture implicitly anyway. */
  _releasePointer(e, t = e.target) {
    try {
      t?.releasePointerCapture?.(e.pointerId);
    } catch {
    }
  }
  _renderContextMenu() {
    const e = this._ctx;
    if (!e) return m;
    const t = this._selection.length > 0, i = this._floor(), n = t && this._selection.every((o) => Xe(i, o)), r = (o, s, l, a = !1) => p`<button
      class=${a ? "danger" : ""}
      @click=${() => {
      this._ctx = null, l();
    }}
    ><ha-icon icon=${o}></ha-icon>${s}</button>`;
    return p`<div class="fp-ctx" style="left:${e.x}px;top:${e.y}px" @pointerdown=${(o) => o.stopPropagation()}>
      ${t ? p`${r("mdi:content-duplicate", "Duplizieren", () => this._duplicate())}
            ${r("mdi:content-copy", "Kopieren", () => this._copy())}
            ${r("mdi:content-save-outline", "Als Vorlage speichern", () => this._saveTemplate())}
            ${r(n ? "mdi:lock-open-variant-outline" : "mdi:lock", n ? "Entsperren" : "Fixieren", () => this._setLocked(!n))}` : m}
      ${this._clipboard ? r("mdi:content-paste", "Einfügen", () => this._paste()) : m}
      ${t ? r("mdi:delete-outline", "Löschen", () => this._deleteSelected(), !0) : m}
      ${!t && !this._clipboard ? p`<span class="fp-ctx-empty">Nichts ausgewählt</span>` : m}
    </div>`;
  }
  _onCanvasDown(e) {
    if (this._ctx = null, e.button !== 0 || this._gesturePointer !== null) return;
    this._canvasWrap?.focus({ preventScroll: !0 });
    const t = this._toVirtual(e, !1);
    if (this._tool === "wall") {
      const i = this._freeWalls ? { x: this._snap(t.x), y: this._snap(t.y) } : this._snapWallPoint(t.x, t.y);
      this._draft = { x1: i.x, y1: i.y, x2: i.x, y2: i.y }, this._gesturePointer = e.pointerId, this._capturePointer(e);
      return;
    }
    if (this._tool === "door" || this._tool === "window") {
      this._addOpening(this._tool, this._snap(t.x), this._snap(t.y));
      return;
    }
    if (this._tool === "tracker") {
      const i = this._snap(t.x), n = this._snap(t.y);
      this._draftTracker = { x0: i, y0: n, x1: i, y1: n }, this._gesturePointer = e.pointerId, this._capturePointer(e);
      return;
    }
    if (this._tool === "area" && this._areaShape === "rect") {
      const i = this._snap(t.x), n = this._snap(t.y);
      this._draftTracker = { x0: i, y0: n, x1: i, y1: n }, this._gesturePointer = e.pointerId, this._capturePointer(e);
      return;
    }
    if (this._tool === "area") {
      const i = this._snapAreaPoint(t.x, t.y);
      if (!this._draftArea) {
        this._draftArea = { points: [i] };
        return;
      }
      const n = this._draftArea.points, r = n[0];
      if (n.length >= 3 && Math.hypot(i.x - r.x, i.y - r.y) <= Me) {
        this._finishArea();
        return;
      }
      const o = n[n.length - 1];
      (i.x !== o.x || i.y !== o.y) && (this._draftArea = { points: [...n, i] });
      return;
    }
    this._pickAnchor = null, this._marqueeAdd = e.shiftKey || e.ctrlKey || e.metaKey, this._marquee = { x0: t.x, y0: t.y, x1: t.x, y1: t.y }, this._gesturePointer = e.pointerId, this._capturePointer(e);
  }
  /**
   * Abort any in-progress gesture. A moved drag is rolled back to the exact
   * pre-drag config (restoring wall-snap angle changes too) and its own
   * history snapshot — matched by identity, in case something else pushed in
   * between — is dropped, so a canceled drag leaves no trace in undo.
   */
  _cancelGesture() {
    this._guides = [], this._dragMoves.cancel(), this._dragDirty = !1, this._gesturePointer = null, this._draft = null, this._draftTracker = null, this._draftArea = null, this._areaHover = null, this._marquee = null;
    const e = this._drag;
    this._drag = null, e?.moved && e.snapshot && (this._history = this._history.filter((t) => t !== e.snapshot), e.emitted ? this._emit(e.snapshot) : (this._config = e.snapshot, this._watchedEntities = Je(e.snapshot)), this._future = e.priorFuture ?? []);
  }
  _onPointerCancel(e) {
    this._gesturePointer !== null && e.pointerId !== this._gesturePointer || this._cancelGesture();
  }
  /** True when this event belongs to a pointer other than the gesture's. */
  _foreignPointer(e) {
    return this._gesturePointer !== null && e.pointerId !== this._gesturePointer;
  }
  _onCanvasMove(e) {
    if (!this._foreignPointer(e)) {
      if (e.buttons === 0 && (this._drag || this._draft || this._draftTracker || this._marquee)) {
        this._cancelGesture();
        return;
      }
      if (this._tool === "wall" && this._draft) {
        const t = this._toVirtual(e, !1), i = this._snapWallEnd(this._draft.x1, this._draft.y1, t.x, t.y);
        this._draft = { ...this._draft, x2: i.x, y2: i.y };
        return;
      }
      if ((this._tool === "tracker" || this._tool === "area") && this._draftTracker) {
        const t = this._toVirtual(e, !1);
        this._draftTracker = {
          ...this._draftTracker,
          x1: this._snap(t.x),
          y1: this._snap(t.y)
        };
        return;
      }
      if (this._tool === "area" && this._draftArea) {
        const t = this._toVirtual(e, !1);
        this._areaHover = this._snapAreaPoint(t.x, t.y);
        return;
      }
      if (this._marquee) {
        const t = this._toVirtual(e, !1);
        this._marquee = { ...this._marquee, x1: t.x, y1: t.y };
        return;
      }
      this._drag && this._dragMoves.push({ ...this._toVirtual(e, !1), altKey: e.altKey });
    }
  }
  _onCanvasUp(e) {
    if (!this._foreignPointer(e)) {
      if (this._guides.length && (this._guides = []), this._dragMoves.settle(), this._gesturePointer = null, this._tool === "wall" && this._draft) {
        const t = this._draft;
        if (this._draft = null, t.x1 !== t.x2 || t.y1 !== t.y2) {
          const i = { id: H("wall"), ...t };
          this._commitFloor({ walls: [...this._floor().walls, i] }), this._selection = [{ kind: "wall", id: i.id }];
        }
        return;
      }
      if ((this._tool === "tracker" || this._tool === "area") && this._draftTracker) {
        const t = this._draftTracker;
        this._draftTracker = null, this._releasePointer(e);
        const i = Math.min(t.x0, t.x1), n = Math.min(t.y0, t.y1), r = Math.abs(t.x1 - t.x0), o = Math.abs(t.y1 - t.y0);
        r >= this.grid / 2 && o >= this.grid / 2 && (this._tool === "area" ? this._addRectArea(i, n, r, o) : this._addTracker(i, n, r, o));
        return;
      }
      if (this._marquee) {
        const t = this._marquee;
        if (this._marquee = null, this._releasePointer(e), !(Math.hypot(t.x1 - t.x0, t.y1 - t.y0) > 4)) {
          this._marqueeAdd || this._clearSel();
          return;
        }
        const n = this._elementsInRect(t);
        this._selection = this._marqueeAdd ? this._mergeSel(this._selection, n) : n, this._liveEditKey = null;
        return;
      }
      this._drag && (this._drag = null, this._releasePointer(e), this._flushDrag());
    }
  }
  /** All active-floor elements whose center lies inside the marquee rect. */
  _elementsInRect(e) {
    return Wu(this._floor(), e);
  }
  // ---- dragging existing elements ----------------------------------------
  /**
   * Which element a plain click should actually select (issue #52). The
   * element whose hit area received the event is only a starting point: a big
   * tracker zone or an Area polygon can sit over a device, so we hit-test the
   * point geometrically and take the most *specific* candidate. Clicking again
   * without moving steps to the next candidate underneath and wraps, which is
   * what makes buried elements reachable at all.
   *
   * Modifier-clicks (multi-select) and explicit handles keep their old
   * behavior — they address one element on purpose.
   */
  _resolvePick(e, t) {
    if (e.shiftKey || e.ctrlKey || e.metaKey) return t;
    const i = this._toVirtual(e, !1), n = Vu(this._floor(), i.x, i.y, {
      itemSize: Le,
      textSize: mt,
      wallThickness: te,
      hass: this.hass
    }), r = !!this._pickAnchor && Math.hypot(e.clientX - this._pickAnchor.clientX, e.clientY - this._pickAnchor.clientY) <= Rp;
    return this._pickAnchor = { clientX: e.clientX, clientY: e.clientY }, Zu(n, this._selection, r) ?? t;
  }
  _startDrag(e, t, i, n) {
    if (this._tool !== "select") return;
    if (e.stopPropagation(), this._ctx = null, e.button === 2) {
      this._isSel(t.kind, t.id) || this._selectOne(t);
      return;
    }
    if (this._gesturePointer !== null) return;
    this._canvasWrap?.focus({ preventScroll: !0 });
    const r = i != null || n != null, o = r ? t : this._resolvePick(e, t);
    r ? this._selectOne(o) : this._selectForPointer(e, o), !Xe(this._floor(), o) && (this._drag = {
      primary: o,
      start: this._toVirtual(e, !1),
      orig: this._snapshotSelection(),
      endpoint: i,
      areaVertex: n
    }, o.kind === "wall" && (this._drag.attached = this._attachedCorners(o.id, i)), this._gesturePointer = e.pointerId, this._capturePointer(e));
  }
  /** See {@link attachedCorners}: shared room corners that stretch with this wall. */
  _attachedCorners(e, t) {
    return Hu(this._floor().walls, e, t);
  }
  /** Capture the start positions of every selected element on the active floor. */
  _snapshotSelection() {
    const e = this._floor(), t = /* @__PURE__ */ new Map();
    for (const i of this._selection)
      if (!Xe(e, i))
        if (i.kind === "wall") {
          const n = e.walls.find((r) => r.id === i.id);
          n && t.set(`wall:${n.id}`, { kind: "wall", x1: n.x1, y1: n.y1, x2: n.x2, y2: n.y2 });
        } else if (i.kind === "opening") {
          const n = e.openings.find((r) => r.id === i.id);
          n && t.set(`opening:${n.id}`, { kind: "pt", x: n.x, y: n.y });
        } else if (i.kind === "item") {
          const n = e.items.find((r) => r.id === i.id);
          n && t.set(`item:${n.id}`, { kind: "pt", x: n.x, y: n.y });
        } else if (i.kind === "text") {
          const n = e.texts.find((r) => r.id === i.id);
          n && t.set(`text:${n.id}`, { kind: "pt", x: n.x, y: n.y });
        } else if (i.kind === "furniture") {
          const n = e.furniture.find((r) => r.id === i.id);
          n && t.set(`furniture:${n.id}`, { kind: "pt", x: n.x, y: n.y });
        } else if (i.kind === "area") {
          const n = (e.areas ?? []).find((r) => r.id === i.id);
          n && t.set(`area:${n.id}`, { kind: "polygon", points: n.points.map((r) => ({ ...r })) });
        } else {
          const n = (e.trackers ?? []).find((r) => r.id === i.id);
          n && t.set(`tracker:${n.id}`, { kind: "pt", x: n.x, y: n.y });
        }
    return t;
  }
  _applyDrag(e) {
    const t = this._drag;
    if (!t.moved) {
      if (Math.hypot(e.x - t.start.x, e.y - t.start.y) <= 4) return;
      t.moved = !0, t.priorFuture = this._future, this._pushHistory(), t.snapshot = this._history[this._history.length - 1];
    }
    const i = this._floor();
    if (t.endpoint) {
      const c = e.altKey ? [] : t.attached ?? [], h = /* @__PURE__ */ new Set([
        `${t.primary.id}:${t.endpoint}`,
        ...c.map((f) => `${f.id}:${f.end}`)
      ]), d = this._snapWallPointExcluding(e.x, e.y, h), u = i.walls.map((f) => {
        let g = f;
        f.id === t.primary.id && (g = t.endpoint === 1 ? { ...g, x1: d.x, y1: d.y } : { ...g, x2: d.x, y2: d.y });
        for (const v of c)
          v.id === f.id && (g = v.end === 1 ? { ...g, x1: d.x, y1: d.y } : { ...g, x2: d.x, y2: d.y });
        return g;
      });
      this._emitFloor({ walls: u });
      return;
    }
    if (t.primary.kind === "area" && t.areaVertex != null) {
      const c = t.areaVertex, h = this._snapAreaPoint(e.x, e.y, { areaId: t.primary.id, vertexIndex: c }), d = (i.areas ?? []).map(
        (u) => u.id === t.primary.id ? { ...u, points: u.points.map((f, g) => g === c ? h : f) } : u
      );
      this._emitFloor({ areas: d });
      return;
    }
    if (this._selection.length === 1 && t.primary.kind === "opening") {
      const c = t.orig.get(`opening:${t.primary.id}`);
      if (c && c.kind === "pt") {
        const h = c.x + (e.x - t.start.x), d = c.y + (e.y - t.start.y), u = Gn(h, d, i.walls, tr), f = i.openings.map(
          (g) => g.id === t.primary.id ? u ? { ...g, x: u.x, y: u.y, angle: u.angle } : { ...g, x: this._snap(h), y: this._snap(d) } : g
        );
        this._emitFloor({ openings: f });
        return;
      }
    }
    const n = t.orig.get(`${t.primary.kind}:${t.primary.id}`);
    if (!n) return;
    const r = n.kind === "wall" ? n.x1 : n.kind === "polygon" ? n.points[0].x : n.x, o = n.kind === "wall" ? n.y1 : n.kind === "polygon" ? n.points[0].y : n.y, s = this._snap(r + (e.x - t.start.x)) - r, l = this._snap(o + (e.y - t.start.y)) - o;
    let a = this._applyDelta(s, l, t.orig);
    if (t.attached?.length && !e.altKey) {
      const c = (a.walls ?? i.walls).map((h) => {
        let d = h;
        for (const u of t.attached)
          u.id !== h.id || t.orig.has(`wall:${u.id}`) || (d = u.end === 1 ? { ...d, x1: u.x0 + s, y1: u.y0 + l } : { ...d, x2: u.x0 + s, y2: u.y0 + l });
        return d;
      });
      a = { ...a, walls: c };
    }
    this._emitFloor(a);
  }
  /** Translate every snapshotted element by (dx, dy). */
  _applyDelta(e, t, i) {
    return Ku(this._floor(), e, t, i);
  }
  // ---- overlay drag for items & texts (HTML, not SVG) --------------------
  _onOverlayDown(e, t) {
    if (this._tool !== "select" || (e.stopPropagation(), e.preventDefault(), this._gesturePointer !== null)) return;
    this._canvasWrap?.focus({ preventScroll: !0 });
    const i = this._resolvePick(e, t);
    this._selectForPointer(e, i), this._drag = {
      primary: i,
      start: this._toVirtual(e, !1),
      orig: this._snapshotSelection()
    }, this._gesturePointer = e.pointerId, this._capturePointer(e, e.currentTarget);
  }
  _onOverlayMove(e) {
    if (!this._foreignPointer(e)) {
      if (e.buttons === 0 && this._drag) {
        this._cancelGesture();
        return;
      }
      this._drag && this._dragMoves.push({ ...this._toVirtual(e, !1), altKey: e.altKey });
    }
  }
  _onOverlayUp(e) {
    this._foreignPointer(e) || (this._dragMoves.settle(), this._gesturePointer = null, this._drag && (this._drag = null, this._releasePointer(e, e.currentTarget), this._flushDrag()));
  }
  // ---- element creation / mutation ---------------------------------------
  _addOpening(e, t, i) {
    const n = this._floor(), r = Gn(t, i, n.walls, tr), o = {
      id: H(e),
      type: e,
      x: r?.x ?? t,
      y: r?.y ?? i,
      // User-editable from the door/window context bar so opening size can be
      // set BEFORE placing (the previous hardcoded 60 forced place-then-resize).
      length: this._defaultOpeningLength,
      angle: r?.angle ?? 0
    };
    this._commitFloor({ openings: [...n.openings, o] }), this._selection = [{ kind: "opening", id: o.id }], this._tool = "select";
  }
  _addItem(e) {
    const t = {
      id: H("item"),
      entity: "",
      x: this._snap(this._config.width / 2),
      y: this._snap(this._config.height / 2),
      kind: e,
      showState: e === "sensor",
      showIcon: !0,
      size: Le
    };
    this._commitFloor({ items: [...this._floor().items, t] }), this._selection = [{ kind: "item", id: t.id }], this._tool = "select";
  }
  _addFurniture(e) {
    const t = kd(e, this._symbols()), i = {
      id: H("furn"),
      type: e,
      x: this._snap(this._config.width / 2),
      y: this._snap(this._config.height / 2),
      w: t.w,
      h: t.h,
      angle: 0
    };
    this._commitFloor({ furniture: [...this._floor().furniture, i] }), this._selection = [{ kind: "furniture", id: i.id }], this._tool = "select";
  }
  /**
   * Drop a new Tracker on the active floor sized to the user's drag and
   * select it so the per-element editor (entity pickers + sensor ranges) is
   * immediately reachable. Tool switches back to Select so the user can
   * configure / move the new tracker without re-dragging.
   */
  _addTracker(e, t, i, n) {
    const r = {
      id: H("tracker"),
      x: e,
      y: t,
      w: i,
      h: n,
      angle: 0,
      dotSize: Ii
    };
    this._commitFloor({ trackers: [...this._floor().trackers ?? [], r] }), this._selection = [{ kind: "tracker", id: r.id }], this._tool = "select";
  }
  /** floorplan-panel: a rectangular room from a dragged box. */
  _addRectArea(e, t, i, n) {
    const r = {
      id: H("area"),
      points: [
        { x: e, y: t },
        { x: e + i, y: t },
        { x: e + i, y: t + n },
        { x: e, y: t + n }
      ],
      showName: !0
    };
    this._commitFloor({ areas: [...this._floor().areas ?? [], r] }), this._selection = [{ kind: "area", id: r.id }], this._tool = "select";
  }
  /** Close the in-progress Area draft into a committed polygon and select it. */
  _finishArea() {
    if (!this._draftArea || this._draftArea.points.length < 3) return;
    const e = { id: H("area"), points: this._draftArea.points, showName: !0 };
    this._commitFloor({ areas: [...this._floor().areas ?? [], e] }), this._selection = [{ kind: "area", id: e.id }], this._draftArea = null, this._areaHover = null, this._tool = "select";
  }
  _addText() {
    const e = {
      id: H("text"),
      x: this._snap(this._config.width / 2),
      y: this._snap(this._config.height / 2),
      text: "Label",
      size: mt
    };
    this._commitFloor({ texts: [...this._floor().texts, e] }), this._selection = [{ kind: "text", id: e.id }], this._tool = "select";
  }
  _deleteSelected() {
    if (!this._selection.length) return;
    const e = this._floor(), t = this._idsOfKind("wall"), i = this._idsOfKind("opening"), n = this._idsOfKind("item"), r = this._idsOfKind("text"), o = this._idsOfKind("furniture"), s = this._idsOfKind("tracker"), l = this._idsOfKind("area");
    this._commitFloor({
      walls: e.walls.filter((a) => !t.has(a.id)),
      openings: e.openings.filter((a) => !i.has(a.id)),
      items: e.items.filter((a) => !n.has(a.id)),
      texts: e.texts.filter((a) => !r.has(a.id)),
      furniture: e.furniture.filter((a) => !o.has(a.id)),
      trackers: (e.trackers ?? []).filter((a) => !s.has(a.id)),
      areas: (e.areas ?? []).filter((a) => !l.has(a.id))
    }), this._clearSel();
  }
  // ---- clipboard (copy / paste / duplicate) ------------------------------
  _copy() {
    if (!this._selection.length) return;
    const e = this._floor(), t = this._idsOfKind("wall"), i = this._idsOfKind("opening"), n = this._idsOfKind("item"), r = this._idsOfKind("text"), o = this._idsOfKind("furniture"), s = this._idsOfKind("tracker"), l = this._idsOfKind("area");
    this._clipboard = structuredClone({
      walls: e.walls.filter((a) => t.has(a.id)),
      openings: e.openings.filter((a) => i.has(a.id)),
      items: e.items.filter((a) => n.has(a.id)),
      texts: e.texts.filter((a) => r.has(a.id)),
      furniture: e.furniture.filter((a) => o.has(a.id)),
      trackers: (e.trackers ?? []).filter((a) => s.has(a.id)),
      areas: (e.areas ?? []).filter((a) => l.has(a.id))
    });
  }
  /** Paste the clipboard onto the active floor, offset by one snap step, with fresh ids. */
  _paste() {
    if (!this._clipboard) return;
    const e = structuredClone(this._clipboard), t = this._resolvedSnap || this.grid, i = this._floor(), n = { locked: void 0 }, r = e.walls.map((d) => ({
      ...d,
      ...n,
      id: H("wall"),
      x1: d.x1 + t,
      y1: d.y1 + t,
      x2: d.x2 + t,
      y2: d.y2 + t
    })), o = e.openings.map((d) => ({
      ...d,
      ...n,
      id: H(d.type),
      x: d.x + t,
      y: d.y + t
    })), s = e.items.map((d) => ({
      ...d,
      ...n,
      id: H("item"),
      x: d.x + t,
      y: d.y + t
    })), l = e.texts.map((d) => ({
      ...d,
      ...n,
      id: H("text"),
      x: d.x + t,
      y: d.y + t
    })), a = e.furniture.map((d) => ({
      ...d,
      ...n,
      id: H("furn"),
      x: d.x + t,
      y: d.y + t
    })), c = (e.trackers ?? []).map((d) => ({
      ...d,
      ...n,
      id: H("tracker"),
      x: d.x + t,
      y: d.y + t
    })), h = (e.areas ?? []).map((d) => ({
      ...d,
      ...n,
      id: H("area"),
      points: d.points.map((u) => ({ x: u.x + t, y: u.y + t }))
    }));
    this._commitFloor({
      walls: [...i.walls, ...r],
      openings: [...i.openings, ...o],
      items: [...i.items, ...s],
      texts: [...i.texts, ...l],
      furniture: [...i.furniture, ...a],
      trackers: [...i.trackers ?? [], ...c],
      areas: [...i.areas ?? [], ...h]
    }), this._selection = [
      ...r.map((d) => ({ kind: "wall", id: d.id })),
      ...o.map((d) => ({ kind: "opening", id: d.id })),
      ...s.map((d) => ({ kind: "item", id: d.id })),
      ...l.map((d) => ({ kind: "text", id: d.id })),
      ...a.map((d) => ({ kind: "furniture", id: d.id })),
      ...c.map((d) => ({ kind: "tracker", id: d.id })),
      ...h.map((d) => ({ kind: "area", id: d.id }))
    ], this._tool = "select";
  }
  // floorplan-panel: Vorlagen (saved selections, stored in config.templates)
  _saveTemplate() {
    this._copy();
    const e = this._clipboard;
    if (!e) return;
    const t = this._config.templates ?? [];
    if (t.length >= 30) {
      alert("Es sind höchstens 30 Vorlagen möglich.");
      return;
    }
    const i = prompt("Name der Vorlage", "Vorlage " + (t.length + 1))?.trim();
    i && this._commit({
      ...this._config,
      templates: [...t, { id: H("tpl"), name: i, data: structuredClone(e) }]
    });
  }
  _insertTemplate(e) {
    const t = this._config.templates?.find((n) => n.id === e);
    if (!t) return;
    const i = this._clipboard;
    this._clipboard = structuredClone(t.data), this._paste(), this._clipboard = i;
  }
  _deleteTemplate(e) {
    const t = (this._config.templates ?? []).filter((n) => n.id !== e), i = { ...this._config, templates: t.length ? t : void 0 };
    t.length || delete i.templates, this._commit(i);
  }
  _renderTemplates() {
    const e = this._config.templates ?? [];
    return p`<div class="fp-templates">
      <h3 class="section-title">Vorlagen</h3>
      ${e.length ? e.map(
      (t) => p`<div class="fp-tpl">
              <button title="Auf dieser Etage einfügen" @click=${() => this._insertTemplate(t.id)}>
                <ha-icon icon="mdi:shape-plus-outline"></ha-icon> ${t.name}
              </button>
              <button class="danger" aria-label="Delete template" @click=${() => this._deleteTemplate(t.id)}>
                <ha-icon icon="mdi:delete-outline"></ha-icon>
              </button>
            </div>`
    ) : p`<p class="hint">Mehrere Elemente auswählen und mit dem Vorlagen-Knopf speichern, um sie später wieder einzufügen.</p>`}
    </div>`;
  }
  _duplicate() {
    this._copy(), this._paste();
  }
  /**
   * Pin (or release) every selected element (issue #191). One history entry
   * for the whole selection, since it is one press.
   *
   * `undefined` rather than `false` when releasing: unlocked is the default,
   * so a released element goes back to saying nothing about it rather than
   * leaving `locked: false` behind in the YAML.
   */
  _setLocked(e) {
    if (!this._selection.length) return;
    const t = this._floor(), i = e || void 0, n = (r, o) => {
      const s = this._idsOfKind(o);
      return r.map((l) => s.has(l.id) ? { ...l, locked: i } : l);
    };
    this._commitFloor({
      walls: n(t.walls, "wall"),
      openings: n(t.openings, "opening"),
      items: n(t.items, "item"),
      texts: n(t.texts, "text"),
      furniture: n(t.furniture, "furniture"),
      trackers: n(t.trackers ?? [], "tracker"),
      areas: n(t.areas ?? [], "area")
    });
  }
  // ---- floors -------------------------------------------------------------
  /** Add a floor that reuses the current floor's walls (fresh ids) and nothing else. */
  _addFloor() {
    const e = this._floor().walls.map((r) => ({ ...r, id: H("wall") })), t = (this._config.floors?.length ?? 1) + 1, i = jd(`Floor ${t}`, e), n = [...this._config.floors ?? [], i];
    this._activeFloorId = i.id, this._clearSel(), this._commit({ ...this._config, floors: n });
  }
  _switchFloor(e) {
    e !== this._activeFloorId && (this._activeFloorId = e, this._clearSel());
  }
  /**
   * Move the active floor one step up/down the list (issue #66) — the safe
   * alternative to reordering floor blocks by hand in YAML. Commits through
   * history, so a mis-move is one Ctrl+Z away.
   */
  _moveFloor(e) {
    const t = Wd(this._config.floors ?? [], this._activeFloorId, e);
    t && this._commit({ ...this._config, floors: t });
  }
  _renameFloor(e, t) {
    this._commit({
      ...this._config,
      floors: (this._config.floors ?? []).map((i) => i.id === e ? { ...i, name: t } : i)
    });
  }
  /**
   * Link the active floor to a Home Assistant floor (issue #24). Linking also
   * names the floor after the HA floor — the point of the association — while
   * a later manual rename sticks (we never re-sync silently). Unlinking keeps
   * the current name.
   */
  _linkHaFloor(e) {
    const t = Cn(this.hass).find((i) => i.floor_id === e);
    this._commit({
      ...this._config,
      floors: (this._config.floors ?? []).map(
        (i) => i.id === this._activeFloorId ? { ...i, haFloor: t?.floor_id, ...t ? { name: t.name } : {} } : i
      )
    });
  }
  /** HA-floor link row for the floor gear popover; hidden when HA exposes no floors. */
  _renderHaFloorRow(e) {
    const t = Cn(this.hass);
    return t.length ? p`
      <div class="pop-row">
        <label>HA floor</label>
        <select
          .value=${e?.haFloor ?? ""}
          @change=${(i) => this._linkHaFloor(i.target.value)}
        >
          <option value="" ?selected=${!e?.haFloor}>(not linked)</option>
          ${t.map(
      (i) => p`<option value=${i.floor_id} ?selected=${e?.haFloor === i.floor_id}>
                ${i.name}
              </option>`
    )}
        </select>
      </div>
    ` : p`${m}`;
  }
  _deleteFloor() {
    const e = this._config.floors ?? [];
    if (e.length <= 1) return;
    const t = e.findIndex((n) => n.id === this._activeFloorId), i = e.filter((n) => n.id !== this._activeFloorId);
    this._commit({ ...this._config, floors: i }), this._activeFloorId = i[Math.max(0, t - 1)].id, this._clearSel();
  }
  _updateWall(e, t) {
    this._commitFloor({
      walls: this._floor().walls.map((i) => i.id === e ? { ...i, ...t } : i)
    });
  }
  _updateOpening(e, t) {
    this._commitFloor({
      openings: this._floor().openings.map((i) => i.id === e ? { ...i, ...t } : i)
    });
  }
  _updateItem(e, t) {
    this._commitFloor({
      items: this._floor().items.map((i) => i.id === e ? { ...i, ...t } : i)
    });
  }
  _updateText(e, t) {
    this._commitFloor({
      texts: this._floor().texts.map((i) => i.id === e ? { ...i, ...t } : i)
    });
  }
  _updateFurniture(e, t) {
    this._commitFloor({
      furniture: this._floor().furniture.map((i) => i.id === e ? { ...i, ...t } : i)
    });
  }
  _updateTracker(e, t) {
    this._commitFloor({
      trackers: (this._floor().trackers ?? []).map(
        (i) => i.id === e ? { ...i, ...t } : i
      )
    });
  }
  _updateArea(e, t) {
    this._commitFloor({
      areas: (this._floor().areas ?? []).map((i) => i.id === e ? { ...i, ...t } : i)
    });
  }
  /** Drop the HA-area link but keep the name the user sees on the plan. */
  _unlinkHaArea(e) {
    this._updateArea(e, { haArea: void 0 });
  }
  /**
   * Status line under the Area's name field. The name doubles as the HA-area
   * link (see {@link areaNamePatch}), so the resulting association would
   * otherwise be invisible: this shows a "Linked" chip whenever `haArea` is
   * set, with an unlink button for the one intent the merged field can't
   * express — keeping the name while dropping the link.
   */
  _renderAreaLinkRow(e, t) {
    const i = e.haArea ? t.find((n) => n.area_id === e.haArea) : void 0;
    return p`
      <div class="row wide area-name-status">
        <label></label>
        ${e.haArea ? p`<span
              class="ha-link-chip"
              title=${`Linked to the Home Assistant area "${i?.name ?? e.haArea}"`}
            >
              <ha-icon icon="mdi:link-variant"></ha-icon>Linked
              <button
                class="unlink"
                title="Keep this name but unlink the Home Assistant area"
                @click=${() => this._unlinkHaArea(e.id)}
              >
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            </span>` : p`<span class="hint"
              >${t.length ? "Name this room after a Home Assistant area to link it." : "No Home Assistant areas available."}</span
            >`}
      </div>
    `;
  }
  /**
   * The editor's colour control: a swatch that edits live as you drag, plus a
   * text box for theme variables and named colours, committed on change.
   * Emptying the text box clears the override.
   *
   * Every colour in this editor is one of these. It lived as eight copies of
   * the same markup before the colour rules below needed a ninth.
   */
  /**
   * The plan's named colours (issue #265), usable and deduped.
   */
  _palette() {
    return at(this._config?.palette);
  }
  /**
   * The dropdown that puts a named colour into a colour field, or `nothing`
   * when the plan has no palette.
   *
   * Rendering nothing is the point of the empty case: a plan that never names a
   * colour should see the editor it saw before this feature existed, not a
   * dropdown with one greyed-out entry in it. The control appears the moment
   * the first name is added under Project and disappears with the last.
   *
   * Choosing a name stores a `var()` reference rather than the colour itself,
   * which is what makes the link live — see `src/palette.ts`. Choosing "Custom"
   * writes back the colour the name currently resolves to, so leaving the
   * palette breaks the link without changing what is on screen.
   */
  _renderPalettePicker(e, t) {
    const i = this._palette();
    if (!i.length) return m;
    const n = uo(e), r = n && i.some((o) => K(o.name) === n) ? n : void 0;
    return p`
      <select
        class="palette-pick"
        title="Use one of the plan's named colours"
        .value=${r ?? ""}
        @change=${(o) => {
      const s = o.target.value;
      if (!s) {
        r && t(Zt(e, i));
        return;
      }
      const l = i.find((a) => K(a.name) === s);
      l && t(Vn(l.name));
    }}
      >
        <option value="" ?selected=${!r}>Custom…</option>
        ${i.map(
      (o) => p`<option
            value=${K(o.name)}
            ?selected=${K(o.name) === r}
          >
            ${o.name}
          </option>`
    )}
      </select>
    `;
  }
  /**
   * What an `<input type="color">` should show for a stored value: the literal
   * colour a palette reference names, since the swatch cannot resolve a var()
   * and would sit on black instead.
   */
  _swatchValue(e, t) {
    const i = Zt(e, this._config?.palette);
    return typeof i == "string" && i ? i : t;
  }
  _renderColorRow(e) {
    return p`
      <div class="row">
        <label title=${e.title ?? m}>${e.label}</label>
        <input
          type="color"
          title=${e.title ?? m}
          .value=${this._swatchValue(e.value, e.swatch)}
          @input=${(t) => e.onLive(t.target.value)}
        />
        <input
          type="text"
          placeholder=${e.placeholder}
          .value=${e.value ?? ""}
          @change=${(t) => e.onCommit(t.target.value || void 0)}
        />
        ${this._renderPalettePicker(e.value, e.onCommit)}
      </div>
    `;
  }
  /**
   * An entity's `supported_features` bitmask, or 0 when it isn't in `hass`.
   * Handed to {@link openingForm} so its Tap field can name the default the
   * live card would take — which for a `cover` depends on whether it can
   * actually open and close.
   */
  _supportedFeatures(e) {
    return this.hass?.states[e]?.attributes?.supported_features ?? 0;
  }
  /**
   * The glyph a device shows when no state rule names one — what a rule's
   * empty icon box falls back to. Resolved exactly as the card resolves it,
   * with the rules removed so a currently-matching rule cannot report itself
   * as the default.
   */
  _itemDefaultIcon(e) {
    const t = e.entity ? this.hass?.states[e.entity] : void 0;
    return ci(
      { ...e, stateColor: void 0 },
      t,
      e.entity ? this.hass?.entities?.[e.entity]?.icon : void 0
    );
  }
  /**
   * The device's icon, rendered here rather than up in the form (issue #127):
   * it is the same setting the state rules below override, so it belongs
   * beside them — like "Active color" beside the colours those rules replace.
   *
   * Unlike the colour it stays on screen once rules exist, because rules do
   * *not* replace it: a rule with no icon of its own falls through to this
   * one, which is what lets someone colour by state without naming the same
   * glyph in every row. Hiding it would strand a setting that is still
   * drawing.
   */
  _renderItemIconRow(e) {
    const t = "Icon for this device; a state rule below can swap it";
    return p`
      <div class="row wide">
        <label title=${t}>Icon</label>
        ${this._renderIconPicker(e.icon ?? "", (i) => this._updateItem(e.id, { icon: i || void 0 }), {
      // The entity's own glyph, so leaving the box empty is visibly a
      // choice rather than a blank.
      placeholder: this._itemDefaultIcon(e),
      title: t
    })}
      </div>
      ${e.stateColor?.length ? p`<p class="hint rule-note">Shown while no rule below names an icon of its own.</p>` : m}
    `;
  }
  /**
   * One titled group of the element panel, with a rule above it.
   *
   * The device panel had grown to two dozen controls in one flat run, in the
   * order they had been added rather than any order you would look for them
   * in. Grouping them costs a heading and a hairline each; what it buys is
   * that "where do I set the label position" has an answer you can guess.
   *
   * The heading is a disclosure button and the group starts collapsed (issue
   * #205): headings you can skim beat controls you have to scroll past, and
   * the panel now opens as a table of contents for the element. See
   * `_openGroups` for why the open set is keyed by title.
   *
   * Collapsed means *not rendered*, not hidden — so a closed group's `ha-form`
   * costs nothing, and reopening it rebuilds from `data` the same way a
   * selection change does.
   *
   * Takes the content rather than a field list because a group is rarely all
   * `ha-form` — the readings list, the icon row and the colour pickers are
   * hand-rolled, and they belong *inside* the group whose subject they share.
   */
  _renderGroup(e, ...t) {
    const i = this._openGroups.has(e);
    return p`
      <div class="cfg-group ${i ? "open" : ""}">
        <button
          class="cfg-group-title"
          type="button"
          aria-expanded=${i}
          @click=${() => this._toggleGroup(e)}
        >
          <ha-icon icon=${i ? "mdi:chevron-down" : "mdi:chevron-right"}></ha-icon>
          <span>${e}</span>
        </button>
        ${i ? t : m}
      </div>
    `;
  }
  /** Open a collapsed config group, or collapse an open one. */
  _toggleGroup(e) {
    const t = new Set(this._openGroups);
    t.delete(e) || t.add(e), this._openGroups = t;
  }
  /**
   * A device's other entities (issue #180): every reading beyond its own
   * state, added one at a time with "+ Add entity" rather than by putting four
   * entity dropdowns on every device that will never use them.
   *
   * Plain rows rather than `ha-form` fields for the same reason the state
   * rules are: the list is repeatable and `ha-form` has no selector for that.
   *
   * The attribute box is offered on every row, not only once an entity is
   * picked, because a row with an attribute and *no* entity is a real and
   * useful configuration — it reads that attribute off the device's own
   * entity, which is how one climate shows four of its own numbers. It is HA's
   * own attribute picker, so it lists what that entity actually has.
   */
  _renderItemReadings(e) {
    const t = ke(e), i = (r) => this._updateItem(e.id, {
      readings: r.length ? r : void 0,
      secondaryEntity: void 0,
      secondaryAttribute: void 0,
      // `badgeEntity: "secondary"` meant index 0, which is where the legacy
      // pair still is — restate it as the index so the old spelling does not
      // outlive the keys it referred to.
      ...e.badgeEntity === "secondary" ? { badgeEntity: 0 } : {}
    }), n = (r, o) => i(t.map((s, l) => l === r ? { ...s, ...o } : s));
    return p`
      <div class="row wide">
        <label title="Further entities and attributes whose readings join this device's label line"
          >Other entities</label
        >
      </div>
      ${t.map(
      (r, o) => p`
          <div class="row wide item-reading">
            ${this._renderEntityPicker(
        r.entity ?? "",
        (s) => n(o, { entity: s || void 0 }),
        void 0,
        // Scoped to the room the device sits in, exactly as its own
        // entity picker is — an extra reading is as likely to come from
        // the same room as the first one.
        this._areaEntitiesAt(e.x, e.y)?.entities
      )}
            ${this._renderAttributePicker(
        r.entity || e.entity,
        r.attribute ?? "",
        (s) => n(o, { attribute: s || void 0 }),
        "Read this attribute instead of the state — with no entity beside it, from this device's own entity"
      )}
            <button
              class="rule-remove"
              aria-label="Remove entity"
              title="Remove this entity"
              @click=${() => i(t.filter((s, l) => l !== o))}
            >
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </div>
          <!-- Under its own entity, because it is about that entity and not
               about the device: an entity can be bound for the badge to read
               and kept out of the label text. -->
          <div class="row wide reading-show">
            <!-- The input is *inside* its label rather than paired to it by
                 id: the only id available here is the element's own, which
                 comes from config and can be anything, so a generated "for"
                 would be invalid or duplicated exactly when someone
                 hand-writes their YAML. Wrapping needs no id, and clicking
                 the words toggles the box either way. -->
            <label>
              <input
                type="checkbox"
                title="Off keeps this entity bound — the badge can still read it — without printing it in the label"
                .checked=${r.showState !== !1}
                @change=${(s) => n(o, {
        // `true` is the default, so it stays out of the YAML.
        showState: s.target.checked ? void 0 : !1
      })}
              />
              Show on label
            </label>
            <span class="hint"
              >${r.showState === !1 ? "Bound but not printed — the badge can still read it." : "Its value joins the label line."}</span
            >
          </div>
        `
    )}
      <div class="row wide state-color-add">
        <button @click=${() => i([...t, {}])}>
          <ha-icon icon="mdi:plus"></ha-icon>Add entity
        </button>
      </div>
      ${t.length ? p`<p class="hint rule-note">
            These show whether or not the device's own "Show state" above is on
            — that toggle is about the device's entity, not about these. Use
            each row's own "Show on label" to keep one bound without printing it.
          </p>` : m}
    `;
  }
  /**
   * The "Color by state" block (issues #68, #79, #82): a list of rules, each
   * one a condition and a colour, plus an "Add rule" button.
   *
   * A rule's condition is either a numeric threshold or an exact state, chosen
   * per row — the two ways an entity's value comes back. A rule with neither is
   * the fallback, and reads as "otherwise" in the UI.
   *
   * These are plain rows rather than `ha-form` fields: the list is repeatable
   * and ha-form has no selector for that (its `object` selector is a raw YAML
   * box). Colours are the one part of this editor that was always hand-rolled,
   * so the block still matches its neighbours.
   */
  _renderStateColorRules(e, t, i) {
    const n = e ?? [], r = (o, s) => {
      const l = n.map((a, c) => c === o ? { ...a, ...s } : a);
      t(l);
    };
    return p`
      <div class="row wide state-colors">
        <label
          title=${i?.icons ? "Color the badge — and optionally swap its icon — by what the entity reads" : "Color the element by what its entity reads"}
          >${i?.icons ? "Color & icon by state" : "Color by state"}</label
        >
      </div>
      ${n.map((o, s) => {
      const l = typeof o.state == "string" ? "state" : typeof o.above == "number" ? "above" : "else";
      return p`
          <div class="row wide state-color-rule">
            <select
              .value=${l}
              title="When this rule applies"
              @change=${(a) => {
        const c = a.target.value;
        r(s, {
          above: c === "above" ? o.above ?? 0 : void 0,
          state: c === "state" ? o.state ?? "" : void 0
        });
      }}
            >
              <option value="above">above</option>
              <option value="state">state is</option>
              <option value="else">otherwise</option>
            </select>
            ${l === "above" ? p`<input
                  type="number"
                  class="cond"
                  .value=${String(o.above ?? 0)}
                  @change=${(a) => r(s, { above: Number(a.target.value) || 0 })}
                />` : l === "state" ? p`<input
                    type="text"
                    class="cond"
                    placeholder="on"
                    .value=${o.state ?? ""}
                    @change=${(a) => r(s, { state: a.target.value })}
                  />` : p`<span class="cond hint">any other value</span>`}
            <input
              type="color"
              .value=${this._swatchValue(o.color, "#ff0000")}
              @input=${(a) => r(s, { color: a.target.value })}
            />
            <input
              type="text"
              class="rule-color-text"
              placeholder="red"
              .value=${o.color ?? ""}
              @change=${(a) => r(s, { color: a.target.value })}
            />
            ${this._renderPalettePicker(o.color, (a) => r(s, { color: a ?? "" }))}
            ${i?.icons ? (
        // Empty means "keep the device's icon", so the device's icon is
        // the placeholder — the rule shows what leaving it blank gives
        // you, and colour-only rules need no icon at all (issue #127).
        this._renderIconPicker(o.icon ?? "", (a) => r(s, { icon: a || void 0 }), {
          placeholder: i.iconPlaceholder,
          title: "Icon while this rule matches — empty keeps the device's own"
        })
      ) : m}
            <button
              class="rule-remove"
              aria-label="Remove rule"
              title="Remove this rule"
              @click=${() => {
        const a = n.filter((c, h) => h !== s);
        t(a.length ? a : void 0);
      }}
            >
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </div>
        `;
    })}
      <div class="row wide state-color-add">
        <button
          @click=${() => t([
      ...n,
      // A fresh rule defaults to a threshold: the numeric case is what
      // both #68 and #82 ask for, and it's the one that needs no typing.
      { above: 0, color: "#ff0000" }
    ])}
        >
          <ha-icon icon="mdi:plus"></ha-icon>Add rule
        </button>
      </div>
    `;
  }
  /**
   * Entity ids to scope a picker to for something sitting at (x, y), or
   * undefined for "offer everything".
   *
   * An element inside an Area linked to a Home Assistant area gets its pickers
   * scoped to that area, unless the area's own "Filter entities" toggle turns
   * that off. Recomputed on every render from the live coordinates, so it
   * tracks the element as it's dragged in/out of the polygon, even before the
   * form reopens.
   */
  /**
   * The Area actively scoping the selected element's entity picker, if any —
   * i.e. the element is a device/furniture, it sits inside an Area, and that
   * Area is linked to an HA area with filtering on. The canvas animates this
   * one so it is obvious *which room you are working in* and why the picker
   * is short; nothing else in the editor communicated that.
   */
  _scopingAreaId() {
    if (this._selection.length !== 1) return;
    const e = this._selection[0], t = this._floor(), i = e.kind === "item" ? t.items.find((r) => r.id === e.id) : e.kind === "furniture" ? t.furniture.find((r) => r.id === e.id) : void 0;
    if (!i) return;
    const n = Zn(t, i.x, i.y);
    if (_n(n))
      return qt(this.hass, n.haArea).length ? n.id : void 0;
  }
  _areaEntitiesAt(e, t) {
    const i = Zn(this._floor(), e, t);
    return _n(i) ? { entities: qt(this.hass, i.haArea), name: i.name } : void 0;
  }
  /** Every entity in `area`'s linked HA area not already placed as an item on this floor. */
  _pendingAreaEntities(e) {
    if (!e.haArea) return [];
    const t = new Set(this._floor().items.map((i) => i.entity));
    return qt(this.hass, e.haArea).filter((i) => !t.has(i));
  }
  /**
   * Add a device for every entity registered to `area`'s linked HA area that
   * isn't already placed as an item on this floor, laid out across the
   * polygon's interior (`layoutPointsInPolygon`) so the new icons spread out
   * instead of stacking on top of each other.
   */
  _addAreaEntities(e) {
    const t = this._pendingAreaEntities(e);
    if (!t.length) return;
    const i = Bu(e.points, t.length), n = t.map((r, o) => {
      const s = Nn(r);
      return {
        id: H("item"),
        entity: r,
        x: Math.round(i[o].x),
        y: Math.round(i[o].y),
        kind: s,
        showState: s === "sensor",
        showIcon: !0,
        size: Le
      };
    });
    this._commitFloor({ items: [...this._floor().items, ...n] }), this._selection = n.map((r) => ({ kind: "item", id: r.id }));
  }
  /** Patch a single field on one of a tracker's sensor sub-objects (X / Y axis). */
  _updateTrackerSensor(e, t, i) {
    const n = (this._floor().trackers ?? []).find((o) => o.id === e);
    if (!n) return;
    if (i === null) {
      this._updateTracker(e, { [t]: void 0 });
      return;
    }
    const r = n[t] ?? { entity: "", min: 0, max: 5 };
    this._updateTracker(e, { [t]: { ...r, ...i } });
  }
  _patchConfig(e) {
    this._commit({ ...this._config, ...e });
  }
  /**
   * Live variants for continuous controls (sliders, color pickers, typing):
   * one undo snapshot per edit burst — keyed by element and fields — then
   * plain emits, instead of a full-config clone per input event.
   */
  _beginLive(e, t, i) {
    const n = `${e}:${t}:${Object.keys(i).sort().join(",")}`;
    this._liveEditKey !== n && this._pushHistory(n);
  }
  _updateOpeningLive(e, t) {
    this._beginLive("opening", e, t), this._emitFloor({
      openings: this._floor().openings.map((i) => i.id === e ? { ...i, ...t } : i)
    });
  }
  _updateItemLive(e, t) {
    this._beginLive("item", e, t), this._emitFloor({
      items: this._floor().items.map((i) => i.id === e ? { ...i, ...t } : i)
    });
  }
  _updateTextLive(e, t) {
    this._beginLive("text", e, t), this._emitFloor({
      texts: this._floor().texts.map((i) => i.id === e ? { ...i, ...t } : i)
    });
  }
  _updateFurnitureLive(e, t) {
    this._beginLive("furniture", e, t), this._emitFloor({
      furniture: this._floor().furniture.map((i) => i.id === e ? { ...i, ...t } : i)
    });
  }
  _updateTrackerLive(e, t) {
    this._beginLive("tracker", e, t), this._emitFloor({
      trackers: (this._floor().trackers ?? []).map((i) => i.id === e ? { ...i, ...t } : i)
    });
  }
  _updateAreaLive(e, t) {
    this._beginLive("area", e, t), this._emitFloor({
      areas: (this._floor().areas ?? []).map((i) => i.id === e ? { ...i, ...t } : i)
    });
  }
  _patchConfigLive(e) {
    this._beginLive("config", "", e), this._emit({ ...this._config, ...e });
  }
  _updateWallLive(e, t) {
    this._beginLive("wall", e, t), this._emitFloor({
      walls: this._floor().walls.map((i) => i.id === e ? { ...i, ...t } : i)
    });
  }
  _patchFloorLive(e) {
    this._beginLive("floor", this._activeFloorId, e), this._emitFloor(e);
  }
  /** Route a form patch to the right per-kind update helper (commit or burst). */
  _applyElementPatch(e, t, i, n) {
    switch (e) {
      case "opening":
        n ? this._updateOpeningLive(t, i) : this._updateOpening(t, i);
        break;
      case "item":
        n ? this._updateItemLive(t, i) : this._updateItem(t, i);
        break;
      case "text":
        n ? this._updateTextLive(t, i) : this._updateText(t, i);
        break;
      case "furniture":
        n ? this._updateFurnitureLive(t, i) : this._updateFurniture(t, i);
        break;
      case "tracker":
        n ? this._updateTrackerLive(t, i) : this._updateTracker(t, i);
        break;
      case "wall":
        n ? this._updateWallLive(t, i) : this._updateWall(t, i);
        break;
      case "area":
        n ? this._updateAreaLive(t, i) : this._updateArea(t, i);
        break;
    }
  }
  // ---- rendering ----------------------------------------------------------
  // ---- zoom ----------------------------------------------------------------
  _setZoom(e) {
    this._zoom = Math.min(3, Math.max(0.5, Math.round(e * 100) / 100));
  }
  /** Ctrl/Cmd + wheel zooms the canvas (also catches trackpad pinch); plain wheel scrolls. */
  _onCanvasWheel(e) {
    !e.ctrlKey && !e.metaKey || (e.preventDefault(), this._setZoom(this._zoom - Math.sign(e.deltaY) * 0.1));
  }
  /** Reset to 100% (where the stage fits the wrap width) and scroll home. */
  _fitView() {
    this._setZoom(1), this._canvasWrap?.scrollTo({ top: 0, left: 0 });
  }
  /** One-line description of the selected element for the Element header. */
  _selectionSummary(e) {
    const t = this._floor();
    switch (e.kind) {
      case "wall": {
        const i = t.walls.find((n) => n.id === e.id);
        return i ? `Wall · ${Math.round(Math.hypot(i.x2 - i.x1, i.y2 - i.y1))} units` : "Wall";
      }
      case "opening": {
        const i = t.openings.find((n) => n.id === e.id);
        return i ? `${i.type === "door" ? "Door" : "Window"} · ${Math.round(i.length)} units` : "Opening";
      }
      case "item": {
        const i = t.items.find((n) => n.id === e.id);
        return i?.entity ? `Device · ${i.entity}` : "Device";
      }
      case "text": {
        const n = t.texts.find((r) => r.id === e.id)?.text ?? "";
        return n ? `Text · “${n.length > 24 ? `${n.slice(0, 24)}…` : n}”` : "Text";
      }
      case "furniture": {
        const i = t.furniture.find((r) => r.id === e.id);
        if (!i) return "Furniture";
        const n = ap(i.type, this._symbols());
        return `${n.charAt(0).toUpperCase()}${n.slice(1)} · ${Math.round(i.w)}×${Math.round(i.h)}`;
      }
      case "area": {
        const i = (t.areas ?? []).find((n) => n.id === e.id);
        return i ? `Area · ${i.name || `${i.points.length}-point`}` : "Area";
      }
      default: {
        const i = (t.trackers ?? []).find((n) => n.id === e.id);
        return i ? `Tracker · ${Math.round(i.w)}×${Math.round(i.h)}` : "Tracker";
      }
    }
  }
  _renderGrid() {
    const { width: e, height: t } = this._config, i = this.grid, n = `${e}x${t}x${i}`;
    if (this._gridCache?.key === n) return this._gridCache.lines;
    const r = [];
    for (let o = 0; o <= e; o += i)
      r.push(_`<line x1=${o} y1="0" x2=${o} y2=${t} class="grid" />`);
    for (let o = 0; o <= t; o += i)
      r.push(_`<line x1="0" y1=${o} x2=${e} y2=${o} class="grid" />`);
    return this._gridCache = { key: n, lines: r }, r;
  }
  _isSel(e, t) {
    return this._selection.some((i) => i.kind === e && i.id === t);
  }
  /**
   * The second toolbar row: shows controls and hints for whatever you're
   * currently doing — options for the active drawing tool, or actions for the
   * current selection. This keeps contextual controls (which come and go) out
   * of the always-present top row.
   */
  _renderContextBar() {
    const e = this._tool;
    let t, i;
    if (e === "wall")
      t = "Wall", i = p`
        <button
          class=${this._freeWalls ? "" : "active"}
          aria-pressed=${!this._freeWalls}
          title="Snap walls to horizontal/vertical and existing corners (off = draw freely)"
          @click=${() => {
        this._freeWalls = !this._freeWalls;
      }}
        >
          straighten
        </button>
        <span class="ctx-hint">Drag to draw. Endpoints snap to nearby corners to close rooms.</span>
      `;
    else if (e === "tracker")
      t = "Tracker", i = p`
        <span class="ctx-hint"
          >Drag on the canvas to draw the tracked area; bind one or two
          distance sensors in the Element editor.</span
        >
      `;
    else if (e === "area") {
      t = "Area";
      const n = this._draftArea?.points.length ?? 0;
      i = p`
        <span class="shape-toggle">
          <button class=${this._areaShape === "polygon" ? "on" : ""} @click=${() => {
        this._areaShape = "polygon", this._draftTracker = null;
      }}>Polygon</button>
          <button class=${this._areaShape === "rect" ? "on" : ""} @click=${() => {
        this._areaShape = "rect", this._draftArea = null, this._areaHover = null;
      }}>Rectangle</button>
        </span>
        <span class="ctx-hint">
          ${this._areaShape === "rect" ? "Drag on the canvas to draw a rectangular room." : n === 0 ? "Click to start a room outline; points snap to nearby corners." : n < 3 ? `${n} point${n === 1 ? "" : "s"} placed — click to add more (3+ to close).` : `${n} points placed — click the first point to close the room, or keep adding.`}
        </span>
      `;
    } else if (e === "door" || e === "window")
      t = e === "door" ? "Door" : "Window", i = p`
        <label class="ctx-field">
          Length
          <input
            class="num"
            type="number"
            min="1"
            .value=${String(this._defaultOpeningLength)}
            title="Default length applied to the next ${e} you place"
            @change=${(n) => {
        this._defaultOpeningLength = Math.max(
          1,
          Number(n.target.value) || this._defaultOpeningLength
        );
      }}
          />
        </label>
        <span class="ctx-hint">Click on a wall to drop a ${e}; it snaps onto the wall.</span>
      `;
    else {
      t = "Select";
      const n = this._selection.length;
      i = n === 0 ? p`<span class="ctx-hint"
              >Click an element to select it, or drag a box to select several.</span
            >` : p`
              <span class="ctx-count">${n} selected</span>
              <span class="ctx-hint">Properties and actions are in the Element section below.</span>
            `;
    }
    return p`
      <div class="context-bar">
        <span class="ctx-label">${t}</span>
        ${i}
        <span class="ctx-divider"></span>
        ${this._renderSnapControl()}
      </div>
    `;
  }
  /**
   * Snap control rendered at the end of the context bar for every tool. The
   * setting governs placement / drag / wall drawing across all tools, so the
   * control needs to be reachable regardless of which tool is active.
   */
  _renderSnapControl() {
    const e = this._snapMode, t = En(this._config.snap, this.grid), i = [
      { id: "grid", label: "On" },
      { id: "off", label: "Off" },
      { id: "custom", label: "Custom" }
    ], n = e === "grid" ? `Snapping to the ${this.grid}-unit grid.` : e === "off" ? "No snapping — free placement." : `Snap = ${t}% of grid (${this._resolvedSnap} units).`;
    return p`
      <span class="ctx-field-label">Snap</span>
      <div class="seg" role="group" aria-label="Snap mode">
        ${i.map(
      (r) => p`
            <button
              class=${e === r.id ? "active" : ""}
              aria-pressed=${e === r.id}
              title=${r.id === "grid" ? "Snap to the grid" : r.id === "off" ? "Free placement" : "Custom step (% of grid)"}
              @click=${() => this._setSnapMode(r.id)}
            >
              ${r.label}
            </button>
          `
    )}
      </div>
      ${e === "custom" ? p`<input
              class="num"
              type="number"
              min="1"
              step="5"
              .value=${String(t)}
              title="Custom snap step, as a percentage of the grid"
              @change=${(r) => {
      const o = Math.max(
        1,
        Number(r.target.value) || An
      );
      this._patchConfig({ snap: Kt(o, this.grid) });
    }}
            /><span class="ctx-field-label">%</span>` : m}
      <span class="ctx-hint">${n}</span>
    `;
  }
  render() {
    if (!this._config) return p`${m}`;
    const e = this._config, t = this._floor(), i = e.floors ?? [], n = Vr(e.overlayScale), r = this._scopingAreaId(), o = e.showDeadSpaces ? oh(t.walls, t.openings) : [], s = t.items.some((a) => a.glow) ? bh(t.walls, t.openings, (a) => {
      const c = (h) => _t(a, h ? this.hass?.states[h] : void 0);
      return gh(
        a,
        c(a.entity),
        a.secondaryEntity && hi(a) ? _t(
          nu(a),
          this.hass?.states[a.secondaryEntity]
        ) : void 0,
        a.shutterEntity ? pi(this.hass?.states[a.shutterEntity], a.shutterInvert) : void 0,
        ye(a) > 2 && a.extraEntities ? a.extraEntities.map((h) => c(h || a.entity)) : void 0
      );
    }) : t.walls, l = !t.walls.length && !t.openings.length && !t.items.length && !t.texts.length && !t.furniture.length && !(t.trackers ?? []).length && !(t.areas ?? []).length;
    return p`
      <div
        class="editor ${this._fullscreen ? "fullscreen" : ""} ${this.panelMode ? "embedded" : ""}"
        popover=${this._fullscreen && !this.panelMode ? "manual" : m}
        @pointerdown=${this._onEditorPointerDown}
      >
        ${this._floorMenuOpen || this._addMenuOpen ? p`<div
              class="pop-backdrop"
              @click=${() => {
      this._floorMenuOpen = !1, this._addMenuOpen = !1, this._addQuery = "";
    }}
            ></div>` : m}
        <div class="toolbar">
          <!-- Tools — modes; exactly one is active at a time -->
          <div class="seg" role="group" aria-label="Tool">
            ${["select", "wall", "door", "window", "tracker", "area"].map(
      (a) => p`
                <button
                  class=${this._tool === a ? "active" : ""}
                  aria-pressed=${this._tool === a}
                  title=${Xt[a].label}
                  @click=${() => {
        this._tool = a, this._draft = null, this._draftTracker = null, this._draftArea = null, this._areaHover = null;
      }}
                >
                  <ha-icon icon=${Xt[a].icon}></ha-icon>${Xt[a].label}
                </button>`
    )}
          </div>

          <span class="divider"></span>

          <!-- Expand: break out of HA's narrow config dialog into a full-screen
               workspace. Kept next to the tools so it's reachable even when the
               toolbar wraps at dialog width. -->
          ${this.panelMode ? p`<button
                class="apply-btn done-btn"
                title="Änderungen speichern"
                @click=${() => this.dispatchEvent(new CustomEvent("ef-done", { bubbles: !0, composed: !0 }))}
              >
                <ha-icon icon="mdi:check-bold"></ha-icon> Fertig
              </button>
              <button
                class="apply-btn"
                title="Bestehende easy-floorplan-Konfiguration einmalig importieren"
                @click=${() => this.dispatchEvent(new CustomEvent("ef-import-request", { bubbles: !0, composed: !0 }))}
              >
                <ha-icon icon="mdi:file-import-outline"></ha-icon> Import
              </button>${this.panelError ? p`<span class="apply-error">${this.panelError}</span>` : m}` : p`<button
            class=${this._fullscreen ? "active expand-toggle" : "expand-toggle"}
            aria-pressed=${this._fullscreen}
            title=${this._fullscreen ? "Exit full screen (Esc)" : "Edit full screen — more room for the canvas"}
            @click=${() => this._toggleFullscreen()}
          >
            <ha-icon icon=${this._fullscreen ? "mdi:fullscreen-exit" : "mdi:fullscreen"}></ha-icon>
            ${this._fullscreen ? "Exit" : "Expand"}
          </button>`}

          <!-- Apply: save the plan to the dashboard and keep editing (issue
               #198). HA's own Save closes the dialog, and the preview beside
               the editor is too small to judge where an icon really lands, so
               checking one nudge cost a save, a close, a look, then reopening
               and re-expanding the editor. Next to Expand because that is
               where the need bites hardest: the fullscreen workspace covers
               HA's footer, Save included. -->
          <button
            class="apply-btn"
            ?disabled=${this._applyState === "saving"}
            title="Save to the dashboard without closing the editor — the card behind updates"
            @click=${this._apply}
          >
            <ha-icon
              icon=${this._applyState === "saved" ? "mdi:check" : "mdi:content-save-outline"}
            ></ha-icon>
            ${this._applyState === "saved" ? "Saved" : this._applyState === "saving" ? "Saving…" : "Apply"}
          </button>
          ${this._applyError ? p`<span class="apply-error">${this._applyError}</span>` : m}

          <!-- Labels: declutter a dense plan while editing (issue #52). -->
          <button
            class="icon-btn"
            aria-pressed=${this._hideLabels}
            title=${this._hideLabels ? "Show element labels on the canvas" : "Hide element labels — easier to aim on a dense plan"}
            @click=${() => {
      this._hideLabels = !this._hideLabels;
    }}
          >
            <ha-icon
              icon=${this._hideLabels ? "mdi:label-off-outline" : "mdi:label-outline"}
            ></ha-icon>
            Labels
          </button>

          <span class="divider"></span>

          <!-- Insert — one popover for everything droppable on the floor -->
          <span class="pop-wrap">
            <button
              aria-haspopup="true"
              aria-expanded=${this._addMenuOpen}
              @click=${() => {
      this._addMenuOpen = !this._addMenuOpen, this._floorMenuOpen = !1;
    }}
            >
              + Add
            </button>
            ${this._addMenuOpen ? this._renderAddMenu() : m}
          </span>

          <span class="spacer"></span>

          <!-- History -->
          <div class="group">
            <button aria-label="Undo" title="Undo (Ctrl/Cmd+Z)" ?disabled=${!this._history.length} @click=${this._undo}>
              <ha-icon icon="mdi:undo"></ha-icon>
            </button>
            <button aria-label="Redo" title="Redo (Ctrl/Cmd+Shift+Z)" ?disabled=${!this._future.length} @click=${this._redo}>
              <ha-icon icon="mdi:redo"></ha-icon>
            </button>
          </div>

          <span class="divider"></span>

          <!-- Floor — switch + add inline; rename/delete behind the gear -->
          <span class="floors pop-wrap">
            <label>floor</label>
            <select
              @change=${(a) => {
      this._switchFloor(a.target.value), this._canvasWrap?.focus({ preventScroll: !0 });
    }}
            >
              ${i.map(
      (a) => p`<option value=${a.id} .selected=${a.id === this._activeFloorId}>${a.name}</option>`
    )}
            </select>
            <button
              aria-label="Add floor"
              title="Add a floor (copies the current walls)"
              @click=${this._addFloor}
            >
              +
            </button>
            <button
              aria-label="Floor settings"
              title="Rename or delete this floor"
              aria-haspopup="true"
              aria-expanded=${this._floorMenuOpen}
              @click=${() => {
      this._floorMenuOpen = !this._floorMenuOpen, this._addMenuOpen = !1, this._addQuery = "";
    }}
            >
              <ha-icon icon="mdi:cog-outline"></ha-icon>
            </button>
            ${this._floorMenuOpen ? p`<div class="pop">
                  ${this._renderHaFloorRow(t)}
                  <!-- Reorder (issue #66): the safe alternative to cut-and-
                       pasting floor blocks in YAML, which drops/duplicates
                       ids. Position in this list is the switcher order. -->
                  <div class="pop-row">
                    <label>Order</label>
                    <button
                      aria-label="Move floor up"
                      title="Move this floor up the list"
                      ?disabled=${i.length < 2 || i[0]?.id === this._activeFloorId}
                      @click=${() => this._moveFloor(-1)}
                    >
                      <ha-icon icon="mdi:arrow-up"></ha-icon>
                    </button>
                    <button
                      aria-label="Move floor down"
                      title="Move this floor down the list"
                      ?disabled=${i.length < 2 || i[i.length - 1]?.id === this._activeFloorId}
                      @click=${() => this._moveFloor(1)}
                    >
                      <ha-icon icon="mdi:arrow-down"></ha-icon>
                    </button>
                  </div>
                  <div class="pop-row">
                    <label>Rename</label>
                    <input
                      class="floor-name"
                      type="text"
                      .value=${t?.name ?? ""}
                      @change=${(a) => this._renameFloor(this._activeFloorId, a.target.value)}
                    />
                  </div>
                  <!-- Issue #67: switcher-button label, per-floor accent, and
                       which floor the live card opens on. -->
                  <div class="pop-row">
                    <label>Short</label>
                    <input
                      type="text"
                      maxlength="8"
                      placeholder="e.g. GF"
                      title="Short label for the card's floor-switcher button"
                      .value=${t?.short ?? ""}
                      @change=${(a) => this._commitFloor({
      short: a.target.value.trim() || void 0
    })}
                    />
                  </div>
                  <div class="pop-row">
                    <label>Color</label>
                    <input
                      type="color"
                      title="Accent for this floor's switcher button while active"
                      .value=${t?.color ?? "#03a9f4"}
                      @input=${(a) => this._commitFloor({ color: a.target.value })}
                    />
                    <button
                      aria-label="Clear floor color"
                      title="Back to the theme color"
                      ?disabled=${!t?.color}
                      @click=${() => this._commitFloor({ color: void 0 })}
                    >
                      <ha-icon icon="mdi:water-off-outline"></ha-icon>
                    </button>
                  </div>
                  <div class="pop-row">
                    <label>Default</label>
                    <input
                      type="checkbox"
                      title="Open the live card on this floor"
                      .checked=${this._config.defaultFloor === this._activeFloorId}
                      @change=${(a) => this._commit({
      ...this._config,
      defaultFloor: a.target.checked ? this._activeFloorId : void 0
    })}
                    />
                  </div>
                  <button
                    class="danger pop-action"
                    ?disabled=${i.length <= 1}
                    @click=${() => {
      this._deleteFloor(), this._floorMenuOpen = !1;
    }}
                  >
                    <ha-icon icon="mdi:delete-outline"></ha-icon> Delete this floor
                  </button>
                </div>` : m}
          </span>
        </div>

        ${this._renderContextBar()}

        <div class="workspace">
        <div class="canvas-outer">
        <!-- The viewport keeps the canvas's aspect ratio so its height does not
             grow with the zoom level. Otherwise zooming in made this box taller,
             which pushed the zoom buttons (anchored to its bottom-right) down the
             page — you had to chase the + button between clicks. Fullscreen sizes
             the viewport from the available space instead, which is why it never
             had the problem. -->
        <div
          class="canvas-wrap"
          tabindex="0"
          style=${this._fullscreen ? m : `aspect-ratio:${z(e.width, gt)} / ${z(e.height, ai)};`}
          @wheel=${this._onCanvasWheel}
          @contextmenu=${this._onContextMenu}
        >
          ${this._renderContextMenu()}
          <!-- The stage doubles as the card's .plan box for overlay sizing: same
               container query, same --fp-u, so a badge measured in canvas units
               previews here at the size a card of this width would draw it
               (issue #192). The editor never rotates the plan, so the canvas
               width is what 100cqw measures against. -->
          <div class="stage ${n === "plan" ? "scale-plan" : ""}"
               style="aspect-ratio: ${z(e.width, gt)} / ${z(
      e.height,
      ai
    )}; width:${this._zoom * 100}%;
                   --fp-plan-w: ${z(e.width, gt)};${Vd(
      e.skin
    )}${Nu(e.palette)}">
            <!-- Keyed on the skin and the palette, for the repaint reason
                 documented on the card's SVG (issue #122): a var() inside a
                 presentation attribute does not repaint when the custom
                 property changes, so without this the canvas kept the previous
                 skin's doors and room fills — and, since issue #265, would show
                 a palette colour's old value while you were editing it. -->
            ${gs(
      `${e.skin ?? ""}|${Ru(e.palette)}`,
      _`<svg
              viewBox="0 0 ${e.width} ${e.height}"
              preserveAspectRatio="none"
              class=${this._tool}
              @pointerdown=${this._onCanvasDown}
              @pointermove=${this._onCanvasMove}
              @pointerup=${this._onCanvasUp}
              @pointercancel=${this._onPointerCancel}
            >
              <rect
                x="0"
                y="0"
                width=${e.width}
                height=${e.height}
                fill=${e.background ?? Ni}
              />
              ${t.image ? _`<image href=${t.image} x="0" y="0" width=${e.width} height=${e.height}
                            preserveAspectRatio=${Eu(t.imageFit)}
                            opacity=${t.imageOpacity ?? 1} />` : m}
              ${this._renderGrid()}
              ${Wt(
        t.areas ?? [],
        (a, c) => a.id || c,
        (a) => this._renderAreaSel(a, r)
      )}
              <!-- Dead spaces (issue #88), same layer position as the card so
                   what you draw is what you get. Live while you draw: closing
                   the last wall of a shaft hatches it, and dropping a door into
                   it clears the hatching again — which is the fastest way to
                   see that the card agrees with you about what is sealed. -->
              ${o.length ? _`${Ou(`${this._wallMaskId}-dead`)}
                      ${o.map(
        (a) => Mu(a, `${this._wallMaskId}-dead`)
      )}` : m}
              <!-- Light pools (issue #6), same layer position as the card so
                   what you place is what you get. Previewed at full strength
                   with no hass in the editor, so the radius is adjustable
                   without having to turn the real light on. -->
              ${xh(
        t.furniture,
        e.width,
        e.height,
        `${this._wallMaskId}-glowmask`,
        this._symbols()
      )}
              <g class="fp-glows"
                 mask=${t.furniture.length ? `url(#${this._wallMaskId}-glowmask)` : m}>
                ${t.items.map((a, c) => {
        if (!a.glow) return m;
        const h = uh(a, this.hass?.states[a.entity]);
        return h ? vh(a, h, `${this._wallMaskId}-glow-${c}`, s) : m;
      })}
              </g>
              ${// Radius guide for the selected glow (issue #108). Sizing an
      // unlit light would otherwise be blind, now that an off light
      // correctly draws nothing. Editor-only chrome, like the
      // tracker zone outline.
      //
      // Deliberately the *configured* radius, not the brightness-
      // scaled one (issue #123): this is the handle for the value you
      // are setting, which is the pool's size at full brightness. A
      // guide that shrank as the bulb dimmed would move while you
      // dragged it, and would never show the size you actually typed.
      t.items.map(
        (a) => a.glow && this._isSel("item", a.id) ? _`<circle class="glow-guide" cx=${a.x} cy=${a.y}
                                  r=${z(a.glowRadius, Ft)} />` : m
      )}
              ${t.furniture.map((a) => this._renderFurnitureSel(a))}
              ${Cu(t.openings, e.width, e.height, this._wallMaskId)}
              ${t.walls.map((a) => this._renderWall(a))}
              <!-- Room outlines, same layer position as the card so what you
                   place is what you get. Only a static borderColor draws here,
                   there being no hass to resolve a live color from — but the
                   clip ids are passed anyway, so wiring a live preview in later
                   cannot silently land on the unclipped path. -->
              <g mask=${`url(#${this._wallMaskId})`}>
                ${(t.areas ?? []).map(
        (a, c) => Pu(a, void 0, `${this._wallMaskId}-area-${c}`)
      )}
              </g>
              ${Wt(
        // Keyed by id: switching floors must create fresh DOM. Reused
        // nodes would CSS-transition from the previous floor's opening
        // state — a window briefly plays a door swing (issue #50).
        t.openings,
        (a, c) => a.id || c,
        (a) => this._renderOpeningSel(a)
      )}
              ${Wt(
        t.trackers ?? [],
        (a, c) => a.id || c,
        (a) => this._renderTrackerSel(a)
      )}
              ${this._draftTracker ? _`<rect class="tracker-draft"
                              x=${Math.min(this._draftTracker.x0, this._draftTracker.x1)}
                              y=${Math.min(this._draftTracker.y0, this._draftTracker.y1)}
                              width=${Math.abs(this._draftTracker.x1 - this._draftTracker.x0)}
                              height=${Math.abs(this._draftTracker.y1 - this._draftTracker.y0)}
                              rx="4" />` : m}
              ${this._draft ? _`<g class="fp-wall-neon"><line x1=${this._draft.x1} y1=${this._draft.y1}
                              x2=${this._draft.x2} y2=${this._draft.y2}
                              class="wall draft" mask=${`url(#${this._wallMaskId})`}
                              stroke-width=${te} /></g>` : m}
              ${this._renderAreaDraft()}
              ${this._guides.map(
        (a) => a.axis === "x" ? _`<line class="fp-guide" x1=${a.value} x2=${a.value} y1="0" y2=${e.height} />` : _`<line class="fp-guide" y1=${a.value} y2=${a.value} x1="0" x2=${e.width} />`
      )}
              ${this._marquee ? _`<rect x=${Math.min(this._marquee.x0, this._marquee.x1)}
                              y=${Math.min(this._marquee.y0, this._marquee.y1)}
                              width=${Math.abs(this._marquee.x1 - this._marquee.x0)}
                              height=${Math.abs(this._marquee.y1 - this._marquee.y0)}
                              class="marquee" />` : m}
            </svg>`
    )}
            <div class="items">
              ${t.texts.map((a) => this._renderTextOverlay(a, e, n))}
              ${t.openings.filter((a) => bu(a)).map((a) => this._renderShutterMarkOverlay(a, e, n))}
              ${t.openings.filter((a) => xu(a)).map((a) => this._renderOpeningMarkOverlay(a, e, n))}
              ${t.items.map((a) => this._renderItemOverlay(a, e, n))}
            </div>
          </div>
        </div>
        ${l && !this._draft && !this._draftTracker && !this._draftArea ? p`<div class="empty-hint">
              <div>
                <b>Draw your first room:</b> pick the <b>Wall</b> tool and drag on the canvas.<br />
                Then drop doors, windows and devices onto it.
              </div>
            </div>` : m}
        <div class="zoom-overlay">
          <button aria-label="Zoom out" title="Zoom out" @click=${() => this._setZoom(this._zoom - 0.25)}>
            <ha-icon icon="mdi:minus"></ha-icon>
          </button>
          <button class="zoom-val-btn" title="Reset zoom to 100%" @click=${() => this._setZoom(1)}>
            ${Math.round(this._zoom * 100)}%
          </button>
          <button aria-label="Zoom in" title="Zoom in" @click=${() => this._setZoom(this._zoom + 0.25)}>
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>
          <button aria-label="Fit to view" title="Fit to view" @click=${this._fitView}>
            <ha-icon icon="mdi:fit-to-screen-outline"></ha-icon>
          </button>
        </div>
        </div>

        <div class="side">
          ${this._renderElementEdit()}
          ${this._renderPanel()}
        </div>
        </div>
      </div>
    `;
  }
  /**
   * `ha-entity-picker` when defined, else a plain entity-id input — mirrors
   * the icon-picker fallback so entity binding never silently dead-ends when
   * the helper load fails or the editor runs outside HA.
   */
  /**
   * Render a FormSpec: real `<ha-form>` (native HA selectors) when the
   * element is defined, otherwise the same schema through plain inputs.
   * Patches route through `apply(patch, live)` — `live` marks continuous
   * fields (typing, sliders) for the burst-history path.
   */
  _renderForm(e, t) {
    return customElements.get("ha-form") ? p`<ha-form
        .hass=${this.hass}
        .data=${e.data}
        .schema=${e.fields}
        .computeLabel=${Pp}
        .computeHelper=${Fp}
        @value-changed=${(i) => {
      i.stopPropagation();
      const n = sp(e.data, i.detail.value, e.fields), r = er(n, e.fields), o = Object.keys(r);
      if (!o.length) return;
      const s = o.length === 1 && Jn(e.fields.find((l) => l.name === o[0]));
      t(e.toPatch(r), s);
    }}
      ></ha-form>` : p`${e.fields.map((i) => this._renderFallbackField(e, i, t))}`;
  }
  _applyFallback(e, t, i, n, r) {
    const o = er({ [t.name]: i }, e.fields);
    t.name in o && r(e.toPatch(o), n && Jn(t));
  }
  /** One plain-input row per schema field — the outside-HA / load-failure path. */
  _renderFallbackField(e, t, i) {
    const n = e.data[t.name], r = t.selector;
    if ("select" in r) {
      const o = r.select, s = o.options;
      if (o.custom_value) {
        const l = `sel-${t.name}-${s.length}`;
        return p`<div class="row wide">
          <label>${t.label}</label>
          <input
            type="text"
            list=${l}
            .value=${String(n ?? "")}
            @change=${(a) => this._applyFallback(e, t, a.target.value, !1, i)}
          />
          <datalist id=${l}>
            ${s.map((a) => p`<option value=${a.value}></option>`)}
          </datalist>
        </div>`;
      }
      return p`<div class="row">
        <label>${t.label}</label>
        <select
          .value=${String(n ?? "")}
          @change=${(l) => this._applyFallback(e, t, l.target.value, !1, i)}
        >
          ${s.map(
        (l) => p`<option value=${l.value} ?selected=${l.value === n}>${l.label}</option>`
      )}
        </select>
      </div>`;
    }
    if ("boolean" in r)
      return p`<div class="row">
        <label>${t.label}</label>
        <input
          type="checkbox"
          .checked=${!!n}
          @change=${(o) => this._applyFallback(e, t, o.target.checked, !1, i)}
        />
      </div>`;
    if ("number" in r) {
      const o = r.number, s = o.mode === "slider";
      return p`<div class="row">
        <label>${t.label}</label>
        ${s ? p`<input
              type="range"
              min=${o.min ?? 0}
              max=${o.max ?? 100}
              step=${o.step ?? 1}
              .value=${String(n ?? o.min ?? 0)}
              @input=${(l) => this._applyFallback(e, t, Number(l.target.value), !0, i)}
            />` : m}
        <input
          class="num"
          type="number"
          min=${o.min ?? m}
          max=${o.max ?? m}
          step=${o.step ?? m}
          .value=${String(n ?? "")}
          @change=${(l) => {
        const a = l.target;
        this._applyFallback(
          e,
          t,
          a.value === "" ? void 0 : Number(a.value),
          !1,
          i
        ), a.value = String(e.data[t.name] ?? "");
      }}
        />
      </div>`;
    }
    if ("entity" in r) {
      const o = r.entity;
      return p`<div class="row wide">
        <label>${t.label}</label>
        ${this._renderEntityPicker(
        String(n ?? ""),
        (s) => this._applyFallback(e, t, s, !1, i),
        o.filter?.[0]?.domain,
        o.include_entities
      )}
      </div>`;
    }
    return "icon" in r ? p`<div class="row wide">
        <label>${t.label}</label>
        <input
          type="text"
          placeholder=${r.icon.placeholder ?? "mdi:…"}
          .value=${String(n ?? "")}
          @change=${(o) => this._applyFallback(e, t, o.target.value, !1, i)}
        />
      </div>` : "ui_action" in r ? p`${m}` : p`<div class="row">
      <label>${t.label}</label>
      <input
        type="text"
        .value=${String(n ?? "")}
        @input=${(o) => this._applyFallback(e, t, o.target.value, !0, i)}
      />
    </div>`;
  }
  _renderEntityPicker(e, t, i, n) {
    return customElements.get("ha-entity-picker") ? p`<ha-entity-picker
        .hass=${this.hass}
        .value=${e}
        .includeDomains=${i}
        .includeEntities=${n}
        allow-custom-entity
        @value-changed=${(r) => t(r.detail.value ?? "")}
      ></ha-entity-picker>` : p`<input
      type="text"
      placeholder="sensor.example"
      .value=${e}
      @change=${(r) => t(r.target.value)}
    />`;
  }
  /**
   * Attribute field for the hand-rolled rows, mirroring
   * {@link _renderEntityPicker}: HA's own attribute dropdown when the frontend
   * has registered it, a plain text input otherwise.
   *
   * The dropdown is the whole point — it lists the attributes the entity
   * *actually has*, which is what `ha-form`'s `attribute` selector gives the
   * device's own Attribute field. A repeatable row cannot go through `ha-form`,
   * but that is no reason for it to be a worse control: typing `curent_temp`
   * into a free-text box fails silently at render time, which is exactly the
   * bug a picker cannot have.
   *
   * `entityId` is what the attributes are listed from — the row's own entity
   * when it names one, else the device's, which is the same fallback the
   * reading itself resolves through.
   */
  _renderAttributePicker(e, t, i, n) {
    return customElements.get("ha-entity-attribute-picker") && e ? p`<ha-entity-attribute-picker
        class="reading-attr"
        .hass=${this.hass}
        .entityId=${e}
        .value=${t}
        allow-custom-value
        title=${n ?? m}
        @value-changed=${(r) => i(r.detail.value ?? "")}
      ></ha-entity-attribute-picker>` : p`<input
      type="text"
      class="reading-attr"
      placeholder="attribute"
      title=${n ?? m}
      .value=${t}
      @change=${(r) => i(r.target.value)}
    />`;
  }
  /**
   * Icon field for the hand-rolled rows (issue #106), mirroring
   * {@link _renderEntityPicker}: HA's searchable picker when the frontend has
   * registered it, a plain text input otherwise. Used by the state-rule list,
   * which cannot go through `ha-form` because it is repeatable, and by the
   * device's own icon row that sits beside it (issue #127).
   */
  _renderIconPicker(e, t, i) {
    return customElements.get("ha-icon-picker") ? p`<ha-icon-picker
        class="rule-icon"
        .hass=${this.hass}
        .value=${e}
        placeholder=${i?.placeholder ?? "Icon"}
        title=${i?.title ?? m}
        @value-changed=${(n) => t(n.detail.value ?? "")}
      ></ha-icon-picker>` : p`<input
      type="text"
      class="rule-icon"
      placeholder=${i?.placeholder ?? "mdi:blinds"}
      title=${i?.title ?? m}
      .value=${e}
      @change=${(n) => t(n.target.value)}
    />`;
  }
  /** Toggle the full-screen workspace. */
  _toggleFullscreen() {
    this.panelMode || (this._fullscreen = !this._fullscreen, this._fullscreen && this._canvasWrap && (this._canvasWrap.style.width = "", this._canvasWrap.style.height = ""), this._floorMenuOpen = !1, this._addMenuOpen = !1, this._addQuery = "");
  }
  /**
   * The "+ Add" popover: device, text, then every symbol as its real glyph.
   *
   * The grid is searchable and grouped (issue #90). It was 26 fixed cells over
   * six rows, which was already the tallest thing in the editor; with a
   * community library behind it the list only grows, so the query filters on id,
   * name, category and the symbol's own keywords — "couch" finds the sofa.
   */
  _renderAddMenu() {
    const e = () => {
      this._addMenuOpen = !1, this._addQuery = "";
    }, t = this._symbols(), i = go(t).filter((o) => $d(o, this._addQuery)), n = !this._addQuery.trim();
    let r = "";
    return p`
      <div class="pop left add-pop">
        <button
          class="add-entry"
          @click=${() => {
      this._addItem("generic"), e();
    }}
        >
          <ha-icon icon="mdi:lightbulb-outline"></ha-icon> Device
        </button>
        <button
          class="add-entry"
          @click=${() => {
      this._addText(), e();
    }}
        >
          <ha-icon icon="mdi:format-text"></ha-icon> Text
        </button>
        <div class="furn-search">
          <ha-icon icon="mdi:magnify"></ha-icon>
          <input
            type="search"
            placeholder="Search furniture"
            .value=${this._addQuery}
            @input=${(o) => {
      this._addQuery = o.target.value;
    }}
            @keydown=${(o) => {
      o.key === "Escape" && this._addQuery && (o.stopPropagation(), this._addQuery = "");
    }}
          />
        </div>
        <div class="add-furn-scroll">
          ${i.length ? i.map((o) => {
      const s = n && o.category !== r ? o.category : "";
      return r = o.category, p`${s ? p`<div class="furn-group">${s}</div>` : m}
                  ${this._renderFurnCell(o, e)}`;
    }) : p`<div class="furn-empty">No symbol matches “${this._addQuery}”</div>`}
        </div>
      </div>
    `;
  }
  /** One picker cell: the symbol drawn at its own default size, plus its name. */
  _renderFurnCell(e, t) {
    const { w: i, h: n } = e.size, r = Math.max(i, n) * 0.25 + 6, o = `${-i / 2 - r} ${-n / 2 - r} ${i + r * 2} ${n + r * 2}`;
    return p`
      <button
        class="furn-cell"
        title=${e.name}
        @click=${() => {
      this._addFurniture(e.id), t();
    }}
      >
        <svg viewBox=${o}>
          ${Wn(
      { id: "preview", type: e.id, x: 0, y: 0, w: i, h: n },
      void 0,
      this._symbols()
    )}
        </svg>
        <span>${e.name}</span>
      </button>
    `;
  }
  /**
   * Per-element editor area, rendered BELOW the canvas with a small title.
   * Kept separate from the project panel so users can tell the two apart, and
   * separate from the context bar so the bar's height stays stable across
   * selection changes (the canvas no longer jumps when you click around).
   */
  _renderElementEdit() {
    const e = this._selection.length, t = this._primary();
    if (e === 0 || !t)
      return p`
        <section class="edit-area">
          <h3 class="section-title">Element</h3>
          <p class="hint">Select an element on the canvas to edit its properties here.</p>
        </section>
        ${this._renderTemplates()}
      `;
    const i = e > 1 ? `${e} elements selected` : this._selectionSummary(t), n = e > 1 ? "mdi:select-group" : Np[t.kind];
    return p`
      <section class="edit-area">
        <div class="edit-head">
          <ha-icon icon=${n}></ha-icon>
          <span class="edit-title" title=${i}>${i}</span>
          <span class="head-spacer"></span>
          ${(() => {
      const r = this._floor(), o = this._selection.every((s) => Xe(r, s));
      return p`<button
              class=${o ? "on" : ""}
              aria-label=${o ? "Unlock" : "Lock in place"}
              aria-pressed=${o ? "true" : "false"}
              title=${o ? "Unlock — let it be dragged again" : "Lock in place — it can still be selected and edited, just not moved"}
              @click=${() => this._setLocked(!o)}
            >
              <ha-icon icon=${o ? "mdi:lock" : "mdi:lock-open-variant-outline"}></ha-icon>
            </button>`;
    })()}
          <button aria-label="Save as template" title="Als Vorlage speichern" @click=${this._saveTemplate}>
            <ha-icon icon="mdi:content-save-outline"></ha-icon>
          </button>
          <button aria-label="Duplicate" title="Duplicate (Ctrl/Cmd+D)" @click=${this._duplicate}>
            <ha-icon icon="mdi:content-duplicate"></ha-icon>
          </button>
          <button class="danger" aria-label="Delete" title="Delete (Del)" @click=${this._deleteSelected}>
            <ha-icon icon="mdi:delete-outline"></ha-icon>
          </button>
        </div>
        ${e > 1 ? p`<p class="hint">
              Edit elements one at a time. Drag any selected element to move the whole group.
            </p>` : p`${this._renderAreaScopeHint()}
              <div class="rows">${this._renderSelectionEditor()}</div>`}
      </section>
    `;
  }
  _renderWall(e) {
    const t = this._isSel("wall", e.id), i = t && !e.locked;
    return _`
      <g>
        <line x1=${e.x1} y1=${e.y1} x2=${e.x2} y2=${e.y2}
              class="wall-hit"
              @pointerdown=${(n) => this._startDrag(n, { kind: "wall", id: e.id })} />
        <g class="fp-wall-neon"><line x1=${e.x1} y1=${e.y1} x2=${e.x2} y2=${e.y2}
              class="wall ${t ? "selected" : ""}"
              mask=${`url(#${this._wallMaskId})`}
              style=${Th(e.thickness)} stroke-linecap="round" /></g>
        ${i ? _`
                <circle cx=${e.x1} cy=${e.y1} r="9" class="handle"
                        @pointerdown=${(n) => this._startDrag(n, { kind: "wall", id: e.id }, 1)} />
                <circle cx=${e.x2} cy=${e.y2} r="9" class="handle"
                        @pointerdown=${(n) => this._startDrag(n, { kind: "wall", id: e.id }, 2)} />` : m}
      </g>`;
  }
  _renderOpeningSel(e) {
    const t = this._isSel("opening", e.id);
    return _`
      <g class="opening-hit"
         @pointerdown=${(i) => this._startDrag(i, { kind: "opening", id: e.id })}>
        ${Su(e, {
      color: t ? "var(--primary-color, #03a9f4)" : Dr,
      // The closed colour previews here too (issue #228) — unless this is
      // the selected opening, whose whole symbol goes blue to show that.
      inactive: t ? void 0 : e.inactiveColor,
      open: Hi(e),
      // Draw sliding / rolling openings partly open in the editor so the
      // motion is visible — closed, both look like a plain band, which
      // would make the Motion / Slide / Style controls appear inert.
      amount: j(e) !== "swing" ? 0.55 : void 0,
      // Shutter previewed half-rolled so the layer is visible while
      // configuring, whatever the live state.
      shutter: e.shutterEntity ? { amount: 0.55, style: bt(e), flip: e.shutterFlipV } : void 0
    })}
      </g>`;
  }
  /**
   * Render a Tracker in the editor SVG with its zone outline visible (so the
   * user can grab/resize it) plus a hit overlay for drag-to-move and a dashed
   * selection rectangle when active.
   */
  _renderTrackerSel(e) {
    const t = this._isSel("tracker", e.id), i = qn(this.hass?.states, e.xSensor?.entity), n = qn(this.hass?.states, e.ySensor?.entity), r = Tn(this.hass?.states, e.xSensor?.presence), o = Tn(this.hass?.states, e.ySensor?.presence);
    return _`
      <g class="tracker-hit ${t ? "selected" : ""}"
         @pointerdown=${(s) => this._startDrag(s, { kind: "tracker", id: e.id })}>
        ${Fu(e, {
      xReading: i,
      yReading: n,
      xPresent: r,
      yPresent: o
    })}
        <rect x=${e.x} y=${e.y} width=${e.w} height=${e.h}
              transform="rotate(${e.angle ?? 0} ${e.x + e.w / 2} ${e.y + e.h / 2})"
              class="tracker-hit-rect" />
        ${t ? _`<rect x=${e.x - 4} y=${e.y - 4}
                        width=${e.w + 8} height=${e.h + 8}
                        transform="rotate(${e.angle ?? 0} ${e.x + e.w / 2} ${e.y + e.h / 2})"
                        class="tracker-outline" />` : m}
      </g>`;
  }
  _renderFurnitureSel(e) {
    const t = this._isSel("furniture", e.id);
    return _`
      <g class="furn-hit ${t ? "selected" : ""}"
         @pointerdown=${(i) => this._startDrag(i, { kind: "furniture", id: e.id })}>
        ${Wn(e, void 0, this._symbols())}
        ${t ? _`<rect x=${e.x - e.w / 2 - 4} y=${e.y - e.h / 2 - 4}
                        width=${e.w + 8} height=${e.h + 8}
                        transform="rotate(${e.angle ?? 0} ${e.x} ${e.y})"
                        class="furn-outline" />` : m}
      </g>`;
  }
  /**
   * A committed Area: the translucent fill (shared with the live card),
   * a transparent hit-polygon for click-to-select and whole-shape drag, and
   * — while selected — a heavier outline plus one draggable handle per
   * vertex (decision #1 in areas.md: vertices reshape independently, with
   * no cross-element corner-stretch).
   */
  /**
   * States in words what the canvas animation shows: this element sits in a
   * linked room, so its entity picker only lists that room's entities. Colour
   * alone can't carry that, and the off-switch lives on the Area element.
   */
  _renderAreaScopeHint() {
    const e = this._scopingAreaId();
    if (!e) return m;
    const t = (this._floor().areas ?? []).find((n) => n.id === e), i = t?.name ? t.name : "this area";
    return p`<p class="hint area-scope-hint">
      <ha-icon icon="mdi:vector-polygon"></ha-icon>
      <span>Only entities in <strong>${i}</strong> are listed.</span>
      <button
        class="link-btn"
        title="Turn off Filter entities for this area — every entity becomes selectable"
        @click=${() => this._updateArea(e, { filterEntities: !1 })}
      >
        Show all
      </button>
    </p>`;
  }
  _renderAreaSel(e, t) {
    const i = this._isSel("area", e.id), n = e.id === t, r = e.points.map((o) => `${o.x},${o.y}`).join(" ");
    return _`
      <g class="area-hit ${i ? "selected" : ""} ${n ? "scoping" : ""}">
        ${n ? _`<polygon points=${r} class="area-scoping" />` : m}
        ${Lu(e)}
        <polygon points=${r} class="area-hit-shape"
                 @pointerdown=${(o) => this._startDrag(o, { kind: "area", id: e.id })} />
        ${i ? _`<polygon points=${r} class="area-outline" />` : m}
        ${// Outline yes, vertex handles no, for a pinned room — same reasoning
    // as the wall's endpoints (issue #191): still visibly selected, with
    // nothing on it that pretends to be draggable.
    i && !e.locked ? e.points.map(
      (o, s) => _`
                  <circle cx=${o.x} cy=${o.y} r="7" class="handle"
                          @pointerdown=${(l) => this._startDrag(l, { kind: "area", id: e.id }, void 0, s)} />`
    ) : m}
      </g>`;
  }
  /**
   * The in-progress Area draft: committed vertices as dots, straight segments
   * between them, and — while a live pointer position is known — a dashed
   * "rubber band" segment from the last vertex to the cursor. Once 3+ points
   * are down the starting vertex is drawn larger/hollow so it's visually
   * obvious that clicking it closes the polygon (see `_onCanvasDown`).
   */
  _renderAreaDraft() {
    const e = this._draftArea;
    if (!e) return m;
    const t = e.points, i = t.map((s) => `${s.x},${s.y}`).join(" "), n = t[t.length - 1], r = t.length >= 3, o = this._areaHover;
    return _`
      <g class="area-draft">
        ${t.length > 1 ? _`<polyline points=${i} class="area-draft-line" />` : m}
        ${o ? _`<line x1=${n.x} y1=${n.y} x2=${o.x} y2=${o.y}
                        class="area-draft-hover" />` : m}
        ${t.map(
      (s, l) => l === 0 && r ? _`<circle cx=${s.x} cy=${s.y} r="9" class="area-draft-start" />` : _`<circle cx=${s.x} cy=${s.y} r="5" class="area-draft-point" />`
    )}
      </g>`;
  }
  /**
   * The card's shutter badge, previewed (issue #74 follow-up) — an opening
   * with both entities bound shows the shutter's own icon beside it, and the
   * editor is where you find out whether it lands somewhere sensible.
   *
   * Inert here: the canvas selects and drags openings by clicking them, and a
   * badge that swallowed those clicks would make the opening under it awkward
   * to grab. On the card it is a control; here it is a picture of one.
   */
  _renderShutterMarkOverlay(e, t, i) {
    const n = e.shutterEntity, r = this.hass?.states[n], o = pi(r, e.shutterInvert) > 0, s = vu(e, r, o, this.hass?.entities?.[n]?.icon), l = Q(e.shutterActiveColor ?? e.activeColor) ?? se, a = ro(e), c = no(e), h = X(zn, i), d = X(Dn, i);
    return p`<div
      class="shutter-mark ${ru(r, e.shutterInvert) ? "on" : "off"}"
      style="left:${a.x / t.width * 100}%; top:${a.y / t.height * 100}%;
             width:${h};height:${h};
             transform:translate(-50%,-50%)
                       translate(calc(${c.x} * ${d}), calc(${c.y} * ${d}));
             --fp-active:${l};"
      title=${`${r?.attributes?.friendly_name ?? n} — shown on the card, tap it there to open the shutter`}
    >
      <ha-icon icon=${s} style="--mdc-icon-size:${X(
      Hn,
      i
    )};"></ha-icon>
    </div>`;
  }
  /**
   * The card's opening badge, previewed (issue #154 follow-up). Same reason as
   * the shutter's preview above: turning **Show icon** on and finding out where
   * the badge lands is the whole point of having a canvas. Inert here too.
   */
  _renderOpeningMarkOverlay(e, t, i) {
    const n = e.entity, r = this.hass?.states[n], o = _t(e, r) > 0, s = wu(e, r, o, this.hass?.entities?.[n]?.icon), l = Q(e.activeColor) ?? se, a = $u(e), c = ku(e), h = X(zn, i), d = X(Dn, i);
    return p`<div
      class="shutter-mark ${gu(e, r) ? "on" : "off"}"
      style="left:${a.x / t.width * 100}%; top:${a.y / t.height * 100}%;
             width:${h};height:${h};
             transform:translate(-50%,-50%)
                       translate(calc(${c.x} * ${d}), calc(${c.y} * ${d}));
             --fp-active:${l};"
      title=${`${r?.attributes?.friendly_name ?? n} — shown on the card, tap it there to open its dialog`}
    >
      <ha-icon icon=${s} style="--mdc-icon-size:${X(
      Hn,
      i
    )};"></ha-icon>
    </div>`;
  }
  _renderItemOverlay(e, t, i) {
    const n = this._isSel("item", e.id), r = e.entity ? this.hass?.states[e.entity] : void 0, o = ci(e, r, e.entity ? this.hass?.entities?.[e.entity]?.icon : void 0), { text: s, live: l } = Sh(this.hass, e), a = z(e.size, Le), c = di(e) !== "none", h = e.display ?? "badge", d = Qr(e, r), u = Q(ch(e.stateColor, d)), f = Eh(e, u), g = di(e) === "value" ? Xh(this.hass, e) : void 0, v = dt(e.entity, r?.state), y = v ? Q(e.activeColor) ?? hh(r) : void 0, k = !!this.hass && Gh(e, r?.state), M = v || k ? void 0 : Q(e.inactiveColor), x = cd(
      Zt(u ?? y ?? M, this._config?.palette)
    ), C = e.rippleColor ?? u ?? y ?? se, S = e.rippleSize ?? Oi, N = e.rippleDirection ?? Mi, L = e.rippleWidth ?? Li, Y = Bh(e, r?.state, r?.attributes), ee = X(a, i), F = p`<div
      class="badge ${c ? "" : "ghost"} ${u ? "state-colored" : v ? "active-colored" : M ? "inactive-colored" : ""}"
      style="width:${ee};height:${ee};transform:rotate(${z(e.angle, 0)}deg);${u ? `--fp-state:${u};` : ""}${y ? `--fp-active:${y};` : ""}${M ? `--fp-inactive:${M};` : ""}${x ? `--fp-ink:${x};` : ""}"
    >
      ${g ? p`<span
            class="badge-value"
            style="font-size:${X(tu(a, g), i)};"
            >${g}</span
          >` : p`<ha-icon
            class=${Y ? `anim-${Y}` : ""}
            icon=${o}
            style="--mdc-icon-size:${X(Wh(a), i)};"
          ></ha-icon>`}
    </div>`;
    let R;
    h === "ripple" ? R = Kn(!0, C, S, N, L, 3, i) : h === "iconRipple" ? R = p`<div class="stack">
        ${Kn(!0, C, S, N, L, 3, i)}
        <div class="stack-icon">${F}</div>
      </div>` : R = F;
    const pe = wh(e, r?.state);
    return p`
      <div
        class="edit-item ${n ? "selected" : ""} ${pe ? "card-hidden" : ""}"
        style="left:${e.x / t.width * 100}%; top:${e.y / t.height * 100}%;"
        @pointerdown=${(jt) => this._onOverlayDown(jt, { kind: "item", id: e.id })}
        @pointermove=${this._onOverlayMove}
        @pointerup=${this._onOverlayUp}
        @pointercancel=${this._onPointerCancel}
      >
        ${R}
        <!-- The card's own label line when there is one (issue #135), so
             turning Show state on is visible here rather than only after
             leaving the editor; otherwise the dim identification fallback.
             The Labels toolbar toggle hides either on dense plans (issue
             #52), and the size previews the card's labelSize (issue #59). -->
        ${this._hideLabels ? m : p`<span
            class="ilabel ${l ? "live" : ""} ilabel-${Gr(e)}"
            style="font-size:${X(
      l || e.labelSize != null ? Ah(e.labelSize) : 11,
      i
    )};${l && f ? `color:${f};` : ""}"
            >${s}</span
          >`}
      </div>
    `;
  }
  _renderTextOverlay(e, t, i) {
    const n = this._isSel("text", e.id);
    return p`
      <div
        class="edit-text ${n ? "selected" : ""}"
        style="left:${e.x / t.width * 100}%; top:${e.y / t.height * 100}%;
               font-size:${X(z(e.size, mt), i)};
               color:${ce(e.color, Gd)};
               transform:translate(-50%,-50%) rotate(${z(e.angle, 0)}deg);"
        @pointerdown=${(r) => this._onOverlayDown(r, { kind: "text", id: e.id })}
        @pointermove=${this._onOverlayMove}
        @pointerup=${this._onOverlayUp}
        @pointercancel=${this._onPointerCancel}
      >
        ${Br(this.hass, e) || "…"}
      </div>
    `;
  }
  _renderPanel() {
    return p`
      <section class="panel">
        <button
          class="section-toggle"
          aria-expanded=${this._projectOpen}
          @click=${() => {
      this._projectOpen = !this._projectOpen;
    }}
        >
          <ha-icon icon=${this._projectOpen ? "mdi:chevron-down" : "mdi:chevron-right"}></ha-icon>
          <span class="section-title-inline">Project</span>
          ${this._projectOpen ? m : p`<span class="section-summary"
                >${this._config.title || "Untitled"} · ${this._config.width}×${this._config.height}</span
              >`}
        </button>
        ${this._projectOpen ? this._renderPanelBody() : m}
      </section>
    `;
  }
  /**
   * The Project panel, grouped on the same criteria as the element panels:
   * what the plan *is*, then how it *looks*, then what it *does*.
   *
   * It had the same problem the device panel had — nineteen controls in one
   * run, with the sun's five aiming fields separated from the two brightness
   * sliders by a press-effect dropdown, and "Offline devices" filed under
   * display next to the card's rotation.
   *
   * `offlineStyle` moves out of the display slice and joins the press effect:
   * both are statements about how *devices* look and answer, not about how the
   * card is framed. It stays in `projectDisplayForm` as a field — one form, one
   * `toPatch` — and is sliced into the group it belongs to (see `formSlice`).
   */
  _renderPanelBody() {
    const e = this._config, t = (n) => this._patchConfig(n), i = Ep(e);
    return p`
      <div class="rows panel-body">
        ${this._renderGroup(
      "Project",
      this._renderForm($p(e), (n, r) => {
        "grid" in n && typeof n.grid == "number" && (n = { ...n, ...this._gridPatch(n.grid) }), r ? this._patchConfigLive(n) : this._patchConfig(n);
      })
    )}
        ${this._renderGroup(
      // The plan's own look: its palette, its paper, and the one drawing
      // convention that is a plan-wide choice rather than an element's.
      "Look",
      this._renderForm(Ap(e), t),
      this._renderColorRow({
        label: "Background",
        value: e.background,
        swatch: "#ffffff",
        placeholder: "#ffffff or empty",
        onLive: (n) => this._patchConfigLive({ background: n }),
        onCommit: (n) => this._patchConfig({ background: n })
      }),
      this._renderForm(Cp(e), t)
    )}
        ${this._renderGroup(
      // Named colours (issue #265). Its own group rather than a row inside
      // Look: it is a list that grows, and it is the one thing here that
      // other panels reach back into.
      "Named colors",
      this._renderPalettePanel()
    )}
        ${this._renderGroup(
      // Per floor, not per project — but it is the floor's paper, so it
      // belongs beside the plan's own.
      "Floor image",
      this._renderForm(Op(this._floor()), (n, r) => {
        r ? this._patchFloorLive(n) : this._commitFloor(n);
      })
    )}
        ${this._renderGroup(
      // How the card is framed on the dashboard, as opposed to what is
      // drawn inside it. Set once for a surface and rarely touched again.
      "Display",
      this._renderForm(
        re(i, [
          "rotation",
          "rotationPortrait",
          "rotationLandscape",
          "overlayScale",
          "compactHeader",
          "zoomedOverlayScale"
        ]),
        t
      )
    )}
        ${this._renderGroup(
      // Light through the openings (issue #177) — where it comes from and
      // what it looks like where it lands.
      "Sunlight",
      this._renderForm(Ip(e), t),
      e.sunlight ? p`${this._renderColorRow({
        label: "Sun color",
        title: "Color of the light the openings let in",
        value: e.sunlightColor,
        swatch: "#ffd9a0",
        placeholder: "(warm white)",
        onLive: (n) => this._patchConfigLive({ sunlightColor: n }),
        onCommit: (n) => this._patchConfig({ sunlightColor: n })
      })}
              ${e.sunShade === !1 ? m : this._renderColorRow({
        label: "Shade color",
        title: "Color of everywhere the light does not reach",
        value: e.sunShadeColor,
        swatch: "#000000",
        placeholder: "(black)",
        onLive: (n) => this._patchConfigLive({ sunShadeColor: n }),
        onCommit: (n) => this._patchConfig({ sunShadeColor: n })
      })}` : m
    )}
        ${this._renderGroup(
      // The other half of following the sun, and a separate switch: this
      // one dims the whole plan after dark rather than casting anything.
      "Night dimming",
      this._renderForm(Tp(e), t)
    )}
        ${this._renderGroup(
      // How devices look and answer, plan-wide. "Offline devices" lived
      // under display, beside the card's rotation, which is not what it is
      // about.
      "Devices",
      this._renderForm(Sp(e), t),
      this._renderForm(re(i, ["offlineStyle"]), t),
      this._renderForm(kp(e), t)
    )}
        ${this._renderGroup("Symbols", this._renderSymbolsPanel())}
      </div>
    `;
  }
  /**
   * Paste a furniture symbol into this plan (issue #90).
   *
   * The point is that you don't need a pull request to draw something the
   * library hasn't got: paste the geometry here, it lands in the config's
   * `symbols:` block, and it appears in the picker beside the built-ins. If it
   * turns out to be generally useful, the same JSON is what you contribute to
   * `furniture/`.
   *
   * It is validated through `normalizeSymbol` — the same function the shipped
   * library goes through — so a malformed paste is reported here rather than
   * becoming a broken glyph on the plan. Nothing pasted is ever parsed as
   * markup; see `symbols.ts`.
   */
  /**
   * The plan's named colours (issue #265): *"I hate copying color hex codes
   * across so many entities."*
   *
   * Names are stored, but what elements store is a `var()` built from the name
   * (see `src/palette.ts`), so the two edits that could strand a reference are
   * the ones this panel has to be careful about — and both are handled by
   * rewriting the plan rather than by warning about it:
   *
   * - **Rename** rewrites every reference to the new name, so the link
   *   survives. Blocked when the new name would collide with another entry,
   *   since two entries sharing a slug means one of them silently stops
   *   resolving.
   * - **Delete** rewrites every reference to the literal colour the entry held.
   *   A dangling `var()` is not a colour at all, so the alternative is elements
   *   turning black the moment a name is removed. This way the plan looks
   *   exactly the same afterwards and has simply lost the link.
   */
  _renderPalettePanel() {
    const e = this._config.palette ?? [], t = (n) => this._patchConfig({ palette: n.length ? n : void 0 }), i = (n, r, o = !1) => {
      const s = e.map((l, a) => a === n ? { ...l, ...r } : l);
      o ? this._patchConfigLive({ palette: s }) : this._patchConfig({ palette: s });
    };
    return p`
      <div class="row col palette-panel">
        <label>Named colors</label>
        ${e.length ? m : p`<span class="hint"
              >Name a color here and every color field on the plan can point at it.</span
            >`}
        ${e.map(
      (n, r) => p`
            <div class="row wide palette-row">
              <input
                type="text"
                class="palette-name"
                placeholder="Warm"
                .value=${n.name ?? ""}
                @change=${(o) => this._renamePaletteColor(r, o.target)}
              />
              <input
                type="color"
                .value=${this._swatchValue(n.color, "#ff8800")}
                @input=${(o) => i(r, { color: o.target.value }, !0)}
              />
              <input
                type="text"
                class="palette-color"
                placeholder="#ff8800"
                .value=${n.color ?? ""}
                @change=${(o) => this._recolorPaletteColor(r, o.target)}
              />
              <button
                class="rule-remove"
                aria-label="Remove color"
                title="Remove this color; anything using it keeps the color it has now"
                @click=${() => this._removePaletteColor(r)}
              >
                <ha-icon icon="mdi:close"></ha-icon>
              </button>
            </div>
          `
    )}
        ${this._paletteError ? p`<div class="symbol-error">${this._paletteError}</div>` : m}
        ${e.length >= co ? m : p`<div class="row wide state-color-add">
              <button
                @click=${() => {
      this._paletteError = "", t([...e, { name: this._nextPaletteName(e), color: "#ff8800" }]);
    }}
              >
                <ha-icon icon="mdi:plus"></ha-icon>Add color
              </button>
            </div>`}
      </div>
    `;
  }
  /** "Color 1", "Color 2", … — the first number no entry is already using. */
  _nextPaletteName(e) {
    const t = new Set(e.map((i) => K(i.name)));
    for (let i = 1; ; i++) {
      const n = `Color ${i}`;
      if (!t.has(K(n))) return n;
    }
  }
  /**
   * Takes the input rather than its value so a refused rename can put the old
   * name back. Lit will not do it: the config is unchanged, so the binding sees
   * the same value it last wrote and skips the DOM, leaving the box showing a
   * name the plan does not have.
   */
  _renamePaletteColor(e, t) {
    const i = this._config.palette ?? [], n = i[e];
    if (!n) return;
    const r = t.value.trim(), o = K(n.name), s = K(r);
    if (o === s) {
      if (this._paletteError = "", r === (n.name ?? "")) {
        t.value = r;
        return;
      }
      this._patchConfig({ palette: i.map((c, h) => h === e ? { ...c, name: r } : c) });
      return;
    }
    if (s && i.some((c, h) => h !== e && K(c.name) === s)) {
      this._paletteError = `Another color is already called “${r}”.`, t.value = n.name ?? "";
      return;
    }
    this._paletteError = "";
    const l = i.map((c, h) => h === e ? { ...c, name: r } : c), a = { ...this._config, palette: l };
    this._patchConfig(
      // Same shadowing caveat as delete: if another entry still declares the old
      // slug, its references are none of this rename's business.
      this._slugStillResolves(o, a) ? a : (
        // An empty new name leaves the entry unusable, so its references have
        // nothing to point at — freeze them at the colour, as a delete does.
        Yn(a, o, s ? Vn(r) : n.color)
      )
    );
  }
  /**
   * The colour half of a palette row.
   *
   * Guarded like the name half, and for the same reason. An empty or invalid
   * colour drops the entry from `paletteEntries`, so `paletteStyle` stops
   * declaring its property and every reference to it dangles — which is not a
   * fallback, it is black. That is the same damage deleting the entry does, but
   * reached without a rewrite, without an error, and with the row still sitting
   * there looking live. Refuse it and put the field back instead; the way out
   * is the remove button, which freezes the references properly.
   */
  _recolorPaletteColor(e, t) {
    const i = this._config.palette ?? [], n = i[e];
    if (!n) return;
    const r = t.value.trim();
    if (!Q(r)) {
      this._paletteError = r ? `“${r}” is not a color the card can use.` : "A named color needs a color. Use the remove button to take the name away.", t.value = n.color ?? "";
      return;
    }
    this._paletteError = "", this._patchConfig({ palette: i.map((o, s) => s === e ? { ...o, color: r } : o) });
  }
  _removePaletteColor(e) {
    const t = this._config.palette ?? [], i = t[e];
    if (!i) return;
    this._paletteError = "";
    const n = t.filter((o, s) => s !== e), r = { ...this._config, palette: n.length ? n : void 0 };
    this._patchConfig(
      this._slugStillResolves(K(i.name), r) ? r : Yn(r, K(i.name), i.color)
    );
  }
  /** Whether a slug is still declared by the palette in `config`. */
  _slugStillResolves(e, t) {
    return e ? at(t.palette).some((i) => K(i.name) === e) : !1;
  }
  _renderSymbolsPanel() {
    const e = Object.keys(this._config.symbols ?? {});
    return p`
      <div class="row col symbols-panel">
        ${e.length ? p`<div class="symbol-list">
              ${e.map(
      (t) => p`
                  <span class="symbol-chip">
                    ${t}
                    <button
                      class="chip-x"
                      title=${`Remove ${t}`}
                      @click=${() => this._removeSymbol(t)}
                    >
                      ✕
                    </button>
                  </span>
                `
    )}
            </div>` : m}
        <textarea
          class="symbol-input"
          rows="4"
          spellcheck="false"
          placeholder=${'{ "id": "my-desk", "size": { "w": 120, "h": 60 }, "parts": [ … ] }'}
          .value=${this._symbolDraft}
          @input=${(t) => {
      this._symbolDraft = t.target.value, this._symbolError = "";
    }}
        ></textarea>
        ${this._symbolError ? p`<div class="symbol-error">${this._symbolError}</div>` : m}
        <div class="symbol-actions">
          <button ?disabled=${!this._symbolDraft.trim()} @click=${this._addSymbol}>
            Add symbol
          </button>
          <a
            href="https://github.com/nicosandller/easy-floorplan/blob/main/furniture/README.md"
            target="_blank"
            rel="noreferrer"
            >How to draw one</a
          >
        </div>
      </div>
    `;
  }
  _removeSymbol(e) {
    const t = { ...this._config.symbols ?? {} };
    delete t[e], this._patchConfig({ symbols: Object.keys(t).length ? t : void 0 });
  }
  /**
   * Editor fields for the currently-selected element, rendered in the Element
   * section below the canvas (docked beside it in fullscreen). Returns nothing
   * when the selection isn't exactly one element — multi-select and
   * empty-select states are handled by the Element header itself.
   */
  _renderSelectionEditor() {
    const e = this._primary();
    if (!e || this._selection.length !== 1) return p`${m}`;
    if (e.kind === "opening") {
      const t = this._floor().openings.find((o) => o.id === e.id);
      if (!t) return p`${m}`;
      const i = lp(t, (o) => this._supportedFeatures(o)), n = (o, s) => {
        if ("entity" in o) {
          const l = o.entity, a = l ? this.hass?.states[l]?.attributes?.device_class : void 0;
          o = { ...o, ...a ? lu(a) : {} };
        }
        this._applyElementPatch("opening", t.id, o, s);
      }, r = (o, s, ...l) => {
        const a = re(i, s);
        return !a.fields.length && !l.some((c) => c && c !== m) ? m : this._renderGroup(o, this._renderForm(a, n), ...l);
      };
      return p`
        ${$.OPENING_GROUPS.map(
        ([o, s]) => o === "Color" ? r(
          o,
          s,
          t.entity ? p`${this._renderColorRow({
            label: "Open color",
            title: "Leaf, sash and swing arc while this opening is open",
            value: t.activeColor,
            swatch: "#03a9f4",
            placeholder: "(primary)",
            onLive: (l) => this._updateOpeningLive(t.id, { activeColor: l }),
            onCommit: (l) => this._updateOpening(t.id, { activeColor: l })
          })}
                    ${this._renderColorRow({
            label: "Closed color",
            title: "Leaf, sash and swing arc while it is closed — the jambs stay the wall's color",
            value: t.inactiveColor,
            swatch: "#c62828",
            placeholder: "(wall)",
            onLive: (l) => this._updateOpeningLive(t.id, { inactiveColor: l }),
            onCommit: (l) => this._updateOpening(t.id, { inactiveColor: l })
          })}` : m
        ) : o === "Shutter" ? r(
          o,
          s,
          // The shutter's own accent, so an open shutter over a shut
          // window can read as a separate thing from the sash it
          // covers. Falls back to the opening's, hence the placeholder.
          t.shutterEntity ? this._renderColorRow({
            label: "Shutter color",
            title: "Shutter color while it is open",
            value: t.shutterActiveColor,
            swatch: t.activeColor ?? "#03a9f4",
            placeholder: t.activeColor ? "(active color)" : "(primary)",
            onLive: (l) => this._updateOpeningLive(t.id, { shutterActiveColor: l }),
            onCommit: (l) => this._updateOpening(t.id, { shutterActiveColor: l })
          }) : m
        ) : r(o, s)
      )}
      `;
    }
    if (e.kind === "item") {
      const t = this._floor().items.find((a) => a.id === e.id);
      if (!t) return p`${m}`;
      const i = this._areaEntitiesAt(t.x, t.y), n = t.entity ? this.hass?.states[t.entity]?.attributes?.device_class : void 0, r = (a) => (a ? this.hass?.states[a]?.attributes?.friendly_name : void 0) ?? a, o = {
        source: eo(this.hass, t)?.source ?? "primary",
        primaryLabel: r(t.entity),
        // One label per reading, positionally — the dropdown names each rather
        // than numbering them, and a reading with no entity of its own is read
        // off this device, so that is the name to show for it (issue #180).
        readingLabels: ke(t).map((a) => r(a.entity || t.entity))
      }, s = (a, c) => {
        "entity" in a && typeof a.entity == "string" && (a = { ...a, kind: Nn(a.entity) }), this._applyElementPatch("item", t.id, a, c);
      }, l = fp(t, n);
      return p`
        ${this._renderGroup("Identity", this._renderForm(dp(t), s))}
        ${this._renderGroup(
        "What it reads",
        // Entity, its attribute, whether its own state shows, then every
        // other entity — the order the label prints them in (issue #180).
        this._renderForm(cp(t, i), s),
        this._renderForm(hp(t), s),
        this._renderItemReadings(t)
      )}
        ${kh(t) ? this._renderGroup(
        "Label",
        this._renderForm(up(t), s),
        t.disableLabelColor && t.useCustomLabelColor ? this._renderColorRow({
          label: "Custom color",
          value: t.labelCustomColor,
          swatch: "#ffffff",
          placeholder: "e.g. #ff0000 or red",
          onLive: (a) => this._updateItemLive(t.id, { labelCustomColor: a }),
          onCommit: (a) => this._updateItem(t.id, { labelCustomColor: a })
        }) : m
      ) : m}
        ${this._renderGroup(
        "Badge",
        this._renderForm(pp(t, o), s),
        this._renderItemIconRow(t)
      )}
        ${this._renderGroup(
        "Color",
        t.stateColor?.length ? (
          // Colour by state supersedes the fixed active colour, so showing
          // both invites setting one and seeing the other. Say which one is
          // in charge instead of leaving a dead control on screen.
          p`<p class="hint rule-note">
                Colored by the state rules below — they replace the active and inactive colors.
              </p>`
        ) : p`${this._renderColorRow({
          label: "Active color",
          title: "Badge color while this device is on (issue #79)",
          value: t.activeColor,
          swatch: "#fdd835",
          placeholder: "(theme)",
          onLive: (a) => this._updateItemLive(t.id, { activeColor: a }),
          onCommit: (a) => this._updateItem(t.id, { activeColor: a })
        })}
              ${this._renderColorRow({
          label: "Inactive color",
          title: "Badge color while this device is off — closed, locked or docked, whichever this entity says (issue #228)",
          value: t.inactiveColor,
          swatch: "#c62828",
          placeholder: "(theme)",
          onLive: (a) => this._updateItemLive(t.id, { inactiveColor: a }),
          onCommit: (a) => this._updateItem(t.id, { inactiveColor: a })
        })}`,
        this._renderStateColorRules(
          t.stateColor,
          (a) => this._updateItem(t.id, { stateColor: a }),
          // Only a device draws a glyph, so only a device's rules offer an
          // icon — furniture and areas share this rule shape but paint
          // polygons (issue #106).
          { icons: !0, iconPlaceholder: this._itemDefaultIcon(t) }
        )
      )}
        ${l ? this._renderGroup(
        "Effects",
        this._renderForm(l, s),
        // The ring's colour belongs with the ring, not with the badge's.
        Zr(t.entity, n) && Ki(t) ? this._renderColorRow({
          label: "Ripple color",
          value: t.rippleColor,
          swatch: t.activeColor ?? "#03a9f4",
          placeholder: t.activeColor ? "(active color)" : "(primary)",
          onLive: (a) => this._updateItemLive(t.id, { rippleColor: a }),
          onCommit: (a) => this._updateItem(t.id, { rippleColor: a })
        }) : m
      ) : m}
        ${this._renderGroup("Behaviour", this._renderForm(gp(t), s))}
        ${this._renderGroup("Visibility", this._renderForm(mp(t), s))}
      `;
    }
    if (e.kind === "text") {
      const t = this._floor().texts.find((i) => i.id === e.id);
      return t ? p`
        ${this._renderForm(
        yp(t, this._areaEntitiesAt(t.x, t.y)),
        (i, n) => this._applyElementPatch("text", t.id, i, n)
      )}
        ${this._renderColorRow({
        label: "Color",
        value: t.color,
        swatch: "#000000",
        placeholder: "(theme default)",
        onLive: (i) => this._updateTextLive(t.id, { color: i }),
        onCommit: (i) => this._updateText(t.id, { color: i })
      })}
      ` : p`${m}`;
    }
    if (e.kind === "furniture") {
      const t = this._floor().furniture.find((r) => r.id === e.id);
      if (!t) return p`${m}`;
      const i = bp(t, this._areaEntitiesAt(t.x, t.y), this._symbols()), n = (r, o) => this._applyElementPatch("furniture", t.id, r, o);
      return p`
        ${$.FURNITURE_GROUPS.map(
        ([r, o]) => this._renderGroup(r, this._renderForm(re(i, o), n))
      )}
        ${this._renderGroup(
        "Color",
        this._renderColorRow({
          label: "Color",
          value: t.color,
          swatch: "#9e9e9e",
          placeholder: "(gray)",
          onLive: (r) => this._updateFurnitureLive(t.id, { color: r }),
          onCommit: (r) => this._updateFurniture(t.id, { color: r })
        }),
        // Without an entity there is nothing to condition a colour on.
        t.entity ? p`
                ${this._renderColorRow({
          label: "Active color",
          title: "Color while the entity is on",
          value: t.activeColor,
          swatch: "#03a9f4",
          placeholder: "(no change)",
          onLive: (r) => this._updateFurnitureLive(t.id, { activeColor: r }),
          onCommit: (r) => this._updateFurniture(t.id, { activeColor: r })
        })}
                ${this._renderStateColorRules(
          t.stateColor,
          (r) => this._updateFurniture(t.id, { stateColor: r })
        )}
              ` : m
      )}
      `;
    }
    if (e.kind === "area") {
      const t = (this._floor().areas ?? []).find((s) => s.id === e.id);
      if (!t) return p`${m}`;
      const i = Nd(this.hass), n = t.haArea ? this._pendingAreaEntities(t) : [], r = xp(t), o = (s, l) => this._applyElementPatch("area", t.id, s, l);
      return p`
        ${this._renderGroup(
        // The name doubles as the HA-area link, so the link status line and
        // the name-related toggles belong with it.
        "Identity",
        this._renderForm(
          vp(t, i.map((s) => s.name)),
          (s, l) => (
            // A name change also decides `haArea` (see areaNamePatch).
            this._applyElementPatch("area", t.id, Rd(s, i), l)
          )
        ),
        this._renderAreaLinkRow(t, i),
        this._renderForm(re(r, ["showName", "labelSize"]), o)
      )}
        ${this._renderGroup(
        "Room type & sidebar",
        p`<fp-ef-area-extras
            .hass=${this.hass}
            .area=${t}
            @area-patch=${(s) => o(s.detail, !1)}
          ></fp-ef-area-extras>`
      )}
        ${this._renderGroup(
        "What it reads",
        this._renderForm(re(r, ["entity"]), o)
      )}
        ${this._renderGroup(
        "Color",
        this._renderForm(re(r, ["highlight", "opacity", "activeOpacity"]), o),
        this._renderColorRow({
          label: "Color",
          value: t.color,
          swatch: "#03a9f4",
          placeholder: "(primary)",
          onLive: (s) => this._updateAreaLive(t.id, { color: s }),
          onCommit: (s) => this._updateArea(t.id, { color: s })
        }),
        // The colours the bound entity drives. Same shape furniture and
        // devices already use, and gated the same way — without an entity
        // there is nothing to condition on. Until this existed the Entity
        // picker above was inert on its own: areaColor() resolves nothing
        // without an activeColor or a matching rule, so binding an entity
        // in the editor changed nothing and the feature looked unbuilt.
        t.entity ? p`
                ${this._renderColorRow({
          label: "Active color",
          title: "Color while the entity is on",
          value: t.activeColor,
          swatch: "#03a9f4",
          placeholder: "(no change)",
          onLive: (s) => this._updateAreaLive(t.id, { activeColor: s }),
          onCommit: (s) => this._updateArea(t.id, { activeColor: s })
        })}
                ${this._renderStateColorRules(
          t.stateColor,
          (s) => this._updateArea(t.id, { stateColor: s })
        )}
              ` : m
      )}
        ${this._renderGroup(
        // What tapping the room does (issue #181). Last, as it is on every
        // other element: the thing it *does*, after everything it *is*.
        "Behavior",
        this._renderForm(
          re(r, [
            "fitZoom",
            "zoom",
            "tap_action",
            "hold_action",
            "double_tap_action"
          ]),
          o
        )
      )}
        ${t.haArea ? this._renderGroup(
        // Everything that only exists because this room is linked to a
        // Home Assistant area.
        "Home Assistant area",
        p`<div class="row wide">
                <label>Filter entities</label>
                <input
                  type="checkbox"
                  .checked=${t.filterEntities ?? !0}
                  @change=${(s) => this._updateArea(t.id, {
          filterEntities: s.target.checked
        })}
                />
                <span class="hint"
                  >Scope the entity picker, for devices placed inside this room, to this HA
                  area's entities.</span
                >
              </div>`,
        p`<div class="row wide">
                <button
                  ?disabled=${!n.length}
                  title=${n.length ? `Add ${n.length} device${n.length === 1 ? "" : "s"} from this HA area, spread out across the room` : "Every entity in this HA area is already placed on this floor"}
                  @click=${() => this._addAreaEntities(t)}
                >
                  <ha-icon icon="mdi:shape-square-plus"></ha-icon>
                  Add all devices in this HA area${n.length ? ` (${n.length})` : ""}
                </button>
              </div>`
      ) : m}
        <p class="hint">
          Drag inside the fill to move the whole room; drag a vertex handle to reshape it.
        </p>
      `;
    }
    if (e.kind === "tracker") {
      const t = (this._floor().trackers ?? []).find((r) => r.id === e.id);
      if (!t) return p`${m}`;
      const i = _p(t), n = (r, o) => this._applyElementPatch("tracker", t.id, r, o);
      return p`
        ${this._renderGroup(
        "Zone",
        this._renderForm(re(i, $.TRACKER_GROUPS[0][1]), n)
      )}
        ${this._renderGroup(
        // The two distance sensors that place the marker inside the zone —
        // the thing a tracker actually is, so it gets its own group rather
        // than two unlabelled blocks above the box.
        "Sensors",
        this._renderTrackerSensorRows(t, "xSensor", "X sensor"),
        this._renderTrackerSensorRows(t, "ySensor", "Y sensor")
      )}
        ${this._renderGroup(
        "Marker",
        this._renderForm(re(i, $.TRACKER_GROUPS[1][1]), n),
        this._renderColorRow({
          label: "Color",
          value: t.color,
          swatch: "#03a9f4",
          placeholder: "(primary)",
          onLive: (r) => this._updateTrackerLive(t.id, { color: r }),
          onCommit: (r) => this._updateTracker(t.id, { color: r })
        })
      )}
      `;
    }
    if (e.kind === "wall") {
      const t = this._floor().walls.find((n) => n.id === e.id);
      if (!t) return p`${m}`;
      const i = Math.round(Math.hypot(t.x2 - t.x1, t.y2 - t.y1));
      return p`
        ${this._renderForm(
        wp(t),
        (n, r) => this._applyElementPatch("wall", t.id, n, r)
      )}
        <div class="row">
          <label>Length</label>
          <input
            class="num"
            type="number"
            min="1"
            .value=${String(i)}
            @change=${(n) => {
        const r = n.target, o = Number(r.value);
        if (r.value === "" || !(o >= 1)) {
          r.value = String(i);
          return;
        }
        const s = t.x2 - t.x1, l = t.y2 - t.y1, a = Math.hypot(s, l), c = a > 0 ? s / a : 1, h = a > 0 ? l / a : 0;
        this._updateWall(t.id, {
          x2: Math.round(t.x1 + c * o),
          y2: Math.round(t.y1 + h * o)
        });
      }}
          />
          <span class="hint">Resizes from the start point, keeping the direction.</span>
        </div>
        <p class="hint">
          Or drag the line on the canvas to move it, and the round handles to move an endpoint.
        </p>
      `;
    }
    return p`${m}`;
  }
  /**
   * Editor rows for one of a tracker's two sensor mappings (X or Y). Entity
   * picker is always shown; min / max / invert appear once a sensor entity is
   * set so the panel stays compact while empty.
   */
  _renderTrackerSensorRows(e, t, i) {
    const n = e[t];
    return p`
      <div class="row wide">
        <label>${i}</label>
        ${this._renderEntityPicker(
      n?.entity ?? "",
      (r) => {
        r ? this._updateTrackerSensor(e.id, t, { entity: r }) : this._updateTrackerSensor(e.id, t, null);
      },
      ["sensor", "input_number", "number"]
    )}
      </div>
      ${n ? p`<div class="row">
            <label>${i} range</label>
            <input
              class="num"
              type="number"
              step="0.01"
              title="Reading at the near edge"
              .value=${String(n.min)}
              @change=${(r) => {
      const o = r.target, s = Number(o.value);
      o.value !== "" && Number.isFinite(s) ? this._updateTrackerSensor(e.id, t, { min: s }) : o.value = String(n.min);
    }}
            />
            <input
              class="num"
              type="number"
              step="0.01"
              title="Reading at the far edge"
              .value=${String(n.max)}
              @change=${(r) => {
      const o = r.target, s = Number(o.value);
      o.value !== "" && Number.isFinite(s) ? this._updateTrackerSensor(e.id, t, { max: s }) : o.value = String(n.max);
    }}
            />
            <label class="inline-check">
              <input
                type="checkbox"
                .checked=${n.invert ?? !1}
                @change=${(r) => this._updateTrackerSensor(e.id, t, {
      invert: r.target.checked || void 0
    })}
              />
              invert
            </label>
          </div>
          <div class="row wide">
            <label>${i} presence</label>
            ${this._renderEntityPicker(
      n.presence?.entity ?? "",
      (r) => this._updateTrackerSensor(e.id, t, {
        presence: r ? { entity: r, invert: n.presence?.invert } : void 0
      }),
      ["binary_sensor", "input_boolean", "device_tracker"]
    )}
            ${n.presence ? p`<label class="inline-check" title="Treat 'off' as detected">
                  <input
                    type="checkbox"
                    .checked=${n.presence.invert ?? !1}
                    @change=${(r) => this._updateTrackerSensor(e.id, t, {
      presence: {
        entity: n.presence.entity,
        invert: r.target.checked || void 0
      }
    })}
                  />
                  invert
                </label>` : m}
          </div>` : m}
    `;
  }
};
$._nextWallMaskId = 0;
$.OPENING_GROUPS = [
  // What it is, and how it is drawn.
  ["Shape", ["type", "motion", "length", "sash", "sashSpan", "hinge", "leafHinge1", "leafHinge2", "leafHinge3", "leafHinge4", "opens", "slide", "style", "angle"]],
  // Which contacts drive it — the opening's own, before the shutter's.
  ["What it reads", ["entity", "secondaryEntity", "leaf3Entity", "leaf4Entity", "invert"]],
  // How it behaves toward the sun (issue #177), which is neither shape nor
  // state but gets asked about as its own thing.
  ["Sunlight", ["glazed", "sunlight"]],
  // The shutter is a layer over the opening with its own entity, style,
  // side, second contact, badge and colour — so it gets its own group
  // rather than being scattered through the others.
  ["Shutter", [
    "shutterEntity",
    "shutterStyle",
    "shutterSide",
    "shutterSecondaryEntity",
    "shutterInvert",
    "showShutterIcon",
    "shutterIcon"
  ]],
  ["Badge", ["showIcon", "icon"]],
  // No fields of its own — the opening's accent is a colour row, not an
  // ha-form field. It is listed here so it lands in the same place in the
  // order as every other panel's Color group, rather than after Behavior.
  ["Color", []],
  ["Behavior", ["tapTarget", "tap_action", "hold_action", "double_tap_action"]]
];
$.FURNITURE_GROUPS = [
  ["Shape", ["type", "hand", "w", "h", "angle"]],
  ["What it reads", ["entity"]],
  // What clicking it does — a staircase that changes floor (issue #121).
  ["Behavior", ["goToFloor"]]
];
$.TRACKER_GROUPS = [
  ["Zone", ["w", "h", "x", "y", "angle"]],
  ["Marker", ["dotSize"]]
];
$.styles = [
  Yd,
  ct`
    .editor {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    /* Full-screen workspace, shown as a popover so the top layer lifts it clear
       of HA's edit dialog (whose surface is transformed — see updated()). The
       resets undo the UA popover defaults: fit-content size, auto margins, a
       solid border and padding. The fixed position only matters to the
       non-popover fallback, where the transformed dialog surface is the
       containing block — there "fullscreen" fills the dialog, not the page. */
    .editor.fullscreen {
      position: fixed;
      inset: 0;
      z-index: 100;
      width: auto;
      height: auto;
      max-width: none;
      max-height: none;
      margin: 0;
      border: none;
      padding: 12px;
      box-sizing: border-box;
      color: inherit;
      background: var(--card-background-color, #fff);
      overflow: hidden;
    }
    /* floorplan-panel: im Panel füllt der Editor nur den Panel-Bereich (kein Popover, kein fixed). */
    .editor.fullscreen.embedded {
      position: static;
      inset: auto;
      z-index: auto;
      width: 100%;
      height: 100%;
      min-height: 0;
    }
    /* Toolbar-icon buttons (Expand/Exit, Apply) — match the gear button's
       icon+label alignment so they read as part of the toolbar. */
    .expand-toggle,
    .apply-btn {
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    /* Apply writes to the dashboard, unlike everything else in the toolbar —
       accented so it reads as the one committing action. */
    .apply-btn {
      color: var(--primary-color, #03a9f4);
      border-color: var(--primary-color, #03a9f4);
    }
    /* Why the last Apply didn't go through; sits in the toolbar so it is
       visible in the fullscreen workspace too, where nothing else is. */
    .apply-error {
      font-size: 12px;
      color: var(--error-color, #c62828);
    }
    /* Below the two toolbars: the canvas and the element/project sections.
       Stacked at dialog width; split into canvas + docked side panel when
       expanded so the extra width isn't wasted. */
    .workspace {
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 0;
    }
    .side {
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 0;
    }
    .editor.fullscreen .workspace {
      flex-direction: row;
      align-items: stretch;
      flex: 1 1 auto;
      min-height: 0;
    }
    .editor.fullscreen .canvas-outer {
      flex: 1 1 auto;
      min-width: 0;
      min-height: 0;
      display: flex;
      flex-direction: column;
    }
    .editor.fullscreen .canvas-wrap {
      flex: 1 1 auto;
      min-height: 0;
      height: auto;
      resize: none;
    }
    /* Docked inspector — fixed, scrollable column beside the canvas. */
    .editor.fullscreen .side {
      flex: 0 0 340px;
      overflow-y: auto;
      overflow-x: hidden;
      padding-right: 2px;
    }
    /* At real dialog width the side panel can drop below instead of squeezing
       the canvas to nothing. */
    @media (max-width: 900px) {
      .editor.fullscreen .workspace {
        flex-direction: column;
        /* Stacked panels can exceed a short viewport (phone landscape) — the
           root clips, so the workspace itself must scroll. */
        overflow-y: auto;
      }
      .editor.fullscreen .side {
        flex: 0 0 auto;
        max-height: 40vh;
      }
    }
    .toolbar {
      display: flex;
      gap: 4px;
      align-items: center;
      flex-wrap: wrap;
    }
    .toolbar .spacer {
      flex: 1;
    }
    /* generic inline cluster of related controls */
    .group {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    /* vertical rule between toolbar groups */
    .divider {
      align-self: stretch;
      width: 1px;
      min-height: 26px;
      margin: 0 4px;
      background: var(--divider-color, #e0e0e0);
    }
    /* tools rendered as a connected segmented control (one active) */
    .seg {
      display: inline-flex;
    }
    .seg button {
      border-radius: 0;
      border-left-width: 0;
    }
    .seg button:first-child {
      border-left-width: 1px;
      border-top-left-radius: 6px;
      border-bottom-left-radius: 6px;
    }
    .seg button:last-child {
      border-top-right-radius: 6px;
      border-bottom-right-radius: 6px;
    }
    /* contextual second row: options/actions for the current tool or selection */
    .context-bar {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      margin-top: 6px;
      padding: 5px 10px;
      min-height: 36px;
      box-sizing: border-box;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 6px;
      background: var(--secondary-background-color, #f5f5f5);
    }
    .context-bar .ctx-label {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--primary-color, #03a9f4);
      padding-right: 8px;
      margin-right: 2px;
      border-right: 1px solid var(--divider-color, #e0e0e0);
    }
    .shape-toggle button {
      font: inherit;
      border: 1px solid var(--divider-color);
      background: none;
      color: inherit;
      padding: 2px 10px;
      cursor: pointer;
    }
    .shape-toggle button.on {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .context-bar .ctx-hint {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .context-bar .ctx-count {
      font-size: 12px;
      color: var(--primary-text-color);
    }
    .context-bar button {
      padding: 4px 10px;
      font-size: 13px;
    }
    /* A label + input pair inline in the context bar (e.g. default Length for
       the Door/Window tools). The <label> wraps both so clicking the text
       focuses the input. */
    .context-bar .ctx-field {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .context-bar .ctx-field input.num {
      width: 60px;
    }
    /* Inline label for a control rendered loose in the context bar (e.g. the
       "Snap" word next to the segmented control). */
    .context-bar .ctx-field-label {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .context-bar input.num {
      width: 60px;
    }
    /* Thin vertical rule separating the tool-specific contents from the
       always-on Snap control on the right side of the context bar. */
    .ctx-divider {
      flex: 0 0 1px;
      align-self: stretch;
      min-height: 22px;
      margin: 0 4px;
      background: var(--divider-color, #e0e0e0);
    }
    button {
      cursor: pointer;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      border-radius: 6px;
      padding: 6px 10px;
      text-transform: capitalize;
    }
    button.active {
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      border-color: var(--primary-color, #03a9f4);
    }
    button.danger {
      color: var(--error-color, #db4437);
    }
    button[disabled] {
      opacity: 0.4;
      cursor: not-allowed;
    }
    /* The canvas is focusable so keyboard shortcuts only fire while working in
       the editor; only show the ring for keyboard focus, not pointer clicks. */
    .canvas-wrap:focus {
      outline: none;
    }
    .canvas-wrap:focus-visible {
      outline: 2px solid var(--primary-color, #03a9f4);
      outline-offset: -2px;
    }
    .canvas-wrap {
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 8px;
      overflow: auto;
      resize: both;
      /* Size to the canvas's own aspect ratio rather than forcing a fixed
         viewport-relative height. This avoids the empty band above and below
         the grid that used to appear with the default 1000×600 canvas, and
         leaves room for the Element / Project sections below. The user can
         still drag-resize via the corner handle (resize: both). */
      min-height: 200px;
      background: var(--secondary-background-color, #f5f5f5);
      display: flex;
      align-items: flex-start;
      justify-content: flex-start;
    }
    .stage {
      position: relative;
      width: 100%;
      flex: 0 0 auto;
      margin: auto;
      touch-action: none;
    }
    svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }
    svg.wall,
    svg.door,
    svg.window,
    svg.tracker,
    svg.area {
      cursor: crosshair;
    }
    .grid {
      /* Theme text colour at low opacity so the grid stays visible over a
         background image (and on both light and dark themes); non-scaling-stroke
         keeps the lines a crisp ~1px at any canvas size / zoom. Editor-only —
         the live card never draws a grid. */
      stroke: var(--fp-skin-text, var(--primary-text-color, #212121));
      stroke-opacity: 0.25;
      stroke-width: 1;
      vector-effect: non-scaling-stroke;
      /* Purely decorative — must never intercept pointers, or a press that lands
         on a grid line would capture the pointer there and break wall drawing. */
      pointer-events: none;
    }
    /* Scoped to <line> so the rule doesn't accidentally match the <svg>,
       which carries the active-tool class (e.g. "wall") on the canvas. A
       bare ".wall" selector matched the SVG too, and because pointer-events
       is inherited in SVG, setting it to none disabled the entire canvas
       — so no pointerdown reached the wall-draw handler. */
    line.wall {
      stroke: var(--fp-skin-wall, var(--primary-text-color));
      /* Same skin hooks as the card's .wall, so the canvas draws the weight
         and glow the plan will actually have. The glow itself is on
         .fp-wall-neon, outside the doorway mask — see the note there. */
      stroke-width: var(--fp-skin-wall-width, 8);
      /* The wide transparent .wall-hit line beneath handles selection/drag.
         Without this, the visible line (painted on top) swallows clicks on the
         wall body, so you could only grab it just *outside* the body. */
      pointer-events: none;
    }
    /* Neon, matching the card. Must stay on a group *outside* the doorway
       mask: CSS applies filter before mask, so a filter on the wall itself is
       computed from the uncut wall and its halo then survives the cut,
       leaving a fringe that runs through every opening (#203). */
    .fp-wall-neon {
      filter: var(--fp-skin-wall-filter, none);
    }
    line.wall.selected {
      stroke: var(--primary-color, #03a9f4);
    }
    line.wall.draft {
      opacity: 0.5;
      pointer-events: none;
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
    /* Roll-up curtain: scaleY must shrink onto the band's own centerline
       (the track), not the SVG origin. */
    .fp-roll-curtain {
      transform-box: fill-box;
      transform-origin: center;
    }
    .wall-hit {
      stroke: transparent;
      stroke-width: 22;
      cursor: move;
    }
    .opening-hit {
      cursor: move;
    }
    .furn-hit {
      cursor: move;
    }
    .furn-outline {
      fill: none;
      stroke: var(--primary-color, #03a9f4);
      stroke-width: 1.5;
      stroke-dasharray: 6 4;
      pointer-events: none;
    }
    /* Toolbar icons sit inline with their labels; smaller than content icons. */
    .toolbar ha-icon {
      --mdc-icon-size: 16px;
    }
    .seg button {
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    /* === Popovers (floor gear, + Add). The backdrop is a fixed transparent
       layer below the popover that closes it on any outside click. === */
    .pop-wrap {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .pop {
      position: absolute;
      top: calc(100% + 6px);
      right: 0;
      z-index: 20;
      min-width: 220px;
      padding: 8px;
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 8px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.18);
    }
    .pop.left {
      left: 0;
      right: auto;
    }
    .pop-backdrop {
      position: fixed;
      inset: 0;
      z-index: 19;
    }
    .pop-row {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 8px;
    }
    .pop-row label {
      flex: 0 0 60px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .pop-row input,
    .pop-row select {
      flex: 1;
      min-width: 0;
      padding: 4px 6px;
      border-radius: 4px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
    }
    .pop-action {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      width: 100%;
      justify-content: center;
      font-size: 13px;
    }
    .add-pop {
      min-width: 300px;
    }
    .add-entry {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      border: none;
      background: none;
      padding: 6px 8px;
      border-radius: 6px;
      text-align: left;
      font-size: 13px;
    }
    .add-entry:hover {
      background: var(--secondary-background-color, #f5f5f5);
    }
    /* Search row above the grid (issue #90): the library grows with every
       contributed symbol, so the list has to be findable, not just scrollable. */
    .furn-search {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: 8px;
      padding: 4px 6px;
      border: 1px solid var(--divider-color, #e0e0e0);
      border-radius: 6px;
    }
    .furn-search ha-icon {
      --mdc-icon-size: 16px;
      color: var(--secondary-text-color);
      flex: none;
    }
    .furn-search input {
      flex: 1;
      min-width: 0;
      border: none;
      outline: none;
      background: none;
      font: inherit;
      font-size: 12px;
      color: var(--primary-text-color);
    }
    .add-furn-scroll {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 4px;
      margin-top: 8px;
      padding-top: 8px;
      border-top: 1px solid var(--divider-color, #eee);
      /* 26 built-ins already filled six rows; a community library is unbounded. */
      max-height: 46vh;
      overflow-y: auto;
    }
    .furn-group {
      grid-column: 1 / -1;
      font-size: 10px;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--secondary-text-color);
      opacity: 0.8;
      padding: 4px 2px 0;
    }
    .furn-empty {
      grid-column: 1 / -1;
      padding: 10px 2px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .furn-cell {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      border: none;
      background: none;
      padding: 6px 2px;
      border-radius: 6px;
      font-size: 11px;
      color: var(--secondary-text-color);
      text-transform: none;
    }
    .furn-cell:hover {
      background: var(--secondary-background-color, #f5f5f5);
    }
    .furn-cell svg {
      position: static;
      width: 38px;
      height: 30px;
      display: block;
    }
    /* === Canvas chrome: the zoom overlay and first-run hint live on a
       relative wrapper OUTSIDE the scroll container so they don't scroll
       away with the stage. === */
    .canvas-outer {
      position: relative;
    }
    .zoom-overlay {
      position: absolute;
      right: 26px;
      bottom: 12px;
      z-index: 2;
      display: flex;
      gap: 4px;
    }
    .zoom-overlay button {
      display: inline-flex;
      align-items: center;
      padding: 3px 7px;
      font-size: 12px;
      background: var(--card-background-color, #fff);
    }
    .zoom-overlay ha-icon {
      --mdc-icon-size: 15px;
    }
    .zoom-val-btn {
      min-width: 46px;
      justify-content: center;
    }
    .empty-hint {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 16px;
      font-size: 14px;
      line-height: 1.6;
      color: var(--secondary-text-color);
      /* Never block the first wall being drawn straight through the hint. */
      pointer-events: none;
    }
    .floors {
      display: flex;
      align-items: center;
      gap: 4px;
    }
    .floors label {
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .floors select,
    .floors .floor-name {
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      border-radius: 6px;
      padding: 6px 8px;
    }
    .floors .floor-name {
      width: 90px;
    }
    .marquee {
      fill: var(--primary-color, #03a9f4);
      fill-opacity: 0.1;
      stroke: var(--primary-color, #03a9f4);
      stroke-width: 1;
      stroke-dasharray: 4 3;
      pointer-events: none;
    }
    .handle {
      fill: var(--primary-color, #03a9f4);
      stroke: var(--card-background-color, #fff);
      stroke-width: 1.5;
      cursor: grab;
    }
    .items {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    /*
     * overlayScale: plan, previewed (issue #192). The same two lines the card
     * uses, on the box that plays the same part: the stage carries the canvas
     * ratio, so 100cqw is the plan's own width on screen and --fp-u is one
     * canvas unit. Declared on .items rather than .stage for the reason the
     * card documents — an unregistered custom property substitutes as a token
     * stream, so the cqw resolves where it is used, which stays correct if
     * --fp-u is ever registered with @property.
     *
     * Zoom falls out of it rather than needing a term of its own: the stage's
     * width is a percentage of the zoom, so zooming in widens the container and
     * every canvas-unit measure grows with the drawing — which is the mode.
     */
    .stage.scale-plan {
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
    .stage.scale-plan .items {
      --fp-u: 1px;
    }
    @supports (container-type: inline-size) and (width: 1cqw) {
      .stage.scale-plan .items {
        --fp-u: calc(100cqw / var(--fp-plan-w));
      }
    }
    /* Label padding and offsets go to em so they track the text with the plan,
       exactly as the card's own scale-plan rules do. Hairlines stay px on
       purpose there and here: below a pixel they disappear on the small cards
       this mode is for. */
    .stage.scale-plan .ilabel {
      padding: 0.08em 0.33em;
      border-radius: 0.33em;
      top: calc(100% + 0.17em);
      max-width: none;
    }
    .stage.scale-plan .ilabel-left,
    .stage.scale-plan .ilabel-right {
      top: 50%;
    }
    .stage.scale-plan .ilabel-left {
      right: calc(100% + 0.33em);
    }
    .stage.scale-plan .ilabel-right {
      left: calc(100% + 0.33em);
    }
    /* Preview of the card's shutter badge. Inherits .items' pointer-events:
       none — the opening underneath stays clickable for selection and drag. */
    .shutter-mark {
      position: absolute;
      /* transform and size are set inline, matching the card. */
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      background: var(--fp-skin-paper, var(--card-background-color, #fff));
      border: 1px solid var(--fp-skin-wall, var(--primary-text-color, #212121));
      color: var(--fp-skin-wall, var(--primary-text-color, #212121));
      opacity: 0.75;
    }
    .shutter-mark.on {
      color: var(--fp-active, var(--fp-skin-accent, var(--primary-color, #03a9f4)));
      border-color: var(--fp-active, var(--fp-skin-accent, var(--primary-color, #03a9f4)));
      opacity: 1;
    }
    .shutter-mark ha-icon {
      --mdc-icon-size: 15px;
      display: flex;
    }
    /* Grab area = the visible device, matching the card's hit area. A presence
       ripple is mostly empty air, and while the anchor took pointer events for
       all of it, a 110px square sat over the plan: the wall or door underneath
       could not be clicked at all, and neither could a device standing inside
       the ring. The badge and label answer instead — enough to grab and drag,
       and it puts back what was buried. */
    .edit-item {
      position: absolute;
      transform: translate(-50%, -50%);
      pointer-events: none;
      cursor: move;
      display: flex;
      flex-direction: column;
      align-items: center;
      touch-action: none;
    }
    .edit-item .badge,
    .edit-item .ilabel {
      pointer-events: auto;
    }
    .stack-icon,
    .ripple {
      pointer-events: none;
    }
    /* A ripple-only device has no badge to grab, so its centre answers. */
    .edit-item .ripple .dot {
      pointer-events: auto;
      position: relative;
    }
    .edit-item .ripple .dot::after {
      content: "";
      position: absolute;
      left: 50%;
      top: 50%;
      width: ${Sn}px;
      height: ${Sn}px;
      transform: translate(-50%, -50%);
      border-radius: 50%;
    }
    .badge {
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
      box-shadow: var(--fp-skin-badge-shadow, 0 1px 3px rgba(0, 0, 0, 0.25));
    }
    /* Mirrors the card's .badge-value (issue #106) — the canvas must show the
       reading exactly as the plan will draw it. */
    .badge-value {
      font-weight: 600;
      line-height: 1;
      letter-spacing: -0.02em;
      white-space: nowrap;
    }
    /* Hidden on the live card right now (issue #55): faded and dashed here so
       it reads as deliberately absent from the card, while staying selectable. */
    .edit-item.card-hidden {
      opacity: 0.4;
    }
    .edit-item.card-hidden .badge {
      border-style: dashed;
    }
    .edit-item.selected .badge {
      border-color: var(--primary-color, #03a9f4);
      border-width: 2.5px;
    }
    .badge.ghost {
      opacity: 0.35;
      border-style: dashed;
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
    /* === Tracker (editor + card share the same animation classes). The zone
       outline is editor-only and added by renderTracker when editing:true; in
       the live card only the marker / line shows. Movement transitions are
       applied to the marker group's transform so the dot/triangle glides
       between sensor updates rather than jumping. === */
    /* Scoped to <g> so the rule doesn't also match the <svg>, which carries
       the active-tool class (e.g. "tracker") for cursor styling. A bare
       ".tracker" matched the SVG too, and pointer-events is inherited in
       SVG — so toggling the tracker tool silently killed every pointerdown
       on the canvas, breaking drag-to-draw. Same trap as line.wall above. */
    g.tracker {
      pointer-events: none;
    }
    .tracker-zone {
      transition: opacity 0.2s ease;
    }
    /* Dim the zone when a configured presence sensor reports "clear" so the
       editor visibly confirms the marker is being gated off — without this,
       a user toggling the mock presence sensor would just see the triangle
       vanish with no other feedback. */
    .tracker-zone.presence-gated {
      opacity: 0.35;
    }
    .tracker-hit {
      cursor: move;
    }
    .tracker-hit-rect {
      /* Transparent fill turns the entire zone into a pointer target for drag,
         without obscuring the dashed outline drawn by the renderer. */
      fill: transparent;
      pointer-events: all;
    }
    .tracker-outline {
      fill: none;
      stroke: var(--primary-color, #03a9f4);
      stroke-width: 1.5;
      stroke-dasharray: 6 4;
      pointer-events: none;
    }
    .area-hit {
      cursor: move;
    }
    /* Dead-space hatching (issue #88): a whole region of the canvas, so it must
       never take a pointer event — it sits over the very walls and doors you
       would click next, and over empty floor you need to be able to drag on. */
    .fp-dead-space {
      pointer-events: none;
    }
    .area-hit-shape {
      /* Transparent fill turns the whole polygon into a pointer target for
         the whole-shape drag, without covering the translucent room fill
         drawn underneath by renderArea. */
      fill: transparent;
      stroke: none;
      pointer-events: all;
    }
    .area-scope-hint {
      display: flex;
      align-items: center;
      gap: 6px;
      margin: 0 0 6px;
      color: var(--primary-color, #03a9f4);
    }
    .area-scope-hint .link-btn {
      border: none;
      background: none;
      padding: 0 2px;
      font: inherit;
      color: var(--primary-color, #03a9f4);
      text-decoration: underline;
      cursor: pointer;
      flex: 0 0 auto;
    }
    .area-scope-hint ha-icon {
      --mdc-icon-size: 16px;
      flex: 0 0 auto;
    }
    .area-outline {
      fill: none;
      stroke: var(--primary-color, #03a9f4);
      stroke-width: 2;
      pointer-events: none;
    }
    /* The room currently scoping the selected element's entity picker: a
       breathing tint plus marching-ants border, so "you are working inside
       the Kitchen — that's why the picker is short" reads at a glance. */
    .area-scoping {
      fill: var(--primary-color, #03a9f4);
      stroke: var(--primary-color, #03a9f4);
      stroke-width: 2.5;
      stroke-dasharray: 10 6;
      pointer-events: none;
      animation: fp-area-breathe 2.2s ease-in-out infinite,
        fp-area-ants 1.4s linear infinite;
    }
    @keyframes fp-area-breathe {
      0%,
      100% {
        fill-opacity: 0.1;
      }
      50% {
        fill-opacity: 0.28;
      }
    }
    @keyframes fp-area-ants {
      to {
        stroke-dashoffset: -16;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .area-scoping {
        animation: none;
        fill-opacity: 0.2;
      }
    }
    .area-draft-line {
      fill: none;
      stroke: var(--primary-color, #03a9f4);
      stroke-width: 2;
      stroke-dasharray: 6 4;
      pointer-events: none;
    }
    .area-draft-hover {
      fill: none;
      stroke: var(--primary-color, #03a9f4);
      stroke-width: 1.5;
      stroke-dasharray: 3 4;
      opacity: 0.7;
      pointer-events: none;
    }
    .area-draft-point {
      fill: var(--primary-color, #03a9f4);
      stroke: var(--card-background-color, #fff);
      stroke-width: 1.5;
      pointer-events: none;
    }
    .area-draft-start {
      fill: var(--card-background-color, #fff);
      stroke: var(--primary-color, #03a9f4);
      stroke-width: 2;
      pointer-events: none;
    }
    /* Light pools are decoration: they must never intercept a pointer. These
       are filled circles drawn above the areas, so without this they swallow
       pointerdown and areas under a lit lamp cannot be selected (issue #108).
       The blend rules mirror the card's, so the editor previews the same
       picture it will render — overlapping lamps add rather than stack. */
    .fp-glows {
      isolation: isolate;
      pointer-events: none;
    }
    .fp-glow {
      mix-blend-mode: screen;
    }
    /* Radius guide for the selected cast-light device (issue #108). Outline
       only — it shows how far the light reaches without pretending it is on. */
    .glow-guide {
      fill: none;
      stroke: var(--primary-color, #03a9f4);
      stroke-width: 1.5;
      stroke-dasharray: 6 5;
      opacity: 0.7;
      pointer-events: none;
    }
    .tracker-draft {
      fill: var(--primary-color, #03a9f4);
      fill-opacity: 0.08;
      stroke: var(--primary-color, #03a9f4);
      stroke-width: 1.5;
      stroke-dasharray: 6 4;
      pointer-events: none;
    }
    .tracker-marker {
      transition: transform 0.4s ease-out;
      transform-box: fill-box;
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
    .tracker-placeholder {
      opacity: 0.6;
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
    .edit-text {
      position: absolute;
      pointer-events: auto;
      cursor: move;
      white-space: nowrap;
      font-weight: 500;
      line-height: 1;
      padding: 2px;
      touch-action: none;
    }
    .edit-text.selected {
      outline: 1.5px dashed var(--primary-color, #03a9f4);
      outline-offset: 2px;
    }
    ha-icon {
      --mdc-icon-size: 22px;
    }
    /* Icon motion while the entity is active (issue #48) — matches the card. */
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
    .ilabel {
      /* Out of flow, hanging below the badge: the label must not change the
         element's box, so badges anchor on (x, y) whether or not a label
         renders — icons stay aligned (issue #34) and match the card. */
      position: absolute;
      top: calc(100% + 2px);
      left: 50%;
      transform: translateX(-50%);
      font-size: 11px;
      line-height: 1;
      padding: 1px 4px;
      border-radius: 4px;
      background: var(--fp-skin-badge-bg, var(--card-background-color, #fff));
      color: var(--secondary-text-color);
      white-space: nowrap;
      max-width: 120px;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    /* Label beside the badge (issue #180), mirroring the card's own rule so
       moving it here shows what the card will do rather than only what the
       config now says. */
    .ilabel-left,
    .ilabel-right {
      top: 50%;
      transform: translateY(-50%);
    }
    .ilabel-left {
      left: auto;
      right: calc(100% + 4px);
    }
    .ilabel-right {
      left: calc(100% + 4px);
    }
    /* The card's own label line, drawn as the card draws it (issue #135):
       full-strength ink, and no width clamp — the card has none, and clipping
       is exactly what would make a long label look right here and wrong live.
       The unclamped variant is the one you are checking; the dim fallback
       above stays clamped, being editor chrome rather than a preview. */
    .ilabel.live {
      color: var(--fp-skin-text, var(--primary-text-color));
      max-width: none;
      overflow: visible;
    }
    /* An extra-reading row (issue #180): the entity picker takes the space and
       the attribute box stays narrow beside it, the same proportions the
       state-rule rows use for their condition and colour. */
    .item-reading ha-entity-picker,
    .item-reading input[type="text"]:not(.reading-attr) {
      flex: 1 1 auto;
      min-width: 0;
    }
    .item-reading .reading-attr {
      flex: 0 0 130px;
      min-width: 0;
    }
    /* The visibility toggle belongs to the entity row above it, so it sits
       tight under it and the gap goes after the pair instead. */
    .reading-show {
      margin-top: -4px;
      margin-bottom: 12px;
      padding-left: 4px;
    }
    .reading-show label {
      flex: 0 0 auto;
      font-size: 12px;
      /* Holds the checkbox it wraps, so the pair reads as one control and the
         whole thing is a click target. */
      display: inline-flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
    }
    /* The panel ("Project" config) and the new element-edit area share the
       same boxed look so the two sections below the canvas read as siblings. */
    .panel,
    .edit-area {
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 8px;
      padding: 10px;
    }
    .section-title {
      margin: 0 0 8px;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--secondary-text-color);
    }
    /* Element header: kind icon + summary + the selection's actions.
       The actions are the fixed part and the summary is the elastic one: a
       device named after a long entity id used to push Duplicate and Delete
       off the panel entirely (issue #163), which is unreachable rather than
       merely ugly. So everything but the title refuses to shrink, and the
       title truncates instead — its full text stays available on hover. */
    .fp-guide {
      stroke: var(--primary-color, #03a9f4);
      stroke-width: 1;
      stroke-dasharray: 6 4;
      vector-effect: non-scaling-stroke;
      pointer-events: none;
    }
    .fp-ctx {
      position: fixed;
      z-index: 20;
      display: flex;
      flex-direction: column;
      min-width: 180px;
      padding: 4px;
      background: var(--card-background-color, #fff);
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
    }
    .fp-ctx button {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 10px;
      border: 0;
      background: none;
      color: var(--primary-text-color);
      font: inherit;
      text-align: left;
      cursor: pointer;
      border-radius: 4px;
    }
    .fp-ctx button:hover {
      background: var(--secondary-background-color);
    }
    .fp-ctx button.danger {
      color: var(--error-color, #db4437);
    }
    .fp-ctx ha-icon {
      --mdc-icon-size: 18px;
    }
    .fp-ctx-empty {
      padding: 6px 10px;
      color: var(--secondary-text-color);
    }
    .fp-tpl {
      display: flex;
      gap: 6px;
      margin: 4px 0;
    }
    .fp-tpl button:first-child {
      flex: 1;
      text-align: left;
    }
    .edit-head {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
    }
    .edit-head ha-icon {
      --mdc-icon-size: 18px;
      color: var(--secondary-text-color);
      flex: none;
    }
    .edit-head .edit-title {
      font-size: 13px;
      font-weight: 600;
      /* min-width:0 is what lets a flex item shrink below its content. */
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .edit-head .head-spacer {
      /* Grows to push the actions right, but never shrinks the title away
         while there is still slack of its own to give back. */
      flex: 1 1 0;
      min-width: 0;
    }
    .edit-head button {
      display: inline-flex;
      align-items: center;
      padding: 4px 8px;
      flex: none;
    }
    .edit-head button ha-icon {
      --mdc-icon-size: 16px;
      color: inherit;
    }
    /* Lock in place (issue #191). The pressed state has to read at a glance:
       it is the only one of these buttons that describes a state rather than
       performing an action, and "why won't this drag" is the question it
       exists to answer. */
    .edit-head button.on {
      color: var(--primary-color);
    }
    /* Collapsible Project section header. */
    .section-toggle {
      display: flex;
      align-items: center;
      gap: 6px;
      width: 100%;
      border: none;
      background: none;
      padding: 2px 0;
      margin: 0;
      cursor: pointer;
      color: var(--secondary-text-color);
      text-align: left;
    }
    .section-toggle ha-icon {
      --mdc-icon-size: 16px;
    }
    .section-toggle .section-title-inline {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .section-toggle .section-summary {
      font-size: 12px;
      color: var(--secondary-text-color);
      opacity: 0.8;
      text-transform: none;
    }
    .panel-body {
      margin-top: 10px;
    }
    /* Field rows flow into responsive columns so the below-canvas sections
       stay short at HA-dialog width (~700px fits two columns). Rows that
       need the full width (entity pickers, long hints) opt out via .wide. */
    .rows {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      column-gap: 16px;
      align-items: start;
    }
    .rows .row.wide,
    .rows > .hint,
    .rows > p {
      grid-column: 1 / -1;
    }
    /* ---- Element panel groups --------------------------------------------
       The device panel is two dozen controls; ungrouped, finding one meant
       reading all of them. Each group is a heading and a hairline above it,
       with real space between groups so the eye can skip a whole section it
       does not want.

       The rule is on the group rather than between them, and the first group
       drops it: a line above the very first heading would read as a border
       around the panel rather than as a separator inside it. */
    .cfg-group {
      border-top: 1px solid var(--divider-color, #e0e0e0);
      padding-top: 14px;
      margin-top: 18px;
    }
    /* A collapsed group is one line, and a column of one-line headings wants
       to read as a list rather than as eight things with a gap each. */
    .cfg-group:not(.open) {
      padding-top: 8px;
      margin-top: 8px;
    }
    /* Ties with the rule above on specificity, so it has to stay below it:
       the first group leads the panel and takes no space above it whether it
       is open or shut. */
    .cfg-group:first-of-type {
      border-top: none;
      padding-top: 0;
      margin-top: 0;
    }
    /* The heading names the group without competing with the field labels
       beneath it: same size, but the primary ink and a little letter-spacing,
       so it reads as a heading rather than as one more row label.

       It is also the group's disclosure control, so it undoes the panel's
       generic button look (border, chip padding, capitalize — which would
       print "What it reads" as "What It Reads") and keeps the heading's own
       type. Full width so the whole line is the hit target, not just the
       glyph. */
    .cfg-group-title {
      display: flex;
      align-items: center;
      gap: 4px;
      width: 100%;
      margin: 0 0 10px;
      padding: 2px 0;
      border: none;
      border-radius: 0;
      background: none;
      cursor: pointer;
      text-align: left;
      text-transform: none;
      font: inherit;
      font-size: 13px;
      font-weight: 500;
      letter-spacing: 0.02em;
      color: var(--primary-text-color);
    }
    /* The chevron is the affordance, so it stays quieter than the title it
       points at. */
    .cfg-group-title ha-icon {
      --mdc-icon-size: 18px;
      flex: none;
      color: var(--secondary-text-color);
    }
    /* ha-form packs its own fields tightly; the last one in a group should not
       sit flush against the next group's rule. */
    .cfg-group > *:last-child {
      margin-bottom: 0;
    }
    .row {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 8px;
    }
    .row label {
      flex: 0 0 90px;
      font-size: 13px;
      color: var(--secondary-text-color);
    }
    .row input[type="text"],
    .row input[type="number"],
    .row select {
      flex: 1;
      min-width: 0;
      padding: 4px 6px;
      border-radius: 4px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
    }
    ha-entity-picker,
    ha-icon-picker,
    ha-combo-box {
      flex: 1;
      min-width: 0;
    }
    .row input.num {
      flex: 0 0 64px;
    }
    /* Paste-a-symbol block (issue #90): a stacked row, since a JSON blob does
       not fit the label-then-control shape the rest of the panel uses. */
    .row.col {
      flex-direction: column;
      align-items: stretch;
    }
    .row.col > label {
      flex: none;
      margin-bottom: 2px;
    }
    .symbol-input {
      width: 100%;
      box-sizing: border-box;
      padding: 6px;
      border-radius: 4px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
      font-family: var(--code-font-family, ui-monospace, monospace);
      font-size: 11px;
      resize: vertical;
    }
    .symbol-list {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin-bottom: 6px;
    }
    .symbol-chip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 6px;
      border-radius: 10px;
      font-size: 11px;
      background: var(--secondary-background-color, #f2f2f2);
      color: var(--primary-text-color);
    }
    .symbol-chip button.chip-x {
      border: none;
      background: none;
      padding: 0;
      font-size: 11px;
      line-height: 1;
      color: var(--secondary-text-color);
    }
    .symbol-actions button[disabled] {
      opacity: 0.5;
      cursor: default;
    }
    .symbol-actions {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-top: 6px;
      font-size: 12px;
    }
    .symbol-actions a {
      color: var(--secondary-text-color);
    }
    .symbol-error {
      margin-top: 4px;
      font-size: 11px;
      color: var(--error-color, #c62828);
    }
    /* Compact inline checkbox+label used inside a .row that already has its
       primary <label> on the left (e.g. the Tracker sensor "invert" toggle). */
    .row .inline-check {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .hint {
      font-size: 13px;
      color: var(--secondary-text-color);
      line-height: 1.5;
    }
    /* The Area name's status line (Linked chip / hint). It sits on its own row
       under the field rather than beside it: the docked inspector is only
       340px wide in full screen, and a chip + hint sharing that row squeezed
       the name box down to a sliver. The empty label keeps it aligned with the
       field above, and -4px claws back the row's own bottom margin so the pair
       still reads as one control. */
    .area-name-status {
      margin-top: -4px;
    }
    /* "Color by state" rules (issues #68, #79, #82). The rules are a list, so
       they read as one group indented under the heading row rather than as
       more loose fields; the rail is what says "these belong together" in a
       340px panel where indentation alone is too expensive. */
    .state-colors {
      margin-bottom: 4px;
    }
    .state-colors label {
      flex: 1 1 auto;
      font-weight: 500;
    }
    .state-color-rule,
    .state-color-add {
      padding-left: 8px;
      border-left: 2px solid var(--divider-color, #ccc);
      margin-bottom: 6px;
    }
    /* The docked inspector is only 340px wide, so a rule's condition and its
       colour cannot share a line without crushing both. Wrap onto two lines
       instead of squeezing — the fullscreen visibility complaint. */
    .row.state-color-rule {
      flex-wrap: wrap;
      row-gap: 4px;
    }
    .rule-note {
      margin: 0 0 6px;
      font-style: italic;
    }
    /* The canvas preview mirrors the card: a resolved state colour paints the
       badge whether or not the entity reads "on". */
    .edit-item .badge.state-colored {
      background: var(--fp-state);
      border-color: var(--fp-state);
      color: var(--fp-ink, var(--text-primary-color, #212121));
    }
    /* An active device, painted exactly as the card paints it (issue #106):
       the device's active colour, else a colour-capable bulb's own, else the
       theme's active yellow — the same fallback chain as .item.on .badge.
       The canvas previewed none of this before, so setting "Active color"
       changed nothing here and a coloured lamp looked plain. Below
       .state-colored, which is the more specific statement. */
    .edit-item .badge.active-colored {
      background: var(--fp-active, var(--fp-skin-active, var(--state-light-active-color, var(--state-active-color, #fdd835))));
      border-color: var(--fp-active, var(--fp-skin-active, var(--state-light-active-color, var(--state-active-color, #fdd835))));
      color: var(--fp-ink, var(--fp-skin-active-ink, var(--text-primary-color, #212121)));
    }
    /* The off colour, previewed as the card paints it (issue #228). Below
       .active-colored and .state-colored in the same order the card uses. */
    .edit-item .badge.inactive-colored {
      background: var(--fp-inactive);
      border-color: var(--fp-inactive);
      color: var(--fp-ink, var(--text-primary-color, #212121));
    }
    .state-color-rule select {
      flex: 0 0 96px;
    }
    /* Higher specificity than the generic .row input rule above, which would
       otherwise stretch a two-digit threshold across half the panel. */
    .row.state-color-rule input.cond {
      flex: 0 0 90px;
    }
    .row.state-color-rule span.cond {
      flex: 0 0 auto;
      font-size: 12px;
      white-space: nowrap;
    }
    /* The color text box gives up width first — the condition and the swatch
       are what you read, and the swatch already shows the colour. */
    .row.state-color-rule input.rule-color-text {
      flex: 1 1 60px;
      min-width: 60px;
    }
    /* The optional icon (issue #106) takes the rule's second line rather than
       competing for the first: the condition and the colour are what you scan,
       and an icon picker needs room for its name to be readable. */
    .row.state-color-rule .rule-icon {
      flex: 1 1 100%;
      min-width: 0;
    }
    /* Named colours (issue #265). The dropdown is the narrowest control in
       the row and never grows: it holds short names, and the swatch beside it
       is what you actually read the colour off. It is absent entirely on a
       plan with no palette, so these rules cost an unpalettised editor
       nothing. */
    .row select.palette-pick {
      flex: 0 1 96px;
      min-width: 0;
    }
    .palette-panel {
      gap: 6px;
    }
    /* The name leads — it is what the dropdowns elsewhere will show — and the
       colour text box gives up width first, exactly as a state rule's does. */
    .row.palette-row input.palette-name {
      flex: 1 1 90px;
      min-width: 60px;
    }
    .row.palette-row input.palette-color {
      flex: 1 1 60px;
      min-width: 60px;
    }
    .palette-row .rule-remove,
    .state-color-rule .rule-remove,
    .state-color-add button {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      border: 1px solid var(--divider-color, #ccc);
      border-radius: 4px;
      background: var(--card-background-color, #fff);
      color: var(--secondary-text-color);
      cursor: pointer;
      padding: 3px 6px;
    }
    .state-color-rule .rule-remove {
      flex: 0 0 auto;
    }
    .state-color-rule .rule-remove ha-icon,
    .state-color-add button ha-icon {
      --mdc-icon-size: 16px;
    }
    .area-name-status label {
      /* Alignment spacer only — nothing to announce. */
      flex: 0 0 90px;
    }
    /* "Linked" badge on the Area name row: the HA-area association is implied
       by the name matching, so it needs to be visible somewhere. */
    .ha-link-chip {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 4px 2px 8px;
      border-radius: 999px;
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #fff);
      font-size: 12px;
      font-weight: 500;
      white-space: nowrap;
    }
    .ha-link-chip ha-icon {
      --mdc-icon-size: 14px;
    }
    .ha-link-chip .unlink {
      display: inline-flex;
      align-items: center;
      padding: 0;
      border: none;
      background: none;
      color: inherit;
      cursor: pointer;
      opacity: 0.85;
    }
    .ha-link-chip .unlink:hover {
      opacity: 1;
    }
  `
];
E([
  J({ attribute: !1 })
], $.prototype, "hass", 2);
E([
  J({ type: Boolean })
], $.prototype, "panelMode", 2);
E([
  J({ attribute: !1 })
], $.prototype, "panelError", 2);
E([
  A()
], $.prototype, "_config", 2);
E([
  A()
], $.prototype, "_tool", 2);
E([
  A()
], $.prototype, "_selection", 2);
E([
  A()
], $.prototype, "_activeFloorId", 2);
E([
  A()
], $.prototype, "_draft", 2);
E([
  A()
], $.prototype, "_draftTracker", 2);
E([
  A()
], $.prototype, "_areaShape", 2);
E([
  A()
], $.prototype, "_draftArea", 2);
E([
  A()
], $.prototype, "_areaHover", 2);
E([
  A()
], $.prototype, "_freeWalls", 2);
E([
  A()
], $.prototype, "_defaultOpeningLength", 2);
E([
  A()
], $.prototype, "_marquee", 2);
E([
  A()
], $.prototype, "_history", 2);
E([
  A()
], $.prototype, "_future", 2);
E([
  A()
], $.prototype, "_zoom", 2);
E([
  A()
], $.prototype, "_floorMenuOpen", 2);
E([
  A()
], $.prototype, "_addMenuOpen", 2);
E([
  A()
], $.prototype, "_addQuery", 2);
E([
  A()
], $.prototype, "_symbolDraft", 2);
E([
  A()
], $.prototype, "_symbolError", 2);
E([
  A()
], $.prototype, "_paletteError", 2);
E([
  A()
], $.prototype, "_projectOpen", 2);
E([
  A()
], $.prototype, "_openGroups", 2);
E([
  A()
], $.prototype, "_fullscreen", 2);
E([
  A()
], $.prototype, "_applyState", 2);
E([
  A()
], $.prototype, "_applyError", 2);
E([
  Ei(".editor")
], $.prototype, "_editorEl", 2);
E([
  Ei("svg")
], $.prototype, "_svg", 2);
E([
  Ei(".canvas-wrap")
], $.prototype, "_canvasWrap", 2);
E([
  A()
], $.prototype, "_hideLabels", 2);
E([
  A()
], $.prototype, "_guides", 2);
E([
  A()
], $.prototype, "_ctx", 2);
$ = E([
  Ct("fp-ef-editor")
], $);
/*! js-yaml 5.4.3 https://github.com/nodeca/js-yaml @license MIT */
var T = Symbol("NOT_RESOLVED");
function G(e, t) {
  return {
    tagName: e,
    nodeKind: "scalar",
    implicit: t.implicit ?? !1,
    matchByTagPrefix: t.matchByTagPrefix ?? !1,
    implicitFirstChars: t.implicitFirstChars ?? null,
    resolve: t.resolve,
    identify: t.identify,
    represent: t.represent ?? ((i) => String(i)),
    representTagName: t.representTagName ?? (() => e)
  };
}
function qi(e, t) {
  const i = t.finalize === void 0;
  return {
    tagName: e,
    nodeKind: "sequence",
    implicit: !1,
    matchByTagPrefix: t.matchByTagPrefix ?? !1,
    create: t.create,
    addItem: t.addItem,
    finalize: t.finalize ?? ((n) => n),
    carrierIsResult: i,
    identify: t.identify,
    represent: t.represent ?? ((n) => n),
    representTagName: t.representTagName ?? (() => e)
  };
}
function Rt(e, t) {
  const i = t.finalize === void 0;
  return {
    tagName: e,
    nodeKind: "mapping",
    implicit: !1,
    matchByTagPrefix: t.matchByTagPrefix ?? !1,
    create: t.create,
    addPair: t.addPair,
    has: t.has,
    keys: t.keys,
    get: t.get,
    finalize: t.finalize ?? ((n) => n),
    carrierIsResult: i,
    identify: t.identify,
    represent: t.represent ?? ((n) => n),
    representTagName: t.representTagName ?? (() => e)
  };
}
var Hp = G("tag:yaml.org,2002:str", {
  resolve: (e) => e,
  identify: (e) => typeof e == "string"
}), jp = [
  "",
  "~",
  "null",
  "Null",
  "NULL"
], Bp = G("tag:yaml.org,2002:null", {
  implicit: !0,
  implicitFirstChars: [
    "",
    "~",
    "n",
    "N"
  ],
  resolve: (e) => jp.indexOf(e) !== -1 ? null : T,
  identify: (e) => e === null,
  represent: () => "null"
}), Up = G("tag:yaml.org,2002:null", {
  implicit: !0,
  implicitFirstChars: ["n"],
  resolve: (e, t) => e === "null" || t && e === "" ? null : T,
  identify: (e) => e === null,
  represent: () => "null"
}), Wp = [
  "",
  "~",
  "null",
  "Null",
  "NULL"
], Kp = G("tag:yaml.org,2002:null", {
  implicit: !0,
  implicitFirstChars: [
    "",
    "~",
    "n",
    "N"
  ],
  resolve: (e) => Wp.indexOf(e) !== -1 ? null : T,
  identify: (e) => e === null,
  represent: () => "null"
}), qp = [
  "true",
  "True",
  "TRUE"
], Gp = [
  "false",
  "False",
  "FALSE"
], Vp = G("tag:yaml.org,2002:bool", {
  implicit: !0,
  implicitFirstChars: [
    "t",
    "T",
    "f",
    "F"
  ],
  resolve: (e) => qp.indexOf(e) !== -1 ? !0 : Gp.indexOf(e) !== -1 ? !1 : T,
  identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
  represent: (e) => e ? "true" : "false"
}), Yp = ["true"], Zp = ["false"], Xp = G("tag:yaml.org,2002:bool", {
  implicit: !0,
  implicitFirstChars: ["t", "f"],
  resolve: (e) => Yp.indexOf(e) !== -1 ? !0 : Zp.indexOf(e) !== -1 ? !1 : T,
  identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
  represent: (e) => e ? "true" : "false"
}), Qp = [
  "true",
  "True",
  "TRUE",
  "y",
  "Y",
  "yes",
  "Yes",
  "YES",
  "on",
  "On",
  "ON"
], Jp = [
  "false",
  "False",
  "FALSE",
  "n",
  "N",
  "no",
  "No",
  "NO",
  "off",
  "Off",
  "OFF"
], ef = G("tag:yaml.org,2002:bool", {
  implicit: !0,
  implicitFirstChars: [
    "y",
    "Y",
    "n",
    "N",
    "t",
    "T",
    "f",
    "F",
    "o",
    "O"
  ],
  resolve: (e) => Qp.indexOf(e) !== -1 ? !0 : Jp.indexOf(e) !== -1 ? !1 : T,
  identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
  represent: (e) => e ? "true" : "false"
}), tf = /* @__PURE__ */ new RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$"), nf = /* @__PURE__ */ new RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function rf(e) {
  let t = e, i = 1;
  return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (i = -1), t = t.slice(1)), t.startsWith("0b") ? i * parseInt(t.slice(2), 2) : t.startsWith("0o") ? i * parseInt(t.slice(2), 8) : t.startsWith("0x") ? i * parseInt(t.slice(2), 16) : i * parseInt(t, 10);
}
function of(e, t) {
  if (t) {
    if (!nf.test(e)) return T;
  } else if (!tf.test(e)) return T;
  const i = rf(e);
  return Number.isFinite(i) ? i : T;
}
var bo = G("tag:yaml.org,2002:int", {
  implicit: !0,
  implicitFirstChars: [
    "-",
    "+",
    ..."0123456789"
  ],
  resolve: of,
  identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
  represent: (e) => e.toString(10)
}), sf = /* @__PURE__ */ new RegExp("^-?(?:0|[1-9][0-9]*)$"), af = /* @__PURE__ */ new RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function lf(e) {
  let t = e, i = 1;
  return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (i = -1), t = t.slice(1)), t.startsWith("0b") ? i * parseInt(t.slice(2), 2) : t.startsWith("0o") ? i * parseInt(t.slice(2), 8) : t.startsWith("0x") ? i * parseInt(t.slice(2), 16) : i * parseInt(t, 10);
}
function cf(e, t) {
  if (t) {
    if (!af.test(e)) return T;
  } else if (!sf.test(e)) return T;
  const i = lf(e);
  return Number.isFinite(i) ? i : T;
}
var df = G("tag:yaml.org,2002:int", {
  implicit: !0,
  implicitFirstChars: ["-", ..."0123456789"],
  resolve: cf,
  identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
  represent: (e) => e.toString(10)
}), hf = /* @__PURE__ */ new RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
function uf(e) {
  let t = e.replace(/_/g, ""), i = 1;
  if ((t[0] === "-" || t[0] === "+") && (t[0] === "-" && (i = -1), t = t.slice(1)), t.startsWith("0b")) return i * parseInt(t.slice(2), 2);
  if (t.startsWith("0x")) return i * parseInt(t.slice(2), 16);
  if (t.includes(":")) {
    let n = 0;
    for (const r of t.split(":")) n = n * 60 + Number(r);
    return i * n;
  }
  return t !== "0" && t[0] === "0" ? i * parseInt(t, 8) : i * parseInt(t, 10);
}
function pf(e) {
  if (!hf.test(e)) return T;
  const t = uf(e);
  return Number.isFinite(t) ? t : T;
}
var mi = G("tag:yaml.org,2002:int", {
  implicit: !0,
  implicitFirstChars: [
    "-",
    "+",
    ..."0123456789"
  ],
  resolve: pf,
  identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
  represent: (e) => e.toString(10)
}), ff = /* @__PURE__ */ new RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), mf = /* @__PURE__ */ new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function gf(e) {
  if (!ff.test(e)) return T;
  let t = e.toLowerCase();
  const i = t[0] === "-" ? -1 : 1;
  if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return i === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
  if (t === ".nan") return NaN;
  const n = i * parseFloat(t);
  return Number.isFinite(n) || mf.test(e) ? n : T;
}
function yf(e) {
  if (isNaN(e)) return ".nan";
  if (e === Number.POSITIVE_INFINITY) return ".inf";
  if (e === Number.NEGATIVE_INFINITY) return "-.inf";
  if (Object.is(e, -0)) return "-0.0";
  const t = e.toString(10);
  return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var _o = G("tag:yaml.org,2002:float", {
  implicit: !0,
  implicitFirstChars: [
    "-",
    "+",
    ".",
    ..."0123456789"
  ],
  resolve: gf,
  identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
  represent: yf
}), bf = /* @__PURE__ */ new RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$"), _f = /* @__PURE__ */ new RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function vf(e, t) {
  if (t) {
    if (!_f.test(e)) return T;
    let n = e.toLowerCase();
    const r = n[0] === "-" ? -1 : 1;
    if ("+-".includes(n[0]) && (n = n.slice(1)), n === ".inf") return r === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
    if (n === ".nan") return NaN;
    const o = r * parseFloat(n);
    return Number.isFinite(o) ? o : T;
  }
  if (!bf.test(e)) return T;
  const i = Number(e);
  return Number.isFinite(i) ? i : T;
}
function xf(e) {
  if (isNaN(e)) return ".nan";
  if (e === Number.POSITIVE_INFINITY) return ".inf";
  if (e === Number.NEGATIVE_INFINITY) return "-.inf";
  if (Object.is(e, -0)) return "-0.0";
  const t = e.toString(10);
  return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var wf = G("tag:yaml.org,2002:float", {
  implicit: !0,
  implicitFirstChars: ["-", ..."0123456789"],
  resolve: vf,
  identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
  represent: xf
}), $f = /* @__PURE__ */ new RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), kf = /* @__PURE__ */ new RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Sf(e) {
  if (!$f.test(e)) return T;
  let t = e.toLowerCase().replace(/_/g, "");
  const i = t[0] === "-" ? -1 : 1;
  if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return i === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY;
  if (t === ".nan") return NaN;
  let n = 0;
  if (t.includes(":")) {
    for (const r of t.split(":")) n = n * 60 + Number(r);
    n *= i;
  } else n = i * parseFloat(t);
  return Number.isFinite(n) || kf.test(e) ? n : T;
}
function Af(e) {
  if (isNaN(e)) return ".nan";
  if (e === Number.POSITIVE_INFINITY) return ".inf";
  if (e === Number.NEGATIVE_INFINITY) return "-.inf";
  if (Object.is(e, -0)) return "-0.0";
  const t = e.toString(10);
  return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var gi = G("tag:yaml.org,2002:float", {
  implicit: !0,
  implicitFirstChars: [
    "-",
    "+",
    ".",
    ..."0123456789"
  ],
  resolve: Sf,
  identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
  represent: Af
}), Ef = G("tag:yaml.org,2002:merge", {
  implicit: !0,
  implicitFirstChars: ["<"],
  resolve: (e, t) => e === "<<" || t && e === "" ? "<<" : T,
  identify: () => !1
}), Cf = /^[A-Za-z0-9+/]*={0,2}$/;
function Tf(e) {
  const t = e.replace(/\s/g, "");
  if (t.length % 4 !== 0 || !Cf.test(t)) return T;
  const i = atob(t), n = new Uint8Array(i.length);
  for (let r = 0; r < i.length; r++) n[r] = i.charCodeAt(r);
  return n;
}
function If(e) {
  let t = "";
  for (let i = 0; i < e.length; i++) t += String.fromCharCode(e[i]);
  return btoa(t);
}
var Of = G("tag:yaml.org,2002:binary", {
  resolve: Tf,
  identify: (e) => Object.prototype.toString.call(e) === "[object Uint8Array]",
  represent: If
}), Mf = /* @__PURE__ */ new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), Lf = /* @__PURE__ */ new RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
function rr(e, t, i, n = 0, r = 0, o = 0, s = 0) {
  const l = new Date(Date.UTC(e, t, i, n, r, o, s));
  return l.setUTCFullYear(e, t, i), l;
}
function Pf(e) {
  let t = Mf.exec(e);
  if (t === null && (t = Lf.exec(e)), t === null) return T;
  const i = +t[1], n = +t[2] - 1, r = +t[3];
  if (!t[4]) {
    const h = rr(i, n, r);
    return h.getUTCFullYear() !== i || h.getUTCMonth() !== n || h.getUTCDate() !== r ? T : h;
  }
  const o = +t[4], s = +t[5], l = +t[6];
  let a = 0;
  if (o > 23 || s > 59 || l > 59) return T;
  if (t[7]) {
    let h = t[7].slice(0, 3);
    for (; h.length < 3; ) h += "0";
    a = +h;
  }
  const c = rr(i, n, r, o, s, l, a);
  if (c.getUTCFullYear() !== i || c.getUTCMonth() !== n || c.getUTCDate() !== r) return T;
  if (t[9]) {
    const h = +t[10], d = +(t[11] || 0);
    if (h > 23 || d > 59) return T;
    const u = (h * 60 + d) * 6e4;
    c.setTime(c.getTime() - (t[9] === "-" ? -u : u));
  }
  return c;
}
var Ff = G("tag:yaml.org,2002:timestamp", {
  implicit: !0,
  implicitFirstChars: [..."0123456789"],
  resolve: Pf,
  identify: (e) => e instanceof Date,
  represent: (e) => e.toISOString()
}), Nf = qi("tag:yaml.org,2002:seq", {
  create: () => [],
  addItem: (e, t) => {
    e.push(t);
  },
  identify: Array.isArray
});
function Dt(e) {
  if (e === null || typeof e != "object" || Array.isArray(e)) return !1;
  const t = Object.getPrototypeOf(e);
  return t === null || t === Object.prototype;
}
function or(e, t) {
  const i = {};
  for (const n of t) e[n] !== void 0 && (i[n] = e[n]);
  return i;
}
var Rf = qi("tag:yaml.org,2002:omap", {
  create: () => ({
    list: [],
    seen: /* @__PURE__ */ new Set()
  }),
  addItem: (e, t) => {
    let i;
    if (t instanceof Map) {
      if (t.size !== 1) return "cannot resolve an ordered map item";
      i = t.keys().next().value;
    } else if (Dt(t)) {
      const n = Object.keys(t);
      if (n.length !== 1) return "cannot resolve an ordered map item";
      i = n[0];
    } else return "cannot resolve an ordered map item";
    return e.seen.has(i) ? "duplicate key in ordered map" : (e.seen.add(i), e.list.push(t), "");
  },
  finalize: (e) => e.list,
  identify: () => !1
}), Df = qi("tag:yaml.org,2002:pairs", {
  create: () => [],
  addItem: (e, t) => {
    if (t instanceof Map)
      return t.size !== 1 ? "cannot resolve a pairs item" : (e.push(t.entries().next().value), "");
    if (Object.prototype.toString.call(t) !== "[object Object]") return "cannot resolve a pairs item";
    const i = t, n = Object.keys(i);
    return n.length !== 1 ? "cannot resolve a pairs item" : (e.push([n[0], i[n[0]]]), "");
  },
  identify: () => !1
}), zf = Rt("tag:yaml.org,2002:map", {
  create: () => ({}),
  identify: Dt,
  represent: (e) => {
    const t = /* @__PURE__ */ new Map();
    for (const i of Object.keys(e)) t.set(i, e[i]);
    return t;
  },
  addPair: (e, t, i) => {
    if (t !== null && typeof t == "object") return "object-based map does not support complex keys";
    const n = String(t);
    return n === "__proto__" ? Object.defineProperty(e, n, {
      value: i,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : e[n] = i, "";
  },
  has: (e, t) => t !== null && typeof t == "object" ? !1 : Object.prototype.hasOwnProperty.call(e, String(t)),
  keys: (e) => Object.keys(e),
  get: (e, t) => {
    const i = String(t);
    return Object.prototype.hasOwnProperty.call(e, i) ? e[i] : null;
  }
}), Hf = Rt("tag:yaml.org,2002:set", {
  create: () => /* @__PURE__ */ new Set(),
  identify: (e) => e instanceof Set,
  represent: (e) => {
    const t = /* @__PURE__ */ new Map();
    for (const i of e) t.set(i, null);
    return t;
  },
  addPair: (e, t, i) => i !== null ? "cannot resolve a set item" : (e.add(t), ""),
  has: (e, t) => e.has(t),
  keys: (e) => e.keys(),
  get: () => null
});
function jf() {
  return {
    scalar: /* @__PURE__ */ Object.create(null),
    sequence: /* @__PURE__ */ Object.create(null),
    mapping: /* @__PURE__ */ Object.create(null)
  };
}
function Bf() {
  return {
    scalar: [],
    sequence: [],
    mapping: []
  };
}
function Uf(e) {
  const t = [];
  for (const i of e) {
    let n = t.length;
    for (let r = 0; r < t.length; r++) {
      const o = t[r];
      if (o.nodeKind === i.nodeKind && o.tagName === i.tagName && o.matchByTagPrefix === i.matchByTagPrefix) {
        n = r;
        break;
      }
    }
    t[n] = i;
  }
  return t;
}
var zt = class vo {
  constructor(t) {
    Z(this, "tags");
    /** @internal */
    Z(this, "implicitScalarTags");
    /**
    * Dispatch implicit scalar resolvers by `source.charAt(0)`. Each bucket holds
    * the resolvers that may match that key, in schema order; a key absent from
    * the map uses
    * {@link Schema.implicitScalarAnyFirstChar}
    * (resolvers that declared no first-char constraint, so they apply to any
    * first character).
    */
    Z(this, "implicitScalarByFirstChar");
    Z(this, "implicitScalarAnyFirstChar");
    /**
    * The default scalar tag (`!!str`), resolved once so the composer's fallback
    * for unresolved plain scalars avoids a keyed lookup per scalar.
    *
    * @internal
    */
    Z(this, "defaultScalarTag");
    /**
    * The default container tags (`!!seq` / `!!map`), used by the dumper: when a
    * value is identified by its default tag, the tag is implicit and not
    * printed. Undefined if the schema does not define them (then such values
    * can't be dumped).
    *
    * @internal
    */
    Z(this, "defaultSequenceTag");
    /** @internal */
    Z(this, "defaultMappingTag");
    Z(this, "exact");
    Z(this, "prefix");
    const i = Uf(t), n = [], r = jf(), o = Bf();
    for (const h of i) {
      if (h.nodeKind === "scalar" && h.implicit) {
        if (h.matchByTagPrefix) throw new Error("Implicit scalar tags cannot match by tag prefix");
        n.push(h);
      }
      switch (h.nodeKind) {
        case "scalar":
          h.matchByTagPrefix ? o.scalar.push(h) : r.scalar[h.tagName] = h;
          break;
        case "sequence":
          h.matchByTagPrefix ? o.sequence.push(h) : r.sequence[h.tagName] = h;
          break;
        case "mapping":
          h.matchByTagPrefix ? o.mapping.push(h) : r.mapping[h.tagName] = h;
          break;
      }
    }
    const s = n.filter((h) => h.implicitFirstChars === null), l = /* @__PURE__ */ new Set();
    for (const h of n) if (h.implicitFirstChars !== null) for (const d of h.implicitFirstChars) l.add(d);
    const a = /* @__PURE__ */ new Map();
    for (const h of l) a.set(h, n.filter((d) => d.implicitFirstChars === null || d.implicitFirstChars.indexOf(h) !== -1));
    const c = r.scalar["tag:yaml.org,2002:str"];
    if (!c) throw new Error("schema does not define the default scalar tag (tag:yaml.org,2002:str)");
    this.tags = i, this.implicitScalarTags = n, this.implicitScalarByFirstChar = a, this.implicitScalarAnyFirstChar = s, this.defaultScalarTag = c, this.defaultSequenceTag = r.sequence["tag:yaml.org,2002:seq"], this.defaultMappingTag = r.mapping["tag:yaml.org,2002:map"], this.exact = r, this.prefix = o;
  }
  /** @internal */
  lookupScalarTag(t) {
    const i = this.exact.scalar[t];
    if (i) return i;
    for (const n of this.prefix.scalar) if (t.startsWith(n.tagName)) return n;
  }
  /** @internal */
  lookupSequenceTag(t) {
    const i = this.exact.sequence[t];
    if (i) return i;
    for (const n of this.prefix.sequence) if (t.startsWith(n.tagName)) return n;
  }
  /** @internal */
  lookupMappingTag(t) {
    const i = this.exact.mapping[t];
    if (i) return i;
    for (const n of this.prefix.mapping) if (t.startsWith(n.tagName)) return n;
  }
  /** @internal */
  resolveImplicitScalarTag(t) {
    const i = this.implicitScalarByFirstChar.get(t.charAt(0)) ?? this.implicitScalarAnyFirstChar;
    for (const r of i) {
      const o = r.resolve(t, !1, r.tagName);
      if (o !== T) return {
        value: o,
        tag: r
      };
    }
    const n = this.defaultScalarTag;
    return {
      value: n.resolve(t, !1, n.tagName),
      tag: n
    };
  }
  /**
  * Creates a new schema with the specified tags added. If a tag already
  * exists, it is replaced by the specified tag.
  *
  * @example
  *
  * ```javascript
  * import { CORE_SCHEMA, mergeTag, realMapTag } from 'js-yaml'
  *
  * const schema = CORE_SCHEMA.withTags(mergeTag, realMapTag)
  * ```
  */
  withTags(...t) {
    let i = [];
    for (const n of t) i = i.concat(n);
    return new vo([...this.tags, ...i]);
  }
}, Gi = new zt([
  Hp,
  Nf,
  zf
]);
new zt([
  ...Gi.tags,
  Up,
  Xp,
  df,
  wf
]);
var Wf = new zt([
  ...Gi.tags,
  Bp,
  Vp,
  bo,
  _o
]), Kf = new zt([
  ...Gi.tags,
  Kp,
  ef,
  mi,
  gi,
  Ff,
  Ef,
  Of,
  Rf,
  Df,
  Hf
]);
Kf.withTags({
  ...mi,
  resolve: (e, t, i) => {
    const n = mi.resolve(e, t, i);
    return n === T ? bo.resolve(e, t, i) : n;
  }
}, {
  ...gi,
  resolve: (e, t, i) => {
    const n = gi.resolve(e, t, i);
    return n === T ? _o.resolve(e, t, i) : n;
  }
});
Rt("tag:yaml.org,2002:map", {
  create: () => /* @__PURE__ */ new Map(),
  addPair: (e, t, i) => (e.set(t, i), ""),
  has: (e, t) => e.has(t),
  keys: (e) => e.keys(),
  get: (e, t) => e.get(t),
  identify: (e) => e instanceof Map || Dt(e),
  represent: (e) => {
    if (e instanceof Map) return e;
    const t = /* @__PURE__ */ new Map(), i = e;
    for (const n of Object.keys(i)) t.set(n, i[n]);
    return t;
  }
});
function sr(e) {
  if (Array.isArray(e)) {
    const t = Array.prototype.slice.call(e);
    for (let i = 0; i < t.length; i++) {
      if (Array.isArray(t[i])) return null;
      typeof t[i] == "object" && Object.prototype.toString.call(t[i]) === "[object Object]" && (t[i] = "[object Object]");
    }
    return String(t);
  }
  return typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" ? "[object Object]" : String(e);
}
Rt("tag:yaml.org,2002:map", {
  create: () => ({}),
  identify: Dt,
  represent: (e) => {
    const t = /* @__PURE__ */ new Map();
    for (const i of Object.keys(e)) t.set(i, e[i]);
    return t;
  },
  addPair: (e, t, i) => {
    const n = sr(t);
    return n === null ? "nested arrays are not supported inside keys" : (n === "__proto__" ? Object.defineProperty(e, n, {
      value: i,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : e[n] = i, "");
  },
  has: (e, t) => {
    const i = sr(t);
    return i !== null && Object.prototype.hasOwnProperty.call(e, i);
  },
  keys: (e) => Object.keys(e),
  get: (e, t) => {
    const i = String(t);
    return Object.prototype.hasOwnProperty.call(e, i) ? e[i] : null;
  }
});
var qf = {
  maxLength: 79,
  indent: 1,
  linesBefore: 3,
  linesAfter: 2
};
function Qt(e, t, i, n, r) {
  let o = "", s = "";
  const l = Math.floor(r / 2) - 1;
  return n - t > l && (o = " ... ", t = n - l + o.length), i - n > l && (s = " ...", i = n + l - s.length), {
    str: o + e.slice(t, i).replace(/\t/g, "→") + s,
    pos: n - t + o.length
  };
}
function Jt(e, t) {
  return " ".repeat(Math.max(t - e.length, 0)) + e;
}
function Gf(e, t) {
  if (!e.buffer) return null;
  const i = {
    ...qf,
    ...t
  }, n = /\r?\n|\r|\0/g, r = [0], o = [];
  let s, l = -1;
  for (; s = n.exec(e.buffer); )
    o.push(s.index), r.push(s.index + s[0].length), e.position <= s.index && l < 0 && (l = r.length - 2);
  l < 0 && (l = r.length - 1);
  let a = "";
  const c = Math.min(e.line + i.linesAfter, o.length).toString().length, h = i.maxLength - (i.indent + c + 3);
  for (let u = 1; u <= i.linesBefore && !(l - u < 0); u++) {
    const f = Qt(e.buffer, r[l - u], o[l - u], e.position - (r[l] - r[l - u]), h);
    a = `${" ".repeat(i.indent)}${Jt((e.line - u + 1).toString(), c)} | ${f.str}
${a}`;
  }
  const d = Qt(e.buffer, r[l], o[l], e.position, h);
  a += `${" ".repeat(i.indent)}${Jt((e.line + 1).toString(), c)} | ${d.str}
`, a += `${"-".repeat(i.indent + c + 3 + d.pos)}^
`;
  for (let u = 1; u <= i.linesAfter && !(l + u >= o.length); u++) {
    const f = Qt(e.buffer, r[l + u], o[l + u], e.position - (r[l] - r[l + u]), h);
    a += `${" ".repeat(i.indent)}${Jt((e.line + u + 1).toString(), c)} | ${f.str}
`;
  }
  return a.replace(/\n$/, "");
}
function ar(e, t) {
  let i = "";
  return e.mark ? (e.mark.name && (i += `in "${e.mark.name}" `), i += `(${e.mark.line + 1}:${e.mark.column + 1})`, !t && e.mark.snippet && (i += `

${e.mark.snippet}`), `${e.reason} ${i}`) : e.reason;
}
var Se = class xo extends Error {
  /**
  * Optional `mark` contains source snippet data. Usually, use
  * {@link YAMLException.throwAt} instead of passing it directly.
  */
  constructor(i, n) {
    super();
    Z(this, "reason");
    Z(this, "mark");
    this.name = "YAMLException", this.reason = i, this.mark = n, this.message = ar(this, !1), Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
  }
  /**
  * Returns the formatted error, omitting the source snippet in compact mode.
  */
  toString(i) {
    return `${this.name}: ${ar(this, i)}`;
  }
  /**
  * Builds a YAMLException with a source snippet and throws it. `source` is
  * the raw input text; `position` is an offset into it.
  */
  static throwAt(i, n, r, o = "") {
    let s = 0, l = 0;
    for (let c = 0; c < n; c++) {
      const h = i.charCodeAt(c);
      h === 10 ? (s++, l = c + 1) : h === 13 && (s++, i.charCodeAt(c + 1) === 10 && c++, l = c + 1);
    }
    const a = {
      name: o,
      buffer: i,
      position: n,
      line: s,
      column: n - l
    };
    throw a.snippet = Gf(a), new xo(r, a);
  }
}, U = {
  DOCUMENT: 1,
  SEQUENCE: 2,
  MAPPING: 3,
  SCALAR: 4,
  ALIAS: 5,
  POP: 6
}, O = {
  PLAIN: 1,
  SINGLE_QUOTED: 2,
  DOUBLE_QUOTED: 3,
  LITERAL_BLOCK: 4,
  FOLDED_BLOCK: 5
}, ze = {
  BLOCK: 1,
  FLOW: 2
}, oe = {
  CLIP: 1,
  STRIP: 2,
  KEEP: 3
}, Vf = -1;
function lr(e) {
  switch (e) {
    case 48:
      return "\0";
    case 97:
      return "\x07";
    case 98:
      return "\b";
    case 116:
      return "	";
    case 9:
      return "	";
    case 110:
      return `
`;
    case 118:
      return "\v";
    case 102:
      return "\f";
    case 114:
      return "\r";
    case 101:
      return "\x1B";
    case 32:
      return " ";
    case 34:
      return '"';
    case 47:
      return "/";
    case 92:
      return "\\";
    case 78:
      return "";
    case 95:
      return " ";
    case 76:
      return "\u2028";
    case 80:
      return "\u2029";
    default:
      return "";
  }
}
var wo = new Array(256), $o = new Array(256);
for (let e = 0; e < 256; e++)
  wo[e] = lr(e) ? 1 : 0, $o[e] = lr(e);
function Yf(e) {
  return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode((e - 65536 >> 10) + 55296, (e - 65536 & 1023) + 56320);
}
function Zf(e) {
  return e >= 48 && e <= 57 ? e - 48 : (e | 32) - 97 + 10;
}
function Xf(e) {
  return e === 120 ? 2 : e === 117 ? 4 : 8;
}
function kt(e, t, i) {
  let n = 0;
  for (; t < i; ) {
    const r = e.charCodeAt(t);
    if (r === 10)
      n++, t++;
    else if (r === 13)
      n++, t++, e.charCodeAt(t) === 10 && t++;
    else if (r === 32 || r === 9) t++;
    else break;
  }
  return {
    position: t,
    breaks: n
  };
}
function Vi(e) {
  return e === 1 ? " " : `
`.repeat(e - 1);
}
function Qf(e, t, i) {
  let n = "", r = t, o = t, s = t;
  for (; r < i; ) {
    const l = e.charCodeAt(r);
    if (l === 10 || l === 13) {
      n += e.slice(o, s);
      const a = kt(e, r, i);
      n += Vi(a.breaks), r = o = s = a.position;
    } else
      r++, l !== 32 && l !== 9 && (s = r);
  }
  return n + e.slice(o, s);
}
function Jf(e, t, i) {
  let n = "", r = t, o = t, s = t;
  for (; r < i; ) {
    const l = e.charCodeAt(r);
    if (l === 39)
      n += e.slice(o, r) + "'", r += 2, o = s = r;
    else if (l === 10 || l === 13) {
      n += e.slice(o, s);
      const a = kt(e, r, i);
      n += Vi(a.breaks), r = o = s = a.position;
    } else
      r++, l !== 32 && l !== 9 && (s = r);
  }
  return n + e.slice(o, i);
}
function em(e, t, i) {
  let n = "", r = t, o = t, s = t;
  for (; r < i; ) {
    const l = e.charCodeAt(r);
    if (l === 92) {
      n += e.slice(o, r), r++;
      const a = e.charCodeAt(r);
      if (a === 10 || a === 13) r = kt(e, r, i).position;
      else if (a < 256 && wo[a])
        n += $o[a], r++;
      else {
        let c = Xf(a), h = 0;
        for (; c > 0; c--) {
          r++;
          const d = Zf(e.charCodeAt(r));
          h = (h << 4) + d;
        }
        n += Yf(h), r++;
      }
      o = s = r;
    } else if (l === 10 || l === 13) {
      n += e.slice(o, s);
      const a = kt(e, r, i);
      n += Vi(a.breaks), r = o = s = a.position;
    } else
      r++, l !== 32 && l !== 9 && (s = r);
  }
  return n + e.slice(o, i);
}
function cr(e, t, i, n, r, o) {
  const s = n < 0 ? 0 : n, l = e.slice(t, i).replace(/\r\n?/g, `
`), a = l === "" ? [] : (l.endsWith(`
`) ? l.slice(0, -1) : l).split(`
`);
  let c = "", h = !1, d = 0, u = !1;
  for (const f of a) {
    let g = 0;
    for (; g < s && f.charCodeAt(g) === 32; ) g++;
    if (n < 0 || g >= f.length) {
      d++;
      continue;
    }
    const v = f.slice(s), y = v.charCodeAt(0);
    o ? y === 32 || y === 9 ? (u = !0, c += `
`.repeat(h ? 1 + d : d)) : u ? (u = !1, c += `
`.repeat(d + 1)) : d === 0 ? h && (c += " ") : c += `
`.repeat(d) : c += `
`.repeat(h ? 1 + d : d), c += v, h = !0, d = 0;
  }
  return r === oe.KEEP ? c += `
`.repeat(h ? 1 + d : d) : r !== oe.STRIP && h && (c += `
`), c;
}
function tm(e, t) {
  if (t.valueStart === Vf) return "";
  const { valueStart: i, valueEnd: n } = t;
  if (t.fast) return e.slice(i, n);
  switch (t.style) {
    case O.SINGLE_QUOTED:
      return Jf(e, i, n);
    case O.DOUBLE_QUOTED:
      return em(e, i, n);
    case O.LITERAL_BLOCK:
      return cr(e, i, n, t.indent, t.chomping, !1);
    case O.FOLDED_BLOCK:
      return cr(e, i, n, t.indent, t.chomping, !0);
    default:
      return Qf(e, i, n);
  }
}
var im = Object.assign(/* @__PURE__ */ Object.create(null), {
  "!": "!",
  "!!": "tag:yaml.org,2002:"
});
function ko(e, t) {
  if (e.startsWith("!<") && e.endsWith(">")) return decodeURIComponent(e.slice(2, -1));
  const i = e.indexOf("!", 1), n = i === -1 ? "!" : e.slice(0, i + 1), r = t?.[n] ?? im[n] ?? n;
  return decodeURIComponent(r) + decodeURIComponent(e.slice(n.length));
}
var Pe = -1, nm = "tag:yaml.org,2002:merge", Yi = {
  filename: "",
  schema: Wf,
  json: !1,
  maxTotalMergeKeys: 1e4,
  maxAliases: -1
};
function rm(e) {
  return "tagStart" in e && e.tagStart !== Pe ? e.tagStart : "anchorStart" in e && e.anchorStart !== Pe ? e.anchorStart : "valueStart" in e && e.valueStart !== Pe ? e.valueStart : "start" in e ? e.start : 0;
}
function W(e, t) {
  Se.throwAt(e.source, e.position, t, e.filename);
}
function So(e, t, i, n) {
  try {
    return i.finalize(n);
  } catch (r) {
    if (r instanceof Se) throw r;
    Se.throwAt(e.source, t, r instanceof Error ? r.message : String(r), e.filename);
  }
}
function om(e, t) {
  const i = tm(e.source, t), n = t.tagStart === Pe ? "" : e.source.slice(t.tagStart, t.tagEnd), r = e.schema.defaultScalarTag;
  if (n !== "") {
    if (n === "!") return {
      value: i,
      tag: r
    };
    const o = ko(n, e.tagHandlers), s = e.schema.lookupScalarTag(o);
    if (s) {
      const a = s.resolve(i, !0, o);
      return a === T && W(e, `cannot resolve a node with !<${o}> explicit tag`), {
        value: a,
        tag: s
      };
    }
    const l = e.schema.lookupMappingTag(o) ?? e.schema.lookupSequenceTag(o);
    if (l) {
      i !== "" && W(e, `cannot resolve a node with !<${o}> explicit tag`);
      const a = l.create(o);
      return {
        value: l.carrierIsResult ? a : So(e, e.position, l, a),
        tag: l
      };
    }
    W(e, `unknown scalar tag !<${o}>`);
  }
  return t.style === O.PLAIN ? e.schema.resolveImplicitScalarTag(i) : {
    value: r.resolve(i, !1, r.tagName),
    tag: r
  };
}
function dr(e, t, i) {
  const n = t.tagStart === Pe ? "" : e.source.slice(t.tagStart, t.tagEnd);
  return n === "" || n === "!" ? i : ko(n, e.tagHandlers);
}
function Ao(e) {
  return e.nodeKind === "mapping";
}
function hr(e) {
  e.totalMergeKeys++, e.maxTotalMergeKeys !== -1 && e.totalMergeKeys > e.maxTotalMergeKeys && W(e, `merge keys exceeded maxTotalMergeKeys (${e.maxTotalMergeKeys})`);
}
function ur(e, t, i, n) {
  hr(e);
  for (const r of n.keys(i)) {
    if (hr(e), t.tag.has(t.value, r)) continue;
    const o = t.tag.addPair(t.value, r, n.get(i, r));
    o && W(e, o), t.overridable ??= /* @__PURE__ */ new Set(), t.overridable.add(r);
  }
}
function sm(e, t, i, n) {
  if (e.position = t.keyPosition, Ao(n)) ur(e, t, i, n);
  else if (n.nodeKind === "sequence" && Array.isArray(i)) {
    i.length > 100 && W(e, "abnormal merge sequence size");
    for (const r of i) {
      const o = e.nodeTags.get(r);
      o || W(e, "cannot merge mappings; the provided source object is unacceptable"), ur(e, t, r, o);
    }
  } else W(e, "cannot merge mappings; the provided source object is unacceptable");
}
function am(e, t, i, n, r) {
  if (e.position = t.keyPosition, t.keyIsMerge) {
    sm(e, t, n, r);
    return;
  }
  !e.json && t.tag.has(t.value, i) && !t.overridable?.has(i) && W(e, "duplicated mapping key");
  const o = t.tag.addPair(t.value, i, n);
  o && W(e, o), t.overridable?.delete(i);
}
function ei(e, t, i) {
  const n = e.frames[e.frames.length - 1];
  if (n.kind === "document")
    n.value = t, n.hasValue = !0;
  else if (n.kind === "sequence") {
    Ao(i) && e.nodeTags.set(t, i);
    const r = n.tag.addItem(n.value, t, n.index++);
    r && W(e, r);
  } else if (n.hasKey) {
    const r = n.key;
    n.key = void 0, n.hasKey = !1, am(e, n, r, t, i);
  } else
    n.key = t, n.keyPosition = e.position, n.hasKey = !0, n.keyIsMerge = i.tagName === nm;
}
function ti(e, t, i, n, r) {
  if (t.anchorStart !== Pe) {
    const o = {
      value: i,
      tag: n,
      isValueFinal: r
    };
    return e.anchors.set(e.source.slice(t.anchorStart, t.anchorEnd), o), o;
  }
  return null;
}
function lm(e, t) {
  const i = {
    ...Yi,
    ...t,
    events: e,
    documents: [],
    eventIndex: 0,
    position: 0,
    frames: [],
    anchors: /* @__PURE__ */ new Map(),
    nodeTags: /* @__PURE__ */ new Map(),
    tagHandlers: /* @__PURE__ */ Object.create(null),
    totalMergeKeys: 0,
    aliasCount: 0
  };
  for (; i.eventIndex < i.events.length; ) {
    const n = i.events[i.eventIndex++];
    switch (i.position = rm(n), n.type) {
      case U.DOCUMENT:
        i.anchors = /* @__PURE__ */ new Map(), i.nodeTags = /* @__PURE__ */ new Map(), i.aliasCount = 0, i.tagHandlers = /* @__PURE__ */ Object.create(null);
        for (const r of n.directives) r.kind === "tag" && (i.tagHandlers[r.handle] = r.prefix);
        i.frames.push({
          kind: "document",
          position: i.position,
          value: void 0,
          hasValue: !1
        });
        break;
      case U.SCALAR: {
        const { value: r, tag: o } = om(i, n);
        ti(i, n, r, o, !0), ei(i, r, o);
        break;
      }
      case U.SEQUENCE: {
        const r = dr(i, n, "tag:yaml.org,2002:seq"), o = i.schema.lookupSequenceTag(r);
        o || W(i, `unknown sequence tag !<${r}>`);
        const s = o.create(r), l = ti(i, n, s, o, o.carrierIsResult);
        i.frames.push({
          kind: "sequence",
          position: i.position,
          value: s,
          tag: o,
          anchor: l,
          index: 0
        });
        break;
      }
      case U.MAPPING: {
        const r = dr(i, n, "tag:yaml.org,2002:map"), o = i.schema.lookupMappingTag(r);
        o || W(i, `unknown mapping tag !<${r}>`);
        const s = o.create(r), l = ti(i, n, s, o, o.carrierIsResult);
        i.frames.push({
          kind: "mapping",
          position: i.position,
          value: s,
          tag: o,
          anchor: l,
          key: void 0,
          keyPosition: i.position,
          hasKey: !1,
          keyIsMerge: !1,
          overridable: null
        });
        break;
      }
      case U.ALIAS: {
        i.maxAliases !== -1 && ++i.aliasCount > i.maxAliases && W(i, `aliases exceeded maxAliases (${i.maxAliases})`);
        const r = i.source.slice(n.anchorStart, n.anchorEnd), o = i.anchors.get(r);
        o || W(i, `unidentified alias "${r}"`), o.isValueFinal || W(i, `recursive alias "${r}" is not supported for tag ${o.tag.tagName} because it uses finalize()`), ei(i, o.value, o.tag);
        break;
      }
      case U.POP: {
        const r = i.frames.pop();
        if (r.kind === "mapping" && r.hasKey && (i.position = r.keyPosition, W(i, "incomplete mapping pair in event stream")), r.kind === "document") i.documents.push(r.value);
        else {
          const o = r.tag.carrierIsResult ? r.value : So(i, r.position, r.tag, r.value);
          r.anchor && (r.anchor.value = o, r.anchor.isValueFinal = !0), ei(i, o, r.tag);
        }
        break;
      }
    }
  }
  return i.documents;
}
var I = -1, Eo = Object.prototype.hasOwnProperty, He = 1, Co = 2, To = 3, St = 4, cm = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, dm = /[,\[\]{}]/, Io = /^(?:!|!!|![0-9A-Za-z-]+!)$/, yi = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`, Oo = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`, hm = new RegExp(`^(?:${yi})*$`), um = new RegExp(`^(?:${Oo})+$`), pm = new RegExp(`^(?:!(?:${yi})*|${Oo}(?:${yi})*)$`), Zi = {
  filename: "",
  maxDepth: 100
};
function fm(e, t, i) {
  e.events.push({
    type: U.DOCUMENT,
    explicitStart: t,
    explicitEnd: i,
    directives: e.directives
  });
}
function Mo(e, t, i, n, r, o, s) {
  e.events.push({
    type: U.SEQUENCE,
    start: t,
    anchorStart: i,
    anchorEnd: n,
    tagStart: r,
    tagEnd: o,
    style: s
  });
}
function Lo(e, t, i, n, r, o, s) {
  e.events.push({
    type: U.MAPPING,
    start: t,
    anchorStart: i,
    anchorEnd: n,
    tagStart: r,
    tagEnd: o,
    style: s
  });
}
function pr(e, t) {
  e.events.splice(t.eventsLength, 0, {
    type: U.MAPPING,
    start: t.position,
    anchorStart: I,
    anchorEnd: I,
    tagStart: I,
    tagEnd: I,
    style: ze.FLOW
  });
}
function Ke(e, t, i, n, r, o, s, l, a = oe.CLIP, c = -1, h = !1) {
  e.events.push({
    type: U.SCALAR,
    valueStart: t,
    valueEnd: i,
    anchorStart: n,
    anchorEnd: r,
    tagStart: o,
    tagEnd: s,
    style: l,
    chomping: a,
    indent: c,
    fast: h
  });
}
function mm(e, t, i) {
  e.events.push({
    type: U.ALIAS,
    anchorStart: t,
    anchorEnd: i
  });
}
function Fe(e) {
  e.events.push({ type: U.POP });
}
function V(e) {
  Ke(e, I, I, I, I, I, I, O.PLAIN);
}
function fr() {
  return {
    anchorStart: I,
    anchorEnd: I,
    tagStart: I,
    tagEnd: I
  };
}
function Ne(e) {
  return {
    position: e.position,
    line: e.line,
    lineStart: e.lineStart,
    lineIndent: e.lineIndent,
    firstTabInLine: e.firstTabInLine,
    eventsLength: e.events.length
  };
}
function Re(e, t) {
  e.position = t.position, e.line = t.line, e.lineStart = t.lineStart, e.lineIndent = t.lineIndent, e.firstTabInLine = t.firstTabInLine, e.events.length = t.eventsLength;
}
function w(e, t) {
  Se.throwAt(e.input.slice(0, e.length), e.position, t, e.filename);
}
function B(e) {
  return e === 10 || e === 13;
}
function qe(e) {
  return e === 9 || e === 32;
}
function ie(e) {
  return qe(e) || B(e);
}
function le(e) {
  return e === 0 || ie(e);
}
function Ae(e) {
  return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
}
function gm(e) {
  return e >= 48 && e <= 57 ? e - 48 : -1;
}
function ym(e) {
  if (e >= 48 && e <= 57) return e - 48;
  const t = e | 32;
  return t >= 97 && t <= 102 ? t - 97 + 10 : -1;
}
function bm(e) {
  return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
}
function _m(e) {
  return e === 48 || e === 97 || e === 98 || e === 116 || e === 9 || e === 110 || e === 118 || e === 102 || e === 114 || e === 101 || e === 32 || e === 34 || e === 47 || e === 92 || e === 78 || e === 95 || e === 76 || e === 80;
}
function At(e) {
  e.input.charCodeAt(e.position) === 10 ? e.position++ : (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++), e.line++, e.lineStart = e.position, e.lineIndent = 0, e.firstTabInLine = -1;
}
function q(e, t) {
  let i = 0, n = e.input.charCodeAt(e.position), r = e.position === e.lineStart || ie(e.input.charCodeAt(e.position - 1));
  for (; n !== 0; ) {
    for (; qe(n); )
      r = !0, n === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), n = e.input.charCodeAt(++e.position);
    if (t && r && n === 35) do
      n = e.input.charCodeAt(++e.position);
    while (!B(n) && n !== 0);
    if (!B(n)) break;
    for (At(e), i++, r = !0, n = e.input.charCodeAt(e.position); n === 32; )
      e.lineIndent++, n = e.input.charCodeAt(++e.position);
  }
  return i;
}
function je(e, t = e.position) {
  const i = e.input.charCodeAt(t);
  if ((i === 45 || i === 46) && i === e.input.charCodeAt(t + 1) && i === e.input.charCodeAt(t + 2)) {
    const n = e.input.charCodeAt(t + 3);
    return n === 0 || ie(n);
  }
  return !1;
}
function Po(e) {
  e.position === e.lineStart && e.input.charCodeAt(e.position) === 65279 && (e.position++, e.lineStart = e.position);
}
function Xi(e) {
  if (e.position !== e.lineStart) return !1;
  if (je(e)) return !0;
  if (e.input.charCodeAt(e.position) !== 65279) return !1;
  const t = Ne(e);
  Po(e), q(e, !0);
  const i = e.input.charCodeAt(e.position), n = e.position === e.lineStart && (i === 37 || i === 45 && je(e));
  return Re(e, t), n;
}
function mr(e) {
  let t = e.input.charCodeAt(e.position);
  for (; t !== 0 && !B(t); ) t = e.input.charCodeAt(++e.position);
}
function Fo(e, t, i) {
  cm.test(e.input.slice(t, i)) && w(e, "the stream contains non-printable characters");
}
function vm(e, t, i) {
  if (e.input.charCodeAt(e.position) !== 33) return !1;
  t.tagStart !== I && w(e, "duplication of a tag property");
  const n = e.position;
  let r = !1, o = !1, s = "!", l = e.input.charCodeAt(++e.position);
  l === 60 ? (r = !0, l = e.input.charCodeAt(++e.position)) : l === 33 && (o = !0, s = "!!", l = e.input.charCodeAt(++e.position));
  let a = e.position, c;
  if (r) {
    for (; l !== 0 && l !== 62; ) l = e.input.charCodeAt(++e.position);
    l !== 62 && w(e, "unexpected end of the stream within a verbatim tag"), c = e.input.slice(a, e.position), e.position++;
  } else {
    for (; l !== 0 && !ie(l) && !(i && Ae(l)); )
      l === 33 && (o ? w(e, "tag suffix cannot contain exclamation marks") : (s = e.input.slice(a - 1, e.position + 1), Io.test(s) || w(e, "named tag handle cannot contain such characters"), o = !0, a = e.position + 1)), l = e.input.charCodeAt(++e.position);
    c = e.input.slice(a, e.position), dm.test(c) && w(e, "tag suffix cannot contain flow indicator characters");
  }
  return c && !(r ? hm.test(c) : um.test(c)) && w(e, `tag name cannot contain such characters: ${c}`), !r && s !== "!" && s !== "!!" && !Eo.call(e.tagHandlers, s) && w(e, `undeclared tag handle "${s}"`), t.tagStart = n, t.tagEnd = e.position, !0;
}
function xm(e, t) {
  if (e.input.charCodeAt(e.position) !== 38) return !1;
  t.anchorStart !== I && w(e, "duplication of an anchor property"), e.position++;
  const i = e.position;
  for (; e.input.charCodeAt(e.position) !== 0 && !ie(e.input.charCodeAt(e.position)) && !Ae(e.input.charCodeAt(e.position)); ) e.position++;
  return e.position === i && w(e, "name of an anchor node must contain at least one character"), t.anchorStart = i, t.anchorEnd = e.position, !0;
}
function wm(e, t) {
  if (e.input.charCodeAt(e.position) !== 42) return !1;
  (t.anchorStart !== I || t.tagStart !== I) && w(e, "alias node should not have any properties"), e.position++;
  const i = e.position;
  for (; e.input.charCodeAt(e.position) !== 0 && !ie(e.input.charCodeAt(e.position)) && !Ae(e.input.charCodeAt(e.position)); ) e.position++;
  return e.position === i && w(e, "name of an alias node must contain at least one character"), mm(e, i, e.position), !0;
}
function bi(e, t) {
  q(e, !1), e.lineIndent < t && w(e, "deficient indentation");
}
function $m(e, t, i) {
  if (e.input.charCodeAt(e.position) !== 39) return !1;
  e.position++;
  const n = e.position;
  let r = !0;
  for (; e.input.charCodeAt(e.position) !== 0; ) {
    const o = e.input.charCodeAt(e.position);
    if (o === 39) {
      if (e.input.charCodeAt(e.position + 1) === 39) {
        r = !1, e.position += 2;
        continue;
      }
      const s = e.position;
      return e.position++, Ke(e, n, s, i.anchorStart, i.anchorEnd, i.tagStart, i.tagEnd, O.SINGLE_QUOTED, oe.CLIP, -1, r), !0;
    }
    B(o) ? (r = !1, bi(e, t)) : e.position === e.lineStart && je(e) ? w(e, "unexpected end of the document within a single quoted scalar") : o !== 9 && o < 32 ? w(e, "expected valid JSON character") : e.position++;
  }
  w(e, "unexpected end of the stream within a single quoted scalar");
}
function km(e, t, i) {
  if (e.input.charCodeAt(e.position) !== 34) return !1;
  e.position++;
  const n = e.position;
  let r = !0;
  for (; e.input.charCodeAt(e.position) !== 0; ) {
    const o = e.input.charCodeAt(e.position);
    if (o === 34) {
      const s = e.position;
      return e.position++, Ke(e, n, s, i.anchorStart, i.anchorEnd, i.tagStart, i.tagEnd, O.DOUBLE_QUOTED, oe.CLIP, -1, r), !0;
    }
    if (o === 92) {
      r = !1;
      const s = e.input.charCodeAt(++e.position);
      if (B(s)) bi(e, t);
      else if (_m(s)) e.position++;
      else {
        let l = bm(s);
        for (l === 0 && w(e, "unknown escape sequence"); l-- > 0; )
          e.position++, ym(e.input.charCodeAt(e.position)) < 0 && w(e, "expected hexadecimal character");
        e.position++;
      }
    } else B(o) ? (r = !1, bi(e, t)) : e.position === e.lineStart && je(e) ? w(e, "unexpected end of the document within a double quoted scalar") : o !== 9 && o < 32 ? w(e, "expected valid JSON character") : e.position++;
  }
  w(e, "unexpected end of the stream within a double quoted scalar");
}
function Sm(e, t, i) {
  const n = e.input.charCodeAt(e.position);
  let r = oe.CLIP, o = -1, s = !1;
  if (n !== 124 && n !== 62) return !1;
  const l = n === 124 ? O.LITERAL_BLOCK : O.FOLDED_BLOCK;
  for (e.position++; e.input.charCodeAt(e.position) !== 0; ) {
    const f = e.input.charCodeAt(e.position), g = gm(f);
    if (f === 43 || f === 45)
      r !== oe.CLIP && w(e, "repeat of a chomping mode identifier"), r = f === 43 ? oe.KEEP : oe.STRIP, e.position++;
    else if (g >= 0)
      g === 0 && w(e, "bad explicit indentation width of a block scalar; it cannot be less than one"), s && w(e, "repeat of an indentation width identifier"), o = t + g - 1, s = !0, e.position++;
    else break;
  }
  let a = !1;
  for (; qe(e.input.charCodeAt(e.position)); )
    a = !0, e.position++;
  a && e.input.charCodeAt(e.position) === 35 && mr(e), B(e.input.charCodeAt(e.position)) ? At(e) : e.input.charCodeAt(e.position) !== 0 && w(e, "a line break is expected");
  let c = s ? o : -1, h = 0;
  const d = e.position;
  let u = e.position;
  for (; e.input.charCodeAt(e.position) !== 0; ) {
    const f = e.position;
    let g = 0;
    for (; e.input.charCodeAt(f + g) === 32; ) g++;
    const v = e.input.charCodeAt(f + g);
    if (v === 0) {
      c >= 0 ? g > c && (u = f + g) : g > 0 && (u = f + g);
      break;
    }
    if (Xi(e)) break;
    if (!s && c === -1 && B(v) && (h = Math.max(h, g)), !s && c === -1 && !B(v) && (v === 9 && g < t && (e.position = f + g, w(e, "tab characters must not be used in indentation")), g >= t && g < h && (e.position = f + g, w(e, "bad indentation of a mapping entry"))), c === -1 && v !== 0 && !B(v) && g < t) {
      e.lineIndent = g, e.position = f + g;
      break;
    }
    !s && v !== 0 && !B(v) && c === -1 && (c = g);
    const y = c === -1 ? t + 1 : c;
    if (v !== 0 && !B(v) && g < y) {
      e.lineIndent = g, e.position = f + g;
      break;
    }
    mr(e), u = e.position, B(e.input.charCodeAt(e.position)) && (At(e), u = e.position);
  }
  return Fo(e, d, u), Ke(e, d, u, i.anchorStart, i.anchorEnd, i.tagStart, i.tagEnd, l, r, c), !0;
}
function Am(e, t) {
  const i = e.input.charCodeAt(e.position), n = t === He;
  if (i === 0 || ie(i) || i === 35 || i === 38 || i === 42 || i === 33 || i === 124 || i === 62 || i === 39 || i === 34 || i === 37 || i === 64 || i === 96 || n && Ae(i)) return !1;
  if (i === 63 || i === 45) {
    const r = e.input.charCodeAt(e.position + 1);
    if (le(r) || n && Ae(r)) return !1;
  }
  return !0;
}
function Em(e, t, i, n) {
  if (!Am(e, i)) return !1;
  const r = e.position;
  let o = e.position, s = e.input.charCodeAt(e.position);
  const l = i === He;
  let a = !1;
  for (; s !== 0 && !Xi(e); ) {
    if (s === 58) {
      const c = e.input.charCodeAt(e.position + 1);
      if (le(c) || l && Ae(c)) break;
    } else if (s === 35) {
      if (ie(e.input.charCodeAt(e.position - 1))) break;
    } else {
      if (l && Ae(s)) break;
      if (B(s)) {
        const c = e.position, h = e.line, d = e.lineStart, u = e.lineIndent;
        if (q(e, !1), e.lineIndent >= t) {
          a = !0, s = e.input.charCodeAt(e.position);
          continue;
        }
        e.position = c, e.line = h, e.lineStart = d, e.lineIndent = u;
        break;
      }
    }
    qe(s) || (o = e.position + 1), s = e.input.charCodeAt(++e.position);
  }
  return o === r ? !1 : (Fo(e, r, o), Ke(e, r, o, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, O.PLAIN, oe.CLIP, -1, !a), !0);
}
function Qe(e, t) {
  const i = e.line;
  q(e, !0), (e.line > i && e.lineIndent < t || e.firstTabInLine !== -1 && e.lineIndent < t) && w(e, "deficient indentation");
}
function Cm(e, t, i) {
  const n = e.input.charCodeAt(e.position), r = n === 123, o = e.position;
  let s = !0;
  if (n !== 91 && n !== 123) return !1;
  const l = r ? 125 : 93;
  for (r ? Lo(e, o, i.anchorStart, i.anchorEnd, i.tagStart, i.tagEnd, ze.FLOW) : Mo(e, o, i.anchorStart, i.anchorEnd, i.tagStart, i.tagEnd, ze.FLOW), e.position++; e.input.charCodeAt(e.position) !== 0; ) {
    Qe(e, t);
    let a = e.input.charCodeAt(e.position);
    if (a === l)
      return e.position++, Fe(e), !0;
    s ? a === 44 && w(e, "expected the node content, but found ','") : w(e, "missed comma between flow collection entries");
    let c = !1, h = !1;
    a === 63 && ie(e.input.charCodeAt(e.position + 1)) && (c = h = !0, e.position += 1, Qe(e, t));
    const d = e.line, u = Ne(e), f = Be(e, t, He, !1, !0);
    Qe(e, t), a = e.input.charCodeAt(e.position), (r || h || e.line === d) && a === 58 ? (c = !0, e.position++, Qe(e, t), r || pr(e, u), f || V(e), Be(e, t, He, !1, !0) || V(e), Qe(e, t), r || Fe(e)) : r && c ? (f || V(e), V(e)) : r ? V(e) : c && (pr(e, u), f || V(e), V(e), Fe(e)), a = e.input.charCodeAt(e.position), a === 44 ? (s = !0, e.position++) : s = !1;
  }
  w(e, "unexpected end of the stream within a flow collection");
}
function gr(e, t, i) {
  if (e.firstTabInLine !== -1 || e.input.charCodeAt(e.position) !== 45 || !le(e.input.charCodeAt(e.position + 1))) return !1;
  for (Mo(e, e.position, i.anchorStart, i.anchorEnd, i.tagStart, i.tagEnd, ze.BLOCK); e.input.charCodeAt(e.position) === 45 && le(e.input.charCodeAt(e.position + 1)); ) {
    e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, w(e, "tab characters must not be used in indentation"));
    const n = e.line;
    e.position++;
    const r = q(e, !0) > 0;
    if (e.firstTabInLine !== -1 && e.input.charCodeAt(e.position) === 45 && le(e.input.charCodeAt(e.position + 1)) && w(e, "bad indentation of a sequence entry"), r && e.lineIndent <= t ? V(e) : Be(e, t, To, !1, !0), q(e, !0), e.lineIndent < t || e.position >= e.length) break;
    e.lineIndent > t && w(e, "bad indentation of a sequence entry"), e.line === n && e.input.charCodeAt(e.position) === 45 && le(e.input.charCodeAt(e.position + 1)) && w(e, "bad indentation of a sequence entry");
  }
  return Fe(e), !0;
}
function ii(e, t, i, n) {
  let r = !1, o = !1, s = !1, l = !1;
  if (e.firstTabInLine !== -1) return !1;
  let a = e.input.charCodeAt(e.position);
  for (; a !== 0; ) {
    !r && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, w(e, "tab characters must not be used in indentation"));
    const c = e.input.charCodeAt(e.position + 1), h = e.line;
    if ((a === 63 || a === 58) && le(c))
      s || (Lo(e, e.position, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, ze.BLOCK), s = !0), a === 63 ? (r && V(e), o = !0, r = !0) : (r || (V(e), o = !0), r = !1), e.position += 1, l = !0;
    else {
      r && (V(e), r = !1);
      const d = Ne(e);
      if (!Be(e, i, Co, !1, !0)) break;
      if (e.line === h) {
        for (a = e.input.charCodeAt(e.position); qe(a); ) a = e.input.charCodeAt(++e.position);
        if (a === 58)
          a = e.input.charCodeAt(++e.position), le(a) || w(e, "a whitespace character is expected after the key-value separator within a block mapping"), s || (e.events.splice(d.eventsLength, 0, {
            type: U.MAPPING,
            start: d.position,
            anchorStart: n.anchorStart,
            anchorEnd: n.anchorEnd,
            tagStart: n.tagStart,
            tagEnd: n.tagEnd,
            style: ze.BLOCK
          }), s = !0), o = !0, r = !1, l = !1;
        else if (o) w(e, "expected ':' after a mapping key");
        else
          return n.anchorStart !== I || n.tagStart !== I ? (Re(e, d), !1) : !0;
      } else if (o) w(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
      else
        return n.anchorStart !== I || n.tagStart !== I ? (Re(e, d), !1) : !0;
    }
    if (Be(e, t, St, !0, l) && (l = !1), r || l && (V(e), l = !1), q(e, !0), a = e.input.charCodeAt(e.position), (e.line === h || e.lineIndent > t) && a !== 0) w(e, "bad indentation of a mapping entry");
    else if (e.lineIndent < t) break;
  }
  return o ? (r && V(e), s && Fe(e), !0) : !1;
}
function Be(e, t, i, n, r, o = !0) {
  e.depth >= e.maxDepth && w(e, `nesting exceeded maxDepth (${e.maxDepth})`), e.depth++;
  let s = 1, l = !1, a = !1, c = null;
  const h = fr();
  let d = i === St || i === To, u = d;
  const f = d;
  if (n && q(e, !0) && (l = !0, e.lineIndent > t ? s = 1 : e.lineIndent === t ? s = 0 : s = -1), s === 1) for (; ; ) {
    const g = e.input.charCodeAt(e.position), v = Ne(e);
    if (l && s !== 1 && (g === 33 || g === 38)) break;
    if (l && f && (h.tagStart !== I || h.anchorStart !== I) && (g === 33 || g === 38)) {
      const y = Ne(e), k = t + 1;
      if (ii(e, e.position - e.lineStart, k, h) && e.events[y.eventsLength]?.type === U.MAPPING)
        return e.depth--, !0;
      Re(e, y);
    }
    if (l && (g === 33 && h.tagStart !== I || g === 38 && h.anchorStart !== I) || !vm(e, h, i === He) && !xm(e, h)) break;
    c === null && (c = v), q(e, !0) ? (l = !0, u = f, e.lineIndent > t ? s = 1 : e.lineIndent === t ? s = 0 : s = -1) : u = !1;
  }
  if (u && (u = l || r), s === 1 || i === St) {
    const g = i === He || i === Co ? t : t + 1, v = e.position - e.lineStart;
    if (s === 1) if (u && (gr(e, v, h) || ii(e, v, g, h)) || Cm(e, g, h)) a = !0;
    else {
      const y = e.input.charCodeAt(e.position);
      if (c !== null && o && f && !u && y !== 124 && y !== 62) {
        const k = Ne(e), M = c.position - c.lineStart;
        Re(e, c), ii(e, M, g, fr()) && e.events[k.eventsLength]?.type === U.MAPPING ? a = !0 : Re(e, k);
      }
      !a && (d && Sm(e, g, h) || $m(e, g, h) || km(e, g, h) || wm(e, h) || Em(e, g, i, h)) && (a = !0);
    }
    else s === 0 && (a = u && gr(e, v, h));
  }
  return d = d && !a, !a && (h.anchorStart !== I || h.tagStart !== I || d) && (Ke(e, I, I, h.anchorStart, h.anchorEnd, h.tagStart, h.tagEnd, O.PLAIN), a = !0), e.depth--, a || h.anchorStart !== I || h.tagStart !== I;
}
function Tm(e) {
  if (e.lineIndent > 0 || e.input.charCodeAt(e.position) !== 37) return !1;
  e.position++;
  const t = e.position;
  for (; e.input.charCodeAt(e.position) !== 0 && !ie(e.input.charCodeAt(e.position)); ) e.position++;
  const i = e.input.slice(t, e.position), n = [];
  for (i.length === 0 && w(e, "directive name must not be less than one character in length"); e.input.charCodeAt(e.position) !== 0 && !B(e.input.charCodeAt(e.position)); ) {
    for (; qe(e.input.charCodeAt(e.position)); ) e.position++;
    if (e.input.charCodeAt(e.position) === 35 || B(e.input.charCodeAt(e.position)) || e.input.charCodeAt(e.position) === 0) break;
    const r = e.position;
    for (; e.input.charCodeAt(e.position) !== 0 && !ie(e.input.charCodeAt(e.position)); ) e.position++;
    n.push(e.input.slice(r, e.position));
  }
  if (B(e.input.charCodeAt(e.position)) && At(e), i === "YAML") {
    e.directives.some((o) => o.kind === "yaml") && w(e, "duplication of %YAML directive"), n.length !== 1 && w(e, "YAML directive accepts exactly one argument");
    const r = /^([0-9]+)\.([0-9]+)$/.exec(n[0]);
    r === null && w(e, "ill-formed argument of the YAML directive"), parseInt(r[1], 10) !== 1 && w(e, "unacceptable YAML version of the document"), e.directives.push({
      kind: "yaml",
      version: n[0]
    });
  } else if (i === "TAG") {
    n.length !== 2 && w(e, "TAG directive accepts exactly two arguments");
    const [r, o] = n;
    Io.test(r) || w(e, "ill-formed tag handle (first argument) of the TAG directive"), Eo.call(e.tagHandlers, r) && w(e, `there is a previously declared suffix for "${r}" tag handle`), pm.test(o) || w(e, "ill-formed tag prefix (second argument) of the TAG directive"), e.tagHandlers[r] = o, e.directives.push({
      kind: "tag",
      handle: r,
      prefix: o
    });
  }
  return !0;
}
function Im(e) {
  e.directives = [], e.tagHandlers = /* @__PURE__ */ Object.create(null);
  let t = !1;
  for (q(e, !0); Tm(e); )
    t = !0, q(e, !0);
  let i = !1, n = !1, r = !0;
  if (e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 && le(e.input.charCodeAt(e.position + 3))) {
    i = !0;
    const l = e.line;
    e.position += 3, q(e, !0), r = e.line > l;
  } else t && w(e, "directives end mark is expected");
  const o = e.events.length;
  if (!i && e.position === e.lineStart && e.input.charCodeAt(e.position) === 46 && je(e)) {
    e.position += 3, q(e, !0);
    return;
  }
  if (fm(e, i, !1), Be(e, e.lineIndent - 1, St, !1, r, r) || V(e), q(e, !0), e.position === e.lineStart && je(e) && (n = e.input.charCodeAt(e.position) === 46, n)) {
    const l = e.line;
    e.position += 3, q(e, !0), e.line === l && e.position < e.length && w(e, "end of the stream or a document separator is expected");
  }
  const s = e.events[o];
  s?.type === U.DOCUMENT && (s.explicitEnd = n), Fe(e), !n && e.position < e.length && !Xi(e) && w(e, "end of the stream or a document separator is expected");
}
function Om(e, t) {
  const i = e.length, n = {
    ...Zi,
    ...t,
    input: `${e}\0`,
    length: i,
    position: 0,
    line: 0,
    lineStart: 0,
    lineIndent: 0,
    firstTabInLine: -1,
    depth: 0,
    directives: [],
    tagHandlers: /* @__PURE__ */ Object.create(null),
    events: []
  }, r = e.indexOf("\0");
  for (r !== -1 && Se.throwAt(e, r, "null byte is not allowed in input", n.filename); n.position < n.length && (Po(n), q(n, !0), !(n.position >= n.length)); ) {
    const o = n.position;
    Im(n), n.position === o && w(n, "can not read a document");
  }
  return n.events;
}
var Mm = {
  ...Zi,
  ...Yi
};
function Lm(e, t = {}) {
  const i = {
    ...Mm,
    ...t
  }, n = String(e), r = Object.keys(Zi), o = Object.keys(Yi);
  return lm(Om(n, or(i, r)), {
    ...or(i, o),
    source: n
  });
}
function Pm(e, t) {
  const i = Lm(e, t);
  if (i.length === 0) throw new Se("expected a document, but the input is empty");
  if (i.length === 1) return i[0];
  throw new Se("expected a single document in the stream, but found more");
}
function Ht(e, t) {
  return (e & 1 << t) !== 0;
}
var yr = {
  applyQuoteFlowKeysOption: Fm,
  doubleQuoteForInvisibles: Nm,
  doubleQuoteWhitespaceOnly: Rm,
  applyForceQuotesOption: Dm,
  tryLongOrMultilineAsBlock: zm,
  quoteInvalidPlain: Hm,
  fallbackToDoubleQuoted: jm
};
function No(e) {
  return e.presenterOptions.quoteStyle === "single" && Ht(e.allowedStylesMask, O.SINGLE_QUOTED) ? O.SINGLE_QUOTED : O.DOUBLE_QUOTED;
}
function Fm(e) {
  e.presenterOptions.quoteFlowKeys && (!e.isKey || !e.flowOnly || e.style !== O.PLAIN || (e.style = O.DOUBLE_QUOTED));
}
function Nm(e) {
  e.style === O.PLAIN && /[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value) && (e.style = O.DOUBLE_QUOTED);
}
function Rm(e) {
  e.style === O.PLAIN && /^\s+$/.test(e.node.value) && (e.style = O.DOUBLE_QUOTED);
}
function Dm(e) {
  e.presenterOptions.forceQuotes && (e.isKey || e.style !== O.PLAIN || e.node.tag === e.presenterOptions.schema.defaultScalarTag.tagName && (e.style = e.node.value.includes(`
`) ? O.DOUBLE_QUOTED : No(e)));
}
function zm(e) {
  if (e.style !== O.PLAIN || e.isKey) return;
  const t = e.node.value, i = t.indexOf(`
`) !== -1;
  if (!Ht(e.allowedStylesMask, O.LITERAL_BLOCK)) {
    i && (e.style = O.DOUBLE_QUOTED);
    return;
  }
  const n = e.presenterOptions.lineWidth;
  if (n === -1) {
    i && (e.style = O.LITERAL_BLOCK);
    return;
  }
  const r = Math.max(Math.min(n, 40), n - e.shiftOfContent);
  let o = 0, s = !1;
  for (; o <= t.length; ) {
    let l = t.length;
    const a = t.indexOf(`
`, o);
    a !== -1 && (l = a);
    const c = t.slice(o, l);
    if (c.length > r && c[0] !== " " && / [^ \t]/.test(c) && (s = !0), a === -1) break;
    o = a + 1;
  }
  s ? e.style = O.FOLDED_BLOCK : i && (e.style = O.LITERAL_BLOCK);
}
function Hm(e) {
  e.style === O.PLAIN && !Ht(e.allowedStylesMask, O.PLAIN) && (e.style = No(e));
}
function jm(e) {
  Ht(e.allowedStylesMask, e.style) || (e.style = O.DOUBLE_QUOTED);
}
Object.keys(yr).map((e) => Reflect.get(yr, e));
const Bm = "custom:fp-ef-card", _i = (e) => !!e && typeof e == "object" && !Array.isArray(e), Ro = (e) => Array.isArray(e.floors) || ["walls", "openings", "items", "texts"].some((t) => Array.isArray(e[t]));
function vi(e, t = 0) {
  if (!(t > 6)) {
    if (_i(e)) {
      if (typeof e.type == "string" && /easy-floorplan/.test(e.type) && Ro(e)) return e;
      for (const i of Object.values(e)) {
        const n = vi(i, t + 1);
        if (n) return n;
      }
    } else if (Array.isArray(e))
      for (const i of e) {
        const n = vi(i, t + 1);
        if (n) return n;
      }
  }
}
const br = (e) => Array.isArray(e) ? e.length : 0;
function Um(e) {
  let t;
  try {
    t = Pm(e);
  } catch (s) {
    throw new Error(`Kein gültiges YAML/JSON: ${s.message.split(`
`)[0]}`);
  }
  const i = _i(t) && Ro(t) ? t : vi(t);
  if (!i) throw new Error("Keine easy-floorplan-Konfiguration gefunden (erwartet: floors, walls, openings …).");
  const n = structuredClone({ ...i, type: Bm }), r = Array.isArray(n.floors) ? n.floors : [], o = (s) => br(n[s]) + r.reduce((l, a) => l + br(_i(a) ? a[s] : 0), 0);
  return {
    config: n,
    summary: {
      floors: r.length || 1,
      walls: o("walls"),
      openings: o("openings"),
      items: o("items"),
      texts: o("texts")
    }
  };
}
const Wm = /^[a-z_]+\.[a-z0-9_]+$/, _r = /^mdi:[a-z0-9-]+$/, Km = /entit(y|ies|y_id)$/i, qm = [
  "mdi:door-open",
  "mdi:door-closed",
  "mdi:window-open",
  "mdi:window-closed",
  "mdi:window-shutter",
  "mdi:window-shutter-open",
  "mdi:lock",
  "mdi:lock-open"
];
function Et(e, t, i = 0) {
  if (!(i > 24 || !e || typeof e != "object")) {
    if (Array.isArray(e)) return e.forEach((n) => Et(n, t, i + 1));
    for (const [n, r] of Object.entries(e))
      t(n, r), Et(r, t, i + 1);
  }
}
function Gm(e) {
  const t = new Set(Je(e));
  return Et(e, (i, n) => {
    if (Km.test(i))
      for (const r of [].concat(n)) typeof r == "string" && Wm.test(r) && t.add(r);
  }), [...t].sort();
}
function Vm(e) {
  const t = /* @__PURE__ */ new Set();
  Et(e, (n, r) => {
    typeof r == "string" && _r.test(r) && t.add(r);
  });
  const i = Array.isArray(e.floors) ? e.floors : [e];
  for (const n of i) {
    for (const r of Array.isArray(n.items) ? n.items : [])
      for (const o of [void 0, { state: "on", attributes: {} }, { state: "off", attributes: {} }])
        t.add(ci(r, o));
    Array.isArray(n.openings) && n.openings.length && qm.forEach((r) => t.add(r));
  }
  return [...t].filter((n) => _r.test(n)).sort();
}
const Do = "fp-export", Ym = 2 * 1024 * 1024, Zm = async (e) => {
  const t = document.createElement("ha-icon");
  t.style.cssText = "position:fixed;left:-9999px;width:24px;height:24px;visibility:hidden", t.icon = e, document.body.append(t);
  try {
    for (let i = 0; i < 20; i++) {
      const n = zo(t);
      if (n) return n;
      await new Promise((r) => setTimeout(r, 100));
    }
    return;
  } finally {
    t.remove();
  }
};
function zo(e) {
  const t = e.shadowRoot?.querySelector("path[d]") ?? e.querySelector("path[d]");
  if (t) return t.getAttribute("d") ?? void 0;
  for (const i of [...e.shadowRoot?.children ?? [], ...e.children]) {
    const n = zo(i);
    if (n) return n;
  }
}
async function Xm(e, t = Zm, i = /* @__PURE__ */ new Date()) {
  const n = e.ef ?? {}, r = {};
  for (const o of Vm(n)) {
    const s = await t(o);
    s && (r[o] = s);
  }
  return {
    format: Do,
    version: 1,
    erstellt: i.toISOString(),
    plan: { version: typeof e.version == "number" ? e.version : 1, ef: n, settings: e.settings ?? {} },
    icons: r,
    entities: Gm(n)
  };
}
function Qm(e, t = new TextEncoder().encode(e).length) {
  if (t > Ym) throw new Error(`Die Datei ist zu groß (${(t / 1048576).toFixed(1)} MB, erlaubt sind 2 MB).`);
  let i;
  try {
    i = JSON.parse(e);
  } catch {
    throw new Error("Keine gültige JSON-Datei.");
  }
  const n = i;
  if (!n || n.format !== Do) throw new Error("Das ist keine Plan-Exportdatei (format „fp-export“ erwartet).");
  if (n.version !== 1) throw new Error(`Exportversion ${String(n.version)} wird nicht unterstützt.`);
  if (!n.plan || typeof n.plan != "object" || !n.plan.ef || typeof n.plan.ef != "object") throw new Error("Die Exportdatei enthält keinen Plan.");
  return n;
}
var Jm = Object.defineProperty, eg = Object.getOwnPropertyDescriptor, ue = (e, t, i, n) => {
  for (var r = n > 1 ? void 0 : n ? eg(t, i) : t, o = e.length - 1, s; o >= 0; o--)
    (s = e[o]) && (r = (n ? s(t, i, r) : s(r)) || r);
  return n && r && Jm(t, i, r), r;
};
const ni = "floorplan_panel", vr = 800, tg = "custom:fp-ef-card";
function xr(e) {
  return e?.ef ? structuredClone(e.ef) : { type: tg };
}
let ne = class extends ge {
  constructor() {
    super(...arguments), this.revision = 0, this._status = "", this._error = "", this._started = !1, this._importText = "", this._importError = "", this._saving = !1, this._rev = 0, this._onConfigChanged = (e) => {
      const t = e.detail?.config;
      t && (e.stopPropagation(), this._pending = t, clearTimeout(this._timer), this._timer = setTimeout(() => void this._flush(), vr));
    }, this._openImport = () => {
      this._importText = "", this._importError = "", this._dialog()?.showModal();
    }, this._exportPlan = async () => {
      try {
        this._pending && await this._flush();
        const e = await Xm(this._plan ?? this.plan ?? {}), t = URL.createObjectURL(new Blob([JSON.stringify(e, null, 2)], { type: "application/json" })), i = document.createElement("a");
        i.href = t, i.download = `grundriss-export-${e.erstellt.slice(0, 10)}.json`, i.click(), setTimeout(() => URL.revokeObjectURL(t), 1e4);
      } catch (e) {
        this._status = "error", this._error = e?.message ?? String(e);
      }
    }, this._importPlanFile = async (e) => {
      const t = e.target, i = t.files?.[0];
      if (t.value = "", !!i)
        try {
          const n = Qm(await i.text(), i.size);
          if (!confirm("Den aktuellen Grundriss durch den Inhalt der Datei ersetzen?")) return;
          clearTimeout(this._timer), this._pending = void 0;
          const r = await this.hass.callWS({
            type: `${ni}/plan/save`,
            plan: n.plan,
            revision: this._rev
          });
          this._status = "saved", this._announce(r), this.renderRoot.querySelector("fp-ef-editor")?.setConfig(xr(r.plan)), this._started = !0;
        } catch (n) {
          this._status = "error", this._error = n?.message ?? String(n);
        }
    };
  }
  // Aussehen eines hui-dialog-edit-card für editor-save.ts
  get _params() {
    return { saveCardConfig: (e) => this._saveNow(e), isNew: !1 };
  }
  get _cardConfig() {
    return this._pending ?? this._plan?.ef;
  }
  willUpdate(e) {
    (e.has("plan") || e.has("revision")) && (this._plan = this.plan, this._rev = this.revision);
  }
  updated() {
    const e = this.renderRoot.querySelector("fp-ef-editor");
    e && (e.hass = this.hass, this._loadedEl !== e && (this._loadedEl = e, e.setConfig(xr(this.plan))));
  }
  connectedCallback() {
    super.connectedCallback(), window.loadCardHelpers?.();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._pending && this._flush();
  }
  async _flush() {
    if (clearTimeout(this._timer), !this._pending || this._saving) {
      this._pending && (this._timer = setTimeout(() => void this._flush(), vr));
      return;
    }
    const e = this._pending;
    this._pending = void 0, await this._saveNow(e);
  }
  _announce(e) {
    this._plan = e.plan, this._rev = e.revision, this.dispatchEvent(
      new CustomEvent("ef-saved", { detail: { plan: e.plan, revision: e.revision }, bubbles: !0, composed: !0 })
    );
  }
  async _saveNow(e) {
    this._saving = !0, this._status = "saving", this._error = "";
    try {
      const t = await this.hass.callWS({
        type: `${ni}/plan/save`,
        // Alles außer `ef` (z. B. settings.sidebarCards) bleibt, wie es ist
        plan: { ...this._plan ?? {}, ef: e },
        revision: this._rev
      });
      this._status = "saved", this._announce(t);
    } catch (t) {
      throw this._status = "error", this._error = t?.code === "conflict" ? "Der Grundriss wurde inzwischen woanders geändert – bitte neu laden." : t?.message ?? String(t), t;
    } finally {
      this._saving = !1;
    }
  }
  async _loadSample() {
    try {
      const e = await this.hass.callWS({ type: `${ni}/plan/load_sample` });
      this._announce(e), this._started = !0;
    } catch (e) {
      this._status = "error", this._error = e?.message ?? String(e);
    }
  }
  _dialog() {
    return this.renderRoot.querySelector("dialog.import");
  }
  async _onImportFile(e) {
    const t = e.target.files?.[0];
    t && (this._importText = await t.text());
  }
  _applyImport() {
    let e;
    try {
      e = Um(this._importText);
    } catch (i) {
      this._importError = i.message;
      return;
    }
    this.renderRoot.querySelector("fp-ef-editor")?.setConfig(e.config), this._pending = e.config, this._dialog()?.close();
  }
  async _done() {
    if (this._pending)
      try {
        await this._flush();
      } catch {
      }
  }
  _renderTools() {
    return p`<div class="tools">
      <button title="Plan als JSON-Datei exportieren" @click=${this._exportPlan}>
        <ha-icon icon="mdi:export"></ha-icon>Plan exportieren
      </button>
      <label class="btn" title="Plan aus einer Exportdatei importieren">
        <ha-icon icon="mdi:import"></ha-icon>Plan importieren
        <input type="file" accept="application/json,.json" hidden @change=${this._importPlanFile} />
      </label>
    </div>`;
  }
  render() {
    return !this._started && !this.plan?.ef ? p`${this._renderTools()}<div class="empty">
        <ha-icon icon="mdi:floor-plan"></ha-icon>
        <p>Noch kein Grundriss gezeichnet.</p>
        ${this._status === "error" ? p`<p class="err">${this._error}</p>` : m}
        <div class="row">
          <button class="primary" @click=${() => this._started = !0}>Editor öffnen</button>
          <button @click=${this._loadSample}>Beispiel-Grundriss laden</button>
        </div>
      </div>` : p`
      ${this._renderTools()}
      <fp-ef-editor
        .panelMode=${!0}
        .panelError=${this._status === "error" ? this._error : ""}
        @config-changed=${this._onConfigChanged}
        @ef-done=${this._done}
        @ef-import-request=${this._openImport}
      ></fp-ef-editor>
      <dialog class="import">
        <h3>easy-floorplan-Konfiguration importieren</h3>
        <p>
          YAML oder JSON einer bestehenden <code>custom:easy-floorplan-card</code> einfügen oder als Datei wählen.
          Das Ergebnis ersetzt den aktuellen Entwurf im Editor und wird erst mit „Apply“ oder „Fertig“ gespeichert.
          Die alte Karte wird nicht verändert.
        </p>
        <input type="file" accept=".yaml,.yml,.json,.txt" @change=${this._onImportFile} />
        <textarea
          rows="12"
          placeholder="type: custom:easy-floorplan-card …"
          .value=${this._importText}
          @input=${(e) => this._importText = e.target.value}
        ></textarea>
        ${this._importError ? p`<div class="err">${this._importError}</div>` : m}
        <div class="row">
          <button @click=${() => this._dialog()?.close()}>Abbrechen</button>
          <button class="primary" ?disabled=${!this._importText.trim()} @click=${this._applyImport}>Als Entwurf laden</button>
        </div>
      </dialog>
    `;
  }
};
ne.styles = ct`
    :host {
      position: relative;
      display: flex;
      flex-direction: column;
      min-height: 0;
    }
    .tools {
      flex: none;
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding: 8px 12px;
      border-bottom: 1px solid var(--divider-color);
    }
    .tools button,
    .tools .btn {
      display: flex;
      align-items: center;
      gap: 8px;
      font: inherit;
      font-size: 12px;
      padding: 4px 10px;
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      background: none;
      color: var(--secondary-text-color);
      cursor: pointer;
    }
    fp-ef-editor {
      flex: 1;
      display: block;
      min-height: 0;
      overflow: hidden;
    }
    dialog.import {
      width: min(640px, 92vw);
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
    }
    dialog.import textarea {
      width: 100%;
      box-sizing: border-box;
      font: 12px monospace;
      margin-top: 8px;
    }
    dialog.import .row {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      margin-top: 8px;
    }
    dialog.import button {
      font: inherit;
      border: 1px solid var(--primary-color);
      background: transparent;
      color: var(--primary-color);
      border-radius: 16px;
      padding: 4px 16px;
      cursor: pointer;
    }
    dialog.import button.primary {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    dialog.import button:disabled {
      opacity: 0.5;
    }
    dialog.import .err {
      color: var(--error-color, #db4437);
      margin-top: 8px;
    }
    .empty {
      margin: auto;
      text-align: center;
      color: var(--secondary-text-color);
      padding: 24px;
    }
    .empty ha-icon {
      --mdc-icon-size: 64px;
      opacity: 0.5;
    }
    .empty .err {
      color: var(--error-color, #db4437);
    }
    .empty .row {
      display: flex;
      gap: 8px;
      justify-content: center;
      flex-wrap: wrap;
    }
    .empty button {
      font: inherit;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color);
      color: var(--primary-text-color);
      border-radius: 18px;
      padding: 8px 16px;
      cursor: pointer;
    }
    .empty button.primary {
      background: var(--primary-color);
      border-color: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
  `;
ue([
  J({ attribute: !1 })
], ne.prototype, "hass", 2);
ue([
  J({ attribute: !1 })
], ne.prototype, "plan", 2);
ue([
  J({ type: Number })
], ne.prototype, "revision", 2);
ue([
  A()
], ne.prototype, "_status", 2);
ue([
  A()
], ne.prototype, "_error", 2);
ue([
  A()
], ne.prototype, "_started", 2);
ue([
  A()
], ne.prototype, "_importText", 2);
ue([
  A()
], ne.prototype, "_importError", 2);
ne = ue([
  Ct("fp-ef-host")
], ne);
var ig = Object.defineProperty, ng = Object.getOwnPropertyDescriptor, Ce = (e, t, i, n) => {
  for (var r = n > 1 ? void 0 : n ? ng(t, i) : t, o = e.length - 1, s; o >= 0; o--)
    (s = e[o]) && (r = (n ? s(t, i, r) : s(r)) || r);
  return n && r && ig(t, i, r), r;
};
const rg = "floorplan_panel";
let he = class extends ge {
  constructor() {
    super(...arguments), this.narrow = !1, this._revision = 0, this._loading = !1;
  }
  willUpdate() {
    this.hass && !this._plan && !this._loading && !this._error && this._load();
  }
  async _load() {
    this._loading = !0;
    try {
      const e = await this.hass.callWS({ type: `${rg}/plan/get` });
      this._plan = e.plan, this._revision = e.revision;
    } catch (e) {
      this._error = e?.message ?? String(e);
    } finally {
      this._loading = !1;
    }
  }
  /** Öffnet/schließt die HA-Seitenleiste (auf schmalen Bildschirmen). */
  _toggleMenu() {
    this.dispatchEvent(new Event("hass-toggle-menu", { bubbles: !0, composed: !0 }));
  }
  _onEfSaved(e) {
    this._plan = e.detail.plan, this._revision = e.detail.revision;
  }
  render() {
    return p`
      <div class="toolbar">
        ${this.narrow ? p`<button class="icon-btn" title="Menü" @click=${this._toggleMenu}><ha-icon icon="mdi:menu"></ha-icon></button>` : p`<span class="spacer"></span>`}
        <div class="main-title">Grundriss bearbeiten</div>
      </div>
      ${this.hass?.user?.is_admin ? this._error ? p`<div class="message error">Grundriss konnte nicht geladen werden: ${this._error}</div>` : this._plan ? p`<fp-ef-host
            .hass=${this.hass}
            .plan=${this._plan}
            .revision=${this._revision}
            @ef-saved=${this._onEfSaved}
          ></fp-ef-host>` : p`<div class="message">Lade …</div>` : p`<div class="message">Der Grundriss-Editor ist nur für Administratoren.</div>`}
    `;
  }
};
he.styles = ct`
    :host {
      display: flex;
      flex-direction: column;
      /* HA gibt dem Panel-Container keine Höhe vor: volle Fensterhöhe (dvh: mobile Adressleiste) */
      height: 100vh;
      height: 100dvh;
      background: var(--primary-background-color);
      color: var(--primary-text-color);
      font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
    }
    .toolbar {
      display: flex;
      align-items: center;
      gap: 8px;
      height: var(--header-height, 56px);
      padding: 0 12px 0 4px;
      box-sizing: border-box;
      background: var(--app-header-background-color, var(--primary-color));
      color: var(--app-header-text-color, #fff);
      border-bottom: var(--app-header-border-bottom, none);
      flex: none;
    }
    .spacer {
      width: 8px;
    }
    fp-ef-host {
      flex: 1;
      min-height: 0;
    }
    .main-title {
      flex: 1;
      font-size: 20px;
      margin-left: 8px;
    }
    button {
      font: inherit;
    }
    .icon-btn {
      border: none;
      background: none;
      color: inherit;
      cursor: pointer;
      padding: 8px;
      border-radius: 50%;
      line-height: 0;
    }
    .icon-btn:hover {
      background: rgba(255, 255, 255, 0.15);
    }
    .message {
      margin: auto;
      text-align: center;
      color: var(--secondary-text-color);
      padding: 24px;
    }
    .message.error {
      color: var(--error-color, #db4437);
    }
  `;
Ce([
  J({ attribute: !1 })
], he.prototype, "hass", 2);
Ce([
  J({ type: Boolean, reflect: !0 })
], he.prototype, "narrow", 2);
Ce([
  J({ attribute: !1 })
], he.prototype, "panel", 2);
Ce([
  A()
], he.prototype, "_plan", 2);
Ce([
  A()
], he.prototype, "_revision", 2);
Ce([
  A()
], he.prototype, "_error", 2);
he = Ce([
  Ct("floorplan-panel")
], he);
