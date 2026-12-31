/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var U=globalThis,R=U.ShadowRoot&&(U.ShadyCSS===void 0||U.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,H=Symbol(),X=new WeakMap,A=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==H)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(R&&t===void 0){let i=e!==void 0&&e.length===1;i&&(t=X.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&X.set(e,t))}return t}toString(){return this.cssText}},tt=o=>new A(typeof o=="string"?o:o+"",void 0,H),M=(o,...t)=>{let e=o.length===1?o[0]:t.reduce((i,s,r)=>i+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+o[r+1],o[0]);return new A(e,o,H)},et=(o,t)=>{if(R)o.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let i=document.createElement("style"),s=U.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=e.cssText,o.appendChild(i)}},D=R?o=>o:o=>o instanceof CSSStyleSheet?(t=>{let e="";for(let i of t.cssRules)e+=i.cssText;return tt(e)})(o):o;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var{is:yt,defineProperty:bt,getOwnPropertyDescriptor:ft,getOwnPropertyNames:vt,getOwnPropertySymbols:$t,getPrototypeOf:xt}=Object,L=globalThis,it=L.trustedTypes,wt=it?it.emptyScript:"",kt=L.reactiveElementPolyfillSupport,S=(o,t)=>o,j={toAttribute(o,t){switch(t){case Boolean:o=o?wt:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,t){let e=o;switch(t){case Boolean:e=o!==null;break;case Number:e=o===null?null:Number(o);break;case Object:case Array:try{e=JSON.parse(o)}catch{e=null}}return e}},ot=(o,t)=>!yt(o,t),st={attribute:!0,type:String,converter:j,reflect:!1,useDefault:!1,hasChanged:ot};Symbol.metadata??=Symbol("metadata"),L.litPropertyMetadata??=new WeakMap;var m=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=st){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let i=Symbol(),s=this.getPropertyDescriptor(t,i,e);s!==void 0&&bt(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){let{get:s,set:r}=ft(this.prototype,t)??{get(){return this[e]},set(n){this[e]=n}};return{get:s,set(n){let l=s?.call(this);r?.call(this,n),this.requestUpdate(t,l,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??st}static _$Ei(){if(this.hasOwnProperty(S("elementProperties")))return;let t=xt(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(S("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(S("properties"))){let e=this.properties,i=[...vt(e),...$t(e)];for(let s of i)this.createProperty(s,e[s])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[i,s]of e)this.elementProperties.set(i,s)}this._$Eh=new Map;for(let[e,i]of this.elementProperties){let s=this._$Eu(e,i);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let i=new Set(t.flat(1/0).reverse());for(let s of i)e.unshift(D(s))}else t!==void 0&&e.push(D(t));return e}static _$Eu(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return et(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){let i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(s!==void 0&&i.reflect===!0){let r=(i.converter?.toAttribute!==void 0?i.converter:j).toAttribute(e,i.type);this._$Em=t,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,e){let i=this.constructor,s=i._$Eh.get(t);if(s!==void 0&&this._$Em!==s){let r=i.getPropertyOptions(s),n=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:j;this._$Em=s;let l=n.fromAttribute(e,r.type);this[s]=l??this._$Ej?.get(s)??l,this._$Em=null}}requestUpdate(t,e,i,s=!1,r){if(t!==void 0){let n=this.constructor;if(s===!1&&(r=this[t]),i??=n.getPropertyOptions(t),!((i.hasChanged??ot)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:r},n){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),r!==!0||n!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),s===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[s,r]of i){let{wrapped:n}=r,l=this[s];n!==!0||this._$AL.has(s)||l===void 0||this.C(s,void 0,r,l)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};m.elementStyles=[],m.shadowRootOptions={mode:"open"},m[S("elementProperties")]=new Map,m[S("finalized")]=new Map,kt?.({ReactiveElement:m}),(L.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var G=globalThis,rt=o=>o,N=G.trustedTypes,nt=N?N.createPolicy("lit-html",{createHTML:o=>o}):void 0,_t="$lit$",b=`lit$${Math.random().toFixed(9).slice(2)}$`,ht="?"+b,At=`<${ht}>`,$=document,C=()=>$.createComment(""),P=o=>o===null||typeof o!="object"&&typeof o!="function",K=Array.isArray,St=o=>K(o)||typeof o?.[Symbol.iterator]=="function",B=`[ 	
\f\r]`,E=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,at=/-->/g,lt=/>/g,f=RegExp(`>|${B}(?:([^\\s"'>=/]+)(${B}*=${B}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ct=/'/g,dt=/"/g,ut=/^(?:script|style|textarea|title)$/i,Y=o=>(t,...e)=>({_$litType$:o,strings:t,values:e}),c=Y(1),Rt=Y(2),Mt=Y(3),x=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),pt=new WeakMap,v=$.createTreeWalker($,129);function mt(o,t){if(!K(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return nt!==void 0?nt.createHTML(t):t}var Et=(o,t)=>{let e=o.length-1,i=[],s,r=t===2?"<svg>":t===3?"<math>":"",n=E;for(let l=0;l<e;l++){let a=o[l],p,_,d=-1,u=0;for(;u<a.length&&(n.lastIndex=u,_=n.exec(a),_!==null);)u=n.lastIndex,n===E?_[1]==="!--"?n=at:_[1]!==void 0?n=lt:_[2]!==void 0?(ut.test(_[2])&&(s=RegExp("</"+_[2],"g")),n=f):_[3]!==void 0&&(n=f):n===f?_[0]===">"?(n=s??E,d=-1):_[1]===void 0?d=-2:(d=n.lastIndex-_[2].length,p=_[1],n=_[3]===void 0?f:_[3]==='"'?dt:ct):n===dt||n===ct?n=f:n===at||n===lt?n=E:(n=f,s=void 0);let y=n===f&&o[l+1].startsWith("/>")?" ":"";r+=n===E?a+At:d>=0?(i.push(p),a.slice(0,d)+_t+a.slice(d)+b+y):a+b+(d===-2?l:y)}return[mt(o,r+(o[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},T=class o{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let r=0,n=0,l=t.length-1,a=this.parts,[p,_]=Et(t,e);if(this.el=o.createElement(p,i),v.currentNode=this.el.content,e===2||e===3){let d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(s=v.nextNode())!==null&&a.length<l;){if(s.nodeType===1){if(s.hasAttributes())for(let d of s.getAttributeNames())if(d.endsWith(_t)){let u=_[n++],y=s.getAttribute(d).split(b),z=/([.?@])?(.*)/.exec(u);a.push({type:1,index:r,name:z[2],strings:y,ctor:z[1]==="."?F:z[1]==="?"?V:z[1]==="@"?W:k}),s.removeAttribute(d)}else d.startsWith(b)&&(a.push({type:6,index:r}),s.removeAttribute(d));if(ut.test(s.tagName)){let d=s.textContent.split(b),u=d.length-1;if(u>0){s.textContent=N?N.emptyScript:"";for(let y=0;y<u;y++)s.append(d[y],C()),v.nextNode(),a.push({type:2,index:++r});s.append(d[u],C())}}}else if(s.nodeType===8)if(s.data===ht)a.push({type:2,index:r});else{let d=-1;for(;(d=s.data.indexOf(b,d+1))!==-1;)a.push({type:7,index:r}),d+=b.length-1}r++}}static createElement(t,e){let i=$.createElement("template");return i.innerHTML=t,i}};function w(o,t,e=o,i){if(t===x)return t;let s=i!==void 0?e._$Co?.[i]:e._$Cl,r=P(t)?void 0:t._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(o),s._$AT(o,e,i)),i!==void 0?(e._$Co??=[])[i]=s:e._$Cl=s),s!==void 0&&(t=w(o,s._$AS(o,t.values),s,i)),t}var I=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??$).importNode(e,!0);v.currentNode=s;let r=v.nextNode(),n=0,l=0,a=i[0];for(;a!==void 0;){if(n===a.index){let p;a.type===2?p=new O(r,r.nextSibling,this,t):a.type===1?p=new a.ctor(r,a.name,a.strings,this,t):a.type===6&&(p=new q(r,this,t)),this._$AV.push(p),a=i[++l]}n!==a?.index&&(r=v.nextNode(),n++)}return v.currentNode=$,s}p(t){let e=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},O=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=w(this,t,e),P(t)?t===h||t==null||t===""?(this._$AH!==h&&this._$AR(),this._$AH=h):t!==this._$AH&&t!==x&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):St(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==h&&P(this._$AH)?this._$AA.nextSibling.data=t:this.T($.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:i}=t,s=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=T.createElement(mt(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{let r=new I(s,this),n=r.u(this.options);r.p(e),this.T(n),this._$AH=r}}_$AC(t){let e=pt.get(t.strings);return e===void 0&&pt.set(t.strings,e=new T(t)),e}k(t){K(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,i,s=0;for(let r of t)s===e.length?e.push(i=new o(this.O(C()),this.O(C()),this,this.options)):i=e[s],i._$AI(r),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let i=rt(t).nextSibling;rt(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},k=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,r){this.type=1,this._$AH=h,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=h}_$AI(t,e=this,i,s){let r=this.strings,n=!1;if(r===void 0)t=w(this,t,e,0),n=!P(t)||t!==this._$AH&&t!==x,n&&(this._$AH=t);else{let l=t,a,p;for(t=r[0],a=0;a<r.length-1;a++)p=w(this,l[i+a],e,a),p===x&&(p=this._$AH[a]),n||=!P(p)||p!==this._$AH[a],p===h?t=h:t!==h&&(t+=(p??"")+r[a+1]),this._$AH[a]=p}n&&!s&&this.j(t)}j(t){t===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},F=class extends k{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===h?void 0:t}},V=class extends k{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==h)}},W=class extends k{constructor(t,e,i,s,r){super(t,e,i,s,r),this.type=5}_$AI(t,e=this){if((t=w(this,t,e,0)??h)===x)return;let i=this._$AH,s=t===h&&i!==h||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==h&&(i===h||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},q=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){w(this,t)}};var Ct=G.litHtmlPolyfillSupport;Ct?.(T,O),(G.litHtmlVersions??=[]).push("3.3.3");var gt=(o,t,e)=>{let i=e?.renderBefore??t,s=i._$litPart$;if(s===void 0){let r=e?.renderBefore??null;i._$litPart$=s=new O(t.insertBefore(C(),r),r,void 0,e??{})}return s._$AI(o),s};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var J=globalThis,g=class extends m{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=gt(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return x}};g._$litElement$=!0,g.finalized=!0,J.litElementHydrateSupport?.({LitElement:g});var Pt=J.litElementPolyfillSupport;Pt?.({LitElement:g});(J.litElementVersions??=[]).push("4.2.2");/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Z=class extends g{static properties={config:{state:!0},_hass:{state:!0},_menuOpen:{state:!0},_cameraLive:{state:!0},_openSetting:{state:!0}};static styles=M`
    :host {
      --o_sitter-border-radius: 12px;
      --o_sitter-spacing-xs: 4px;
      --o_sitter-spacing-sm: 8px;
      --o_sitter-spacing-md: 12px;
      --o_sitter-spacing-lg: 16px;
      --o_sitter-spacing-xl: 20px;
    }

    .o_sitter-wrap {
      padding: var(--o_sitter-spacing-lg) var(--o_sitter-spacing-lg) var(--o_sitter-spacing-lg);
    }

    /* ===== CAMERA ===== */
    .o_sitter-camera {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      border-radius: var(--o_sitter-border-radius);
      overflow: hidden;
      margin-bottom: var(--o_sitter-spacing-lg);
      background: var(--secondary-background-color, #222);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .o_sitter-camera img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .o_sitter-camera-placeholder {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--o_sitter-spacing-md);
      color: var(--secondary-text-color);
    }

    .o_sitter-camera-placeholder ha-icon {
      --mdc-icon-size: 48px;
      opacity: 0.5;
    }

    .o_sitter-camera-btn {
      position: absolute;
      bottom: var(--o_sitter-spacing-md);
      right: var(--o_sitter-spacing-md);
      padding: 8px 16px;
      border: none;
      border-radius: 6px;
      background: var(--primary-color);
      color: white;
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
      transition: all 0.2s ease;
    }

    .o_sitter-camera-btn:hover {
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
      transform: translateY(-1px);
    }

    /* ===== STATUS ROW ===== */
    .o_sitter-status-row {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 12px;
      color: var(--secondary-text-color);
      --mdc-icon-size: 20px;
    }

    .o_sitter-status-row h2 {
      margin: 0 auto 0 0;
      font-size: 1.2rem;
      font-weight: 500;
      color: var(--primary-text-color);
      overflow-wrap: anywhere;
    }

    .o_sitter-status-row .ok { color: var(--success-color, #389761); }
    .o_sitter-status-row .warning { color: var(--warning-color, #e69500); }
    .o_sitter-status-row .error { color: var(--error-color, #db4437); }
    .o_sitter-buttons.o_sitter-feed { grid-template-columns: repeat(3, 1fr); }

    /* ===== HEADER ===== */
    /* The card is one page. The status row sits in a header with the menu button, which opens
       the settings list in place of the page. Colours are theme variables only. */
    .o_sitter-header {
      display: flex;
      align-items: center;
      gap: var(--o_sitter-spacing-sm);
      margin-bottom: var(--o_sitter-spacing-lg);
    }

    .o_sitter-header .o_sitter-status-row {
      flex: 1;
      margin: 0;
    }

    .o_sitter-menu-button {
      appearance: none;
      background: none;
      border: none;
      border-radius: 50%;
      padding: var(--o_sitter-spacing-sm);
      color: var(--primary-text-color);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .o_sitter-menu-button:hover {
      background: var(--secondary-background-color);
    }

    .o_sitter-menu-button ha-icon {
      --mdc-icon-size: 24px;
    }

    /* ===== MENU ===== */
    /* The Settings tab lists its groups; opening one shows its entities in place. */
    .o_sitter-menu-item {
      display: flex;
      align-items: center;
      gap: var(--o_sitter-spacing-md);
      width: 100%;
      padding: var(--o_sitter-spacing-md);
      background: none;
      border: none;
      border-bottom: 1px solid var(--divider-color);
      font-family: inherit;
      font-size: 15px;
      color: var(--primary-text-color);
      text-align: left;
      cursor: pointer;
    }

    .o_sitter-menu-item:hover {
      background: var(--secondary-background-color);
    }

    .o_sitter-menu-item ha-icon:first-child {
      color: var(--state-icon-color, var(--primary-text-color));
    }

    .o_sitter-menu-item .o_sitter-menu-chevron {
      margin-left: auto;
      color: var(--secondary-text-color);
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    /* ===== JOYSTICK / CONTROL ===== */
    .o_sitter-joystick {
      position: relative;
      width: 200px;
      height: 200px;
      margin: 0 auto var(--o_sitter-spacing-lg);
      background: radial-gradient(
        circle,
        var(--secondary-background-color, #393e46) 0 30%,
        var(--card-background-color, #222831) 31% 100%
      );
      border-radius: 50%;
      border: 2px solid var(--divider-color, #555);
      box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
    }

    .o_sitter-joystick ha-icon {
      position: absolute;
      transform: translate(-50%, -50%);
      cursor: pointer;
      color: var(--primary-text-color);
      --mdc-icon-size: 24px;
      padding: 10px;
      opacity: 0.7;
      transition: all 0.1s ease;
      border-radius: 50%;
    }

    .o_sitter-joystick ha-icon:hover {
      color: var(--primary-color);
      opacity: 1;
      background: var(--primary-color);
      color: white;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    .o_sitter-joystick ha-icon:active {
      transform: translate(-50%, -50%) scale(0.95);
    }

    /* ===== BUTTON GROUPS ===== */
    .o_sitter-buttons {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--o_sitter-spacing-md);
      margin-bottom: var(--o_sitter-spacing-lg);
    }

    .o_sitter-buttons button,
    .o_sitter-buttons ha-control-button {
      padding: var(--o_sitter-spacing-md);
      border: none;
      border-radius: 6px;
      background: var(--secondary-background-color, #333);
      color: var(--primary-text-color);
      font-size: 12px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .o_sitter-buttons button:hover,
    .o_sitter-buttons ha-control-button:hover {
      background: var(--primary-color);
      color: white;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    .o_sitter-buttons button:active,
    .o_sitter-buttons ha-control-button:active {
      transform: scale(0.97);
    }

    /* ===== SECTIONS ===== */
    .o_sitter-section {
      margin-bottom: var(--o_sitter-spacing-xl);
    }

    .o_sitter-section-title {
      display: flex;
      align-items: center;
      gap: var(--o_sitter-spacing-sm);
      padding-bottom: var(--o_sitter-spacing-md);
      border-bottom: 1px solid var(--divider-color, #444);
      margin-bottom: var(--o_sitter-spacing-md);
      font-size: 13px;
      font-weight: 600;
      color: var(--primary-text-color);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .o_sitter-section-title ha-icon {
      --mdc-icon-size: 16px;
      opacity: 0.8;
    }

    /* ===== CONTROLS / SELECTS ===== */
    .o_sitter-select-row,
    .o_sitter-number-row {
      margin-bottom: var(--o_sitter-spacing-md);
    }

    .o_sitter-select-row label,
    .o_sitter-number-row label {
      display: block;
      font-size: 12px;
      font-weight: 500;
      color: var(--secondary-text-color);
      margin-bottom: var(--o_sitter-spacing-sm);
    }

    .o_sitter-select-row select,
    .o_sitter-number-row input {
      width: 100%;
      padding: var(--o_sitter-spacing-sm) var(--o_sitter-spacing-md);
      border-radius: 6px;
      border: 1px solid var(--divider-color, #555);
      background: var(--card-background-color);
      color: var(--primary-text-color);
      font-size: 13px;
      transition: border-color 0.2s ease;
    }

    .o_sitter-select-row select:hover,
    .o_sitter-number-row input:hover {
      border-color: var(--primary-color);
    }

    .o_sitter-select-row select:focus,
    .o_sitter-number-row input:focus {
      outline: none;
      border-color: var(--primary-color);
      box-shadow: 0 0 0 2px rgba(
        var(--primary-color, 66, 165, 245),
        0.1
      );
    }

    /* ===== ENTITY ROWS ===== */
    .o_sitter-entity-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: var(--o_sitter-spacing-md) 0;
      border-bottom: 1px solid var(--divider-color, #333);
      font-size: 13px;
      gap: var(--o_sitter-spacing-md);
    }

    .o_sitter-entity-row:last-child {
      border-bottom: none;
    }

    .o_sitter-entity-name {
      color: var(--primary-text-color);
      flex: 1;
      display: flex;
      align-items: center;
      gap: var(--o_sitter-spacing-sm);
      font-weight: 500;
    }

    .o_sitter-entity-state {
      color: var(--secondary-text-color);
      font-size: 12px;
    }

    .o_sitter-inline-select,
    .o_sitter-inline-number,
    .o_sitter-inline-button {
      padding: var(--o_sitter-spacing-sm) var(--o_sitter-spacing-md);
      border-radius: 4px;
      border: 1px solid var(--divider-color, #555);
      background: var(--card-background-color);
      color: var(--primary-text-color);
      font-size: 12px;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .o_sitter-inline-select:hover,
    .o_sitter-inline-number:hover {
      border-color: var(--primary-color);
    }

    .o_sitter-inline-button {
      border: none;
      background: var(--secondary-background-color, #333);
      font-weight: 500;
    }

    .o_sitter-inline-button:hover {
      background: var(--primary-color);
      color: white;
    }

    /* ===== SLIDER ===== */
    .o_sitter-slider-row {
      width: 100%;
      display: flex;
      flex-direction: column;
      gap: var(--o_sitter-spacing-sm);
    }

    ha-control-slider {
      --control-slider-color: var(--primary-color);
      height: 40px;
    }

    /* ===== EMPTY STATE ===== */
    .o_sitter-empty-state {
      padding: var(--o_sitter-spacing-xl) var(--o_sitter-spacing-lg);
      text-align: center;
      color: var(--secondary-text-color);
    }

    .o_sitter-empty-state ha-icon {
      --mdc-icon-size: 32px;
      opacity: 0.5;
      display: block;
      margin-bottom: var(--o_sitter-spacing-md);
    }

    /* ===== STATUS BADGE ===== */
    .o_sitter-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 600;
      background: var(--secondary-background-color, #333);
      color: var(--primary-text-color);
    }

    .o_sitter-badge.ok {
      background: rgba(76, 175, 80, 0.2);
      color: #4caf50;
    }

    .o_sitter-badge.warning {
      background: rgba(255, 152, 0, 0.2);
      color: #ff9800;
    }

    .o_sitter-badge.error {
      background: rgba(244, 67, 54, 0.2);
      color: #f44336;
    }

    .o_sitter-badge ha-icon {
      --mdc-icon-size: 12px;
    }
  `;constructor(){super(),this._menuOpen=!1,this._openSetting=null,this._cameraLive=!1,this._cameraTimer=null}setConfig(t){if(!t.camera_entity)throw new Error("You must define 'camera_entity'");this.config=t}set hass(t){this._hass=t}get hass(){return this._hass}getCardSize(){return 12}static getConfigElement(){return document.createElement("o_sitter-card-editor")}static getStubConfig(){return{title:"O Sitter",camera_entity:"camera.o_sitter",ptz_up_entity:"button.o_sitter_camera_up",ptz_right_entity:"button.o_sitter_camera_right",ptz_down_entity:"button.o_sitter_camera_down",ptz_left_entity:"button.o_sitter_camera_left",laser_entity:"select.o_sitter_laser_mode",add_food_entity:"number.o_sitter_add_food",look_at_bowl_entity:"button.o_sitter_look_at_bowl",calibrate_entity:"button.o_sitter_gimbal_calibration",battery_entity:"sensor.o_sitter_battery",food_storage_entity:"sensor.o_sitter_food_storage",hopper_empty_entity:"binary_sensor.o_sitter_hopper_food_empty",power_entity:"sensor.o_sitter_power",volume_entity:"number.o_sitter_volume",night_vision_entity:"select.o_sitter_night_vision",laser_call_entity:"select.o_sitter_laser_calling_pet_call",feeding_call_entity:"select.o_sitter_feeding_calling_pet_voice",microphone_entity:"switch.o_sitter_microphone",pet_tracking_entity:"switch.o_sitter_automatic_pet_tracking",display_pets_entity:"switch.o_sitter_display_detected_pets",leftover_detection_entity:"switch.o_sitter_leftover_detection",light_entity:"switch.o_sitter_light",time_format_entity:"switch.o_sitter_time_format",private_mode_entity:"switch.o_sitter_private_mode",feed_lock_entity:"switch.o_sitter_feed_key_lock",play_time_entity:"number.o_sitter_pet_summon_duration",reset_duration_entity:"number.o_sitter_device_reset_duration",timezone_offset_entity:"number.o_sitter_time_zone_offset",wifi_network_entity:"sensor.o_sitter_wi_fi_network",config_entities:[],security_entities:["binary_sensor.o_sitter_hopper_food_empty"],diagnostic_entities:["button.o_sitter_restart_device"]}}disconnectedCallback(){super.disconnectedCallback(),this._stopCameraPolling()}_call(t,e,i={}){if(!t||!this._hass)return;let[s]=t.split("."),r=e.includes(".")?e.split(".")[1]:e,n=e.includes(".")?e.split(".")[0]:s;this._hass.callService(n,r,{entity_id:t,...i})}_startCameraPolling(){this._cameraLive=!0,this._cameraTimer=setInterval(()=>this.requestUpdate(),3e3)}_stopCameraPolling(){this._cameraLive=!1,this._cameraTimer&&(clearInterval(this._cameraTimer),this._cameraTimer=null)}_cameraUrl(){let t=this.config,e=this._hass?.states?.[t.camera_entity];return e&&e.attributes.entity_picture?e.attributes.entity_picture+"&t="+Date.now():""}_getEntityState(t){return t?this._hass?.states?.[t]:null}_getStatusBadgeClass(t){if(!t)return"";let e=String(t).toLowerCase();return e==="normal"||e==="full"||e==="on"?"ok":e==="blocked"||e==="jammed"||e==="unknown"?"warning":""}_renderCamera(){return this._cameraLive?c`
        <div class="o_sitter-camera">
          <img src=${this._cameraUrl()} alt="O Sitter Camera Feed" />
          <button class="o_sitter-camera-btn" @click=${()=>this._stopCameraPolling()}>
            ✕ Stop Viewing
          </button>
        </div>
      `:c`
      <div class="o_sitter-camera">
        <div class="o_sitter-camera-placeholder">
          <ha-icon icon="mdi:cctv"></ha-icon>
          <span>Camera Feed</span>
        </div>
        <button class="o_sitter-camera-btn" @click=${()=>this._startCameraPolling()}>
          View Camera
        </button>
      </div>
    `}_statusIcon(t,e,i,s){let r=this._getEntityState(e)?.state??"Unavailable",n=`${t}: ${r}`,[,l,a]=i.find(([p])=>p.test(r))??[null,s,""];return c`<span role="img" aria-label=${n} title=${n} class=${a}>
      <ha-icon aria-hidden="true" icon=${`mdi:${l}`}></ha-icon>
    </span>`}_renderStatusRow(){let t=this.config,e=this._getEntityState(t.hopper_empty_entity)?.state==="on";return c`
      <div class="o_sitter-status-row">
        <h2>${t.title||"O Sitter"}</h2>
        ${this._statusIcon("Battery",t.battery_entity,[[/^(4|no batteries installed|missing)$/i,"battery-off-outline","warning"],[/^(0|full(?: \(batteries installed\))?|normal)$/i,"battery","ok"],[/^(low|critical|empty)$/i,"battery-alert","error"],[/^charging$/i,"battery-charging","ok"]],"battery-unknown")}
        ${this._statusIcon(e?"Hopper empty \xB7 storage":"Hopper",t.food_storage_entity,[[/^(1|blocked)$/i,"alert-circle-outline","warning"],[/^(2|jammed)$/i,"alert-octagon","error"],[e?/.*/:/^empty$/i,"bowl-outline","error"],[/^(0|normal|full)$/i,"bowl-mix","ok"]],"help-circle-outline")}
        ${this._statusIcon("Power",t.power_entity,[[/^(power|ac|dc|usb|mains|external|adapter|plugged in|on)( power)?$/i,"power-plug","ok"],[/^batter(y|ies)( power| mode)?$/i,"battery-clock-outline","warning"],[/^(off|disconnected|unplugged)$/i,"power-plug-off","error"]],"power")}
      </div>
    `}_renderDirectionPad(){let t=this.config,e=[{icon:"mdi:arrow-up",top:"10%",left:"50%",entity:t.ptz_up_entity,label:"Camera up"},{icon:"mdi:arrow-right",top:"50%",left:"90%",entity:t.ptz_right_entity,label:"Camera right"},{icon:"mdi:arrow-down",top:"90%",left:"50%",entity:t.ptz_down_entity,label:"Camera down"},{icon:"mdi:arrow-left",top:"50%",left:"10%",entity:t.ptz_left_entity,label:"Camera left"}];return c`
      <div class="o_sitter-joystick">
        ${e.map(i=>c`
            <ha-icon
              icon=${i.icon}
              style="top:${i.top};left:${i.left}"
              role="button"
              aria-label=${i.label}
              @click=${()=>this._call(i.entity,"button.press")}
            ></ha-icon>
          `)}
      </div>
    `}_settingsGroups(){let t=this.config;return[{key:"camera",icon:"mdi:camcorder",title:"Camera",entities:[t.volume_entity,t.night_vision_entity,t.laser_call_entity,t.feeding_call_entity]},{key:"security",icon:"mdi:shield-home-outline",title:"Security",entities:[t.microphone_entity,t.pet_tracking_entity,t.display_pets_entity,t.private_mode_entity,t.feed_lock_entity,...t.security_entities||[]]},{key:"device",icon:"mdi:cog-outline",title:"Device",entities:[t.leftover_detection_entity,t.light_entity,t.time_format_entity,...t.config_entities||[]]},{key:"advanced",icon:"mdi:tune-variant",title:"Advanced",entities:[t.play_time_entity,t.reset_duration_entity,t.timezone_offset_entity]},{key:"diagnostics",icon:"mdi:stethoscope",title:"Diagnostics",entities:[t.wifi_network_entity,...t.diagnostic_entities||[]]}].filter(e=>e.entities.filter(Boolean).length>0)}_renderSettingsPanel(){let t=this._openSetting,e=this._settingsGroups();if(!t||!e.some(s=>s.key===t))return c`
        <div class="o_sitter-menu">
          ${e.map(s=>c`
              <button class="o_sitter-menu-item" @click=${()=>this._openSetting=s.key}>
                <ha-icon icon=${s.icon}></ha-icon>
                <span>${s.title}</span>
                <ha-icon class="o_sitter-menu-chevron" icon="mdi:chevron-right"></ha-icon>
              </button>
            `)}
        </div>
      `;let i=e.find(s=>s.key===t);return c`
      <button class="o_sitter-menu-item" @click=${()=>this._openSetting=null}>
        <ha-icon icon="mdi:chevron-left"></ha-icon>
        <span>${i.title}</span>
      </button>
      <div class="o_sitter-expansion-body">${this._renderEntityList(i.entities.filter(Boolean))}</div>
    `}_renderEntityRow(t){let i=this._hass?.states?.[t],s=t.split(".")[0],r=i?.attributes?.friendly_name||t,n=c`<span class="o_sitter-entity-state">${i?i.state:"--"}</span>`;if(s==="switch")n=c`<ha-switch
        .checked=${i?.state==="on"}
        @change=${l=>this._call(t,l.target.checked?"switch.turn_on":"switch.turn_off")}
      ></ha-switch>`;else if(s==="select"){let l=i?.attributes?.options||[];n=c`<select
        class="o_sitter-inline-select"
        @change=${a=>this._call(t,"select.select_option",{option:a.target.value})}
      >
        ${l.map(a=>c`<option value=${a} ?selected=${a===i?.state}>${a}</option>`)}
      </select>`}else if(s==="number"){let l=i?.attributes?.min??0,a=i?.attributes?.max??100,p=i?.attributes?.step??1,_=parseFloat(i?.state??l);a-l<=100&&a-l>0?n=c`
          <div class="o_sitter-slider-row">
            <ha-control-slider
              min=${l}
              max=${a}
              step=${p}
              .value=${_}
              @value-changed=${u=>this._call(t,"number.set_value",{value:u.detail.value})}
            ></ha-control-slider>
          </div>
        `:n=c`<input
          type="number"
          class="o_sitter-inline-number"
          .value=${i?.state??""}
          min=${l}
          max=${a}
          step=${p}
          @change=${u=>this._call(t,"number.set_value",{value:parseFloat(u.target.value)})}
        />`}else if(s==="button")n=c`<button class="o_sitter-inline-button" @click=${()=>this._call(t,"button.press")}>
        Press
      </button>`;else if(s==="binary_sensor"){let l=this._getStatusBadgeClass(i?.state);n=c`<div class="o_sitter-badge ${l}">
        <ha-icon icon="mdi:checkbox-marked-circle"></ha-icon>
        ${i?.state??"unknown"}
      </div>`}return c`<div class="o_sitter-entity-row">
      <span class="o_sitter-entity-name">${r}</span>
      ${n}
    </div>`}_renderEntityList(t){return!t||t.length===0?c`<div class="o_sitter-empty-state">
        <ha-icon icon="mdi:information-outline"></ha-icon>
        <div>No entities configured</div>
      </div>`:t.map(e=>this._renderEntityRow(e))}render(){return this.config?c`
      <ha-card>
        <div class="o_sitter-wrap">
          <div class="o_sitter-header">
            ${this._renderStatusRow()}
            <button
              class="o_sitter-menu-button"
              aria-label="Settings"
              ?aria-expanded=${this._menuOpen}
              @click=${()=>this._menuOpen=!this._menuOpen}
            >
              <ha-icon icon=${this._menuOpen?"mdi:close":"mdi:menu"}></ha-icon>
            </button>
          </div>
          ${this._menuOpen?this._renderSettingsPanel():this._renderMainPanel()}
        </div>
      </ha-card>
    `:c``}_renderMainPanel(){let t=this.config;return c`
      ${this._renderCamera()}
      ${this._renderDirectionPad()}
      <div class="o_sitter-buttons">
        ${t.look_at_bowl_entity?c`<button @click=${()=>this._call(t.look_at_bowl_entity,"button.press")}>
              Look at Bowl
            </button>`:""}
        ${t.calibrate_entity?c`<button @click=${()=>this._call(t.calibrate_entity,"button.press")}>
              Calibrate
            </button>`:""}
      </div>
      <div class="o_sitter-section">
        <div class="o_sitter-section-title">
          <ha-icon icon="mdi:bowl-mix"></ha-icon>
          Feed
        </div>
        <div class="o_sitter-buttons o_sitter-feed">
          ${[1,2,4].map(e=>c`
              <button
                class="o_sitter-btn"
                @click=${()=>this._call(t.add_food_entity,"number.set_value",{value:e})}
              >
                Feed ${e}
              </button>
            `)}
        </div>
      </div>
      ${t.laser_entity?this._renderEntityRow(t.laser_entity):""}
    `}},Q=class extends g{static properties={_config:{state:!0}};static styles=M`
    .o_sitter-editor-wrap {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .o_sitter-field {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .o_sitter-field label {
      display: block;
      font-size: 13px;
      color: var(--secondary-text-color);
      font-weight: 500;
    }

    .o_sitter-field input,
    .o_sitter-field textarea {
      width: 100%;
      box-sizing: border-box;
      padding: 8px;
      border-radius: 6px;
      border: 1px solid var(--divider-color, #555);
      background: var(--card-background-color);
      color: var(--primary-text-color);
      font-family: inherit;
      font-size: 14px;
    }

    .o_sitter-field textarea {
      min-height: 70px;
      resize: vertical;
    }

    .o_sitter-hint {
      font-size: 11px;
      color: var(--secondary-text-color);
      margin-top: 8px;
      font-style: italic;
    }

    .o_sitter-section-label {
      font-size: 13px;
      font-weight: 600;
      color: var(--primary-text-color);
      margin-top: 16px;
      border-bottom: 1px solid var(--divider-color, #444);
      padding-bottom: 8px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
  `;setConfig(t){this._config=t||{}}set hass(t){this._hass=t}get hass(){return this._hass}_fields(){return[{section:"General"},{key:"title",label:"Card Title",type:"text"},{section:"Status row"},{key:"battery_entity",label:"Battery",type:"text"},{key:"food_storage_entity",label:"Food storage",type:"text"},{key:"hopper_empty_entity",label:"Hopper empty (DP 231)",type:"text"},{key:"power_entity",label:"Power source",type:"text"},{section:"Overview tab"},{key:"add_food_entity",label:"Add food",type:"text"},{key:"laser_entity",label:"Laser mode",type:"text"},{section:"Camera tab"},{key:"camera_entity",label:"Camera",type:"text"},{key:"ptz_up_entity",label:"Camera up",type:"text"},{key:"ptz_right_entity",label:"Camera right",type:"text"},{key:"ptz_down_entity",label:"Camera down",type:"text"},{key:"ptz_left_entity",label:"Camera left",type:"text"},{key:"look_at_bowl_entity",label:"Look at bowl",type:"text"},{key:"calibrate_entity",label:"Gimbal calibration",type:"text"},{section:"Settings tab \u2014 Camera"},{key:"volume_entity",label:"Volume",type:"text"},{key:"night_vision_entity",label:"Night vision",type:"text"},{key:"laser_call_entity",label:"Laser call sound",type:"text"},{key:"feeding_call_entity",label:"Feeding call voice",type:"text"},{section:"Settings tab \u2014 Security"},{key:"microphone_entity",label:"Microphone",type:"text"},{key:"pet_tracking_entity",label:"Automatic pet tracking",type:"text"},{key:"display_pets_entity",label:"Display detected pets",type:"text"},{key:"private_mode_entity",label:"Private mode",type:"text"},{key:"feed_lock_entity",label:"Feed key lock",type:"text"},{key:"security_entities",label:"More security entities (one per line)",type:"list"},{section:"Settings tab \u2014 Device"},{key:"leftover_detection_entity",label:"Leftover detection",type:"text"},{key:"light_entity",label:"Light",type:"text"},{key:"time_format_entity",label:"Time format",type:"text"},{key:"config_entities",label:"More device entities (one per line)",type:"list"},{section:"Settings tab \u2014 Advanced"},{key:"play_time_entity",label:"Pet summon duration",type:"text"},{key:"reset_duration_entity",label:"Device reset duration",type:"text"},{key:"timezone_offset_entity",label:"Time zone offset",type:"text"},{section:"Settings tab \u2014 Diagnostics"},{key:"wifi_network_entity",label:"Wi-Fi network",type:"text"},{key:"diagnostic_entities",label:"More diagnostic entities (one per line)",type:"list"}]}_emitChange(t){this._config=t,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:t},bubbles:!0,composed:!0}))}_onTextInput(t,e){this._emitChange({...this._config,[t]:e.target.value})}_onListInput(t,e){let i=e.target.value.split(`
`).map(s=>s.trim()).filter(s=>s.length>0);this._emitChange({...this._config,[t]:i})}render(){let t=this._config||{};return c`
      <div class="o_sitter-editor-wrap">
        ${this._fields().map(e=>{if(e.section)return c`<div class="o_sitter-section-label">${e.section}</div>`;if(e.type==="list"){let i=Array.isArray(t[e.key])?t[e.key].join(`
`):"";return c`
              <div class="o_sitter-field">
                <label>${e.label}</label>
                <textarea .value=${i} @input=${s=>this._onListInput(e.key,s)}></textarea>
              </div>
            `}return c`
            <div class="o_sitter-field">
              <label>${e.label}</label>
              <input type="text" .value=${t[e.key]||""} @input=${i=>this._onTextInput(e.key,i)} />
            </div>
          `})}
        <div class="o_sitter-hint">
          💡 Type or paste exact entity IDs (e.g. switch.living_room_o_sitter_motion_alarm). Check Developer Tools
          → States for exact names.
        </div>
      </div>
    `}};customElements.get("o_sitter-card")||customElements.define("o_sitter-card",Z);customElements.get("o_sitter-card-editor")||customElements.define("o_sitter-card-editor",Q);window.customCards=window.customCards||[];window.customCards.push({type:"o_sitter-card",name:"O Sitter Card",description:"Custom control card for the O Sitter camera pet feeder with full Home Assistant theming support"});
