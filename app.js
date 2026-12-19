const ee=globalThis,ve=a=>a,Q=ee.trustedTypes,ye=Q?Q.createPolicy("lit-html",{createHTML:a=>a}):void 0,xe="$lit$",M=`lit$${Math.random().toFixed(9).slice(2)}$`,we="?"+M,Ue=`<${we}>`,T=document,V=()=>T.createComment(""),G=a=>a===null||typeof a!="object"&&typeof a!="function",te=Array.isArray,De=a=>te(a)||typeof a?.[Symbol.iterator]=="function",ie=`[ 	
\f\r]`,j=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,$e=/-->/g,Ae=/>/g,P=RegExp(`>|${ie}(?:([^\\s"'>=/]+)(${ie}*=${ie}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),_e=/'/g,ke=/"/g,Se=/^(?:script|style|textarea|title)$/i,We=a=>(e,...t)=>({_$litType$:a,strings:e,values:t}),f=We(1),B=Symbol.for("lit-noChange"),v=Symbol.for("lit-nothing"),Ce=new WeakMap,E=T.createTreeWalker(T,129);function Me(a,e){if(!te(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return ye!==void 0?ye.createHTML(e):e}const qe=(a,e)=>{const t=a.length-1,i=[];let r,n=e===2?"<svg>":e===3?"<math>":"",s=j;for(let c=0;c<t;c++){const o=a[c];let p,h,l=-1,y=0;for(;y<o.length&&(s.lastIndex=y,h=s.exec(o),h!==null);)y=s.lastIndex,s===j?h[1]==="!--"?s=$e:h[1]!==void 0?s=Ae:h[2]!==void 0?(Se.test(h[2])&&(r=RegExp("</"+h[2],"g")),s=P):h[3]!==void 0&&(s=P):s===P?h[0]===">"?(s=r??j,l=-1):h[1]===void 0?l=-2:(l=s.lastIndex-h[2].length,p=h[1],s=h[3]===void 0?P:h[3]==='"'?ke:_e):s===ke||s===_e?s=P:s===$e||s===Ae?s=j:(s=P,r=void 0);const g=s===P&&a[c+1].startsWith("/>")?" ":"";n+=s===j?o+Ue:l>=0?(i.push(p),o.slice(0,l)+xe+o.slice(l)+M+g):o+M+(l===-2?c:g)}return[Me(a,n+(a[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]};class W{constructor({strings:e,_$litType$:t},i){let r;this.parts=[];let n=0,s=0;const c=e.length-1,o=this.parts,[p,h]=qe(e,t);if(this.el=W.createElement(p,i),E.currentNode=this.el.content,t===2||t===3){const l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(r=E.nextNode())!==null&&o.length<c;){if(r.nodeType===1){if(r.hasAttributes())for(const l of r.getAttributeNames())if(l.endsWith(xe)){const y=h[s++],g=r.getAttribute(l).split(M),$=/([.?@])?(.*)/.exec(y);o.push({type:1,index:n,name:$[2],strings:g,ctor:$[1]==="."?Je:$[1]==="?"?Ye:$[1]==="@"?Ze:J}),r.removeAttribute(l)}else l.startsWith(M)&&(o.push({type:6,index:n}),r.removeAttribute(l));if(Se.test(r.tagName)){const l=r.textContent.split(M),y=l.length-1;if(y>0){r.textContent=Q?Q.emptyScript:"";for(let g=0;g<y;g++)r.append(l[g],V()),E.nextNode(),o.push({type:2,index:++n});r.append(l[y],V())}}}else if(r.nodeType===8)if(r.data===we)o.push({type:2,index:n});else{let l=-1;for(;(l=r.data.indexOf(M,l+1))!==-1;)o.push({type:7,index:n}),l+=M.length-1}n++}}static createElement(e,t){const i=T.createElement("template");return i.innerHTML=e,i}}function F(a,e,t=a,i){if(e===B)return e;let r=i!==void 0?t._$Co?.[i]:t._$Cl;const n=G(e)?void 0:e._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),n===void 0?r=void 0:(r=new n(a),r._$AT(a,t,i)),i!==void 0?(t._$Co??=[])[i]=r:t._$Cl=r),r!==void 0&&(e=F(a,r._$AS(a,e.values),r,i)),e}class Qe{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,r=(e?.creationScope??T).importNode(t,!0);E.currentNode=r;let n=E.nextNode(),s=0,c=0,o=i[0];for(;o!==void 0;){if(s===o.index){let p;o.type===2?p=new q(n,n.nextSibling,this,e):o.type===1?p=new o.ctor(n,o.name,o.strings,this,e):o.type===6&&(p=new Ke(n,this,e)),this._$AV.push(p),o=i[++c]}s!==o?.index&&(n=E.nextNode(),s++)}return E.currentNode=T,r}p(e){let t=0;for(const i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,r){this.type=2,this._$AH=v,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=F(this,e,t),G(e)?e===v||e==null||e===""?(this._$AH!==v&&this._$AR(),this._$AH=v):e!==this._$AH&&e!==B&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):De(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==v&&G(this._$AH)?this._$AA.nextSibling.data=e:this.T(T.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,r=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=W.createElement(Me(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(t);else{const n=new Qe(r,this),s=n.u(this.options);n.p(t),this.T(s),this._$AH=n}}_$AC(e){let t=Ce.get(e.strings);return t===void 0&&Ce.set(e.strings,t=new W(e)),t}k(e){te(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,r=0;for(const n of e)r===t.length?t.push(i=new q(this.O(V()),this.O(V()),this,this.options)):i=t[r],i._$AI(n),r++;r<t.length&&(this._$AR(i&&i._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const i=ve(e).nextSibling;ve(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class J{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,r,n){this.type=1,this._$AH=v,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=n,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=v}_$AI(e,t=this,i,r){const n=this.strings;let s=!1;if(n===void 0)e=F(this,e,t,0),s=!G(e)||e!==this._$AH&&e!==B,s&&(this._$AH=e);else{const c=e;let o,p;for(e=n[0],o=0;o<n.length-1;o++)p=F(this,c[i+o],t,o),p===B&&(p=this._$AH[o]),s||=!G(p)||p!==this._$AH[o],p===v?e=v:e!==v&&(e+=(p??"")+n[o+1]),this._$AH[o]=p}s&&!r&&this.j(e)}j(e){e===v?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class Je extends J{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===v?void 0:e}}class Ye extends J{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==v)}}class Ze extends J{constructor(e,t,i,r,n){super(e,t,i,r,n),this.type=5}_$AI(e,t=this){if((e=F(this,e,t,0)??v)===B)return;const i=this._$AH,r=e===v&&i!==v||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,n=e!==v&&(i===v||r);r&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class Ke{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){F(this,e)}}const Xe=ee.litHtmlPolyfillSupport;Xe?.(W,q),(ee.litHtmlVersions??=[]).push("3.3.3");const Y=(a,e,t)=>{const i=e;let r=i._$litPart$;return r===void 0&&(i._$litPart$=r=new q(e.insertBefore(V(),null),null,void 0,{})),r._$AI(a),r};const ae=globalThis,et=ae.ShadowRoot&&(ae.ShadyCSS===void 0||ae.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Re=Symbol(),Te=new WeakMap;let tt=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==Re)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(et&&e===void 0){const i=t!==void 0&&t.length===1;i&&(e=Te.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&Te.set(t,e))}return e}toString(){return this.cssText}};const it=(a,...e)=>{const t=a.length===1?a[0]:e.reduce((i,r,n)=>i+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+a[n+1],a[0]);return new tt(t,a,Re)};Symbol.metadata??=Symbol("metadata");let at=class k extends HTMLElement{static resolvedRenderedPromise=Promise.resolve(!0);static renderQueue=new Set;static flushScheduled=!1;static getAttributePropertyMap(e){let t=e.__attributeToPropertyMap;if(t)return t;t=new Map;const i=e[Symbol.metadata]?.observedAttributes;if(i)for(const[r,n]of i.entries()){const s=String(n),c=String(r);t.set(s,c),t.set(s.toLowerCase(),c)}return e.__attributeToPropertyMap=t,t}static flushRenderQueue=()=>{k.flushScheduled=!1;const e=k.renderQueue;k.renderQueue=new Set;for(const t of e)t.performQueuedRender()};renderResolve;renderedPromise=k.resolvedRenderedPromise;renderedPending=!1;renderedOnce=!1;connectionEffects;connectionCleanups;renderScheduled=!1;_lite_reflecting=!1;performQueuedRender(){Y(this.render(),this.shadowRoot),this.renderScheduled=!1,this.resolveRendered()}get rendered(){return!this.renderedPending&&this.renderScheduled&&this.ensureRenderedPromise(),this.renderedPromise}constructor(){super(),this.attachShadow({mode:"open"}),this.applyStyles()}ensureRenderedPromise(){this.renderedPending||(this.renderedPending=!0,this.renderedPromise=new Promise(e=>{this.renderResolve=e}))}resolveRendered(){this.renderedPending&&(this.renderResolve?.(!0),this.renderResolve=void 0,this.renderedPending=!1,this.renderedPromise=k.resolvedRenderedPromise)}applyStyles(){const e=this.constructor,t=e.__adoptedStyleSheets;if(t===null)return;if(t)return void(this.shadowRoot.adoptedStyleSheets=t);const i=e.styles;if(!i)return void(e.__adoptedStyleSheets=null);const r=(Array.isArray(i)?i:[i]).map(n=>n.styleSheet??n);e.__adoptedStyleSheets=r,this.shadowRoot.adoptedStyleSheets=r}static get observedAttributes(){const e=this[Symbol.metadata]?.observedAttributes;if(!e)return[];const t=new Set;for(const[,i]of e.entries())t.add(i);return Array.from(t)}attributeChangedCallback(e,t,i){if(this._lite_reflecting)return;const r=this.constructor,n=k.getAttributePropertyMap(r);this[n.get(e)??n.get(e.toLowerCase())??e]=i}connectedCallback(){const e=this.connectionEffects;if(e){const t=this.connectionCleanups??=[],i=e.length;for(let r=0;r<i;r++){const n=e[r]();n&&t.push(n)}}this.reflectConnectedProperties(),this.beforeRender&&this.beforeRender(),this.requestRender(),this.renderedOnce=!0,this.firstRender&&this.firstRender()}reflectConnectedProperties(){const e=this.constructor,t=e[Symbol.metadata]?.reflectingProperties;if(t){this._lite_reflecting=!0;try{for(const i of t.values())i.call(this)}finally{this._lite_reflecting=!1}}}disconnectedCallback(){const e=this.connectionCleanups;if(e){for(let t=0;t<e.length;t++)e[t]();e.length=0}}render(){return f`<slot></slot>`}requestRender(){if(!this.renderedOnce)return Y(this.render(),this.shadowRoot),void this.resolveRendered();this.renderScheduled||(this.renderScheduled=!0,k.renderQueue.add(this),k.flushScheduled||(k.flushScheduled=!0,queueMicrotask(k.flushRenderQueue)))}static styles;addListener(e,t,i,r=this){this.addConnectionEffect(()=>(r.addEventListener(e,t,i),()=>r.removeEventListener(e,t,i)))}addConnectionEffect(e){if((this.connectionEffects??=[]).push(e),this.isConnected){const t=e();t&&(this.connectionCleanups??=[]).push(t)}}};class rt{subscribers=new Map;verbose;constructor(e){this.verbose=e??!1}hasSubscribers(e){return this.subscribers.has(e)}subscriberCount(e){return this.subscribers.get(e)?.handlers.length??0}clear(){this.subscribers.clear()}getValue(e){return this.subscribers.get(e)?.value}subscribe(e,t,i){let r=this.subscribers.get(e);r===void 0&&(r={handlers:[],value:void 0},this.subscribers.set(e,r));const n=i?.context,s=n?t.bind(n):t;return r.handlers.push({original:t,bound:s}),r.value!==void 0&&s(r.value,void 0),()=>this.unsubscribe(e,t,i)}unsubscribe(e,t,i){const r=this.subscribers.get(e);if(r===void 0)return;const n=r.handlers;for(let s=0,c=n.length;s<c;s++)if(n[s].original===t){n.splice(s,1);break}n.length===0&&!i?.keepValue&&this.subscribers.delete(e)}publish(e,t,i){let r=this.subscribers.get(e);r===void 0&&(r={handlers:[],value:void 0},this.subscribers.set(e,r));const n=r.value;if(this.verbose||i||n!==t){r.value=t;const s=r.handlers,c=s.length;for(let o=0;o<c;o++)s[o].bound(t,n)}}publishVerbose(e,t){this.publish(e,t,!0)}once(e,t){return new Promise((i,r)=>{let n;const s=c=>{n!==void 0&&clearTimeout(n),i(c),this.unsubscribe(e,s,t)};this.subscribe(e,s,t),t?.timeout!==void 0&&(n=setTimeout(()=>{this.unsubscribe(e,s,t),r(new Error(`Timeout waiting for event "${e}"`))},t.timeout))})}}const Z=globalThis.pubsub||(globalThis.pubsub=new rt),re=(a,e)=>e===Boolean?a==="true":e===Number?Number(a):e===Uint8Array?new Uint8Array(a.split(",").map(Number)):e===Array||e===Object?JSON.parse(a):e===Map?new Map(JSON.parse(a)):e===WeakMap?new WeakMap(JSON.parse(a)):a,Pe=(a,e)=>{if(a===WeakMap)throw new TypeError("WeakMap properties cannot reflect to attributes");return a===Map?JSON.stringify([...e]):a===Array||a===Object?JSON.stringify(e):e.toString()},st=a=>(a??={},function(e,{kind:t,name:i,addInitializer:r,metadata:n}){const s=a.type??String,c=a.renders??!0,o=a.batchDelay??0,{reflect:p,batches:h,consumer:l,provider:y}=a,g=a.attribute!==!1,$=String(i),u=g&&typeof a.attribute=="string"?a.attribute:(d=>d.replace(/([A-Z])/g,"-$1").toLowerCase())($),I=!!p&&g,z=s===Boolean,x=l||typeof a.consumes=="boolean"?u:a.consumes,C=y||typeof a.provides=="boolean"?u:a.provides,b=`_lite_${$}`,R=Symbol(`lite-revision:${$}`),K=`_${$}_timeout`,X="_lite_batches",pe=!!h&&o>0;if(g&&(n.observedAttributes||(n.observedAttributes=new Map),n.observedAttributes.set($,u)),I&&(n.reflectingProperties||(n.reflectingProperties=new Map),n.reflectingProperties.set($,function(){const d=this[b];if(z)d?this.hasAttribute(u)||this.setAttribute(u,""):this.hasAttribute(u)&&this.removeAttribute(u);else if(d!=null){const m=Pe(s,d);this.getAttribute(u)!==m&&this.setAttribute(u,m)}else this.hasAttribute(u)&&this.removeAttribute(u)})),r(function(){if(g&&this.hasAttribute(u)){const d=z?this.hasAttribute(u):re(this.getAttribute(u),s);this[i]===void 0&&(this[i]=d)}x&&this.addConnectionEffect(()=>{const d=m=>{this[i]=m};return Z.subscribe(x,d),()=>Z.unsubscribe(x,d,{keepValue:!0})})}),t==="accessor")return{get(){return Be.call(this)},set(d){return this.beforeChange||this.willChange?fe.call(this,d):ge.call(this,d)},init(d){return g&&this.hasAttribute(u)&&(d=z?this.hasAttribute(u):re(this.getAttribute(u),s)),d===void 0||x||(this.beforeChange||this.willChange?fe.call(this,d):ge.call(this,d)),this[i]}};function Be(){return this[b]}function he(d,m){if(typeof d!="string"&&d!==null)return d;if(s===Boolean)return d===""||d==="true"||d!==null&&d!=="false"&&d;if(s===Number)return d===null?m:Number(d);if(s===Object||s===Array||s===Map||s===WeakMap){if(d===null)return null;try{return re(d,s)}catch{return d}}if(!s){if(typeof m=="boolean"){if(d===""||d==="true")return!0;if(d===null||d==="false")return!1}if(typeof m=="number")return d===null?m:Number(d)}return d}function ue(d,m){if(this[b]=m,I&&this.isConnected)try{if(this._lite_reflecting=!0,z)m?this.hasAttribute(u)||this.setAttribute(u,""):this.hasAttribute(u)&&this.removeAttribute(u);else if(m!=null){const A=Pe(s,m);this.getAttribute(u)!==A&&this.setAttribute(u,A)}else this.hasAttribute(u)&&this.removeAttribute(u)}finally{this._lite_reflecting=!1}c&&(this.renderedOnce?this.requestRender&&this.requestRender():this[X]||(this[X]=!0,queueMicrotask(()=>{this[X]=!1,!this.renderedOnce&&this.requestRender&&this.requestRender()}))),this.onChange&&this.onChange(i,m),pe&&(this[K]&&clearTimeout(this[K]),this[K]=setTimeout(()=>{this.onChange&&this.onChange(i,m)},o))}function ge(d){const m=this[b],A=he(d,m);if(g||C||c||pe||this.onChange)C&&Z.publish(C,A),m!==A&&ue.call(this,A,A);else{if(m===A)return;this[b]=A}}async function fe(d){const m=(this[R]??0)+1;this[R]=m;const A=this[b],N=he(d,A);if(A===N)return;this.beforeChange&&await this.beforeChange(i,N);const me=this.willChange?await this.willChange(i,N):N;if(this[R]!==m)return;const be=me===void 0?N:me;C&&Z.publish(C,be),ue.call(this,N,be)}});let nt=class extends HTMLElement{observer;loaded=!1;_renderer;set renderer(e){const t=this._renderer!==e;this._renderer=e,this.loaded&&this._renderer&&t?Y(this._renderer(),this):this.isConnected&&this.observeOrLoad()}connectedCallback(){this.observeOrLoad()}disconnectedCallback(){this.observer?.disconnect(),this.observer=void 0}observeOrLoad(){!this.loaded&&this._renderer&&(globalThis.IntersectionObserver!==void 0?(this.observer?.disconnect(),this.observer=new IntersectionObserver(e=>{for(const t of e)if(t.isIntersecting)return void this.load()}),this.observer.observe(this)):this.load())}load(){!this.loaded&&this._renderer&&(this.loaded=!0,this.observer?.disconnect(),this.observer=void 0,Y(this._renderer(),this))}};customElements.get("lite-lazy-repeat-item")||customElements.define("lite-lazy-repeat-item",nt);function ot(a){return(e,{addInitializer:t})=>{t(function(){const i=a;customElements.get(i)?console.warn(`possibly importing double code or ${a} aleady taken`):customElements.define(i,this)})}}const _={id:"featured-fg-antwerpen",name:"Radio FG Antwerpen",country:"Belgium",language:"",tags:["Dance","Electronic"],stream:"https://stream.rcs.revma.com/5wesqhfap98uv",homepage:"https://radiofg.be/"},Ee=18;function S(a,e=160){return typeof a=="string"?a.replace(/[\u0000-\u001f\u007f]/g," ").trim().slice(0,e):""}function U(a){if(typeof a!="string"||a.length>2048)return null;try{const e=new URL(a);return e.protocol==="https:"&&!e.username&&!e.password?e.href:null}catch{return null}}function ze(a){if(!a||typeof a!="object"||Array.isArray(a))return null;const e=a,t=S(e.id,100),i=S(e.name);return!t||!i||!Array.isArray(e.tags)?null:{id:t,name:i,country:S(e.country),language:S(e.language),tags:e.tags.map(r=>S(r)).filter(Boolean).slice(0,3),stream:U(e.stream),homepage:U(e.homepage)}}async function lt(a,e,t){const i=new URLSearchParams({limit:String(Ee),offset:String(e),order:"clickcount",reverse:"true"});a.name&&i.set("name",a.name),a.tag&&i.set("tag",a.tag),a.country&&i.set("country",a.country);const r=await fetch(`https://de1.api.radio-browser.info/json/stations/search?${i.toString()}`,{signal:t});if(!r.ok)throw new Error(`Directory returned HTTP ${r.status}`);const n=await r.json();if(!Array.isArray(n))throw new Error("Unexpected directory response");return n.map((s,c)=>{const o=s&&typeof s=="object"?s:{},p=S(o.name)||"Unnamed station",h=S(o.stationuuid,100)||`result-${e+c}-${p}`,l=S(o.tags,500).split(",").map(y=>y.trim()).filter(Boolean).slice(0,3);return{id:h,name:p,country:S(o.country),language:S(o.language),tags:l,stream:U(o.url_resolved)||U(o.url),homepage:U(o.homepage)}})}var dt=Object.create,se=Object.defineProperty,ct=Object.getOwnPropertyDescriptor,Ne=(a,e)=>(e=Symbol[a])?e:Symbol.for("Symbol."+a),H=a=>{throw TypeError(a)},Fe=(a,e,t)=>e in a?se(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t,He=(a,e)=>se(a,"name",{value:e,configurable:!0}),pt=a=>[,,,dt(a?.[Ne("metadata")]??null)],Le=["class","method","getter","setter","accessor","field","value","get","set"],D=a=>a!==void 0&&typeof a!="function"?H("Function expected"):a,ht=(a,e,t,i,r)=>({kind:Le[a],name:e,metadata:i,addInitializer:n=>t._?H("Already initialized"):r.push(D(n||null))}),ut=(a,e)=>Fe(e,Ne("metadata"),a[3]),ne=(a,e,t,i)=>{for(var r=0,n=a[e>>1],s=n&&n.length;r<s;r++)e&1?n[r].call(t):i=n[r].call(t,i);return i},Oe=(a,e,t,i,r,n)=>{var s,c,o,p,h,l=e&7,y=!!(e&8),g=!!(e&16),$=l>3?a.length+1:l?y?1:2:0,u=Le[l+5],I=l>3&&(a[$-1]=[]),z=a[$]||(a[$]=[]),x=l&&(!g&&!y&&(r=r.prototype),l<5&&(l>3||!g)&&ct(l<4?r:{get[t](){return Ie(this,n)},set[t](b){return Ve(this,n,b)}},t));l?g&&l<4&&He(n,(l>2?"set ":l>1?"get ":"")+t):He(r,t);for(var C=i.length-1;C>=0;C--)p=ht(l,t,o={},a[3],z),l&&(p.static=y,p.private=g,h=p.access={has:g?b=>gt(r,b):b=>t in b},l^3&&(h.get=g?b=>(l^1?Ie:mt)(b,r,l^4?n:x.get):b=>b[t]),l>2&&(h.set=g?(b,R)=>Ve(b,r,R,l^4?n:x.set):(b,R)=>b[t]=R)),c=(0,i[C])(l?l<4?g?n:x[u]:l>4?void 0:{get:x.get,set:x.set}:r,p),o._=1,l^4||c===void 0?D(c)&&(l>4?I.unshift(c):l?g?n=c:x[u]=c:r=c):typeof c!="object"||c===null?H("Object expected"):(D(s=c.get)&&(x.get=s),D(s=c.set)&&(x.set=s),D(s=c.init)&&I.unshift(s));return l||ut(a,r),x&&se(r,t,x),g?l^4?n:x:r},w=(a,e,t)=>Fe(a,typeof e!="symbol"?e+"":e,t),oe=(a,e,t)=>e.has(a)||H("Cannot "+t),gt=(a,e)=>Object(e)!==e?H('Cannot use the "in" operator on this value'):a.has(e),Ie=(a,e,t)=>(oe(a,e,"read from private field"),t?t.call(a):e.get(a)),ft=(a,e,t)=>e.has(a)?H("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(a):e.set(a,t),Ve=(a,e,t,i)=>(oe(a,e,"write to private field"),i?i.call(a,t):e.set(a,t),t),mt=(a,e,t)=>(oe(a,e,"access private method"),t),Ge,le,je,L,de;const bt=["Electronic","House","Techno","Jazz","Soul","Ambient"],ce={name:"",tag:"",country:""};je=[ot("app-shell")];class O extends(le=at,Ge=[st({attribute:!1})],le){constructor(){super(...arguments),ft(this,de,ne(L,8,this,{stations:[],favourites:[_],recent:[],selected:null,playback:"idle",directory:"loading",directoryMessage:"",loadingMore:!1,hasMore:!1,volume:.75,muted:!1,storageMessage:"Favourites and recently played stations are saved on this device.",nowPlaying:null,metadataMessage:"Track information unavailable."})),ne(L,11,this),w(this,"audio",null),w(this,"searchController",null),w(this,"searchVersion",0),w(this,"playbackVersion",0),w(this,"metadataVersion",0),w(this,"metadataTimer"),w(this,"offset",0),w(this,"query",{...ce}),w(this,"draft",{...ce}),w(this,"started",!1),w(this,"storageAvailable",!0),w(this,"storageKey","signal-radio-7e970914-v1"),w(this,"onPlaying",()=>{if(!this.audio||this.audio.paused||!this.state.selected||!this.audio.src||this.state.playback!=="loading")return;const e=this.state.selected;this.update({playback:"playing",recent:[e,...this.state.recent.filter(t=>t.id!==e.id)].slice(0,8)}),this.saveLibrary(),this.startMetadata(e)}),w(this,"onWaiting",()=>{this.audio&&!this.audio.paused&&this.state.playback==="playing"&&this.update({playback:"loading"})}),w(this,"onAudioError",()=>{this.audio?.error&&this.state.selected&&(this.state.playback==="loading"||this.state.playback==="playing")&&(this.stopMetadata(),this.update({playback:"error",nowPlaying:null}))})}connectedCallback(){super.connectedCallback(),this.started||this.restoreLibrary(),this.audio||(this.audio=new Audio,this.audio.preload="none",this.audio.volume=this.state.volume,this.audio.addEventListener("playing",this.onPlaying),this.audio.addEventListener("waiting",this.onWaiting),this.audio.addEventListener("error",this.onAudioError)),this.started||(this.started=!0,this.runSearch(this.query,!1))}disconnectedCallback(){super.disconnectedCallback(),this.searchController?.abort(),this.searchVersion++,this.playbackVersion++,this.stopMetadata(),this.audio&&(this.audio.pause(),this.audio.removeAttribute("src"),this.audio.load()),this.started=!1,this.update({playback:this.state.selected?"stopped":"idle"})}update(e){this.state={...this.state,...e}}restoreLibrary(){let e;try{e=localStorage.getItem(this.storageKey)}catch{this.storageAvailable=!1,this.update({storageMessage:"Browser storage is unavailable. Favourites and history last only for this session; export the app to save them on your device."});return}if(e)try{const t=JSON.parse(e);if(!t||typeof t!="object"||Array.isArray(t))throw new Error("Invalid library");const i=t;if(i.version!==1||!Array.isArray(i.favourites)||!Array.isArray(i.recent)||i.recent.length>8)throw new Error("Invalid library");const r=i.favourites.map(ze),n=i.recent.map(ze);if(r.some(s=>s===null)||n.some(s=>s===null))throw new Error("Invalid station");this.update({favourites:r.filter(s=>s!==null),recent:n.filter(s=>s!==null)})}catch{this.storageAvailable=!1,this.update({storageMessage:"Saved station library is invalid and has not been overwritten. This session uses a temporary library."})}}saveLibrary(){if(this.storageAvailable)try{localStorage.setItem(this.storageKey,JSON.stringify({version:1,favourites:this.state.favourites,recent:this.state.recent}))}catch{this.storageAvailable=!1,this.update({storageMessage:"Saving failed. Favourites and history will last only for this session."})}}stopMetadata(){this.metadataVersion++,clearTimeout(this.metadataTimer),this.metadataTimer=void 0}startMetadata(e){if(this.stopMetadata(),e.stream!==_.stream){this.update({nowPlaying:null,metadataMessage:"Live track information is not available for this station."});return}const t=window.vibelite?.nowPlaying;if(!t){this.update({nowPlaying:null,metadataMessage:"Live track information is available in VibeLite preview."});return}const i=this.metadataVersion;this.update({nowPlaying:null,metadataMessage:"Checking live track information\u2026"});const r=async()=>{try{const n=await t("radio-fg-antwerpen");if(i!==this.metadataVersion)return;if(!n||typeof n!="object"||!("title"in n)||n.title!==null&&typeof n.title!="string")throw new Error("Invalid metadata response");this.update({nowPlaying:n.title||null,metadataMessage:"The station did not provide a current title."})}catch{if(i!==this.metadataVersion)return;this.update({nowPlaying:null,metadataMessage:"Live track information is unavailable. Check preview network access and try again."})}i===this.metadataVersion&&(this.metadataTimer=setTimeout(()=>{r()},3e4))};r()}async playStation(e){if(!e.stream||!this.audio)return;if(this.state.selected?.id===e.id&&(this.state.playback==="playing"||this.state.playback==="loading")){this.pause();return}const t=++this.playbackVersion;this.stopMetadata(),this.audio.pause(),this.update({selected:e,playback:"loading",nowPlaying:null}),this.audio.src=e.stream,this.audio.load();try{await this.audio.play()}catch{t===this.playbackVersion&&this.state.selected?.id===e.id&&this.update({playback:"error"})}}pause(){++this.playbackVersion,this.stopMetadata(),this.audio?.pause(),this.update({playback:this.state.selected?"stopped":"idle",nowPlaying:null})}toggleFavourite(e){const t=this.state.favourites.some(i=>i.id===e.id);this.update({favourites:t?this.state.favourites.filter(i=>i.id!==e.id):[e,...this.state.favourites]}),this.saveLibrary()}isFavourite(e){return this.state.favourites.some(t=>t.id===e.id)}async runSearch(e,t){this.searchController?.abort();const i=new AbortController;this.searchController=i;const r=++this.searchVersion,n=t?this.offset:0;t?this.update({loadingMore:!0,directoryMessage:""}):(this.query={...e},this.draft={...e},this.update({directory:"loading",directoryMessage:"",stations:[],hasMore:!1,loadingMore:!1}));try{const s=await lt(e,n,i.signal);if(r!==this.searchVersion)return;this.offset=n+s.length;const c=t?this.state.stations:[],o=new Set(c.map(h=>h.id)),p=s.filter(h=>o.has(h.id)?!1:(o.add(h.id),!0));this.update({stations:[...c,...p],directory:"ready",loadingMore:!1,hasMore:s.length===Ee,directoryMessage:""})}catch{if(r!==this.searchVersion||i.signal.aborted)return;this.update({directory:t?"ready":"error",loadingMore:!1,directoryMessage:"The directory could not be reached. Check the network and try again. VibeLite preview blocks external connections; use a standalone export to connect."})}}searchFromForm(){const e={name:this.draft.name.trim().slice(0,100),tag:this.draft.tag.trim().slice(0,100),country:this.draft.country.trim().slice(0,100)};this.runSearch(e,!1)}chooseGenre(e){const t={name:"",tag:e,country:""};this.runSearch(t,!1),this.scrollToSection("directory")}scrollToSection(e,t){t?.preventDefault(),this.shadowRoot?.getElementById(e)?.scrollIntoView({behavior:"smooth",block:"start"})}changeVolume(e){const t=Number(e.target.value);!this.audio||!Number.isFinite(t)||(this.audio.volume=t,this.audio.muted=!1,this.update({volume:t,muted:!1}))}toggleMute(){this.audio&&(this.audio.muted=!this.audio.muted,this.update({muted:this.audio.muted}))}stationCard(e){const t=this.isFavourite(e),i=this.state.selected?.id===e.id&&(this.state.playback==="playing"||this.state.playback==="loading"),r=[e.country||"Country unavailable",e.language,e.tags.join(" / ")].filter(Boolean).join(" \xB7 ");return f`
      <article class="station-card">
        <div class="station-mark" aria-hidden="true">${e.name.slice(0,2).toUpperCase()}</div>
        <div class="station-content">
          <h3>${e.name}</h3>
          <p class="station-details">${r}</p>
          <div class="station-actions">
            ${e.stream?f`<button class="small-action" type="button" @click=${()=>this.playStation(e)}>${i?"\u2161 Pause":"\u25B6 Listen"}</button>`:f`<span class="unavailable">HTTPS stream unavailable</span>`}
            ${e.homepage?f`<a href="${e.homepage}" target="_blank" rel="noopener noreferrer">Station site ↗</a>`:""}
          </div>
        </div>
        <button class="heart ${t?"active":""}" type="button" aria-label="${t?"Remove":"Add"} ${e.name} ${t?"from":"to"} favourites" aria-pressed="${t}" @click=${()=>this.toggleFavourite(e)}>${t?"\u2665":"\u2661"}</button>
      </article>
    `}playerStatus(){const e=this.state.selected;return this.state.playback==="idle"?f`<strong>Ready when you are</strong>Choose a station to listen.`:this.state.playback==="loading"?f`<strong>Connecting</strong>Trying the live stream…`:this.state.playback==="playing"?f`<strong>Playing live</strong>${this.state.nowPlaying?f`On air: ${this.state.nowPlaying}`:this.state.metadataMessage}`:this.state.playback==="stopped"?f`<strong>Stopped</strong>Press play to reconnect.`:f`<strong>Stream unavailable</strong>The preview blocks external media. In an export, browser, network, codec or location restrictions may also prevent playback. ${e?.homepage?f`<a href="${e.homepage}" target="_blank" rel="noopener noreferrer">Visit station ↗</a>`:""}`}render(){const e=this.state.selected?.id===_.id&&(this.state.playback==="playing"||this.state.playback==="loading"),t=this.state.selected||_,i=this.state.playback==="playing",r=[t.name,t.country,t.language,t.tags.join(" / ")].filter(Boolean).join(" \xB7 "),n=i?this.state.nowPlaying||this.state.metadataMessage:this.state.playback==="loading"?"Connecting to the stream\u2026":this.state.playback==="error"?"The stream could not be played.":this.state.playback==="stopped"?"Playback paused.":"Start listening to see what\u2019s on air.";return f`
      <div class="wrap">
        <header class="topbar">
          <a class="brand" href="#top" @click=${s=>this.scrollToSection("top",s)} aria-label="SIGNAL Radio home">
            <span class="brand-symbol" aria-hidden="true">///</span>
            <span class="brand-name">SIGNAL <span>/ Radio</span></span>
          </a>
          <nav aria-label="Main navigation">
            <a href="#discover" @click=${s=>this.scrollToSection("discover",s)}>Discover</a>
            <a href="#directory" @click=${s=>this.scrollToSection("directory",s)}>Stations</a>
            <a href="#favourites" @click=${s=>this.scrollToSection("favourites",s)}>Favourites</a>
            <a href="#notes" @click=${s=>this.scrollToSection("notes",s)}>Field notes</a>
          </nav>
          <a class="header-feature" href="https://radiofg.be/" target="_blank" rel="noopener noreferrer" aria-label="Radio FG Antwerpen official website">
            <span>Featured</span><strong>Radio FG</strong>
          </a>
        </header>

        <main id="top">
          <section class="hero" aria-labelledby="hero-title">
            <div>
              <div class="eyebrow"><span class="dot"></span> A world of sound, tuned in</div>
              <h1 id="hero-title">Find your<br><em>frequency.</em></h1>
              <p class="hero-copy">Good radio takes you places. Start in Antwerp, then tune into stations from around the world.</p>
              <div class="hero-actions">
                <button class="primary" type="button" data-primary-action @click=${()=>this.playStation(_)}><span aria-hidden="true">${e?"\u2161":"\u25B6"}</span> ${e?"Pause Radio FG":"Listen live to Radio FG"}</button>
                <a class="text-link" href="#directory" @click=${s=>this.scrollToSection("directory",s)}>Explore stations ↗</a>
              </div>
              <div class="hero-caption"><span class="line"></span> Independent listening, wherever you are</div>
            </div>

            <div class="feature-art" aria-label="Featured station: Radio FG Antwerpen">
              <div class="art-top"><span class="art-label">01 / Featured frequency</span><span class="art-number">ANTWERP · BE</span></div>
              <div class="orbit" aria-hidden="true"></div>
              <svg class="wave" viewBox="0 0 600 180" fill="none" aria-hidden="true" preserveAspectRatio="none">
                <path d="M0 90 H72 C90 90 91 75 105 75 S121 105 136 105 S150 54 165 54 S179 125 194 125 S208 28 223 28 S237 151 252 151 S266 10 281 10 S295 170 310 170 S324 32 339 32 S353 137 368 137 S382 50 397 50 S411 119 426 119 S440 68 455 68 S469 102 484 102 S498 90 515 90 H600" stroke="var(--acid)" stroke-width="2"/>
                <path d="M0 90 H600" stroke="var(--acid)" stroke-opacity=".22" stroke-width="1" stroke-dasharray="3 7"/>
              </svg>
              <div class="art-bottom">
                <div><span class="art-label">Dance / Electronic</span><h2>Radio FG<br>Antwerpen</h2><p>Antwerp, Belgium</p></div>
                <button class="round-button ${this.isFavourite(_)?"active":""}" type="button" aria-label="${this.isFavourite(_)?"Remove Radio FG Antwerpen from favourites":"Add Radio FG Antwerpen to favourites"}" aria-pressed="${this.isFavourite(_)}" @click=${()=>this.toggleFavourite(_)}>${this.isFavourite(_)?"\u2665":"\u2661"}</button>
              </div>
            </div>
          </section>

          <section class="on-air" aria-labelledby="on-air-title">
            <div class="signal-art">
              <span class="signal-label">Signal / ${i?"Live":"Standby"}</span>
              <div class="signal-bars ${i?"active":""}" aria-hidden="true">
                ${Array.from({length:15},()=>f`<i></i>`)}
              </div>
              <span class="signal-caption">Decorative visual</span>
            </div>
            <div class="on-air-info">
              <div class="on-air-top"><span class="art-label">On air / Station information</span><span class="on-air-state">${i?"\u25CF Live":"\u25CB Not playing"}</span></div>
              <h2 id="on-air-title">${n}</h2>
              <p class="on-air-station">${r}</p>
              <p class="on-air-note">Live text comes from the station when available and may describe a show rather than a track.</p>
              ${t.homepage?f`<a class="on-air-source" href="${t.homepage}" target="_blank" rel="noopener noreferrer">Visit station website ↗</a>`:""}
            </div>
          </section>

          <section class="discover" id="discover" aria-labelledby="discover-title">
            <div class="section-top">
              <div><p class="kicker">01 / Find your sound</p><h2 id="discover-title">A little more of what you love.</h2></div>
              <p class="section-description">Follow a sound somewhere new. Pick a genre to search the worldwide directory.</p>
            </div>
            <div class="genre-grid">
              ${bt.map((s,c)=>f`<button class="genre-card" type="button" @click=${()=>this.chooseGenre(s)}><span class="index">0${c+1} / GENRE</span><span class="genre-name">${s}<span class="arrow" aria-hidden="true">↗</span></span></button>`)}
            </div>
          </section>

          <section class="directory" id="directory" aria-labelledby="directory-title">
            <div class="section-top directory-header">
              <div><p class="kicker">02 / The station directory</p><h2 id="directory-title">Go a little further.</h2></div>
              <p class="section-description">Search by station, genre or country. Availability varies by station and location.</p>
            </div>
            <form class="search-panel" @submit=${s=>{s.preventDefault(),this.searchFromForm()}}>
              <label class="name-field">Station name
                <input type="search" placeholder="e.g. Radio FG" value="${this.draft.name}" @input=${s=>{this.draft.name=s.target.value}}>
              </label>
              <label>Genre
                <input type="search" placeholder="e.g. techno" value="${this.draft.tag}" @input=${s=>{this.draft.tag=s.target.value}}>
              </label>
              <label>Country
                <input type="search" placeholder="e.g. Belgium" value="${this.draft.country}" @input=${s=>{this.draft.country=s.target.value}}>
              </label>
              <button class="primary search-button" type="button" @click=${()=>this.searchFromForm()}>Search stations ↗</button>
            </form>
            <div class="directory-meta">
              <span>${this.state.directory==="loading"?"SEARCHING THE AIRWAVES\u2026":`${this.state.stations.length} STATIONS SHOWN`}</span>
              <span>Directory data: <a href="https://www.radio-browser.info/" target="_blank" rel="noopener noreferrer">Radio Browser ↗</a></span>
            </div>
            <div aria-live="polite">
              ${this.state.directory==="loading"?f`<div class="notice"><p>Looking for stations. This can take a moment.</p></div>`:""}
              ${this.state.directory==="error"?f`<div class="notice"><p>${this.state.directoryMessage}</p><button class="secondary" type="button" @click=${()=>this.runSearch(this.query,!1)}>Retry directory</button></div>`:""}
              ${this.state.directory==="ready"&&this.state.stations.length===0?f`<div class="notice"><p>No stations found for this search. Try a broader name or genre, or choose another country.</p><button class="secondary" type="button" @click=${()=>this.runSearch(ce,!1)}>Clear search</button></div>`:""}
              ${this.state.stations.length?f`<div class="station-grid">${this.state.stations.map(s=>this.stationCard(s))}</div>`:""}
              ${this.state.directory==="ready"&&this.state.directoryMessage?f`<div class="notice"><p>${this.state.directoryMessage}</p><button class="secondary" type="button" @click=${()=>this.runSearch(this.query,!0)}>Retry loading more</button></div>`:""}
            </div>
            ${this.state.directory==="ready"&&this.state.hasMore&&!this.state.directoryMessage?f`<div class="load-row"><button class="load-more" type="button" ?disabled=${this.state.loadingMore} @click=${()=>this.runSearch(this.query,!0)}>${this.state.loadingMore?"Loading\u2026":"Load more stations \u2193"}</button></div>`:""}
          </section>

          <section class="collection" id="favourites" aria-labelledby="collection-title">
            <div class="section-top">
              <div><p class="kicker">03 / Your corner</p><h2 id="collection-title">Keep the good ones close.</h2></div>
              <p class="section-description">A little space for your favourites and the stations you have actually played.</p>
            </div>
            <div class="collection-columns">
              <div>
                <div class="collection-title"><h3>Favourites</h3><span>${this.state.favourites.length} SAVED</span></div>
                <div class="collection-list">${this.state.favourites.length?this.state.favourites.map(s=>this.stationCard(s)):f`<p class="empty-copy">No favourites yet. Use a heart to add a station here.</p>`}</div>
              </div>
              <div>
                <div class="collection-title"><h3>Recently played</h3><span>${this.state.recent.length} STATIONS</span></div>
                <div class="collection-list">${this.state.recent.length?this.state.recent.map(s=>this.stationCard(s)):f`<p class="empty-copy">Nothing played yet. Stations appear here once their stream starts playing.</p>`}</div>
              </div>
            </div>
            <p class="session-note" role="status">${this.state.storageMessage}</p>
          </section>

          <section class="facts" id="notes" aria-labelledby="facts-title">
            <div class="section-top">
              <div><p class="kicker">04 / Field notes</p><h2 id="facts-title">Did you know?</h2></div>
              <p class="section-description">A few things worth knowing about our featured frequency, straight from Radio FG.</p>
            </div>
            <div class="fact-grid">
              <article class="fact"><span class="fact-number">01 / ON AIR</span><p>Radio FG Antwerpen describes its online service as available 24/7.</p><a class="source-link" href="https://radiofg.be/" target="_blank" rel="noopener noreferrer">Radio FG homepage ↗</a></article>
              <article class="fact"><span class="fact-number">02 / MORE TO EXPLORE</span><p>Radio FG also lists two other streams: FG-Xtra and UNDR.</p><a class="source-link" href="https://radiofg.be/" target="_blank" rel="noopener noreferrer">Explore Radio FG ↗</a></article>
              <article class="fact"><span class="fact-number">03 / THE LINEUP</span><p>The station publishes a programme schedule with dance and electronic shows.</p><a class="source-link" href="https://radiofg.be/programmaschema/" target="_blank" rel="noopener noreferrer">See the schedule ↗</a></article>
            </div>
          </section>

          <footer>
            <div><div class="brand-name">SIGNAL <span>/ Radio</span></div><p>A little closer to the sound.</p></div>
            <div class="footer-links">
              <a href="https://radiofg.be/" target="_blank" rel="noopener noreferrer">Radio FG ↗</a>
              <a href="https://radiofg.be/playlist/" target="_blank" rel="noopener noreferrer">FG playlist ↗</a>
              <a href="https://radiofg.be/programmaschema/" target="_blank" rel="noopener noreferrer">FG schedule ↗</a>
              <a href="https://www.radio-browser.info/" target="_blank" rel="noopener noreferrer">Radio Browser ↗</a>
            </div>
          </footer>
        </main>
      </div>

      <aside class="player" aria-label="Radio player">
        <div class="player-inner">
          <div class="player-station">
            <div class="player-icon" aria-hidden="true">∿</div>
            <div><strong>${this.state.selected?.name||"Your next favourite"}</strong><small>${this.state.selected?this.state.selected.country||"Country unavailable":"Select a station"}</small></div>
          </div>
          <div class="player-center">
            <button class="player-play" type="button" aria-label="${this.state.playback==="playing"||this.state.playback==="loading"?"Pause stream":"Play selected station"}" @click=${()=>this.playStation(this.state.selected||_)}>${this.state.playback==="playing"||this.state.playback==="loading"?"\u2161":"\u25B6"}</button>
            <div id="player-status" class="player-status ${this.state.playback==="error"?"error":""}" role="status" aria-live="polite">${this.playerStatus()}</div>
          </div>
          <div class="volume">
            <button class="mute" type="button" aria-label="${this.state.muted?"Unmute":"Mute"}" aria-pressed="${this.state.muted}" @click=${()=>this.toggleMute()}>${this.state.muted?"Muted":"Volume"}</button>
            <input type="range" min="0" max="1" step="0.05" value="${this.state.volume}" aria-label="Volume" @input=${s=>this.changeVolume(s)}>
          </div>
        </div>
      </aside>
    `}}L=pt(le),de=new WeakMap,Oe(L,4,"state",Ge,O,de),O=Oe(L,0,"AppShell",je,O),w(O,"styles",it`
    :host { display: block; color: var(--ivory); }
    * { box-sizing: border-box; }
    a { color: inherit; text-decoration: none; }
    button, input, select { font: inherit; }
    button { cursor: pointer; }
    button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible {
      outline: 2px solid var(--acid); outline-offset: 4px;
    }
    button:disabled { cursor: not-allowed; opacity: .46; }
    .wrap { width: min(1392px, calc(100% - 96px)); margin: 0 auto; }
    .topbar { height: 91px; border-bottom: 1px solid var(--line); display: flex; align-items: center; gap: 52px; }
    .brand { display: inline-flex; align-items: center; gap: 11px; flex-shrink: 0; }
    .brand-symbol { color: var(--acid); font-size: 30px; line-height: 1; font-weight: 900; letter-spacing: -7px; padding-right: 7px; transform: rotate(-10deg); }
    .brand-name { font-size: 19px; font-weight: 850; letter-spacing: -.07em; white-space: nowrap; }
    .brand-name span { color: var(--muted); font-weight: 400; letter-spacing: -.04em; }
    nav { display: flex; align-items: center; gap: 30px; margin-left: auto; }
    nav a { color: #b7bcb1; font-size: 12px; font-weight: 650; transition: color .2s; }
    nav a:hover { color: var(--acid); }
    .header-feature { display: flex; align-items: center; gap: 10px; padding-left: 26px; border-left: 1px solid var(--line); }
    .header-feature span { color: var(--muted); font: 9px var(--font-mono); letter-spacing: .12em; text-transform: uppercase; }
    .header-feature strong { color: var(--ivory); font-size: 12px; }
    main { padding-bottom: 170px; }
    section { scroll-margin-top: 24px; }
    .hero { display: grid; grid-template-columns: 1fr 1.03fr; gap: 60px; align-items: center; padding: 78px 0 84px; }
    .eyebrow { display: flex; gap: 9px; align-items: center; color: var(--acid); font: 10px var(--font-mono); letter-spacing: .15em; text-transform: uppercase; }
    .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--acid); display: inline-block; flex: none; }
    h1 { font-size: clamp(62px, 7.2vw, 108px); line-height: .91; letter-spacing: -.075em; margin: 27px 0 25px; font-weight: 750; }
    h1 em { font-family: Georgia, serif; font-weight: 400; letter-spacing: -.075em; color: var(--acid); }
    .hero-copy { max-width: 430px; color: #b2b7ac; font-size: 15px; line-height: 1.7; margin: 0; }
    .hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 18px; margin-top: 31px; }
    .primary, .secondary, .small-action, .load-more, .chip {
      border: 0; display: inline-flex; align-items: center; justify-content: center; gap: 10px; font-weight: 700;
    }
    .primary { background: var(--acid); color: var(--acid-ink); padding: 16px 21px; min-height: 52px; font-size: 12px; }
    .primary:hover { background: #d7ff8b; }
    .text-link { font-size: 12px; font-weight: 700; border-bottom: 1px solid #6c7364; padding: 7px 0; }
    .text-link:hover { color: var(--acid); border-color: var(--acid); }
    .hero-caption { margin-top: 61px; display: flex; align-items: center; gap: 12px; color: var(--muted); font: 10px var(--font-mono); letter-spacing: .07em; text-transform: uppercase; }
    .hero-caption .line { width: 40px; height: 1px; background: #6a7163; }
    .feature-art { min-height: 420px; position: relative; overflow: hidden; background: #202f21; border: 1px solid #465d42; display: flex; flex-direction: column; justify-content: space-between; padding: 27px; }
    .feature-art::before { content: ''; position: absolute; inset: 0; opacity: .35; background-image: linear-gradient(#b2d88724 1px, transparent 1px), linear-gradient(90deg, #b2d88724 1px, transparent 1px); background-size: 36px 36px; }
    .art-top, .art-bottom { position: relative; z-index: 1; display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }
    .art-label { color: var(--acid); font: 10px var(--font-mono); letter-spacing: .14em; text-transform: uppercase; }
    .art-number { color: #b4c6a9; font: 10px var(--font-mono); letter-spacing: .12em; }
    .orbit { position: absolute; width: min(72%, 370px); aspect-ratio: 1; border-radius: 50%; left: 50%; top: 47%; transform: translate(-50%, -50%); border: 1px solid #c7f36b55; box-shadow: 0 0 0 24px #c7f36b08, 0 0 0 25px #c7f36b22, 0 0 0 52px #c7f36b05, 0 0 0 53px #c7f36b18, inset 0 0 85px #6b9b3040; }
    .orbit::before, .orbit::after { content: ''; position: absolute; border: 1px solid #c7f36b2d; border-radius: 50%; inset: 15%; }
    .orbit::after { inset: 32%; border-color: #c7f36b50; }
    .wave { position: absolute; width: 90%; height: 48%; left: 5%; top: 24%; overflow: visible; }
    .art-bottom { align-items: end; }
    .art-bottom h2 { font-size: clamp(29px, 3vw, 45px); letter-spacing: -.065em; line-height: .96; margin: 10px 0 8px; max-width: 240px; }
    .art-bottom p { color: #cad9c2; margin: 0; font-size: 11px; }
    .round-button { width: 46px; height: 46px; flex: none; display: grid; place-items: center; border: 1px solid #b4c6a9; border-radius: 50%; background: #202f21bb; color: var(--ivory); font-size: 21px; }
    .round-button:hover, .round-button.active { color: var(--acid); border-color: var(--acid); }
    .on-air { display: grid; grid-template-columns: minmax(180px, .7fr) minmax(0, 1.3fr); gap: 1px; border: 1px solid var(--line); background: var(--line); margin-bottom: 70px; }
    .signal-art { position: relative; min-height: 208px; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; padding: 21px; background: var(--panel-raised); }
    .signal-art::before { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at 50% 80%, #a1e47c25, transparent 70%); }
    .signal-label, .signal-caption { position: relative; color: var(--muted); font: 9px var(--font-mono); letter-spacing: .12em; text-transform: uppercase; }
    .signal-bars { position: relative; display: flex; align-items: center; justify-content: center; gap: 5px; height: 92px; }
    .signal-bars i { width: 6px; height: 42%; background: var(--acid); opacity: .8; transform-origin: center; }
    .signal-bars i:nth-child(3n) { height: 86%; }
    .signal-bars i:nth-child(4n) { height: 60%; }
    .signal-bars i:nth-child(5n) { height: 26%; }
    .signal-bars.active i { animation: signal-pulse 1.2s ease-in-out infinite alternate; }
    .signal-bars.active i:nth-child(2n) { animation-delay: -.55s; }
    .signal-bars.active i:nth-child(3n) { animation-delay: -.9s; }
    @keyframes signal-pulse { from { transform: scaleY(.35); opacity: .45; } to { transform: scaleY(1); opacity: 1; } }
    .on-air-info { min-width: 0; padding: 23px 27px; background: var(--panel); display: flex; flex-direction: column; align-items: flex-start; }
    .on-air-top { width: 100%; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; }
    .on-air-state { color: var(--acid); font: 10px var(--font-mono); letter-spacing: .1em; text-transform: uppercase; }
    .on-air-info h2 { font-size: clamp(24px, 2.8vw, 37px); line-height: 1.1; letter-spacing: -.05em; margin: 18px 0 10px; overflow-wrap: anywhere; }
    .on-air-station, .on-air-note { color: var(--muted); font-size: 11px; line-height: 1.55; margin: 0; overflow-wrap: anywhere; }
    .on-air-note { margin-top: 12px; }
    .on-air-source { margin-top: auto; padding-top: 17px; color: var(--ivory); font-size: 11px; text-decoration: underline; text-underline-offset: 3px; }
    .section-top { display: flex; align-items: end; justify-content: space-between; gap: 20px; margin-bottom: 24px; }
    .kicker { color: var(--acid); font: 10px var(--font-mono); letter-spacing: .14em; text-transform: uppercase; margin: 0 0 13px; }
    .section-top h2, .section-heading { font-size: clamp(32px, 3.2vw, 47px); letter-spacing: -.065em; line-height: 1; margin: 0; }
    .section-description { max-width: 340px; color: var(--muted); font-size: 12px; line-height: 1.6; margin: 0; }
    .discover { border-top: 1px solid var(--line); padding: 50px 0 69px; }
    .genre-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; }
    .genre-card { min-width: 0; height: 112px; padding: 16px; border: 1px solid var(--line); background: #1d2b1d; color: var(--ivory); text-align: left; display: flex; flex-direction: column; justify-content: space-between; transition: border-color .2s, background .2s; }
    .genre-card:nth-child(2n) { background: #233323; }
    .genre-card:nth-child(3n) { background: #293529; }
    .genre-card:hover { border-color: var(--acid); background: #344b2e; }
    .genre-card .index { color: #b4c6a9; font: 9px var(--font-mono); }
    .genre-card .genre-name { display: flex; align-items: center; justify-content: space-between; gap: 5px; font-size: 14px; font-weight: 700; }
    .genre-card .arrow { color: var(--acid); font-size: 17px; }
    .directory { border-top: 1px solid var(--line); padding: 53px 0 72px; }
    .directory-header { margin-bottom: 29px; }
    .search-panel { padding: 21px; background: var(--panel); border: 1px solid var(--line); display: grid; grid-template-columns: 1.4fr 1fr 1fr auto; gap: 12px; align-items: end; }
    label { display: block; color: #c8d4c2; font: 10px var(--font-mono); letter-spacing: .05em; }
    input[type="search"], select { width: 100%; height: 44px; margin-top: 9px; padding: 0 12px; border: 1px solid #4b6048; border-radius: 0; background: var(--ink); color: var(--ivory); font: 12px var(--font-sans); }
    input::placeholder { color: #94a68c; }
    select { cursor: pointer; }
    .search-button { height: 44px; min-width: 116px; padding: 0 20px; }
    .directory-meta { display: flex; justify-content: space-between; align-items: center; gap: 15px; margin: 21px 0 14px; color: var(--muted); font: 10px var(--font-mono); line-height: 1.5; }
    .directory-meta a, .source-link { color: var(--ivory); text-decoration: underline; text-decoration-color: #78816e; text-underline-offset: 3px; }
    .station-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
    .station-card { min-width: 0; min-height: 145px; padding: 18px; border: 1px solid var(--line); background: var(--panel); display: flex; gap: 14px; }
    .station-mark { width: 47px; height: 47px; flex: none; display: grid; place-items: center; color: var(--acid); background: #30452d; font: 700 16px var(--font-mono); }
    .station-content { min-width: 0; flex: 1; display: flex; flex-direction: column; align-items: flex-start; }
    .station-content h3 { font-size: 14px; line-height: 1.25; margin: 1px 0 7px; overflow-wrap: anywhere; }
    .station-details { color: var(--muted); font-size: 11px; line-height: 1.45; margin: 0 0 12px; overflow-wrap: anywhere; }
    .station-actions { margin-top: auto; display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
    .small-action { color: var(--acid); padding: 0; background: none; font-size: 11px; text-align: left; }
    .small-action:hover, .station-actions a:hover { color: #d7ff8b; }
    .station-actions a { color: #c0c6ba; font-size: 10px; text-decoration: underline; text-underline-offset: 3px; }
    .heart { flex: none; align-self: flex-start; background: none; border: 0; padding: 0 2px; color: #a4ae9a; font-size: 22px; line-height: 1; }
    .heart.active, .heart:hover { color: var(--acid); }
    .unavailable { color: #c2ad9e; font-size: 10px; line-height: 1.4; }
    .notice { border: 1px solid var(--line); background: var(--panel); padding: 24px; color: #c8d4c2; font-size: 13px; line-height: 1.6; }
    .notice p { margin: 0 0 12px; }
    .notice p:last-child { margin-bottom: 0; }
    .load-row { text-align: center; margin-top: 22px; }
    .load-more, .secondary { color: var(--ivory); border: 1px solid #596253; background: transparent; padding: 12px 19px; font-size: 11px; }
    .load-more:hover, .secondary:hover { border-color: var(--acid); color: var(--acid); }
    .collection { border-top: 1px solid var(--line); padding: 53px 0 66px; }
    .collection-columns { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
    .collection-title { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 14px; border-bottom: 1px solid var(--line); }
    .collection-title h3 { font-size: 15px; margin: 0; }
    .collection-title span { color: var(--muted); font: 10px var(--font-mono); }
    .collection-list .station-card { min-height: 100px; border: 0; border-bottom: 1px solid var(--line); padding: 17px 0; background: none; }
    .collection-list .station-mark { width: 40px; height: 40px; }
    .empty-copy { color: var(--muted); font-size: 12px; line-height: 1.6; padding: 13px 0; }
    .session-note { color: #a9b0a1; font-size: 11px; line-height: 1.6; margin: 20px 0 0; }
    .facts { border-top: 1px solid var(--line); padding: 52px 0 70px; }
    .fact-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
    .fact { min-height: 190px; background: var(--panel-raised); padding: 23px; display: flex; flex-direction: column; }
    .fact-number { color: var(--acid); font: 10px var(--font-mono); }
    .fact p { font-size: 17px; line-height: 1.35; letter-spacing: -.025em; max-width: 300px; margin: 21px 0; }
    .fact a { margin-top: auto; align-self: flex-start; font-size: 10px; }
    footer { border-top: 1px solid var(--line); padding: 27px 0 35px; display: flex; justify-content: space-between; align-items: center; gap: 20px; }
    footer p { margin: 0; color: var(--muted); font-size: 11px; }
    .footer-links { display: flex; flex-wrap: wrap; gap: 17px; }
    .footer-links a { color: #bdc3b6; font-size: 10px; }
    .footer-links a:hover { color: var(--acid); }
    .player { position: fixed; z-index: 10; bottom: 0; left: 0; right: 0; background: #0e150d; border-top: 1px solid #4b6048; box-shadow: 0 -12px 45px #0005; }
    .player-inner { width: min(1392px, calc(100% - 96px)); min-height: 90px; margin: auto; display: grid; grid-template-columns: minmax(210px, 1fr) minmax(250px, 1.3fr) minmax(150px, .7fr); gap: 25px; align-items: center; }
    .player-station { display: flex; align-items: center; min-width: 0; gap: 12px; }
    .player-icon { width: 45px; height: 45px; background: var(--acid); color: var(--acid-ink); display: grid; place-items: center; font-size: 21px; flex: none; }
    .player-station strong { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; }
    .player-station small { display: block; color: var(--muted); margin-top: 5px; font: 9px var(--font-mono); text-transform: uppercase; letter-spacing: .05em; }
    .player-center { display: flex; align-items: center; gap: 15px; min-width: 0; }
    .player-play { width: 42px; height: 42px; border-radius: 50%; background: var(--ivory); border: 0; color: var(--ink); flex: none; font-size: 14px; }
    .player-play:hover { background: var(--acid); }
    .player-status { min-width: 0; overflow-wrap: anywhere; color: #b8c0b2; font-size: 10px; line-height: 1.4; }
    .player-status strong { color: var(--acid); display: block; font: 10px var(--font-mono); text-transform: uppercase; letter-spacing: .06em; margin-bottom: 3px; }
    .player-status.error strong { color: var(--danger); }
    .player-status a { text-decoration: underline; text-underline-offset: 2px; }
    .volume { display: flex; justify-content: flex-end; gap: 10px; align-items: center; }
    .mute { border: 0; background: none; color: var(--ivory); padding: 6px; font-size: 11px; }
    input[type="range"] { width: 90px; accent-color: var(--acid); cursor: pointer; }
    @media (max-width: 950px) {
      .wrap, .player-inner { width: calc(100% - 48px); }
      .topbar { gap: 20px; }
      nav { gap: 17px; }
      .hero { gap: 30px; padding-top: 55px; }
      .feature-art { min-height: 360px; }
      .genre-grid { grid-template-columns: repeat(3, 1fr); }
      .station-grid { grid-template-columns: repeat(2, 1fr); }
      .search-panel { grid-template-columns: 1fr 1fr; }
      .player-inner { grid-template-columns: 1fr 1.3fr auto; gap: 15px; }
    }
    @media (max-width: 600px) {
      .wrap, .player-inner { width: calc(100% - 32px); }
      .topbar { height: auto; min-height: 74px; flex-wrap: wrap; gap: 0; padding-top: 17px; }
      .brand-name { font-size: 18px; }
      .header-feature { margin-left: auto; padding-left: 13px; }
      .header-feature span { font-size: 8px; }
      nav { order: 3; width: 100%; margin: 16px 0 0; padding: 0 0 14px; justify-content: space-between; gap: 8px; }
      nav a { font-size: 10px; }
      main { padding-bottom: 210px; }
      .hero { grid-template-columns: 1fr; gap: 28px; padding: 48px 0 51px; }
      h1 { font-size: clamp(58px, 15vw, 76px); margin: 22px 0; }
      .hero-copy { font-size: 14px; }
      .hero-caption { margin-top: 32px; }
      .feature-art { min-height: 330px; padding: 20px; }
      .on-air { grid-template-columns: 1fr; margin-bottom: 49px; }
      .signal-art { min-height: 145px; padding: 16px; }
      .signal-bars { height: 60px; }
      .on-air-info { padding: 20px; }
      .section-top { align-items: flex-start; flex-direction: column; gap: 12px; }
      .discover, .directory, .collection, .facts { padding: 42px 0 49px; }
      .genre-grid { grid-template-columns: repeat(2, 1fr); }
      .genre-card { height: 96px; }
      .search-panel { grid-template-columns: 1fr 1fr; padding: 14px; }
      .search-panel .name-field { grid-column: 1 / -1; }
      .search-button { grid-column: 1 / -1; }
      .directory-meta { align-items: flex-start; flex-direction: column; gap: 5px; }
      .station-grid, .collection-columns, .fact-grid { grid-template-columns: 1fr; }
      .station-card { min-height: 125px; }
      .collection-columns { gap: 27px; }
      .fact { min-height: 155px; }
      footer { align-items: flex-start; flex-direction: column; }
      .player-inner { min-height: 0; padding: 10px 0 12px; grid-template-columns: 1fr auto; gap: 8px 12px; }
      .player-station { grid-column: 1; }
      .player-icon { width: 34px; height: 34px; font-size: 16px; }
      .player-station small { margin-top: 3px; }
      .player-center { grid-column: 1 / -1; grid-row: 2; gap: 10px; }
      .player-play { width: 37px; height: 37px; }
      .player-status { font-size: 10px; }
      .volume { grid-column: 2; grid-row: 1; gap: 2px; }
      input[type="range"] { width: 52px; }
      .mute { font-size: 10px; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { transition-duration: .01ms !important; animation-duration: .01ms !important; }
      .signal-bars.active i { animation: none; }
    }
  `),ne(L,1,O);export{O as AppShell};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
