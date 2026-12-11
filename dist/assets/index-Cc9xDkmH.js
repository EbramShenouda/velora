(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const d of c.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function n(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(o){if(o.ep)return;o.ep=!0;const c=n(o);fetch(o.href,c)}})();function Sg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Fu={exports:{}},Qa={},Ou={exports:{}},_t={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nm;function nv(){if(nm)return _t;nm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.provider"),d=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),y=Symbol.iterator;function S(D){return D===null||typeof D!="object"?null:(D=y&&D[y]||D["@@iterator"],typeof D=="function"?D:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,w={};function _(D,H,q){this.props=D,this.context=H,this.refs=w,this.updater=q||b}_.prototype.isReactComponent={},_.prototype.setState=function(D,H){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,H,"setState")},_.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function x(){}x.prototype=_.prototype;function P(D,H,q){this.props=D,this.context=H,this.refs=w,this.updater=q||b}var U=P.prototype=new x;U.constructor=P,M(U,_.prototype),U.isPureReactComponent=!0;var N=Array.isArray,V=Object.prototype.hasOwnProperty,z={current:null},I={key:!0,ref:!0,__self:!0,__source:!0};function B(D,H,q){var k,J={},ge=null,xe=null;if(H!=null)for(k in H.ref!==void 0&&(xe=H.ref),H.key!==void 0&&(ge=""+H.key),H)V.call(H,k)&&!I.hasOwnProperty(k)&&(J[k]=H[k]);var Ce=arguments.length-2;if(Ce===1)J.children=q;else if(1<Ce){for(var je=Array(Ce),Ge=0;Ge<Ce;Ge++)je[Ge]=arguments[Ge+2];J.children=je}if(D&&D.defaultProps)for(k in Ce=D.defaultProps,Ce)J[k]===void 0&&(J[k]=Ce[k]);return{$$typeof:s,type:D,key:ge,ref:xe,props:J,_owner:z.current}}function R(D,H){return{$$typeof:s,type:D.type,key:H,ref:D.ref,props:D.props,_owner:D._owner}}function C(D){return typeof D=="object"&&D!==null&&D.$$typeof===s}function O(D){var H={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(q){return H[q]})}var Z=/\/+/g;function Y(D,H){return typeof D=="object"&&D!==null&&D.key!=null?O(""+D.key):H.toString(36)}function ue(D,H,q,k,J){var ge=typeof D;(ge==="undefined"||ge==="boolean")&&(D=null);var xe=!1;if(D===null)xe=!0;else switch(ge){case"string":case"number":xe=!0;break;case"object":switch(D.$$typeof){case s:case e:xe=!0}}if(xe)return xe=D,J=J(xe),D=k===""?"."+Y(xe,0):k,N(J)?(q="",D!=null&&(q=D.replace(Z,"$&/")+"/"),ue(J,H,q,"",function(Ge){return Ge})):J!=null&&(C(J)&&(J=R(J,q+(!J.key||xe&&xe.key===J.key?"":(""+J.key).replace(Z,"$&/")+"/")+D)),H.push(J)),1;if(xe=0,k=k===""?".":k+":",N(D))for(var Ce=0;Ce<D.length;Ce++){ge=D[Ce];var je=k+Y(ge,Ce);xe+=ue(ge,H,q,je,J)}else if(je=S(D),typeof je=="function")for(D=je.call(D),Ce=0;!(ge=D.next()).done;)ge=ge.value,je=k+Y(ge,Ce++),xe+=ue(ge,H,q,je,J);else if(ge==="object")throw H=String(D),Error("Objects are not valid as a React child (found: "+(H==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":H)+"). If you meant to render a collection of children, use an array instead.");return xe}function me(D,H,q){if(D==null)return D;var k=[],J=0;return ue(D,k,"","",function(ge){return H.call(q,ge,J++)}),k}function oe(D){if(D._status===-1){var H=D._result;H=H(),H.then(function(q){(D._status===0||D._status===-1)&&(D._status=1,D._result=q)},function(q){(D._status===0||D._status===-1)&&(D._status=2,D._result=q)}),D._status===-1&&(D._status=0,D._result=H)}if(D._status===1)return D._result.default;throw D._result}var fe={current:null},j={transition:null},pe={ReactCurrentDispatcher:fe,ReactCurrentBatchConfig:j,ReactCurrentOwner:z};function se(){throw Error("act(...) is not supported in production builds of React.")}return _t.Children={map:me,forEach:function(D,H,q){me(D,function(){H.apply(this,arguments)},q)},count:function(D){var H=0;return me(D,function(){H++}),H},toArray:function(D){return me(D,function(H){return H})||[]},only:function(D){if(!C(D))throw Error("React.Children.only expected to receive a single React element child.");return D}},_t.Component=_,_t.Fragment=n,_t.Profiler=o,_t.PureComponent=P,_t.StrictMode=r,_t.Suspense=p,_t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=pe,_t.act=se,_t.cloneElement=function(D,H,q){if(D==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+D+".");var k=M({},D.props),J=D.key,ge=D.ref,xe=D._owner;if(H!=null){if(H.ref!==void 0&&(ge=H.ref,xe=z.current),H.key!==void 0&&(J=""+H.key),D.type&&D.type.defaultProps)var Ce=D.type.defaultProps;for(je in H)V.call(H,je)&&!I.hasOwnProperty(je)&&(k[je]=H[je]===void 0&&Ce!==void 0?Ce[je]:H[je])}var je=arguments.length-2;if(je===1)k.children=q;else if(1<je){Ce=Array(je);for(var Ge=0;Ge<je;Ge++)Ce[Ge]=arguments[Ge+2];k.children=Ce}return{$$typeof:s,type:D.type,key:J,ref:ge,props:k,_owner:xe}},_t.createContext=function(D){return D={$$typeof:d,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},D.Provider={$$typeof:c,_context:D},D.Consumer=D},_t.createElement=B,_t.createFactory=function(D){var H=B.bind(null,D);return H.type=D,H},_t.createRef=function(){return{current:null}},_t.forwardRef=function(D){return{$$typeof:f,render:D}},_t.isValidElement=C,_t.lazy=function(D){return{$$typeof:v,_payload:{_status:-1,_result:D},_init:oe}},_t.memo=function(D,H){return{$$typeof:g,type:D,compare:H===void 0?null:H}},_t.startTransition=function(D){var H=j.transition;j.transition={};try{D()}finally{j.transition=H}},_t.unstable_act=se,_t.useCallback=function(D,H){return fe.current.useCallback(D,H)},_t.useContext=function(D){return fe.current.useContext(D)},_t.useDebugValue=function(){},_t.useDeferredValue=function(D){return fe.current.useDeferredValue(D)},_t.useEffect=function(D,H){return fe.current.useEffect(D,H)},_t.useId=function(){return fe.current.useId()},_t.useImperativeHandle=function(D,H,q){return fe.current.useImperativeHandle(D,H,q)},_t.useInsertionEffect=function(D,H){return fe.current.useInsertionEffect(D,H)},_t.useLayoutEffect=function(D,H){return fe.current.useLayoutEffect(D,H)},_t.useMemo=function(D,H){return fe.current.useMemo(D,H)},_t.useReducer=function(D,H,q){return fe.current.useReducer(D,H,q)},_t.useRef=function(D){return fe.current.useRef(D)},_t.useState=function(D){return fe.current.useState(D)},_t.useSyncExternalStore=function(D,H,q){return fe.current.useSyncExternalStore(D,H,q)},_t.useTransition=function(){return fe.current.useTransition()},_t.version="18.3.1",_t}var im;function _f(){return im||(im=1,Ou.exports=nv()),Ou.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rm;function iv(){if(rm)return Qa;rm=1;var s=_f(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,c={key:!0,ref:!0,__self:!0,__source:!0};function d(f,p,g){var v,y={},S=null,b=null;g!==void 0&&(S=""+g),p.key!==void 0&&(S=""+p.key),p.ref!==void 0&&(b=p.ref);for(v in p)r.call(p,v)&&!c.hasOwnProperty(v)&&(y[v]=p[v]);if(f&&f.defaultProps)for(v in p=f.defaultProps,p)y[v]===void 0&&(y[v]=p[v]);return{$$typeof:e,type:f,key:S,ref:b,props:y,_owner:o.current}}return Qa.Fragment=n,Qa.jsx=d,Qa.jsxs=d,Qa}var sm;function rv(){return sm||(sm=1,Fu.exports=iv()),Fu.exports}var l=rv(),ae=_f();const bg=Sg(ae);var gl={},zu={exports:{}},Un={},ju={exports:{}},Bu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var am;function sv(){return am||(am=1,(function(s){function e(j,pe){var se=j.length;j.push(pe);e:for(;0<se;){var D=se-1>>>1,H=j[D];if(0<o(H,pe))j[D]=pe,j[se]=H,se=D;else break e}}function n(j){return j.length===0?null:j[0]}function r(j){if(j.length===0)return null;var pe=j[0],se=j.pop();if(se!==pe){j[0]=se;e:for(var D=0,H=j.length,q=H>>>1;D<q;){var k=2*(D+1)-1,J=j[k],ge=k+1,xe=j[ge];if(0>o(J,se))ge<H&&0>o(xe,J)?(j[D]=xe,j[ge]=se,D=ge):(j[D]=J,j[k]=se,D=k);else if(ge<H&&0>o(xe,se))j[D]=xe,j[ge]=se,D=ge;else break e}}return pe}function o(j,pe){var se=j.sortIndex-pe.sortIndex;return se!==0?se:j.id-pe.id}if(typeof performance=="object"&&typeof performance.now=="function"){var c=performance;s.unstable_now=function(){return c.now()}}else{var d=Date,f=d.now();s.unstable_now=function(){return d.now()-f}}var p=[],g=[],v=1,y=null,S=3,b=!1,M=!1,w=!1,_=typeof setTimeout=="function"?setTimeout:null,x=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function U(j){for(var pe=n(g);pe!==null;){if(pe.callback===null)r(g);else if(pe.startTime<=j)r(g),pe.sortIndex=pe.expirationTime,e(p,pe);else break;pe=n(g)}}function N(j){if(w=!1,U(j),!M)if(n(p)!==null)M=!0,oe(V);else{var pe=n(g);pe!==null&&fe(N,pe.startTime-j)}}function V(j,pe){M=!1,w&&(w=!1,x(B),B=-1),b=!0;var se=S;try{for(U(pe),y=n(p);y!==null&&(!(y.expirationTime>pe)||j&&!O());){var D=y.callback;if(typeof D=="function"){y.callback=null,S=y.priorityLevel;var H=D(y.expirationTime<=pe);pe=s.unstable_now(),typeof H=="function"?y.callback=H:y===n(p)&&r(p),U(pe)}else r(p);y=n(p)}if(y!==null)var q=!0;else{var k=n(g);k!==null&&fe(N,k.startTime-pe),q=!1}return q}finally{y=null,S=se,b=!1}}var z=!1,I=null,B=-1,R=5,C=-1;function O(){return!(s.unstable_now()-C<R)}function Z(){if(I!==null){var j=s.unstable_now();C=j;var pe=!0;try{pe=I(!0,j)}finally{pe?Y():(z=!1,I=null)}}else z=!1}var Y;if(typeof P=="function")Y=function(){P(Z)};else if(typeof MessageChannel<"u"){var ue=new MessageChannel,me=ue.port2;ue.port1.onmessage=Z,Y=function(){me.postMessage(null)}}else Y=function(){_(Z,0)};function oe(j){I=j,z||(z=!0,Y())}function fe(j,pe){B=_(function(){j(s.unstable_now())},pe)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(j){j.callback=null},s.unstable_continueExecution=function(){M||b||(M=!0,oe(V))},s.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<j?Math.floor(1e3/j):5},s.unstable_getCurrentPriorityLevel=function(){return S},s.unstable_getFirstCallbackNode=function(){return n(p)},s.unstable_next=function(j){switch(S){case 1:case 2:case 3:var pe=3;break;default:pe=S}var se=S;S=pe;try{return j()}finally{S=se}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(j,pe){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var se=S;S=j;try{return pe()}finally{S=se}},s.unstable_scheduleCallback=function(j,pe,se){var D=s.unstable_now();switch(typeof se=="object"&&se!==null?(se=se.delay,se=typeof se=="number"&&0<se?D+se:D):se=D,j){case 1:var H=-1;break;case 2:H=250;break;case 5:H=1073741823;break;case 4:H=1e4;break;default:H=5e3}return H=se+H,j={id:v++,callback:pe,priorityLevel:j,startTime:se,expirationTime:H,sortIndex:-1},se>D?(j.sortIndex=se,e(g,j),n(p)===null&&j===n(g)&&(w?(x(B),B=-1):w=!0,fe(N,se-D))):(j.sortIndex=H,e(p,j),M||b||(M=!0,oe(V))),j},s.unstable_shouldYield=O,s.unstable_wrapCallback=function(j){var pe=S;return function(){var se=S;S=pe;try{return j.apply(this,arguments)}finally{S=se}}}})(Bu)),Bu}var om;function av(){return om||(om=1,ju.exports=sv()),ju.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lm;function ov(){if(lm)return Un;lm=1;var s=_f(),e=av();function n(t){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+t,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function c(t,i){d(t,i),d(t+"Capture",i)}function d(t,i){for(o[t]=i,t=0;t<i.length;t++)r.add(i[t])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,g=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},y={};function S(t){return p.call(y,t)?!0:p.call(v,t)?!1:g.test(t)?y[t]=!0:(v[t]=!0,!1)}function b(t,i,a,u){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:a!==null?!a.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function M(t,i,a,u){if(i===null||typeof i>"u"||b(t,i,a,u))return!0;if(u)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(t,i,a,u,h,m,E){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=h,this.mustUseProperty=a,this.propertyName=t,this.type=i,this.sanitizeURL=m,this.removeEmptyString=E}var _={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){_[t]=new w(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var i=t[0];_[i]=new w(i,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){_[t]=new w(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){_[t]=new w(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){_[t]=new w(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){_[t]=new w(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){_[t]=new w(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){_[t]=new w(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){_[t]=new w(t,5,!1,t.toLowerCase(),null,!1,!1)});var x=/[\-:]([a-z])/g;function P(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var i=t.replace(x,P);_[i]=new w(i,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var i=t.replace(x,P);_[i]=new w(i,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var i=t.replace(x,P);_[i]=new w(i,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){_[t]=new w(t,1,!1,t.toLowerCase(),null,!1,!1)}),_.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){_[t]=new w(t,1,!1,t.toLowerCase(),null,!0,!0)});function U(t,i,a,u){var h=_.hasOwnProperty(i)?_[i]:null;(h!==null?h.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,a,h,u)&&(a=null),u||h===null?S(i)&&(a===null?t.removeAttribute(i):t.setAttribute(i,""+a)):h.mustUseProperty?t[h.propertyName]=a===null?h.type===3?!1:"":a:(i=h.attributeName,u=h.attributeNamespace,a===null?t.removeAttribute(i):(h=h.type,a=h===3||h===4&&a===!0?"":""+a,u?t.setAttributeNS(u,i,a):t.setAttribute(i,a))))}var N=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,V=Symbol.for("react.element"),z=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),B=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),O=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),Y=Symbol.for("react.suspense"),ue=Symbol.for("react.suspense_list"),me=Symbol.for("react.memo"),oe=Symbol.for("react.lazy"),fe=Symbol.for("react.offscreen"),j=Symbol.iterator;function pe(t){return t===null||typeof t!="object"?null:(t=j&&t[j]||t["@@iterator"],typeof t=="function"?t:null)}var se=Object.assign,D;function H(t){if(D===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);D=i&&i[1]||""}return`
`+D+t}var q=!1;function k(t,i){if(!t||q)return"";q=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(de){var u=de}Reflect.construct(t,[],i)}else{try{i.call()}catch(de){u=de}t.call(i.prototype)}else{try{throw Error()}catch(de){u=de}t()}}catch(de){if(de&&u&&typeof de.stack=="string"){for(var h=de.stack.split(`
`),m=u.stack.split(`
`),E=h.length-1,F=m.length-1;1<=E&&0<=F&&h[E]!==m[F];)F--;for(;1<=E&&0<=F;E--,F--)if(h[E]!==m[F]){if(E!==1||F!==1)do if(E--,F--,0>F||h[E]!==m[F]){var W=`
`+h[E].replace(" at new "," at ");return t.displayName&&W.includes("<anonymous>")&&(W=W.replace("<anonymous>",t.displayName)),W}while(1<=E&&0<=F);break}}}finally{q=!1,Error.prepareStackTrace=a}return(t=t?t.displayName||t.name:"")?H(t):""}function J(t){switch(t.tag){case 5:return H(t.type);case 16:return H("Lazy");case 13:return H("Suspense");case 19:return H("SuspenseList");case 0:case 2:case 15:return t=k(t.type,!1),t;case 11:return t=k(t.type.render,!1),t;case 1:return t=k(t.type,!0),t;default:return""}}function ge(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case I:return"Fragment";case z:return"Portal";case R:return"Profiler";case B:return"StrictMode";case Y:return"Suspense";case ue:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case O:return(t.displayName||"Context")+".Consumer";case C:return(t._context.displayName||"Context")+".Provider";case Z:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case me:return i=t.displayName||null,i!==null?i:ge(t.type)||"Memo";case oe:i=t._payload,t=t._init;try{return ge(t(i))}catch{}}return null}function xe(t){var i=t.type;switch(t.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=i.render,t=t.displayName||t.name||"",i.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ge(i);case 8:return i===B?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Ce(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function je(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ge(t){var i=je(t)?"checked":"value",a=Object.getOwnPropertyDescriptor(t.constructor.prototype,i),u=""+t[i];if(!t.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var h=a.get,m=a.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return h.call(this)},set:function(E){u=""+E,m.call(this,E)}}),Object.defineProperty(t,i,{enumerable:a.enumerable}),{getValue:function(){return u},setValue:function(E){u=""+E},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function ft(t){t._valueTracker||(t._valueTracker=Ge(t))}function Mt(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var a=i.getValue(),u="";return t&&(u=je(t)?t.checked?"true":"false":t.value),t=u,t!==a?(i.setValue(t),!0):!1}function ct(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function G(t,i){var a=i.checked;return se({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??t._wrapperState.initialChecked})}function It(t,i){var a=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;a=Ce(i.value!=null?i.value:a),t._wrapperState={initialChecked:u,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function ut(t,i){i=i.checked,i!=null&&U(t,"checked",i,!1)}function gt(t,i){ut(t,i);var a=Ce(i.value),u=i.type;if(a!=null)u==="number"?(a===0&&t.value===""||t.value!=a)&&(t.value=""+a):t.value!==""+a&&(t.value=""+a);else if(u==="submit"||u==="reset"){t.removeAttribute("value");return}i.hasOwnProperty("value")?Tt(t,i.type,a):i.hasOwnProperty("defaultValue")&&Tt(t,i.type,Ce(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(t.defaultChecked=!!i.defaultChecked)}function Ye(t,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+t._wrapperState.initialValue,a||i===t.value||(t.value=i),t.defaultValue=i}a=t.name,a!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,a!==""&&(t.name=a)}function Tt(t,i,a){(i!=="number"||ct(t.ownerDocument)!==t)&&(a==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+a&&(t.defaultValue=""+a))}var We=Array.isArray;function L(t,i,a,u){if(t=t.options,i){i={};for(var h=0;h<a.length;h++)i["$"+a[h]]=!0;for(a=0;a<t.length;a++)h=i.hasOwnProperty("$"+t[a].value),t[a].selected!==h&&(t[a].selected=h),h&&u&&(t[a].defaultSelected=!0)}else{for(a=""+Ce(a),i=null,h=0;h<t.length;h++){if(t[h].value===a){t[h].selected=!0,u&&(t[h].defaultSelected=!0);return}i!==null||t[h].disabled||(i=t[h])}i!==null&&(i.selected=!0)}}function T(t,i){if(i.dangerouslySetInnerHTML!=null)throw Error(n(91));return se({},i,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function ie(t,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(n(92));if(We(a)){if(1<a.length)throw Error(n(93));a=a[0]}i=a}i==null&&(i=""),a=i}t._wrapperState={initialValue:Ce(a)}}function ye(t,i){var a=Ce(i.value),u=Ce(i.defaultValue);a!=null&&(a=""+a,a!==t.value&&(t.value=a),i.defaultValue==null&&t.defaultValue!==a&&(t.defaultValue=a)),u!=null&&(t.defaultValue=""+u)}function Se(t){var i=t.textContent;i===t._wrapperState.initialValue&&i!==""&&i!==null&&(t.value=i)}function ve(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Xe(t,i){return t==null||t==="http://www.w3.org/1999/xhtml"?ve(i):t==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Re,Ue=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,u,h){MSApp.execUnsafeLocalFunction(function(){return t(i,a,u,h)})}:t})(function(t,i){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=i;else{for(Re=Re||document.createElement("div"),Re.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Re.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;i.firstChild;)t.appendChild(i.firstChild)}});function dt(t,i){if(i){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=i;return}}t.textContent=i}var Ee={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ze=["Webkit","ms","Moz","O"];Object.keys(Ee).forEach(function(t){ze.forEach(function(i){i=i+t.charAt(0).toUpperCase()+t.substring(1),Ee[i]=Ee[t]})});function Qe(t,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Ee.hasOwnProperty(t)&&Ee[t]?(""+i).trim():i+"px"}function it(t,i){t=t.style;for(var a in i)if(i.hasOwnProperty(a)){var u=a.indexOf("--")===0,h=Qe(a,i[a],u);a==="float"&&(a="cssFloat"),u?t.setProperty(a,h):t[a]=h}}var Oe=se({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function pt(t,i){if(i){if(Oe[t]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(n(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(n(61))}if(i.style!=null&&typeof i.style!="object")throw Error(n(62))}}function rt(t,i){if(t.indexOf("-")===-1)return typeof i.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ct=null;function $(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Pe=null,he=null,_e=null;function Le(t){if(t=Fa(t)){if(typeof Pe!="function")throw Error(n(280));var i=t.stateNode;i&&(i=Po(i),Pe(t.stateNode,t.type,i))}}function Ne(t){he?_e?_e.push(t):_e=[t]:he=t}function ot(){if(he){var t=he,i=_e;if(_e=he=null,Le(t),i)for(t=0;t<i.length;t++)Le(i[t])}}function Ut(t,i){return t(i)}function Kt(){}var xt=!1;function sn(t,i,a){if(xt)return t(i,a);xt=!0;try{return Ut(t,i,a)}finally{xt=!1,(he!==null||_e!==null)&&(Kt(),ot())}}function fn(t,i){var a=t.stateNode;if(a===null)return null;var u=Po(a);if(u===null)return null;a=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(t=t.type,u=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!u;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(n(231,i,typeof a));return a}var Ui=!1;if(f)try{var bi={};Object.defineProperty(bi,"passive",{get:function(){Ui=!0}}),window.addEventListener("test",bi,bi),window.removeEventListener("test",bi,bi)}catch{Ui=!1}function qn(t,i,a,u,h,m,E,F,W){var de=Array.prototype.slice.call(arguments,3);try{i.apply(a,de)}catch(we){this.onError(we)}}var ri=!1,ki=null,Fi=!1,wi=null,ps={onError:function(t){ri=!0,ki=t}};function sr(t,i,a,u,h,m,E,F,W){ri=!1,ki=null,qn.apply(ps,arguments)}function Or(t,i,a,u,h,m,E,F,W){if(sr.apply(this,arguments),ri){if(ri){var de=ki;ri=!1,ki=null}else throw Error(n(198));Fi||(Fi=!0,wi=de)}}function le(t){var i=t,a=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(a=i.return),t=i.return;while(t)}return i.tag===3?a:null}function Je(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function En(t){if(le(t)!==t)throw Error(n(188))}function si(t){var i=t.alternate;if(!i){if(i=le(t),i===null)throw Error(n(188));return i!==t?null:t}for(var a=t,u=i;;){var h=a.return;if(h===null)break;var m=h.alternate;if(m===null){if(u=h.return,u!==null){a=u;continue}break}if(h.child===m.child){for(m=h.child;m;){if(m===a)return En(h),t;if(m===u)return En(h),i;m=m.sibling}throw Error(n(188))}if(a.return!==u.return)a=h,u=m;else{for(var E=!1,F=h.child;F;){if(F===a){E=!0,a=h,u=m;break}if(F===u){E=!0,u=h,a=m;break}F=F.sibling}if(!E){for(F=m.child;F;){if(F===a){E=!0,a=m,u=h;break}if(F===u){E=!0,u=m,a=h;break}F=F.sibling}if(!E)throw Error(n(189))}}if(a.alternate!==u)throw Error(n(190))}if(a.tag!==3)throw Error(n(188));return a.stateNode.current===a?t:i}function Yn(t){return t=si(t),t!==null?Mi(t):null}function Mi(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var i=Mi(t);if(i!==null)return i;t=t.sibling}return null}var mo=e.unstable_scheduleCallback,A=e.unstable_cancelCallback,K=e.unstable_shouldYield,ce=e.unstable_requestPaint,te=e.unstable_now,Q=e.unstable_getCurrentPriorityLevel,Te=e.unstable_ImmediatePriority,De=e.unstable_UserBlockingPriority,ke=e.unstable_NormalPriority,Ve=e.unstable_LowPriority,at=e.unstable_IdlePriority,st=null,$e=null;function bt(t){if($e&&typeof $e.onCommitFiberRoot=="function")try{$e.onCommitFiberRoot(st,t,void 0,(t.current.flags&128)===128)}catch{}}var ht=Math.clz32?Math.clz32:Et,$t=Math.log,Vt=Math.LN2;function Et(t){return t>>>=0,t===0?32:31-($t(t)/Vt|0)|0}var Ze=64,qt=4194304;function St(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function xn(t,i){var a=t.pendingLanes;if(a===0)return 0;var u=0,h=t.suspendedLanes,m=t.pingedLanes,E=a&268435455;if(E!==0){var F=E&~h;F!==0?u=St(F):(m&=E,m!==0&&(u=St(m)))}else E=a&~h,E!==0?u=St(E):m!==0&&(u=St(m));if(u===0)return 0;if(i!==0&&i!==u&&(i&h)===0&&(h=u&-u,m=i&-i,h>=m||h===16&&(m&4194240)!==0))return i;if((u&4)!==0&&(u|=a&16),i=t.entangledLanes,i!==0)for(t=t.entanglements,i&=u;0<i;)a=31-ht(i),h=1<<a,u|=t[a],i&=~h;return u}function ar(t,i){switch(t){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Tn(t,i){for(var a=t.suspendedLanes,u=t.pingedLanes,h=t.expirationTimes,m=t.pendingLanes;0<m;){var E=31-ht(m),F=1<<E,W=h[E];W===-1?((F&a)===0||(F&u)!==0)&&(h[E]=ar(F,i)):W<=i&&(t.expiredLanes|=F),m&=~F}}function Oi(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Ot(){var t=Ze;return Ze<<=1,(Ze&4194240)===0&&(Ze=64),t}function vn(t){for(var i=[],a=0;31>a;a++)i.push(t);return i}function an(t,i,a){t.pendingLanes|=i,i!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,i=31-ht(i),t[i]=a}function hn(t,i){var a=t.pendingLanes&~i;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=i,t.mutableReadLanes&=i,t.entangledLanes&=i,i=t.entanglements;var u=t.eventTimes;for(t=t.expirationTimes;0<a;){var h=31-ht(a),m=1<<h;i[h]=0,u[h]=-1,t[h]=-1,a&=~m}}function on(t,i){var a=t.entangledLanes|=i;for(t=t.entanglements;a;){var u=31-ht(a),h=1<<u;h&i|t[u]&i&&(t[u]|=i),a&=~h}}var At=0;function Ei(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Uf,oc,kf,Ff,Of,lc=!1,go=[],or=null,lr=null,cr=null,Sa=new Map,ba=new Map,ur=[],Mx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function zf(t,i){switch(t){case"focusin":case"focusout":or=null;break;case"dragenter":case"dragleave":lr=null;break;case"mouseover":case"mouseout":cr=null;break;case"pointerover":case"pointerout":Sa.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ba.delete(i.pointerId)}}function wa(t,i,a,u,h,m){return t===null||t.nativeEvent!==m?(t={blockedOn:i,domEventName:a,eventSystemFlags:u,nativeEvent:m,targetContainers:[h]},i!==null&&(i=Fa(i),i!==null&&oc(i)),t):(t.eventSystemFlags|=u,i=t.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),t)}function Ex(t,i,a,u,h){switch(i){case"focusin":return or=wa(or,t,i,a,u,h),!0;case"dragenter":return lr=wa(lr,t,i,a,u,h),!0;case"mouseover":return cr=wa(cr,t,i,a,u,h),!0;case"pointerover":var m=h.pointerId;return Sa.set(m,wa(Sa.get(m)||null,t,i,a,u,h)),!0;case"gotpointercapture":return m=h.pointerId,ba.set(m,wa(ba.get(m)||null,t,i,a,u,h)),!0}return!1}function jf(t){var i=zr(t.target);if(i!==null){var a=le(i);if(a!==null){if(i=a.tag,i===13){if(i=Je(a),i!==null){t.blockedOn=i,Of(t.priority,function(){kf(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function xo(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var a=uc(t.domEventName,t.eventSystemFlags,i[0],t.nativeEvent);if(a===null){a=t.nativeEvent;var u=new a.constructor(a.type,a);Ct=u,a.target.dispatchEvent(u),Ct=null}else return i=Fa(a),i!==null&&oc(i),t.blockedOn=a,!1;i.shift()}return!0}function Bf(t,i,a){xo(t)&&a.delete(i)}function Tx(){lc=!1,or!==null&&xo(or)&&(or=null),lr!==null&&xo(lr)&&(lr=null),cr!==null&&xo(cr)&&(cr=null),Sa.forEach(Bf),ba.forEach(Bf)}function Ma(t,i){t.blockedOn===i&&(t.blockedOn=null,lc||(lc=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Tx)))}function Ea(t){function i(h){return Ma(h,t)}if(0<go.length){Ma(go[0],t);for(var a=1;a<go.length;a++){var u=go[a];u.blockedOn===t&&(u.blockedOn=null)}}for(or!==null&&Ma(or,t),lr!==null&&Ma(lr,t),cr!==null&&Ma(cr,t),Sa.forEach(i),ba.forEach(i),a=0;a<ur.length;a++)u=ur[a],u.blockedOn===t&&(u.blockedOn=null);for(;0<ur.length&&(a=ur[0],a.blockedOn===null);)jf(a),a.blockedOn===null&&ur.shift()}var ms=N.ReactCurrentBatchConfig,vo=!0;function Cx(t,i,a,u){var h=At,m=ms.transition;ms.transition=null;try{At=1,cc(t,i,a,u)}finally{At=h,ms.transition=m}}function Ax(t,i,a,u){var h=At,m=ms.transition;ms.transition=null;try{At=4,cc(t,i,a,u)}finally{At=h,ms.transition=m}}function cc(t,i,a,u){if(vo){var h=uc(t,i,a,u);if(h===null)Cc(t,i,u,_o,a),zf(t,u);else if(Ex(h,t,i,a,u))u.stopPropagation();else if(zf(t,u),i&4&&-1<Mx.indexOf(t)){for(;h!==null;){var m=Fa(h);if(m!==null&&Uf(m),m=uc(t,i,a,u),m===null&&Cc(t,i,u,_o,a),m===h)break;h=m}h!==null&&u.stopPropagation()}else Cc(t,i,u,null,a)}}var _o=null;function uc(t,i,a,u){if(_o=null,t=$(u),t=zr(t),t!==null)if(i=le(t),i===null)t=null;else if(a=i.tag,a===13){if(t=Je(i),t!==null)return t;t=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null);return _o=t,null}function Vf(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Q()){case Te:return 1;case De:return 4;case ke:case Ve:return 16;case at:return 536870912;default:return 16}default:return 16}}var dr=null,dc=null,yo=null;function Hf(){if(yo)return yo;var t,i=dc,a=i.length,u,h="value"in dr?dr.value:dr.textContent,m=h.length;for(t=0;t<a&&i[t]===h[t];t++);var E=a-t;for(u=1;u<=E&&i[a-u]===h[m-u];u++);return yo=h.slice(t,1<u?1-u:void 0)}function So(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function bo(){return!0}function Gf(){return!1}function zn(t){function i(a,u,h,m,E){this._reactName=a,this._targetInst=h,this.type=u,this.nativeEvent=m,this.target=E,this.currentTarget=null;for(var F in t)t.hasOwnProperty(F)&&(a=t[F],this[F]=a?a(m):m[F]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?bo:Gf,this.isPropagationStopped=Gf,this}return se(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=bo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=bo)},persist:function(){},isPersistent:bo}),i}var gs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fc=zn(gs),Ta=se({},gs,{view:0,detail:0}),Nx=zn(Ta),hc,pc,Ca,wo=se({},Ta,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ca&&(Ca&&t.type==="mousemove"?(hc=t.screenX-Ca.screenX,pc=t.screenY-Ca.screenY):pc=hc=0,Ca=t),hc)},movementY:function(t){return"movementY"in t?t.movementY:pc}}),Wf=zn(wo),Rx=se({},wo,{dataTransfer:0}),Px=zn(Rx),Lx=se({},Ta,{relatedTarget:0}),mc=zn(Lx),Dx=se({},gs,{animationName:0,elapsedTime:0,pseudoElement:0}),Ix=zn(Dx),Ux=se({},gs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),kx=zn(Ux),Fx=se({},gs,{data:0}),Xf=zn(Fx),Ox={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},zx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},jx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Bx(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=jx[t])?!!i[t]:!1}function gc(){return Bx}var Vx=se({},Ta,{key:function(t){if(t.key){var i=Ox[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=So(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?zx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gc,charCode:function(t){return t.type==="keypress"?So(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?So(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Hx=zn(Vx),Gx=se({},wo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$f=zn(Gx),Wx=se({},Ta,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gc}),Xx=zn(Wx),$x=se({},gs,{propertyName:0,elapsedTime:0,pseudoElement:0}),qx=zn($x),Yx=se({},wo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Kx=zn(Yx),Zx=[9,13,27,32],xc=f&&"CompositionEvent"in window,Aa=null;f&&"documentMode"in document&&(Aa=document.documentMode);var Qx=f&&"TextEvent"in window&&!Aa,qf=f&&(!xc||Aa&&8<Aa&&11>=Aa),Yf=" ",Kf=!1;function Zf(t,i){switch(t){case"keyup":return Zx.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Qf(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var xs=!1;function Jx(t,i){switch(t){case"compositionend":return Qf(i);case"keypress":return i.which!==32?null:(Kf=!0,Yf);case"textInput":return t=i.data,t===Yf&&Kf?null:t;default:return null}}function e0(t,i){if(xs)return t==="compositionend"||!xc&&Zf(t,i)?(t=Hf(),yo=dc=dr=null,xs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return qf&&i.locale!=="ko"?null:i.data;default:return null}}var t0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Jf(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!t0[t.type]:i==="textarea"}function eh(t,i,a,u){Ne(u),i=Ao(i,"onChange"),0<i.length&&(a=new fc("onChange","change",null,a,u),t.push({event:a,listeners:i}))}var Na=null,Ra=null;function n0(t){vh(t,0)}function Mo(t){var i=bs(t);if(Mt(i))return t}function i0(t,i){if(t==="change")return i}var th=!1;if(f){var vc;if(f){var _c="oninput"in document;if(!_c){var nh=document.createElement("div");nh.setAttribute("oninput","return;"),_c=typeof nh.oninput=="function"}vc=_c}else vc=!1;th=vc&&(!document.documentMode||9<document.documentMode)}function ih(){Na&&(Na.detachEvent("onpropertychange",rh),Ra=Na=null)}function rh(t){if(t.propertyName==="value"&&Mo(Ra)){var i=[];eh(i,Ra,t,$(t)),sn(n0,i)}}function r0(t,i,a){t==="focusin"?(ih(),Na=i,Ra=a,Na.attachEvent("onpropertychange",rh)):t==="focusout"&&ih()}function s0(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Mo(Ra)}function a0(t,i){if(t==="click")return Mo(i)}function o0(t,i){if(t==="input"||t==="change")return Mo(i)}function l0(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var ai=typeof Object.is=="function"?Object.is:l0;function Pa(t,i){if(ai(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var a=Object.keys(t),u=Object.keys(i);if(a.length!==u.length)return!1;for(u=0;u<a.length;u++){var h=a[u];if(!p.call(i,h)||!ai(t[h],i[h]))return!1}return!0}function sh(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ah(t,i){var a=sh(t);t=0;for(var u;a;){if(a.nodeType===3){if(u=t+a.textContent.length,t<=i&&u>=i)return{node:a,offset:i-t};t=u}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=sh(a)}}function oh(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?oh(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function lh(){for(var t=window,i=ct();i instanceof t.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)t=i.contentWindow;else break;i=ct(t.document)}return i}function yc(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}function c0(t){var i=lh(),a=t.focusedElem,u=t.selectionRange;if(i!==a&&a&&a.ownerDocument&&oh(a.ownerDocument.documentElement,a)){if(u!==null&&yc(a)){if(i=u.start,t=u.end,t===void 0&&(t=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(t,a.value.length);else if(t=(i=a.ownerDocument||document)&&i.defaultView||window,t.getSelection){t=t.getSelection();var h=a.textContent.length,m=Math.min(u.start,h);u=u.end===void 0?m:Math.min(u.end,h),!t.extend&&m>u&&(h=u,u=m,m=h),h=ah(a,m);var E=ah(a,u);h&&E&&(t.rangeCount!==1||t.anchorNode!==h.node||t.anchorOffset!==h.offset||t.focusNode!==E.node||t.focusOffset!==E.offset)&&(i=i.createRange(),i.setStart(h.node,h.offset),t.removeAllRanges(),m>u?(t.addRange(i),t.extend(E.node,E.offset)):(i.setEnd(E.node,E.offset),t.addRange(i)))}}for(i=[],t=a;t=t.parentNode;)t.nodeType===1&&i.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)t=i[a],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var u0=f&&"documentMode"in document&&11>=document.documentMode,vs=null,Sc=null,La=null,bc=!1;function ch(t,i,a){var u=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;bc||vs==null||vs!==ct(u)||(u=vs,"selectionStart"in u&&yc(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),La&&Pa(La,u)||(La=u,u=Ao(Sc,"onSelect"),0<u.length&&(i=new fc("onSelect","select",null,i,a),t.push({event:i,listeners:u}),i.target=vs)))}function Eo(t,i){var a={};return a[t.toLowerCase()]=i.toLowerCase(),a["Webkit"+t]="webkit"+i,a["Moz"+t]="moz"+i,a}var _s={animationend:Eo("Animation","AnimationEnd"),animationiteration:Eo("Animation","AnimationIteration"),animationstart:Eo("Animation","AnimationStart"),transitionend:Eo("Transition","TransitionEnd")},wc={},uh={};f&&(uh=document.createElement("div").style,"AnimationEvent"in window||(delete _s.animationend.animation,delete _s.animationiteration.animation,delete _s.animationstart.animation),"TransitionEvent"in window||delete _s.transitionend.transition);function To(t){if(wc[t])return wc[t];if(!_s[t])return t;var i=_s[t],a;for(a in i)if(i.hasOwnProperty(a)&&a in uh)return wc[t]=i[a];return t}var dh=To("animationend"),fh=To("animationiteration"),hh=To("animationstart"),ph=To("transitionend"),mh=new Map,gh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function fr(t,i){mh.set(t,i),c(i,[t])}for(var Mc=0;Mc<gh.length;Mc++){var Ec=gh[Mc],d0=Ec.toLowerCase(),f0=Ec[0].toUpperCase()+Ec.slice(1);fr(d0,"on"+f0)}fr(dh,"onAnimationEnd"),fr(fh,"onAnimationIteration"),fr(hh,"onAnimationStart"),fr("dblclick","onDoubleClick"),fr("focusin","onFocus"),fr("focusout","onBlur"),fr(ph,"onTransitionEnd"),d("onMouseEnter",["mouseout","mouseover"]),d("onMouseLeave",["mouseout","mouseover"]),d("onPointerEnter",["pointerout","pointerover"]),d("onPointerLeave",["pointerout","pointerover"]),c("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),c("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),c("onBeforeInput",["compositionend","keypress","textInput","paste"]),c("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),c("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Da="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),h0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Da));function xh(t,i,a){var u=t.type||"unknown-event";t.currentTarget=a,Or(u,i,void 0,t),t.currentTarget=null}function vh(t,i){i=(i&4)!==0;for(var a=0;a<t.length;a++){var u=t[a],h=u.event;u=u.listeners;e:{var m=void 0;if(i)for(var E=u.length-1;0<=E;E--){var F=u[E],W=F.instance,de=F.currentTarget;if(F=F.listener,W!==m&&h.isPropagationStopped())break e;xh(h,F,de),m=W}else for(E=0;E<u.length;E++){if(F=u[E],W=F.instance,de=F.currentTarget,F=F.listener,W!==m&&h.isPropagationStopped())break e;xh(h,F,de),m=W}}}if(Fi)throw t=wi,Fi=!1,wi=null,t}function jt(t,i){var a=i[Dc];a===void 0&&(a=i[Dc]=new Set);var u=t+"__bubble";a.has(u)||(_h(i,t,2,!1),a.add(u))}function Tc(t,i,a){var u=0;i&&(u|=4),_h(a,t,u,i)}var Co="_reactListening"+Math.random().toString(36).slice(2);function Ia(t){if(!t[Co]){t[Co]=!0,r.forEach(function(a){a!=="selectionchange"&&(h0.has(a)||Tc(a,!1,t),Tc(a,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[Co]||(i[Co]=!0,Tc("selectionchange",!1,i))}}function _h(t,i,a,u){switch(Vf(i)){case 1:var h=Cx;break;case 4:h=Ax;break;default:h=cc}a=h.bind(null,i,a,t),h=void 0,!Ui||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),u?h!==void 0?t.addEventListener(i,a,{capture:!0,passive:h}):t.addEventListener(i,a,!0):h!==void 0?t.addEventListener(i,a,{passive:h}):t.addEventListener(i,a,!1)}function Cc(t,i,a,u,h){var m=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var E=u.tag;if(E===3||E===4){var F=u.stateNode.containerInfo;if(F===h||F.nodeType===8&&F.parentNode===h)break;if(E===4)for(E=u.return;E!==null;){var W=E.tag;if((W===3||W===4)&&(W=E.stateNode.containerInfo,W===h||W.nodeType===8&&W.parentNode===h))return;E=E.return}for(;F!==null;){if(E=zr(F),E===null)return;if(W=E.tag,W===5||W===6){u=m=E;continue e}F=F.parentNode}}u=u.return}sn(function(){var de=m,we=$(a),Me=[];e:{var be=mh.get(t);if(be!==void 0){var Fe=fc,He=t;switch(t){case"keypress":if(So(a)===0)break e;case"keydown":case"keyup":Fe=Hx;break;case"focusin":He="focus",Fe=mc;break;case"focusout":He="blur",Fe=mc;break;case"beforeblur":case"afterblur":Fe=mc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Fe=Wf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Fe=Px;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Fe=Xx;break;case dh:case fh:case hh:Fe=Ix;break;case ph:Fe=qx;break;case"scroll":Fe=Nx;break;case"wheel":Fe=Kx;break;case"copy":case"cut":case"paste":Fe=kx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Fe=$f}var qe=(i&4)!==0,Zt=!qe&&t==="scroll",ee=qe?be!==null?be+"Capture":null:be;qe=[];for(var X=de,re;X!==null;){re=X;var Ae=re.stateNode;if(re.tag===5&&Ae!==null&&(re=Ae,ee!==null&&(Ae=fn(X,ee),Ae!=null&&qe.push(Ua(X,Ae,re)))),Zt)break;X=X.return}0<qe.length&&(be=new Fe(be,He,null,a,we),Me.push({event:be,listeners:qe}))}}if((i&7)===0){e:{if(be=t==="mouseover"||t==="pointerover",Fe=t==="mouseout"||t==="pointerout",be&&a!==Ct&&(He=a.relatedTarget||a.fromElement)&&(zr(He)||He[zi]))break e;if((Fe||be)&&(be=we.window===we?we:(be=we.ownerDocument)?be.defaultView||be.parentWindow:window,Fe?(He=a.relatedTarget||a.toElement,Fe=de,He=He?zr(He):null,He!==null&&(Zt=le(He),He!==Zt||He.tag!==5&&He.tag!==6)&&(He=null)):(Fe=null,He=de),Fe!==He)){if(qe=Wf,Ae="onMouseLeave",ee="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(qe=$f,Ae="onPointerLeave",ee="onPointerEnter",X="pointer"),Zt=Fe==null?be:bs(Fe),re=He==null?be:bs(He),be=new qe(Ae,X+"leave",Fe,a,we),be.target=Zt,be.relatedTarget=re,Ae=null,zr(we)===de&&(qe=new qe(ee,X+"enter",He,a,we),qe.target=re,qe.relatedTarget=Zt,Ae=qe),Zt=Ae,Fe&&He)t:{for(qe=Fe,ee=He,X=0,re=qe;re;re=ys(re))X++;for(re=0,Ae=ee;Ae;Ae=ys(Ae))re++;for(;0<X-re;)qe=ys(qe),X--;for(;0<re-X;)ee=ys(ee),re--;for(;X--;){if(qe===ee||ee!==null&&qe===ee.alternate)break t;qe=ys(qe),ee=ys(ee)}qe=null}else qe=null;Fe!==null&&yh(Me,be,Fe,qe,!1),He!==null&&Zt!==null&&yh(Me,Zt,He,qe,!0)}}e:{if(be=de?bs(de):window,Fe=be.nodeName&&be.nodeName.toLowerCase(),Fe==="select"||Fe==="input"&&be.type==="file")var Ke=i0;else if(Jf(be))if(th)Ke=o0;else{Ke=s0;var et=r0}else(Fe=be.nodeName)&&Fe.toLowerCase()==="input"&&(be.type==="checkbox"||be.type==="radio")&&(Ke=a0);if(Ke&&(Ke=Ke(t,de))){eh(Me,Ke,a,we);break e}et&&et(t,be,de),t==="focusout"&&(et=be._wrapperState)&&et.controlled&&be.type==="number"&&Tt(be,"number",be.value)}switch(et=de?bs(de):window,t){case"focusin":(Jf(et)||et.contentEditable==="true")&&(vs=et,Sc=de,La=null);break;case"focusout":La=Sc=vs=null;break;case"mousedown":bc=!0;break;case"contextmenu":case"mouseup":case"dragend":bc=!1,ch(Me,a,we);break;case"selectionchange":if(u0)break;case"keydown":case"keyup":ch(Me,a,we)}var tt;if(xc)e:{switch(t){case"compositionstart":var lt="onCompositionStart";break e;case"compositionend":lt="onCompositionEnd";break e;case"compositionupdate":lt="onCompositionUpdate";break e}lt=void 0}else xs?Zf(t,a)&&(lt="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(lt="onCompositionStart");lt&&(qf&&a.locale!=="ko"&&(xs||lt!=="onCompositionStart"?lt==="onCompositionEnd"&&xs&&(tt=Hf()):(dr=we,dc="value"in dr?dr.value:dr.textContent,xs=!0)),et=Ao(de,lt),0<et.length&&(lt=new Xf(lt,t,null,a,we),Me.push({event:lt,listeners:et}),tt?lt.data=tt:(tt=Qf(a),tt!==null&&(lt.data=tt)))),(tt=Qx?Jx(t,a):e0(t,a))&&(de=Ao(de,"onBeforeInput"),0<de.length&&(we=new Xf("onBeforeInput","beforeinput",null,a,we),Me.push({event:we,listeners:de}),we.data=tt))}vh(Me,i)})}function Ua(t,i,a){return{instance:t,listener:i,currentTarget:a}}function Ao(t,i){for(var a=i+"Capture",u=[];t!==null;){var h=t,m=h.stateNode;h.tag===5&&m!==null&&(h=m,m=fn(t,a),m!=null&&u.unshift(Ua(t,m,h)),m=fn(t,i),m!=null&&u.push(Ua(t,m,h))),t=t.return}return u}function ys(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function yh(t,i,a,u,h){for(var m=i._reactName,E=[];a!==null&&a!==u;){var F=a,W=F.alternate,de=F.stateNode;if(W!==null&&W===u)break;F.tag===5&&de!==null&&(F=de,h?(W=fn(a,m),W!=null&&E.unshift(Ua(a,W,F))):h||(W=fn(a,m),W!=null&&E.push(Ua(a,W,F)))),a=a.return}E.length!==0&&t.push({event:i,listeners:E})}var p0=/\r\n?/g,m0=/\u0000|\uFFFD/g;function Sh(t){return(typeof t=="string"?t:""+t).replace(p0,`
`).replace(m0,"")}function No(t,i,a){if(i=Sh(i),Sh(t)!==i&&a)throw Error(n(425))}function Ro(){}var Ac=null,Nc=null;function Rc(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Pc=typeof setTimeout=="function"?setTimeout:void 0,g0=typeof clearTimeout=="function"?clearTimeout:void 0,bh=typeof Promise=="function"?Promise:void 0,x0=typeof queueMicrotask=="function"?queueMicrotask:typeof bh<"u"?function(t){return bh.resolve(null).then(t).catch(v0)}:Pc;function v0(t){setTimeout(function(){throw t})}function Lc(t,i){var a=i,u=0;do{var h=a.nextSibling;if(t.removeChild(a),h&&h.nodeType===8)if(a=h.data,a==="/$"){if(u===0){t.removeChild(h),Ea(i);return}u--}else a!=="$"&&a!=="$?"&&a!=="$!"||u++;a=h}while(a);Ea(i)}function hr(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return t}function wh(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return t;i--}else a==="/$"&&i++}t=t.previousSibling}return null}var Ss=Math.random().toString(36).slice(2),Ti="__reactFiber$"+Ss,ka="__reactProps$"+Ss,zi="__reactContainer$"+Ss,Dc="__reactEvents$"+Ss,_0="__reactListeners$"+Ss,y0="__reactHandles$"+Ss;function zr(t){var i=t[Ti];if(i)return i;for(var a=t.parentNode;a;){if(i=a[zi]||a[Ti]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(t=wh(t);t!==null;){if(a=t[Ti])return a;t=wh(t)}return i}t=a,a=t.parentNode}return null}function Fa(t){return t=t[Ti]||t[zi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function bs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function Po(t){return t[ka]||null}var Ic=[],ws=-1;function pr(t){return{current:t}}function Bt(t){0>ws||(t.current=Ic[ws],Ic[ws]=null,ws--)}function zt(t,i){ws++,Ic[ws]=t.current,t.current=i}var mr={},_n=pr(mr),Rn=pr(!1),jr=mr;function Ms(t,i){var a=t.type.contextTypes;if(!a)return mr;var u=t.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var h={},m;for(m in a)h[m]=i[m];return u&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=h),h}function Pn(t){return t=t.childContextTypes,t!=null}function Lo(){Bt(Rn),Bt(_n)}function Mh(t,i,a){if(_n.current!==mr)throw Error(n(168));zt(_n,i),zt(Rn,a)}function Eh(t,i,a){var u=t.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return a;u=u.getChildContext();for(var h in u)if(!(h in i))throw Error(n(108,xe(t)||"Unknown",h));return se({},a,u)}function Do(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||mr,jr=_n.current,zt(_n,t),zt(Rn,Rn.current),!0}function Th(t,i,a){var u=t.stateNode;if(!u)throw Error(n(169));a?(t=Eh(t,i,jr),u.__reactInternalMemoizedMergedChildContext=t,Bt(Rn),Bt(_n),zt(_n,t)):Bt(Rn),zt(Rn,a)}var ji=null,Io=!1,Uc=!1;function Ch(t){ji===null?ji=[t]:ji.push(t)}function S0(t){Io=!0,Ch(t)}function gr(){if(!Uc&&ji!==null){Uc=!0;var t=0,i=At;try{var a=ji;for(At=1;t<a.length;t++){var u=a[t];do u=u(!0);while(u!==null)}ji=null,Io=!1}catch(h){throw ji!==null&&(ji=ji.slice(t+1)),mo(Te,gr),h}finally{At=i,Uc=!1}}return null}var Es=[],Ts=0,Uo=null,ko=0,Kn=[],Zn=0,Br=null,Bi=1,Vi="";function Vr(t,i){Es[Ts++]=ko,Es[Ts++]=Uo,Uo=t,ko=i}function Ah(t,i,a){Kn[Zn++]=Bi,Kn[Zn++]=Vi,Kn[Zn++]=Br,Br=t;var u=Bi;t=Vi;var h=32-ht(u)-1;u&=~(1<<h),a+=1;var m=32-ht(i)+h;if(30<m){var E=h-h%5;m=(u&(1<<E)-1).toString(32),u>>=E,h-=E,Bi=1<<32-ht(i)+h|a<<h|u,Vi=m+t}else Bi=1<<m|a<<h|u,Vi=t}function kc(t){t.return!==null&&(Vr(t,1),Ah(t,1,0))}function Fc(t){for(;t===Uo;)Uo=Es[--Ts],Es[Ts]=null,ko=Es[--Ts],Es[Ts]=null;for(;t===Br;)Br=Kn[--Zn],Kn[Zn]=null,Vi=Kn[--Zn],Kn[Zn]=null,Bi=Kn[--Zn],Kn[Zn]=null}var jn=null,Bn=null,Ht=!1,oi=null;function Nh(t,i){var a=ti(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=t,i=t.deletions,i===null?(t.deletions=[a],t.flags|=16):i.push(a)}function Rh(t,i){switch(t.tag){case 5:var a=t.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(t.stateNode=i,jn=t,Bn=hr(i.firstChild),!0):!1;case 6:return i=t.pendingProps===""||i.nodeType!==3?null:i,i!==null?(t.stateNode=i,jn=t,Bn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Br!==null?{id:Bi,overflow:Vi}:null,t.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ti(18,null,null,0),a.stateNode=i,a.return=t,t.child=a,jn=t,Bn=null,!0):!1;default:return!1}}function Oc(t){return(t.mode&1)!==0&&(t.flags&128)===0}function zc(t){if(Ht){var i=Bn;if(i){var a=i;if(!Rh(t,i)){if(Oc(t))throw Error(n(418));i=hr(a.nextSibling);var u=jn;i&&Rh(t,i)?Nh(u,a):(t.flags=t.flags&-4097|2,Ht=!1,jn=t)}}else{if(Oc(t))throw Error(n(418));t.flags=t.flags&-4097|2,Ht=!1,jn=t}}}function Ph(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;jn=t}function Fo(t){if(t!==jn)return!1;if(!Ht)return Ph(t),Ht=!0,!1;var i;if((i=t.tag!==3)&&!(i=t.tag!==5)&&(i=t.type,i=i!=="head"&&i!=="body"&&!Rc(t.type,t.memoizedProps)),i&&(i=Bn)){if(Oc(t))throw Lh(),Error(n(418));for(;i;)Nh(t,i),i=hr(i.nextSibling)}if(Ph(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,i=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"){if(i===0){Bn=hr(t.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}t=t.nextSibling}Bn=null}}else Bn=jn?hr(t.stateNode.nextSibling):null;return!0}function Lh(){for(var t=Bn;t;)t=hr(t.nextSibling)}function Cs(){Bn=jn=null,Ht=!1}function jc(t){oi===null?oi=[t]:oi.push(t)}var b0=N.ReactCurrentBatchConfig;function Oa(t,i,a){if(t=a.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(n(309));var u=a.stateNode}if(!u)throw Error(n(147,t));var h=u,m=""+t;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(E){var F=h.refs;E===null?delete F[m]:F[m]=E},i._stringRef=m,i)}if(typeof t!="string")throw Error(n(284));if(!a._owner)throw Error(n(290,t))}return t}function Oo(t,i){throw t=Object.prototype.toString.call(i),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t))}function Dh(t){var i=t._init;return i(t._payload)}function Ih(t){function i(ee,X){if(t){var re=ee.deletions;re===null?(ee.deletions=[X],ee.flags|=16):re.push(X)}}function a(ee,X){if(!t)return null;for(;X!==null;)i(ee,X),X=X.sibling;return null}function u(ee,X){for(ee=new Map;X!==null;)X.key!==null?ee.set(X.key,X):ee.set(X.index,X),X=X.sibling;return ee}function h(ee,X){return ee=Mr(ee,X),ee.index=0,ee.sibling=null,ee}function m(ee,X,re){return ee.index=re,t?(re=ee.alternate,re!==null?(re=re.index,re<X?(ee.flags|=2,X):re):(ee.flags|=2,X)):(ee.flags|=1048576,X)}function E(ee){return t&&ee.alternate===null&&(ee.flags|=2),ee}function F(ee,X,re,Ae){return X===null||X.tag!==6?(X=Pu(re,ee.mode,Ae),X.return=ee,X):(X=h(X,re),X.return=ee,X)}function W(ee,X,re,Ae){var Ke=re.type;return Ke===I?we(ee,X,re.props.children,Ae,re.key):X!==null&&(X.elementType===Ke||typeof Ke=="object"&&Ke!==null&&Ke.$$typeof===oe&&Dh(Ke)===X.type)?(Ae=h(X,re.props),Ae.ref=Oa(ee,X,re),Ae.return=ee,Ae):(Ae=ll(re.type,re.key,re.props,null,ee.mode,Ae),Ae.ref=Oa(ee,X,re),Ae.return=ee,Ae)}function de(ee,X,re,Ae){return X===null||X.tag!==4||X.stateNode.containerInfo!==re.containerInfo||X.stateNode.implementation!==re.implementation?(X=Lu(re,ee.mode,Ae),X.return=ee,X):(X=h(X,re.children||[]),X.return=ee,X)}function we(ee,X,re,Ae,Ke){return X===null||X.tag!==7?(X=Kr(re,ee.mode,Ae,Ke),X.return=ee,X):(X=h(X,re),X.return=ee,X)}function Me(ee,X,re){if(typeof X=="string"&&X!==""||typeof X=="number")return X=Pu(""+X,ee.mode,re),X.return=ee,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case V:return re=ll(X.type,X.key,X.props,null,ee.mode,re),re.ref=Oa(ee,null,X),re.return=ee,re;case z:return X=Lu(X,ee.mode,re),X.return=ee,X;case oe:var Ae=X._init;return Me(ee,Ae(X._payload),re)}if(We(X)||pe(X))return X=Kr(X,ee.mode,re,null),X.return=ee,X;Oo(ee,X)}return null}function be(ee,X,re,Ae){var Ke=X!==null?X.key:null;if(typeof re=="string"&&re!==""||typeof re=="number")return Ke!==null?null:F(ee,X,""+re,Ae);if(typeof re=="object"&&re!==null){switch(re.$$typeof){case V:return re.key===Ke?W(ee,X,re,Ae):null;case z:return re.key===Ke?de(ee,X,re,Ae):null;case oe:return Ke=re._init,be(ee,X,Ke(re._payload),Ae)}if(We(re)||pe(re))return Ke!==null?null:we(ee,X,re,Ae,null);Oo(ee,re)}return null}function Fe(ee,X,re,Ae,Ke){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return ee=ee.get(re)||null,F(X,ee,""+Ae,Ke);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case V:return ee=ee.get(Ae.key===null?re:Ae.key)||null,W(X,ee,Ae,Ke);case z:return ee=ee.get(Ae.key===null?re:Ae.key)||null,de(X,ee,Ae,Ke);case oe:var et=Ae._init;return Fe(ee,X,re,et(Ae._payload),Ke)}if(We(Ae)||pe(Ae))return ee=ee.get(re)||null,we(X,ee,Ae,Ke,null);Oo(X,Ae)}return null}function He(ee,X,re,Ae){for(var Ke=null,et=null,tt=X,lt=X=0,un=null;tt!==null&&lt<re.length;lt++){tt.index>lt?(un=tt,tt=null):un=tt.sibling;var Rt=be(ee,tt,re[lt],Ae);if(Rt===null){tt===null&&(tt=un);break}t&&tt&&Rt.alternate===null&&i(ee,tt),X=m(Rt,X,lt),et===null?Ke=Rt:et.sibling=Rt,et=Rt,tt=un}if(lt===re.length)return a(ee,tt),Ht&&Vr(ee,lt),Ke;if(tt===null){for(;lt<re.length;lt++)tt=Me(ee,re[lt],Ae),tt!==null&&(X=m(tt,X,lt),et===null?Ke=tt:et.sibling=tt,et=tt);return Ht&&Vr(ee,lt),Ke}for(tt=u(ee,tt);lt<re.length;lt++)un=Fe(tt,ee,lt,re[lt],Ae),un!==null&&(t&&un.alternate!==null&&tt.delete(un.key===null?lt:un.key),X=m(un,X,lt),et===null?Ke=un:et.sibling=un,et=un);return t&&tt.forEach(function(Er){return i(ee,Er)}),Ht&&Vr(ee,lt),Ke}function qe(ee,X,re,Ae){var Ke=pe(re);if(typeof Ke!="function")throw Error(n(150));if(re=Ke.call(re),re==null)throw Error(n(151));for(var et=Ke=null,tt=X,lt=X=0,un=null,Rt=re.next();tt!==null&&!Rt.done;lt++,Rt=re.next()){tt.index>lt?(un=tt,tt=null):un=tt.sibling;var Er=be(ee,tt,Rt.value,Ae);if(Er===null){tt===null&&(tt=un);break}t&&tt&&Er.alternate===null&&i(ee,tt),X=m(Er,X,lt),et===null?Ke=Er:et.sibling=Er,et=Er,tt=un}if(Rt.done)return a(ee,tt),Ht&&Vr(ee,lt),Ke;if(tt===null){for(;!Rt.done;lt++,Rt=re.next())Rt=Me(ee,Rt.value,Ae),Rt!==null&&(X=m(Rt,X,lt),et===null?Ke=Rt:et.sibling=Rt,et=Rt);return Ht&&Vr(ee,lt),Ke}for(tt=u(ee,tt);!Rt.done;lt++,Rt=re.next())Rt=Fe(tt,ee,lt,Rt.value,Ae),Rt!==null&&(t&&Rt.alternate!==null&&tt.delete(Rt.key===null?lt:Rt.key),X=m(Rt,X,lt),et===null?Ke=Rt:et.sibling=Rt,et=Rt);return t&&tt.forEach(function(tv){return i(ee,tv)}),Ht&&Vr(ee,lt),Ke}function Zt(ee,X,re,Ae){if(typeof re=="object"&&re!==null&&re.type===I&&re.key===null&&(re=re.props.children),typeof re=="object"&&re!==null){switch(re.$$typeof){case V:e:{for(var Ke=re.key,et=X;et!==null;){if(et.key===Ke){if(Ke=re.type,Ke===I){if(et.tag===7){a(ee,et.sibling),X=h(et,re.props.children),X.return=ee,ee=X;break e}}else if(et.elementType===Ke||typeof Ke=="object"&&Ke!==null&&Ke.$$typeof===oe&&Dh(Ke)===et.type){a(ee,et.sibling),X=h(et,re.props),X.ref=Oa(ee,et,re),X.return=ee,ee=X;break e}a(ee,et);break}else i(ee,et);et=et.sibling}re.type===I?(X=Kr(re.props.children,ee.mode,Ae,re.key),X.return=ee,ee=X):(Ae=ll(re.type,re.key,re.props,null,ee.mode,Ae),Ae.ref=Oa(ee,X,re),Ae.return=ee,ee=Ae)}return E(ee);case z:e:{for(et=re.key;X!==null;){if(X.key===et)if(X.tag===4&&X.stateNode.containerInfo===re.containerInfo&&X.stateNode.implementation===re.implementation){a(ee,X.sibling),X=h(X,re.children||[]),X.return=ee,ee=X;break e}else{a(ee,X);break}else i(ee,X);X=X.sibling}X=Lu(re,ee.mode,Ae),X.return=ee,ee=X}return E(ee);case oe:return et=re._init,Zt(ee,X,et(re._payload),Ae)}if(We(re))return He(ee,X,re,Ae);if(pe(re))return qe(ee,X,re,Ae);Oo(ee,re)}return typeof re=="string"&&re!==""||typeof re=="number"?(re=""+re,X!==null&&X.tag===6?(a(ee,X.sibling),X=h(X,re),X.return=ee,ee=X):(a(ee,X),X=Pu(re,ee.mode,Ae),X.return=ee,ee=X),E(ee)):a(ee,X)}return Zt}var As=Ih(!0),Uh=Ih(!1),zo=pr(null),jo=null,Ns=null,Bc=null;function Vc(){Bc=Ns=jo=null}function Hc(t){var i=zo.current;Bt(zo),t._currentValue=i}function Gc(t,i,a){for(;t!==null;){var u=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),t===a)break;t=t.return}}function Rs(t,i){jo=t,Bc=Ns=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&i)!==0&&(Ln=!0),t.firstContext=null)}function Qn(t){var i=t._currentValue;if(Bc!==t)if(t={context:t,memoizedValue:i,next:null},Ns===null){if(jo===null)throw Error(n(308));Ns=t,jo.dependencies={lanes:0,firstContext:t}}else Ns=Ns.next=t;return i}var Hr=null;function Wc(t){Hr===null?Hr=[t]:Hr.push(t)}function kh(t,i,a,u){var h=i.interleaved;return h===null?(a.next=a,Wc(i)):(a.next=h.next,h.next=a),i.interleaved=a,Hi(t,u)}function Hi(t,i){t.lanes|=i;var a=t.alternate;for(a!==null&&(a.lanes|=i),a=t,t=t.return;t!==null;)t.childLanes|=i,a=t.alternate,a!==null&&(a.childLanes|=i),a=t,t=t.return;return a.tag===3?a.stateNode:null}var xr=!1;function Xc(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Fh(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Gi(t,i){return{eventTime:t,lane:i,tag:0,payload:null,callback:null,next:null}}function vr(t,i,a){var u=t.updateQueue;if(u===null)return null;if(u=u.shared,(Nt&2)!==0){var h=u.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),u.pending=i,Hi(t,a)}return h=u.interleaved,h===null?(i.next=i,Wc(u)):(i.next=h.next,h.next=i),u.interleaved=i,Hi(t,a)}function Bo(t,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var u=i.lanes;u&=t.pendingLanes,a|=u,i.lanes=a,on(t,a)}}function Oh(t,i){var a=t.updateQueue,u=t.alternate;if(u!==null&&(u=u.updateQueue,a===u)){var h=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var E={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};m===null?h=m=E:m=m.next=E,a=a.next}while(a!==null);m===null?h=m=i:m=m.next=i}else h=m=i;a={baseState:u.baseState,firstBaseUpdate:h,lastBaseUpdate:m,shared:u.shared,effects:u.effects},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=i:t.next=i,a.lastBaseUpdate=i}function Vo(t,i,a,u){var h=t.updateQueue;xr=!1;var m=h.firstBaseUpdate,E=h.lastBaseUpdate,F=h.shared.pending;if(F!==null){h.shared.pending=null;var W=F,de=W.next;W.next=null,E===null?m=de:E.next=de,E=W;var we=t.alternate;we!==null&&(we=we.updateQueue,F=we.lastBaseUpdate,F!==E&&(F===null?we.firstBaseUpdate=de:F.next=de,we.lastBaseUpdate=W))}if(m!==null){var Me=h.baseState;E=0,we=de=W=null,F=m;do{var be=F.lane,Fe=F.eventTime;if((u&be)===be){we!==null&&(we=we.next={eventTime:Fe,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var He=t,qe=F;switch(be=i,Fe=a,qe.tag){case 1:if(He=qe.payload,typeof He=="function"){Me=He.call(Fe,Me,be);break e}Me=He;break e;case 3:He.flags=He.flags&-65537|128;case 0:if(He=qe.payload,be=typeof He=="function"?He.call(Fe,Me,be):He,be==null)break e;Me=se({},Me,be);break e;case 2:xr=!0}}F.callback!==null&&F.lane!==0&&(t.flags|=64,be=h.effects,be===null?h.effects=[F]:be.push(F))}else Fe={eventTime:Fe,lane:be,tag:F.tag,payload:F.payload,callback:F.callback,next:null},we===null?(de=we=Fe,W=Me):we=we.next=Fe,E|=be;if(F=F.next,F===null){if(F=h.shared.pending,F===null)break;be=F,F=be.next,be.next=null,h.lastBaseUpdate=be,h.shared.pending=null}}while(!0);if(we===null&&(W=Me),h.baseState=W,h.firstBaseUpdate=de,h.lastBaseUpdate=we,i=h.shared.interleaved,i!==null){h=i;do E|=h.lane,h=h.next;while(h!==i)}else m===null&&(h.shared.lanes=0);Xr|=E,t.lanes=E,t.memoizedState=Me}}function zh(t,i,a){if(t=i.effects,i.effects=null,t!==null)for(i=0;i<t.length;i++){var u=t[i],h=u.callback;if(h!==null){if(u.callback=null,u=a,typeof h!="function")throw Error(n(191,h));h.call(u)}}}var za={},Ci=pr(za),ja=pr(za),Ba=pr(za);function Gr(t){if(t===za)throw Error(n(174));return t}function $c(t,i){switch(zt(Ba,i),zt(ja,t),zt(Ci,za),t=i.nodeType,t){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Xe(null,"");break;default:t=t===8?i.parentNode:i,i=t.namespaceURI||null,t=t.tagName,i=Xe(i,t)}Bt(Ci),zt(Ci,i)}function Ps(){Bt(Ci),Bt(ja),Bt(Ba)}function jh(t){Gr(Ba.current);var i=Gr(Ci.current),a=Xe(i,t.type);i!==a&&(zt(ja,t),zt(Ci,a))}function qc(t){ja.current===t&&(Bt(Ci),Bt(ja))}var Wt=pr(0);function Ho(t){for(var i=t;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Yc=[];function Kc(){for(var t=0;t<Yc.length;t++)Yc[t]._workInProgressVersionPrimary=null;Yc.length=0}var Go=N.ReactCurrentDispatcher,Zc=N.ReactCurrentBatchConfig,Wr=0,Xt=null,en=null,ln=null,Wo=!1,Va=!1,Ha=0,w0=0;function yn(){throw Error(n(321))}function Qc(t,i){if(i===null)return!1;for(var a=0;a<i.length&&a<t.length;a++)if(!ai(t[a],i[a]))return!1;return!0}function Jc(t,i,a,u,h,m){if(Wr=m,Xt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Go.current=t===null||t.memoizedState===null?C0:A0,t=a(u,h),Va){m=0;do{if(Va=!1,Ha=0,25<=m)throw Error(n(301));m+=1,ln=en=null,i.updateQueue=null,Go.current=N0,t=a(u,h)}while(Va)}if(Go.current=qo,i=en!==null&&en.next!==null,Wr=0,ln=en=Xt=null,Wo=!1,i)throw Error(n(300));return t}function eu(){var t=Ha!==0;return Ha=0,t}function Ai(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?Xt.memoizedState=ln=t:ln=ln.next=t,ln}function Jn(){if(en===null){var t=Xt.alternate;t=t!==null?t.memoizedState:null}else t=en.next;var i=ln===null?Xt.memoizedState:ln.next;if(i!==null)ln=i,en=t;else{if(t===null)throw Error(n(310));en=t,t={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},ln===null?Xt.memoizedState=ln=t:ln=ln.next=t}return ln}function Ga(t,i){return typeof i=="function"?i(t):i}function tu(t){var i=Jn(),a=i.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var u=en,h=u.baseQueue,m=a.pending;if(m!==null){if(h!==null){var E=h.next;h.next=m.next,m.next=E}u.baseQueue=h=m,a.pending=null}if(h!==null){m=h.next,u=u.baseState;var F=E=null,W=null,de=m;do{var we=de.lane;if((Wr&we)===we)W!==null&&(W=W.next={lane:0,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null}),u=de.hasEagerState?de.eagerState:t(u,de.action);else{var Me={lane:we,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null};W===null?(F=W=Me,E=u):W=W.next=Me,Xt.lanes|=we,Xr|=we}de=de.next}while(de!==null&&de!==m);W===null?E=u:W.next=F,ai(u,i.memoizedState)||(Ln=!0),i.memoizedState=u,i.baseState=E,i.baseQueue=W,a.lastRenderedState=u}if(t=a.interleaved,t!==null){h=t;do m=h.lane,Xt.lanes|=m,Xr|=m,h=h.next;while(h!==t)}else h===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function nu(t){var i=Jn(),a=i.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var u=a.dispatch,h=a.pending,m=i.memoizedState;if(h!==null){a.pending=null;var E=h=h.next;do m=t(m,E.action),E=E.next;while(E!==h);ai(m,i.memoizedState)||(Ln=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),a.lastRenderedState=m}return[m,u]}function Bh(){}function Vh(t,i){var a=Xt,u=Jn(),h=i(),m=!ai(u.memoizedState,h);if(m&&(u.memoizedState=h,Ln=!0),u=u.queue,iu(Wh.bind(null,a,u,t),[t]),u.getSnapshot!==i||m||ln!==null&&ln.memoizedState.tag&1){if(a.flags|=2048,Wa(9,Gh.bind(null,a,u,h,i),void 0,null),cn===null)throw Error(n(349));(Wr&30)!==0||Hh(a,i,h)}return h}function Hh(t,i,a){t.flags|=16384,t={getSnapshot:i,value:a},i=Xt.updateQueue,i===null?(i={lastEffect:null,stores:null},Xt.updateQueue=i,i.stores=[t]):(a=i.stores,a===null?i.stores=[t]:a.push(t))}function Gh(t,i,a,u){i.value=a,i.getSnapshot=u,Xh(i)&&$h(t)}function Wh(t,i,a){return a(function(){Xh(i)&&$h(t)})}function Xh(t){var i=t.getSnapshot;t=t.value;try{var a=i();return!ai(t,a)}catch{return!0}}function $h(t){var i=Hi(t,1);i!==null&&di(i,t,1,-1)}function qh(t){var i=Ai();return typeof t=="function"&&(t=t()),i.memoizedState=i.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ga,lastRenderedState:t},i.queue=t,t=t.dispatch=T0.bind(null,Xt,t),[i.memoizedState,t]}function Wa(t,i,a,u){return t={tag:t,create:i,destroy:a,deps:u,next:null},i=Xt.updateQueue,i===null?(i={lastEffect:null,stores:null},Xt.updateQueue=i,i.lastEffect=t.next=t):(a=i.lastEffect,a===null?i.lastEffect=t.next=t:(u=a.next,a.next=t,t.next=u,i.lastEffect=t)),t}function Yh(){return Jn().memoizedState}function Xo(t,i,a,u){var h=Ai();Xt.flags|=t,h.memoizedState=Wa(1|i,a,void 0,u===void 0?null:u)}function $o(t,i,a,u){var h=Jn();u=u===void 0?null:u;var m=void 0;if(en!==null){var E=en.memoizedState;if(m=E.destroy,u!==null&&Qc(u,E.deps)){h.memoizedState=Wa(i,a,m,u);return}}Xt.flags|=t,h.memoizedState=Wa(1|i,a,m,u)}function Kh(t,i){return Xo(8390656,8,t,i)}function iu(t,i){return $o(2048,8,t,i)}function Zh(t,i){return $o(4,2,t,i)}function Qh(t,i){return $o(4,4,t,i)}function Jh(t,i){if(typeof i=="function")return t=t(),i(t),function(){i(null)};if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function ep(t,i,a){return a=a!=null?a.concat([t]):null,$o(4,4,Jh.bind(null,i,t),a)}function ru(){}function tp(t,i){var a=Jn();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&Qc(i,u[1])?u[0]:(a.memoizedState=[t,i],t)}function np(t,i){var a=Jn();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&Qc(i,u[1])?u[0]:(t=t(),a.memoizedState=[t,i],t)}function ip(t,i,a){return(Wr&21)===0?(t.baseState&&(t.baseState=!1,Ln=!0),t.memoizedState=a):(ai(a,i)||(a=Ot(),Xt.lanes|=a,Xr|=a,t.baseState=!0),i)}function M0(t,i){var a=At;At=a!==0&&4>a?a:4,t(!0);var u=Zc.transition;Zc.transition={};try{t(!1),i()}finally{At=a,Zc.transition=u}}function rp(){return Jn().memoizedState}function E0(t,i,a){var u=br(t);if(a={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null},sp(t))ap(i,a);else if(a=kh(t,i,a,u),a!==null){var h=An();di(a,t,u,h),op(a,i,u)}}function T0(t,i,a){var u=br(t),h={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null};if(sp(t))ap(i,h);else{var m=t.alternate;if(t.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var E=i.lastRenderedState,F=m(E,a);if(h.hasEagerState=!0,h.eagerState=F,ai(F,E)){var W=i.interleaved;W===null?(h.next=h,Wc(i)):(h.next=W.next,W.next=h),i.interleaved=h;return}}catch{}finally{}a=kh(t,i,h,u),a!==null&&(h=An(),di(a,t,u,h),op(a,i,u))}}function sp(t){var i=t.alternate;return t===Xt||i!==null&&i===Xt}function ap(t,i){Va=Wo=!0;var a=t.pending;a===null?i.next=i:(i.next=a.next,a.next=i),t.pending=i}function op(t,i,a){if((a&4194240)!==0){var u=i.lanes;u&=t.pendingLanes,a|=u,i.lanes=a,on(t,a)}}var qo={readContext:Qn,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useInsertionEffect:yn,useLayoutEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useMutableSource:yn,useSyncExternalStore:yn,useId:yn,unstable_isNewReconciler:!1},C0={readContext:Qn,useCallback:function(t,i){return Ai().memoizedState=[t,i===void 0?null:i],t},useContext:Qn,useEffect:Kh,useImperativeHandle:function(t,i,a){return a=a!=null?a.concat([t]):null,Xo(4194308,4,Jh.bind(null,i,t),a)},useLayoutEffect:function(t,i){return Xo(4194308,4,t,i)},useInsertionEffect:function(t,i){return Xo(4,2,t,i)},useMemo:function(t,i){var a=Ai();return i=i===void 0?null:i,t=t(),a.memoizedState=[t,i],t},useReducer:function(t,i,a){var u=Ai();return i=a!==void 0?a(i):i,u.memoizedState=u.baseState=i,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},u.queue=t,t=t.dispatch=E0.bind(null,Xt,t),[u.memoizedState,t]},useRef:function(t){var i=Ai();return t={current:t},i.memoizedState=t},useState:qh,useDebugValue:ru,useDeferredValue:function(t){return Ai().memoizedState=t},useTransition:function(){var t=qh(!1),i=t[0];return t=M0.bind(null,t[1]),Ai().memoizedState=t,[i,t]},useMutableSource:function(){},useSyncExternalStore:function(t,i,a){var u=Xt,h=Ai();if(Ht){if(a===void 0)throw Error(n(407));a=a()}else{if(a=i(),cn===null)throw Error(n(349));(Wr&30)!==0||Hh(u,i,a)}h.memoizedState=a;var m={value:a,getSnapshot:i};return h.queue=m,Kh(Wh.bind(null,u,m,t),[t]),u.flags|=2048,Wa(9,Gh.bind(null,u,m,a,i),void 0,null),a},useId:function(){var t=Ai(),i=cn.identifierPrefix;if(Ht){var a=Vi,u=Bi;a=(u&~(1<<32-ht(u)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ha++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=w0++,i=":"+i+"r"+a.toString(32)+":";return t.memoizedState=i},unstable_isNewReconciler:!1},A0={readContext:Qn,useCallback:tp,useContext:Qn,useEffect:iu,useImperativeHandle:ep,useInsertionEffect:Zh,useLayoutEffect:Qh,useMemo:np,useReducer:tu,useRef:Yh,useState:function(){return tu(Ga)},useDebugValue:ru,useDeferredValue:function(t){var i=Jn();return ip(i,en.memoizedState,t)},useTransition:function(){var t=tu(Ga)[0],i=Jn().memoizedState;return[t,i]},useMutableSource:Bh,useSyncExternalStore:Vh,useId:rp,unstable_isNewReconciler:!1},N0={readContext:Qn,useCallback:tp,useContext:Qn,useEffect:iu,useImperativeHandle:ep,useInsertionEffect:Zh,useLayoutEffect:Qh,useMemo:np,useReducer:nu,useRef:Yh,useState:function(){return nu(Ga)},useDebugValue:ru,useDeferredValue:function(t){var i=Jn();return en===null?i.memoizedState=t:ip(i,en.memoizedState,t)},useTransition:function(){var t=nu(Ga)[0],i=Jn().memoizedState;return[t,i]},useMutableSource:Bh,useSyncExternalStore:Vh,useId:rp,unstable_isNewReconciler:!1};function li(t,i){if(t&&t.defaultProps){i=se({},i),t=t.defaultProps;for(var a in t)i[a]===void 0&&(i[a]=t[a]);return i}return i}function su(t,i,a,u){i=t.memoizedState,a=a(u,i),a=a==null?i:se({},i,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Yo={isMounted:function(t){return(t=t._reactInternals)?le(t)===t:!1},enqueueSetState:function(t,i,a){t=t._reactInternals;var u=An(),h=br(t),m=Gi(u,h);m.payload=i,a!=null&&(m.callback=a),i=vr(t,m,h),i!==null&&(di(i,t,h,u),Bo(i,t,h))},enqueueReplaceState:function(t,i,a){t=t._reactInternals;var u=An(),h=br(t),m=Gi(u,h);m.tag=1,m.payload=i,a!=null&&(m.callback=a),i=vr(t,m,h),i!==null&&(di(i,t,h,u),Bo(i,t,h))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var a=An(),u=br(t),h=Gi(a,u);h.tag=2,i!=null&&(h.callback=i),i=vr(t,h,u),i!==null&&(di(i,t,u,a),Bo(i,t,u))}};function lp(t,i,a,u,h,m,E){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(u,m,E):i.prototype&&i.prototype.isPureReactComponent?!Pa(a,u)||!Pa(h,m):!0}function cp(t,i,a){var u=!1,h=mr,m=i.contextType;return typeof m=="object"&&m!==null?m=Qn(m):(h=Pn(i)?jr:_n.current,u=i.contextTypes,m=(u=u!=null)?Ms(t,h):mr),i=new i(a,m),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Yo,t.stateNode=i,i._reactInternals=t,u&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=h,t.__reactInternalMemoizedMaskedChildContext=m),i}function up(t,i,a,u){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,u),i.state!==t&&Yo.enqueueReplaceState(i,i.state,null)}function au(t,i,a,u){var h=t.stateNode;h.props=a,h.state=t.memoizedState,h.refs={},Xc(t);var m=i.contextType;typeof m=="object"&&m!==null?h.context=Qn(m):(m=Pn(i)?jr:_n.current,h.context=Ms(t,m)),h.state=t.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(su(t,i,m,a),h.state=t.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(i=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),i!==h.state&&Yo.enqueueReplaceState(h,h.state,null),Vo(t,a,h,u),h.state=t.memoizedState),typeof h.componentDidMount=="function"&&(t.flags|=4194308)}function Ls(t,i){try{var a="",u=i;do a+=J(u),u=u.return;while(u);var h=a}catch(m){h=`
Error generating stack: `+m.message+`
`+m.stack}return{value:t,source:i,stack:h,digest:null}}function ou(t,i,a){return{value:t,source:null,stack:a??null,digest:i??null}}function lu(t,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var R0=typeof WeakMap=="function"?WeakMap:Map;function dp(t,i,a){a=Gi(-1,a),a.tag=3,a.payload={element:null};var u=i.value;return a.callback=function(){nl||(nl=!0,wu=u),lu(t,i)},a}function fp(t,i,a){a=Gi(-1,a),a.tag=3;var u=t.type.getDerivedStateFromError;if(typeof u=="function"){var h=i.value;a.payload=function(){return u(h)},a.callback=function(){lu(t,i)}}var m=t.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){lu(t,i),typeof u!="function"&&(yr===null?yr=new Set([this]):yr.add(this));var E=i.stack;this.componentDidCatch(i.value,{componentStack:E!==null?E:""})}),a}function hp(t,i,a){var u=t.pingCache;if(u===null){u=t.pingCache=new R0;var h=new Set;u.set(i,h)}else h=u.get(i),h===void 0&&(h=new Set,u.set(i,h));h.has(a)||(h.add(a),t=G0.bind(null,t,i,a),i.then(t,t))}function pp(t){do{var i;if((i=t.tag===13)&&(i=t.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return t;t=t.return}while(t!==null);return null}function mp(t,i,a,u,h){return(t.mode&1)===0?(t===i?t.flags|=65536:(t.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Gi(-1,1),i.tag=2,vr(a,i,1))),a.lanes|=1),t):(t.flags|=65536,t.lanes=h,t)}var P0=N.ReactCurrentOwner,Ln=!1;function Cn(t,i,a,u){i.child=t===null?Uh(i,null,a,u):As(i,t.child,a,u)}function gp(t,i,a,u,h){a=a.render;var m=i.ref;return Rs(i,h),u=Jc(t,i,a,u,m,h),a=eu(),t!==null&&!Ln?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~h,Wi(t,i,h)):(Ht&&a&&kc(i),i.flags|=1,Cn(t,i,u,h),i.child)}function xp(t,i,a,u,h){if(t===null){var m=a.type;return typeof m=="function"&&!Ru(m)&&m.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=m,vp(t,i,m,u,h)):(t=ll(a.type,null,u,i,i.mode,h),t.ref=i.ref,t.return=i,i.child=t)}if(m=t.child,(t.lanes&h)===0){var E=m.memoizedProps;if(a=a.compare,a=a!==null?a:Pa,a(E,u)&&t.ref===i.ref)return Wi(t,i,h)}return i.flags|=1,t=Mr(m,u),t.ref=i.ref,t.return=i,i.child=t}function vp(t,i,a,u,h){if(t!==null){var m=t.memoizedProps;if(Pa(m,u)&&t.ref===i.ref)if(Ln=!1,i.pendingProps=u=m,(t.lanes&h)!==0)(t.flags&131072)!==0&&(Ln=!0);else return i.lanes=t.lanes,Wi(t,i,h)}return cu(t,i,a,u,h)}function _p(t,i,a){var u=i.pendingProps,h=u.children,m=t!==null?t.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},zt(Is,Vn),Vn|=a;else{if((a&1073741824)===0)return t=m!==null?m.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:t,cachePool:null,transitions:null},i.updateQueue=null,zt(Is,Vn),Vn|=t,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=m!==null?m.baseLanes:a,zt(Is,Vn),Vn|=u}else m!==null?(u=m.baseLanes|a,i.memoizedState=null):u=a,zt(Is,Vn),Vn|=u;return Cn(t,i,h,a),i.child}function yp(t,i){var a=i.ref;(t===null&&a!==null||t!==null&&t.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function cu(t,i,a,u,h){var m=Pn(a)?jr:_n.current;return m=Ms(i,m),Rs(i,h),a=Jc(t,i,a,u,m,h),u=eu(),t!==null&&!Ln?(i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~h,Wi(t,i,h)):(Ht&&u&&kc(i),i.flags|=1,Cn(t,i,a,h),i.child)}function Sp(t,i,a,u,h){if(Pn(a)){var m=!0;Do(i)}else m=!1;if(Rs(i,h),i.stateNode===null)Zo(t,i),cp(i,a,u),au(i,a,u,h),u=!0;else if(t===null){var E=i.stateNode,F=i.memoizedProps;E.props=F;var W=E.context,de=a.contextType;typeof de=="object"&&de!==null?de=Qn(de):(de=Pn(a)?jr:_n.current,de=Ms(i,de));var we=a.getDerivedStateFromProps,Me=typeof we=="function"||typeof E.getSnapshotBeforeUpdate=="function";Me||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(F!==u||W!==de)&&up(i,E,u,de),xr=!1;var be=i.memoizedState;E.state=be,Vo(i,u,E,h),W=i.memoizedState,F!==u||be!==W||Rn.current||xr?(typeof we=="function"&&(su(i,a,we,u),W=i.memoizedState),(F=xr||lp(i,a,F,u,be,W,de))?(Me||typeof E.UNSAFE_componentWillMount!="function"&&typeof E.componentWillMount!="function"||(typeof E.componentWillMount=="function"&&E.componentWillMount(),typeof E.UNSAFE_componentWillMount=="function"&&E.UNSAFE_componentWillMount()),typeof E.componentDidMount=="function"&&(i.flags|=4194308)):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=W),E.props=u,E.state=W,E.context=de,u=F):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{E=i.stateNode,Fh(t,i),F=i.memoizedProps,de=i.type===i.elementType?F:li(i.type,F),E.props=de,Me=i.pendingProps,be=E.context,W=a.contextType,typeof W=="object"&&W!==null?W=Qn(W):(W=Pn(a)?jr:_n.current,W=Ms(i,W));var Fe=a.getDerivedStateFromProps;(we=typeof Fe=="function"||typeof E.getSnapshotBeforeUpdate=="function")||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(F!==Me||be!==W)&&up(i,E,u,W),xr=!1,be=i.memoizedState,E.state=be,Vo(i,u,E,h);var He=i.memoizedState;F!==Me||be!==He||Rn.current||xr?(typeof Fe=="function"&&(su(i,a,Fe,u),He=i.memoizedState),(de=xr||lp(i,a,de,u,be,He,W)||!1)?(we||typeof E.UNSAFE_componentWillUpdate!="function"&&typeof E.componentWillUpdate!="function"||(typeof E.componentWillUpdate=="function"&&E.componentWillUpdate(u,He,W),typeof E.UNSAFE_componentWillUpdate=="function"&&E.UNSAFE_componentWillUpdate(u,He,W)),typeof E.componentDidUpdate=="function"&&(i.flags|=4),typeof E.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof E.componentDidUpdate!="function"||F===t.memoizedProps&&be===t.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||F===t.memoizedProps&&be===t.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=He),E.props=u,E.state=He,E.context=W,u=de):(typeof E.componentDidUpdate!="function"||F===t.memoizedProps&&be===t.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||F===t.memoizedProps&&be===t.memoizedState||(i.flags|=1024),u=!1)}return uu(t,i,a,u,m,h)}function uu(t,i,a,u,h,m){yp(t,i);var E=(i.flags&128)!==0;if(!u&&!E)return h&&Th(i,a,!1),Wi(t,i,m);u=i.stateNode,P0.current=i;var F=E&&typeof a.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,t!==null&&E?(i.child=As(i,t.child,null,m),i.child=As(i,null,F,m)):Cn(t,i,F,m),i.memoizedState=u.state,h&&Th(i,a,!0),i.child}function bp(t){var i=t.stateNode;i.pendingContext?Mh(t,i.pendingContext,i.pendingContext!==i.context):i.context&&Mh(t,i.context,!1),$c(t,i.containerInfo)}function wp(t,i,a,u,h){return Cs(),jc(h),i.flags|=256,Cn(t,i,a,u),i.child}var du={dehydrated:null,treeContext:null,retryLane:0};function fu(t){return{baseLanes:t,cachePool:null,transitions:null}}function Mp(t,i,a){var u=i.pendingProps,h=Wt.current,m=!1,E=(i.flags&128)!==0,F;if((F=E)||(F=t!==null&&t.memoizedState===null?!1:(h&2)!==0),F?(m=!0,i.flags&=-129):(t===null||t.memoizedState!==null)&&(h|=1),zt(Wt,h&1),t===null)return zc(i),t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((i.mode&1)===0?i.lanes=1:t.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(E=u.children,t=u.fallback,m?(u=i.mode,m=i.child,E={mode:"hidden",children:E},(u&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=E):m=cl(E,u,0,null),t=Kr(t,u,a,null),m.return=i,t.return=i,m.sibling=t,i.child=m,i.child.memoizedState=fu(a),i.memoizedState=du,t):hu(i,E));if(h=t.memoizedState,h!==null&&(F=h.dehydrated,F!==null))return L0(t,i,E,u,F,h,a);if(m){m=u.fallback,E=i.mode,h=t.child,F=h.sibling;var W={mode:"hidden",children:u.children};return(E&1)===0&&i.child!==h?(u=i.child,u.childLanes=0,u.pendingProps=W,i.deletions=null):(u=Mr(h,W),u.subtreeFlags=h.subtreeFlags&14680064),F!==null?m=Mr(F,m):(m=Kr(m,E,a,null),m.flags|=2),m.return=i,u.return=i,u.sibling=m,i.child=u,u=m,m=i.child,E=t.child.memoizedState,E=E===null?fu(a):{baseLanes:E.baseLanes|a,cachePool:null,transitions:E.transitions},m.memoizedState=E,m.childLanes=t.childLanes&~a,i.memoizedState=du,u}return m=t.child,t=m.sibling,u=Mr(m,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=a),u.return=i,u.sibling=null,t!==null&&(a=i.deletions,a===null?(i.deletions=[t],i.flags|=16):a.push(t)),i.child=u,i.memoizedState=null,u}function hu(t,i){return i=cl({mode:"visible",children:i},t.mode,0,null),i.return=t,t.child=i}function Ko(t,i,a,u){return u!==null&&jc(u),As(i,t.child,null,a),t=hu(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function L0(t,i,a,u,h,m,E){if(a)return i.flags&256?(i.flags&=-257,u=ou(Error(n(422))),Ko(t,i,E,u)):i.memoizedState!==null?(i.child=t.child,i.flags|=128,null):(m=u.fallback,h=i.mode,u=cl({mode:"visible",children:u.children},h,0,null),m=Kr(m,h,E,null),m.flags|=2,u.return=i,m.return=i,u.sibling=m,i.child=u,(i.mode&1)!==0&&As(i,t.child,null,E),i.child.memoizedState=fu(E),i.memoizedState=du,m);if((i.mode&1)===0)return Ko(t,i,E,null);if(h.data==="$!"){if(u=h.nextSibling&&h.nextSibling.dataset,u)var F=u.dgst;return u=F,m=Error(n(419)),u=ou(m,u,void 0),Ko(t,i,E,u)}if(F=(E&t.childLanes)!==0,Ln||F){if(u=cn,u!==null){switch(E&-E){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(u.suspendedLanes|E))!==0?0:h,h!==0&&h!==m.retryLane&&(m.retryLane=h,Hi(t,h),di(u,t,h,-1))}return Nu(),u=ou(Error(n(421))),Ko(t,i,E,u)}return h.data==="$?"?(i.flags|=128,i.child=t.child,i=W0.bind(null,t),h._reactRetry=i,null):(t=m.treeContext,Bn=hr(h.nextSibling),jn=i,Ht=!0,oi=null,t!==null&&(Kn[Zn++]=Bi,Kn[Zn++]=Vi,Kn[Zn++]=Br,Bi=t.id,Vi=t.overflow,Br=i),i=hu(i,u.children),i.flags|=4096,i)}function Ep(t,i,a){t.lanes|=i;var u=t.alternate;u!==null&&(u.lanes|=i),Gc(t.return,i,a)}function pu(t,i,a,u,h){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:a,tailMode:h}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=u,m.tail=a,m.tailMode=h)}function Tp(t,i,a){var u=i.pendingProps,h=u.revealOrder,m=u.tail;if(Cn(t,i,u.children,a),u=Wt.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Ep(t,a,i);else if(t.tag===19)Ep(t,a,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}u&=1}if(zt(Wt,u),(i.mode&1)===0)i.memoizedState=null;else switch(h){case"forwards":for(a=i.child,h=null;a!==null;)t=a.alternate,t!==null&&Ho(t)===null&&(h=a),a=a.sibling;a=h,a===null?(h=i.child,i.child=null):(h=a.sibling,a.sibling=null),pu(i,!1,h,a,m);break;case"backwards":for(a=null,h=i.child,i.child=null;h!==null;){if(t=h.alternate,t!==null&&Ho(t)===null){i.child=h;break}t=h.sibling,h.sibling=a,a=h,h=t}pu(i,!0,a,null,m);break;case"together":pu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Zo(t,i){(i.mode&1)===0&&t!==null&&(t.alternate=null,i.alternate=null,i.flags|=2)}function Wi(t,i,a){if(t!==null&&(i.dependencies=t.dependencies),Xr|=i.lanes,(a&i.childLanes)===0)return null;if(t!==null&&i.child!==t.child)throw Error(n(153));if(i.child!==null){for(t=i.child,a=Mr(t,t.pendingProps),i.child=a,a.return=i;t.sibling!==null;)t=t.sibling,a=a.sibling=Mr(t,t.pendingProps),a.return=i;a.sibling=null}return i.child}function D0(t,i,a){switch(i.tag){case 3:bp(i),Cs();break;case 5:jh(i);break;case 1:Pn(i.type)&&Do(i);break;case 4:$c(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,h=i.memoizedProps.value;zt(zo,u._currentValue),u._currentValue=h;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(zt(Wt,Wt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Mp(t,i,a):(zt(Wt,Wt.current&1),t=Wi(t,i,a),t!==null?t.sibling:null);zt(Wt,Wt.current&1);break;case 19:if(u=(a&i.childLanes)!==0,(t.flags&128)!==0){if(u)return Tp(t,i,a);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),zt(Wt,Wt.current),u)break;return null;case 22:case 23:return i.lanes=0,_p(t,i,a)}return Wi(t,i,a)}var Cp,mu,Ap,Np;Cp=function(t,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)t.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},mu=function(){},Ap=function(t,i,a,u){var h=t.memoizedProps;if(h!==u){t=i.stateNode,Gr(Ci.current);var m=null;switch(a){case"input":h=G(t,h),u=G(t,u),m=[];break;case"select":h=se({},h,{value:void 0}),u=se({},u,{value:void 0}),m=[];break;case"textarea":h=T(t,h),u=T(t,u),m=[];break;default:typeof h.onClick!="function"&&typeof u.onClick=="function"&&(t.onclick=Ro)}pt(a,u);var E;a=null;for(de in h)if(!u.hasOwnProperty(de)&&h.hasOwnProperty(de)&&h[de]!=null)if(de==="style"){var F=h[de];for(E in F)F.hasOwnProperty(E)&&(a||(a={}),a[E]="")}else de!=="dangerouslySetInnerHTML"&&de!=="children"&&de!=="suppressContentEditableWarning"&&de!=="suppressHydrationWarning"&&de!=="autoFocus"&&(o.hasOwnProperty(de)?m||(m=[]):(m=m||[]).push(de,null));for(de in u){var W=u[de];if(F=h!=null?h[de]:void 0,u.hasOwnProperty(de)&&W!==F&&(W!=null||F!=null))if(de==="style")if(F){for(E in F)!F.hasOwnProperty(E)||W&&W.hasOwnProperty(E)||(a||(a={}),a[E]="");for(E in W)W.hasOwnProperty(E)&&F[E]!==W[E]&&(a||(a={}),a[E]=W[E])}else a||(m||(m=[]),m.push(de,a)),a=W;else de==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,F=F?F.__html:void 0,W!=null&&F!==W&&(m=m||[]).push(de,W)):de==="children"?typeof W!="string"&&typeof W!="number"||(m=m||[]).push(de,""+W):de!=="suppressContentEditableWarning"&&de!=="suppressHydrationWarning"&&(o.hasOwnProperty(de)?(W!=null&&de==="onScroll"&&jt("scroll",t),m||F===W||(m=[])):(m=m||[]).push(de,W))}a&&(m=m||[]).push("style",a);var de=m;(i.updateQueue=de)&&(i.flags|=4)}},Np=function(t,i,a,u){a!==u&&(i.flags|=4)};function Xa(t,i){if(!Ht)switch(t.tailMode){case"hidden":i=t.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var u=null;a!==null;)a.alternate!==null&&(u=a),a=a.sibling;u===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:u.sibling=null}}function Sn(t){var i=t.alternate!==null&&t.alternate.child===t.child,a=0,u=0;if(i)for(var h=t.child;h!==null;)a|=h.lanes|h.childLanes,u|=h.subtreeFlags&14680064,u|=h.flags&14680064,h.return=t,h=h.sibling;else for(h=t.child;h!==null;)a|=h.lanes|h.childLanes,u|=h.subtreeFlags,u|=h.flags,h.return=t,h=h.sibling;return t.subtreeFlags|=u,t.childLanes=a,i}function I0(t,i,a){var u=i.pendingProps;switch(Fc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Sn(i),null;case 1:return Pn(i.type)&&Lo(),Sn(i),null;case 3:return u=i.stateNode,Ps(),Bt(Rn),Bt(_n),Kc(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(t===null||t.child===null)&&(Fo(i)?i.flags|=4:t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,oi!==null&&(Tu(oi),oi=null))),mu(t,i),Sn(i),null;case 5:qc(i);var h=Gr(Ba.current);if(a=i.type,t!==null&&i.stateNode!=null)Ap(t,i,a,u,h),t.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(n(166));return Sn(i),null}if(t=Gr(Ci.current),Fo(i)){u=i.stateNode,a=i.type;var m=i.memoizedProps;switch(u[Ti]=i,u[ka]=m,t=(i.mode&1)!==0,a){case"dialog":jt("cancel",u),jt("close",u);break;case"iframe":case"object":case"embed":jt("load",u);break;case"video":case"audio":for(h=0;h<Da.length;h++)jt(Da[h],u);break;case"source":jt("error",u);break;case"img":case"image":case"link":jt("error",u),jt("load",u);break;case"details":jt("toggle",u);break;case"input":It(u,m),jt("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!m.multiple},jt("invalid",u);break;case"textarea":ie(u,m),jt("invalid",u)}pt(a,m),h=null;for(var E in m)if(m.hasOwnProperty(E)){var F=m[E];E==="children"?typeof F=="string"?u.textContent!==F&&(m.suppressHydrationWarning!==!0&&No(u.textContent,F,t),h=["children",F]):typeof F=="number"&&u.textContent!==""+F&&(m.suppressHydrationWarning!==!0&&No(u.textContent,F,t),h=["children",""+F]):o.hasOwnProperty(E)&&F!=null&&E==="onScroll"&&jt("scroll",u)}switch(a){case"input":ft(u),Ye(u,m,!0);break;case"textarea":ft(u),Se(u);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(u.onclick=Ro)}u=h,i.updateQueue=u,u!==null&&(i.flags|=4)}else{E=h.nodeType===9?h:h.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=ve(a)),t==="http://www.w3.org/1999/xhtml"?a==="script"?(t=E.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof u.is=="string"?t=E.createElement(a,{is:u.is}):(t=E.createElement(a),a==="select"&&(E=t,u.multiple?E.multiple=!0:u.size&&(E.size=u.size))):t=E.createElementNS(t,a),t[Ti]=i,t[ka]=u,Cp(t,i,!1,!1),i.stateNode=t;e:{switch(E=rt(a,u),a){case"dialog":jt("cancel",t),jt("close",t),h=u;break;case"iframe":case"object":case"embed":jt("load",t),h=u;break;case"video":case"audio":for(h=0;h<Da.length;h++)jt(Da[h],t);h=u;break;case"source":jt("error",t),h=u;break;case"img":case"image":case"link":jt("error",t),jt("load",t),h=u;break;case"details":jt("toggle",t),h=u;break;case"input":It(t,u),h=G(t,u),jt("invalid",t);break;case"option":h=u;break;case"select":t._wrapperState={wasMultiple:!!u.multiple},h=se({},u,{value:void 0}),jt("invalid",t);break;case"textarea":ie(t,u),h=T(t,u),jt("invalid",t);break;default:h=u}pt(a,h),F=h;for(m in F)if(F.hasOwnProperty(m)){var W=F[m];m==="style"?it(t,W):m==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,W!=null&&Ue(t,W)):m==="children"?typeof W=="string"?(a!=="textarea"||W!=="")&&dt(t,W):typeof W=="number"&&dt(t,""+W):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?W!=null&&m==="onScroll"&&jt("scroll",t):W!=null&&U(t,m,W,E))}switch(a){case"input":ft(t),Ye(t,u,!1);break;case"textarea":ft(t),Se(t);break;case"option":u.value!=null&&t.setAttribute("value",""+Ce(u.value));break;case"select":t.multiple=!!u.multiple,m=u.value,m!=null?L(t,!!u.multiple,m,!1):u.defaultValue!=null&&L(t,!!u.multiple,u.defaultValue,!0);break;default:typeof h.onClick=="function"&&(t.onclick=Ro)}switch(a){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Sn(i),null;case 6:if(t&&i.stateNode!=null)Np(t,i,t.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(n(166));if(a=Gr(Ba.current),Gr(Ci.current),Fo(i)){if(u=i.stateNode,a=i.memoizedProps,u[Ti]=i,(m=u.nodeValue!==a)&&(t=jn,t!==null))switch(t.tag){case 3:No(u.nodeValue,a,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&No(u.nodeValue,a,(t.mode&1)!==0)}m&&(i.flags|=4)}else u=(a.nodeType===9?a:a.ownerDocument).createTextNode(u),u[Ti]=i,i.stateNode=u}return Sn(i),null;case 13:if(Bt(Wt),u=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Ht&&Bn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Lh(),Cs(),i.flags|=98560,m=!1;else if(m=Fo(i),u!==null&&u.dehydrated!==null){if(t===null){if(!m)throw Error(n(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(n(317));m[Ti]=i}else Cs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Sn(i),m=!1}else oi!==null&&(Tu(oi),oi=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(u=u!==null,u!==(t!==null&&t.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(t===null||(Wt.current&1)!==0?tn===0&&(tn=3):Nu())),i.updateQueue!==null&&(i.flags|=4),Sn(i),null);case 4:return Ps(),mu(t,i),t===null&&Ia(i.stateNode.containerInfo),Sn(i),null;case 10:return Hc(i.type._context),Sn(i),null;case 17:return Pn(i.type)&&Lo(),Sn(i),null;case 19:if(Bt(Wt),m=i.memoizedState,m===null)return Sn(i),null;if(u=(i.flags&128)!==0,E=m.rendering,E===null)if(u)Xa(m,!1);else{if(tn!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(E=Ho(t),E!==null){for(i.flags|=128,Xa(m,!1),u=E.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=a,a=i.child;a!==null;)m=a,t=u,m.flags&=14680066,E=m.alternate,E===null?(m.childLanes=0,m.lanes=t,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=E.childLanes,m.lanes=E.lanes,m.child=E.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=E.memoizedProps,m.memoizedState=E.memoizedState,m.updateQueue=E.updateQueue,m.type=E.type,t=E.dependencies,m.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),a=a.sibling;return zt(Wt,Wt.current&1|2),i.child}t=t.sibling}m.tail!==null&&te()>Us&&(i.flags|=128,u=!0,Xa(m,!1),i.lanes=4194304)}else{if(!u)if(t=Ho(E),t!==null){if(i.flags|=128,u=!0,a=t.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Xa(m,!0),m.tail===null&&m.tailMode==="hidden"&&!E.alternate&&!Ht)return Sn(i),null}else 2*te()-m.renderingStartTime>Us&&a!==1073741824&&(i.flags|=128,u=!0,Xa(m,!1),i.lanes=4194304);m.isBackwards?(E.sibling=i.child,i.child=E):(a=m.last,a!==null?a.sibling=E:i.child=E,m.last=E)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=te(),i.sibling=null,a=Wt.current,zt(Wt,u?a&1|2:a&1),i):(Sn(i),null);case 22:case 23:return Au(),u=i.memoizedState!==null,t!==null&&t.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(Vn&1073741824)!==0&&(Sn(i),i.subtreeFlags&6&&(i.flags|=8192)):Sn(i),null;case 24:return null;case 25:return null}throw Error(n(156,i.tag))}function U0(t,i){switch(Fc(i),i.tag){case 1:return Pn(i.type)&&Lo(),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return Ps(),Bt(Rn),Bt(_n),Kc(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 5:return qc(i),null;case 13:if(Bt(Wt),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(n(340));Cs()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return Bt(Wt),null;case 4:return Ps(),null;case 10:return Hc(i.type._context),null;case 22:case 23:return Au(),null;case 24:return null;default:return null}}var Qo=!1,bn=!1,k0=typeof WeakSet=="function"?WeakSet:Set,Be=null;function Ds(t,i){var a=t.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(u){Yt(t,i,u)}else a.current=null}function gu(t,i,a){try{a()}catch(u){Yt(t,i,u)}}var Rp=!1;function F0(t,i){if(Ac=vo,t=lh(),yc(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var u=a.getSelection&&a.getSelection();if(u&&u.rangeCount!==0){a=u.anchorNode;var h=u.anchorOffset,m=u.focusNode;u=u.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var E=0,F=-1,W=-1,de=0,we=0,Me=t,be=null;t:for(;;){for(var Fe;Me!==a||h!==0&&Me.nodeType!==3||(F=E+h),Me!==m||u!==0&&Me.nodeType!==3||(W=E+u),Me.nodeType===3&&(E+=Me.nodeValue.length),(Fe=Me.firstChild)!==null;)be=Me,Me=Fe;for(;;){if(Me===t)break t;if(be===a&&++de===h&&(F=E),be===m&&++we===u&&(W=E),(Fe=Me.nextSibling)!==null)break;Me=be,be=Me.parentNode}Me=Fe}a=F===-1||W===-1?null:{start:F,end:W}}else a=null}a=a||{start:0,end:0}}else a=null;for(Nc={focusedElem:t,selectionRange:a},vo=!1,Be=i;Be!==null;)if(i=Be,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,Be=t;else for(;Be!==null;){i=Be;try{var He=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(He!==null){var qe=He.memoizedProps,Zt=He.memoizedState,ee=i.stateNode,X=ee.getSnapshotBeforeUpdate(i.elementType===i.type?qe:li(i.type,qe),Zt);ee.__reactInternalSnapshotBeforeUpdate=X}break;case 3:var re=i.stateNode.containerInfo;re.nodeType===1?re.textContent="":re.nodeType===9&&re.documentElement&&re.removeChild(re.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(Ae){Yt(i,i.return,Ae)}if(t=i.sibling,t!==null){t.return=i.return,Be=t;break}Be=i.return}return He=Rp,Rp=!1,He}function $a(t,i,a){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var h=u=u.next;do{if((h.tag&t)===t){var m=h.destroy;h.destroy=void 0,m!==void 0&&gu(i,a,m)}h=h.next}while(h!==u)}}function Jo(t,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&t)===t){var u=a.create;a.destroy=u()}a=a.next}while(a!==i)}}function xu(t){var i=t.ref;if(i!==null){var a=t.stateNode;switch(t.tag){case 5:t=a;break;default:t=a}typeof i=="function"?i(t):i.current=t}}function Pp(t){var i=t.alternate;i!==null&&(t.alternate=null,Pp(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&(delete i[Ti],delete i[ka],delete i[Dc],delete i[_0],delete i[y0])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Lp(t){return t.tag===5||t.tag===3||t.tag===4}function Dp(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Lp(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function vu(t,i,a){var u=t.tag;if(u===5||u===6)t=t.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(t,i):a.insertBefore(t,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(t,a)):(i=a,i.appendChild(t)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Ro));else if(u!==4&&(t=t.child,t!==null))for(vu(t,i,a),t=t.sibling;t!==null;)vu(t,i,a),t=t.sibling}function _u(t,i,a){var u=t.tag;if(u===5||u===6)t=t.stateNode,i?a.insertBefore(t,i):a.appendChild(t);else if(u!==4&&(t=t.child,t!==null))for(_u(t,i,a),t=t.sibling;t!==null;)_u(t,i,a),t=t.sibling}var pn=null,ci=!1;function _r(t,i,a){for(a=a.child;a!==null;)Ip(t,i,a),a=a.sibling}function Ip(t,i,a){if($e&&typeof $e.onCommitFiberUnmount=="function")try{$e.onCommitFiberUnmount(st,a)}catch{}switch(a.tag){case 5:bn||Ds(a,i);case 6:var u=pn,h=ci;pn=null,_r(t,i,a),pn=u,ci=h,pn!==null&&(ci?(t=pn,a=a.stateNode,t.nodeType===8?t.parentNode.removeChild(a):t.removeChild(a)):pn.removeChild(a.stateNode));break;case 18:pn!==null&&(ci?(t=pn,a=a.stateNode,t.nodeType===8?Lc(t.parentNode,a):t.nodeType===1&&Lc(t,a),Ea(t)):Lc(pn,a.stateNode));break;case 4:u=pn,h=ci,pn=a.stateNode.containerInfo,ci=!0,_r(t,i,a),pn=u,ci=h;break;case 0:case 11:case 14:case 15:if(!bn&&(u=a.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){h=u=u.next;do{var m=h,E=m.destroy;m=m.tag,E!==void 0&&((m&2)!==0||(m&4)!==0)&&gu(a,i,E),h=h.next}while(h!==u)}_r(t,i,a);break;case 1:if(!bn&&(Ds(a,i),u=a.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=a.memoizedProps,u.state=a.memoizedState,u.componentWillUnmount()}catch(F){Yt(a,i,F)}_r(t,i,a);break;case 21:_r(t,i,a);break;case 22:a.mode&1?(bn=(u=bn)||a.memoizedState!==null,_r(t,i,a),bn=u):_r(t,i,a);break;default:_r(t,i,a)}}function Up(t){var i=t.updateQueue;if(i!==null){t.updateQueue=null;var a=t.stateNode;a===null&&(a=t.stateNode=new k0),i.forEach(function(u){var h=X0.bind(null,t,u);a.has(u)||(a.add(u),u.then(h,h))})}}function ui(t,i){var a=i.deletions;if(a!==null)for(var u=0;u<a.length;u++){var h=a[u];try{var m=t,E=i,F=E;e:for(;F!==null;){switch(F.tag){case 5:pn=F.stateNode,ci=!1;break e;case 3:pn=F.stateNode.containerInfo,ci=!0;break e;case 4:pn=F.stateNode.containerInfo,ci=!0;break e}F=F.return}if(pn===null)throw Error(n(160));Ip(m,E,h),pn=null,ci=!1;var W=h.alternate;W!==null&&(W.return=null),h.return=null}catch(de){Yt(h,i,de)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)kp(i,t),i=i.sibling}function kp(t,i){var a=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ui(i,t),Ni(t),u&4){try{$a(3,t,t.return),Jo(3,t)}catch(qe){Yt(t,t.return,qe)}try{$a(5,t,t.return)}catch(qe){Yt(t,t.return,qe)}}break;case 1:ui(i,t),Ni(t),u&512&&a!==null&&Ds(a,a.return);break;case 5:if(ui(i,t),Ni(t),u&512&&a!==null&&Ds(a,a.return),t.flags&32){var h=t.stateNode;try{dt(h,"")}catch(qe){Yt(t,t.return,qe)}}if(u&4&&(h=t.stateNode,h!=null)){var m=t.memoizedProps,E=a!==null?a.memoizedProps:m,F=t.type,W=t.updateQueue;if(t.updateQueue=null,W!==null)try{F==="input"&&m.type==="radio"&&m.name!=null&&ut(h,m),rt(F,E);var de=rt(F,m);for(E=0;E<W.length;E+=2){var we=W[E],Me=W[E+1];we==="style"?it(h,Me):we==="dangerouslySetInnerHTML"?Ue(h,Me):we==="children"?dt(h,Me):U(h,we,Me,de)}switch(F){case"input":gt(h,m);break;case"textarea":ye(h,m);break;case"select":var be=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!m.multiple;var Fe=m.value;Fe!=null?L(h,!!m.multiple,Fe,!1):be!==!!m.multiple&&(m.defaultValue!=null?L(h,!!m.multiple,m.defaultValue,!0):L(h,!!m.multiple,m.multiple?[]:"",!1))}h[ka]=m}catch(qe){Yt(t,t.return,qe)}}break;case 6:if(ui(i,t),Ni(t),u&4){if(t.stateNode===null)throw Error(n(162));h=t.stateNode,m=t.memoizedProps;try{h.nodeValue=m}catch(qe){Yt(t,t.return,qe)}}break;case 3:if(ui(i,t),Ni(t),u&4&&a!==null&&a.memoizedState.isDehydrated)try{Ea(i.containerInfo)}catch(qe){Yt(t,t.return,qe)}break;case 4:ui(i,t),Ni(t);break;case 13:ui(i,t),Ni(t),h=t.child,h.flags&8192&&(m=h.memoizedState!==null,h.stateNode.isHidden=m,!m||h.alternate!==null&&h.alternate.memoizedState!==null||(bu=te())),u&4&&Up(t);break;case 22:if(we=a!==null&&a.memoizedState!==null,t.mode&1?(bn=(de=bn)||we,ui(i,t),bn=de):ui(i,t),Ni(t),u&8192){if(de=t.memoizedState!==null,(t.stateNode.isHidden=de)&&!we&&(t.mode&1)!==0)for(Be=t,we=t.child;we!==null;){for(Me=Be=we;Be!==null;){switch(be=Be,Fe=be.child,be.tag){case 0:case 11:case 14:case 15:$a(4,be,be.return);break;case 1:Ds(be,be.return);var He=be.stateNode;if(typeof He.componentWillUnmount=="function"){u=be,a=be.return;try{i=u,He.props=i.memoizedProps,He.state=i.memoizedState,He.componentWillUnmount()}catch(qe){Yt(u,a,qe)}}break;case 5:Ds(be,be.return);break;case 22:if(be.memoizedState!==null){zp(Me);continue}}Fe!==null?(Fe.return=be,Be=Fe):zp(Me)}we=we.sibling}e:for(we=null,Me=t;;){if(Me.tag===5){if(we===null){we=Me;try{h=Me.stateNode,de?(m=h.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(F=Me.stateNode,W=Me.memoizedProps.style,E=W!=null&&W.hasOwnProperty("display")?W.display:null,F.style.display=Qe("display",E))}catch(qe){Yt(t,t.return,qe)}}}else if(Me.tag===6){if(we===null)try{Me.stateNode.nodeValue=de?"":Me.memoizedProps}catch(qe){Yt(t,t.return,qe)}}else if((Me.tag!==22&&Me.tag!==23||Me.memoizedState===null||Me===t)&&Me.child!==null){Me.child.return=Me,Me=Me.child;continue}if(Me===t)break e;for(;Me.sibling===null;){if(Me.return===null||Me.return===t)break e;we===Me&&(we=null),Me=Me.return}we===Me&&(we=null),Me.sibling.return=Me.return,Me=Me.sibling}}break;case 19:ui(i,t),Ni(t),u&4&&Up(t);break;case 21:break;default:ui(i,t),Ni(t)}}function Ni(t){var i=t.flags;if(i&2){try{e:{for(var a=t.return;a!==null;){if(Lp(a)){var u=a;break e}a=a.return}throw Error(n(160))}switch(u.tag){case 5:var h=u.stateNode;u.flags&32&&(dt(h,""),u.flags&=-33);var m=Dp(t);_u(t,m,h);break;case 3:case 4:var E=u.stateNode.containerInfo,F=Dp(t);vu(t,F,E);break;default:throw Error(n(161))}}catch(W){Yt(t,t.return,W)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function O0(t,i,a){Be=t,Fp(t)}function Fp(t,i,a){for(var u=(t.mode&1)!==0;Be!==null;){var h=Be,m=h.child;if(h.tag===22&&u){var E=h.memoizedState!==null||Qo;if(!E){var F=h.alternate,W=F!==null&&F.memoizedState!==null||bn;F=Qo;var de=bn;if(Qo=E,(bn=W)&&!de)for(Be=h;Be!==null;)E=Be,W=E.child,E.tag===22&&E.memoizedState!==null?jp(h):W!==null?(W.return=E,Be=W):jp(h);for(;m!==null;)Be=m,Fp(m),m=m.sibling;Be=h,Qo=F,bn=de}Op(t)}else(h.subtreeFlags&8772)!==0&&m!==null?(m.return=h,Be=m):Op(t)}}function Op(t){for(;Be!==null;){var i=Be;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:bn||Jo(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!bn)if(a===null)u.componentDidMount();else{var h=i.elementType===i.type?a.memoizedProps:li(i.type,a.memoizedProps);u.componentDidUpdate(h,a.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&zh(i,m,u);break;case 3:var E=i.updateQueue;if(E!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}zh(i,E,a)}break;case 5:var F=i.stateNode;if(a===null&&i.flags&4){a=F;var W=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":W.autoFocus&&a.focus();break;case"img":W.src&&(a.src=W.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var de=i.alternate;if(de!==null){var we=de.memoizedState;if(we!==null){var Me=we.dehydrated;Me!==null&&Ea(Me)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}bn||i.flags&512&&xu(i)}catch(be){Yt(i,i.return,be)}}if(i===t){Be=null;break}if(a=i.sibling,a!==null){a.return=i.return,Be=a;break}Be=i.return}}function zp(t){for(;Be!==null;){var i=Be;if(i===t){Be=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Be=a;break}Be=i.return}}function jp(t){for(;Be!==null;){var i=Be;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Jo(4,i)}catch(W){Yt(i,a,W)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var h=i.return;try{u.componentDidMount()}catch(W){Yt(i,h,W)}}var m=i.return;try{xu(i)}catch(W){Yt(i,m,W)}break;case 5:var E=i.return;try{xu(i)}catch(W){Yt(i,E,W)}}}catch(W){Yt(i,i.return,W)}if(i===t){Be=null;break}var F=i.sibling;if(F!==null){F.return=i.return,Be=F;break}Be=i.return}}var z0=Math.ceil,el=N.ReactCurrentDispatcher,yu=N.ReactCurrentOwner,ei=N.ReactCurrentBatchConfig,Nt=0,cn=null,Qt=null,mn=0,Vn=0,Is=pr(0),tn=0,qa=null,Xr=0,tl=0,Su=0,Ya=null,Dn=null,bu=0,Us=1/0,Xi=null,nl=!1,wu=null,yr=null,il=!1,Sr=null,rl=0,Ka=0,Mu=null,sl=-1,al=0;function An(){return(Nt&6)!==0?te():sl!==-1?sl:sl=te()}function br(t){return(t.mode&1)===0?1:(Nt&2)!==0&&mn!==0?mn&-mn:b0.transition!==null?(al===0&&(al=Ot()),al):(t=At,t!==0||(t=window.event,t=t===void 0?16:Vf(t.type)),t)}function di(t,i,a,u){if(50<Ka)throw Ka=0,Mu=null,Error(n(185));an(t,a,u),((Nt&2)===0||t!==cn)&&(t===cn&&((Nt&2)===0&&(tl|=a),tn===4&&wr(t,mn)),In(t,u),a===1&&Nt===0&&(i.mode&1)===0&&(Us=te()+500,Io&&gr()))}function In(t,i){var a=t.callbackNode;Tn(t,i);var u=xn(t,t===cn?mn:0);if(u===0)a!==null&&A(a),t.callbackNode=null,t.callbackPriority=0;else if(i=u&-u,t.callbackPriority!==i){if(a!=null&&A(a),i===1)t.tag===0?S0(Vp.bind(null,t)):Ch(Vp.bind(null,t)),x0(function(){(Nt&6)===0&&gr()}),a=null;else{switch(Ei(u)){case 1:a=Te;break;case 4:a=De;break;case 16:a=ke;break;case 536870912:a=at;break;default:a=ke}a=Kp(a,Bp.bind(null,t))}t.callbackPriority=i,t.callbackNode=a}}function Bp(t,i){if(sl=-1,al=0,(Nt&6)!==0)throw Error(n(327));var a=t.callbackNode;if(ks()&&t.callbackNode!==a)return null;var u=xn(t,t===cn?mn:0);if(u===0)return null;if((u&30)!==0||(u&t.expiredLanes)!==0||i)i=ol(t,u);else{i=u;var h=Nt;Nt|=2;var m=Gp();(cn!==t||mn!==i)&&(Xi=null,Us=te()+500,qr(t,i));do try{V0();break}catch(F){Hp(t,F)}while(!0);Vc(),el.current=m,Nt=h,Qt!==null?i=0:(cn=null,mn=0,i=tn)}if(i!==0){if(i===2&&(h=Oi(t),h!==0&&(u=h,i=Eu(t,h))),i===1)throw a=qa,qr(t,0),wr(t,u),In(t,te()),a;if(i===6)wr(t,u);else{if(h=t.current.alternate,(u&30)===0&&!j0(h)&&(i=ol(t,u),i===2&&(m=Oi(t),m!==0&&(u=m,i=Eu(t,m))),i===1))throw a=qa,qr(t,0),wr(t,u),In(t,te()),a;switch(t.finishedWork=h,t.finishedLanes=u,i){case 0:case 1:throw Error(n(345));case 2:Yr(t,Dn,Xi);break;case 3:if(wr(t,u),(u&130023424)===u&&(i=bu+500-te(),10<i)){if(xn(t,0)!==0)break;if(h=t.suspendedLanes,(h&u)!==u){An(),t.pingedLanes|=t.suspendedLanes&h;break}t.timeoutHandle=Pc(Yr.bind(null,t,Dn,Xi),i);break}Yr(t,Dn,Xi);break;case 4:if(wr(t,u),(u&4194240)===u)break;for(i=t.eventTimes,h=-1;0<u;){var E=31-ht(u);m=1<<E,E=i[E],E>h&&(h=E),u&=~m}if(u=h,u=te()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*z0(u/1960))-u,10<u){t.timeoutHandle=Pc(Yr.bind(null,t,Dn,Xi),u);break}Yr(t,Dn,Xi);break;case 5:Yr(t,Dn,Xi);break;default:throw Error(n(329))}}}return In(t,te()),t.callbackNode===a?Bp.bind(null,t):null}function Eu(t,i){var a=Ya;return t.current.memoizedState.isDehydrated&&(qr(t,i).flags|=256),t=ol(t,i),t!==2&&(i=Dn,Dn=a,i!==null&&Tu(i)),t}function Tu(t){Dn===null?Dn=t:Dn.push.apply(Dn,t)}function j0(t){for(var i=t;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var u=0;u<a.length;u++){var h=a[u],m=h.getSnapshot;h=h.value;try{if(!ai(m(),h))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function wr(t,i){for(i&=~Su,i&=~tl,t.suspendedLanes|=i,t.pingedLanes&=~i,t=t.expirationTimes;0<i;){var a=31-ht(i),u=1<<a;t[a]=-1,i&=~u}}function Vp(t){if((Nt&6)!==0)throw Error(n(327));ks();var i=xn(t,0);if((i&1)===0)return In(t,te()),null;var a=ol(t,i);if(t.tag!==0&&a===2){var u=Oi(t);u!==0&&(i=u,a=Eu(t,u))}if(a===1)throw a=qa,qr(t,0),wr(t,i),In(t,te()),a;if(a===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=i,Yr(t,Dn,Xi),In(t,te()),null}function Cu(t,i){var a=Nt;Nt|=1;try{return t(i)}finally{Nt=a,Nt===0&&(Us=te()+500,Io&&gr())}}function $r(t){Sr!==null&&Sr.tag===0&&(Nt&6)===0&&ks();var i=Nt;Nt|=1;var a=ei.transition,u=At;try{if(ei.transition=null,At=1,t)return t()}finally{At=u,ei.transition=a,Nt=i,(Nt&6)===0&&gr()}}function Au(){Vn=Is.current,Bt(Is)}function qr(t,i){t.finishedWork=null,t.finishedLanes=0;var a=t.timeoutHandle;if(a!==-1&&(t.timeoutHandle=-1,g0(a)),Qt!==null)for(a=Qt.return;a!==null;){var u=a;switch(Fc(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&Lo();break;case 3:Ps(),Bt(Rn),Bt(_n),Kc();break;case 5:qc(u);break;case 4:Ps();break;case 13:Bt(Wt);break;case 19:Bt(Wt);break;case 10:Hc(u.type._context);break;case 22:case 23:Au()}a=a.return}if(cn=t,Qt=t=Mr(t.current,null),mn=Vn=i,tn=0,qa=null,Su=tl=Xr=0,Dn=Ya=null,Hr!==null){for(i=0;i<Hr.length;i++)if(a=Hr[i],u=a.interleaved,u!==null){a.interleaved=null;var h=u.next,m=a.pending;if(m!==null){var E=m.next;m.next=h,u.next=E}a.pending=u}Hr=null}return t}function Hp(t,i){do{var a=Qt;try{if(Vc(),Go.current=qo,Wo){for(var u=Xt.memoizedState;u!==null;){var h=u.queue;h!==null&&(h.pending=null),u=u.next}Wo=!1}if(Wr=0,ln=en=Xt=null,Va=!1,Ha=0,yu.current=null,a===null||a.return===null){tn=1,qa=i,Qt=null;break}e:{var m=t,E=a.return,F=a,W=i;if(i=mn,F.flags|=32768,W!==null&&typeof W=="object"&&typeof W.then=="function"){var de=W,we=F,Me=we.tag;if((we.mode&1)===0&&(Me===0||Me===11||Me===15)){var be=we.alternate;be?(we.updateQueue=be.updateQueue,we.memoizedState=be.memoizedState,we.lanes=be.lanes):(we.updateQueue=null,we.memoizedState=null)}var Fe=pp(E);if(Fe!==null){Fe.flags&=-257,mp(Fe,E,F,m,i),Fe.mode&1&&hp(m,de,i),i=Fe,W=de;var He=i.updateQueue;if(He===null){var qe=new Set;qe.add(W),i.updateQueue=qe}else He.add(W);break e}else{if((i&1)===0){hp(m,de,i),Nu();break e}W=Error(n(426))}}else if(Ht&&F.mode&1){var Zt=pp(E);if(Zt!==null){(Zt.flags&65536)===0&&(Zt.flags|=256),mp(Zt,E,F,m,i),jc(Ls(W,F));break e}}m=W=Ls(W,F),tn!==4&&(tn=2),Ya===null?Ya=[m]:Ya.push(m),m=E;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var ee=dp(m,W,i);Oh(m,ee);break e;case 1:F=W;var X=m.type,re=m.stateNode;if((m.flags&128)===0&&(typeof X.getDerivedStateFromError=="function"||re!==null&&typeof re.componentDidCatch=="function"&&(yr===null||!yr.has(re)))){m.flags|=65536,i&=-i,m.lanes|=i;var Ae=fp(m,F,i);Oh(m,Ae);break e}}m=m.return}while(m!==null)}Xp(a)}catch(Ke){i=Ke,Qt===a&&a!==null&&(Qt=a=a.return);continue}break}while(!0)}function Gp(){var t=el.current;return el.current=qo,t===null?qo:t}function Nu(){(tn===0||tn===3||tn===2)&&(tn=4),cn===null||(Xr&268435455)===0&&(tl&268435455)===0||wr(cn,mn)}function ol(t,i){var a=Nt;Nt|=2;var u=Gp();(cn!==t||mn!==i)&&(Xi=null,qr(t,i));do try{B0();break}catch(h){Hp(t,h)}while(!0);if(Vc(),Nt=a,el.current=u,Qt!==null)throw Error(n(261));return cn=null,mn=0,tn}function B0(){for(;Qt!==null;)Wp(Qt)}function V0(){for(;Qt!==null&&!K();)Wp(Qt)}function Wp(t){var i=Yp(t.alternate,t,Vn);t.memoizedProps=t.pendingProps,i===null?Xp(t):Qt=i,yu.current=null}function Xp(t){var i=t;do{var a=i.alternate;if(t=i.return,(i.flags&32768)===0){if(a=I0(a,i,Vn),a!==null){Qt=a;return}}else{if(a=U0(a,i),a!==null){a.flags&=32767,Qt=a;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{tn=6,Qt=null;return}}if(i=i.sibling,i!==null){Qt=i;return}Qt=i=t}while(i!==null);tn===0&&(tn=5)}function Yr(t,i,a){var u=At,h=ei.transition;try{ei.transition=null,At=1,H0(t,i,a,u)}finally{ei.transition=h,At=u}return null}function H0(t,i,a,u){do ks();while(Sr!==null);if((Nt&6)!==0)throw Error(n(327));a=t.finishedWork;var h=t.finishedLanes;if(a===null)return null;if(t.finishedWork=null,t.finishedLanes=0,a===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var m=a.lanes|a.childLanes;if(hn(t,m),t===cn&&(Qt=cn=null,mn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||il||(il=!0,Kp(ke,function(){return ks(),null})),m=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||m){m=ei.transition,ei.transition=null;var E=At;At=1;var F=Nt;Nt|=4,yu.current=null,F0(t,a),kp(a,t),c0(Nc),vo=!!Ac,Nc=Ac=null,t.current=a,O0(a),ce(),Nt=F,At=E,ei.transition=m}else t.current=a;if(il&&(il=!1,Sr=t,rl=h),m=t.pendingLanes,m===0&&(yr=null),bt(a.stateNode),In(t,te()),i!==null)for(u=t.onRecoverableError,a=0;a<i.length;a++)h=i[a],u(h.value,{componentStack:h.stack,digest:h.digest});if(nl)throw nl=!1,t=wu,wu=null,t;return(rl&1)!==0&&t.tag!==0&&ks(),m=t.pendingLanes,(m&1)!==0?t===Mu?Ka++:(Ka=0,Mu=t):Ka=0,gr(),null}function ks(){if(Sr!==null){var t=Ei(rl),i=ei.transition,a=At;try{if(ei.transition=null,At=16>t?16:t,Sr===null)var u=!1;else{if(t=Sr,Sr=null,rl=0,(Nt&6)!==0)throw Error(n(331));var h=Nt;for(Nt|=4,Be=t.current;Be!==null;){var m=Be,E=m.child;if((Be.flags&16)!==0){var F=m.deletions;if(F!==null){for(var W=0;W<F.length;W++){var de=F[W];for(Be=de;Be!==null;){var we=Be;switch(we.tag){case 0:case 11:case 15:$a(8,we,m)}var Me=we.child;if(Me!==null)Me.return=we,Be=Me;else for(;Be!==null;){we=Be;var be=we.sibling,Fe=we.return;if(Pp(we),we===de){Be=null;break}if(be!==null){be.return=Fe,Be=be;break}Be=Fe}}}var He=m.alternate;if(He!==null){var qe=He.child;if(qe!==null){He.child=null;do{var Zt=qe.sibling;qe.sibling=null,qe=Zt}while(qe!==null)}}Be=m}}if((m.subtreeFlags&2064)!==0&&E!==null)E.return=m,Be=E;else e:for(;Be!==null;){if(m=Be,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:$a(9,m,m.return)}var ee=m.sibling;if(ee!==null){ee.return=m.return,Be=ee;break e}Be=m.return}}var X=t.current;for(Be=X;Be!==null;){E=Be;var re=E.child;if((E.subtreeFlags&2064)!==0&&re!==null)re.return=E,Be=re;else e:for(E=X;Be!==null;){if(F=Be,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:Jo(9,F)}}catch(Ke){Yt(F,F.return,Ke)}if(F===E){Be=null;break e}var Ae=F.sibling;if(Ae!==null){Ae.return=F.return,Be=Ae;break e}Be=F.return}}if(Nt=h,gr(),$e&&typeof $e.onPostCommitFiberRoot=="function")try{$e.onPostCommitFiberRoot(st,t)}catch{}u=!0}return u}finally{At=a,ei.transition=i}}return!1}function $p(t,i,a){i=Ls(a,i),i=dp(t,i,1),t=vr(t,i,1),i=An(),t!==null&&(an(t,1,i),In(t,i))}function Yt(t,i,a){if(t.tag===3)$p(t,t,a);else for(;i!==null;){if(i.tag===3){$p(i,t,a);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(yr===null||!yr.has(u))){t=Ls(a,t),t=fp(i,t,1),i=vr(i,t,1),t=An(),i!==null&&(an(i,1,t),In(i,t));break}}i=i.return}}function G0(t,i,a){var u=t.pingCache;u!==null&&u.delete(i),i=An(),t.pingedLanes|=t.suspendedLanes&a,cn===t&&(mn&a)===a&&(tn===4||tn===3&&(mn&130023424)===mn&&500>te()-bu?qr(t,0):Su|=a),In(t,i)}function qp(t,i){i===0&&((t.mode&1)===0?i=1:(i=qt,qt<<=1,(qt&130023424)===0&&(qt=4194304)));var a=An();t=Hi(t,i),t!==null&&(an(t,i,a),In(t,a))}function W0(t){var i=t.memoizedState,a=0;i!==null&&(a=i.retryLane),qp(t,a)}function X0(t,i){var a=0;switch(t.tag){case 13:var u=t.stateNode,h=t.memoizedState;h!==null&&(a=h.retryLane);break;case 19:u=t.stateNode;break;default:throw Error(n(314))}u!==null&&u.delete(i),qp(t,a)}var Yp;Yp=function(t,i,a){if(t!==null)if(t.memoizedProps!==i.pendingProps||Rn.current)Ln=!0;else{if((t.lanes&a)===0&&(i.flags&128)===0)return Ln=!1,D0(t,i,a);Ln=(t.flags&131072)!==0}else Ln=!1,Ht&&(i.flags&1048576)!==0&&Ah(i,ko,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;Zo(t,i),t=i.pendingProps;var h=Ms(i,_n.current);Rs(i,a),h=Jc(null,i,u,t,h,a);var m=eu();return i.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Pn(u)?(m=!0,Do(i)):m=!1,i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,Xc(i),h.updater=Yo,i.stateNode=h,h._reactInternals=i,au(i,u,t,a),i=uu(null,i,u,!0,m,a)):(i.tag=0,Ht&&m&&kc(i),Cn(null,i,h,a),i=i.child),i;case 16:u=i.elementType;e:{switch(Zo(t,i),t=i.pendingProps,h=u._init,u=h(u._payload),i.type=u,h=i.tag=q0(u),t=li(u,t),h){case 0:i=cu(null,i,u,t,a);break e;case 1:i=Sp(null,i,u,t,a);break e;case 11:i=gp(null,i,u,t,a);break e;case 14:i=xp(null,i,u,li(u.type,t),a);break e}throw Error(n(306,u,""))}return i;case 0:return u=i.type,h=i.pendingProps,h=i.elementType===u?h:li(u,h),cu(t,i,u,h,a);case 1:return u=i.type,h=i.pendingProps,h=i.elementType===u?h:li(u,h),Sp(t,i,u,h,a);case 3:e:{if(bp(i),t===null)throw Error(n(387));u=i.pendingProps,m=i.memoizedState,h=m.element,Fh(t,i),Vo(i,u,null,a);var E=i.memoizedState;if(u=E.element,m.isDehydrated)if(m={element:u,isDehydrated:!1,cache:E.cache,pendingSuspenseBoundaries:E.pendingSuspenseBoundaries,transitions:E.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){h=Ls(Error(n(423)),i),i=wp(t,i,u,a,h);break e}else if(u!==h){h=Ls(Error(n(424)),i),i=wp(t,i,u,a,h);break e}else for(Bn=hr(i.stateNode.containerInfo.firstChild),jn=i,Ht=!0,oi=null,a=Uh(i,null,u,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Cs(),u===h){i=Wi(t,i,a);break e}Cn(t,i,u,a)}i=i.child}return i;case 5:return jh(i),t===null&&zc(i),u=i.type,h=i.pendingProps,m=t!==null?t.memoizedProps:null,E=h.children,Rc(u,h)?E=null:m!==null&&Rc(u,m)&&(i.flags|=32),yp(t,i),Cn(t,i,E,a),i.child;case 6:return t===null&&zc(i),null;case 13:return Mp(t,i,a);case 4:return $c(i,i.stateNode.containerInfo),u=i.pendingProps,t===null?i.child=As(i,null,u,a):Cn(t,i,u,a),i.child;case 11:return u=i.type,h=i.pendingProps,h=i.elementType===u?h:li(u,h),gp(t,i,u,h,a);case 7:return Cn(t,i,i.pendingProps,a),i.child;case 8:return Cn(t,i,i.pendingProps.children,a),i.child;case 12:return Cn(t,i,i.pendingProps.children,a),i.child;case 10:e:{if(u=i.type._context,h=i.pendingProps,m=i.memoizedProps,E=h.value,zt(zo,u._currentValue),u._currentValue=E,m!==null)if(ai(m.value,E)){if(m.children===h.children&&!Rn.current){i=Wi(t,i,a);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var F=m.dependencies;if(F!==null){E=m.child;for(var W=F.firstContext;W!==null;){if(W.context===u){if(m.tag===1){W=Gi(-1,a&-a),W.tag=2;var de=m.updateQueue;if(de!==null){de=de.shared;var we=de.pending;we===null?W.next=W:(W.next=we.next,we.next=W),de.pending=W}}m.lanes|=a,W=m.alternate,W!==null&&(W.lanes|=a),Gc(m.return,a,i),F.lanes|=a;break}W=W.next}}else if(m.tag===10)E=m.type===i.type?null:m.child;else if(m.tag===18){if(E=m.return,E===null)throw Error(n(341));E.lanes|=a,F=E.alternate,F!==null&&(F.lanes|=a),Gc(E,a,i),E=m.sibling}else E=m.child;if(E!==null)E.return=m;else for(E=m;E!==null;){if(E===i){E=null;break}if(m=E.sibling,m!==null){m.return=E.return,E=m;break}E=E.return}m=E}Cn(t,i,h.children,a),i=i.child}return i;case 9:return h=i.type,u=i.pendingProps.children,Rs(i,a),h=Qn(h),u=u(h),i.flags|=1,Cn(t,i,u,a),i.child;case 14:return u=i.type,h=li(u,i.pendingProps),h=li(u.type,h),xp(t,i,u,h,a);case 15:return vp(t,i,i.type,i.pendingProps,a);case 17:return u=i.type,h=i.pendingProps,h=i.elementType===u?h:li(u,h),Zo(t,i),i.tag=1,Pn(u)?(t=!0,Do(i)):t=!1,Rs(i,a),cp(i,u,h),au(i,u,h,a),uu(null,i,u,!0,t,a);case 19:return Tp(t,i,a);case 22:return _p(t,i,a)}throw Error(n(156,i.tag))};function Kp(t,i){return mo(t,i)}function $0(t,i,a,u){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ti(t,i,a,u){return new $0(t,i,a,u)}function Ru(t){return t=t.prototype,!(!t||!t.isReactComponent)}function q0(t){if(typeof t=="function")return Ru(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Z)return 11;if(t===me)return 14}return 2}function Mr(t,i){var a=t.alternate;return a===null?(a=ti(t.tag,i,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=i,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&14680064,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,i=t.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a}function ll(t,i,a,u,h,m){var E=2;if(u=t,typeof t=="function")Ru(t)&&(E=1);else if(typeof t=="string")E=5;else e:switch(t){case I:return Kr(a.children,h,m,i);case B:E=8,h|=8;break;case R:return t=ti(12,a,i,h|2),t.elementType=R,t.lanes=m,t;case Y:return t=ti(13,a,i,h),t.elementType=Y,t.lanes=m,t;case ue:return t=ti(19,a,i,h),t.elementType=ue,t.lanes=m,t;case fe:return cl(a,h,m,i);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case C:E=10;break e;case O:E=9;break e;case Z:E=11;break e;case me:E=14;break e;case oe:E=16,u=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return i=ti(E,a,i,h),i.elementType=t,i.type=u,i.lanes=m,i}function Kr(t,i,a,u){return t=ti(7,t,u,i),t.lanes=a,t}function cl(t,i,a,u){return t=ti(22,t,u,i),t.elementType=fe,t.lanes=a,t.stateNode={isHidden:!1},t}function Pu(t,i,a){return t=ti(6,t,null,i),t.lanes=a,t}function Lu(t,i,a){return i=ti(4,t.children!==null?t.children:[],t.key,i),i.lanes=a,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}function Y0(t,i,a,u,h){this.tag=i,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=vn(0),this.expirationTimes=vn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vn(0),this.identifierPrefix=u,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function Du(t,i,a,u,h,m,E,F,W){return t=new Y0(t,i,a,F,W),i===1?(i=1,m===!0&&(i|=8)):i=0,m=ti(3,null,null,i),t.current=m,m.stateNode=t,m.memoizedState={element:u,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Xc(m),t}function K0(t,i,a){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:z,key:u==null?null:""+u,children:t,containerInfo:i,implementation:a}}function Zp(t){if(!t)return mr;t=t._reactInternals;e:{if(le(t)!==t||t.tag!==1)throw Error(n(170));var i=t;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Pn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(n(171))}if(t.tag===1){var a=t.type;if(Pn(a))return Eh(t,a,i)}return i}function Qp(t,i,a,u,h,m,E,F,W){return t=Du(a,u,!0,t,h,m,E,F,W),t.context=Zp(null),a=t.current,u=An(),h=br(a),m=Gi(u,h),m.callback=i??null,vr(a,m,h),t.current.lanes=h,an(t,h,u),In(t,u),t}function ul(t,i,a,u){var h=i.current,m=An(),E=br(h);return a=Zp(a),i.context===null?i.context=a:i.pendingContext=a,i=Gi(m,E),i.payload={element:t},u=u===void 0?null:u,u!==null&&(i.callback=u),t=vr(h,i,E),t!==null&&(di(t,h,E,m),Bo(t,h,E)),E}function dl(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Jp(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<i?a:i}}function Iu(t,i){Jp(t,i),(t=t.alternate)&&Jp(t,i)}function Z0(){return null}var em=typeof reportError=="function"?reportError:function(t){console.error(t)};function Uu(t){this._internalRoot=t}fl.prototype.render=Uu.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(n(409));ul(t,i,null,null)},fl.prototype.unmount=Uu.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;$r(function(){ul(null,t,null,null)}),i[zi]=null}};function fl(t){this._internalRoot=t}fl.prototype.unstable_scheduleHydration=function(t){if(t){var i=Ff();t={blockedOn:null,target:t,priority:i};for(var a=0;a<ur.length&&i!==0&&i<ur[a].priority;a++);ur.splice(a,0,t),a===0&&jf(t)}};function ku(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function hl(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function tm(){}function Q0(t,i,a,u,h){if(h){if(typeof u=="function"){var m=u;u=function(){var de=dl(E);m.call(de)}}var E=Qp(i,u,t,0,null,!1,!1,"",tm);return t._reactRootContainer=E,t[zi]=E.current,Ia(t.nodeType===8?t.parentNode:t),$r(),E}for(;h=t.lastChild;)t.removeChild(h);if(typeof u=="function"){var F=u;u=function(){var de=dl(W);F.call(de)}}var W=Du(t,0,!1,null,null,!1,!1,"",tm);return t._reactRootContainer=W,t[zi]=W.current,Ia(t.nodeType===8?t.parentNode:t),$r(function(){ul(i,W,a,u)}),W}function pl(t,i,a,u,h){var m=a._reactRootContainer;if(m){var E=m;if(typeof h=="function"){var F=h;h=function(){var W=dl(E);F.call(W)}}ul(i,E,t,h)}else E=Q0(a,i,t,h,u);return dl(E)}Uf=function(t){switch(t.tag){case 3:var i=t.stateNode;if(i.current.memoizedState.isDehydrated){var a=St(i.pendingLanes);a!==0&&(on(i,a|1),In(i,te()),(Nt&6)===0&&(Us=te()+500,gr()))}break;case 13:$r(function(){var u=Hi(t,1);if(u!==null){var h=An();di(u,t,1,h)}}),Iu(t,1)}},oc=function(t){if(t.tag===13){var i=Hi(t,134217728);if(i!==null){var a=An();di(i,t,134217728,a)}Iu(t,134217728)}},kf=function(t){if(t.tag===13){var i=br(t),a=Hi(t,i);if(a!==null){var u=An();di(a,t,i,u)}Iu(t,i)}},Ff=function(){return At},Of=function(t,i){var a=At;try{return At=t,i()}finally{At=a}},Pe=function(t,i,a){switch(i){case"input":if(gt(t,a),i=a.name,a.type==="radio"&&i!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var u=a[i];if(u!==t&&u.form===t.form){var h=Po(u);if(!h)throw Error(n(90));Mt(u),gt(u,h)}}}break;case"textarea":ye(t,a);break;case"select":i=a.value,i!=null&&L(t,!!a.multiple,i,!1)}},Ut=Cu,Kt=$r;var J0={usingClientEntryPoint:!1,Events:[Fa,bs,Po,Ne,ot,Cu]},Za={findFiberByHostInstance:zr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},ev={bundleType:Za.bundleType,version:Za.version,rendererPackageName:Za.rendererPackageName,rendererConfig:Za.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:N.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Yn(t),t===null?null:t.stateNode},findFiberByHostInstance:Za.findFiberByHostInstance||Z0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ml=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ml.isDisabled&&ml.supportsFiber)try{st=ml.inject(ev),$e=ml}catch{}}return Un.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=J0,Un.createPortal=function(t,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ku(i))throw Error(n(200));return K0(t,i,null,a)},Un.createRoot=function(t,i){if(!ku(t))throw Error(n(299));var a=!1,u="",h=em;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(h=i.onRecoverableError)),i=Du(t,1,!1,null,null,a,!1,u,h),t[zi]=i.current,Ia(t.nodeType===8?t.parentNode:t),new Uu(i)},Un.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=Yn(i),t=t===null?null:t.stateNode,t},Un.flushSync=function(t){return $r(t)},Un.hydrate=function(t,i,a){if(!hl(i))throw Error(n(200));return pl(null,t,i,!0,a)},Un.hydrateRoot=function(t,i,a){if(!ku(t))throw Error(n(405));var u=a!=null&&a.hydratedSources||null,h=!1,m="",E=em;if(a!=null&&(a.unstable_strictMode===!0&&(h=!0),a.identifierPrefix!==void 0&&(m=a.identifierPrefix),a.onRecoverableError!==void 0&&(E=a.onRecoverableError)),i=Qp(i,null,t,1,a??null,h,!1,m,E),t[zi]=i.current,Ia(t),u)for(t=0;t<u.length;t++)a=u[t],h=a._getVersion,h=h(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,h]:i.mutableSourceEagerHydrationData.push(a,h);return new fl(i)},Un.render=function(t,i,a){if(!hl(i))throw Error(n(200));return pl(null,t,i,!1,a)},Un.unmountComponentAtNode=function(t){if(!hl(t))throw Error(n(40));return t._reactRootContainer?($r(function(){pl(null,null,t,!1,function(){t._reactRootContainer=null,t[zi]=null})}),!0):!1},Un.unstable_batchedUpdates=Cu,Un.unstable_renderSubtreeIntoContainer=function(t,i,a,u){if(!hl(a))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return pl(t,i,a,!1,u)},Un.version="18.3.1-next-f1338f8080-20240426",Un}var cm;function lv(){if(cm)return zu.exports;cm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),zu.exports=ov(),zu.exports}var um;function cv(){if(um)return gl;um=1;var s=lv();return gl.createRoot=s.createRoot,gl.hydrateRoot=s.hydrateRoot,gl}var uv=cv();const dv=Sg(uv),fv=[{id:"bouquet",label:"Bouquet Freschi"},{id:"piante",label:"Piante & Vasi"},{id:"composizioni",label:"Composizioni"},{id:"funebre",label:"Omaggi Funebri"}],dm=(s,e)=>{if(!s)return e;const n=parseFloat(s);return isNaN(n)?e:n},hv="Via Nomentana 38, 00013 Tor Lupara (RM)",wg="Via Nomentana 38, 00013 Tor Lupara, Fonte Nuova RM",Vu=encodeURIComponent(wg),fm="+393886242062".replace(/[^0-9]/g,""),Dt={brand:{name:"VELORA",tagline:"Atelier Botanico",subtitle:"Fiori freschi, piante e composizioni d’autore"},contact:{address:hv,phone:"+39 0686661480".replace(/\s+/g,""),phoneDisplay:"+39 0686661480",whatsapp:fm,whatsappDirectUrl:`https://wa.me/${fm}`,email:"info@velorafiori.it",operatingHours:"08:30 - 20:00",openingDays:"Aperto 7 giorni su 7"},storeLocation:{mapsQuery:wg,googleMapsUrl:`https://www.google.com/maps/search/?api=1&query=${Vu}`,directionsUrl:`https://www.google.com/maps/dir/?api=1&destination=${Vu}&travelmode=driving`,embedUrl:`https://maps.google.com/maps?q=${Vu}&z=16&output=embed`},delivery:{area:"tutta Roma",freeShippingThreshold:dm("50.0",50),freeShippingEnabled:!1,standardShippingFee:dm("5.0",5)},api:{baseUrl:(()=>{const e="https://velora-jsf6.onrender.com".replace(/\/+$/,"");return e.endsWith("/api")?e:`${e}/api`})(),useMock:!1}},Hu="https://velora-jsf6.onrender.com".trim().replace(/\/+$/,""),pv=Hu.endsWith("/api")?Hu.slice(0,-4):Hu,ir=`${pv}/api`,Mg=[],Gu="velora_jwt_token",mv="velora_admin_creds_v1";try{localStorage.removeItem("velora_custom_products_v1"),localStorage.removeItem("velora_custom_products_v2")}catch{}function yf(s){const e=s.imageUrl||s.img||"";return{...s,img:e,imageUrl:e,isFuneralTribute:s.category==="funebre"||!!s.isFuneralTribute}}async function hm(s=!1){let e=localStorage.getItem(Gu);if(e&&e.startsWith("mock.")&&(localStorage.removeItem(Gu),e=null),!s&&e)return e;try{const n=localStorage.getItem(mv);if(!n)return e;const r=JSON.parse(n);if(!(r!=null&&r.username)||!(r!=null&&r.password))return e;const o=await fetch(`${ir}/auth/login`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:r.username,password:r.password})});if(o.ok){const c=await o.json(),d=c.token||c.accessToken;if(d)return localStorage.setItem(Gu,d),d}}catch(n){console.warn("Could not refresh admin JWT token:",n)}return e}async function us(s,e={}){let n=await hm(!1);const r=s.startsWith("/")?s:`/${s}`,o=`${ir}${r}`,c=f=>({...e.headers||{},...f?{Authorization:`Bearer ${f}`}:{}});let d=await fetch(o,{...e,headers:c(n)});return(d.status===401||d.status===403)&&(n=await hm(!0),n&&(d=await fetch(o,{...e,headers:c(n)}))),d}async function Eg(s,e,n=8){let r=null;for(let o=1;o<=n;o++)try{const c=await fetch(s,{method:"GET",cache:"no-store",headers:{Accept:"application/json"}});if(!c.ok)throw new Error(`Errore server (${c.status}) nel caricamento di ${e}.`);return await c.json()}catch(c){r=c instanceof Error?c:new Error("Errore di rete"),o<n&&await new Promise(d=>setTimeout(d,Math.min(2e3*o,8e3)))}throw new Error((r==null?void 0:r.message)||"Il server su Render si sta avviando (cold start) o non è raggiungibile. Riprova tra qualche secondo.")}async function Ed(s){const e=s&&s!=="all"?`${ir}/products?category=${encodeURIComponent(s)}`:`${ir}/products`,n=await Eg(e,"del catalogo");if(!Array.isArray(n))throw new Error("Formato risposta catalogo non valido dal server.");return n.map(yf)}async function Sf(){const s=await Eg(`${ir}/souls`,"delle Quattro Anime");if(!Array.isArray(s))throw new Error("Formato risposta Quattro Anime non valido dal server.");return s.sort((e,n)=>e.orderIndex-n.orderIndex)}async function Tg(s){const e=await us(`/admin/souls/${encodeURIComponent(s.id)}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)});if(!e.ok){const n=await e.json().catch(()=>({}));throw new Error(n.message||`Impossibile salvare la card su MongoDB (HTTP ${e.status}). Verifica di aver effettuato l'accesso come Admin.`)}return await e.json()}async function Cg(s){const e=`p-${Date.now()}`,n=s.imageUrl||s.img||"",r={...s,id:e,slug:s.slug||s.name.toLowerCase().replace(/[^a-z0-9]+/g,"-"),img:n,imageUrl:n,isFuneralTribute:s.category==="funebre"||!!s.isFuneralTribute},o=await us("/admin/products",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r)});if(!o.ok){const d=await o.json().catch(()=>({}));throw new Error(d.message||`Impossibile salvare il prodotto su MongoDB (HTTP ${o.status}). Verifica di aver effettuato l'accesso come Admin.`)}const c=await o.json();return yf({...r,...c})}async function Ag(s,e){const n=e.imageUrl||e.img||"",r={...e,id:s,img:n,imageUrl:n,isFuneralTribute:e.category==="funebre"||!!e.isFuneralTribute},o=await us(`/admin/products/${encodeURIComponent(s)}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(r)});if(!o.ok){const d=await o.json().catch(()=>({}));throw new Error(d.message||`Impossibile aggiornare il prodotto su MongoDB (HTTP ${o.status}).`)}const c=await o.json();return yf({...r,...c})}async function Ng(s){const e=await us(`/admin/products/${encodeURIComponent(s)}`,{method:"DELETE"});if(!e.ok){const n=await e.json().catch(()=>({}));throw new Error(n.message||`Impossibile eliminare il prodotto da MongoDB (HTTP ${e.status}).`)}return!0}const Ri={getProducts:Ed,fetchProducts:Ed,createProduct:Cg,updateProduct:Ag,deleteProduct:Ng,fetchSouls:Sf,updateSoul:Tg,async getActivePromos(){return Mg},async submitOrder(s){const e=s.orderId||`VEL-${Math.floor(1e3+Math.random()*9e3)}`,n={...s,orderId:e,status:"CONFIRMED",createdAt:s.createdAt||new Date().toISOString()},r=await fetch(`${ir}/orders`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n)});if(!r.ok)throw new Error(`Errore durante il salvataggio dell'ordine sul server (${r.status}).`);const o=await r.json().catch(()=>({}));return{success:!0,orderId:o.orderId||e,message:o.message||"Ordine registrato con successo nel database MongoDB."}},async getOrders(){const s=await us("/admin/orders",{cache:"no-store"});if(!s.ok)throw new Error(`Impossibile caricare gli ordini dal server (${s.status}).`);return await s.json()},async updateOrderStatus(s,e){return(await us(`/admin/orders/${encodeURIComponent(s)}/status`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:e})})).ok},async getSettings(){const s=await fetch(`${ir}/settings`,{cache:"no-store"});return s.ok?await s.json():null},async updateSettings(s){const e=await us("/admin/settings",{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)});if(!e.ok)throw new Error(`Impossibile salvare le impostazioni su MongoDB (${e.status}).`);return!0},generateWhatsAppOrderUrl(s){const n=`🌿 *NUOVO ORDINE VELORA - Atelier Botanico*
--------------------------------
📦 *Articoli ordinati:*
${s.items.map(r=>`• *${r.quantity}x ${r.name}* (${(r.price*r.quantity).toFixed(2)}€)
  _${r.meta}_`).join(`
`)}

💌 *Biglietto a mano:* "${s.greetingCardText||"Nessun messaggio"}"
📍 *Indirizzo:* ${s.customer.deliveryAddress||"Ritiro in bottega"}
📅 *Data e Orario:* ${s.customer.deliveryDate} (${s.customer.timeSlot})
--------------------------------
💰 *Subtotale:* ${s.subtotal.toFixed(2)} €
🚚 *Consegna a Roma:* ${s.shippingFee===0?"GRATIS":`${s.shippingFee.toFixed(2)} €`}
✨ *TOTALE:* ${s.total.toFixed(2)} €
--------------------------------
👤 *Cliente:* ${s.customer.fullName||"Cliente VELORA"}
📞 *Telefono:* ${s.customer.phone||"Non indicato"}`;return`https://wa.me/${Dt.contact.whatsapp}?text=${encodeURIComponent(n)}`}},Rg=ae.createContext(void 0),gv={message:"Consegna espressa a mano garantita in tutta Roma dalla nostra bottega",badge:`${Dt.brand.name}:`,secondaryNotice:"🚚 Consegna climatizzata in tutta Roma • 💌 Biglietto a mano incluso",active:!0,specialEvent:"standard"},pm=new Set(["all","promo"]);function xv(s){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||`cat-${Date.now()}`}const vv=({children:s})=>{const[e,n]=ae.useState([]),[r,o]=ae.useState(fv),[c]=ae.useState(Mg),[d,f]=ae.useState("all"),[p,g]=ae.useState(!0),[v,y]=ae.useState(null),[S,b]=ae.useState(!1),[M,w]=ae.useState(gv),[_,x]=ae.useState({standardShippingFee:Dt.delivery.standardShippingFee||5,freeShippingEnabled:!1,freeShippingThreshold:Dt.delivery.freeShippingThreshold||50,deliveryArea:Dt.delivery.area}),[P,U]=ae.useState([]);ae.useEffect(()=>{I()},[]);const N=async()=>{try{const H=await Ri.getOrders();Array.isArray(H)&&U(H)}catch(H){console.warn("Failed to refresh orders from MongoDB:",H)}},V=async H=>{const q={..._,...H};await Ri.updateSettings({standardDeliveryFee:q.standardShippingFee,standardShippingFee:q.standardShippingFee,freeShippingEnabled:q.freeShippingEnabled,freeShippingThreshold:q.freeShippingThreshold,deliveryArea:q.deliveryArea}),x(q)},z=async(H,q)=>{await Ri.updateOrderStatus(H,q),U(k=>k.map(J=>J.orderId===H?{...J,status:q}:J))},I=async()=>{g(!0),y(null);try{const[H,q]=await Promise.all([Ed("all"),Ri.getSettings().catch(()=>null)]);if(n(H),q){q.categories&&Array.isArray(q.categories)&&q.categories.length>0&&o(q.categories),q.announcement&&w(J=>({...J,...q.announcement}));const k=q.standardDeliveryFee??q.standardShippingFee;(k!==void 0||q.freeShippingThreshold!==void 0)&&x(J=>({...J,standardShippingFee:k??J.standardShippingFee,freeShippingEnabled:q.freeShippingEnabled??J.freeShippingEnabled,freeShippingThreshold:q.freeShippingThreshold??J.freeShippingThreshold,deliveryArea:q.deliveryArea??J.deliveryArea}))}}catch(H){console.error("Error fetching catalog from MongoDB backend:",H),y((H==null?void 0:H.message)||"Il server su Render si sta avviando (cold start) o non è raggiungibile. Riprova tra qualche secondo.")}finally{g(!1)}},B=H=>{f(H)},R=H=>e.find(q=>q.id===H),C=H=>{const q=r.find(k=>k.id===H);return q?q.label:H},O=async H=>{y(null);const q=await Cg(H);return n(k=>[q,...k]),q},Z=async(H,q)=>{y(null);const k=e.find(Ce=>Ce.id===H);if(!k)throw new Error("Prodotto non trovato nel catalogo.");const J=q.imageUrl!==void 0?q.imageUrl:q.img!==void 0?q.img:k.imageUrl||k.img,ge={...k,...q,img:J,imageUrl:J,isFuneralTribute:(q.category||k.category)==="funebre"||!!(q.isFuneralTribute??k.isFuneralTribute)},xe=await Ag(H,ge);return n(Ce=>Ce.map(je=>je.id===H?xe:je)),xe},Y=async H=>(y(null),await Ng(H),n(q=>q.filter(k=>k.id!==H)),!0),ue=async H=>{const q=e.find(J=>J.id===H);if(!q)return;const k=q.stockQuantity>0?0:10;await Z(H,{stockQuantity:k})},me=async(H,q,k,J)=>{const ge=e.find(xe=>xe.id===H);if(ge)if(q){const xe=ge.originalPrice||ge.price,Ce=k||Math.round(xe*.8),je=J||Math.round((xe-Ce)/xe*100);await Z(H,{isPromo:!0,price:Ce,originalPrice:xe,promoDiscountPct:je,badge:ge.badge.includes("Offerta")?ge.badge:`${ge.badge} 🔥`})}else{const xe=ge.originalPrice||ge.price;await Z(H,{isPromo:!1,price:xe,originalPrice:xe,promoDiscountPct:void 0,badge:ge.badge.replace(" 🔥","")})}},oe=async H=>{const q=H.trim();if(!q)throw new Error("Inserisci un nome valido per la categoria.");const k=xv(q);let J=pm.has(k)?`cat-${k}`:k,ge=2;for(;r.some(je=>je.id===J)||pm.has(J);)J=`${k}-${ge++}`;const xe={id:J,label:q},Ce=[...r,xe];return await Ri.updateSettings({categories:Ce}),o(Ce),xe},fe=async(H,q)=>{const k=q.trim();if(!k)throw new Error("Il nome della categoria non può essere vuoto.");const J=r.map(ge=>ge.id===H?{...ge,label:k}:ge);await Ri.updateSettings({categories:J}),o(J)},j=async H=>{if(r.length<=1)throw new Error("Deve rimanere almeno una categoria nel catalogo.");const q=r.filter(k=>k.id!==H);await Ri.updateSettings({categories:q}),o(q),d===H&&f("all")},pe=async H=>{const q={...M,...H};await Ri.updateSettings({announcement:q}),w(q)},se=d==="all"?e:d==="promo"?e.filter(H=>H.isPromo):e.filter(H=>H.category===d),D=c.find(H=>H.active)||null;return l.jsx(Rg.Provider,{value:{products:se,allProducts:e,categories:r,isLoading:p,catalogError:v,activeCategory:d,promoOffers:c,activePromo:D,isSolemnMode:S,announcement:M,deliverySettings:_,orders:P,setActiveCategory:f,setIsSolemnMode:b,filterByCategory:B,getProductById:R,getCategoryLabel:C,refreshCatalog:I,refreshOrders:N,addProduct:O,updateProduct:Z,deleteProduct:Y,toggleStock:ue,toggleOffer:me,addCategory:oe,renameCategory:fe,deleteCategory:j,updateAnnouncement:pe,updateDeliverySettings:V,updateOrderStatus:z},children:s})},yi=()=>{const s=ae.useContext(Rg);if(!s)throw new Error("useCatalog must be used within a CatalogProvider");return s},Pg=ae.createContext(void 0),mm="velora_cart_items_v2",_v=({children:s})=>{const{deliverySettings:e,refreshOrders:n}=yi(),[r,o]=ae.useState(()=>{try{const q=localStorage.getItem(mm);if(q)return JSON.parse(q)}catch(q){console.warn("Could not read cart from localStorage",q)}return[]}),[c,d]=ae.useState(!1),[f,p]=ae.useState(""),g=ae.useMemo(()=>new Date().toISOString().split("T")[0],[]),[v,y]=ae.useState(g),[S,b]=ae.useState("Mattina (09:00 - 12:30)"),[M,w]=ae.useState(""),[_,x]=ae.useState(""),[P,U]=ae.useState("");ae.useEffect(()=>{try{localStorage.setItem(mm,JSON.stringify(r))}catch(q){console.warn("Failed saving cart to localStorage",q)}},[r]);const N=ae.useMemo(()=>r.reduce((q,k)=>q+k.quantity,0),[r]),V=ae.useMemo(()=>r.reduce((q,k)=>q+k.price*k.quantity,0),[r]),z=S.includes("Ritiro in Bottega"),I=e.freeShippingEnabled,B=e.freeShippingThreshold||Dt.delivery.freeShippingThreshold,R=e.standardShippingFee??Dt.delivery.standardShippingFee,C=I&&V>=B,O=ae.useMemo(()=>V===0||z||C?0:R,[V,z,C,R]),Z=V+O,Y=ae.useMemo(()=>!I||V<=0?0:Math.min(Math.round(V/B*100),100),[V,I,B]),ue=ae.useMemo(()=>I?Math.max(0,B-V):0,[V,I,B]),me=(q,k=1)=>{o(J=>{const ge=J.find(xe=>xe.productId===q.id&&!xe.isFuneralTribute);return ge?J.map(xe=>xe.id===ge.id?{...xe,quantity:xe.quantity+k}:xe):[...J,{id:`${q.id}-${Date.now()}`,productId:q.id,name:q.name,meta:`${q.badge} • Consegna refrigerata a Roma`,price:q.price,originalPrice:q.originalPrice,quantity:k,img:q.img}]}),d(!0)},oe=q=>{o(k=>[...k,{id:`fun-${Date.now()}`,productId:q.tributeId,name:q.tributeName,meta:`Nastro in Oro: "${q.ribbonText}" • ${q.venueType} (${q.ceremonyTime})${q.deceasedOrFamilyName?` • ${q.deceasedOrFamilyName}`:""}`,price:q.price,quantity:1,img:q.img,isFuneralTribute:!0,funeralDetails:q}]),d(!0)},fe=(q,k)=>{o(J=>J.map(ge=>ge.id===q?{...ge,quantity:ge.quantity+k}:ge).filter(ge=>ge.quantity>0))},j=q=>o(k=>k.filter(J=>J.id!==q)),pe=()=>o([]),se=q=>({orderId:`VEL-${Math.floor(1e3+Math.random()*9e3)}`,customer:{fullName:_.trim(),phone:P.trim(),deliveryAddress:z?"Ritiro in Bottega a Tor Lupara (Gratis)":M.trim(),deliveryDate:v,timeSlot:S},items:[...r],greetingCardText:f.trim()||"Nessun bigliettino",subtotal:V,shippingFee:O,total:Z,paymentMethod:"cash_on_delivery",createdAt:new Date().toISOString(),...q}),D=async q=>{const k=await Ri.submitOrder(se(q));return await n(),k},H=()=>window.open(Ri.generateWhatsAppOrderUrl(se()),"_blank");return l.jsx(Pg.Provider,{value:{items:r,itemCount:N,subtotal:V,shippingFee:O,total:Z,freeShippingEnabled:I,freeShippingThreshold:B,freeShippingProgressPct:Y,amountNeededForFreeShipping:ue,isFreeShipping:C,isCartOpen:c,greetingCardText:f,deliveryDate:v,timeSlot:S,deliveryAddress:M,customerName:_,customerPhone:P,setIsCartOpen:d,setGreetingCardText:p,setDeliveryDate:y,setTimeSlot:b,setDeliveryAddress:w,setCustomerName:x,setCustomerPhone:U,addToCart:me,addFuneralTributeToCart:oe,updateQuantity:fe,removeFromCart:j,clearCart:pe,submitOrder:D,openWhatsAppOrder:H},children:s})},lo=()=>{const s=ae.useContext(Pg);if(!s)throw new Error("useCart must be used within a CartProvider");return s},Lg=ae.createContext(void 0),Zr="velora_jwt_token",Fs="velora_auth_user",Wu="velora_admin_creds_v1",yv=({children:s})=>{const[e,n]=ae.useState(()=>{const v=localStorage.getItem(Zr);return v&&v.startsWith("mock.")?(localStorage.removeItem(Zr),localStorage.removeItem(Fs),null):v}),[r,o]=ae.useState(()=>{try{const v=localStorage.getItem(Zr);if(!v||v.startsWith("mock."))return null;const y=localStorage.getItem(Fs);return y?JSON.parse(y):null}catch{return null}}),[c,d]=ae.useState(!1);ae.useEffect(()=>{const v=localStorage.getItem(Zr);v&&v.startsWith("mock.")&&(n(null),o(null),localStorage.removeItem(Zr),localStorage.removeItem(Fs))},[]);const f=async(v,y)=>{for(let b=1;b<=2;b++)try{const M=await fetch(`${ir}/auth/login`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({username:v.trim(),password:y})});if(M.ok){const _=await M.json(),x={username:_.username||v.trim(),role:_.role||"ADMIN",storeName:Dt.brand.name},P=_.token||_.accessToken;return n(P),o(x),localStorage.setItem(Zr,P),localStorage.setItem(Fs,JSON.stringify(x)),localStorage.setItem(Wu,JSON.stringify({username:v.trim(),password:y})),{success:!0}}return{success:!1,error:(await M.json().catch(()=>({}))).message||"Credenziali non valide. Verifica username e password."}}catch(M){if(b<2){await new Promise(w=>setTimeout(w,2e3));continue}return console.error("Backend login connection failed:",M),{success:!1,error:"Il server su Render si sta avviando (cold start) o non è raggiungibile. Attendi qualche secondo e riprova."}}return{success:!1,error:"Impossibile completare il login."}},p=async(v,y,S)=>{try{const b=await fetch(`${ir}/admin/credentials`,{method:"PUT",headers:{"Content-Type":"application/json",...e?{Authorization:`Bearer ${e}`}:{}},body:JSON.stringify({currentPassword:v,newUsername:y.trim(),newPassword:S})}),M=await b.json().catch(()=>({}));if(b.ok){const w=M.username||y.trim();if(r){const _={...r,username:w};o(_),localStorage.setItem(Fs,JSON.stringify(_))}return localStorage.setItem(Wu,JSON.stringify({username:w,password:S})),{success:!0,message:M.message||"Credenziali aggiornate con successo su MongoDB."}}return{success:!1,error:M.message||"Impossibile aggiornare le credenziali su MongoDB."}}catch(b){return console.error("Backend credential update failed:",b),{success:!1,error:"Errore di connessione al server durante la modifica delle credenziali."}}},g=()=>{n(null),o(null),localStorage.removeItem(Zr),localStorage.removeItem(Fs),localStorage.removeItem(Wu)};return l.jsx(Lg.Provider,{value:{isAuthenticated:!!e,token:e,user:r,isLoading:c,login:f,changeCredentials:p,logout:g},children:s})},Sv=()=>{const s=ae.useContext(Lg);if(!s)throw new Error("useAuth must be used within an AuthProvider");return s};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bf="173",bv=0,gm=1,wv=2,Dg=1,Mv=2,Qi=3,kr=0,Fn=1,mi=2,Ir=0,na=1,xm=2,vm=3,_m=4,Ev=5,as=100,Tv=101,Cv=102,Av=103,Nv=104,Rv=200,Pv=201,Lv=202,Dv=203,Td=204,Cd=205,Iv=206,Uv=207,kv=208,Fv=209,Ov=210,zv=211,jv=212,Bv=213,Vv=214,Ad=0,Nd=1,Rd=2,oa=3,Pd=4,Ld=5,Dd=6,Id=7,Ig=0,Hv=1,Gv=2,Ur=0,Wv=1,Xv=2,$v=3,qv=4,Yv=5,Kv=6,Zv=7,Ug=300,la=301,ca=302,Ud=303,kd=304,tc=306,Fd=1e3,ls=1001,Od=1002,vi=1003,Qv=1004,xl=1005,Di=1006,Xu=1007,cs=1008,rr=1009,kg=1010,Fg=1011,ao=1012,wf=1013,ds=1014,Ji=1015,co=1016,Mf=1017,Ef=1018,ua=1020,Og=35902,zg=1021,jg=1022,xi=1023,Bg=1024,Vg=1025,ia=1026,da=1027,Hg=1028,Tf=1029,Gg=1030,Cf=1031,Af=1033,Bl=33776,Vl=33777,Hl=33778,Gl=33779,zd=35840,jd=35841,Bd=35842,Vd=35843,Hd=36196,Gd=37492,Wd=37496,Xd=37808,$d=37809,qd=37810,Yd=37811,Kd=37812,Zd=37813,Qd=37814,Jd=37815,ef=37816,tf=37817,nf=37818,rf=37819,sf=37820,af=37821,Wl=36492,of=36494,lf=36495,Wg=36283,cf=36284,uf=36285,df=36286,Jv=3200,e_=3201,Xg=0,t_=1,Lr="",ii="srgb",fa="srgb-linear",ql="linear",kt="srgb",Os=7680,ym=519,n_=512,i_=513,r_=514,$g=515,s_=516,a_=517,o_=518,l_=519,Sm=35044,bm="300 es",er=2e3,Yl=2001;class xa{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(n)===-1&&r[e].push(n)}hasEventListener(e,n){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(n)!==-1}removeEventListener(e,n){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const c=o.indexOf(n);c!==-1&&o.splice(c,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const r=n[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let c=0,d=o.length;c<d;c++)o[c].call(this,e);e.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$u=Math.PI/180,ff=180/Math.PI;function uo(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(wn[s&255]+wn[s>>8&255]+wn[s>>16&255]+wn[s>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[n&63|128]+wn[n>>8&255]+"-"+wn[n>>16&255]+wn[n>>24&255]+wn[r&255]+wn[r>>8&255]+wn[r>>16&255]+wn[r>>24&255]).toLowerCase()}function wt(s,e,n){return Math.max(e,Math.min(n,s))}function c_(s,e){return(s%e+e)%e}function qu(s,e,n){return(1-n)*s+n*e}function Ja(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function kn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Lt{constructor(e=0,n=0){Lt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,r=this.y,o=e.elements;return this.x=o[0]*n+o[3]*r+o[6],this.y=o[1]*n+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=wt(this.x,e.x,n.x),this.y=wt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=wt(this.x,e,n),this.y=wt(this.y,e,n),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(wt(r,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(wt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y;return n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const r=Math.cos(n),o=Math.sin(n),c=this.x-e.x,d=this.y-e.y;return this.x=c*r-d*o+e.x,this.y=c*o+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class mt{constructor(e,n,r,o,c,d,f,p,g){mt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,r,o,c,d,f,p,g)}set(e,n,r,o,c,d,f,p,g){const v=this.elements;return v[0]=e,v[1]=o,v[2]=f,v[3]=n,v[4]=c,v[5]=p,v[6]=r,v[7]=d,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],this}extractBasis(e,n,r){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,o=n.elements,c=this.elements,d=r[0],f=r[3],p=r[6],g=r[1],v=r[4],y=r[7],S=r[2],b=r[5],M=r[8],w=o[0],_=o[3],x=o[6],P=o[1],U=o[4],N=o[7],V=o[2],z=o[5],I=o[8];return c[0]=d*w+f*P+p*V,c[3]=d*_+f*U+p*z,c[6]=d*x+f*N+p*I,c[1]=g*w+v*P+y*V,c[4]=g*_+v*U+y*z,c[7]=g*x+v*N+y*I,c[2]=S*w+b*P+M*V,c[5]=S*_+b*U+M*z,c[8]=S*x+b*N+M*I,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[1],o=e[2],c=e[3],d=e[4],f=e[5],p=e[6],g=e[7],v=e[8];return n*d*v-n*f*g-r*c*v+r*f*p+o*c*g-o*d*p}invert(){const e=this.elements,n=e[0],r=e[1],o=e[2],c=e[3],d=e[4],f=e[5],p=e[6],g=e[7],v=e[8],y=v*d-f*g,S=f*p-v*c,b=g*c-d*p,M=n*y+r*S+o*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/M;return e[0]=y*w,e[1]=(o*g-v*r)*w,e[2]=(f*r-o*d)*w,e[3]=S*w,e[4]=(v*n-o*p)*w,e[5]=(o*c-f*n)*w,e[6]=b*w,e[7]=(r*p-g*n)*w,e[8]=(d*n-r*c)*w,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,r,o,c,d,f){const p=Math.cos(c),g=Math.sin(c);return this.set(r*p,r*g,-r*(p*d+g*f)+d+e,-o*g,o*p,-o*(-g*d+p*f)+f+n,0,0,1),this}scale(e,n){return this.premultiply(Yu.makeScale(e,n)),this}rotate(e){return this.premultiply(Yu.makeRotation(-e)),this}translate(e,n){return this.premultiply(Yu.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,r,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,r=e.elements;for(let o=0;o<9;o++)if(n[o]!==r[o])return!1;return!0}fromArray(e,n=0){for(let r=0;r<9;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yu=new mt;function qg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Kl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function u_(){const s=Kl("canvas");return s.style.display="block",s}const wm={};function Js(s){s in wm||(wm[s]=!0,console.warn(s))}function d_(s,e,n){return new Promise(function(r,o){function c(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:r()}}setTimeout(c,n)})}function f_(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function h_(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Mm=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Em=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p_(){const s={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(o,c,d){return this.enabled===!1||c===d||!c||!d||(this.spaces[c].transfer===kt&&(o.r=tr(o.r),o.g=tr(o.g),o.b=tr(o.b)),this.spaces[c].primaries!==this.spaces[d].primaries&&(o.applyMatrix3(this.spaces[c].toXYZ),o.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===kt&&(o.r=ra(o.r),o.g=ra(o.g),o.b=ra(o.b))),o},fromWorkingColorSpace:function(o,c){return this.convert(o,this.workingColorSpace,c)},toWorkingColorSpace:function(o,c){return this.convert(o,c,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Lr?ql:this.spaces[o].transfer},getLuminanceCoefficients:function(o,c=this.workingColorSpace){return o.fromArray(this.spaces[c].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,c,d){return o.copy(this.spaces[c].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[fa]:{primaries:e,whitePoint:r,transfer:ql,toXYZ:Mm,fromXYZ:Em,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:e,whitePoint:r,transfer:kt,toXYZ:Mm,fromXYZ:Em,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),s}const Pt=p_();function tr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ra(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let zs;class m_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zs===void 0&&(zs=Kl("canvas")),zs.width=e.width,zs.height=e.height;const r=zs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=zs}return n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Kl("canvas");n.width=e.width,n.height=e.height;const r=n.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),c=o.data;for(let d=0;d<c.length;d++)c[d]=tr(c[d]/255)*255;return r.putImageData(o,0,0),n}else if(e.data){const n=e.data.slice(0);for(let r=0;r<n.length;r++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[r]=Math.floor(tr(n[r]/255)*255):n[r]=tr(n[r]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let g_=0;class Yg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=uo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let d=0,f=o.length;d<f;d++)o[d].isDataTexture?c.push(Ku(o[d].image)):c.push(Ku(o[d]))}else c=Ku(o);r.url=c}return n||(e.images[this.uuid]=r),r}}function Ku(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?m_.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let x_=0;class On extends xa{constructor(e=On.DEFAULT_IMAGE,n=On.DEFAULT_MAPPING,r=ls,o=ls,c=Di,d=cs,f=xi,p=rr,g=On.DEFAULT_ANISOTROPY,v=Lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=uo(),this.name="",this.source=new Yg(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=c,this.minFilter=d,this.anisotropy=g,this.format=f,this.internalFormat=null,this.type=p,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),n||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ug)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fd:e.x=e.x-Math.floor(e.x);break;case ls:e.x=e.x<0?0:1;break;case Od:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fd:e.y=e.y-Math.floor(e.y);break;case ls:e.y=e.y<0?0:1;break;case Od:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Ug;On.DEFAULT_ANISOTROPY=1;class Ft{constructor(e=0,n=0,r=0,o=1){Ft.prototype.isVector4=!0,this.x=e,this.y=n,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,r,o){return this.x=e,this.y=n,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,r=this.y,o=this.z,c=this.w,d=e.elements;return this.x=d[0]*n+d[4]*r+d[8]*o+d[12]*c,this.y=d[1]*n+d[5]*r+d[9]*o+d[13]*c,this.z=d[2]*n+d[6]*r+d[10]*o+d[14]*c,this.w=d[3]*n+d[7]*r+d[11]*o+d[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,r,o,c;const p=e.elements,g=p[0],v=p[4],y=p[8],S=p[1],b=p[5],M=p[9],w=p[2],_=p[6],x=p[10];if(Math.abs(v-S)<.01&&Math.abs(y-w)<.01&&Math.abs(M-_)<.01){if(Math.abs(v+S)<.1&&Math.abs(y+w)<.1&&Math.abs(M+_)<.1&&Math.abs(g+b+x-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const U=(g+1)/2,N=(b+1)/2,V=(x+1)/2,z=(v+S)/4,I=(y+w)/4,B=(M+_)/4;return U>N&&U>V?U<.01?(r=0,o=.707106781,c=.707106781):(r=Math.sqrt(U),o=z/r,c=I/r):N>V?N<.01?(r=.707106781,o=0,c=.707106781):(o=Math.sqrt(N),r=z/o,c=B/o):V<.01?(r=.707106781,o=.707106781,c=0):(c=Math.sqrt(V),r=I/c,o=B/c),this.set(r,o,c,n),this}let P=Math.sqrt((_-M)*(_-M)+(y-w)*(y-w)+(S-v)*(S-v));return Math.abs(P)<.001&&(P=1),this.x=(_-M)/P,this.y=(y-w)/P,this.z=(S-v)/P,this.w=Math.acos((g+b+x-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=wt(this.x,e.x,n.x),this.y=wt(this.y,e.y,n.y),this.z=wt(this.z,e.z,n.z),this.w=wt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=wt(this.x,e,n),this.y=wt(this.y,e,n),this.z=wt(this.z,e,n),this.w=wt(this.w,e,n),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(wt(r,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this.w=e.w+(n.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class v_ extends xa{constructor(e=1,n=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Ft(0,0,e,n),this.scissorTest=!1,this.viewport=new Ft(0,0,e,n);const o={width:e,height:n,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const c=new On(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);c.flipY=!1,c.generateMipmaps=r.generateMipmaps,c.internalFormat=r.internalFormat,this.textures=[];const d=r.count;for(let f=0;f<d;f++)this.textures[f]=c.clone(),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,r=1){if(this.width!==e||this.height!==n||this.depth!==r){this.width=e,this.height=n,this.depth=r;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=e,this.textures[o].image.height=n,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;const n=Object.assign({},e.texture.image);return this.texture.source=new Yg(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fs extends v_{constructor(e=1,n=1,r={}){super(e,n,r),this.isWebGLRenderTarget=!0}}class Kg extends On{constructor(e=null,n=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:r,depth:o},this.magFilter=vi,this.minFilter=vi,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class __ extends On{constructor(e=null,n=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:r,depth:o},this.magFilter=vi,this.minFilter=vi,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fo{constructor(e=0,n=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=r,this._w=o}static slerpFlat(e,n,r,o,c,d,f){let p=r[o+0],g=r[o+1],v=r[o+2],y=r[o+3];const S=c[d+0],b=c[d+1],M=c[d+2],w=c[d+3];if(f===0){e[n+0]=p,e[n+1]=g,e[n+2]=v,e[n+3]=y;return}if(f===1){e[n+0]=S,e[n+1]=b,e[n+2]=M,e[n+3]=w;return}if(y!==w||p!==S||g!==b||v!==M){let _=1-f;const x=p*S+g*b+v*M+y*w,P=x>=0?1:-1,U=1-x*x;if(U>Number.EPSILON){const V=Math.sqrt(U),z=Math.atan2(V,x*P);_=Math.sin(_*z)/V,f=Math.sin(f*z)/V}const N=f*P;if(p=p*_+S*N,g=g*_+b*N,v=v*_+M*N,y=y*_+w*N,_===1-f){const V=1/Math.sqrt(p*p+g*g+v*v+y*y);p*=V,g*=V,v*=V,y*=V}}e[n]=p,e[n+1]=g,e[n+2]=v,e[n+3]=y}static multiplyQuaternionsFlat(e,n,r,o,c,d){const f=r[o],p=r[o+1],g=r[o+2],v=r[o+3],y=c[d],S=c[d+1],b=c[d+2],M=c[d+3];return e[n]=f*M+v*y+p*b-g*S,e[n+1]=p*M+v*S+g*y-f*b,e[n+2]=g*M+v*b+f*S-p*y,e[n+3]=v*M-f*y-p*S-g*b,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,r,o){return this._x=e,this._y=n,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const r=e._x,o=e._y,c=e._z,d=e._order,f=Math.cos,p=Math.sin,g=f(r/2),v=f(o/2),y=f(c/2),S=p(r/2),b=p(o/2),M=p(c/2);switch(d){case"XYZ":this._x=S*v*y+g*b*M,this._y=g*b*y-S*v*M,this._z=g*v*M+S*b*y,this._w=g*v*y-S*b*M;break;case"YXZ":this._x=S*v*y+g*b*M,this._y=g*b*y-S*v*M,this._z=g*v*M-S*b*y,this._w=g*v*y+S*b*M;break;case"ZXY":this._x=S*v*y-g*b*M,this._y=g*b*y+S*v*M,this._z=g*v*M+S*b*y,this._w=g*v*y-S*b*M;break;case"ZYX":this._x=S*v*y-g*b*M,this._y=g*b*y+S*v*M,this._z=g*v*M-S*b*y,this._w=g*v*y+S*b*M;break;case"YZX":this._x=S*v*y+g*b*M,this._y=g*b*y+S*v*M,this._z=g*v*M-S*b*y,this._w=g*v*y-S*b*M;break;case"XZY":this._x=S*v*y-g*b*M,this._y=g*b*y-S*v*M,this._z=g*v*M+S*b*y,this._w=g*v*y+S*b*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const r=n/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,r=n[0],o=n[4],c=n[8],d=n[1],f=n[5],p=n[9],g=n[2],v=n[6],y=n[10],S=r+f+y;if(S>0){const b=.5/Math.sqrt(S+1);this._w=.25/b,this._x=(v-p)*b,this._y=(c-g)*b,this._z=(d-o)*b}else if(r>f&&r>y){const b=2*Math.sqrt(1+r-f-y);this._w=(v-p)/b,this._x=.25*b,this._y=(o+d)/b,this._z=(c+g)/b}else if(f>y){const b=2*Math.sqrt(1+f-r-y);this._w=(c-g)/b,this._x=(o+d)/b,this._y=.25*b,this._z=(p+v)/b}else{const b=2*Math.sqrt(1+y-r-f);this._w=(d-o)/b,this._x=(c+g)/b,this._y=(p+v)/b,this._z=.25*b}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let r=e.dot(n)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,n){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,n/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const r=e._x,o=e._y,c=e._z,d=e._w,f=n._x,p=n._y,g=n._z,v=n._w;return this._x=r*v+d*f+o*g-c*p,this._y=o*v+d*p+c*f-r*g,this._z=c*v+d*g+r*p-o*f,this._w=d*v-r*f-o*p-c*g,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const r=this._x,o=this._y,c=this._z,d=this._w;let f=d*e._w+r*e._x+o*e._y+c*e._z;if(f<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,f=-f):this.copy(e),f>=1)return this._w=d,this._x=r,this._y=o,this._z=c,this;const p=1-f*f;if(p<=Number.EPSILON){const b=1-n;return this._w=b*d+n*this._w,this._x=b*r+n*this._x,this._y=b*o+n*this._y,this._z=b*c+n*this._z,this.normalize(),this}const g=Math.sqrt(p),v=Math.atan2(g,f),y=Math.sin((1-n)*v)/g,S=Math.sin(n*v)/g;return this._w=d*y+this._w*S,this._x=r*y+this._x*S,this._y=o*y+this._y*S,this._z=c*y+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,n,r){return this.copy(e).slerp(n,r)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),c*Math.sin(n),c*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ne{constructor(e=0,n=0,r=0){ne.prototype.isVector3=!0,this.x=e,this.y=n,this.z=r}set(e,n,r){return r===void 0&&(r=this.z),this.x=e,this.y=n,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Tm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Tm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*n+c[3]*r+c[6]*o,this.y=c[1]*n+c[4]*r+c[7]*o,this.z=c[2]*n+c[5]*r+c[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,r=this.y,o=this.z,c=e.elements,d=1/(c[3]*n+c[7]*r+c[11]*o+c[15]);return this.x=(c[0]*n+c[4]*r+c[8]*o+c[12])*d,this.y=(c[1]*n+c[5]*r+c[9]*o+c[13])*d,this.z=(c[2]*n+c[6]*r+c[10]*o+c[14])*d,this}applyQuaternion(e){const n=this.x,r=this.y,o=this.z,c=e.x,d=e.y,f=e.z,p=e.w,g=2*(d*o-f*r),v=2*(f*n-c*o),y=2*(c*r-d*n);return this.x=n+p*g+d*y-f*v,this.y=r+p*v+f*g-c*y,this.z=o+p*y+c*v-d*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,r=this.y,o=this.z,c=e.elements;return this.x=c[0]*n+c[4]*r+c[8]*o,this.y=c[1]*n+c[5]*r+c[9]*o,this.z=c[2]*n+c[6]*r+c[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=wt(this.x,e.x,n.x),this.y=wt(this.y,e.y,n.y),this.z=wt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=wt(this.x,e,n),this.y=wt(this.y,e,n),this.z=wt(this.z,e,n),this}clampLength(e,n){const r=this.length();return this.divideScalar(r||1).multiplyScalar(wt(r,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,r){return this.x=e.x+(n.x-e.x)*r,this.y=e.y+(n.y-e.y)*r,this.z=e.z+(n.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const r=e.x,o=e.y,c=e.z,d=n.x,f=n.y,p=n.z;return this.x=o*p-c*f,this.y=c*d-r*p,this.z=r*f-o*d,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const r=e.dot(this)/n;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Zu.copy(this).projectOnVector(e),this.sub(Zu)}reflect(e){return this.sub(Zu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const r=this.dot(e)/n;return Math.acos(wt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return n*n+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,r){const o=Math.sin(n)*e;return this.x=o*Math.sin(r),this.y=Math.cos(n)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,r){return this.x=e*Math.sin(n),this.y=r,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=r,this.z=o,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,r=Math.sqrt(1-n*n);return this.x=r*Math.cos(e),this.y=n,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zu=new ne,Tm=new fo;class ho{constructor(e=new ne(1/0,1/0,1/0),n=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n+=3)this.expandByPoint(fi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,r=e.count;n<r;n++)this.expandByPoint(fi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,r=e.length;n<r;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const r=fi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(n===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let d=0,f=c.count;d<f;d++)e.isMesh===!0?e.getVertexPosition(d,fi):fi.fromBufferAttribute(c,d),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),vl.copy(r.boundingBox)),vl.applyMatrix4(e.matrixWorld),this.union(vl)}const o=e.children;for(let c=0,d=o.length;c<d;c++)this.expandByObject(o[c],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,r;return e.normal.x>0?(n=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),n<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(eo),_l.subVectors(this.max,eo),js.subVectors(e.a,eo),Bs.subVectors(e.b,eo),Vs.subVectors(e.c,eo),Tr.subVectors(Bs,js),Cr.subVectors(Vs,Bs),Qr.subVectors(js,Vs);let n=[0,-Tr.z,Tr.y,0,-Cr.z,Cr.y,0,-Qr.z,Qr.y,Tr.z,0,-Tr.x,Cr.z,0,-Cr.x,Qr.z,0,-Qr.x,-Tr.y,Tr.x,0,-Cr.y,Cr.x,0,-Qr.y,Qr.x,0];return!Qu(n,js,Bs,Vs,_l)||(n=[1,0,0,0,1,0,0,0,1],!Qu(n,js,Bs,Vs,_l))?!1:(yl.crossVectors(Tr,Cr),n=[yl.x,yl.y,yl.z],Qu(n,js,Bs,Vs,_l))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const $i=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],fi=new ne,vl=new ho,js=new ne,Bs=new ne,Vs=new ne,Tr=new ne,Cr=new ne,Qr=new ne,eo=new ne,_l=new ne,yl=new ne,Jr=new ne;function Qu(s,e,n,r,o){for(let c=0,d=s.length-3;c<=d;c+=3){Jr.fromArray(s,c);const f=o.x*Math.abs(Jr.x)+o.y*Math.abs(Jr.y)+o.z*Math.abs(Jr.z),p=e.dot(Jr),g=n.dot(Jr),v=r.dot(Jr);if(Math.max(-Math.max(p,g,v),Math.min(p,g,v))>f)return!1}return!0}const y_=new ho,to=new ne,Ju=new ne;class nc{constructor(e=new ne,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const r=this.center;n!==void 0?r.copy(n):y_.setFromPoints(e).getCenter(r);let o=0;for(let c=0,d=e.length;c<d;c++)o=Math.max(o,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const r=this.center.distanceToSquared(e);return n.copy(e),r>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);const n=to.lengthSq();if(n>this.radius*this.radius){const r=Math.sqrt(n),o=(r-this.radius)*.5;this.center.addScaledVector(to,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ju.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(Ju)),this.expandByPoint(to.copy(e.center).sub(Ju))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qi=new ne,ed=new ne,Sl=new ne,Ar=new ne,td=new ne,bl=new ne,nd=new ne;class Zg{constructor(e=new ne,n=new ne(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const r=n.dot(this.direction);return r<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=qi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,n),qi.distanceToSquared(e))}distanceSqToSegment(e,n,r,o){ed.copy(e).add(n).multiplyScalar(.5),Sl.copy(n).sub(e).normalize(),Ar.copy(this.origin).sub(ed);const c=e.distanceTo(n)*.5,d=-this.direction.dot(Sl),f=Ar.dot(this.direction),p=-Ar.dot(Sl),g=Ar.lengthSq(),v=Math.abs(1-d*d);let y,S,b,M;if(v>0)if(y=d*p-f,S=d*f-p,M=c*v,y>=0)if(S>=-M)if(S<=M){const w=1/v;y*=w,S*=w,b=y*(y+d*S+2*f)+S*(d*y+S+2*p)+g}else S=c,y=Math.max(0,-(d*S+f)),b=-y*y+S*(S+2*p)+g;else S=-c,y=Math.max(0,-(d*S+f)),b=-y*y+S*(S+2*p)+g;else S<=-M?(y=Math.max(0,-(-d*c+f)),S=y>0?-c:Math.min(Math.max(-c,-p),c),b=-y*y+S*(S+2*p)+g):S<=M?(y=0,S=Math.min(Math.max(-c,-p),c),b=S*(S+2*p)+g):(y=Math.max(0,-(d*c+f)),S=y>0?c:Math.min(Math.max(-c,-p),c),b=-y*y+S*(S+2*p)+g);else S=d>0?-c:c,y=Math.max(0,-(d*S+f)),b=-y*y+S*(S+2*p)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,y),o&&o.copy(ed).addScaledVector(Sl,S),b}intersectSphere(e,n){qi.subVectors(e.center,this.origin);const r=qi.dot(this.direction),o=qi.dot(qi)-r*r,c=e.radius*e.radius;if(o>c)return null;const d=Math.sqrt(c-o),f=r-d,p=r+d;return p<0?null:f<0?this.at(p,n):this.at(f,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/n;return r>=0?r:null}intersectPlane(e,n){const r=this.distanceToPlane(e);return r===null?null:this.at(r,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let r,o,c,d,f,p;const g=1/this.direction.x,v=1/this.direction.y,y=1/this.direction.z,S=this.origin;return g>=0?(r=(e.min.x-S.x)*g,o=(e.max.x-S.x)*g):(r=(e.max.x-S.x)*g,o=(e.min.x-S.x)*g),v>=0?(c=(e.min.y-S.y)*v,d=(e.max.y-S.y)*v):(c=(e.max.y-S.y)*v,d=(e.min.y-S.y)*v),r>d||c>o||((c>r||isNaN(r))&&(r=c),(d<o||isNaN(o))&&(o=d),y>=0?(f=(e.min.z-S.z)*y,p=(e.max.z-S.z)*y):(f=(e.max.z-S.z)*y,p=(e.min.z-S.z)*y),r>p||f>o)||((f>r||r!==r)&&(r=f),(p<o||o!==o)&&(o=p),o<0)?null:this.at(r>=0?r:o,n)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,n,r,o,c){td.subVectors(n,e),bl.subVectors(r,e),nd.crossVectors(td,bl);let d=this.direction.dot(nd),f;if(d>0){if(o)return null;f=1}else if(d<0)f=-1,d=-d;else return null;Ar.subVectors(this.origin,e);const p=f*this.direction.dot(bl.crossVectors(Ar,bl));if(p<0)return null;const g=f*this.direction.dot(td.cross(Ar));if(g<0||p+g>d)return null;const v=-f*Ar.dot(nd);return v<0?null:this.at(v/d,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gt{constructor(e,n,r,o,c,d,f,p,g,v,y,S,b,M,w,_){Gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,r,o,c,d,f,p,g,v,y,S,b,M,w,_)}set(e,n,r,o,c,d,f,p,g,v,y,S,b,M,w,_){const x=this.elements;return x[0]=e,x[4]=n,x[8]=r,x[12]=o,x[1]=c,x[5]=d,x[9]=f,x[13]=p,x[2]=g,x[6]=v,x[10]=y,x[14]=S,x[3]=b,x[7]=M,x[11]=w,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gt().fromArray(this.elements)}copy(e){const n=this.elements,r=e.elements;return n[0]=r[0],n[1]=r[1],n[2]=r[2],n[3]=r[3],n[4]=r[4],n[5]=r[5],n[6]=r[6],n[7]=r[7],n[8]=r[8],n[9]=r[9],n[10]=r[10],n[11]=r[11],n[12]=r[12],n[13]=r[13],n[14]=r[14],n[15]=r[15],this}copyPosition(e){const n=this.elements,r=e.elements;return n[12]=r[12],n[13]=r[13],n[14]=r[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,r){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,n,r){return this.set(e.x,n.x,r.x,0,e.y,n.y,r.y,0,e.z,n.z,r.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,r=e.elements,o=1/Hs.setFromMatrixColumn(e,0).length(),c=1/Hs.setFromMatrixColumn(e,1).length(),d=1/Hs.setFromMatrixColumn(e,2).length();return n[0]=r[0]*o,n[1]=r[1]*o,n[2]=r[2]*o,n[3]=0,n[4]=r[4]*c,n[5]=r[5]*c,n[6]=r[6]*c,n[7]=0,n[8]=r[8]*d,n[9]=r[9]*d,n[10]=r[10]*d,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,r=e.x,o=e.y,c=e.z,d=Math.cos(r),f=Math.sin(r),p=Math.cos(o),g=Math.sin(o),v=Math.cos(c),y=Math.sin(c);if(e.order==="XYZ"){const S=d*v,b=d*y,M=f*v,w=f*y;n[0]=p*v,n[4]=-p*y,n[8]=g,n[1]=b+M*g,n[5]=S-w*g,n[9]=-f*p,n[2]=w-S*g,n[6]=M+b*g,n[10]=d*p}else if(e.order==="YXZ"){const S=p*v,b=p*y,M=g*v,w=g*y;n[0]=S+w*f,n[4]=M*f-b,n[8]=d*g,n[1]=d*y,n[5]=d*v,n[9]=-f,n[2]=b*f-M,n[6]=w+S*f,n[10]=d*p}else if(e.order==="ZXY"){const S=p*v,b=p*y,M=g*v,w=g*y;n[0]=S-w*f,n[4]=-d*y,n[8]=M+b*f,n[1]=b+M*f,n[5]=d*v,n[9]=w-S*f,n[2]=-d*g,n[6]=f,n[10]=d*p}else if(e.order==="ZYX"){const S=d*v,b=d*y,M=f*v,w=f*y;n[0]=p*v,n[4]=M*g-b,n[8]=S*g+w,n[1]=p*y,n[5]=w*g+S,n[9]=b*g-M,n[2]=-g,n[6]=f*p,n[10]=d*p}else if(e.order==="YZX"){const S=d*p,b=d*g,M=f*p,w=f*g;n[0]=p*v,n[4]=w-S*y,n[8]=M*y+b,n[1]=y,n[5]=d*v,n[9]=-f*v,n[2]=-g*v,n[6]=b*y+M,n[10]=S-w*y}else if(e.order==="XZY"){const S=d*p,b=d*g,M=f*p,w=f*g;n[0]=p*v,n[4]=-y,n[8]=g*v,n[1]=S*y+w,n[5]=d*v,n[9]=b*y-M,n[2]=M*y-b,n[6]=f*v,n[10]=w*y+S}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(S_,e,b_)}lookAt(e,n,r){const o=this.elements;return Hn.subVectors(e,n),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Nr.crossVectors(r,Hn),Nr.lengthSq()===0&&(Math.abs(r.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Nr.crossVectors(r,Hn)),Nr.normalize(),wl.crossVectors(Hn,Nr),o[0]=Nr.x,o[4]=wl.x,o[8]=Hn.x,o[1]=Nr.y,o[5]=wl.y,o[9]=Hn.y,o[2]=Nr.z,o[6]=wl.z,o[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const r=e.elements,o=n.elements,c=this.elements,d=r[0],f=r[4],p=r[8],g=r[12],v=r[1],y=r[5],S=r[9],b=r[13],M=r[2],w=r[6],_=r[10],x=r[14],P=r[3],U=r[7],N=r[11],V=r[15],z=o[0],I=o[4],B=o[8],R=o[12],C=o[1],O=o[5],Z=o[9],Y=o[13],ue=o[2],me=o[6],oe=o[10],fe=o[14],j=o[3],pe=o[7],se=o[11],D=o[15];return c[0]=d*z+f*C+p*ue+g*j,c[4]=d*I+f*O+p*me+g*pe,c[8]=d*B+f*Z+p*oe+g*se,c[12]=d*R+f*Y+p*fe+g*D,c[1]=v*z+y*C+S*ue+b*j,c[5]=v*I+y*O+S*me+b*pe,c[9]=v*B+y*Z+S*oe+b*se,c[13]=v*R+y*Y+S*fe+b*D,c[2]=M*z+w*C+_*ue+x*j,c[6]=M*I+w*O+_*me+x*pe,c[10]=M*B+w*Z+_*oe+x*se,c[14]=M*R+w*Y+_*fe+x*D,c[3]=P*z+U*C+N*ue+V*j,c[7]=P*I+U*O+N*me+V*pe,c[11]=P*B+U*Z+N*oe+V*se,c[15]=P*R+U*Y+N*fe+V*D,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],r=e[4],o=e[8],c=e[12],d=e[1],f=e[5],p=e[9],g=e[13],v=e[2],y=e[6],S=e[10],b=e[14],M=e[3],w=e[7],_=e[11],x=e[15];return M*(+c*p*y-o*g*y-c*f*S+r*g*S+o*f*b-r*p*b)+w*(+n*p*b-n*g*S+c*d*S-o*d*b+o*g*v-c*p*v)+_*(+n*g*y-n*f*b-c*d*y+r*d*b+c*f*v-r*g*v)+x*(-o*f*v-n*p*y+n*f*S+o*d*y-r*d*S+r*p*v)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=n,o[14]=r),this}invert(){const e=this.elements,n=e[0],r=e[1],o=e[2],c=e[3],d=e[4],f=e[5],p=e[6],g=e[7],v=e[8],y=e[9],S=e[10],b=e[11],M=e[12],w=e[13],_=e[14],x=e[15],P=y*_*g-w*S*g+w*p*b-f*_*b-y*p*x+f*S*x,U=M*S*g-v*_*g-M*p*b+d*_*b+v*p*x-d*S*x,N=v*w*g-M*y*g+M*f*b-d*w*b-v*f*x+d*y*x,V=M*y*p-v*w*p-M*f*S+d*w*S+v*f*_-d*y*_,z=n*P+r*U+o*N+c*V;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/z;return e[0]=P*I,e[1]=(w*S*c-y*_*c-w*o*b+r*_*b+y*o*x-r*S*x)*I,e[2]=(f*_*c-w*p*c+w*o*g-r*_*g-f*o*x+r*p*x)*I,e[3]=(y*p*c-f*S*c-y*o*g+r*S*g+f*o*b-r*p*b)*I,e[4]=U*I,e[5]=(v*_*c-M*S*c+M*o*b-n*_*b-v*o*x+n*S*x)*I,e[6]=(M*p*c-d*_*c-M*o*g+n*_*g+d*o*x-n*p*x)*I,e[7]=(d*S*c-v*p*c+v*o*g-n*S*g-d*o*b+n*p*b)*I,e[8]=N*I,e[9]=(M*y*c-v*w*c-M*r*b+n*w*b+v*r*x-n*y*x)*I,e[10]=(d*w*c-M*f*c+M*r*g-n*w*g-d*r*x+n*f*x)*I,e[11]=(v*f*c-d*y*c-v*r*g+n*y*g+d*r*b-n*f*b)*I,e[12]=V*I,e[13]=(v*w*o-M*y*o+M*r*S-n*w*S-v*r*_+n*y*_)*I,e[14]=(M*f*o-d*w*o-M*r*p+n*w*p+d*r*_-n*f*_)*I,e[15]=(d*y*o-v*f*o+v*r*p-n*y*p-d*r*S+n*f*S)*I,this}scale(e){const n=this.elements,r=e.x,o=e.y,c=e.z;return n[0]*=r,n[4]*=o,n[8]*=c,n[1]*=r,n[5]*=o,n[9]*=c,n[2]*=r,n[6]*=o,n[10]*=c,n[3]*=r,n[7]*=o,n[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,r,o))}makeTranslation(e,n,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,r,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,n,-r,0,0,r,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,0,r,0,0,1,0,0,-r,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),r=Math.sin(e);return this.set(n,-r,0,0,r,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const r=Math.cos(n),o=Math.sin(n),c=1-r,d=e.x,f=e.y,p=e.z,g=c*d,v=c*f;return this.set(g*d+r,g*f-o*p,g*p+o*f,0,g*f+o*p,v*f+r,v*p-o*d,0,g*p-o*f,v*p+o*d,c*p*p+r,0,0,0,0,1),this}makeScale(e,n,r){return this.set(e,0,0,0,0,n,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,n,r,o,c,d){return this.set(1,r,c,0,e,1,d,0,n,o,1,0,0,0,0,1),this}compose(e,n,r){const o=this.elements,c=n._x,d=n._y,f=n._z,p=n._w,g=c+c,v=d+d,y=f+f,S=c*g,b=c*v,M=c*y,w=d*v,_=d*y,x=f*y,P=p*g,U=p*v,N=p*y,V=r.x,z=r.y,I=r.z;return o[0]=(1-(w+x))*V,o[1]=(b+N)*V,o[2]=(M-U)*V,o[3]=0,o[4]=(b-N)*z,o[5]=(1-(S+x))*z,o[6]=(_+P)*z,o[7]=0,o[8]=(M+U)*I,o[9]=(_-P)*I,o[10]=(1-(S+w))*I,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,n,r){const o=this.elements;let c=Hs.set(o[0],o[1],o[2]).length();const d=Hs.set(o[4],o[5],o[6]).length(),f=Hs.set(o[8],o[9],o[10]).length();this.determinant()<0&&(c=-c),e.x=o[12],e.y=o[13],e.z=o[14],hi.copy(this);const g=1/c,v=1/d,y=1/f;return hi.elements[0]*=g,hi.elements[1]*=g,hi.elements[2]*=g,hi.elements[4]*=v,hi.elements[5]*=v,hi.elements[6]*=v,hi.elements[8]*=y,hi.elements[9]*=y,hi.elements[10]*=y,n.setFromRotationMatrix(hi),r.x=c,r.y=d,r.z=f,this}makePerspective(e,n,r,o,c,d,f=er){const p=this.elements,g=2*c/(n-e),v=2*c/(r-o),y=(n+e)/(n-e),S=(r+o)/(r-o);let b,M;if(f===er)b=-(d+c)/(d-c),M=-2*d*c/(d-c);else if(f===Yl)b=-d/(d-c),M=-d*c/(d-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return p[0]=g,p[4]=0,p[8]=y,p[12]=0,p[1]=0,p[5]=v,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=M,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,n,r,o,c,d,f=er){const p=this.elements,g=1/(n-e),v=1/(r-o),y=1/(d-c),S=(n+e)*g,b=(r+o)*v;let M,w;if(f===er)M=(d+c)*y,w=-2*y;else if(f===Yl)M=c*y,w=-1*y;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-S,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-b,p[2]=0,p[6]=0,p[10]=w,p[14]=-M,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const n=this.elements,r=e.elements;for(let o=0;o<16;o++)if(n[o]!==r[o])return!1;return!0}fromArray(e,n=0){for(let r=0;r<16;r++)this.elements[r]=e[r+n];return this}toArray(e=[],n=0){const r=this.elements;return e[n]=r[0],e[n+1]=r[1],e[n+2]=r[2],e[n+3]=r[3],e[n+4]=r[4],e[n+5]=r[5],e[n+6]=r[6],e[n+7]=r[7],e[n+8]=r[8],e[n+9]=r[9],e[n+10]=r[10],e[n+11]=r[11],e[n+12]=r[12],e[n+13]=r[13],e[n+14]=r[14],e[n+15]=r[15],e}}const Hs=new ne,hi=new Gt,S_=new ne(0,0,0),b_=new ne(1,1,1),Nr=new ne,wl=new ne,Hn=new ne,Cm=new Gt,Am=new fo;class Ii{constructor(e=0,n=0,r=0,o=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,r,o=this._order){return this._x=e,this._y=n,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,r=!0){const o=e.elements,c=o[0],d=o[4],f=o[8],p=o[1],g=o[5],v=o[9],y=o[2],S=o[6],b=o[10];switch(n){case"XYZ":this._y=Math.asin(wt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-v,b),this._z=Math.atan2(-d,c)):(this._x=Math.atan2(S,g),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(f,b),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-y,c),this._z=0);break;case"ZXY":this._x=Math.asin(wt(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-y,b),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-wt(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(S,b),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(wt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-y,c)):(this._x=0,this._y=Math.atan2(f,b));break;case"XZY":this._z=Math.asin(-wt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(S,g),this._y=Math.atan2(f,c)):(this._x=Math.atan2(-v,b),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,r){return Cm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cm,n,r)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Am.setFromEuler(this),this.setFromQuaternion(Am,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class Qg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let w_=0;const Nm=new ne,Gs=new fo,Yi=new Gt,Ml=new ne,no=new ne,M_=new ne,E_=new fo,Rm=new ne(1,0,0),Pm=new ne(0,1,0),Lm=new ne(0,0,1),Dm={type:"added"},T_={type:"removed"},Ws={type:"childadded",child:null},id={type:"childremoved",child:null};class gn extends xa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w_++}),this.uuid=uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const e=new ne,n=new Ii,r=new fo,o=new ne(1,1,1);function c(){r.setFromEuler(n,!1)}function d(){n.setFromQuaternion(r,void 0,!1)}n._onChange(c),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Gt},normalMatrix:{value:new mt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Gs.setFromAxisAngle(e,n),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,n){return Gs.setFromAxisAngle(e,n),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Rm,e)}rotateY(e){return this.rotateOnAxis(Pm,e)}rotateZ(e){return this.rotateOnAxis(Lm,e)}translateOnAxis(e,n){return Nm.copy(e).applyQuaternion(this.quaternion),this.position.add(Nm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Rm,e)}translateY(e){return this.translateOnAxis(Pm,e)}translateZ(e){return this.translateOnAxis(Lm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,n,r){e.isVector3?Ml.copy(e):Ml.set(e,n,r);const o=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(no,Ml,this.up):Yi.lookAt(Ml,no,this.up),this.quaternion.setFromRotationMatrix(Yi),o&&(Yi.extractRotation(o.matrixWorld),Gs.setFromRotationMatrix(Yi),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dm),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(T_),id.child=e,this.dispatchEvent(id),id.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dm),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let r=0,o=this.children.length;r<o;r++){const d=this.children[r].getObjectByProperty(e,n);if(d!==void 0)return d}}getObjectsByProperty(e,n,r=[]){this[e]===n&&r.push(this);const o=this.children;for(let c=0,d=o.length;c<d;c++)o[c].getObjectsByProperty(e,n,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,e,M_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,E_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateMatrixWorld(e)}updateWorldMatrix(e,n){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const o=this.children;for(let c=0,d=o.length;c<d;c++)o[c].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",r={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(f=>({boxInitialized:f.boxInitialized,boxMin:f.box.min.toArray(),boxMax:f.box.max.toArray(),sphereInitialized:f.sphereInitialized,sphereRadius:f.sphere.radius,sphereCenter:f.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function c(f,p){return f[p.uuid]===void 0&&(f[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const p=f.shapes;if(Array.isArray(p))for(let g=0,v=p.length;g<v;g++){const y=p[g];c(e.shapes,y)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let p=0,g=this.material.length;p<g;p++)f.push(c(e.materials,this.material[p]));o.material=f}else o.material=c(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const p=this.animations[f];o.animations.push(c(e.animations,p))}}if(n){const f=d(e.geometries),p=d(e.materials),g=d(e.textures),v=d(e.images),y=d(e.shapes),S=d(e.skeletons),b=d(e.animations),M=d(e.nodes);f.length>0&&(r.geometries=f),p.length>0&&(r.materials=p),g.length>0&&(r.textures=g),v.length>0&&(r.images=v),y.length>0&&(r.shapes=y),S.length>0&&(r.skeletons=S),b.length>0&&(r.animations=b),M.length>0&&(r.nodes=M)}return r.object=o,r;function d(f){const p=[];for(const g in f){const v=f[g];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}gn.DEFAULT_UP=new ne(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pi=new ne,Ki=new ne,rd=new ne,Zi=new ne,Xs=new ne,$s=new ne,Im=new ne,sd=new ne,ad=new ne,od=new ne,ld=new Ft,cd=new Ft,ud=new Ft;class gi{constructor(e=new ne,n=new ne,r=new ne){this.a=e,this.b=n,this.c=r}static getNormal(e,n,r,o){o.subVectors(r,n),pi.subVectors(e,n),o.cross(pi);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(e,n,r,o,c){pi.subVectors(o,n),Ki.subVectors(r,n),rd.subVectors(e,n);const d=pi.dot(pi),f=pi.dot(Ki),p=pi.dot(rd),g=Ki.dot(Ki),v=Ki.dot(rd),y=d*g-f*f;if(y===0)return c.set(0,0,0),null;const S=1/y,b=(g*p-f*v)*S,M=(d*v-f*p)*S;return c.set(1-b-M,M,b)}static containsPoint(e,n,r,o){return this.getBarycoord(e,n,r,o,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,n,r,o,c,d,f,p){return this.getBarycoord(e,n,r,o,Zi)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Zi.x),p.addScaledVector(d,Zi.y),p.addScaledVector(f,Zi.z),p)}static getInterpolatedAttribute(e,n,r,o,c,d){return ld.setScalar(0),cd.setScalar(0),ud.setScalar(0),ld.fromBufferAttribute(e,n),cd.fromBufferAttribute(e,r),ud.fromBufferAttribute(e,o),d.setScalar(0),d.addScaledVector(ld,c.x),d.addScaledVector(cd,c.y),d.addScaledVector(ud,c.z),d}static isFrontFacing(e,n,r,o){return pi.subVectors(r,n),Ki.subVectors(e,n),pi.cross(Ki).dot(o)<0}set(e,n,r){return this.a.copy(e),this.b.copy(n),this.c.copy(r),this}setFromPointsAndIndices(e,n,r,o){return this.a.copy(e[n]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,n,r,o){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),pi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return gi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,r,o,c){return gi.getInterpolation(e,this.a,this.b,this.c,n,r,o,c)}containsPoint(e){return gi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const r=this.a,o=this.b,c=this.c;let d,f;Xs.subVectors(o,r),$s.subVectors(c,r),sd.subVectors(e,r);const p=Xs.dot(sd),g=$s.dot(sd);if(p<=0&&g<=0)return n.copy(r);ad.subVectors(e,o);const v=Xs.dot(ad),y=$s.dot(ad);if(v>=0&&y<=v)return n.copy(o);const S=p*y-v*g;if(S<=0&&p>=0&&v<=0)return d=p/(p-v),n.copy(r).addScaledVector(Xs,d);od.subVectors(e,c);const b=Xs.dot(od),M=$s.dot(od);if(M>=0&&b<=M)return n.copy(c);const w=b*g-p*M;if(w<=0&&g>=0&&M<=0)return f=g/(g-M),n.copy(r).addScaledVector($s,f);const _=v*M-b*y;if(_<=0&&y-v>=0&&b-M>=0)return Im.subVectors(c,o),f=(y-v)/(y-v+(b-M)),n.copy(o).addScaledVector(Im,f);const x=1/(_+w+S);return d=w*x,f=S*x,n.copy(r).addScaledVector(Xs,d).addScaledVector($s,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Jg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rr={h:0,s:0,l:0},El={h:0,s:0,l:0};function dd(s,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?s+(e-s)*6*n:n<1/2?e:n<2/3?s+(e-s)*6*(2/3-n):s}class yt{constructor(e,n,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,r)}set(e,n,r){if(n===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,n,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.toWorkingColorSpace(this,n),this}setRGB(e,n,r,o=Pt.workingColorSpace){return this.r=e,this.g=n,this.b=r,Pt.toWorkingColorSpace(this,o),this}setHSL(e,n,r,o=Pt.workingColorSpace){if(e=c_(e,1),n=wt(n,0,1),r=wt(r,0,1),n===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+n):r+n-r*n,d=2*r-c;this.r=dd(d,c,e+1/3),this.g=dd(d,c,e),this.b=dd(d,c,e-1/3)}return Pt.toWorkingColorSpace(this,o),this}setStyle(e,n=ii){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const d=o[1],f=o[2];switch(d){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=o[1],d=c.length;if(d===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(d===6)return this.setHex(parseInt(c,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ii){const r=Jg[e.toLowerCase()];return r!==void 0?this.setHex(r,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return Pt.fromWorkingColorSpace(Mn.copy(this),e),Math.round(wt(Mn.r*255,0,255))*65536+Math.round(wt(Mn.g*255,0,255))*256+Math.round(wt(Mn.b*255,0,255))}getHexString(e=ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Pt.workingColorSpace){Pt.fromWorkingColorSpace(Mn.copy(this),n);const r=Mn.r,o=Mn.g,c=Mn.b,d=Math.max(r,o,c),f=Math.min(r,o,c);let p,g;const v=(f+d)/2;if(f===d)p=0,g=0;else{const y=d-f;switch(g=v<=.5?y/(d+f):y/(2-d-f),d){case r:p=(o-c)/y+(o<c?6:0);break;case o:p=(c-r)/y+2;break;case c:p=(r-o)/y+4;break}p/=6}return e.h=p,e.s=g,e.l=v,e}getRGB(e,n=Pt.workingColorSpace){return Pt.fromWorkingColorSpace(Mn.copy(this),n),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=ii){Pt.fromWorkingColorSpace(Mn.copy(this),e);const n=Mn.r,r=Mn.g,o=Mn.b;return e!==ii?`color(${e} ${n.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,n,r){return this.getHSL(Rr),this.setHSL(Rr.h+e,Rr.s+n,Rr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,r){return this.r=e.r+(n.r-e.r)*r,this.g=e.g+(n.g-e.g)*r,this.b=e.b+(n.b-e.b)*r,this}lerpHSL(e,n){this.getHSL(Rr),e.getHSL(El);const r=qu(Rr.h,El.h,n),o=qu(Rr.s,El.s,n),c=qu(Rr.l,El.l,n);return this.setHSL(r,o,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,r=this.g,o=this.b,c=e.elements;return this.r=c[0]*n+c[3]*r+c[6]*o,this.g=c[1]*n+c[4]*r+c[7]*o,this.b=c[2]*n+c[5]*r+c[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new yt;yt.NAMES=Jg;let C_=0;class va extends xa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=uo(),this.name="",this.type="Material",this.blending=na,this.side=kr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Td,this.blendDst=Cd,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ym,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const r=e[n];if(r===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[n]=r}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==na&&(r.blending=this.blending),this.side!==kr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Td&&(r.blendSrc=this.blendSrc),this.blendDst!==Cd&&(r.blendDst=this.blendDst),this.blendEquation!==as&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==oa&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ym&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(c){const d=[];for(const f in c){const p=c[f];delete p.metadata,d.push(p)}return d}if(n){const c=o(e.textures),d=o(e.images);c.length>0&&(r.textures=c),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let r=null;if(n!==null){const o=n.length;r=new Array(o);for(let c=0;c!==o;++c)r[c]=n[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ex extends va{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Ig,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jt=new ne,Tl=new Lt;let A_=0;class _i{constructor(e,n,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A_++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=r,this.usage=Sm,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,r){e*=this.itemSize,r*=n.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[e+o]=n.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,r=this.count;n<r;n++)Tl.fromBufferAttribute(this,n),Tl.applyMatrix3(e),this.setXY(n,Tl.x,Tl.y);else if(this.itemSize===3)for(let n=0,r=this.count;n<r;n++)Jt.fromBufferAttribute(this,n),Jt.applyMatrix3(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let n=0,r=this.count;n<r;n++)Jt.fromBufferAttribute(this,n),Jt.applyMatrix4(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let n=0,r=this.count;n<r;n++)Jt.fromBufferAttribute(this,n),Jt.applyNormalMatrix(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let n=0,r=this.count;n<r;n++)Jt.fromBufferAttribute(this,n),Jt.transformDirection(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let r=this.array[e*this.itemSize+n];return this.normalized&&(r=Ja(r,this.array)),r}setComponent(e,n,r){return this.normalized&&(r=kn(r,this.array)),this.array[e*this.itemSize+n]=r,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Ja(n,this.array)),n}setX(e,n){return this.normalized&&(n=kn(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Ja(n,this.array)),n}setY(e,n){return this.normalized&&(n=kn(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Ja(n,this.array)),n}setZ(e,n){return this.normalized&&(n=kn(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Ja(n,this.array)),n}setW(e,n){return this.normalized&&(n=kn(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,r){return e*=this.itemSize,this.normalized&&(n=kn(n,this.array),r=kn(r,this.array)),this.array[e+0]=n,this.array[e+1]=r,this}setXYZ(e,n,r,o){return e*=this.itemSize,this.normalized&&(n=kn(n,this.array),r=kn(r,this.array),o=kn(o,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,n,r,o,c){return e*=this.itemSize,this.normalized&&(n=kn(n,this.array),r=kn(r,this.array),o=kn(o,this.array),c=kn(c,this.array)),this.array[e+0]=n,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sm&&(e.usage=this.usage),e}}class tx extends _i{constructor(e,n,r){super(new Uint16Array(e),n,r)}}class nx extends _i{constructor(e,n,r){super(new Uint32Array(e),n,r)}}class $n extends _i{constructor(e,n,r){super(new Float32Array(e),n,r)}}let N_=0;const ni=new Gt,fd=new gn,qs=new ne,Gn=new ho,io=new ho,dn=new ne;class Si extends xa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N_++}),this.uuid=uo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qg(e)?nx:tx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,r=0){this.groups.push({start:e,count:n,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new mt().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,n,r){return ni.makeTranslation(e,n,r),this.applyMatrix4(ni),this}scale(e,n,r){return ni.makeScale(e,n,r),this.applyMatrix4(ni),this}lookAt(e){return fd.lookAt(e),fd.updateMatrix(),this.applyMatrix4(fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const r=[];for(let o=0,c=e.length;o<c;o++){const d=e[o];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new $n(r,3))}else{const r=Math.min(e.length,n.count);for(let o=0;o<r;o++){const c=e[o];n.setXYZ(o,c.x,c.y,c.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ho);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let r=0,o=n.length;r<o;r++){const c=n[r];Gn.setFromBufferAttribute(c),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nc);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const r=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),n)for(let c=0,d=n.length;c<d;c++){const f=n[c];io.setFromBufferAttribute(f),this.morphTargetsRelative?(dn.addVectors(Gn.min,io.min),Gn.expandByPoint(dn),dn.addVectors(Gn.max,io.max),Gn.expandByPoint(dn)):(Gn.expandByPoint(io.min),Gn.expandByPoint(io.max))}Gn.getCenter(r);let o=0;for(let c=0,d=e.count;c<d;c++)dn.fromBufferAttribute(e,c),o=Math.max(o,r.distanceToSquared(dn));if(n)for(let c=0,d=n.length;c<d;c++){const f=n[c],p=this.morphTargetsRelative;for(let g=0,v=f.count;g<v;g++)dn.fromBufferAttribute(f,g),p&&(qs.fromBufferAttribute(e,g),dn.add(qs)),o=Math.max(o,r.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=n.position,o=n.normal,c=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _i(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),f=[],p=[];for(let B=0;B<r.count;B++)f[B]=new ne,p[B]=new ne;const g=new ne,v=new ne,y=new ne,S=new Lt,b=new Lt,M=new Lt,w=new ne,_=new ne;function x(B,R,C){g.fromBufferAttribute(r,B),v.fromBufferAttribute(r,R),y.fromBufferAttribute(r,C),S.fromBufferAttribute(c,B),b.fromBufferAttribute(c,R),M.fromBufferAttribute(c,C),v.sub(g),y.sub(g),b.sub(S),M.sub(S);const O=1/(b.x*M.y-M.x*b.y);isFinite(O)&&(w.copy(v).multiplyScalar(M.y).addScaledVector(y,-b.y).multiplyScalar(O),_.copy(y).multiplyScalar(b.x).addScaledVector(v,-M.x).multiplyScalar(O),f[B].add(w),f[R].add(w),f[C].add(w),p[B].add(_),p[R].add(_),p[C].add(_))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let B=0,R=P.length;B<R;++B){const C=P[B],O=C.start,Z=C.count;for(let Y=O,ue=O+Z;Y<ue;Y+=3)x(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const U=new ne,N=new ne,V=new ne,z=new ne;function I(B){V.fromBufferAttribute(o,B),z.copy(V);const R=f[B];U.copy(R),U.sub(V.multiplyScalar(V.dot(R))).normalize(),N.crossVectors(z,R);const O=N.dot(p[B])<0?-1:1;d.setXYZW(B,U.x,U.y,U.z,O)}for(let B=0,R=P.length;B<R;++B){const C=P[B],O=C.start,Z=C.count;for(let Y=O,ue=O+Z;Y<ue;Y+=3)I(e.getX(Y+0)),I(e.getX(Y+1)),I(e.getX(Y+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new _i(new Float32Array(n.count*3),3),this.setAttribute("normal",r);else for(let S=0,b=r.count;S<b;S++)r.setXYZ(S,0,0,0);const o=new ne,c=new ne,d=new ne,f=new ne,p=new ne,g=new ne,v=new ne,y=new ne;if(e)for(let S=0,b=e.count;S<b;S+=3){const M=e.getX(S+0),w=e.getX(S+1),_=e.getX(S+2);o.fromBufferAttribute(n,M),c.fromBufferAttribute(n,w),d.fromBufferAttribute(n,_),v.subVectors(d,c),y.subVectors(o,c),v.cross(y),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,_),f.add(v),p.add(v),g.add(v),r.setXYZ(M,f.x,f.y,f.z),r.setXYZ(w,p.x,p.y,p.z),r.setXYZ(_,g.x,g.y,g.z)}else for(let S=0,b=n.count;S<b;S+=3)o.fromBufferAttribute(n,S+0),c.fromBufferAttribute(n,S+1),d.fromBufferAttribute(n,S+2),v.subVectors(d,c),y.subVectors(o,c),v.cross(y),r.setXYZ(S+0,v.x,v.y,v.z),r.setXYZ(S+1,v.x,v.y,v.z),r.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,r=e.count;n<r;n++)dn.fromBufferAttribute(e,n),dn.normalize(),e.setXYZ(n,dn.x,dn.y,dn.z)}toNonIndexed(){function e(f,p){const g=f.array,v=f.itemSize,y=f.normalized,S=new g.constructor(p.length*v);let b=0,M=0;for(let w=0,_=p.length;w<_;w++){f.isInterleavedBufferAttribute?b=p[w]*f.data.stride+f.offset:b=p[w]*v;for(let x=0;x<v;x++)S[M++]=g[b++]}return new _i(S,v,y)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Si,r=this.index.array,o=this.attributes;for(const f in o){const p=o[f],g=e(p,r);n.setAttribute(f,g)}const c=this.morphAttributes;for(const f in c){const p=[],g=c[f];for(let v=0,y=g.length;v<y;v++){const S=g[v],b=e(S,r);p.push(b)}n.morphAttributes[f]=p}n.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let f=0,p=d.length;f<p;f++){const g=d[f];n.addGroup(g.start,g.count,g.materialIndex)}return n}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const r=this.attributes;for(const p in r){const g=r[p];e.data.attributes[p]=g.toJSON(e.data)}const o={};let c=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],v=[];for(let y=0,S=g.length;y<S;y++){const b=g[y];v.push(b.toJSON(e.data))}v.length>0&&(o[p]=v,c=!0)}c&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere={center:f.center.toArray(),radius:f.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(n));const o=e.attributes;for(const g in o){const v=o[g];this.setAttribute(g,v.clone(n))}const c=e.morphAttributes;for(const g in c){const v=[],y=c[g];for(let S=0,b=y.length;S<b;S++)v.push(y[S].clone(n));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let g=0,v=d.length;g<v;g++){const y=d[g];this.addGroup(y.start,y.count,y.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Um=new Gt,es=new Zg,Cl=new nc,km=new ne,Al=new ne,Nl=new ne,Rl=new ne,hd=new ne,Pl=new ne,Fm=new ne,Ll=new ne;class Xn extends gn{constructor(e=new Si,n=new ex){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const o=n[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=o.length;c<d;c++){const f=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=c}}}}getVertexPosition(e,n){const r=this.geometry,o=r.attributes.position,c=r.morphAttributes.position,d=r.morphTargetsRelative;n.fromBufferAttribute(o,e);const f=this.morphTargetInfluences;if(c&&f){Pl.set(0,0,0);for(let p=0,g=c.length;p<g;p++){const v=f[p],y=c[p];v!==0&&(hd.fromBufferAttribute(y,e),d?Pl.addScaledVector(hd,v):Pl.addScaledVector(hd.sub(n),v))}n.add(Pl)}return n}raycast(e,n){const r=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Cl.copy(r.boundingSphere),Cl.applyMatrix4(c),es.copy(e.ray).recast(e.near),!(Cl.containsPoint(es.origin)===!1&&(es.intersectSphere(Cl,km)===null||es.origin.distanceToSquared(km)>(e.far-e.near)**2))&&(Um.copy(c).invert(),es.copy(e.ray).applyMatrix4(Um),!(r.boundingBox!==null&&es.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,n,es)))}_computeIntersections(e,n,r){let o;const c=this.geometry,d=this.material,f=c.index,p=c.attributes.position,g=c.attributes.uv,v=c.attributes.uv1,y=c.attributes.normal,S=c.groups,b=c.drawRange;if(f!==null)if(Array.isArray(d))for(let M=0,w=S.length;M<w;M++){const _=S[M],x=d[_.materialIndex],P=Math.max(_.start,b.start),U=Math.min(f.count,Math.min(_.start+_.count,b.start+b.count));for(let N=P,V=U;N<V;N+=3){const z=f.getX(N),I=f.getX(N+1),B=f.getX(N+2);o=Dl(this,x,e,r,g,v,y,z,I,B),o&&(o.faceIndex=Math.floor(N/3),o.face.materialIndex=_.materialIndex,n.push(o))}}else{const M=Math.max(0,b.start),w=Math.min(f.count,b.start+b.count);for(let _=M,x=w;_<x;_+=3){const P=f.getX(_),U=f.getX(_+1),N=f.getX(_+2);o=Dl(this,d,e,r,g,v,y,P,U,N),o&&(o.faceIndex=Math.floor(_/3),n.push(o))}}else if(p!==void 0)if(Array.isArray(d))for(let M=0,w=S.length;M<w;M++){const _=S[M],x=d[_.materialIndex],P=Math.max(_.start,b.start),U=Math.min(p.count,Math.min(_.start+_.count,b.start+b.count));for(let N=P,V=U;N<V;N+=3){const z=N,I=N+1,B=N+2;o=Dl(this,x,e,r,g,v,y,z,I,B),o&&(o.faceIndex=Math.floor(N/3),o.face.materialIndex=_.materialIndex,n.push(o))}}else{const M=Math.max(0,b.start),w=Math.min(p.count,b.start+b.count);for(let _=M,x=w;_<x;_+=3){const P=_,U=_+1,N=_+2;o=Dl(this,d,e,r,g,v,y,P,U,N),o&&(o.faceIndex=Math.floor(_/3),n.push(o))}}}}function R_(s,e,n,r,o,c,d,f){let p;if(e.side===Fn?p=r.intersectTriangle(d,c,o,!0,f):p=r.intersectTriangle(o,c,d,e.side===kr,f),p===null)return null;Ll.copy(f),Ll.applyMatrix4(s.matrixWorld);const g=n.ray.origin.distanceTo(Ll);return g<n.near||g>n.far?null:{distance:g,point:Ll.clone(),object:s}}function Dl(s,e,n,r,o,c,d,f,p,g){s.getVertexPosition(f,Al),s.getVertexPosition(p,Nl),s.getVertexPosition(g,Rl);const v=R_(s,e,n,r,Al,Nl,Rl,Fm);if(v){const y=new ne;gi.getBarycoord(Fm,Al,Nl,Rl,y),o&&(v.uv=gi.getInterpolatedAttribute(o,f,p,g,y,new Lt)),c&&(v.uv1=gi.getInterpolatedAttribute(c,f,p,g,y,new Lt)),d&&(v.normal=gi.getInterpolatedAttribute(d,f,p,g,y,new ne),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const S={a:f,b:p,c:g,normal:new ne,materialIndex:0};gi.getNormal(Al,Nl,Rl,S.normal),v.face=S,v.barycoord=y}return v}class po extends Si{constructor(e=1,n=1,r=1,o=1,c=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:r,widthSegments:o,heightSegments:c,depthSegments:d};const f=this;o=Math.floor(o),c=Math.floor(c),d=Math.floor(d);const p=[],g=[],v=[],y=[];let S=0,b=0;M("z","y","x",-1,-1,r,n,e,d,c,0),M("z","y","x",1,-1,r,n,-e,d,c,1),M("x","z","y",1,1,e,r,n,o,d,2),M("x","z","y",1,-1,e,r,-n,o,d,3),M("x","y","z",1,-1,e,n,r,o,c,4),M("x","y","z",-1,-1,e,n,-r,o,c,5),this.setIndex(p),this.setAttribute("position",new $n(g,3)),this.setAttribute("normal",new $n(v,3)),this.setAttribute("uv",new $n(y,2));function M(w,_,x,P,U,N,V,z,I,B,R){const C=N/I,O=V/B,Z=N/2,Y=V/2,ue=z/2,me=I+1,oe=B+1;let fe=0,j=0;const pe=new ne;for(let se=0;se<oe;se++){const D=se*O-Y;for(let H=0;H<me;H++){const q=H*C-Z;pe[w]=q*P,pe[_]=D*U,pe[x]=ue,g.push(pe.x,pe.y,pe.z),pe[w]=0,pe[_]=0,pe[x]=z>0?1:-1,v.push(pe.x,pe.y,pe.z),y.push(H/I),y.push(1-se/B),fe+=1}}for(let se=0;se<B;se++)for(let D=0;D<I;D++){const H=S+D+me*se,q=S+D+me*(se+1),k=S+(D+1)+me*(se+1),J=S+(D+1)+me*se;p.push(H,q,J),p.push(q,k,J),j+=6}f.addGroup(b,j,R),b+=j,S+=fe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new po(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ha(s){const e={};for(const n in s){e[n]={};for(const r in s[n]){const o=s[n][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][r]=null):e[n][r]=o.clone():Array.isArray(o)?e[n][r]=o.slice():e[n][r]=o}}return e}function Nn(s){const e={};for(let n=0;n<s.length;n++){const r=ha(s[n]);for(const o in r)e[o]=r[o]}return e}function P_(s){const e=[];for(let n=0;n<s.length;n++)e.push(s[n].clone());return e}function ix(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}const L_={clone:ha,merge:Nn};var D_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fr extends va{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D_,this.fragmentShader=I_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ha(e.uniforms),this.uniformsGroups=P_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const d=this.uniforms[o].value;d&&d.isTexture?n.uniforms[o]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?n.uniforms[o]={type:"c",value:d.getHex()}:d&&d.isVector2?n.uniforms[o]={type:"v2",value:d.toArray()}:d&&d.isVector3?n.uniforms[o]={type:"v3",value:d.toArray()}:d&&d.isVector4?n.uniforms[o]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?n.uniforms[o]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?n.uniforms[o]={type:"m4",value:d.toArray()}:n.uniforms[o]={value:d}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(n.extensions=r),n}}let rx=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=er}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};const Pr=new ne,Om=new Lt,zm=new Lt;class Wn extends rx{constructor(e=50,n=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=ff*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($u*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ff*2*Math.atan(Math.tan($u*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,r){Pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z),Pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Pr.x,Pr.y).multiplyScalar(-e/Pr.z)}getViewSize(e,n){return this.getViewBounds(e,Om,zm),n.subVectors(zm,Om)}setViewOffset(e,n,r,o,c,d){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan($u*.5*this.fov)/this.zoom,r=2*n,o=this.aspect*r,c=-.5*o;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,g=d.fullHeight;c+=d.offsetX*o/p,n-=d.offsetY*r/g,o*=d.width/p,r*=d.height/g}const f=this.filmOffset;f!==0&&(c+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,n,n-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Ys=-90,Ks=1;class U_ extends gn{constructor(e,n,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Wn(Ys,Ks,e,n);o.layers=this.layers,this.add(o);const c=new Wn(Ys,Ks,e,n);c.layers=this.layers,this.add(c);const d=new Wn(Ys,Ks,e,n);d.layers=this.layers,this.add(d);const f=new Wn(Ys,Ks,e,n);f.layers=this.layers,this.add(f);const p=new Wn(Ys,Ks,e,n);p.layers=this.layers,this.add(p);const g=new Wn(Ys,Ks,e,n);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[r,o,c,d,f,p]=n;for(const g of n)this.remove(g);if(e===er)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Yl)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of n)this.add(g),g.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,d,f,p,g,v]=this.children,y=e.getRenderTarget(),S=e.getActiveCubeFace(),b=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(n,c),e.setRenderTarget(r,1,o),e.render(n,d),e.setRenderTarget(r,2,o),e.render(n,f),e.setRenderTarget(r,3,o),e.render(n,p),e.setRenderTarget(r,4,o),e.render(n,g),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,o),e.render(n,v),e.setRenderTarget(y,S,b),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class sx extends On{constructor(e,n,r,o,c,d,f,p,g,v){e=e!==void 0?e:[],n=n!==void 0?n:la,super(e,n,r,o,c,d,f,p,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class k_ extends fs{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new sx(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:Di}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new po(5,5,5),c=new Fr({name:"CubemapFromEquirect",uniforms:ha(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Fn,blending:Ir});c.uniforms.tEquirect.value=n;const d=new Xn(o,c),f=n.minFilter;return n.minFilter===cs&&(n.minFilter=Di),new U_(1,10,this).update(e,d),n.minFilter=f,d.geometry.dispose(),d.material.dispose(),this}clear(e,n,r,o){const c=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(n,r,o);e.setRenderTarget(c)}}class ea extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const F_={type:"move"};class pd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ea,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ea,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ea,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const r of e.hand.values())this._getHandJoint(n,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,r){let o=null,c=null,d=null;const f=this._targetRay,p=this._grip,g=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(g&&e.hand){d=!0;for(const w of e.hand.values()){const _=n.getJointPose(w,r),x=this._getHandJoint(g,w);_!==null&&(x.matrix.fromArray(_.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=_.radius),x.visible=_!==null}const v=g.joints["index-finger-tip"],y=g.joints["thumb-tip"],S=v.position.distanceTo(y.position),b=.02,M=.005;g.inputState.pinching&&S>b+M?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&S<=b-M&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=n.getPose(e.gripSpace,r),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));f!==null&&(o=n.getPose(e.targetRaySpace,r),o===null&&c!==null&&(o=c),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(F_)))}return f!==null&&(f.visible=o!==null),p!==null&&(p.visible=c!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const r=new ea;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[n.jointName]=r,e.add(r)}return e.joints[n.jointName]}}class O_ extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const md=new ne,z_=new ne,j_=new mt;class rs{constructor(e=new ne(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,r,o){return this.normal.set(e,n,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,r){const o=md.subVectors(r,n).cross(z_.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const r=e.delta(md),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/o;return c<0||c>1?null:n.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const n=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return n<0&&r>0||r<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const r=n||j_.getNormalMatrix(e),o=this.coplanarPoint(md).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ts=new nc,Il=new ne;class Nf{constructor(e=new rs,n=new rs,r=new rs,o=new rs,c=new rs,d=new rs){this.planes=[e,n,r,o,c,d]}set(e,n,r,o,c,d){const f=this.planes;return f[0].copy(e),f[1].copy(n),f[2].copy(r),f[3].copy(o),f[4].copy(c),f[5].copy(d),this}copy(e){const n=this.planes;for(let r=0;r<6;r++)n[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,n=er){const r=this.planes,o=e.elements,c=o[0],d=o[1],f=o[2],p=o[3],g=o[4],v=o[5],y=o[6],S=o[7],b=o[8],M=o[9],w=o[10],_=o[11],x=o[12],P=o[13],U=o[14],N=o[15];if(r[0].setComponents(p-c,S-g,_-b,N-x).normalize(),r[1].setComponents(p+c,S+g,_+b,N+x).normalize(),r[2].setComponents(p+d,S+v,_+M,N+P).normalize(),r[3].setComponents(p-d,S-v,_-M,N-P).normalize(),r[4].setComponents(p-f,S-y,_-w,N-U).normalize(),n===er)r[5].setComponents(p+f,S+y,_+w,N+U).normalize();else if(n===Yl)r[5].setComponents(f,y,w,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ts.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const n=this.planes,r=e.center,o=-e.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const n=this.planes;for(let r=0;r<6;r++){const o=n[r];if(Il.x=o.normal.x>0?e.max.x:e.min.x,Il.y=o.normal.y>0?e.max.y:e.min.y,Il.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Il)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let r=0;r<6;r++)if(n[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ax extends va{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const jm=new Gt,hf=new Zg,Ul=new nc,kl=new ne;class B_ extends gn{constructor(e=new Si,n=new ax){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const r=this.geometry,o=this.matrixWorld,c=e.params.Points.threshold,d=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Ul.copy(r.boundingSphere),Ul.applyMatrix4(o),Ul.radius+=c,e.ray.intersectsSphere(Ul)===!1)return;jm.copy(o).invert(),hf.copy(e.ray).applyMatrix4(jm);const f=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=f*f,g=r.index,y=r.attributes.position;if(g!==null){const S=Math.max(0,d.start),b=Math.min(g.count,d.start+d.count);for(let M=S,w=b;M<w;M++){const _=g.getX(M);kl.fromBufferAttribute(y,_),Bm(kl,_,p,o,e,n,this)}}else{const S=Math.max(0,d.start),b=Math.min(y.count,d.start+d.count);for(let M=S,w=b;M<w;M++)kl.fromBufferAttribute(y,M),Bm(kl,M,p,o,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,r=Object.keys(n);if(r.length>0){const o=n[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,d=o.length;c<d;c++){const f=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=c}}}}}function Bm(s,e,n,r,o,c,d){const f=hf.distanceSqToPoint(s);if(f<n){const p=new ne;hf.closestPointToPoint(s,p),p.applyMatrix4(r);const g=o.ray.origin.distanceTo(p);if(g<o.near||g>o.far)return;c.push({distance:g,distanceToRay:Math.sqrt(f),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:d})}}class ox extends On{constructor(e,n,r,o,c,d,f,p,g,v=ia){if(v!==ia&&v!==da)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&v===ia&&(r=ds),r===void 0&&v===da&&(r=ua),super(null,o,c,d,f,p,v,r,g),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=f!==void 0?f:vi,this.minFilter=p!==void 0?p:vi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class ic extends Si{constructor(e=1,n=1,r=1,o=32,c=1,d=!1,f=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:r,radialSegments:o,heightSegments:c,openEnded:d,thetaStart:f,thetaLength:p};const g=this;o=Math.floor(o),c=Math.floor(c);const v=[],y=[],S=[],b=[];let M=0;const w=[],_=r/2;let x=0;P(),d===!1&&(e>0&&U(!0),n>0&&U(!1)),this.setIndex(v),this.setAttribute("position",new $n(y,3)),this.setAttribute("normal",new $n(S,3)),this.setAttribute("uv",new $n(b,2));function P(){const N=new ne,V=new ne;let z=0;const I=(n-e)/r;for(let B=0;B<=c;B++){const R=[],C=B/c,O=C*(n-e)+e;for(let Z=0;Z<=o;Z++){const Y=Z/o,ue=Y*p+f,me=Math.sin(ue),oe=Math.cos(ue);V.x=O*me,V.y=-C*r+_,V.z=O*oe,y.push(V.x,V.y,V.z),N.set(me,I,oe).normalize(),S.push(N.x,N.y,N.z),b.push(Y,1-C),R.push(M++)}w.push(R)}for(let B=0;B<o;B++)for(let R=0;R<c;R++){const C=w[R][B],O=w[R+1][B],Z=w[R+1][B+1],Y=w[R][B+1];(e>0||R!==0)&&(v.push(C,O,Y),z+=3),(n>0||R!==c-1)&&(v.push(O,Z,Y),z+=3)}g.addGroup(x,z,0),x+=z}function U(N){const V=M,z=new Lt,I=new ne;let B=0;const R=N===!0?e:n,C=N===!0?1:-1;for(let Z=1;Z<=o;Z++)y.push(0,_*C,0),S.push(0,C,0),b.push(.5,.5),M++;const O=M;for(let Z=0;Z<=o;Z++){const ue=Z/o*p+f,me=Math.cos(ue),oe=Math.sin(ue);I.x=R*oe,I.y=_*C,I.z=R*me,y.push(I.x,I.y,I.z),S.push(0,C,0),z.x=me*.5+.5,z.y=oe*.5*C+.5,b.push(z.x,z.y),M++}for(let Z=0;Z<o;Z++){const Y=V+Z,ue=O+Z;N===!0?v.push(ue,ue+1,Y):v.push(ue+1,ue,Y),B+=3}g.addGroup(x,B,N===!0?1:2),x+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ic(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rf extends ic{constructor(e=1,n=1,r=32,o=1,c=!1,d=0,f=Math.PI*2){super(0,e,n,r,o,c,d,f),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:r,heightSegments:o,openEnded:c,thetaStart:d,thetaLength:f}}static fromJSON(e){return new Rf(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rc extends Si{constructor(e=1,n=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:r,heightSegments:o};const c=e/2,d=n/2,f=Math.floor(r),p=Math.floor(o),g=f+1,v=p+1,y=e/f,S=n/p,b=[],M=[],w=[],_=[];for(let x=0;x<v;x++){const P=x*S-d;for(let U=0;U<g;U++){const N=U*y-c;M.push(N,-P,0),w.push(0,0,1),_.push(U/f),_.push(1-x/p)}}for(let x=0;x<p;x++)for(let P=0;P<f;P++){const U=P+g*x,N=P+g*(x+1),V=P+1+g*(x+1),z=P+1+g*x;b.push(U,N,z),b.push(N,V,z)}this.setIndex(b),this.setAttribute("position",new $n(M,3)),this.setAttribute("normal",new $n(w,3)),this.setAttribute("uv",new $n(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rc(e.width,e.height,e.widthSegments,e.heightSegments)}}class Zl extends Si{constructor(e=1,n=32,r=16,o=0,c=Math.PI*2,d=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:r,phiStart:o,phiLength:c,thetaStart:d,thetaLength:f},n=Math.max(3,Math.floor(n)),r=Math.max(2,Math.floor(r));const p=Math.min(d+f,Math.PI);let g=0;const v=[],y=new ne,S=new ne,b=[],M=[],w=[],_=[];for(let x=0;x<=r;x++){const P=[],U=x/r;let N=0;x===0&&d===0?N=.5/n:x===r&&p===Math.PI&&(N=-.5/n);for(let V=0;V<=n;V++){const z=V/n;y.x=-e*Math.cos(o+z*c)*Math.sin(d+U*f),y.y=e*Math.cos(d+U*f),y.z=e*Math.sin(o+z*c)*Math.sin(d+U*f),M.push(y.x,y.y,y.z),S.copy(y).normalize(),w.push(S.x,S.y,S.z),_.push(z+N,1-U),P.push(g++)}v.push(P)}for(let x=0;x<r;x++)for(let P=0;P<n;P++){const U=v[x][P+1],N=v[x][P],V=v[x+1][P],z=v[x+1][P+1];(x!==0||d>0)&&b.push(U,N,z),(x!==r-1||p<Math.PI)&&b.push(N,V,z)}this.setIndex(b),this.setAttribute("position",new $n(M,3)),this.setAttribute("normal",new $n(w,3)),this.setAttribute("uv",new $n(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Fl extends va{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xg,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class V_ extends va{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class H_ extends va{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Pf extends gn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}const gd=new Gt,Vm=new ne,Hm=new ne;class lx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nf,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,r=this.matrix;Vm.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vm),Hm.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Hm),n.updateMatrixWorld(),gd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Gm=new Gt,ro=new ne,xd=new ne;class G_ extends lx{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Lt(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new ne(1,0,0),new ne(-1,0,0),new ne(0,0,1),new ne(0,0,-1),new ne(0,1,0),new ne(0,-1,0)],this._cubeUps=[new ne(0,1,0),new ne(0,1,0),new ne(0,1,0),new ne(0,1,0),new ne(0,0,1),new ne(0,0,-1)]}updateMatrices(e,n=0){const r=this.camera,o=this.matrix,c=e.distance||r.far;c!==r.far&&(r.far=c,r.updateProjectionMatrix()),ro.setFromMatrixPosition(e.matrixWorld),r.position.copy(ro),xd.copy(r.position),xd.add(this._cubeDirections[n]),r.up.copy(this._cubeUps[n]),r.lookAt(xd),r.updateMatrixWorld(),o.makeTranslation(-ro.x,-ro.y,-ro.z),Gm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gm)}}class W_ extends Pf{constructor(e,n,r=0,o=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new G_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class cx extends rx{constructor(e=-1,n=1,r=1,o=-1,c=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=r,this.bottom=o,this.near=c,this.far=d,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,r,o,c,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=r,this.view.offsetY=o,this.view.width=c,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=r-e,d=r+e,f=o+n,p=o-n;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=g*this.view.offsetX,d=c+g*this.view.width,f-=v*this.view.offsetY,p=f-v*this.view.height}this.projectionMatrix.makeOrthographic(c,d,f,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class X_ extends lx{constructor(){super(new cx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $_ extends Pf{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new X_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class q_ extends Pf{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class Y_ extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}function Wm(s,e,n,r){const o=K_(r);switch(n){case zg:return s*e;case Bg:return s*e;case Vg:return s*e*2;case Hg:return s*e/o.components*o.byteLength;case Tf:return s*e/o.components*o.byteLength;case Gg:return s*e*2/o.components*o.byteLength;case Cf:return s*e*2/o.components*o.byteLength;case jg:return s*e*3/o.components*o.byteLength;case xi:return s*e*4/o.components*o.byteLength;case Af:return s*e*4/o.components*o.byteLength;case Bl:case Vl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Hl:case Gl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case jd:case Vd:return Math.max(s,16)*Math.max(e,8)/4;case zd:case Bd:return Math.max(s,8)*Math.max(e,8)/2;case Hd:case Gd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Wd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Xd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $d:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case qd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Yd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Zd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Qd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Jd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ef:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case tf:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case nf:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case rf:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case sf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case af:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Wl:case of:case lf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Wg:case cf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case uf:case df:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function K_(s){switch(s){case rr:case kg:return{byteLength:1,components:1};case ao:case Fg:case co:return{byteLength:2,components:1};case Mf:case Ef:return{byteLength:2,components:4};case ds:case wf:case Ji:return{byteLength:4,components:1};case Og:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bf);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ux(){let s=null,e=!1,n=null,r=null;function o(c,d){n(c,d),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&n!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){n=c},setContext:function(c){s=c}}}function Z_(s){const e=new WeakMap;function n(f,p){const g=f.array,v=f.usage,y=g.byteLength,S=s.createBuffer();s.bindBuffer(p,S),s.bufferData(p,g,v),f.onUploadCallback();let b;if(g instanceof Float32Array)b=s.FLOAT;else if(g instanceof Uint16Array)f.isFloat16BufferAttribute?b=s.HALF_FLOAT:b=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)b=s.SHORT;else if(g instanceof Uint32Array)b=s.UNSIGNED_INT;else if(g instanceof Int32Array)b=s.INT;else if(g instanceof Int8Array)b=s.BYTE;else if(g instanceof Uint8Array)b=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)b=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:S,type:b,bytesPerElement:g.BYTES_PER_ELEMENT,version:f.version,size:y}}function r(f,p,g){const v=p.array,y=p.updateRanges;if(s.bindBuffer(g,f),y.length===0)s.bufferSubData(g,0,v);else{y.sort((b,M)=>b.start-M.start);let S=0;for(let b=1;b<y.length;b++){const M=y[S],w=y[b];w.start<=M.start+M.count+1?M.count=Math.max(M.count,w.start+w.count-M.start):(++S,y[S]=w)}y.length=S+1;for(let b=0,M=y.length;b<M;b++){const w=y[b];s.bufferSubData(g,w.start*v.BYTES_PER_ELEMENT,v,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function c(f){f.isInterleavedBufferAttribute&&(f=f.data);const p=e.get(f);p&&(s.deleteBuffer(p.buffer),e.delete(f))}function d(f,p){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const v=e.get(f);(!v||v.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const g=e.get(f);if(g===void 0)e.set(f,n(f,p));else if(g.version<f.version){if(g.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,f,p),g.version=f.version}}return{get:o,remove:c,update:d}}var Q_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ey=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ty=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ny=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ry=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,sy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ay=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,oy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ly=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uy=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,dy=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,fy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,py=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,my=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_y=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Sy=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,by=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,wy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,My=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ey=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ty=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ay="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ny=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ry=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Py=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ly=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Dy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Uy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ky=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Oy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,jy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,By=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Gy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Wy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$y=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ky=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Qy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,oS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hS=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,pS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gS=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,xS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_S=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,SS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,MS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ES=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,TS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,CS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,AS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,NS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,PS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,LS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,DS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,IS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,US=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,kS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,FS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,OS=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,zS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,BS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,HS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,GS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,WS=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,XS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$S=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,YS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,KS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ZS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,QS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,rb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,sb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ab=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ub=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,db=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,fb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_b=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,bb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Tb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ab=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Nb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,vt={alphahash_fragment:Q_,alphahash_pars_fragment:J_,alphamap_fragment:ey,alphamap_pars_fragment:ty,alphatest_fragment:ny,alphatest_pars_fragment:iy,aomap_fragment:ry,aomap_pars_fragment:sy,batching_pars_vertex:ay,batching_vertex:oy,begin_vertex:ly,beginnormal_vertex:cy,bsdfs:uy,iridescence_fragment:dy,bumpmap_pars_fragment:fy,clipping_planes_fragment:hy,clipping_planes_pars_fragment:py,clipping_planes_pars_vertex:my,clipping_planes_vertex:gy,color_fragment:xy,color_pars_fragment:vy,color_pars_vertex:_y,color_vertex:yy,common:Sy,cube_uv_reflection_fragment:by,defaultnormal_vertex:wy,displacementmap_pars_vertex:My,displacementmap_vertex:Ey,emissivemap_fragment:Ty,emissivemap_pars_fragment:Cy,colorspace_fragment:Ay,colorspace_pars_fragment:Ny,envmap_fragment:Ry,envmap_common_pars_fragment:Py,envmap_pars_fragment:Ly,envmap_pars_vertex:Dy,envmap_physical_pars_fragment:Gy,envmap_vertex:Iy,fog_vertex:Uy,fog_pars_vertex:ky,fog_fragment:Fy,fog_pars_fragment:Oy,gradientmap_pars_fragment:zy,lightmap_pars_fragment:jy,lights_lambert_fragment:By,lights_lambert_pars_fragment:Vy,lights_pars_begin:Hy,lights_toon_fragment:Wy,lights_toon_pars_fragment:Xy,lights_phong_fragment:$y,lights_phong_pars_fragment:qy,lights_physical_fragment:Yy,lights_physical_pars_fragment:Ky,lights_fragment_begin:Zy,lights_fragment_maps:Qy,lights_fragment_end:Jy,logdepthbuf_fragment:eS,logdepthbuf_pars_fragment:tS,logdepthbuf_pars_vertex:nS,logdepthbuf_vertex:iS,map_fragment:rS,map_pars_fragment:sS,map_particle_fragment:aS,map_particle_pars_fragment:oS,metalnessmap_fragment:lS,metalnessmap_pars_fragment:cS,morphinstance_vertex:uS,morphcolor_vertex:dS,morphnormal_vertex:fS,morphtarget_pars_vertex:hS,morphtarget_vertex:pS,normal_fragment_begin:mS,normal_fragment_maps:gS,normal_pars_fragment:xS,normal_pars_vertex:vS,normal_vertex:_S,normalmap_pars_fragment:yS,clearcoat_normal_fragment_begin:SS,clearcoat_normal_fragment_maps:bS,clearcoat_pars_fragment:wS,iridescence_pars_fragment:MS,opaque_fragment:ES,packing:TS,premultiplied_alpha_fragment:CS,project_vertex:AS,dithering_fragment:NS,dithering_pars_fragment:RS,roughnessmap_fragment:PS,roughnessmap_pars_fragment:LS,shadowmap_pars_fragment:DS,shadowmap_pars_vertex:IS,shadowmap_vertex:US,shadowmask_pars_fragment:kS,skinbase_vertex:FS,skinning_pars_vertex:OS,skinning_vertex:zS,skinnormal_vertex:jS,specularmap_fragment:BS,specularmap_pars_fragment:VS,tonemapping_fragment:HS,tonemapping_pars_fragment:GS,transmission_fragment:WS,transmission_pars_fragment:XS,uv_pars_fragment:$S,uv_pars_vertex:qS,uv_vertex:YS,worldpos_vertex:KS,background_vert:ZS,background_frag:QS,backgroundCube_vert:JS,backgroundCube_frag:eb,cube_vert:tb,cube_frag:nb,depth_vert:ib,depth_frag:rb,distanceRGBA_vert:sb,distanceRGBA_frag:ab,equirect_vert:ob,equirect_frag:lb,linedashed_vert:cb,linedashed_frag:ub,meshbasic_vert:db,meshbasic_frag:fb,meshlambert_vert:hb,meshlambert_frag:pb,meshmatcap_vert:mb,meshmatcap_frag:gb,meshnormal_vert:xb,meshnormal_frag:vb,meshphong_vert:_b,meshphong_frag:yb,meshphysical_vert:Sb,meshphysical_frag:bb,meshtoon_vert:wb,meshtoon_frag:Mb,points_vert:Eb,points_frag:Tb,shadow_vert:Cb,shadow_frag:Ab,sprite_vert:Nb,sprite_frag:Rb},Ie={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Pi={basic:{uniforms:Nn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Nn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new yt(0)}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Nn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Nn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Nn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new yt(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Nn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Nn([Ie.points,Ie.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Nn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Nn([Ie.common,Ie.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Nn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Nn([Ie.sprite,Ie.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distanceRGBA:{uniforms:Nn([Ie.common,Ie.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distanceRGBA_vert,fragmentShader:vt.distanceRGBA_frag},shadow:{uniforms:Nn([Ie.lights,Ie.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Pi.physical={uniforms:Nn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};const Ol={r:0,b:0,g:0},ns=new Ii,Pb=new Gt;function Lb(s,e,n,r,o,c,d){const f=new yt(0);let p=c===!0?0:1,g,v,y=null,S=0,b=null;function M(U){let N=U.isScene===!0?U.background:null;return N&&N.isTexture&&(N=(U.backgroundBlurriness>0?n:e).get(N)),N}function w(U){let N=!1;const V=M(U);V===null?x(f,p):V&&V.isColor&&(x(V,1),N=!0);const z=s.xr.getEnvironmentBlendMode();z==="additive"?r.buffers.color.setClear(0,0,0,1,d):z==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(s.autoClear||N)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(U,N){const V=M(N);V&&(V.isCubeTexture||V.mapping===tc)?(v===void 0&&(v=new Xn(new po(1,1,1),new Fr({name:"BackgroundCubeMaterial",uniforms:ha(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(z,I,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(v)),ns.copy(N.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,V.isCubeTexture&&V.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),v.material.uniforms.envMap.value=V,v.material.uniforms.flipEnvMap.value=V.isCubeTexture&&V.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(Pb.makeRotationFromEuler(ns)),v.material.toneMapped=Pt.getTransfer(V.colorSpace)!==kt,(y!==V||S!==V.version||b!==s.toneMapping)&&(v.material.needsUpdate=!0,y=V,S=V.version,b=s.toneMapping),v.layers.enableAll(),U.unshift(v,v.geometry,v.material,0,0,null)):V&&V.isTexture&&(g===void 0&&(g=new Xn(new rc(2,2),new Fr({name:"BackgroundMaterial",uniforms:ha(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:kr,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(g)),g.material.uniforms.t2D.value=V,g.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,g.material.toneMapped=Pt.getTransfer(V.colorSpace)!==kt,V.matrixAutoUpdate===!0&&V.updateMatrix(),g.material.uniforms.uvTransform.value.copy(V.matrix),(y!==V||S!==V.version||b!==s.toneMapping)&&(g.material.needsUpdate=!0,y=V,S=V.version,b=s.toneMapping),g.layers.enableAll(),U.unshift(g,g.geometry,g.material,0,0,null))}function x(U,N){U.getRGB(Ol,ix(s)),r.buffers.color.setClear(Ol.r,Ol.g,Ol.b,N,d)}function P(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return f},setClearColor:function(U,N=1){f.set(U),p=N,x(f,p)},getClearAlpha:function(){return p},setClearAlpha:function(U){p=U,x(f,p)},render:w,addToRenderList:_,dispose:P}}function Db(s,e){const n=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=S(null);let c=o,d=!1;function f(C,O,Z,Y,ue){let me=!1;const oe=y(Y,Z,O);c!==oe&&(c=oe,g(c.object)),me=b(C,Y,Z,ue),me&&M(C,Y,Z,ue),ue!==null&&e.update(ue,s.ELEMENT_ARRAY_BUFFER),(me||d)&&(d=!1,N(C,O,Z,Y),ue!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ue).buffer))}function p(){return s.createVertexArray()}function g(C){return s.bindVertexArray(C)}function v(C){return s.deleteVertexArray(C)}function y(C,O,Z){const Y=Z.wireframe===!0;let ue=r[C.id];ue===void 0&&(ue={},r[C.id]=ue);let me=ue[O.id];me===void 0&&(me={},ue[O.id]=me);let oe=me[Y];return oe===void 0&&(oe=S(p()),me[Y]=oe),oe}function S(C){const O=[],Z=[],Y=[];for(let ue=0;ue<n;ue++)O[ue]=0,Z[ue]=0,Y[ue]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Z,attributeDivisors:Y,object:C,attributes:{},index:null}}function b(C,O,Z,Y){const ue=c.attributes,me=O.attributes;let oe=0;const fe=Z.getAttributes();for(const j in fe)if(fe[j].location>=0){const se=ue[j];let D=me[j];if(D===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(D=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(D=C.instanceColor)),se===void 0||se.attribute!==D||D&&se.data!==D.data)return!0;oe++}return c.attributesNum!==oe||c.index!==Y}function M(C,O,Z,Y){const ue={},me=O.attributes;let oe=0;const fe=Z.getAttributes();for(const j in fe)if(fe[j].location>=0){let se=me[j];se===void 0&&(j==="instanceMatrix"&&C.instanceMatrix&&(se=C.instanceMatrix),j==="instanceColor"&&C.instanceColor&&(se=C.instanceColor));const D={};D.attribute=se,se&&se.data&&(D.data=se.data),ue[j]=D,oe++}c.attributes=ue,c.attributesNum=oe,c.index=Y}function w(){const C=c.newAttributes;for(let O=0,Z=C.length;O<Z;O++)C[O]=0}function _(C){x(C,0)}function x(C,O){const Z=c.newAttributes,Y=c.enabledAttributes,ue=c.attributeDivisors;Z[C]=1,Y[C]===0&&(s.enableVertexAttribArray(C),Y[C]=1),ue[C]!==O&&(s.vertexAttribDivisor(C,O),ue[C]=O)}function P(){const C=c.newAttributes,O=c.enabledAttributes;for(let Z=0,Y=O.length;Z<Y;Z++)O[Z]!==C[Z]&&(s.disableVertexAttribArray(Z),O[Z]=0)}function U(C,O,Z,Y,ue,me,oe){oe===!0?s.vertexAttribIPointer(C,O,Z,ue,me):s.vertexAttribPointer(C,O,Z,Y,ue,me)}function N(C,O,Z,Y){w();const ue=Y.attributes,me=Z.getAttributes(),oe=O.defaultAttributeValues;for(const fe in me){const j=me[fe];if(j.location>=0){let pe=ue[fe];if(pe===void 0&&(fe==="instanceMatrix"&&C.instanceMatrix&&(pe=C.instanceMatrix),fe==="instanceColor"&&C.instanceColor&&(pe=C.instanceColor)),pe!==void 0){const se=pe.normalized,D=pe.itemSize,H=e.get(pe);if(H===void 0)continue;const q=H.buffer,k=H.type,J=H.bytesPerElement,ge=k===s.INT||k===s.UNSIGNED_INT||pe.gpuType===wf;if(pe.isInterleavedBufferAttribute){const xe=pe.data,Ce=xe.stride,je=pe.offset;if(xe.isInstancedInterleavedBuffer){for(let Ge=0;Ge<j.locationSize;Ge++)x(j.location+Ge,xe.meshPerAttribute);C.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ge=0;Ge<j.locationSize;Ge++)_(j.location+Ge);s.bindBuffer(s.ARRAY_BUFFER,q);for(let Ge=0;Ge<j.locationSize;Ge++)U(j.location+Ge,D/j.locationSize,k,se,Ce*J,(je+D/j.locationSize*Ge)*J,ge)}else{if(pe.isInstancedBufferAttribute){for(let xe=0;xe<j.locationSize;xe++)x(j.location+xe,pe.meshPerAttribute);C.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let xe=0;xe<j.locationSize;xe++)_(j.location+xe);s.bindBuffer(s.ARRAY_BUFFER,q);for(let xe=0;xe<j.locationSize;xe++)U(j.location+xe,D/j.locationSize,k,se,D*J,D/j.locationSize*xe*J,ge)}}else if(oe!==void 0){const se=oe[fe];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(j.location,se);break;case 3:s.vertexAttrib3fv(j.location,se);break;case 4:s.vertexAttrib4fv(j.location,se);break;default:s.vertexAttrib1fv(j.location,se)}}}}P()}function V(){B();for(const C in r){const O=r[C];for(const Z in O){const Y=O[Z];for(const ue in Y)v(Y[ue].object),delete Y[ue];delete O[Z]}delete r[C]}}function z(C){if(r[C.id]===void 0)return;const O=r[C.id];for(const Z in O){const Y=O[Z];for(const ue in Y)v(Y[ue].object),delete Y[ue];delete O[Z]}delete r[C.id]}function I(C){for(const O in r){const Z=r[O];if(Z[C.id]===void 0)continue;const Y=Z[C.id];for(const ue in Y)v(Y[ue].object),delete Y[ue];delete Z[C.id]}}function B(){R(),d=!0,c!==o&&(c=o,g(c.object))}function R(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:B,resetDefaultState:R,dispose:V,releaseStatesOfGeometry:z,releaseStatesOfProgram:I,initAttributes:w,enableAttribute:_,disableUnusedAttributes:P}}function Ib(s,e,n){let r;function o(g){r=g}function c(g,v){s.drawArrays(r,g,v),n.update(v,r,1)}function d(g,v,y){y!==0&&(s.drawArraysInstanced(r,g,v,y),n.update(v,r,y))}function f(g,v,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,v,0,y);let b=0;for(let M=0;M<y;M++)b+=v[M];n.update(b,r,1)}function p(g,v,y,S){if(y===0)return;const b=e.get("WEBGL_multi_draw");if(b===null)for(let M=0;M<g.length;M++)d(g[M],v[M],S[M]);else{b.multiDrawArraysInstancedWEBGL(r,g,0,v,0,S,0,y);let M=0;for(let w=0;w<y;w++)M+=v[w]*S[w];n.update(M,r,1)}}this.setMode=o,this.render=c,this.renderInstances=d,this.renderMultiDraw=f,this.renderMultiDrawInstances=p}function Ub(s,e,n,r){let o;function c(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function d(I){return!(I!==xi&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(I){const B=I===co&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==rr&&r.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Ji&&!B)}function p(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=n.precision!==void 0?n.precision:"highp";const v=p(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const y=n.logarithmicDepthBuffer===!0,S=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),b=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),_=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),U=s.getParameter(s.MAX_VARYING_VECTORS),N=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),V=M>0,z=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:f,precision:g,logarithmicDepthBuffer:y,reverseDepthBuffer:S,maxTextures:b,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:P,maxVaryings:U,maxFragmentUniforms:N,vertexTextures:V,maxSamples:z}}function kb(s){const e=this;let n=null,r=0,o=!1,c=!1;const d=new rs,f=new mt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(y,S){const b=y.length!==0||S||r!==0||o;return o=S,r=y.length,b},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(y,S){n=v(y,S,0)},this.setState=function(y,S,b){const M=y.clippingPlanes,w=y.clipIntersection,_=y.clipShadows,x=s.get(y);if(!o||M===null||M.length===0||c&&!_)c?v(null):g();else{const P=c?0:r,U=P*4;let N=x.clippingState||null;p.value=N,N=v(M,S,U,b);for(let V=0;V!==U;++V)N[V]=n[V];x.clippingState=N,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=P}};function g(){p.value!==n&&(p.value=n,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(y,S,b,M){const w=y!==null?y.length:0;let _=null;if(w!==0){if(_=p.value,M!==!0||_===null){const x=b+w*4,P=S.matrixWorldInverse;f.getNormalMatrix(P),(_===null||_.length<x)&&(_=new Float32Array(x));for(let U=0,N=b;U!==w;++U,N+=4)d.copy(y[U]).applyMatrix4(P,f),d.normal.toArray(_,N),_[N+3]=d.constant}p.value=_,p.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,_}}function Fb(s){let e=new WeakMap;function n(d,f){return f===Ud?d.mapping=la:f===kd&&(d.mapping=ca),d}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===Ud||f===kd)if(e.has(d)){const p=e.get(d).texture;return n(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const g=new k_(p.height);return g.fromEquirectangularTexture(s,d),e.set(d,g),d.addEventListener("dispose",o),n(g.texture,d.mapping)}else return null}}return d}function o(d){const f=d.target;f.removeEventListener("dispose",o);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}const ta=4,Xm=[.125,.215,.35,.446,.526,.582],os=20,vd=new cx,$m=new yt;let _d=null,yd=0,Sd=0,bd=!1;const ss=(1+Math.sqrt(5))/2,Zs=1/ss,qm=[new ne(-ss,Zs,0),new ne(ss,Zs,0),new ne(-Zs,0,ss),new ne(Zs,0,ss),new ne(0,ss,-Zs),new ne(0,ss,Zs),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)];class Ym{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,r=.1,o=100){_d=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,r,o,c),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_d,yd,Sd),this._renderer.xr.enabled=bd,e.scissorTest=!1,zl(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===la||e.mapping===ca?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_d=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=n||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,r={magFilter:Di,minFilter:Di,generateMipmaps:!1,type:co,format:xi,colorSpace:fa,depthBuffer:!1},o=Km(e,n,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Km(e,n,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ob(c)),this._blurMaterial=zb(c,e,n)}return o}_compileMaterial(e){const n=new Xn(this._lodPlanes[0],e);this._renderer.compile(n,vd)}_sceneToCubeUV(e,n,r,o){const f=new Wn(90,1,n,r),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],v=this._renderer,y=v.autoClear,S=v.toneMapping;v.getClearColor($m),v.toneMapping=Ur,v.autoClear=!1;const b=new ex({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),M=new Xn(new po,b);let w=!1;const _=e.background;_?_.isColor&&(b.color.copy(_),e.background=null,w=!0):(b.color.copy($m),w=!0);for(let x=0;x<6;x++){const P=x%3;P===0?(f.up.set(0,p[x],0),f.lookAt(g[x],0,0)):P===1?(f.up.set(0,0,p[x]),f.lookAt(0,g[x],0)):(f.up.set(0,p[x],0),f.lookAt(0,0,g[x]));const U=this._cubeSize;zl(o,P*U,x>2?U:0,U,U),v.setRenderTarget(o),w&&v.render(M,f),v.render(e,f)}M.geometry.dispose(),M.material.dispose(),v.toneMapping=S,v.autoClear=y,e.background=_}_textureToCubeUV(e,n){const r=this._renderer,o=e.mapping===la||e.mapping===ca;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zm());const c=o?this._cubemapMaterial:this._equirectMaterial,d=new Xn(this._lodPlanes[0],c),f=c.uniforms;f.envMap.value=e;const p=this._cubeSize;zl(n,0,0,3*p,2*p),r.setRenderTarget(n),r.render(d,vd)}_applyPMREM(e){const n=this._renderer,r=n.autoClear;n.autoClear=!1;const o=this._lodPlanes.length;for(let c=1;c<o;c++){const d=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),f=qm[(o-c-1)%qm.length];this._blur(e,c-1,c,d,f)}n.autoClear=r}_blur(e,n,r,o,c){const d=this._pingPongRenderTarget;this._halfBlur(e,d,n,r,o,"latitudinal",c),this._halfBlur(d,e,r,r,o,"longitudinal",c)}_halfBlur(e,n,r,o,c,d,f){const p=this._renderer,g=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,y=new Xn(this._lodPlanes[o],g),S=g.uniforms,b=this._sizeLods[r]-1,M=isFinite(c)?Math.PI/(2*b):2*Math.PI/(2*os-1),w=c/M,_=isFinite(c)?1+Math.floor(v*w):os;_>os&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${os}`);const x=[];let P=0;for(let I=0;I<os;++I){const B=I/w,R=Math.exp(-B*B/2);x.push(R),I===0?P+=R:I<_&&(P+=2*R)}for(let I=0;I<x.length;I++)x[I]=x[I]/P;S.envMap.value=e.texture,S.samples.value=_,S.weights.value=x,S.latitudinal.value=d==="latitudinal",f&&(S.poleAxis.value=f);const{_lodMax:U}=this;S.dTheta.value=M,S.mipInt.value=U-r;const N=this._sizeLods[o],V=3*N*(o>U-ta?o-U+ta:0),z=4*(this._cubeSize-N);zl(n,V,z,3*N,2*N),p.setRenderTarget(n),p.render(y,vd)}}function Ob(s){const e=[],n=[],r=[];let o=s;const c=s-ta+1+Xm.length;for(let d=0;d<c;d++){const f=Math.pow(2,o);n.push(f);let p=1/f;d>s-ta?p=Xm[d-s+ta-1]:d===0&&(p=0),r.push(p);const g=1/(f-2),v=-g,y=1+g,S=[v,v,y,v,y,y,v,v,y,y,v,y],b=6,M=6,w=3,_=2,x=1,P=new Float32Array(w*M*b),U=new Float32Array(_*M*b),N=new Float32Array(x*M*b);for(let z=0;z<b;z++){const I=z%3*2/3-1,B=z>2?0:-1,R=[I,B,0,I+2/3,B,0,I+2/3,B+1,0,I,B,0,I+2/3,B+1,0,I,B+1,0];P.set(R,w*M*z),U.set(S,_*M*z);const C=[z,z,z,z,z,z];N.set(C,x*M*z)}const V=new Si;V.setAttribute("position",new _i(P,w)),V.setAttribute("uv",new _i(U,_)),V.setAttribute("faceIndex",new _i(N,x)),e.push(V),o>ta&&o--}return{lodPlanes:e,sizeLods:n,sigmas:r}}function Km(s,e,n){const r=new fs(s,e,n);return r.texture.mapping=tc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function zl(s,e,n,r,o){s.viewport.set(e,n,r,o),s.scissor.set(e,n,r,o)}function zb(s,e,n){const r=new Float32Array(os),o=new ne(0,1,0);return new Fr({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ir,depthTest:!1,depthWrite:!1})}function Zm(){return new Fr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ir,depthTest:!1,depthWrite:!1})}function Qm(){return new Fr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ir,depthTest:!1,depthWrite:!1})}function Lf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function jb(s){let e=new WeakMap,n=null;function r(f){if(f&&f.isTexture){const p=f.mapping,g=p===Ud||p===kd,v=p===la||p===ca;if(g||v){let y=e.get(f);const S=y!==void 0?y.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==S)return n===null&&(n=new Ym(s)),y=g?n.fromEquirectangular(f,y):n.fromCubemap(f,y),y.texture.pmremVersion=f.pmremVersion,e.set(f,y),y.texture;if(y!==void 0)return y.texture;{const b=f.image;return g&&b&&b.height>0||v&&b&&o(b)?(n===null&&(n=new Ym(s)),y=g?n.fromEquirectangular(f):n.fromCubemap(f),y.texture.pmremVersion=f.pmremVersion,e.set(f,y),f.addEventListener("dispose",c),y.texture):null}}}return f}function o(f){let p=0;const g=6;for(let v=0;v<g;v++)f[v]!==void 0&&p++;return p===g}function c(f){const p=f.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function Bb(s){const e={};function n(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return n(r)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(r){const o=n(r);return o===null&&Js("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function Vb(s,e,n,r){const o={},c=new WeakMap;function d(y){const S=y.target;S.index!==null&&e.remove(S.index);for(const M in S.attributes)e.remove(S.attributes[M]);S.removeEventListener("dispose",d),delete o[S.id];const b=c.get(S);b&&(e.remove(b),c.delete(S)),r.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,n.memory.geometries--}function f(y,S){return o[S.id]===!0||(S.addEventListener("dispose",d),o[S.id]=!0,n.memory.geometries++),S}function p(y){const S=y.attributes;for(const b in S)e.update(S[b],s.ARRAY_BUFFER)}function g(y){const S=[],b=y.index,M=y.attributes.position;let w=0;if(b!==null){const P=b.array;w=b.version;for(let U=0,N=P.length;U<N;U+=3){const V=P[U+0],z=P[U+1],I=P[U+2];S.push(V,z,z,I,I,V)}}else if(M!==void 0){const P=M.array;w=M.version;for(let U=0,N=P.length/3-1;U<N;U+=3){const V=U+0,z=U+1,I=U+2;S.push(V,z,z,I,I,V)}}else return;const _=new(qg(S)?nx:tx)(S,1);_.version=w;const x=c.get(y);x&&e.remove(x),c.set(y,_)}function v(y){const S=c.get(y);if(S){const b=y.index;b!==null&&S.version<b.version&&g(y)}else g(y);return c.get(y)}return{get:f,update:p,getWireframeAttribute:v}}function Hb(s,e,n){let r;function o(S){r=S}let c,d;function f(S){c=S.type,d=S.bytesPerElement}function p(S,b){s.drawElements(r,b,c,S*d),n.update(b,r,1)}function g(S,b,M){M!==0&&(s.drawElementsInstanced(r,b,c,S*d,M),n.update(b,r,M))}function v(S,b,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,b,0,c,S,0,M);let _=0;for(let x=0;x<M;x++)_+=b[x];n.update(_,r,1)}function y(S,b,M,w){if(M===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let x=0;x<S.length;x++)g(S[x]/d,b[x],w[x]);else{_.multiDrawElementsInstancedWEBGL(r,b,0,c,S,0,w,0,M);let x=0;for(let P=0;P<M;P++)x+=b[P]*w[P];n.update(x,r,1)}}this.setMode=o,this.setIndex=f,this.render=p,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=y}function Gb(s){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,d,f){switch(n.calls++,d){case s.TRIANGLES:n.triangles+=f*(c/3);break;case s.LINES:n.lines+=f*(c/2);break;case s.LINE_STRIP:n.lines+=f*(c-1);break;case s.LINE_LOOP:n.lines+=f*c;break;case s.POINTS:n.points+=f*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:o,update:r}}function Wb(s,e,n){const r=new WeakMap,o=new Ft;function c(d,f,p){const g=d.morphTargetInfluences,v=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,y=v!==void 0?v.length:0;let S=r.get(f);if(S===void 0||S.count!==y){let C=function(){B.dispose(),r.delete(f),f.removeEventListener("dispose",C)};var b=C;S!==void 0&&S.texture.dispose();const M=f.morphAttributes.position!==void 0,w=f.morphAttributes.normal!==void 0,_=f.morphAttributes.color!==void 0,x=f.morphAttributes.position||[],P=f.morphAttributes.normal||[],U=f.morphAttributes.color||[];let N=0;M===!0&&(N=1),w===!0&&(N=2),_===!0&&(N=3);let V=f.attributes.position.count*N,z=1;V>e.maxTextureSize&&(z=Math.ceil(V/e.maxTextureSize),V=e.maxTextureSize);const I=new Float32Array(V*z*4*y),B=new Kg(I,V,z,y);B.type=Ji,B.needsUpdate=!0;const R=N*4;for(let O=0;O<y;O++){const Z=x[O],Y=P[O],ue=U[O],me=V*z*4*O;for(let oe=0;oe<Z.count;oe++){const fe=oe*R;M===!0&&(o.fromBufferAttribute(Z,oe),I[me+fe+0]=o.x,I[me+fe+1]=o.y,I[me+fe+2]=o.z,I[me+fe+3]=0),w===!0&&(o.fromBufferAttribute(Y,oe),I[me+fe+4]=o.x,I[me+fe+5]=o.y,I[me+fe+6]=o.z,I[me+fe+7]=0),_===!0&&(o.fromBufferAttribute(ue,oe),I[me+fe+8]=o.x,I[me+fe+9]=o.y,I[me+fe+10]=o.z,I[me+fe+11]=ue.itemSize===4?o.w:1)}}S={count:y,texture:B,size:new Lt(V,z)},r.set(f,S),f.addEventListener("dispose",C)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",d.morphTexture,n);else{let M=0;for(let _=0;_<g.length;_++)M+=g[_];const w=f.morphTargetsRelative?1:1-M;p.getUniforms().setValue(s,"morphTargetBaseInfluence",w),p.getUniforms().setValue(s,"morphTargetInfluences",g)}p.getUniforms().setValue(s,"morphTargetsTexture",S.texture,n),p.getUniforms().setValue(s,"morphTargetsTextureSize",S.size)}return{update:c}}function Xb(s,e,n,r){let o=new WeakMap;function c(p){const g=r.render.frame,v=p.geometry,y=e.get(p,v);if(o.get(y)!==g&&(e.update(y),o.set(y,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",f)===!1&&p.addEventListener("dispose",f),o.get(p)!==g&&(n.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,s.ARRAY_BUFFER),o.set(p,g))),p.isSkinnedMesh){const S=p.skeleton;o.get(S)!==g&&(S.update(),o.set(S,g))}return y}function d(){o=new WeakMap}function f(p){const g=p.target;g.removeEventListener("dispose",f),n.remove(g.instanceMatrix),g.instanceColor!==null&&n.remove(g.instanceColor)}return{update:c,dispose:d}}const dx=new On,Jm=new ox(1,1),fx=new Kg,hx=new __,px=new sx,eg=[],tg=[],ng=new Float32Array(16),ig=new Float32Array(9),rg=new Float32Array(4);function _a(s,e,n){const r=s[0];if(r<=0||r>0)return s;const o=e*n;let c=eg[o];if(c===void 0&&(c=new Float32Array(o),eg[o]=c),e!==0){r.toArray(c,0);for(let d=1,f=0;d!==e;++d)f+=n,s[d].toArray(c,f)}return c}function nn(s,e){if(s.length!==e.length)return!1;for(let n=0,r=s.length;n<r;n++)if(s[n]!==e[n])return!1;return!0}function rn(s,e){for(let n=0,r=e.length;n<r;n++)s[n]=e[n]}function sc(s,e){let n=tg[e];n===void 0&&(n=new Int32Array(e),tg[e]=n);for(let r=0;r!==e;++r)n[r]=s.allocateTextureUnit();return n}function $b(s,e){const n=this.cache;n[0]!==e&&(s.uniform1f(this.addr,e),n[0]=e)}function qb(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;s.uniform2fv(this.addr,e),rn(n,e)}}function Yb(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(nn(n,e))return;s.uniform3fv(this.addr,e),rn(n,e)}}function Kb(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;s.uniform4fv(this.addr,e),rn(n,e)}}function Zb(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(nn(n,e))return;s.uniformMatrix2fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,r))return;rg.set(r),s.uniformMatrix2fv(this.addr,!1,rg),rn(n,r)}}function Qb(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(nn(n,e))return;s.uniformMatrix3fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,r))return;ig.set(r),s.uniformMatrix3fv(this.addr,!1,ig),rn(n,r)}}function Jb(s,e){const n=this.cache,r=e.elements;if(r===void 0){if(nn(n,e))return;s.uniformMatrix4fv(this.addr,!1,e),rn(n,e)}else{if(nn(n,r))return;ng.set(r),s.uniformMatrix4fv(this.addr,!1,ng),rn(n,r)}}function e1(s,e){const n=this.cache;n[0]!==e&&(s.uniform1i(this.addr,e),n[0]=e)}function t1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;s.uniform2iv(this.addr,e),rn(n,e)}}function n1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;s.uniform3iv(this.addr,e),rn(n,e)}}function i1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;s.uniform4iv(this.addr,e),rn(n,e)}}function r1(s,e){const n=this.cache;n[0]!==e&&(s.uniform1ui(this.addr,e),n[0]=e)}function s1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(nn(n,e))return;s.uniform2uiv(this.addr,e),rn(n,e)}}function a1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(nn(n,e))return;s.uniform3uiv(this.addr,e),rn(n,e)}}function o1(s,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(nn(n,e))return;s.uniform4uiv(this.addr,e),rn(n,e)}}function l1(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let c;this.type===s.SAMPLER_2D_SHADOW?(Jm.compareFunction=$g,c=Jm):c=dx,n.setTexture2D(e||c,o)}function c1(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),n.setTexture3D(e||hx,o)}function u1(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),n.setTextureCube(e||px,o)}function d1(s,e,n){const r=this.cache,o=n.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),n.setTexture2DArray(e||fx,o)}function f1(s){switch(s){case 5126:return $b;case 35664:return qb;case 35665:return Yb;case 35666:return Kb;case 35674:return Zb;case 35675:return Qb;case 35676:return Jb;case 5124:case 35670:return e1;case 35667:case 35671:return t1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return r1;case 36294:return s1;case 36295:return a1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return d1}}function h1(s,e){s.uniform1fv(this.addr,e)}function p1(s,e){const n=_a(e,this.size,2);s.uniform2fv(this.addr,n)}function m1(s,e){const n=_a(e,this.size,3);s.uniform3fv(this.addr,n)}function g1(s,e){const n=_a(e,this.size,4);s.uniform4fv(this.addr,n)}function x1(s,e){const n=_a(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,n)}function v1(s,e){const n=_a(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,n)}function _1(s,e){const n=_a(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,n)}function y1(s,e){s.uniform1iv(this.addr,e)}function S1(s,e){s.uniform2iv(this.addr,e)}function b1(s,e){s.uniform3iv(this.addr,e)}function w1(s,e){s.uniform4iv(this.addr,e)}function M1(s,e){s.uniform1uiv(this.addr,e)}function E1(s,e){s.uniform2uiv(this.addr,e)}function T1(s,e){s.uniform3uiv(this.addr,e)}function C1(s,e){s.uniform4uiv(this.addr,e)}function A1(s,e,n){const r=this.cache,o=e.length,c=sc(n,o);nn(r,c)||(s.uniform1iv(this.addr,c),rn(r,c));for(let d=0;d!==o;++d)n.setTexture2D(e[d]||dx,c[d])}function N1(s,e,n){const r=this.cache,o=e.length,c=sc(n,o);nn(r,c)||(s.uniform1iv(this.addr,c),rn(r,c));for(let d=0;d!==o;++d)n.setTexture3D(e[d]||hx,c[d])}function R1(s,e,n){const r=this.cache,o=e.length,c=sc(n,o);nn(r,c)||(s.uniform1iv(this.addr,c),rn(r,c));for(let d=0;d!==o;++d)n.setTextureCube(e[d]||px,c[d])}function P1(s,e,n){const r=this.cache,o=e.length,c=sc(n,o);nn(r,c)||(s.uniform1iv(this.addr,c),rn(r,c));for(let d=0;d!==o;++d)n.setTexture2DArray(e[d]||fx,c[d])}function L1(s){switch(s){case 5126:return h1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return x1;case 35675:return v1;case 35676:return _1;case 5124:case 35670:return y1;case 35667:case 35671:return S1;case 35668:case 35672:return b1;case 35669:case 35673:return w1;case 5125:return M1;case 36294:return E1;case 36295:return T1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return P1}}class D1{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.setValue=f1(n.type)}}class I1{constructor(e,n,r){this.id=e,this.addr=r,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=L1(n.type)}}class U1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,r){const o=this.seq;for(let c=0,d=o.length;c!==d;++c){const f=o[c];f.setValue(e,n[f.id],r)}}}const wd=/(\w+)(\])?(\[|\.)?/g;function sg(s,e){s.seq.push(e),s.map[e.id]=e}function k1(s,e,n){const r=s.name,o=r.length;for(wd.lastIndex=0;;){const c=wd.exec(r),d=wd.lastIndex;let f=c[1];const p=c[2]==="]",g=c[3];if(p&&(f=f|0),g===void 0||g==="["&&d+2===o){sg(n,g===void 0?new D1(f,s,e):new I1(f,s,e));break}else{let y=n.map[f];y===void 0&&(y=new U1(f),sg(n,y)),n=y}}}class Xl{constructor(e,n){this.seq=[],this.map={};const r=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const c=e.getActiveUniform(n,o),d=e.getUniformLocation(n,c.name);k1(c,d,this)}}setValue(e,n,r,o){const c=this.map[n];c!==void 0&&c.setValue(e,r,o)}setOptional(e,n,r){const o=n[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,n,r,o){for(let c=0,d=n.length;c!==d;++c){const f=n[c],p=r[f.id];p.needsUpdate!==!1&&f.setValue(e,p.value,o)}}static seqWithValue(e,n){const r=[];for(let o=0,c=e.length;o!==c;++o){const d=e[o];d.id in n&&r.push(d)}return r}}function ag(s,e,n){const r=s.createShader(e);return s.shaderSource(r,n),s.compileShader(r),r}const F1=37297;let O1=0;function z1(s,e){const n=s.split(`
`),r=[],o=Math.max(e-6,0),c=Math.min(e+6,n.length);for(let d=o;d<c;d++){const f=d+1;r.push(`${f===e?">":" "} ${f}: ${n[d]}`)}return r.join(`
`)}const og=new mt;function j1(s){Pt._getMatrix(og,Pt.workingColorSpace,s);const e=`mat3( ${og.elements.map(n=>n.toFixed(4))} )`;switch(Pt.getTransfer(s)){case ql:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function lg(s,e,n){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const c=/ERROR: 0:(\d+)/.exec(o);if(c){const d=parseInt(c[1]);return n.toUpperCase()+`

`+o+`

`+z1(s.getShaderSource(e),d)}else return o}function B1(s,e){const n=j1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function V1(s,e){let n;switch(e){case Wv:n="Linear";break;case Xv:n="Reinhard";break;case $v:n="Cineon";break;case qv:n="ACESFilmic";break;case Kv:n="AgX";break;case Zv:n="Neutral";break;case Yv:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+s+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const jl=new ne;function H1(){Pt.getLuminanceCoefficients(jl);const s=jl.x.toFixed(4),e=jl.y.toFixed(4),n=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function W1(s){const e=[];for(const n in s){const r=s[n];r!==!1&&e.push("#define "+n+" "+r)}return e.join(`
`)}function X1(s,e){const n={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const c=s.getActiveAttrib(e,o),d=c.name;let f=1;c.type===s.FLOAT_MAT2&&(f=2),c.type===s.FLOAT_MAT3&&(f=3),c.type===s.FLOAT_MAT4&&(f=4),n[d]={type:c.type,location:s.getAttribLocation(e,d),locationSize:f}}return n}function so(s){return s!==""}function cg(s,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ug(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $1=/^[ \t]*#include +<([\w\d./]+)>/gm;function pf(s){return s.replace($1,Y1)}const q1=new Map;function Y1(s,e){let n=vt[e];if(n===void 0){const r=q1.get(e);if(r!==void 0)n=vt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return pf(n)}const K1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dg(s){return s.replace(K1,Z1)}function Z1(s,e,n,r){let o="";for(let c=parseInt(e);c<parseInt(n);c++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function fg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Q1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Dg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Mv?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Qi&&(e="SHADOWMAP_TYPE_VSM"),e}function J1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case la:case ca:e="ENVMAP_TYPE_CUBE";break;case tc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ew(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ca:e="ENVMAP_MODE_REFRACTION";break}return e}function tw(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ig:e="ENVMAP_BLENDING_MULTIPLY";break;case Hv:e="ENVMAP_BLENDING_MIX";break;case Gv:e="ENVMAP_BLENDING_ADD";break}return e}function nw(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:r,maxMip:n}}function iw(s,e,n,r){const o=s.getContext(),c=n.defines;let d=n.vertexShader,f=n.fragmentShader;const p=Q1(n),g=J1(n),v=ew(n),y=tw(n),S=nw(n),b=G1(n),M=W1(c),w=o.createProgram();let _,x,P=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M].filter(so).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M].filter(so).join(`
`),x.length>0&&(x+=`
`)):(_=[fg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+v:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),x=[fg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,M,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.envMap?"#define "+v:"",n.envMap?"#define "+y:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ur?"#define TONE_MAPPING":"",n.toneMapping!==Ur?vt.tonemapping_pars_fragment:"",n.toneMapping!==Ur?V1("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,B1("linearToOutputTexel",n.outputColorSpace),H1(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(so).join(`
`)),d=pf(d),d=cg(d,n),d=ug(d,n),f=pf(f),f=cg(f,n),f=ug(f,n),d=dg(d),f=dg(f),n.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,_=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",n.glslVersion===bm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===bm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const U=P+_+d,N=P+x+f,V=ag(o,o.VERTEX_SHADER,U),z=ag(o,o.FRAGMENT_SHADER,N);o.attachShader(w,V),o.attachShader(w,z),n.index0AttributeName!==void 0?o.bindAttribLocation(w,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(w,0,"position"),o.linkProgram(w);function I(O){if(s.debug.checkShaderErrors){const Z=o.getProgramInfoLog(w).trim(),Y=o.getShaderInfoLog(V).trim(),ue=o.getShaderInfoLog(z).trim();let me=!0,oe=!0;if(o.getProgramParameter(w,o.LINK_STATUS)===!1)if(me=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,w,V,z);else{const fe=lg(o,V,"vertex"),j=lg(o,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(w,o.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+Z+`
`+fe+`
`+j)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(Y===""||ue==="")&&(oe=!1);oe&&(O.diagnostics={runnable:me,programLog:Z,vertexShader:{log:Y,prefix:_},fragmentShader:{log:ue,prefix:x}})}o.deleteShader(V),o.deleteShader(z),B=new Xl(o,w),R=X1(o,w)}let B;this.getUniforms=function(){return B===void 0&&I(this),B};let R;this.getAttributes=function(){return R===void 0&&I(this),R};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=o.getProgramParameter(w,F1)),C},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(w),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=O1++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=V,this.fragmentShader=z,this}let rw=0;class sw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(n),c=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(o)===!1&&(d.add(o),o.usedTimes++),d.has(c)===!1&&(d.add(c),c.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const r of n)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let r=n.get(e);return r===void 0&&(r=new Set,n.set(e,r)),r}_getShaderStage(e){const n=this.shaderCache;let r=n.get(e);return r===void 0&&(r=new aw(e),n.set(e,r)),r}}class aw{constructor(e){this.id=rw++,this.code=e,this.usedTimes=0}}function ow(s,e,n,r,o,c,d){const f=new Qg,p=new sw,g=new Set,v=[],y=o.logarithmicDepthBuffer,S=o.vertexTextures;let b=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(R){return g.add(R),R===0?"uv":`uv${R}`}function _(R,C,O,Z,Y){const ue=Z.fog,me=Y.geometry,oe=R.isMeshStandardMaterial?Z.environment:null,fe=(R.isMeshStandardMaterial?n:e).get(R.envMap||oe),j=fe&&fe.mapping===tc?fe.image.height:null,pe=M[R.type];R.precision!==null&&(b=o.getMaxPrecision(R.precision),b!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",b,"instead."));const se=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,D=se!==void 0?se.length:0;let H=0;me.morphAttributes.position!==void 0&&(H=1),me.morphAttributes.normal!==void 0&&(H=2),me.morphAttributes.color!==void 0&&(H=3);let q,k,J,ge;if(pe){const xt=Pi[pe];q=xt.vertexShader,k=xt.fragmentShader}else q=R.vertexShader,k=R.fragmentShader,p.update(R),J=p.getVertexShaderID(R),ge=p.getFragmentShaderID(R);const xe=s.getRenderTarget(),Ce=s.state.buffers.depth.getReversed(),je=Y.isInstancedMesh===!0,Ge=Y.isBatchedMesh===!0,ft=!!R.map,Mt=!!R.matcap,ct=!!fe,G=!!R.aoMap,It=!!R.lightMap,ut=!!R.bumpMap,gt=!!R.normalMap,Ye=!!R.displacementMap,Tt=!!R.emissiveMap,We=!!R.metalnessMap,L=!!R.roughnessMap,T=R.anisotropy>0,ie=R.clearcoat>0,ye=R.dispersion>0,Se=R.iridescence>0,ve=R.sheen>0,Xe=R.transmission>0,Re=T&&!!R.anisotropyMap,Ue=ie&&!!R.clearcoatMap,dt=ie&&!!R.clearcoatNormalMap,Ee=ie&&!!R.clearcoatRoughnessMap,ze=Se&&!!R.iridescenceMap,Qe=Se&&!!R.iridescenceThicknessMap,it=ve&&!!R.sheenColorMap,Oe=ve&&!!R.sheenRoughnessMap,pt=!!R.specularMap,rt=!!R.specularColorMap,Ct=!!R.specularIntensityMap,$=Xe&&!!R.transmissionMap,Pe=Xe&&!!R.thicknessMap,he=!!R.gradientMap,_e=!!R.alphaMap,Le=R.alphaTest>0,Ne=!!R.alphaHash,ot=!!R.extensions;let Ut=Ur;R.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(Ut=s.toneMapping);const Kt={shaderID:pe,shaderType:R.type,shaderName:R.name,vertexShader:q,fragmentShader:k,defines:R.defines,customVertexShaderID:J,customFragmentShaderID:ge,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:b,batching:Ge,batchingColor:Ge&&Y._colorsTexture!==null,instancing:je,instancingColor:je&&Y.instanceColor!==null,instancingMorph:je&&Y.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:xe===null?s.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:fa,alphaToCoverage:!!R.alphaToCoverage,map:ft,matcap:Mt,envMap:ct,envMapMode:ct&&fe.mapping,envMapCubeUVHeight:j,aoMap:G,lightMap:It,bumpMap:ut,normalMap:gt,displacementMap:S&&Ye,emissiveMap:Tt,normalMapObjectSpace:gt&&R.normalMapType===t_,normalMapTangentSpace:gt&&R.normalMapType===Xg,metalnessMap:We,roughnessMap:L,anisotropy:T,anisotropyMap:Re,clearcoat:ie,clearcoatMap:Ue,clearcoatNormalMap:dt,clearcoatRoughnessMap:Ee,dispersion:ye,iridescence:Se,iridescenceMap:ze,iridescenceThicknessMap:Qe,sheen:ve,sheenColorMap:it,sheenRoughnessMap:Oe,specularMap:pt,specularColorMap:rt,specularIntensityMap:Ct,transmission:Xe,transmissionMap:$,thicknessMap:Pe,gradientMap:he,opaque:R.transparent===!1&&R.blending===na&&R.alphaToCoverage===!1,alphaMap:_e,alphaTest:Le,alphaHash:Ne,combine:R.combine,mapUv:ft&&w(R.map.channel),aoMapUv:G&&w(R.aoMap.channel),lightMapUv:It&&w(R.lightMap.channel),bumpMapUv:ut&&w(R.bumpMap.channel),normalMapUv:gt&&w(R.normalMap.channel),displacementMapUv:Ye&&w(R.displacementMap.channel),emissiveMapUv:Tt&&w(R.emissiveMap.channel),metalnessMapUv:We&&w(R.metalnessMap.channel),roughnessMapUv:L&&w(R.roughnessMap.channel),anisotropyMapUv:Re&&w(R.anisotropyMap.channel),clearcoatMapUv:Ue&&w(R.clearcoatMap.channel),clearcoatNormalMapUv:dt&&w(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&w(R.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&w(R.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&w(R.iridescenceThicknessMap.channel),sheenColorMapUv:it&&w(R.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&w(R.sheenRoughnessMap.channel),specularMapUv:pt&&w(R.specularMap.channel),specularColorMapUv:rt&&w(R.specularColorMap.channel),specularIntensityMapUv:Ct&&w(R.specularIntensityMap.channel),transmissionMapUv:$&&w(R.transmissionMap.channel),thicknessMapUv:Pe&&w(R.thicknessMap.channel),alphaMapUv:_e&&w(R.alphaMap.channel),vertexTangents:!!me.attributes.tangent&&(gt||T),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!me.attributes.uv&&(ft||_e),fog:!!ue,useFog:R.fog===!0,fogExp2:!!ue&&ue.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:y,reverseDepthBuffer:Ce,skinning:Y.isSkinnedMesh===!0,morphTargets:me.morphAttributes.position!==void 0,morphNormals:me.morphAttributes.normal!==void 0,morphColors:me.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:H,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:R.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ut,decodeVideoTexture:ft&&R.map.isVideoTexture===!0&&Pt.getTransfer(R.map.colorSpace)===kt,decodeVideoTextureEmissive:Tt&&R.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(R.emissiveMap.colorSpace)===kt,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===mi,flipSided:R.side===Fn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:ot&&R.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&R.extensions.multiDraw===!0||Ge)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Kt.vertexUv1s=g.has(1),Kt.vertexUv2s=g.has(2),Kt.vertexUv3s=g.has(3),g.clear(),Kt}function x(R){const C=[];if(R.shaderID?C.push(R.shaderID):(C.push(R.customVertexShaderID),C.push(R.customFragmentShaderID)),R.defines!==void 0)for(const O in R.defines)C.push(O),C.push(R.defines[O]);return R.isRawShaderMaterial===!1&&(P(C,R),U(C,R),C.push(s.outputColorSpace)),C.push(R.customProgramCacheKey),C.join()}function P(R,C){R.push(C.precision),R.push(C.outputColorSpace),R.push(C.envMapMode),R.push(C.envMapCubeUVHeight),R.push(C.mapUv),R.push(C.alphaMapUv),R.push(C.lightMapUv),R.push(C.aoMapUv),R.push(C.bumpMapUv),R.push(C.normalMapUv),R.push(C.displacementMapUv),R.push(C.emissiveMapUv),R.push(C.metalnessMapUv),R.push(C.roughnessMapUv),R.push(C.anisotropyMapUv),R.push(C.clearcoatMapUv),R.push(C.clearcoatNormalMapUv),R.push(C.clearcoatRoughnessMapUv),R.push(C.iridescenceMapUv),R.push(C.iridescenceThicknessMapUv),R.push(C.sheenColorMapUv),R.push(C.sheenRoughnessMapUv),R.push(C.specularMapUv),R.push(C.specularColorMapUv),R.push(C.specularIntensityMapUv),R.push(C.transmissionMapUv),R.push(C.thicknessMapUv),R.push(C.combine),R.push(C.fogExp2),R.push(C.sizeAttenuation),R.push(C.morphTargetsCount),R.push(C.morphAttributeCount),R.push(C.numDirLights),R.push(C.numPointLights),R.push(C.numSpotLights),R.push(C.numSpotLightMaps),R.push(C.numHemiLights),R.push(C.numRectAreaLights),R.push(C.numDirLightShadows),R.push(C.numPointLightShadows),R.push(C.numSpotLightShadows),R.push(C.numSpotLightShadowsWithMaps),R.push(C.numLightProbes),R.push(C.shadowMapType),R.push(C.toneMapping),R.push(C.numClippingPlanes),R.push(C.numClipIntersection),R.push(C.depthPacking)}function U(R,C){f.disableAll(),C.supportsVertexTextures&&f.enable(0),C.instancing&&f.enable(1),C.instancingColor&&f.enable(2),C.instancingMorph&&f.enable(3),C.matcap&&f.enable(4),C.envMap&&f.enable(5),C.normalMapObjectSpace&&f.enable(6),C.normalMapTangentSpace&&f.enable(7),C.clearcoat&&f.enable(8),C.iridescence&&f.enable(9),C.alphaTest&&f.enable(10),C.vertexColors&&f.enable(11),C.vertexAlphas&&f.enable(12),C.vertexUv1s&&f.enable(13),C.vertexUv2s&&f.enable(14),C.vertexUv3s&&f.enable(15),C.vertexTangents&&f.enable(16),C.anisotropy&&f.enable(17),C.alphaHash&&f.enable(18),C.batching&&f.enable(19),C.dispersion&&f.enable(20),C.batchingColor&&f.enable(21),R.push(f.mask),f.disableAll(),C.fog&&f.enable(0),C.useFog&&f.enable(1),C.flatShading&&f.enable(2),C.logarithmicDepthBuffer&&f.enable(3),C.reverseDepthBuffer&&f.enable(4),C.skinning&&f.enable(5),C.morphTargets&&f.enable(6),C.morphNormals&&f.enable(7),C.morphColors&&f.enable(8),C.premultipliedAlpha&&f.enable(9),C.shadowMapEnabled&&f.enable(10),C.doubleSided&&f.enable(11),C.flipSided&&f.enable(12),C.useDepthPacking&&f.enable(13),C.dithering&&f.enable(14),C.transmission&&f.enable(15),C.sheen&&f.enable(16),C.opaque&&f.enable(17),C.pointsUvs&&f.enable(18),C.decodeVideoTexture&&f.enable(19),C.decodeVideoTextureEmissive&&f.enable(20),C.alphaToCoverage&&f.enable(21),R.push(f.mask)}function N(R){const C=M[R.type];let O;if(C){const Z=Pi[C];O=L_.clone(Z.uniforms)}else O=R.uniforms;return O}function V(R,C){let O;for(let Z=0,Y=v.length;Z<Y;Z++){const ue=v[Z];if(ue.cacheKey===C){O=ue,++O.usedTimes;break}}return O===void 0&&(O=new iw(s,C,R,c),v.push(O)),O}function z(R){if(--R.usedTimes===0){const C=v.indexOf(R);v[C]=v[v.length-1],v.pop(),R.destroy()}}function I(R){p.remove(R)}function B(){p.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:N,acquireProgram:V,releaseProgram:z,releaseShaderCache:I,programs:v,dispose:B}}function lw(){let s=new WeakMap;function e(d){return s.has(d)}function n(d){let f=s.get(d);return f===void 0&&(f={},s.set(d,f)),f}function r(d){s.delete(d)}function o(d,f,p){s.get(d)[f]=p}function c(){s=new WeakMap}return{has:e,get:n,remove:r,update:o,dispose:c}}function cw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function hg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function pg(){const s=[];let e=0;const n=[],r=[],o=[];function c(){e=0,n.length=0,r.length=0,o.length=0}function d(y,S,b,M,w,_){let x=s[e];return x===void 0?(x={id:y.id,object:y,geometry:S,material:b,groupOrder:M,renderOrder:y.renderOrder,z:w,group:_},s[e]=x):(x.id=y.id,x.object=y,x.geometry=S,x.material=b,x.groupOrder=M,x.renderOrder=y.renderOrder,x.z=w,x.group=_),e++,x}function f(y,S,b,M,w,_){const x=d(y,S,b,M,w,_);b.transmission>0?r.push(x):b.transparent===!0?o.push(x):n.push(x)}function p(y,S,b,M,w,_){const x=d(y,S,b,M,w,_);b.transmission>0?r.unshift(x):b.transparent===!0?o.unshift(x):n.unshift(x)}function g(y,S){n.length>1&&n.sort(y||cw),r.length>1&&r.sort(S||hg),o.length>1&&o.sort(S||hg)}function v(){for(let y=e,S=s.length;y<S;y++){const b=s[y];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:n,transmissive:r,transparent:o,init:c,push:f,unshift:p,finish:v,sort:g}}function uw(){let s=new WeakMap;function e(r,o){const c=s.get(r);let d;return c===void 0?(d=new pg,s.set(r,[d])):o>=c.length?(d=new pg,c.push(d)):d=c[o],d}function n(){s=new WeakMap}return{get:e,dispose:n}}function dw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new ne,color:new yt};break;case"SpotLight":n={position:new ne,direction:new ne,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new ne,color:new yt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new ne,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":n={color:new yt,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return s[e.id]=n,n}}}function fw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=n,n}}}let hw=0;function pw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function mw(s){const e=new dw,n=fw(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new ne);const o=new ne,c=new Gt,d=new Gt;function f(g){let v=0,y=0,S=0;for(let R=0;R<9;R++)r.probe[R].set(0,0,0);let b=0,M=0,w=0,_=0,x=0,P=0,U=0,N=0,V=0,z=0,I=0;g.sort(pw);for(let R=0,C=g.length;R<C;R++){const O=g[R],Z=O.color,Y=O.intensity,ue=O.distance,me=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)v+=Z.r*Y,y+=Z.g*Y,S+=Z.b*Y;else if(O.isLightProbe){for(let oe=0;oe<9;oe++)r.probe[oe].addScaledVector(O.sh.coefficients[oe],Y);I++}else if(O.isDirectionalLight){const oe=e.get(O);if(oe.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const fe=O.shadow,j=n.get(O);j.shadowIntensity=fe.intensity,j.shadowBias=fe.bias,j.shadowNormalBias=fe.normalBias,j.shadowRadius=fe.radius,j.shadowMapSize=fe.mapSize,r.directionalShadow[b]=j,r.directionalShadowMap[b]=me,r.directionalShadowMatrix[b]=O.shadow.matrix,P++}r.directional[b]=oe,b++}else if(O.isSpotLight){const oe=e.get(O);oe.position.setFromMatrixPosition(O.matrixWorld),oe.color.copy(Z).multiplyScalar(Y),oe.distance=ue,oe.coneCos=Math.cos(O.angle),oe.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),oe.decay=O.decay,r.spot[w]=oe;const fe=O.shadow;if(O.map&&(r.spotLightMap[V]=O.map,V++,fe.updateMatrices(O),O.castShadow&&z++),r.spotLightMatrix[w]=fe.matrix,O.castShadow){const j=n.get(O);j.shadowIntensity=fe.intensity,j.shadowBias=fe.bias,j.shadowNormalBias=fe.normalBias,j.shadowRadius=fe.radius,j.shadowMapSize=fe.mapSize,r.spotShadow[w]=j,r.spotShadowMap[w]=me,N++}w++}else if(O.isRectAreaLight){const oe=e.get(O);oe.color.copy(Z).multiplyScalar(Y),oe.halfWidth.set(O.width*.5,0,0),oe.halfHeight.set(0,O.height*.5,0),r.rectArea[_]=oe,_++}else if(O.isPointLight){const oe=e.get(O);if(oe.color.copy(O.color).multiplyScalar(O.intensity),oe.distance=O.distance,oe.decay=O.decay,O.castShadow){const fe=O.shadow,j=n.get(O);j.shadowIntensity=fe.intensity,j.shadowBias=fe.bias,j.shadowNormalBias=fe.normalBias,j.shadowRadius=fe.radius,j.shadowMapSize=fe.mapSize,j.shadowCameraNear=fe.camera.near,j.shadowCameraFar=fe.camera.far,r.pointShadow[M]=j,r.pointShadowMap[M]=me,r.pointShadowMatrix[M]=O.shadow.matrix,U++}r.point[M]=oe,M++}else if(O.isHemisphereLight){const oe=e.get(O);oe.skyColor.copy(O.color).multiplyScalar(Y),oe.groundColor.copy(O.groundColor).multiplyScalar(Y),r.hemi[x]=oe,x++}}_>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ie.LTC_FLOAT_1,r.rectAreaLTC2=Ie.LTC_FLOAT_2):(r.rectAreaLTC1=Ie.LTC_HALF_1,r.rectAreaLTC2=Ie.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=y,r.ambient[2]=S;const B=r.hash;(B.directionalLength!==b||B.pointLength!==M||B.spotLength!==w||B.rectAreaLength!==_||B.hemiLength!==x||B.numDirectionalShadows!==P||B.numPointShadows!==U||B.numSpotShadows!==N||B.numSpotMaps!==V||B.numLightProbes!==I)&&(r.directional.length=b,r.spot.length=w,r.rectArea.length=_,r.point.length=M,r.hemi.length=x,r.directionalShadow.length=P,r.directionalShadowMap.length=P,r.pointShadow.length=U,r.pointShadowMap.length=U,r.spotShadow.length=N,r.spotShadowMap.length=N,r.directionalShadowMatrix.length=P,r.pointShadowMatrix.length=U,r.spotLightMatrix.length=N+V-z,r.spotLightMap.length=V,r.numSpotLightShadowsWithMaps=z,r.numLightProbes=I,B.directionalLength=b,B.pointLength=M,B.spotLength=w,B.rectAreaLength=_,B.hemiLength=x,B.numDirectionalShadows=P,B.numPointShadows=U,B.numSpotShadows=N,B.numSpotMaps=V,B.numLightProbes=I,r.version=hw++)}function p(g,v){let y=0,S=0,b=0,M=0,w=0;const _=v.matrixWorldInverse;for(let x=0,P=g.length;x<P;x++){const U=g[x];if(U.isDirectionalLight){const N=r.directional[y];N.direction.setFromMatrixPosition(U.matrixWorld),o.setFromMatrixPosition(U.target.matrixWorld),N.direction.sub(o),N.direction.transformDirection(_),y++}else if(U.isSpotLight){const N=r.spot[b];N.position.setFromMatrixPosition(U.matrixWorld),N.position.applyMatrix4(_),N.direction.setFromMatrixPosition(U.matrixWorld),o.setFromMatrixPosition(U.target.matrixWorld),N.direction.sub(o),N.direction.transformDirection(_),b++}else if(U.isRectAreaLight){const N=r.rectArea[M];N.position.setFromMatrixPosition(U.matrixWorld),N.position.applyMatrix4(_),d.identity(),c.copy(U.matrixWorld),c.premultiply(_),d.extractRotation(c),N.halfWidth.set(U.width*.5,0,0),N.halfHeight.set(0,U.height*.5,0),N.halfWidth.applyMatrix4(d),N.halfHeight.applyMatrix4(d),M++}else if(U.isPointLight){const N=r.point[S];N.position.setFromMatrixPosition(U.matrixWorld),N.position.applyMatrix4(_),S++}else if(U.isHemisphereLight){const N=r.hemi[w];N.direction.setFromMatrixPosition(U.matrixWorld),N.direction.transformDirection(_),w++}}}return{setup:f,setupView:p,state:r}}function mg(s){const e=new mw(s),n=[],r=[];function o(v){g.camera=v,n.length=0,r.length=0}function c(v){n.push(v)}function d(v){r.push(v)}function f(){e.setup(n)}function p(v){e.setupView(n,v)}const g={lightsArray:n,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:g,setupLights:f,setupLightsView:p,pushLight:c,pushShadow:d}}function gw(s){let e=new WeakMap;function n(o,c=0){const d=e.get(o);let f;return d===void 0?(f=new mg(s),e.set(o,[f])):c>=d.length?(f=new mg(s),d.push(f)):f=d[c],f}function r(){e=new WeakMap}return{get:n,dispose:r}}const xw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function _w(s,e,n){let r=new Nf;const o=new Lt,c=new Lt,d=new Ft,f=new V_({depthPacking:e_}),p=new H_,g={},v=n.maxTextureSize,y={[kr]:Fn,[Fn]:kr,[mi]:mi},S=new Fr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:xw,fragmentShader:vw}),b=S.clone();b.defines.HORIZONTAL_PASS=1;const M=new Si;M.setAttribute("position",new _i(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Xn(M,S),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dg;let x=this.type;this.render=function(z,I,B){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||z.length===0)return;const R=s.getRenderTarget(),C=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),Z=s.state;Z.setBlending(Ir),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const Y=x!==Qi&&this.type===Qi,ue=x===Qi&&this.type!==Qi;for(let me=0,oe=z.length;me<oe;me++){const fe=z[me],j=fe.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",fe,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;o.copy(j.mapSize);const pe=j.getFrameExtents();if(o.multiply(pe),c.copy(j.mapSize),(o.x>v||o.y>v)&&(o.x>v&&(c.x=Math.floor(v/pe.x),o.x=c.x*pe.x,j.mapSize.x=c.x),o.y>v&&(c.y=Math.floor(v/pe.y),o.y=c.y*pe.y,j.mapSize.y=c.y)),j.map===null||Y===!0||ue===!0){const D=this.type!==Qi?{minFilter:vi,magFilter:vi}:{};j.map!==null&&j.map.dispose(),j.map=new fs(o.x,o.y,D),j.map.texture.name=fe.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();const se=j.getViewportCount();for(let D=0;D<se;D++){const H=j.getViewport(D);d.set(c.x*H.x,c.y*H.y,c.x*H.z,c.y*H.w),Z.viewport(d),j.updateMatrices(fe,D),r=j.getFrustum(),N(I,B,j.camera,fe,this.type)}j.isPointLightShadow!==!0&&this.type===Qi&&P(j,B),j.needsUpdate=!1}x=this.type,_.needsUpdate=!1,s.setRenderTarget(R,C,O)};function P(z,I){const B=e.update(w);S.defines.VSM_SAMPLES!==z.blurSamples&&(S.defines.VSM_SAMPLES=z.blurSamples,b.defines.VSM_SAMPLES=z.blurSamples,S.needsUpdate=!0,b.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new fs(o.x,o.y)),S.uniforms.shadow_pass.value=z.map.texture,S.uniforms.resolution.value=z.mapSize,S.uniforms.radius.value=z.radius,s.setRenderTarget(z.mapPass),s.clear(),s.renderBufferDirect(I,null,B,S,w,null),b.uniforms.shadow_pass.value=z.mapPass.texture,b.uniforms.resolution.value=z.mapSize,b.uniforms.radius.value=z.radius,s.setRenderTarget(z.map),s.clear(),s.renderBufferDirect(I,null,B,b,w,null)}function U(z,I,B,R){let C=null;const O=B.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(O!==void 0)C=O;else if(C=B.isPointLight===!0?p:f,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const Z=C.uuid,Y=I.uuid;let ue=g[Z];ue===void 0&&(ue={},g[Z]=ue);let me=ue[Y];me===void 0&&(me=C.clone(),ue[Y]=me,I.addEventListener("dispose",V)),C=me}if(C.visible=I.visible,C.wireframe=I.wireframe,R===Qi?C.side=I.shadowSide!==null?I.shadowSide:I.side:C.side=I.shadowSide!==null?I.shadowSide:y[I.side],C.alphaMap=I.alphaMap,C.alphaTest=I.alphaTest,C.map=I.map,C.clipShadows=I.clipShadows,C.clippingPlanes=I.clippingPlanes,C.clipIntersection=I.clipIntersection,C.displacementMap=I.displacementMap,C.displacementScale=I.displacementScale,C.displacementBias=I.displacementBias,C.wireframeLinewidth=I.wireframeLinewidth,C.linewidth=I.linewidth,B.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const Z=s.properties.get(C);Z.light=B}return C}function N(z,I,B,R,C){if(z.visible===!1)return;if(z.layers.test(I.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&C===Qi)&&(!z.frustumCulled||r.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,z.matrixWorld);const Y=e.update(z),ue=z.material;if(Array.isArray(ue)){const me=Y.groups;for(let oe=0,fe=me.length;oe<fe;oe++){const j=me[oe],pe=ue[j.materialIndex];if(pe&&pe.visible){const se=U(z,pe,R,C);z.onBeforeShadow(s,z,I,B,Y,se,j),s.renderBufferDirect(B,null,Y,se,z,j),z.onAfterShadow(s,z,I,B,Y,se,j)}}}else if(ue.visible){const me=U(z,ue,R,C);z.onBeforeShadow(s,z,I,B,Y,me,null),s.renderBufferDirect(B,null,Y,me,z,null),z.onAfterShadow(s,z,I,B,Y,me,null)}}const Z=z.children;for(let Y=0,ue=Z.length;Y<ue;Y++)N(Z[Y],I,B,R,C)}function V(z){z.target.removeEventListener("dispose",V);for(const B in g){const R=g[B],C=z.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}const yw={[Ad]:Nd,[Rd]:Dd,[Pd]:Id,[oa]:Ld,[Nd]:Ad,[Dd]:Rd,[Id]:Pd,[Ld]:oa};function Sw(s,e){function n(){let $=!1;const Pe=new Ft;let he=null;const _e=new Ft(0,0,0,0);return{setMask:function(Le){he!==Le&&!$&&(s.colorMask(Le,Le,Le,Le),he=Le)},setLocked:function(Le){$=Le},setClear:function(Le,Ne,ot,Ut,Kt){Kt===!0&&(Le*=Ut,Ne*=Ut,ot*=Ut),Pe.set(Le,Ne,ot,Ut),_e.equals(Pe)===!1&&(s.clearColor(Le,Ne,ot,Ut),_e.copy(Pe))},reset:function(){$=!1,he=null,_e.set(-1,0,0,0)}}}function r(){let $=!1,Pe=!1,he=null,_e=null,Le=null;return{setReversed:function(Ne){if(Pe!==Ne){const ot=e.get("EXT_clip_control");Pe?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT);const Ut=Le;Le=null,this.setClear(Ut)}Pe=Ne},getReversed:function(){return Pe},setTest:function(Ne){Ne?xe(s.DEPTH_TEST):Ce(s.DEPTH_TEST)},setMask:function(Ne){he!==Ne&&!$&&(s.depthMask(Ne),he=Ne)},setFunc:function(Ne){if(Pe&&(Ne=yw[Ne]),_e!==Ne){switch(Ne){case Ad:s.depthFunc(s.NEVER);break;case Nd:s.depthFunc(s.ALWAYS);break;case Rd:s.depthFunc(s.LESS);break;case oa:s.depthFunc(s.LEQUAL);break;case Pd:s.depthFunc(s.EQUAL);break;case Ld:s.depthFunc(s.GEQUAL);break;case Dd:s.depthFunc(s.GREATER);break;case Id:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_e=Ne}},setLocked:function(Ne){$=Ne},setClear:function(Ne){Le!==Ne&&(Pe&&(Ne=1-Ne),s.clearDepth(Ne),Le=Ne)},reset:function(){$=!1,he=null,_e=null,Le=null,Pe=!1}}}function o(){let $=!1,Pe=null,he=null,_e=null,Le=null,Ne=null,ot=null,Ut=null,Kt=null;return{setTest:function(xt){$||(xt?xe(s.STENCIL_TEST):Ce(s.STENCIL_TEST))},setMask:function(xt){Pe!==xt&&!$&&(s.stencilMask(xt),Pe=xt)},setFunc:function(xt,sn,fn){(he!==xt||_e!==sn||Le!==fn)&&(s.stencilFunc(xt,sn,fn),he=xt,_e=sn,Le=fn)},setOp:function(xt,sn,fn){(Ne!==xt||ot!==sn||Ut!==fn)&&(s.stencilOp(xt,sn,fn),Ne=xt,ot=sn,Ut=fn)},setLocked:function(xt){$=xt},setClear:function(xt){Kt!==xt&&(s.clearStencil(xt),Kt=xt)},reset:function(){$=!1,Pe=null,he=null,_e=null,Le=null,Ne=null,ot=null,Ut=null,Kt=null}}}const c=new n,d=new r,f=new o,p=new WeakMap,g=new WeakMap;let v={},y={},S=new WeakMap,b=[],M=null,w=!1,_=null,x=null,P=null,U=null,N=null,V=null,z=null,I=new yt(0,0,0),B=0,R=!1,C=null,O=null,Z=null,Y=null,ue=null;const me=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let oe=!1,fe=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(j)[1]),oe=fe>=1):j.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),oe=fe>=2);let pe=null,se={};const D=s.getParameter(s.SCISSOR_BOX),H=s.getParameter(s.VIEWPORT),q=new Ft().fromArray(D),k=new Ft().fromArray(H);function J($,Pe,he,_e){const Le=new Uint8Array(4),Ne=s.createTexture();s.bindTexture($,Ne),s.texParameteri($,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri($,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ot=0;ot<he;ot++)$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?s.texImage3D(Pe,0,s.RGBA,1,1,_e,0,s.RGBA,s.UNSIGNED_BYTE,Le):s.texImage2D(Pe+ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Le);return Ne}const ge={};ge[s.TEXTURE_2D]=J(s.TEXTURE_2D,s.TEXTURE_2D,1),ge[s.TEXTURE_CUBE_MAP]=J(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[s.TEXTURE_2D_ARRAY]=J(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ge[s.TEXTURE_3D]=J(s.TEXTURE_3D,s.TEXTURE_3D,1,1),c.setClear(0,0,0,1),d.setClear(1),f.setClear(0),xe(s.DEPTH_TEST),d.setFunc(oa),ut(!1),gt(gm),xe(s.CULL_FACE),G(Ir);function xe($){v[$]!==!0&&(s.enable($),v[$]=!0)}function Ce($){v[$]!==!1&&(s.disable($),v[$]=!1)}function je($,Pe){return y[$]!==Pe?(s.bindFramebuffer($,Pe),y[$]=Pe,$===s.DRAW_FRAMEBUFFER&&(y[s.FRAMEBUFFER]=Pe),$===s.FRAMEBUFFER&&(y[s.DRAW_FRAMEBUFFER]=Pe),!0):!1}function Ge($,Pe){let he=b,_e=!1;if($){he=S.get(Pe),he===void 0&&(he=[],S.set(Pe,he));const Le=$.textures;if(he.length!==Le.length||he[0]!==s.COLOR_ATTACHMENT0){for(let Ne=0,ot=Le.length;Ne<ot;Ne++)he[Ne]=s.COLOR_ATTACHMENT0+Ne;he.length=Le.length,_e=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,_e=!0);_e&&s.drawBuffers(he)}function ft($){return M!==$?(s.useProgram($),M=$,!0):!1}const Mt={[as]:s.FUNC_ADD,[Tv]:s.FUNC_SUBTRACT,[Cv]:s.FUNC_REVERSE_SUBTRACT};Mt[Av]=s.MIN,Mt[Nv]=s.MAX;const ct={[Rv]:s.ZERO,[Pv]:s.ONE,[Lv]:s.SRC_COLOR,[Td]:s.SRC_ALPHA,[Ov]:s.SRC_ALPHA_SATURATE,[kv]:s.DST_COLOR,[Iv]:s.DST_ALPHA,[Dv]:s.ONE_MINUS_SRC_COLOR,[Cd]:s.ONE_MINUS_SRC_ALPHA,[Fv]:s.ONE_MINUS_DST_COLOR,[Uv]:s.ONE_MINUS_DST_ALPHA,[zv]:s.CONSTANT_COLOR,[jv]:s.ONE_MINUS_CONSTANT_COLOR,[Bv]:s.CONSTANT_ALPHA,[Vv]:s.ONE_MINUS_CONSTANT_ALPHA};function G($,Pe,he,_e,Le,Ne,ot,Ut,Kt,xt){if($===Ir){w===!0&&(Ce(s.BLEND),w=!1);return}if(w===!1&&(xe(s.BLEND),w=!0),$!==Ev){if($!==_||xt!==R){if((x!==as||N!==as)&&(s.blendEquation(s.FUNC_ADD),x=as,N=as),xt)switch($){case na:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xm:s.blendFunc(s.ONE,s.ONE);break;case vm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _m:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case na:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xm:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case vm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _m:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}P=null,U=null,V=null,z=null,I.set(0,0,0),B=0,_=$,R=xt}return}Le=Le||Pe,Ne=Ne||he,ot=ot||_e,(Pe!==x||Le!==N)&&(s.blendEquationSeparate(Mt[Pe],Mt[Le]),x=Pe,N=Le),(he!==P||_e!==U||Ne!==V||ot!==z)&&(s.blendFuncSeparate(ct[he],ct[_e],ct[Ne],ct[ot]),P=he,U=_e,V=Ne,z=ot),(Ut.equals(I)===!1||Kt!==B)&&(s.blendColor(Ut.r,Ut.g,Ut.b,Kt),I.copy(Ut),B=Kt),_=$,R=!1}function It($,Pe){$.side===mi?Ce(s.CULL_FACE):xe(s.CULL_FACE);let he=$.side===Fn;Pe&&(he=!he),ut(he),$.blending===na&&$.transparent===!1?G(Ir):G($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),d.setFunc($.depthFunc),d.setTest($.depthTest),d.setMask($.depthWrite),c.setMask($.colorWrite);const _e=$.stencilWrite;f.setTest(_e),_e&&(f.setMask($.stencilWriteMask),f.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),f.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Tt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?xe(s.SAMPLE_ALPHA_TO_COVERAGE):Ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function ut($){C!==$&&($?s.frontFace(s.CW):s.frontFace(s.CCW),C=$)}function gt($){$!==bv?(xe(s.CULL_FACE),$!==O&&($===gm?s.cullFace(s.BACK):$===wv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ce(s.CULL_FACE),O=$}function Ye($){$!==Z&&(oe&&s.lineWidth($),Z=$)}function Tt($,Pe,he){$?(xe(s.POLYGON_OFFSET_FILL),(Y!==Pe||ue!==he)&&(s.polygonOffset(Pe,he),Y=Pe,ue=he)):Ce(s.POLYGON_OFFSET_FILL)}function We($){$?xe(s.SCISSOR_TEST):Ce(s.SCISSOR_TEST)}function L($){$===void 0&&($=s.TEXTURE0+me-1),pe!==$&&(s.activeTexture($),pe=$)}function T($,Pe,he){he===void 0&&(pe===null?he=s.TEXTURE0+me-1:he=pe);let _e=se[he];_e===void 0&&(_e={type:void 0,texture:void 0},se[he]=_e),(_e.type!==$||_e.texture!==Pe)&&(pe!==he&&(s.activeTexture(he),pe=he),s.bindTexture($,Pe||ge[$]),_e.type=$,_e.texture=Pe)}function ie(){const $=se[pe];$!==void 0&&$.type!==void 0&&(s.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ye(){try{s.compressedTexImage2D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Se(){try{s.compressedTexImage3D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ve(){try{s.texSubImage2D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Xe(){try{s.texSubImage3D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Re(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ue(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function dt(){try{s.texStorage2D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ee(){try{s.texStorage3D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ze(){try{s.texImage2D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Qe(){try{s.texImage3D.apply(s,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function it($){q.equals($)===!1&&(s.scissor($.x,$.y,$.z,$.w),q.copy($))}function Oe($){k.equals($)===!1&&(s.viewport($.x,$.y,$.z,$.w),k.copy($))}function pt($,Pe){let he=g.get(Pe);he===void 0&&(he=new WeakMap,g.set(Pe,he));let _e=he.get($);_e===void 0&&(_e=s.getUniformBlockIndex(Pe,$.name),he.set($,_e))}function rt($,Pe){const _e=g.get(Pe).get($);p.get(Pe)!==_e&&(s.uniformBlockBinding(Pe,_e,$.__bindingPointIndex),p.set(Pe,_e))}function Ct(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),d.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),v={},pe=null,se={},y={},S=new WeakMap,b=[],M=null,w=!1,_=null,x=null,P=null,U=null,N=null,V=null,z=null,I=new yt(0,0,0),B=0,R=!1,C=null,O=null,Z=null,Y=null,ue=null,q.set(0,0,s.canvas.width,s.canvas.height),k.set(0,0,s.canvas.width,s.canvas.height),c.reset(),d.reset(),f.reset()}return{buffers:{color:c,depth:d,stencil:f},enable:xe,disable:Ce,bindFramebuffer:je,drawBuffers:Ge,useProgram:ft,setBlending:G,setMaterial:It,setFlipSided:ut,setCullFace:gt,setLineWidth:Ye,setPolygonOffset:Tt,setScissorTest:We,activeTexture:L,bindTexture:T,unbindTexture:ie,compressedTexImage2D:ye,compressedTexImage3D:Se,texImage2D:ze,texImage3D:Qe,updateUBOMapping:pt,uniformBlockBinding:rt,texStorage2D:dt,texStorage3D:Ee,texSubImage2D:ve,texSubImage3D:Xe,compressedTexSubImage2D:Re,compressedTexSubImage3D:Ue,scissor:it,viewport:Oe,reset:Ct}}function bw(s,e,n,r,o,c,d){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Lt,v=new WeakMap;let y;const S=new WeakMap;let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(L,T){return b?new OffscreenCanvas(L,T):Kl("canvas")}function w(L,T,ie){let ye=1;const Se=We(L);if((Se.width>ie||Se.height>ie)&&(ye=ie/Math.max(Se.width,Se.height)),ye<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ve=Math.floor(ye*Se.width),Xe=Math.floor(ye*Se.height);y===void 0&&(y=M(ve,Xe));const Re=T?M(ve,Xe):y;return Re.width=ve,Re.height=Xe,Re.getContext("2d").drawImage(L,0,0,ve,Xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+ve+"x"+Xe+")."),Re}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),L;return L}function _(L){return L.generateMipmaps}function x(L){s.generateMipmap(L)}function P(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function U(L,T,ie,ye,Se=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ve=T;if(T===s.RED&&(ie===s.FLOAT&&(ve=s.R32F),ie===s.HALF_FLOAT&&(ve=s.R16F),ie===s.UNSIGNED_BYTE&&(ve=s.R8)),T===s.RED_INTEGER&&(ie===s.UNSIGNED_BYTE&&(ve=s.R8UI),ie===s.UNSIGNED_SHORT&&(ve=s.R16UI),ie===s.UNSIGNED_INT&&(ve=s.R32UI),ie===s.BYTE&&(ve=s.R8I),ie===s.SHORT&&(ve=s.R16I),ie===s.INT&&(ve=s.R32I)),T===s.RG&&(ie===s.FLOAT&&(ve=s.RG32F),ie===s.HALF_FLOAT&&(ve=s.RG16F),ie===s.UNSIGNED_BYTE&&(ve=s.RG8)),T===s.RG_INTEGER&&(ie===s.UNSIGNED_BYTE&&(ve=s.RG8UI),ie===s.UNSIGNED_SHORT&&(ve=s.RG16UI),ie===s.UNSIGNED_INT&&(ve=s.RG32UI),ie===s.BYTE&&(ve=s.RG8I),ie===s.SHORT&&(ve=s.RG16I),ie===s.INT&&(ve=s.RG32I)),T===s.RGB_INTEGER&&(ie===s.UNSIGNED_BYTE&&(ve=s.RGB8UI),ie===s.UNSIGNED_SHORT&&(ve=s.RGB16UI),ie===s.UNSIGNED_INT&&(ve=s.RGB32UI),ie===s.BYTE&&(ve=s.RGB8I),ie===s.SHORT&&(ve=s.RGB16I),ie===s.INT&&(ve=s.RGB32I)),T===s.RGBA_INTEGER&&(ie===s.UNSIGNED_BYTE&&(ve=s.RGBA8UI),ie===s.UNSIGNED_SHORT&&(ve=s.RGBA16UI),ie===s.UNSIGNED_INT&&(ve=s.RGBA32UI),ie===s.BYTE&&(ve=s.RGBA8I),ie===s.SHORT&&(ve=s.RGBA16I),ie===s.INT&&(ve=s.RGBA32I)),T===s.RGB&&ie===s.UNSIGNED_INT_5_9_9_9_REV&&(ve=s.RGB9_E5),T===s.RGBA){const Xe=Se?ql:Pt.getTransfer(ye);ie===s.FLOAT&&(ve=s.RGBA32F),ie===s.HALF_FLOAT&&(ve=s.RGBA16F),ie===s.UNSIGNED_BYTE&&(ve=Xe===kt?s.SRGB8_ALPHA8:s.RGBA8),ie===s.UNSIGNED_SHORT_4_4_4_4&&(ve=s.RGBA4),ie===s.UNSIGNED_SHORT_5_5_5_1&&(ve=s.RGB5_A1)}return(ve===s.R16F||ve===s.R32F||ve===s.RG16F||ve===s.RG32F||ve===s.RGBA16F||ve===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function N(L,T){let ie;return L?T===null||T===ds||T===ua?ie=s.DEPTH24_STENCIL8:T===Ji?ie=s.DEPTH32F_STENCIL8:T===ao&&(ie=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ds||T===ua?ie=s.DEPTH_COMPONENT24:T===Ji?ie=s.DEPTH_COMPONENT32F:T===ao&&(ie=s.DEPTH_COMPONENT16),ie}function V(L,T){return _(L)===!0||L.isFramebufferTexture&&L.minFilter!==vi&&L.minFilter!==Di?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function z(L){const T=L.target;T.removeEventListener("dispose",z),B(T),T.isVideoTexture&&v.delete(T)}function I(L){const T=L.target;T.removeEventListener("dispose",I),C(T)}function B(L){const T=r.get(L);if(T.__webglInit===void 0)return;const ie=L.source,ye=S.get(ie);if(ye){const Se=ye[T.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&R(L),Object.keys(ye).length===0&&S.delete(ie)}r.remove(L)}function R(L){const T=r.get(L);s.deleteTexture(T.__webglTexture);const ie=L.source,ye=S.get(ie);delete ye[T.__cacheKey],d.memory.textures--}function C(L){const T=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(T.__webglFramebuffer[ye]))for(let Se=0;Se<T.__webglFramebuffer[ye].length;Se++)s.deleteFramebuffer(T.__webglFramebuffer[ye][Se]);else s.deleteFramebuffer(T.__webglFramebuffer[ye]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ye])}else{if(Array.isArray(T.__webglFramebuffer))for(let ye=0;ye<T.__webglFramebuffer.length;ye++)s.deleteFramebuffer(T.__webglFramebuffer[ye]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ye=0;ye<T.__webglColorRenderbuffer.length;ye++)T.__webglColorRenderbuffer[ye]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ye]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ie=L.textures;for(let ye=0,Se=ie.length;ye<Se;ye++){const ve=r.get(ie[ye]);ve.__webglTexture&&(s.deleteTexture(ve.__webglTexture),d.memory.textures--),r.remove(ie[ye])}r.remove(L)}let O=0;function Z(){O=0}function Y(){const L=O;return L>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+o.maxTextures),O+=1,L}function ue(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function me(L,T){const ie=r.get(L);if(L.isVideoTexture&&Ye(L),L.isRenderTargetTexture===!1&&L.version>0&&ie.__version!==L.version){const ye=L.image;if(ye===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(ie,L,T);return}}n.bindTexture(s.TEXTURE_2D,ie.__webglTexture,s.TEXTURE0+T)}function oe(L,T){const ie=r.get(L);if(L.version>0&&ie.__version!==L.version){k(ie,L,T);return}n.bindTexture(s.TEXTURE_2D_ARRAY,ie.__webglTexture,s.TEXTURE0+T)}function fe(L,T){const ie=r.get(L);if(L.version>0&&ie.__version!==L.version){k(ie,L,T);return}n.bindTexture(s.TEXTURE_3D,ie.__webglTexture,s.TEXTURE0+T)}function j(L,T){const ie=r.get(L);if(L.version>0&&ie.__version!==L.version){J(ie,L,T);return}n.bindTexture(s.TEXTURE_CUBE_MAP,ie.__webglTexture,s.TEXTURE0+T)}const pe={[Fd]:s.REPEAT,[ls]:s.CLAMP_TO_EDGE,[Od]:s.MIRRORED_REPEAT},se={[vi]:s.NEAREST,[Qv]:s.NEAREST_MIPMAP_NEAREST,[xl]:s.NEAREST_MIPMAP_LINEAR,[Di]:s.LINEAR,[Xu]:s.LINEAR_MIPMAP_NEAREST,[cs]:s.LINEAR_MIPMAP_LINEAR},D={[n_]:s.NEVER,[l_]:s.ALWAYS,[i_]:s.LESS,[$g]:s.LEQUAL,[r_]:s.EQUAL,[o_]:s.GEQUAL,[s_]:s.GREATER,[a_]:s.NOTEQUAL};function H(L,T){if(T.type===Ji&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Di||T.magFilter===Xu||T.magFilter===xl||T.magFilter===cs||T.minFilter===Di||T.minFilter===Xu||T.minFilter===xl||T.minFilter===cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,pe[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,pe[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,pe[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,se[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,se[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,D[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vi||T.minFilter!==xl&&T.minFilter!==cs||T.type===Ji&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function q(L,T){let ie=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",z));const ye=T.source;let Se=S.get(ye);Se===void 0&&(Se={},S.set(ye,Se));const ve=ue(T);if(ve!==L.__cacheKey){Se[ve]===void 0&&(Se[ve]={texture:s.createTexture(),usedTimes:0},d.memory.textures++,ie=!0),Se[ve].usedTimes++;const Xe=Se[L.__cacheKey];Xe!==void 0&&(Se[L.__cacheKey].usedTimes--,Xe.usedTimes===0&&R(T)),L.__cacheKey=ve,L.__webglTexture=Se[ve].texture}return ie}function k(L,T,ie){let ye=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ye=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ye=s.TEXTURE_3D);const Se=q(L,T),ve=T.source;n.bindTexture(ye,L.__webglTexture,s.TEXTURE0+ie);const Xe=r.get(ve);if(ve.version!==Xe.__version||Se===!0){n.activeTexture(s.TEXTURE0+ie);const Re=Pt.getPrimaries(Pt.workingColorSpace),Ue=T.colorSpace===Lr?null:Pt.getPrimaries(T.colorSpace),dt=T.colorSpace===Lr||Re===Ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Ee=w(T.image,!1,o.maxTextureSize);Ee=Tt(T,Ee);const ze=c.convert(T.format,T.colorSpace),Qe=c.convert(T.type);let it=U(T.internalFormat,ze,Qe,T.colorSpace,T.isVideoTexture);H(ye,T);let Oe;const pt=T.mipmaps,rt=T.isVideoTexture!==!0,Ct=Xe.__version===void 0||Se===!0,$=ve.dataReady,Pe=V(T,Ee);if(T.isDepthTexture)it=N(T.format===da,T.type),Ct&&(rt?n.texStorage2D(s.TEXTURE_2D,1,it,Ee.width,Ee.height):n.texImage2D(s.TEXTURE_2D,0,it,Ee.width,Ee.height,0,ze,Qe,null));else if(T.isDataTexture)if(pt.length>0){rt&&Ct&&n.texStorage2D(s.TEXTURE_2D,Pe,it,pt[0].width,pt[0].height);for(let he=0,_e=pt.length;he<_e;he++)Oe=pt[he],rt?$&&n.texSubImage2D(s.TEXTURE_2D,he,0,0,Oe.width,Oe.height,ze,Qe,Oe.data):n.texImage2D(s.TEXTURE_2D,he,it,Oe.width,Oe.height,0,ze,Qe,Oe.data);T.generateMipmaps=!1}else rt?(Ct&&n.texStorage2D(s.TEXTURE_2D,Pe,it,Ee.width,Ee.height),$&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,Ee.width,Ee.height,ze,Qe,Ee.data)):n.texImage2D(s.TEXTURE_2D,0,it,Ee.width,Ee.height,0,ze,Qe,Ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){rt&&Ct&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,it,pt[0].width,pt[0].height,Ee.depth);for(let he=0,_e=pt.length;he<_e;he++)if(Oe=pt[he],T.format!==xi)if(ze!==null)if(rt){if($)if(T.layerUpdates.size>0){const Le=Wm(Oe.width,Oe.height,T.format,T.type);for(const Ne of T.layerUpdates){const ot=Oe.data.subarray(Ne*Le/Oe.data.BYTES_PER_ELEMENT,(Ne+1)*Le/Oe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,Ne,Oe.width,Oe.height,1,ze,ot)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,Oe.width,Oe.height,Ee.depth,ze,Oe.data)}else n.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,it,Oe.width,Oe.height,Ee.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?$&&n.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,Oe.width,Oe.height,Ee.depth,ze,Qe,Oe.data):n.texImage3D(s.TEXTURE_2D_ARRAY,he,it,Oe.width,Oe.height,Ee.depth,0,ze,Qe,Oe.data)}else{rt&&Ct&&n.texStorage2D(s.TEXTURE_2D,Pe,it,pt[0].width,pt[0].height);for(let he=0,_e=pt.length;he<_e;he++)Oe=pt[he],T.format!==xi?ze!==null?rt?$&&n.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,Oe.width,Oe.height,ze,Oe.data):n.compressedTexImage2D(s.TEXTURE_2D,he,it,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?$&&n.texSubImage2D(s.TEXTURE_2D,he,0,0,Oe.width,Oe.height,ze,Qe,Oe.data):n.texImage2D(s.TEXTURE_2D,he,it,Oe.width,Oe.height,0,ze,Qe,Oe.data)}else if(T.isDataArrayTexture)if(rt){if(Ct&&n.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,it,Ee.width,Ee.height,Ee.depth),$)if(T.layerUpdates.size>0){const he=Wm(Ee.width,Ee.height,T.format,T.type);for(const _e of T.layerUpdates){const Le=Ee.data.subarray(_e*he/Ee.data.BYTES_PER_ELEMENT,(_e+1)*he/Ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,_e,Ee.width,Ee.height,1,ze,Qe,Le)}T.clearLayerUpdates()}else n.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,ze,Qe,Ee.data)}else n.texImage3D(s.TEXTURE_2D_ARRAY,0,it,Ee.width,Ee.height,Ee.depth,0,ze,Qe,Ee.data);else if(T.isData3DTexture)rt?(Ct&&n.texStorage3D(s.TEXTURE_3D,Pe,it,Ee.width,Ee.height,Ee.depth),$&&n.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,ze,Qe,Ee.data)):n.texImage3D(s.TEXTURE_3D,0,it,Ee.width,Ee.height,Ee.depth,0,ze,Qe,Ee.data);else if(T.isFramebufferTexture){if(Ct)if(rt)n.texStorage2D(s.TEXTURE_2D,Pe,it,Ee.width,Ee.height);else{let he=Ee.width,_e=Ee.height;for(let Le=0;Le<Pe;Le++)n.texImage2D(s.TEXTURE_2D,Le,it,he,_e,0,ze,Qe,null),he>>=1,_e>>=1}}else if(pt.length>0){if(rt&&Ct){const he=We(pt[0]);n.texStorage2D(s.TEXTURE_2D,Pe,it,he.width,he.height)}for(let he=0,_e=pt.length;he<_e;he++)Oe=pt[he],rt?$&&n.texSubImage2D(s.TEXTURE_2D,he,0,0,ze,Qe,Oe):n.texImage2D(s.TEXTURE_2D,he,it,ze,Qe,Oe);T.generateMipmaps=!1}else if(rt){if(Ct){const he=We(Ee);n.texStorage2D(s.TEXTURE_2D,Pe,it,he.width,he.height)}$&&n.texSubImage2D(s.TEXTURE_2D,0,0,0,ze,Qe,Ee)}else n.texImage2D(s.TEXTURE_2D,0,it,ze,Qe,Ee);_(T)&&x(ye),Xe.__version=ve.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function J(L,T,ie){if(T.image.length!==6)return;const ye=q(L,T),Se=T.source;n.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+ie);const ve=r.get(Se);if(Se.version!==ve.__version||ye===!0){n.activeTexture(s.TEXTURE0+ie);const Xe=Pt.getPrimaries(Pt.workingColorSpace),Re=T.colorSpace===Lr?null:Pt.getPrimaries(T.colorSpace),Ue=T.colorSpace===Lr||Xe===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const dt=T.isCompressedTexture||T.image[0].isCompressedTexture,Ee=T.image[0]&&T.image[0].isDataTexture,ze=[];for(let _e=0;_e<6;_e++)!dt&&!Ee?ze[_e]=w(T.image[_e],!0,o.maxCubemapSize):ze[_e]=Ee?T.image[_e].image:T.image[_e],ze[_e]=Tt(T,ze[_e]);const Qe=ze[0],it=c.convert(T.format,T.colorSpace),Oe=c.convert(T.type),pt=U(T.internalFormat,it,Oe,T.colorSpace),rt=T.isVideoTexture!==!0,Ct=ve.__version===void 0||ye===!0,$=Se.dataReady;let Pe=V(T,Qe);H(s.TEXTURE_CUBE_MAP,T);let he;if(dt){rt&&Ct&&n.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,pt,Qe.width,Qe.height);for(let _e=0;_e<6;_e++){he=ze[_e].mipmaps;for(let Le=0;Le<he.length;Le++){const Ne=he[Le];T.format!==xi?it!==null?rt?$&&n.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le,0,0,Ne.width,Ne.height,it,Ne.data):n.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le,pt,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?$&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le,0,0,Ne.width,Ne.height,it,Oe,Ne.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le,pt,Ne.width,Ne.height,0,it,Oe,Ne.data)}}}else{if(he=T.mipmaps,rt&&Ct){he.length>0&&Pe++;const _e=We(ze[0]);n.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,pt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Ee){rt?$&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ze[_e].width,ze[_e].height,it,Oe,ze[_e].data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,pt,ze[_e].width,ze[_e].height,0,it,Oe,ze[_e].data);for(let Le=0;Le<he.length;Le++){const ot=he[Le].image[_e].image;rt?$&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le+1,0,0,ot.width,ot.height,it,Oe,ot.data):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le+1,pt,ot.width,ot.height,0,it,Oe,ot.data)}}else{rt?$&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,it,Oe,ze[_e]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,pt,it,Oe,ze[_e]);for(let Le=0;Le<he.length;Le++){const Ne=he[Le];rt?$&&n.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le+1,0,0,it,Oe,Ne.image[_e]):n.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Le+1,pt,it,Oe,Ne.image[_e])}}}_(T)&&x(s.TEXTURE_CUBE_MAP),ve.__version=Se.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ge(L,T,ie,ye,Se,ve){const Xe=c.convert(ie.format,ie.colorSpace),Re=c.convert(ie.type),Ue=U(ie.internalFormat,Xe,Re,ie.colorSpace),dt=r.get(T),Ee=r.get(ie);if(Ee.__renderTarget=T,!dt.__hasExternalTextures){const ze=Math.max(1,T.width>>ve),Qe=Math.max(1,T.height>>ve);Se===s.TEXTURE_3D||Se===s.TEXTURE_2D_ARRAY?n.texImage3D(Se,ve,Ue,ze,Qe,T.depth,0,Xe,Re,null):n.texImage2D(Se,ve,Ue,ze,Qe,0,Xe,Re,null)}n.bindFramebuffer(s.FRAMEBUFFER,L),gt(T)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,Se,Ee.__webglTexture,0,ut(T)):(Se===s.TEXTURE_2D||Se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ye,Se,Ee.__webglTexture,ve),n.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(L,T,ie){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){const ye=T.depthTexture,Se=ye&&ye.isDepthTexture?ye.type:null,ve=N(T.stencilBuffer,Se),Xe=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=ut(T);gt(T)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Re,ve,T.width,T.height):ie?s.renderbufferStorageMultisample(s.RENDERBUFFER,Re,ve,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ve,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Xe,s.RENDERBUFFER,L)}else{const ye=T.textures;for(let Se=0;Se<ye.length;Se++){const ve=ye[Se],Xe=c.convert(ve.format,ve.colorSpace),Re=c.convert(ve.type),Ue=U(ve.internalFormat,Xe,Re,ve.colorSpace),dt=ut(T);ie&&gt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt,Ue,T.width,T.height):gt(T)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt,Ue,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ue,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ce(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ye=r.get(T.depthTexture);ye.__renderTarget=T,(!ye.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),me(T.depthTexture,0);const Se=ye.__webglTexture,ve=ut(T);if(T.depthTexture.format===ia)gt(T)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Se,0,ve):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Se,0);else if(T.depthTexture.format===da)gt(T)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Se,0,ve):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Se,0);else throw new Error("Unknown depthTexture format")}function je(L){const T=r.get(L),ie=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const ye=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ye){const Se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ye.removeEventListener("dispose",Se)};ye.addEventListener("dispose",Se),T.__depthDisposeCallback=Se}T.__boundDepthTexture=ye}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");Ce(T.__webglFramebuffer,L)}else if(ie){T.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ye]),T.__webglDepthbuffer[ye]===void 0)T.__webglDepthbuffer[ye]=s.createRenderbuffer(),xe(T.__webglDepthbuffer[ye],L,!1);else{const Se=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer[ye];s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,Se,s.RENDERBUFFER,ve)}}else if(n.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),xe(T.__webglDepthbuffer,L,!1);else{const ye=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Se),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,Se)}n.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(L,T,ie){const ye=r.get(L);T!==void 0&&ge(ye.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ie!==void 0&&je(L)}function ft(L){const T=L.texture,ie=r.get(L),ye=r.get(T);L.addEventListener("dispose",I);const Se=L.textures,ve=L.isWebGLCubeRenderTarget===!0,Xe=Se.length>1;if(Xe||(ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture()),ye.__version=T.version,d.memory.textures++),ve){ie.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(T.mipmaps&&T.mipmaps.length>0){ie.__webglFramebuffer[Re]=[];for(let Ue=0;Ue<T.mipmaps.length;Ue++)ie.__webglFramebuffer[Re][Ue]=s.createFramebuffer()}else ie.__webglFramebuffer[Re]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){ie.__webglFramebuffer=[];for(let Re=0;Re<T.mipmaps.length;Re++)ie.__webglFramebuffer[Re]=s.createFramebuffer()}else ie.__webglFramebuffer=s.createFramebuffer();if(Xe)for(let Re=0,Ue=Se.length;Re<Ue;Re++){const dt=r.get(Se[Re]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),d.memory.textures++)}if(L.samples>0&&gt(L)===!1){ie.__webglMultisampledFramebuffer=s.createFramebuffer(),ie.__webglColorRenderbuffer=[],n.bindFramebuffer(s.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let Re=0;Re<Se.length;Re++){const Ue=Se[Re];ie.__webglColorRenderbuffer[Re]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ie.__webglColorRenderbuffer[Re]);const dt=c.convert(Ue.format,Ue.colorSpace),Ee=c.convert(Ue.type),ze=U(Ue.internalFormat,dt,Ee,Ue.colorSpace,L.isXRRenderTarget===!0),Qe=ut(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Qe,ze,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,ie.__webglColorRenderbuffer[Re])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(ie.__webglDepthRenderbuffer=s.createRenderbuffer(),xe(ie.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ve){n.bindTexture(s.TEXTURE_CUBE_MAP,ye.__webglTexture),H(s.TEXTURE_CUBE_MAP,T);for(let Re=0;Re<6;Re++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ue=0;Ue<T.mipmaps.length;Ue++)ge(ie.__webglFramebuffer[Re][Ue],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ue);else ge(ie.__webglFramebuffer[Re],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);_(T)&&x(s.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Xe){for(let Re=0,Ue=Se.length;Re<Ue;Re++){const dt=Se[Re],Ee=r.get(dt);n.bindTexture(s.TEXTURE_2D,Ee.__webglTexture),H(s.TEXTURE_2D,dt),ge(ie.__webglFramebuffer,L,dt,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,0),_(dt)&&x(s.TEXTURE_2D)}n.unbindTexture()}else{let Re=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Re=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),n.bindTexture(Re,ye.__webglTexture),H(Re,T),T.mipmaps&&T.mipmaps.length>0)for(let Ue=0;Ue<T.mipmaps.length;Ue++)ge(ie.__webglFramebuffer[Ue],L,T,s.COLOR_ATTACHMENT0,Re,Ue);else ge(ie.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,Re,0);_(T)&&x(Re),n.unbindTexture()}L.depthBuffer&&je(L)}function Mt(L){const T=L.textures;for(let ie=0,ye=T.length;ie<ye;ie++){const Se=T[ie];if(_(Se)){const ve=P(L),Xe=r.get(Se).__webglTexture;n.bindTexture(ve,Xe),x(ve),n.unbindTexture()}}}const ct=[],G=[];function It(L){if(L.samples>0){if(gt(L)===!1){const T=L.textures,ie=L.width,ye=L.height;let Se=s.COLOR_BUFFER_BIT;const ve=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Xe=r.get(L),Re=T.length>1;if(Re)for(let Ue=0;Ue<T.length;Ue++)n.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),n.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);n.bindFramebuffer(s.READ_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xe.__webglFramebuffer);for(let Ue=0;Ue<T.length;Ue++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Se|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Se|=s.STENCIL_BUFFER_BIT)),Re){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Xe.__webglColorRenderbuffer[Ue]);const dt=r.get(T[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,dt,0)}s.blitFramebuffer(0,0,ie,ye,0,0,ie,ye,Se,s.NEAREST),p===!0&&(ct.length=0,G.length=0,ct.push(s.COLOR_ATTACHMENT0+Ue),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ct.push(ve),G.push(ve),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,G)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ct))}if(n.bindFramebuffer(s.READ_FRAMEBUFFER,null),n.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Re)for(let Ue=0;Ue<T.length;Ue++){n.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,Xe.__webglColorRenderbuffer[Ue]);const dt=r.get(T[Ue]).__webglTexture;n.bindFramebuffer(s.FRAMEBUFFER,Xe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,dt,0)}n.bindFramebuffer(s.DRAW_FRAMEBUFFER,Xe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ut(L){return Math.min(o.maxSamples,L.samples)}function gt(L){const T=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ye(L){const T=d.render.frame;v.get(L)!==T&&(v.set(L,T),L.update())}function Tt(L,T){const ie=L.colorSpace,ye=L.format,Se=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||ie!==fa&&ie!==Lr&&(Pt.getTransfer(ie)===kt?(ye!==xi||Se!==rr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),T}function We(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(g.width=L.naturalWidth||L.width,g.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(g.width=L.displayWidth,g.height=L.displayHeight):(g.width=L.width,g.height=L.height),g}this.allocateTextureUnit=Y,this.resetTextureUnits=Z,this.setTexture2D=me,this.setTexture2DArray=oe,this.setTexture3D=fe,this.setTextureCube=j,this.rebindTextures=Ge,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=gt}function ww(s,e){function n(r,o=Lr){let c;const d=Pt.getTransfer(o);if(r===rr)return s.UNSIGNED_BYTE;if(r===Mf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Ef)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Og)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===kg)return s.BYTE;if(r===Fg)return s.SHORT;if(r===ao)return s.UNSIGNED_SHORT;if(r===wf)return s.INT;if(r===ds)return s.UNSIGNED_INT;if(r===Ji)return s.FLOAT;if(r===co)return s.HALF_FLOAT;if(r===zg)return s.ALPHA;if(r===jg)return s.RGB;if(r===xi)return s.RGBA;if(r===Bg)return s.LUMINANCE;if(r===Vg)return s.LUMINANCE_ALPHA;if(r===ia)return s.DEPTH_COMPONENT;if(r===da)return s.DEPTH_STENCIL;if(r===Hg)return s.RED;if(r===Tf)return s.RED_INTEGER;if(r===Gg)return s.RG;if(r===Cf)return s.RG_INTEGER;if(r===Af)return s.RGBA_INTEGER;if(r===Bl||r===Vl||r===Hl||r===Gl)if(d===kt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Bl)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Vl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Hl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Gl)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Bl)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Vl)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Hl)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Gl)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===zd||r===jd||r===Bd||r===Vd)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===zd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===jd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Bd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Vd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Hd||r===Gd||r===Wd)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===Hd||r===Gd)return d===kt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Wd)return d===kt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Xd||r===$d||r===qd||r===Yd||r===Kd||r===Zd||r===Qd||r===Jd||r===ef||r===tf||r===nf||r===rf||r===sf||r===af)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Xd)return d===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===$d)return d===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===qd)return d===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Yd)return d===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Kd)return d===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Zd)return d===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Qd)return d===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Jd)return d===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ef)return d===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===tf)return d===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===nf)return d===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===rf)return d===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===sf)return d===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===af)return d===kt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Wl||r===of||r===lf)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Wl)return d===kt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===of)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===lf)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Wg||r===cf||r===uf||r===df)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Wl)return c.COMPRESSED_RED_RGTC1_EXT;if(r===cf)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===uf)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===df)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ua?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:n}}const Mw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ew=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Tw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,r){if(this.texture===null){const o=new On,c=e.properties.get(o);c.__webglTexture=n.texture,(n.depthNear!==r.depthNear||n.depthFar!==r.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,r=new Fr({vertexShader:Mw,fragmentShader:Ew,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Xn(new rc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cw extends xa{constructor(e,n){super();const r=this;let o=null,c=1,d=null,f="local-floor",p=1,g=null,v=null,y=null,S=null,b=null,M=null;const w=new Tw,_=n.getContextAttributes();let x=null,P=null;const U=[],N=[],V=new Lt;let z=null;const I=new Wn;I.viewport=new Ft;const B=new Wn;B.viewport=new Ft;const R=[I,B],C=new Y_;let O=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let J=U[k];return J===void 0&&(J=new pd,U[k]=J),J.getTargetRaySpace()},this.getControllerGrip=function(k){let J=U[k];return J===void 0&&(J=new pd,U[k]=J),J.getGripSpace()},this.getHand=function(k){let J=U[k];return J===void 0&&(J=new pd,U[k]=J),J.getHandSpace()};function Y(k){const J=N.indexOf(k.inputSource);if(J===-1)return;const ge=U[J];ge!==void 0&&(ge.update(k.inputSource,k.frame,g||d),ge.dispatchEvent({type:k.type,data:k.inputSource}))}function ue(){o.removeEventListener("select",Y),o.removeEventListener("selectstart",Y),o.removeEventListener("selectend",Y),o.removeEventListener("squeeze",Y),o.removeEventListener("squeezestart",Y),o.removeEventListener("squeezeend",Y),o.removeEventListener("end",ue),o.removeEventListener("inputsourceschange",me);for(let k=0;k<U.length;k++){const J=N[k];J!==null&&(N[k]=null,U[k].disconnect(J))}O=null,Z=null,w.reset(),e.setRenderTarget(x),b=null,S=null,y=null,o=null,P=null,q.stop(),r.isPresenting=!1,e.setPixelRatio(z),e.setSize(V.width,V.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){c=k,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){f=k,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(k){g=k},this.getBaseLayer=function(){return S!==null?S:b},this.getBinding=function(){return y},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(k){if(o=k,o!==null){if(x=e.getRenderTarget(),o.addEventListener("select",Y),o.addEventListener("selectstart",Y),o.addEventListener("selectend",Y),o.addEventListener("squeeze",Y),o.addEventListener("squeezestart",Y),o.addEventListener("squeezeend",Y),o.addEventListener("end",ue),o.addEventListener("inputsourceschange",me),_.xrCompatible!==!0&&await n.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(V),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,xe=null,Ce=null;_.depth&&(Ce=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ge=_.stencil?da:ia,xe=_.stencil?ua:ds);const je={colorFormat:n.RGBA8,depthFormat:Ce,scaleFactor:c};y=new XRWebGLBinding(o,n),S=y.createProjectionLayer(je),o.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),P=new fs(S.textureWidth,S.textureHeight,{format:xi,type:rr,depthTexture:new ox(S.textureWidth,S.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1})}else{const ge={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:c};b=new XRWebGLLayer(o,n,ge),o.updateRenderState({baseLayer:b}),e.setPixelRatio(1),e.setSize(b.framebufferWidth,b.framebufferHeight,!1),P=new fs(b.framebufferWidth,b.framebufferHeight,{format:xi,type:rr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}P.isXRRenderTarget=!0,this.setFoveation(p),g=null,d=await o.requestReferenceSpace(f),q.setContext(o),q.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function me(k){for(let J=0;J<k.removed.length;J++){const ge=k.removed[J],xe=N.indexOf(ge);xe>=0&&(N[xe]=null,U[xe].disconnect(ge))}for(let J=0;J<k.added.length;J++){const ge=k.added[J];let xe=N.indexOf(ge);if(xe===-1){for(let je=0;je<U.length;je++)if(je>=N.length){N.push(ge),xe=je;break}else if(N[je]===null){N[je]=ge,xe=je;break}if(xe===-1)break}const Ce=U[xe];Ce&&Ce.connect(ge)}}const oe=new ne,fe=new ne;function j(k,J,ge){oe.setFromMatrixPosition(J.matrixWorld),fe.setFromMatrixPosition(ge.matrixWorld);const xe=oe.distanceTo(fe),Ce=J.projectionMatrix.elements,je=ge.projectionMatrix.elements,Ge=Ce[14]/(Ce[10]-1),ft=Ce[14]/(Ce[10]+1),Mt=(Ce[9]+1)/Ce[5],ct=(Ce[9]-1)/Ce[5],G=(Ce[8]-1)/Ce[0],It=(je[8]+1)/je[0],ut=Ge*G,gt=Ge*It,Ye=xe/(-G+It),Tt=Ye*-G;if(J.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Tt),k.translateZ(Ye),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),Ce[10]===-1)k.projectionMatrix.copy(J.projectionMatrix),k.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const We=Ge+Ye,L=ft+Ye,T=ut-Tt,ie=gt+(xe-Tt),ye=Mt*ft/L*We,Se=ct*ft/L*We;k.projectionMatrix.makePerspective(T,ie,ye,Se,We,L),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function pe(k,J){J===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(J.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(o===null)return;let J=k.near,ge=k.far;w.texture!==null&&(w.depthNear>0&&(J=w.depthNear),w.depthFar>0&&(ge=w.depthFar)),C.near=B.near=I.near=J,C.far=B.far=I.far=ge,(O!==C.near||Z!==C.far)&&(o.updateRenderState({depthNear:C.near,depthFar:C.far}),O=C.near,Z=C.far),I.layers.mask=k.layers.mask|2,B.layers.mask=k.layers.mask|4,C.layers.mask=I.layers.mask|B.layers.mask;const xe=k.parent,Ce=C.cameras;pe(C,xe);for(let je=0;je<Ce.length;je++)pe(Ce[je],xe);Ce.length===2?j(C,I,B):C.projectionMatrix.copy(I.projectionMatrix),se(k,C,xe)};function se(k,J,ge){ge===null?k.matrix.copy(J.matrixWorld):(k.matrix.copy(ge.matrixWorld),k.matrix.invert(),k.matrix.multiply(J.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(J.projectionMatrix),k.projectionMatrixInverse.copy(J.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ff*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(S===null&&b===null))return p},this.setFoveation=function(k){p=k,S!==null&&(S.fixedFoveation=k),b!==null&&b.fixedFoveation!==void 0&&(b.fixedFoveation=k)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(C)};let D=null;function H(k,J){if(v=J.getViewerPose(g||d),M=J,v!==null){const ge=v.views;b!==null&&(e.setRenderTargetFramebuffer(P,b.framebuffer),e.setRenderTarget(P));let xe=!1;ge.length!==C.cameras.length&&(C.cameras.length=0,xe=!0);for(let Ge=0;Ge<ge.length;Ge++){const ft=ge[Ge];let Mt=null;if(b!==null)Mt=b.getViewport(ft);else{const G=y.getViewSubImage(S,ft);Mt=G.viewport,Ge===0&&(e.setRenderTargetTextures(P,G.colorTexture,S.ignoreDepthValues?void 0:G.depthStencilTexture),e.setRenderTarget(P))}let ct=R[Ge];ct===void 0&&(ct=new Wn,ct.layers.enable(Ge),ct.viewport=new Ft,R[Ge]=ct),ct.matrix.fromArray(ft.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(ft.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Ge===0&&(C.matrix.copy(ct.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),xe===!0&&C.cameras.push(ct)}const Ce=o.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&y){const Ge=y.getDepthInformation(ge[0]);Ge&&Ge.isValid&&Ge.texture&&w.init(e,Ge,o.renderState)}}for(let ge=0;ge<U.length;ge++){const xe=N[ge],Ce=U[ge];xe!==null&&Ce!==void 0&&Ce.update(xe,J,g||d)}D&&D(k,J),J.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:J}),M=null}const q=new ux;q.setAnimationLoop(H),this.setAnimationLoop=function(k){D=k},this.dispose=function(){}}}const is=new Ii,Aw=new Gt;function Nw(s,e){function n(_,x){_.matrixAutoUpdate===!0&&_.updateMatrix(),x.value.copy(_.matrix)}function r(_,x){x.color.getRGB(_.fogColor.value,ix(s)),x.isFog?(_.fogNear.value=x.near,_.fogFar.value=x.far):x.isFogExp2&&(_.fogDensity.value=x.density)}function o(_,x,P,U,N){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(_,x):x.isMeshToonMaterial?(c(_,x),y(_,x)):x.isMeshPhongMaterial?(c(_,x),v(_,x)):x.isMeshStandardMaterial?(c(_,x),S(_,x),x.isMeshPhysicalMaterial&&b(_,x,N)):x.isMeshMatcapMaterial?(c(_,x),M(_,x)):x.isMeshDepthMaterial?c(_,x):x.isMeshDistanceMaterial?(c(_,x),w(_,x)):x.isMeshNormalMaterial?c(_,x):x.isLineBasicMaterial?(d(_,x),x.isLineDashedMaterial&&f(_,x)):x.isPointsMaterial?p(_,x,P,U):x.isSpriteMaterial?g(_,x):x.isShadowMaterial?(_.color.value.copy(x.color),_.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(_,x){_.opacity.value=x.opacity,x.color&&_.diffuse.value.copy(x.color),x.emissive&&_.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(_.map.value=x.map,n(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,n(x.alphaMap,_.alphaMapTransform)),x.bumpMap&&(_.bumpMap.value=x.bumpMap,n(x.bumpMap,_.bumpMapTransform),_.bumpScale.value=x.bumpScale,x.side===Fn&&(_.bumpScale.value*=-1)),x.normalMap&&(_.normalMap.value=x.normalMap,n(x.normalMap,_.normalMapTransform),_.normalScale.value.copy(x.normalScale),x.side===Fn&&_.normalScale.value.negate()),x.displacementMap&&(_.displacementMap.value=x.displacementMap,n(x.displacementMap,_.displacementMapTransform),_.displacementScale.value=x.displacementScale,_.displacementBias.value=x.displacementBias),x.emissiveMap&&(_.emissiveMap.value=x.emissiveMap,n(x.emissiveMap,_.emissiveMapTransform)),x.specularMap&&(_.specularMap.value=x.specularMap,n(x.specularMap,_.specularMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest);const P=e.get(x),U=P.envMap,N=P.envMapRotation;U&&(_.envMap.value=U,is.copy(N),is.x*=-1,is.y*=-1,is.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),_.envMapRotation.value.setFromMatrix4(Aw.makeRotationFromEuler(is)),_.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=x.reflectivity,_.ior.value=x.ior,_.refractionRatio.value=x.refractionRatio),x.lightMap&&(_.lightMap.value=x.lightMap,_.lightMapIntensity.value=x.lightMapIntensity,n(x.lightMap,_.lightMapTransform)),x.aoMap&&(_.aoMap.value=x.aoMap,_.aoMapIntensity.value=x.aoMapIntensity,n(x.aoMap,_.aoMapTransform))}function d(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,x.map&&(_.map.value=x.map,n(x.map,_.mapTransform))}function f(_,x){_.dashSize.value=x.dashSize,_.totalSize.value=x.dashSize+x.gapSize,_.scale.value=x.scale}function p(_,x,P,U){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.size.value=x.size*P,_.scale.value=U*.5,x.map&&(_.map.value=x.map,n(x.map,_.uvTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,n(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function g(_,x){_.diffuse.value.copy(x.color),_.opacity.value=x.opacity,_.rotation.value=x.rotation,x.map&&(_.map.value=x.map,n(x.map,_.mapTransform)),x.alphaMap&&(_.alphaMap.value=x.alphaMap,n(x.alphaMap,_.alphaMapTransform)),x.alphaTest>0&&(_.alphaTest.value=x.alphaTest)}function v(_,x){_.specular.value.copy(x.specular),_.shininess.value=Math.max(x.shininess,1e-4)}function y(_,x){x.gradientMap&&(_.gradientMap.value=x.gradientMap)}function S(_,x){_.metalness.value=x.metalness,x.metalnessMap&&(_.metalnessMap.value=x.metalnessMap,n(x.metalnessMap,_.metalnessMapTransform)),_.roughness.value=x.roughness,x.roughnessMap&&(_.roughnessMap.value=x.roughnessMap,n(x.roughnessMap,_.roughnessMapTransform)),x.envMap&&(_.envMapIntensity.value=x.envMapIntensity)}function b(_,x,P){_.ior.value=x.ior,x.sheen>0&&(_.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),_.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(_.sheenColorMap.value=x.sheenColorMap,n(x.sheenColorMap,_.sheenColorMapTransform)),x.sheenRoughnessMap&&(_.sheenRoughnessMap.value=x.sheenRoughnessMap,n(x.sheenRoughnessMap,_.sheenRoughnessMapTransform))),x.clearcoat>0&&(_.clearcoat.value=x.clearcoat,_.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(_.clearcoatMap.value=x.clearcoatMap,n(x.clearcoatMap,_.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,n(x.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(_.clearcoatNormalMap.value=x.clearcoatNormalMap,n(x.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Fn&&_.clearcoatNormalScale.value.negate())),x.dispersion>0&&(_.dispersion.value=x.dispersion),x.iridescence>0&&(_.iridescence.value=x.iridescence,_.iridescenceIOR.value=x.iridescenceIOR,_.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(_.iridescenceMap.value=x.iridescenceMap,n(x.iridescenceMap,_.iridescenceMapTransform)),x.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=x.iridescenceThicknessMap,n(x.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),x.transmission>0&&(_.transmission.value=x.transmission,_.transmissionSamplerMap.value=P.texture,_.transmissionSamplerSize.value.set(P.width,P.height),x.transmissionMap&&(_.transmissionMap.value=x.transmissionMap,n(x.transmissionMap,_.transmissionMapTransform)),_.thickness.value=x.thickness,x.thicknessMap&&(_.thicknessMap.value=x.thicknessMap,n(x.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=x.attenuationDistance,_.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(_.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(_.anisotropyMap.value=x.anisotropyMap,n(x.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=x.specularIntensity,_.specularColor.value.copy(x.specularColor),x.specularColorMap&&(_.specularColorMap.value=x.specularColorMap,n(x.specularColorMap,_.specularColorMapTransform)),x.specularIntensityMap&&(_.specularIntensityMap.value=x.specularIntensityMap,n(x.specularIntensityMap,_.specularIntensityMapTransform))}function M(_,x){x.matcap&&(_.matcap.value=x.matcap)}function w(_,x){const P=e.get(x).light;_.referencePosition.value.setFromMatrixPosition(P.matrixWorld),_.nearDistance.value=P.shadow.camera.near,_.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function Rw(s,e,n,r){let o={},c={},d=[];const f=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function p(P,U){const N=U.program;r.uniformBlockBinding(P,N)}function g(P,U){let N=o[P.id];N===void 0&&(M(P),N=v(P),o[P.id]=N,P.addEventListener("dispose",_));const V=U.program;r.updateUBOMapping(P,V);const z=e.render.frame;c[P.id]!==z&&(S(P),c[P.id]=z)}function v(P){const U=y();P.__bindingPointIndex=U;const N=s.createBuffer(),V=P.__size,z=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,N),s.bufferData(s.UNIFORM_BUFFER,V,z),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,U,N),N}function y(){for(let P=0;P<f;P++)if(d.indexOf(P)===-1)return d.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(P){const U=o[P.id],N=P.uniforms,V=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,U);for(let z=0,I=N.length;z<I;z++){const B=Array.isArray(N[z])?N[z]:[N[z]];for(let R=0,C=B.length;R<C;R++){const O=B[R];if(b(O,z,R,V)===!0){const Z=O.__offset,Y=Array.isArray(O.value)?O.value:[O.value];let ue=0;for(let me=0;me<Y.length;me++){const oe=Y[me],fe=w(oe);typeof oe=="number"||typeof oe=="boolean"?(O.__data[0]=oe,s.bufferSubData(s.UNIFORM_BUFFER,Z+ue,O.__data)):oe.isMatrix3?(O.__data[0]=oe.elements[0],O.__data[1]=oe.elements[1],O.__data[2]=oe.elements[2],O.__data[3]=0,O.__data[4]=oe.elements[3],O.__data[5]=oe.elements[4],O.__data[6]=oe.elements[5],O.__data[7]=0,O.__data[8]=oe.elements[6],O.__data[9]=oe.elements[7],O.__data[10]=oe.elements[8],O.__data[11]=0):(oe.toArray(O.__data,ue),ue+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Z,O.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function b(P,U,N,V){const z=P.value,I=U+"_"+N;if(V[I]===void 0)return typeof z=="number"||typeof z=="boolean"?V[I]=z:V[I]=z.clone(),!0;{const B=V[I];if(typeof z=="number"||typeof z=="boolean"){if(B!==z)return V[I]=z,!0}else if(B.equals(z)===!1)return B.copy(z),!0}return!1}function M(P){const U=P.uniforms;let N=0;const V=16;for(let I=0,B=U.length;I<B;I++){const R=Array.isArray(U[I])?U[I]:[U[I]];for(let C=0,O=R.length;C<O;C++){const Z=R[C],Y=Array.isArray(Z.value)?Z.value:[Z.value];for(let ue=0,me=Y.length;ue<me;ue++){const oe=Y[ue],fe=w(oe),j=N%V,pe=j%fe.boundary,se=j+pe;N+=pe,se!==0&&V-se<fe.storage&&(N+=V-se),Z.__data=new Float32Array(fe.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=N,N+=fe.storage}}}const z=N%V;return z>0&&(N+=V-z),P.__size=N,P.__cache={},this}function w(P){const U={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(U.boundary=4,U.storage=4):P.isVector2?(U.boundary=8,U.storage=8):P.isVector3||P.isColor?(U.boundary=16,U.storage=12):P.isVector4?(U.boundary=16,U.storage=16):P.isMatrix3?(U.boundary=48,U.storage=48):P.isMatrix4?(U.boundary=64,U.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),U}function _(P){const U=P.target;U.removeEventListener("dispose",_);const N=d.indexOf(U.__bindingPointIndex);d.splice(N,1),s.deleteBuffer(o[U.id]),delete o[U.id],delete c[U.id]}function x(){for(const P in o)s.deleteBuffer(o[P]);d=[],o={},c={}}return{bind:p,update:g,dispose:x}}class Pw{constructor(e={}){const{canvas:n=u_(),context:r=null,depth:o=!0,stencil:c=!1,alpha:d=!1,antialias:f=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:y=!1,reverseDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let b;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=r.getContextAttributes().alpha}else b=d;const M=new Uint32Array(4),w=new Int32Array(4);let _=null,x=null;const P=[],U=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ii,this.toneMapping=Ur,this.toneMappingExposure=1;const N=this;let V=!1,z=0,I=0,B=null,R=-1,C=null;const O=new Ft,Z=new Ft;let Y=null;const ue=new yt(0);let me=0,oe=n.width,fe=n.height,j=1,pe=null,se=null;const D=new Ft(0,0,oe,fe),H=new Ft(0,0,oe,fe);let q=!1;const k=new Nf;let J=!1,ge=!1;this.transmissionResolutionScale=1;const xe=new Gt,Ce=new Gt,je=new ne,Ge=new Ft,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function ct(){return B===null?j:1}let G=r;function It(A,K){return n.getContext(A,K)}try{const A={alpha:!0,depth:o,stencil:c,antialias:f,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:y};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${bf}`),n.addEventListener("webglcontextlost",_e,!1),n.addEventListener("webglcontextrestored",Le,!1),n.addEventListener("webglcontextcreationerror",Ne,!1),G===null){const K="webgl2";if(G=It(K,A),G===null)throw It(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ut,gt,Ye,Tt,We,L,T,ie,ye,Se,ve,Xe,Re,Ue,dt,Ee,ze,Qe,it,Oe,pt,rt,Ct,$;function Pe(){ut=new Bb(G),ut.init(),rt=new ww(G,ut),gt=new Ub(G,ut,e,rt),Ye=new Sw(G,ut),gt.reverseDepthBuffer&&S&&Ye.buffers.depth.setReversed(!0),Tt=new Gb(G),We=new lw,L=new bw(G,ut,Ye,We,gt,rt,Tt),T=new Fb(N),ie=new jb(N),ye=new Z_(G),Ct=new Db(G,ye),Se=new Vb(G,ye,Tt,Ct),ve=new Xb(G,Se,ye,Tt),it=new Wb(G,gt,L),Ee=new kb(We),Xe=new ow(N,T,ie,ut,gt,Ct,Ee),Re=new Nw(N,We),Ue=new uw,dt=new gw(ut),Qe=new Lb(N,T,ie,Ye,ve,b,p),ze=new _w(N,ve,gt),$=new Rw(G,Tt,gt,Ye),Oe=new Ib(G,ut,Tt),pt=new Hb(G,ut,Tt),Tt.programs=Xe.programs,N.capabilities=gt,N.extensions=ut,N.properties=We,N.renderLists=Ue,N.shadowMap=ze,N.state=Ye,N.info=Tt}Pe();const he=new Cw(N,G);this.xr=he,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const A=ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(A){A!==void 0&&(j=A,this.setSize(oe,fe,!1))},this.getSize=function(A){return A.set(oe,fe)},this.setSize=function(A,K,ce=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}oe=A,fe=K,n.width=Math.floor(A*j),n.height=Math.floor(K*j),ce===!0&&(n.style.width=A+"px",n.style.height=K+"px"),this.setViewport(0,0,A,K)},this.getDrawingBufferSize=function(A){return A.set(oe*j,fe*j).floor()},this.setDrawingBufferSize=function(A,K,ce){oe=A,fe=K,j=ce,n.width=Math.floor(A*ce),n.height=Math.floor(K*ce),this.setViewport(0,0,A,K)},this.getCurrentViewport=function(A){return A.copy(O)},this.getViewport=function(A){return A.copy(D)},this.setViewport=function(A,K,ce,te){A.isVector4?D.set(A.x,A.y,A.z,A.w):D.set(A,K,ce,te),Ye.viewport(O.copy(D).multiplyScalar(j).round())},this.getScissor=function(A){return A.copy(H)},this.setScissor=function(A,K,ce,te){A.isVector4?H.set(A.x,A.y,A.z,A.w):H.set(A,K,ce,te),Ye.scissor(Z.copy(H).multiplyScalar(j).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(A){Ye.setScissorTest(q=A)},this.setOpaqueSort=function(A){pe=A},this.setTransparentSort=function(A){se=A},this.getClearColor=function(A){return A.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor.apply(Qe,arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha.apply(Qe,arguments)},this.clear=function(A=!0,K=!0,ce=!0){let te=0;if(A){let Q=!1;if(B!==null){const Te=B.texture.format;Q=Te===Af||Te===Cf||Te===Tf}if(Q){const Te=B.texture.type,De=Te===rr||Te===ds||Te===ao||Te===ua||Te===Mf||Te===Ef,ke=Qe.getClearColor(),Ve=Qe.getClearAlpha(),at=ke.r,st=ke.g,$e=ke.b;De?(M[0]=at,M[1]=st,M[2]=$e,M[3]=Ve,G.clearBufferuiv(G.COLOR,0,M)):(w[0]=at,w[1]=st,w[2]=$e,w[3]=Ve,G.clearBufferiv(G.COLOR,0,w))}else te|=G.COLOR_BUFFER_BIT}K&&(te|=G.DEPTH_BUFFER_BIT),ce&&(te|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",_e,!1),n.removeEventListener("webglcontextrestored",Le,!1),n.removeEventListener("webglcontextcreationerror",Ne,!1),Qe.dispose(),Ue.dispose(),dt.dispose(),We.dispose(),T.dispose(),ie.dispose(),ve.dispose(),Ct.dispose(),$.dispose(),Xe.dispose(),he.dispose(),he.removeEventListener("sessionstart",Ui),he.removeEventListener("sessionend",bi),qn.stop()};function _e(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const A=Tt.autoReset,K=ze.enabled,ce=ze.autoUpdate,te=ze.needsUpdate,Q=ze.type;Pe(),Tt.autoReset=A,ze.enabled=K,ze.autoUpdate=ce,ze.needsUpdate=te,ze.type=Q}function Ne(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ot(A){const K=A.target;K.removeEventListener("dispose",ot),Ut(K)}function Ut(A){Kt(A),We.remove(A)}function Kt(A){const K=We.get(A).programs;K!==void 0&&(K.forEach(function(ce){Xe.releaseProgram(ce)}),A.isShaderMaterial&&Xe.releaseShaderCache(A))}this.renderBufferDirect=function(A,K,ce,te,Q,Te){K===null&&(K=ft);const De=Q.isMesh&&Q.matrixWorld.determinant()<0,ke=Je(A,K,ce,te,Q);Ye.setMaterial(te,De);let Ve=ce.index,at=1;if(te.wireframe===!0){if(Ve=Se.getWireframeAttribute(ce),Ve===void 0)return;at=2}const st=ce.drawRange,$e=ce.attributes.position;let bt=st.start*at,ht=(st.start+st.count)*at;Te!==null&&(bt=Math.max(bt,Te.start*at),ht=Math.min(ht,(Te.start+Te.count)*at)),Ve!==null?(bt=Math.max(bt,0),ht=Math.min(ht,Ve.count)):$e!=null&&(bt=Math.max(bt,0),ht=Math.min(ht,$e.count));const $t=ht-bt;if($t<0||$t===1/0)return;Ct.setup(Q,te,ke,ce,Ve);let Vt,Et=Oe;if(Ve!==null&&(Vt=ye.get(Ve),Et=pt,Et.setIndex(Vt)),Q.isMesh)te.wireframe===!0?(Ye.setLineWidth(te.wireframeLinewidth*ct()),Et.setMode(G.LINES)):Et.setMode(G.TRIANGLES);else if(Q.isLine){let Ze=te.linewidth;Ze===void 0&&(Ze=1),Ye.setLineWidth(Ze*ct()),Q.isLineSegments?Et.setMode(G.LINES):Q.isLineLoop?Et.setMode(G.LINE_LOOP):Et.setMode(G.LINE_STRIP)}else Q.isPoints?Et.setMode(G.POINTS):Q.isSprite&&Et.setMode(G.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)Et.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))Et.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Ze=Q._multiDrawStarts,qt=Q._multiDrawCounts,St=Q._multiDrawCount,xn=Ve?ye.get(Ve).bytesPerElement:1,ar=We.get(te).currentProgram.getUniforms();for(let Tn=0;Tn<St;Tn++)ar.setValue(G,"_gl_DrawID",Tn),Et.render(Ze[Tn]/xn,qt[Tn])}else if(Q.isInstancedMesh)Et.renderInstances(bt,$t,Q.count);else if(ce.isInstancedBufferGeometry){const Ze=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,qt=Math.min(ce.instanceCount,Ze);Et.renderInstances(bt,$t,qt)}else Et.render(bt,$t)};function xt(A,K,ce){A.transparent===!0&&A.side===mi&&A.forceSinglePass===!1?(A.side=Fn,A.needsUpdate=!0,sr(A,K,ce),A.side=kr,A.needsUpdate=!0,sr(A,K,ce),A.side=mi):sr(A,K,ce)}this.compile=function(A,K,ce=null){ce===null&&(ce=A),x=dt.get(ce),x.init(K),U.push(x),ce.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(x.pushLight(Q),Q.castShadow&&x.pushShadow(Q))}),A!==ce&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(x.pushLight(Q),Q.castShadow&&x.pushShadow(Q))}),x.setupLights();const te=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Te=Q.material;if(Te)if(Array.isArray(Te))for(let De=0;De<Te.length;De++){const ke=Te[De];xt(ke,ce,Q),te.add(ke)}else xt(Te,ce,Q),te.add(Te)}),U.pop(),x=null,te},this.compileAsync=function(A,K,ce=null){const te=this.compile(A,K,ce);return new Promise(Q=>{function Te(){if(te.forEach(function(De){We.get(De).currentProgram.isReady()&&te.delete(De)}),te.size===0){Q(A);return}setTimeout(Te,10)}ut.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let sn=null;function fn(A){sn&&sn(A)}function Ui(){qn.stop()}function bi(){qn.start()}const qn=new ux;qn.setAnimationLoop(fn),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(A){sn=A,he.setAnimationLoop(A),A===null?qn.stop():qn.start()},he.addEventListener("sessionstart",Ui),he.addEventListener("sessionend",bi),this.render=function(A,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(K),K=he.getCamera()),A.isScene===!0&&A.onBeforeRender(N,A,K,B),x=dt.get(A,U.length),x.init(K),U.push(x),Ce.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k.setFromProjectionMatrix(Ce),ge=this.localClippingEnabled,J=Ee.init(this.clippingPlanes,ge),_=Ue.get(A,P.length),_.init(),P.push(_),he.enabled===!0&&he.isPresenting===!0){const Te=N.xr.getDepthSensingMesh();Te!==null&&ri(Te,K,-1/0,N.sortObjects)}ri(A,K,0,N.sortObjects),_.finish(),N.sortObjects===!0&&_.sort(pe,se),Mt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Mt&&Qe.addToRenderList(_,A),this.info.render.frame++,J===!0&&Ee.beginShadows();const ce=x.state.shadowsArray;ze.render(ce,A,K),J===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const te=_.opaque,Q=_.transmissive;if(x.setupLights(),K.isArrayCamera){const Te=K.cameras;if(Q.length>0)for(let De=0,ke=Te.length;De<ke;De++){const Ve=Te[De];Fi(te,Q,A,Ve)}Mt&&Qe.render(A);for(let De=0,ke=Te.length;De<ke;De++){const Ve=Te[De];ki(_,A,Ve,Ve.viewport)}}else Q.length>0&&Fi(te,Q,A,K),Mt&&Qe.render(A),ki(_,A,K);B!==null&&I===0&&(L.updateMultisampleRenderTarget(B),L.updateRenderTargetMipmap(B)),A.isScene===!0&&A.onAfterRender(N,A,K),Ct.resetDefaultState(),R=-1,C=null,U.pop(),U.length>0?(x=U[U.length-1],J===!0&&Ee.setGlobalState(N.clippingPlanes,x.state.camera)):x=null,P.pop(),P.length>0?_=P[P.length-1]:_=null};function ri(A,K,ce,te){if(A.visible===!1)return;if(A.layers.test(K.layers)){if(A.isGroup)ce=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(K);else if(A.isLight)x.pushLight(A),A.castShadow&&x.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||k.intersectsSprite(A)){te&&Ge.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ce);const De=ve.update(A),ke=A.material;ke.visible&&_.push(A,De,ke,ce,Ge.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||k.intersectsObject(A))){const De=ve.update(A),ke=A.material;if(te&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ge.copy(A.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Ge.copy(De.boundingSphere.center)),Ge.applyMatrix4(A.matrixWorld).applyMatrix4(Ce)),Array.isArray(ke)){const Ve=De.groups;for(let at=0,st=Ve.length;at<st;at++){const $e=Ve[at],bt=ke[$e.materialIndex];bt&&bt.visible&&_.push(A,De,bt,ce,Ge.z,$e)}}else ke.visible&&_.push(A,De,ke,ce,Ge.z,null)}}const Te=A.children;for(let De=0,ke=Te.length;De<ke;De++)ri(Te[De],K,ce,te)}function ki(A,K,ce,te){const Q=A.opaque,Te=A.transmissive,De=A.transparent;x.setupLightsView(ce),J===!0&&Ee.setGlobalState(N.clippingPlanes,ce),te&&Ye.viewport(O.copy(te)),Q.length>0&&wi(Q,K,ce),Te.length>0&&wi(Te,K,ce),De.length>0&&wi(De,K,ce),Ye.buffers.depth.setTest(!0),Ye.buffers.depth.setMask(!0),Ye.buffers.color.setMask(!0),Ye.setPolygonOffset(!1)}function Fi(A,K,ce,te){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[te.id]===void 0&&(x.state.transmissionRenderTarget[te.id]=new fs(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?co:rr,minFilter:cs,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));const Te=x.state.transmissionRenderTarget[te.id],De=te.viewport||O;Te.setSize(De.z*N.transmissionResolutionScale,De.w*N.transmissionResolutionScale);const ke=N.getRenderTarget();N.setRenderTarget(Te),N.getClearColor(ue),me=N.getClearAlpha(),me<1&&N.setClearColor(16777215,.5),N.clear(),Mt&&Qe.render(ce);const Ve=N.toneMapping;N.toneMapping=Ur;const at=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),x.setupLightsView(te),J===!0&&Ee.setGlobalState(N.clippingPlanes,te),wi(A,ce,te),L.updateMultisampleRenderTarget(Te),L.updateRenderTargetMipmap(Te),ut.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let $e=0,bt=K.length;$e<bt;$e++){const ht=K[$e],$t=ht.object,Vt=ht.geometry,Et=ht.material,Ze=ht.group;if(Et.side===mi&&$t.layers.test(te.layers)){const qt=Et.side;Et.side=Fn,Et.needsUpdate=!0,ps($t,ce,te,Vt,Et,Ze),Et.side=qt,Et.needsUpdate=!0,st=!0}}st===!0&&(L.updateMultisampleRenderTarget(Te),L.updateRenderTargetMipmap(Te))}N.setRenderTarget(ke),N.setClearColor(ue,me),at!==void 0&&(te.viewport=at),N.toneMapping=Ve}function wi(A,K,ce){const te=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,Te=A.length;Q<Te;Q++){const De=A[Q],ke=De.object,Ve=De.geometry,at=te===null?De.material:te,st=De.group;ke.layers.test(ce.layers)&&ps(ke,K,ce,Ve,at,st)}}function ps(A,K,ce,te,Q,Te){A.onBeforeRender(N,K,ce,te,Q,Te),A.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(N,K,ce,te,A,Te),Q.transparent===!0&&Q.side===mi&&Q.forceSinglePass===!1?(Q.side=Fn,Q.needsUpdate=!0,N.renderBufferDirect(ce,K,te,Q,A,Te),Q.side=kr,Q.needsUpdate=!0,N.renderBufferDirect(ce,K,te,Q,A,Te),Q.side=mi):N.renderBufferDirect(ce,K,te,Q,A,Te),A.onAfterRender(N,K,ce,te,Q,Te)}function sr(A,K,ce){K.isScene!==!0&&(K=ft);const te=We.get(A),Q=x.state.lights,Te=x.state.shadowsArray,De=Q.state.version,ke=Xe.getParameters(A,Q.state,Te,K,ce),Ve=Xe.getProgramCacheKey(ke);let at=te.programs;te.environment=A.isMeshStandardMaterial?K.environment:null,te.fog=K.fog,te.envMap=(A.isMeshStandardMaterial?ie:T).get(A.envMap||te.environment),te.envMapRotation=te.environment!==null&&A.envMap===null?K.environmentRotation:A.envMapRotation,at===void 0&&(A.addEventListener("dispose",ot),at=new Map,te.programs=at);let st=at.get(Ve);if(st!==void 0){if(te.currentProgram===st&&te.lightsStateVersion===De)return le(A,ke),st}else ke.uniforms=Xe.getUniforms(A),A.onBeforeCompile(ke,N),st=Xe.acquireProgram(ke,Ve),at.set(Ve,st),te.uniforms=ke.uniforms;const $e=te.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&($e.clippingPlanes=Ee.uniform),le(A,ke),te.needsLights=si(A),te.lightsStateVersion=De,te.needsLights&&($e.ambientLightColor.value=Q.state.ambient,$e.lightProbe.value=Q.state.probe,$e.directionalLights.value=Q.state.directional,$e.directionalLightShadows.value=Q.state.directionalShadow,$e.spotLights.value=Q.state.spot,$e.spotLightShadows.value=Q.state.spotShadow,$e.rectAreaLights.value=Q.state.rectArea,$e.ltc_1.value=Q.state.rectAreaLTC1,$e.ltc_2.value=Q.state.rectAreaLTC2,$e.pointLights.value=Q.state.point,$e.pointLightShadows.value=Q.state.pointShadow,$e.hemisphereLights.value=Q.state.hemi,$e.directionalShadowMap.value=Q.state.directionalShadowMap,$e.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,$e.spotShadowMap.value=Q.state.spotShadowMap,$e.spotLightMatrix.value=Q.state.spotLightMatrix,$e.spotLightMap.value=Q.state.spotLightMap,$e.pointShadowMap.value=Q.state.pointShadowMap,$e.pointShadowMatrix.value=Q.state.pointShadowMatrix),te.currentProgram=st,te.uniformsList=null,st}function Or(A){if(A.uniformsList===null){const K=A.currentProgram.getUniforms();A.uniformsList=Xl.seqWithValue(K.seq,A.uniforms)}return A.uniformsList}function le(A,K){const ce=We.get(A);ce.outputColorSpace=K.outputColorSpace,ce.batching=K.batching,ce.batchingColor=K.batchingColor,ce.instancing=K.instancing,ce.instancingColor=K.instancingColor,ce.instancingMorph=K.instancingMorph,ce.skinning=K.skinning,ce.morphTargets=K.morphTargets,ce.morphNormals=K.morphNormals,ce.morphColors=K.morphColors,ce.morphTargetsCount=K.morphTargetsCount,ce.numClippingPlanes=K.numClippingPlanes,ce.numIntersection=K.numClipIntersection,ce.vertexAlphas=K.vertexAlphas,ce.vertexTangents=K.vertexTangents,ce.toneMapping=K.toneMapping}function Je(A,K,ce,te,Q){K.isScene!==!0&&(K=ft),L.resetTextureUnits();const Te=K.fog,De=te.isMeshStandardMaterial?K.environment:null,ke=B===null?N.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:fa,Ve=(te.isMeshStandardMaterial?ie:T).get(te.envMap||De),at=te.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,st=!!ce.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),$e=!!ce.morphAttributes.position,bt=!!ce.morphAttributes.normal,ht=!!ce.morphAttributes.color;let $t=Ur;te.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&($t=N.toneMapping);const Vt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Et=Vt!==void 0?Vt.length:0,Ze=We.get(te),qt=x.state.lights;if(J===!0&&(ge===!0||A!==C)){const hn=A===C&&te.id===R;Ee.setState(te,A,hn)}let St=!1;te.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==qt.state.version||Ze.outputColorSpace!==ke||Q.isBatchedMesh&&Ze.batching===!1||!Q.isBatchedMesh&&Ze.batching===!0||Q.isBatchedMesh&&Ze.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Ze.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Ze.instancing===!1||!Q.isInstancedMesh&&Ze.instancing===!0||Q.isSkinnedMesh&&Ze.skinning===!1||!Q.isSkinnedMesh&&Ze.skinning===!0||Q.isInstancedMesh&&Ze.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ze.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ze.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ze.instancingMorph===!1&&Q.morphTexture!==null||Ze.envMap!==Ve||te.fog===!0&&Ze.fog!==Te||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==Ee.numPlanes||Ze.numIntersection!==Ee.numIntersection)||Ze.vertexAlphas!==at||Ze.vertexTangents!==st||Ze.morphTargets!==$e||Ze.morphNormals!==bt||Ze.morphColors!==ht||Ze.toneMapping!==$t||Ze.morphTargetsCount!==Et)&&(St=!0):(St=!0,Ze.__version=te.version);let xn=Ze.currentProgram;St===!0&&(xn=sr(te,K,Q));let ar=!1,Tn=!1,Oi=!1;const Ot=xn.getUniforms(),vn=Ze.uniforms;if(Ye.useProgram(xn.program)&&(ar=!0,Tn=!0,Oi=!0),te.id!==R&&(R=te.id,Tn=!0),ar||C!==A){Ye.buffers.depth.getReversed()?(xe.copy(A.projectionMatrix),f_(xe),h_(xe),Ot.setValue(G,"projectionMatrix",xe)):Ot.setValue(G,"projectionMatrix",A.projectionMatrix),Ot.setValue(G,"viewMatrix",A.matrixWorldInverse);const on=Ot.map.cameraPosition;on!==void 0&&on.setValue(G,je.setFromMatrixPosition(A.matrixWorld)),gt.logarithmicDepthBuffer&&Ot.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Ot.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,Tn=!0,Oi=!0)}if(Q.isSkinnedMesh){Ot.setOptional(G,Q,"bindMatrix"),Ot.setOptional(G,Q,"bindMatrixInverse");const hn=Q.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ot.setValue(G,"boneTexture",hn.boneTexture,L))}Q.isBatchedMesh&&(Ot.setOptional(G,Q,"batchingTexture"),Ot.setValue(G,"batchingTexture",Q._matricesTexture,L),Ot.setOptional(G,Q,"batchingIdTexture"),Ot.setValue(G,"batchingIdTexture",Q._indirectTexture,L),Ot.setOptional(G,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ot.setValue(G,"batchingColorTexture",Q._colorsTexture,L));const an=ce.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&it.update(Q,ce,xn),(Tn||Ze.receiveShadow!==Q.receiveShadow)&&(Ze.receiveShadow=Q.receiveShadow,Ot.setValue(G,"receiveShadow",Q.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(vn.envMap.value=Ve,vn.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&K.environment!==null&&(vn.envMapIntensity.value=K.environmentIntensity),Tn&&(Ot.setValue(G,"toneMappingExposure",N.toneMappingExposure),Ze.needsLights&&En(vn,Oi),Te&&te.fog===!0&&Re.refreshFogUniforms(vn,Te),Re.refreshMaterialUniforms(vn,te,j,fe,x.state.transmissionRenderTarget[A.id]),Xl.upload(G,Or(Ze),vn,L)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Xl.upload(G,Or(Ze),vn,L),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Ot.setValue(G,"center",Q.center),Ot.setValue(G,"modelViewMatrix",Q.modelViewMatrix),Ot.setValue(G,"normalMatrix",Q.normalMatrix),Ot.setValue(G,"modelMatrix",Q.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){const hn=te.uniformsGroups;for(let on=0,At=hn.length;on<At;on++){const Ei=hn[on];$.update(Ei,xn),$.bind(Ei,xn)}}return xn}function En(A,K){A.ambientLightColor.needsUpdate=K,A.lightProbe.needsUpdate=K,A.directionalLights.needsUpdate=K,A.directionalLightShadows.needsUpdate=K,A.pointLights.needsUpdate=K,A.pointLightShadows.needsUpdate=K,A.spotLights.needsUpdate=K,A.spotLightShadows.needsUpdate=K,A.rectAreaLights.needsUpdate=K,A.hemisphereLights.needsUpdate=K}function si(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(A,K,ce){We.get(A.texture).__webglTexture=K,We.get(A.depthTexture).__webglTexture=ce;const te=We.get(A);te.__hasExternalTextures=!0,te.__autoAllocateDepthBuffer=ce===void 0,te.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),te.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,K){const ce=We.get(A);ce.__webglFramebuffer=K,ce.__useDefaultFramebuffer=K===void 0};const Yn=G.createFramebuffer();this.setRenderTarget=function(A,K=0,ce=0){B=A,z=K,I=ce;let te=!0,Q=null,Te=!1,De=!1;if(A){const Ve=We.get(A);if(Ve.__useDefaultFramebuffer!==void 0)Ye.bindFramebuffer(G.FRAMEBUFFER,null),te=!1;else if(Ve.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(Ve.__hasExternalTextures)L.rebindTextures(A,We.get(A.texture).__webglTexture,We.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const $e=A.depthTexture;if(Ve.__boundDepthTexture!==$e){if($e!==null&&We.has($e)&&(A.width!==$e.image.width||A.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const at=A.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(De=!0);const st=We.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(st[K])?Q=st[K][ce]:Q=st[K],Te=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?Q=We.get(A).__webglMultisampledFramebuffer:Array.isArray(st)?Q=st[ce]:Q=st,O.copy(A.viewport),Z.copy(A.scissor),Y=A.scissorTest}else O.copy(D).multiplyScalar(j).floor(),Z.copy(H).multiplyScalar(j).floor(),Y=q;if(ce!==0&&(Q=Yn),Ye.bindFramebuffer(G.FRAMEBUFFER,Q)&&te&&Ye.drawBuffers(A,Q),Ye.viewport(O),Ye.scissor(Z),Ye.setScissorTest(Y),Te){const Ve=We.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ve.__webglTexture,ce)}else if(De){const Ve=We.get(A.texture),at=K;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ve.__webglTexture,ce,at)}else if(A!==null&&ce!==0){const Ve=We.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ve.__webglTexture,ce)}R=-1},this.readRenderTargetPixels=function(A,K,ce,te,Q,Te,De){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=We.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(ke=ke[De]),ke){Ye.bindFramebuffer(G.FRAMEBUFFER,ke);try{const Ve=A.texture,at=Ve.format,st=Ve.type;if(!gt.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=A.width-te&&ce>=0&&ce<=A.height-Q&&G.readPixels(K,ce,te,Q,rt.convert(at),rt.convert(st),Te)}finally{const Ve=B!==null?We.get(B).__webglFramebuffer:null;Ye.bindFramebuffer(G.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(A,K,ce,te,Q,Te,De){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=We.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&De!==void 0&&(ke=ke[De]),ke){const Ve=A.texture,at=Ve.format,st=Ve.type;if(!gt.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=A.width-te&&ce>=0&&ce<=A.height-Q){Ye.bindFramebuffer(G.FRAMEBUFFER,ke);const $e=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,$e),G.bufferData(G.PIXEL_PACK_BUFFER,Te.byteLength,G.STREAM_READ),G.readPixels(K,ce,te,Q,rt.convert(at),rt.convert(st),0);const bt=B!==null?We.get(B).__webglFramebuffer:null;Ye.bindFramebuffer(G.FRAMEBUFFER,bt);const ht=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await d_(G,ht,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,$e),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Te),G.deleteBuffer($e),G.deleteSync(ht),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,K=null,ce=0){A.isTexture!==!0&&(Js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,A=arguments[1]);const te=Math.pow(2,-ce),Q=Math.floor(A.image.width*te),Te=Math.floor(A.image.height*te),De=K!==null?K.x:0,ke=K!==null?K.y:0;L.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,ce,0,0,De,ke,Q,Te),Ye.unbindTexture()};const Mi=G.createFramebuffer(),mo=G.createFramebuffer();this.copyTextureToTexture=function(A,K,ce=null,te=null,Q=0,Te=null){A.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture function signature has changed."),te=arguments[0]||null,A=arguments[1],K=arguments[2],Te=arguments[3]||0,ce=null),Te===null&&(Q!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=Q,Q=0):Te=0);let De,ke,Ve,at,st,$e,bt,ht,$t;const Vt=A.isCompressedTexture?A.mipmaps[Te]:A.image;if(ce!==null)De=ce.max.x-ce.min.x,ke=ce.max.y-ce.min.y,Ve=ce.isBox3?ce.max.z-ce.min.z:1,at=ce.min.x,st=ce.min.y,$e=ce.isBox3?ce.min.z:0;else{const an=Math.pow(2,-Q);De=Math.floor(Vt.width*an),ke=Math.floor(Vt.height*an),A.isDataArrayTexture?Ve=Vt.depth:A.isData3DTexture?Ve=Math.floor(Vt.depth*an):Ve=1,at=0,st=0,$e=0}te!==null?(bt=te.x,ht=te.y,$t=te.z):(bt=0,ht=0,$t=0);const Et=rt.convert(K.format),Ze=rt.convert(K.type);let qt;K.isData3DTexture?(L.setTexture3D(K,0),qt=G.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(L.setTexture2DArray(K,0),qt=G.TEXTURE_2D_ARRAY):(L.setTexture2D(K,0),qt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,K.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,K.unpackAlignment);const St=G.getParameter(G.UNPACK_ROW_LENGTH),xn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),ar=G.getParameter(G.UNPACK_SKIP_PIXELS),Tn=G.getParameter(G.UNPACK_SKIP_ROWS),Oi=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Vt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Vt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,at),G.pixelStorei(G.UNPACK_SKIP_ROWS,st),G.pixelStorei(G.UNPACK_SKIP_IMAGES,$e);const Ot=A.isDataArrayTexture||A.isData3DTexture,vn=K.isDataArrayTexture||K.isData3DTexture;if(A.isDepthTexture){const an=We.get(A),hn=We.get(K),on=We.get(an.__renderTarget),At=We.get(hn.__renderTarget);Ye.bindFramebuffer(G.READ_FRAMEBUFFER,on.__webglFramebuffer),Ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Ei=0;Ei<Ve;Ei++)Ot&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,We.get(A).__webglTexture,Q,$e+Ei),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,We.get(K).__webglTexture,Te,$t+Ei)),G.blitFramebuffer(at,st,De,ke,bt,ht,De,ke,G.DEPTH_BUFFER_BIT,G.NEAREST);Ye.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||We.has(A)){const an=We.get(A),hn=We.get(K);Ye.bindFramebuffer(G.READ_FRAMEBUFFER,Mi),Ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,mo);for(let on=0;on<Ve;on++)Ot?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,an.__webglTexture,Q,$e+on):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,an.__webglTexture,Q),vn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,hn.__webglTexture,Te,$t+on):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,hn.__webglTexture,Te),Q!==0?G.blitFramebuffer(at,st,De,ke,bt,ht,De,ke,G.COLOR_BUFFER_BIT,G.NEAREST):vn?G.copyTexSubImage3D(qt,Te,bt,ht,$t+on,at,st,De,ke):G.copyTexSubImage2D(qt,Te,bt,ht,at,st,De,ke);Ye.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ye.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else vn?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(qt,Te,bt,ht,$t,De,ke,Ve,Et,Ze,Vt.data):K.isCompressedArrayTexture?G.compressedTexSubImage3D(qt,Te,bt,ht,$t,De,ke,Ve,Et,Vt.data):G.texSubImage3D(qt,Te,bt,ht,$t,De,ke,Ve,Et,Ze,Vt):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Te,bt,ht,De,ke,Et,Ze,Vt.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Te,bt,ht,Vt.width,Vt.height,Et,Vt.data):G.texSubImage2D(G.TEXTURE_2D,Te,bt,ht,De,ke,Et,Ze,Vt);G.pixelStorei(G.UNPACK_ROW_LENGTH,St),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,xn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ar),G.pixelStorei(G.UNPACK_SKIP_ROWS,Tn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Oi),Te===0&&K.generateMipmaps&&G.generateMipmap(qt),Ye.unbindTexture()},this.copyTextureToTexture3D=function(A,K,ce=null,te=null,Q=0){return A.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ce=arguments[0]||null,te=arguments[1]||null,A=arguments[2],K=arguments[3],Q=arguments[4]||0),Js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,K,ce,te,Q)},this.initRenderTarget=function(A){We.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),Ye.unbindTexture()},this.resetState=function(){z=0,I=0,B=null,Ye.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorspace=Pt._getDrawingBufferColorSpace(e),n.unpackColorSpace=Pt._getUnpackColorSpace()}}const Lw=({className:s=""})=>{const e=ae.useRef(null),{isSolemnMode:n}=yi(),[r,o]=ae.useState(12),c=ae.useRef(.12),d=ae.useRef(.12),f=ae.useRef(n);return ae.useEffect(()=>{f.current=n},[n]),ae.useEffect(()=>{const p=e.current;if(!p)return;const g=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||window.innerWidth<768,v=new O_,y=new Wn(38,window.innerWidth/window.innerHeight,.1,100);y.position.set(0,4.4,7.6),y.lookAt(0,.2,0);const S=new Pw({alpha:!0,antialias:!g,powerPreference:"high-performance"});S.setSize(window.innerWidth,window.innerHeight),S.setPixelRatio(Math.min(window.devicePixelRatio,g?1.25:2)),p.innerHTML="",p.appendChild(S.domElement);const b=new q_(16774647,.95);v.add(b);const M=new $_(16771309,1.35);M.position.set(5,9,6),v.add(M);const w=new W_(15235728,1.25,20);w.position.set(-4,3,4),v.add(w);const _=new ea;v.add(_);const x=new Fl({color:2376750,roughness:.6,side:mi}),P=new Rf(.22,1.1,5);P.rotateX(Math.PI/2);for(let D=0;D<5;D++){const H=D/5*Math.PI*2,q=new Xn(P,x);q.position.set(Math.cos(H)*.45,-.35,Math.sin(H)*.45),q.rotation.y=H,q.rotation.x=.55,_.add(q)}const U=new Zl(.38,g?16:24,g?16:24),N=new Fl({color:13938487,roughness:.35,metalness:.3}),V=new Xn(U,N);V.scale.set(1,.65,1),V.position.y=.05,_.add(V);const z=g?16:26,I=new ic(.012,.012,.42,5),B=new Fl({color:15585403,roughness:.3});for(let D=0;D<z;D++){const H=D/z*Math.PI*2,q=new Xn(I,B);q.position.set(Math.cos(H)*.4,.22,Math.sin(H)*.4),q.rotation.z=Math.cos(H)*.32,q.rotation.x=Math.sin(H)*.32,_.add(q)}const R=[{count:5,scale:.72,color:13650024,minTilt:.12,maxTilt:.48,yOffset:.14,widthScale:.75},{count:7,scale:.94,color:14507387,minTilt:.2,maxTilt:.78,yOffset:.08,widthScale:.88},{count:9,scale:1.18,color:15235731,minTilt:.28,maxTilt:1.08,yOffset:.02,widthScale:1.02},{count:11,scale:1.42,color:15834544,minTilt:.36,maxTilt:1.34,yOffset:-.04,widthScale:1.18},{count:13,scale:1.66,color:16499405,minTilt:.45,maxTilt:1.55,yOffset:-.09,widthScale:1.32}],C=new Zl(.72,g?14:22,g?14:22);C.scale(.72,1.42,.18),C.translate(0,.82,0);const O=[];R.forEach((D,H)=>{const q=new Fl({color:D.color,roughness:.42,metalness:.04,side:mi});for(let k=0;k<D.count;k++){const J=k/D.count*Math.PI*2+H*.65,ge=new ea;ge.position.y=D.yOffset,ge.rotation.y=J;const xe=new Xn(C,q);xe.scale.set(D.scale*D.widthScale,D.scale,D.scale*.95),xe.rotation.z=(Math.random()-.5)*.12,ge.add(xe),_.add(ge),O.push({pivot:ge,petalMesh:xe,mat:q,baseColor:new yt(D.color),solemnColor:new yt(14541802),minTilt:D.minTilt,maxTilt:D.maxTilt,curlAngle:k%2===0?.08:-.08})}});const Z=g?40:80,Y=new Si,ue=new Float32Array(Z*3);for(let D=0;D<Z*3;D++)ue[D]=(Math.random()-.5)*13;Y.setAttribute("position",new _i(ue,3));const me=new ax({color:16098229,size:.065,transparent:!0,opacity:.55}),oe=new B_(Y,me);v.add(oe);const fe=()=>{const D=window.scrollY,H=Math.max(document.body.scrollHeight-window.innerHeight,1),k=.12+Math.min(Math.max(D/H,0),1)*.88;c.current=k,o(Math.round(k*100))};window.addEventListener("scroll",fe,{passive:!0}),fe();const j=()=>{!S||!y||(y.aspect=window.innerWidth/window.innerHeight,y.updateProjectionMatrix(),S.setSize(window.innerWidth,window.innerHeight))};window.addEventListener("resize",j);let pe;const se=()=>{pe=requestAnimationFrame(se),d.current+=(c.current-d.current)*.06;const D=d.current,H=Date.now()*35e-5;if(_){_.rotation.y=H+D*Math.PI*1.35,_.position.x=Math.sin(D*Math.PI*2)*1.05,_.position.y=Math.cos(D*Math.PI)*.32,_.rotation.z=Math.sin(H*2)*.07,_.rotation.x=.38-D*.22;const q=f.current;O.forEach(k=>{const J=k.minTilt+(k.maxTilt-k.minTilt)*D;k.petalMesh.rotation.x=J,k.petalMesh.rotation.y=k.curlAngle*D;const ge=q?k.solemnColor:k.baseColor;k.mat.color.lerp(ge,.05)}),q?(M.color.lerp(new yt(14477301),.05),w.color.lerp(new yt(9741240),.05)):(M.color.lerp(new yt(16771309),.05),w.color.lerp(new yt(15235728),.05))}oe&&(oe.rotation.y-=5e-4,oe.position.y=D*1.1),S.render(v,y)};return se(),()=>{cancelAnimationFrame(pe),window.removeEventListener("scroll",fe),window.removeEventListener("resize",j),U.dispose(),N.dispose(),I.dispose(),B.dispose(),C.dispose(),P.dispose(),x.dispose(),O.forEach(D=>D.mat.dispose()),Y.dispose(),me.dispose(),S.dispose(),p&&S.domElement&&p.removeChild(S.domElement)}},[]),l.jsx(l.Fragment,{children:l.jsx("div",{ref:e,"aria-hidden":"true",className:`fixed inset-0 w-screen h-screen z-0 pointer-events-none transition-filter duration-700 ${s}`})})},gg="/assets/logo%20velora-DJ-0Ma9P.jpeg",Ql=({size:s="md",variant:e="dark",showTagline:n=!1,className:r="",imgClassName:o=""})=>{const c=e==="light",d={sm:"h-14 sm:h-16 max-w-[190px]",md:"h-20 sm:h-24 md:h-28 max-w-[280px]",lg:"h-28 sm:h-32 md:h-36 max-w-[340px]",xl:"h-36 sm:h-44 md:h-48 max-w-[420px]"}[s];return l.jsxs("div",{className:`inline-flex flex-col items-center justify-center group cursor-pointer transition-transform duration-300 hover:scale-[1.02] select-none ${r}`,title:`${Dt.brand.name} - Atelier Floreale`,children:[c?l.jsx("div",{className:"relative flex items-center justify-center bg-[#FAF7F2] rounded-2xl p-2.5 sm:p-3 shadow-xl ring-1 ring-gold/50 hover:ring-gold transition-all duration-300",children:l.jsx("img",{src:gg,alt:"VELORA - Atelier Floreale",className:`${d} w-auto object-contain transition-all duration-300 group-hover:brightness-105 ${o}`,loading:"eager"})}):l.jsx("div",{className:"relative flex items-center justify-center",children:l.jsx("img",{src:gg,alt:"VELORA - Atelier Floreale",className:`${d} w-auto object-contain mix-blend-multiply contrast-[1.05] brightness-[0.98] drop-shadow-sm transition-all duration-300 group-hover:scale-[1.02] ${o}`,loading:"eager"})}),n&&l.jsx("span",{className:`text-[10px] uppercase tracking-[0.38em] font-bold mt-1 transition-colors ${c?"text-petal group-hover:text-gold":"text-clay group-hover:text-botanical-800"}`,children:Dt.brand.tagline})]})},$l={standard:{id:"standard",label:"Standard Bottega",announcementBar:"bg-botanical-950 text-stone-200 border-b border-white/10",announcementDot:"bg-emerald-400",announcementLink:"text-petal hover:text-white",navbarBg:"bg-cream/90 backdrop-blur-md border-b border-stone-300/50 py-2 sm:py-3",navbarScrolledBg:"bg-cream/95 backdrop-blur-xl shadow-md border-b border-stone-300/80 py-1.5 sm:py-2",navbarCartBtn:"bg-botanical-950 text-white hover:bg-clay",heroGlow:"from-botanical-100/20 via-transparent to-transparent",heroCard:"bg-cream/80 border-white/90",heroPill:"bg-botanical-950 text-petal",heroPillDot:"bg-pink-400",heroAccentText:"text-clay",heroPrimaryBtn:"bg-botanical-950 hover:bg-clay text-white",heroSeasonalTag:""},natale:{id:"natale",label:"Natale & Feste",announcementBar:"bg-gradient-to-r from-[#0B291E] via-[#133A2A] to-[#7A1C1C] text-amber-50 border-b border-amber-300/35",announcementDot:"bg-amber-300",announcementLink:"text-amber-200 hover:text-white",navbarBg:"bg-[#FAF6EE]/92 backdrop-blur-md border-b border-amber-300/60 py-2 sm:py-3",navbarScrolledBg:"bg-[#FAF6EE]/95 backdrop-blur-xl shadow-md border-b border-amber-400/60 py-1.5 sm:py-2",navbarCartBtn:"bg-[#133A2A] text-amber-50 hover:bg-[#8B2323]",heroGlow:"from-emerald-900/15 via-amber-200/15 to-rose-900/10",heroCard:"bg-[#FBF8F1]/88 border-amber-200/90",heroPill:"bg-[#133A2A] text-amber-200 border border-amber-300/40",heroPillDot:"bg-amber-300",heroAccentText:"text-[#8B2323]",heroPrimaryBtn:"bg-[#133A2A] hover:bg-[#8B2323] text-white",heroSeasonalTag:"🎄 Atmosfera Natale & Feste • Edizione Invernale VELORA"},san_valentino:{id:"san_valentino",label:"San Valentino",announcementBar:"bg-gradient-to-r from-[#4A0E1C] via-[#7A162E] to-[#9F1239] text-rose-50 border-b border-rose-300/30",announcementDot:"bg-rose-300",announcementLink:"text-rose-200 hover:text-white",navbarBg:"bg-[#FDF5F6]/92 backdrop-blur-md border-b border-rose-200/70 py-2 sm:py-3",navbarScrolledBg:"bg-[#FDF5F6]/95 backdrop-blur-xl shadow-md border-b border-rose-300/70 py-1.5 sm:py-2",navbarCartBtn:"bg-[#7A162E] text-white hover:bg-[#9F1239]",heroGlow:"from-rose-400/20 via-pink-200/15 to-transparent",heroCard:"bg-[#FFF8F8]/88 border-rose-200/90",heroPill:"bg-[#7A162E] text-rose-100 border border-rose-300/30",heroPillDot:"bg-rose-300",heroAccentText:"text-[#9F1239]",heroPrimaryBtn:"bg-[#7A162E] hover:bg-[#9F1239] text-white",heroSeasonalTag:"❤️ Speciale San Valentino • Rose & Bouquet d’Amore"},festa_della_mamma:{id:"festa_della_mamma",label:"Festa della Mamma",announcementBar:"bg-gradient-to-r from-[#4A1D3D] via-[#7E2B5B] to-[#B44B79] text-pink-50 border-b border-pink-200/30",announcementDot:"bg-pink-300",announcementLink:"text-pink-100 hover:text-white",navbarBg:"bg-[#FDF6FA]/92 backdrop-blur-md border-b border-pink-200/70 py-2 sm:py-3",navbarScrolledBg:"bg-[#FDF6FA]/95 backdrop-blur-xl shadow-md border-b border-pink-300/70 py-1.5 sm:py-2",navbarCartBtn:"bg-[#7E2B5B] text-white hover:bg-[#B44B79]",heroGlow:"from-pink-300/20 via-fuchsia-200/10 to-transparent",heroCard:"bg-[#FFF9FC]/88 border-pink-200/90",heroPill:"bg-[#7E2B5B] text-pink-100 border border-pink-200/30",heroPillDot:"bg-pink-300",heroAccentText:"text-[#B44B79]",heroPrimaryBtn:"bg-[#7E2B5B] hover:bg-[#B44B79] text-white",heroSeasonalTag:"🌸 Festa della Mamma • Peonie & Creazioni Floreali"},primavera:{id:"primavera",label:"Offerta Lampo / Primavera",announcementBar:"bg-gradient-to-r from-[#1E4430] via-[#92400E] to-[#C86D5B] text-amber-50 border-b border-amber-200/35",announcementDot:"bg-amber-300",announcementLink:"text-amber-100 hover:text-white",navbarBg:"bg-[#FDF9F0]/92 backdrop-blur-md border-b border-amber-200/70 py-2 sm:py-3",navbarScrolledBg:"bg-[#FDF9F0]/95 backdrop-blur-xl shadow-md border-b border-amber-300/70 py-1.5 sm:py-2",navbarCartBtn:"bg-[#92400E] text-white hover:bg-clay",heroGlow:"from-amber-300/20 via-emerald-200/15 to-transparent",heroCard:"bg-[#FFFBF4]/88 border-amber-200/90",heroPill:"bg-[#1E4430] text-amber-200 border border-amber-300/30",heroPillDot:"bg-amber-300",heroAccentText:"text-[#B45309]",heroPrimaryBtn:"bg-[#92400E] hover:bg-clay text-white",heroSeasonalTag:"⚡ Promo Speciale Attiva • Selezione Stagionale"}};function Df(s,e=!0){return!e||!s||!(s in $l)?$l.standard:$l[s]}/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dw=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),mx=(...s)=>s.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Iw={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uw=ae.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:o="",children:c,iconNode:d,...f},p)=>ae.createElement("svg",{ref:p,...Iw,width:e,height:e,stroke:s,strokeWidth:r?Number(n)*24/Number(e):n,className:mx("lucide",o),...f},[...d.map(([g,v])=>ae.createElement(g,v)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nt=(s,e)=>{const n=ae.forwardRef(({className:r,...o},c)=>ae.createElement(Uw,{ref:c,iconNode:e,className:mx(`lucide-${Dw(s)}`,r),...o}));return n.displayName=`${s}`,n};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kw=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Fw=nt("ArrowLeft",kw);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ow=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],gx=nt("ArrowRight",Ow);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zw=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],jw=nt("Calendar",zw);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bw=[["path",{d:"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",key:"1tc9qg"}],["circle",{cx:"12",cy:"13",r:"3",key:"1vg3eu"}]],xg=nt("Camera",Bw);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vw=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],If=nt("Check",Vw);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hw=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Gw=nt("ChevronDown",Hw);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ww=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Xw=nt("ChevronLeft",Ww);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $w=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],qw=nt("ChevronRight",$w);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yw=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],Kw=nt("ChevronUp",Yw);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zw=[["path",{d:"M10 9h4",key:"u4k05v"}],["path",{d:"M12 7v5",key:"ma6bk"}],["path",{d:"M14 22v-4a2 2 0 0 0-4 0v4",key:"1pdhuj"}],["path",{d:"M18 22V5.618a1 1 0 0 0-.553-.894l-4.553-2.277a2 2 0 0 0-1.788 0L6.553 4.724A1 1 0 0 0 6 5.618V22",key:"1rkokr"}],["path",{d:"m18 7 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.618a1 1 0 0 1 .553-.894L6 7",key:"1w6esw"}]],Qw=nt("Church",Zw);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jw=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]],Li=nt("CircleAlert",Jw);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eM=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]],xx=nt("CircleCheckBig",eM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Dr=nt("CircleCheck",tM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nM=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],oo=nt("Clock",nM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iM=[["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",key:"1b0p4s"}]],rM=nt("DollarSign",iM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sM=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],Jl=nt("ExternalLink",sM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aM=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]],pa=nt("Flame",aM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oM=[["rect",{x:"3",y:"8",width:"18",height:"4",rx:"1",key:"bkv52"}],["path",{d:"M12 8v13",key:"1c76mn"}],["path",{d:"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7",key:"6wjy6b"}],["path",{d:"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",key:"1ihvrl"}]],lM=nt("Gift",oM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cM=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}],["path",{d:"M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66",key:"4oyue0"}],["path",{d:"m18 15-2-2",key:"60u0ii"}],["path",{d:"m15 18-2-2",key:"6p76be"}]],uM=nt("HeartHandshake",cM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dM=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]],vx=nt("Heart",dM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fM=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]],hM=nt("Image",fM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pM=[["path",{d:"m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4",key:"g0fldk"}],["path",{d:"m21 2-9.6 9.6",key:"1j0ho8"}],["circle",{cx:"7.5",cy:"15.5",r:"5.5",key:"yqb3hr"}]],mM=nt("Key",pM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gM=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",key:"nnexq3"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",key:"mt58a7"}]],xM=nt("Leaf",gM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vM=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],mf=nt("Lock",vM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _M=[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]],yM=nt("LogOut",_M);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SM=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],ma=nt("MapPin",SM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bM=[["path",{d:"m3 11 18-5v12L3 14v-3z",key:"n962bs"}],["path",{d:"M11.6 16.8a3 3 0 1 1-5.8-1.6",key:"1yl0tm"}]],_x=nt("Megaphone",bM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wM=[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]],MM=nt("Menu",wM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EM=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]],ac=nt("MessageCircle",EM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TM=[["path",{d:"M5 12h14",key:"1ays0h"}]],CM=nt("Minus",TM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AM=[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]],sa=nt("Navigation",AM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NM=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]],yx=nt("Package",NM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RM=[["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",key:"12rzf8"}]],PM=nt("Palette",RM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LM=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}]],vg=nt("Pen",LM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DM=[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]],IM=nt("Phone",DM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UM=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],gf=nt("Plus",UM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kM=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],nr=nt("RefreshCw",kM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FM=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],OM=nt("Save",FM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zM=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],jM=nt("Search",zM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BM=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],VM=nt("Send",BM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],GM=nt("ShieldCheck",HM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WM=[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",key:"hou9p0"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}]],aa=nt("ShoppingBag",WM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XM=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],ya=nt("Sparkles",XM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $M=[["path",{d:"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7",key:"ztvudi"}],["path",{d:"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8",key:"1b2hhj"}],["path",{d:"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4",key:"2ebpfo"}],["path",{d:"M2 7h20",key:"1fcdvo"}],["path",{d:"M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7",key:"6c3vgh"}]],qM=nt("Store",$M);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YM=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],KM=nt("Sun",YM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]],xf=nt("Tag",ZM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QM=[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]],ec=nt("Trash2",QM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JM=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],eE=nt("TriangleAlert",JM);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tE=[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",key:"wrbu53"}],["path",{d:"M15 18H9",key:"1lyqi6"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",key:"lysw3i"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}]],vf=nt("Truck",tE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nE=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]],_g=nt("Upload",nE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iE=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]],rE=nt("UserCheck",iE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sE=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],hs=nt("X",sE),aE=({onNavigateToAdmin:s})=>{const{itemCount:e,setIsCartOpen:n}=lo(),{announcement:r}=yi(),[o,c]=ae.useState(!1),[d,f]=ae.useState(!1),p=Df(r.specialEvent,r.active);ae.useEffect(()=>{const v=()=>{c(window.scrollY>20)};return window.addEventListener("scroll",v,{passive:!0}),()=>window.removeEventListener("scroll",v)},[]);const g=v=>{f(!1);const y=document.getElementById(v);y&&y.scrollIntoView({behavior:"smooth"})};return l.jsxs(l.Fragment,{children:[r.active&&l.jsx("div",{className:`relative z-50 text-xs py-2 px-4 select-none transition-colors duration-500 ${p.announcementBar}`,children:l.jsxs("div",{className:"max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2",children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx("span",{className:`w-2 h-2 rounded-full animate-ping ${p.announcementDot}`}),l.jsxs("span",{className:"text-[11px] sm:text-xs",children:[l.jsx("strong",{children:r.badge})," ",r.message]})]}),l.jsxs("div",{className:"hidden md:flex items-center gap-4 text-[11px] opacity-90",children:[l.jsx("span",{children:r.secondaryNotice}),l.jsx("span",{children:"•"}),l.jsx("button",{onClick:()=>g("bottega-mappa"),className:`underline font-semibold transition-colors flex items-center gap-1 ${p.announcementLink}`,children:l.jsx("span",{children:"Vieni in bottega →"})})]})]})}),l.jsxs("header",{className:`sticky top-0 z-40 transition-all duration-500 ${o?p.navbarScrolledBg:p.navbarBg}`,children:[l.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 relative flex items-center justify-between min-h-[64px] sm:min-h-[80px] md:min-h-[92px]",children:[l.jsx("div",{className:"flex items-center lg:hidden z-30",children:l.jsx("button",{onClick:()=>f(!d),className:"p-2 -ml-2 rounded-full text-botanical-950 hover:bg-stone-200/60 focus:outline-none","aria-label":"Apri Menu Navigazione",children:d?l.jsx(hs,{className:"w-6 h-6"}):l.jsx(MM,{className:"w-6 h-6"})})}),l.jsxs("nav",{className:"hidden lg:flex items-center gap-5 xl:gap-7 text-xs font-bold uppercase tracking-[0.16em] text-stone-700 flex-1 justify-start z-10 pr-24 xl:pr-32",children:[l.jsx("button",{onClick:()=>g("hero-parallax"),className:"hover:text-clay transition-colors uppercase tracking-wider",children:"Atelier"}),l.jsx("button",{onClick:()=>g("catalogo-3d"),className:"hover:text-clay transition-colors uppercase tracking-wider",children:"Creazioni"}),l.jsx("button",{onClick:()=>g("apple-carousel-sec"),className:"hover:text-clay transition-colors uppercase tracking-wider",children:"Collezioni"}),l.jsx("button",{onClick:()=>g("bottega-mappa"),className:"hover:text-clay transition-colors uppercase tracking-wider flex items-center gap-1",children:l.jsx("span",{children:"Bottega & Consegne"})}),l.jsxs("button",{onClick:()=>g("arte-funebre"),className:"text-stone-500 hover:text-stone-950 transition-colors flex items-center gap-1.5 uppercase tracking-wider",children:[l.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-stone-500"})," Arte Funebre"]})]}),l.jsx("div",{onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),className:"absolute left-1/2 -translate-x-1/2 flex items-center justify-center z-20 cursor-pointer transition-transform duration-300 hover:scale-105",title:"VELORA - Torna a inizio pagina",children:l.jsx(Ql,{size:o?"sm":"md",variant:"dark"})}),l.jsxs("div",{className:"flex items-center justify-end gap-2 sm:gap-3 flex-1 z-30 pl-24 xl:pl-32",children:[l.jsxs("button",{onClick:()=>g("bottega-mappa"),className:"hidden xl:inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-full bg-white/90 border border-stone-300 text-botanical-900 hover:bg-botanical-900 hover:text-white transition-all shadow-sm group",title:"Vedi Bottega e indicazioni a Tor Lupara",children:[l.jsx(ma,{className:"w-3.5 h-3.5 text-clay group-hover:text-petal transition-colors"}),l.jsx("span",{children:"Tor Lupara • Tutta Roma"})]}),l.jsxs("button",{onClick:()=>{s?s():window.location.hash="admin"},className:"p-2 sm:px-3 sm:py-2 rounded-full text-stone-600 hover:text-botanical-950 hover:bg-stone-200/50 transition-colors text-xs font-semibold flex items-center gap-1.5",title:"Dashboard Proprietario","aria-label":"Area Riservata Bottega",children:[l.jsx(mf,{className:"w-3.5 h-3.5 text-stone-500"}),l.jsx("span",{className:"hidden xl:inline text-[11px] uppercase tracking-wider font-bold",children:"Admin"})]}),l.jsxs("button",{onClick:()=>n(!0),className:`relative flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full transition-all shadow-lg active:scale-95 group ${p.navbarCartBtn}`,"aria-label":"Apri Carrello",children:[l.jsx(aa,{className:"w-4 h-4 group-hover:scale-110 transition-transform"}),l.jsx("span",{className:"text-xs font-semibold hidden md:inline",children:"Carrello"}),l.jsx("span",{className:"bg-clay group-hover:bg-botanical-950 text-white text-[11px] font-bold px-2 py-0.5 rounded-full transition-all animate-in zoom-in",children:e},e)]})]})]}),d&&l.jsx("div",{className:"lg:hidden bg-cream/95 backdrop-blur-2xl border-t border-stone-300/80 px-6 py-6 animate-in slide-in-from-top-4 duration-200 shadow-2xl",children:l.jsxs("nav",{className:"flex flex-col gap-4 text-sm font-bold uppercase tracking-wider text-botanical-950",children:[l.jsx("button",{onClick:()=>g("hero-parallax"),className:"text-left py-2 border-b border-stone-200 hover:text-clay",children:"Atelier Botanico"}),l.jsx("button",{onClick:()=>g("catalogo-3d"),className:"text-left py-2 border-b border-stone-200 hover:text-clay",children:"Creazioni & Bouquet"}),l.jsx("button",{onClick:()=>g("apple-carousel-sec"),className:"text-left py-2 border-b border-stone-200 hover:text-clay",children:"Le Nostre Collezioni"}),l.jsxs("button",{onClick:()=>g("bottega-mappa"),className:"text-left py-2 border-b border-stone-200 hover:text-clay flex items-center justify-between",children:[l.jsx("span",{children:"Bottega & Consegne a Roma"}),l.jsx("span",{className:"text-[10px] bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-full",children:"Tor Lupara"})]}),l.jsxs("button",{onClick:()=>g("arte-funebre"),className:"text-left py-2 border-b border-stone-200 text-stone-600 hover:text-botanical-950 flex items-center gap-2",children:[l.jsx("span",{className:"w-2 h-2 rounded-full bg-stone-500"}),l.jsx("span",{children:"Arte Funebre & Nastro Oro"})]}),l.jsxs("button",{onClick:()=>{f(!1),s?s():window.location.hash="admin"},className:"text-left py-2 border-b border-stone-200 text-clay hover:text-botanical-950 flex items-center justify-between",children:[l.jsxs("span",{className:"flex items-center gap-2",children:[l.jsx(mf,{className:"w-4 h-4"}),l.jsx("span",{children:"Area Riservata Bottega"})]}),l.jsx("span",{className:"text-[10px] bg-clay/10 text-clay px-2 py-0.5 rounded-full font-bold",children:"Admin"})]}),l.jsx("div",{className:"pt-2 flex flex-col gap-2",children:l.jsxs("a",{href:Dt.storeLocation.directionsUrl,target:"_blank",rel:"noopener noreferrer",className:"text-center py-3 bg-botanical-950 text-white rounded-xl text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2",children:[l.jsx(sa,{className:"w-3.5 h-3.5 text-petal"}),l.jsx("span",{children:"Naviga a Via Nomentana 38"})]})})]})})]})]})},oE=()=>{const{allProducts:s,activePromo:e,announcement:n}=yi(),{addToCart:r}=lo(),[o,c]=ae.useState(0),d=Df(n.specialEvent,n.active);ae.useEffect(()=>{const N=()=>{c(window.scrollY)};return window.addEventListener("scroll",N,{passive:!0}),()=>window.removeEventListener("scroll",N)},[]);const f=Math.min(o/850,1),p=22-f*22,g=-14+f*14,v=-50+f*50,y=.92+f*.08,S=-260+o*.42,b=-80-o*.42,M=-320+o*.28,w=ae.useMemo(()=>s.length===0?[]:[...s,...s.slice(0,3)],[s]),_=ae.useMemo(()=>s.length===0?[]:[...s.slice().reverse(),...s.slice(1,4)],[s]),x=ae.useMemo(()=>s.length===0?[]:[...s.slice(2),...s.slice(0,4)],[s]),P=N=>{const V=document.getElementById(N);V&&V.scrollIntoView({behavior:"smooth"})},U=(N,V)=>l.jsxs("div",{onClick:()=>r(N),className:"parallax-card group relative w-72 sm:w-80 h-52 sm:h-60 rounded-3xl overflow-hidden shadow-2xl border-2 border-white/85 cursor-pointer shrink-0 bg-botanical-950 transition-all duration-300 hover:scale-105 select-none",children:[l.jsx("img",{src:N.img,alt:N.name,className:"w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 pointer-events-none",loading:"lazy"}),l.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"}),l.jsxs("div",{className:"absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none",children:[l.jsx("span",{className:"bg-white/95 text-botanical-950 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-md backdrop-blur-sm",children:N.badge}),N.isPromo&&l.jsxs("span",{className:"bg-clay text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow flex items-center gap-1",children:[l.jsx(pa,{className:"w-3 h-3 fill-white"})," -",N.promoDiscountPct||15,"%"]})]}),l.jsxs("div",{className:"absolute bottom-4 left-4 right-4 flex items-end justify-between text-white pointer-events-none",children:[l.jsxs("div",{className:"min-w-0 pr-2",children:[l.jsx("p",{className:"font-serif text-lg sm:text-xl font-semibold leading-tight truncate",children:N.name}),l.jsxs("div",{className:"flex items-baseline gap-2 mt-0.5",children:[l.jsxs("span",{className:"text-xs text-petal font-bold",children:[N.price,",00 €"]}),N.originalPrice&&N.originalPrice>N.price&&l.jsxs("span",{className:"text-[10px] text-stone-400 line-through",children:[N.originalPrice,",00 €"]})]})]}),l.jsxs("button",{type:"button",className:"pointer-events-auto px-3.5 py-1.5 rounded-full bg-clay text-white text-[11px] font-bold shadow-lg group-hover:bg-white group-hover:text-botanical-950 transition-colors flex items-center gap-1.5 shrink-0",children:[l.jsx(aa,{className:"w-3 h-3"}),l.jsx("span",{children:"+ Carrello"})]})]})]},`${N.id}-${V}`);return l.jsxs("section",{id:"hero-parallax",className:"relative z-10 hero-parallax-stage min-h-[145vh] sm:min-h-[160vh] pt-8 sm:pt-12 pb-24 overflow-hidden",style:{perspective:"1500px",transformStyle:"preserve-3d"},children:[l.jsx("div",{"aria-hidden":"true",className:`pointer-events-none absolute inset-x-0 top-0 h-[75vh] bg-gradient-to-b ${d.heroGlow} transition-colors duration-700`}),l.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 relative z-20 pointer-events-none",children:[e&&l.jsxs("div",{className:"mb-4 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-clay via-rose-600 to-amber-600 text-white text-xs font-semibold shadow-xl pointer-events-auto animate-pulse",children:[l.jsx(pa,{className:"w-4 h-4 fill-white"}),l.jsxs("span",{children:[l.jsxs("strong",{children:[e.badgeText,":"]})," ",e.bannerNotice]})]}),l.jsxs("div",{className:`max-w-3xl backdrop-blur-xl p-6 sm:p-10 rounded-[2.5rem] border shadow-2xl pointer-events-auto transition-colors duration-500 ${d.heroCard}`,children:[l.jsxs("div",{className:`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-5 transition-colors duration-500 ${d.heroPill}`,children:[l.jsx("span",{className:`w-2 h-2 rounded-full animate-ping ${d.heroPillDot}`}),l.jsx("span",{children:d.heroSeasonalTag||"Atelier Botanico • Fiori freschi d'autore con consegna espressa a Roma"})]}),l.jsxs("h1",{className:"font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.0] text-botanical-950 font-semibold tracking-tight",children:["L'arte dei fiori che ",l.jsx("span",{className:`italic font-normal transition-colors duration-500 ${d.heroAccentText}`,children:"prende vita"}),"."]}),l.jsxs("p",{className:"mt-5 text-stone-700 text-sm sm:text-base lg:text-lg leading-relaxed",children:["Benvenuti nell'atelier botanico di ",l.jsx("strong",{children:Dt.brand.name})," a Tor Lupara. Mazzi sartoriali freschi di giornata, piante d'arredo in terracotta e composizioni di prestigio, recapitati con cura e idratazione garantita in ",l.jsx("strong",{children:"tutta Roma"}),"."]}),l.jsxs("div",{className:"mt-8 flex flex-wrap items-center gap-3.5",children:[l.jsxs("button",{onClick:()=>P("catalogo-3d"),className:`px-7 py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-xl hover:scale-105 flex items-center gap-2 ${d.heroPrimaryBtn}`,children:[l.jsx("span",{children:"Esplora le Creazioni"}),l.jsx(gx,{className:"w-4 h-4"})]}),l.jsx("button",{onClick:()=>P("apple-carousel-sec"),className:"px-6 py-4 bg-white/90 hover:bg-white text-botanical-950 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider border border-stone-300 transition-all shadow-sm",children:"Le Collezioni"})]})]})]}),l.jsxs("div",{id:"hero-3d-plane",className:"relative z-10 -mt-10 sm:-mt-16 space-y-6 sm:space-y-8 py-6 pointer-events-auto",style:{transformStyle:"preserve-3d",transform:`rotateX(${p.toFixed(2)}deg) rotateZ(${g.toFixed(2)}deg) translateY(${v.toFixed(1)}px) scale(${y.toFixed(3)})`,willChange:"transform"},children:[l.jsx("div",{className:"parallax-track flex gap-5 sm:gap-6 px-4 w-max",style:{transform:`translate3d(${S.toFixed(1)}px, 0, 0)`,willChange:"transform"},children:w.map((N,V)=>U(N,V))}),l.jsx("div",{className:"parallax-track flex gap-5 sm:gap-6 px-4 w-max",style:{transform:`translate3d(${b.toFixed(1)}px, 0, 0)`,willChange:"transform"},children:_.map((N,V)=>U(N,V))}),l.jsx("div",{className:"parallax-track flex gap-5 sm:gap-6 px-4 w-max",style:{transform:`translate3d(${M.toFixed(1)}px, 0, 0)`,willChange:"transform"},children:x.map((N,V)=>U(N,V))})]})]})};async function lE(s){var d;const e="kah2quoa",n="velora_catalog";if(!s)throw new Error("Nessun file selezionato per il caricamento.");if(!s.type.startsWith("image/"))throw new Error("Il file selezionato non è un'immagine valida (formati supportati: JPG, PNG, WebP, GIF).");const r=10*1024*1024;if(s.size>r)throw new Error("L'immagine supera la dimensione massima consentita di 10MB.");const o=`https://api.cloudinary.com/v1_1/${e}/image/upload`,c=new FormData;c.append("file",s),c.append("upload_preset",n),c.append("folder","velora_catalog");try{const f=await fetch(o,{method:"POST",body:c}),p=await f.json();if(!f.ok||p.error){const g=((d=p.error)==null?void 0:d.message)||`Errore HTTP ${f.status}: Impossibile caricare l'immagine su Cloudinary.`;throw new Error(g)}if(!p.secure_url)throw new Error("Cloudinary non ha restituito un URL sicuro valido.");return p.secure_url}catch(f){throw f instanceof Error?f:new Error("Si è verificato un errore imprevisto durante l'upload dell'immagine.")}}function ga(s,e=800){if(!s||typeof s!="string")return"";if(!(s.includes("cloudinary.com")&&s.includes("/image/upload/"))||s.includes("/image/upload/f_auto")||s.includes("/image/upload/w_"))return s;const r=`f_auto,q_auto,w_${e},c_limit`;return s.replace("/image/upload/",`/image/upload/${r}/`)}function cE(s){return typeof s=="string"&&s.includes("cloudinary.com")}const Sx=({title:s,subtitle:e,tone:n="light",className:r=""})=>{const o=n==="dark";return l.jsxs("div",{role:"status","aria-live":"polite",className:`flex flex-col items-center justify-center text-center gap-4 ${r}`,children:[l.jsxs("div",{className:"relative w-16 h-16",children:[l.jsx("span",{className:`absolute inset-0 rounded-full border-2 ${o?"border-white/15":"border-botanical-900/15"}`}),l.jsx("span",{className:"absolute inset-0 rounded-full border-2 border-transparent border-t-clay border-r-gold animate-spin"}),l.jsx("span",{className:"absolute inset-3 rounded-full border border-transparent border-b-botanical-700 animate-spin",style:{animationDirection:"reverse",animationDuration:"1.6s"}}),l.jsx(xM,{className:`absolute inset-0 m-auto w-6 h-6 animate-pulse ${o?"text-petal":"text-botanical-900"}`})]}),s&&l.jsx("p",{className:`font-serif text-2xl sm:text-3xl font-semibold ${o?"text-white":"text-botanical-950"}`,children:s}),e&&l.jsx("p",{className:`text-xs max-w-md mx-auto ${o?"text-stone-300":"text-stone-500"}`,children:e})]})},Qs=5,uE=()=>{const{products:s,allProducts:e,categories:n,isLoading:r,catalogError:o,refreshCatalog:c,activeCategory:d,filterByCategory:f}=yi(),{addToCart:p}=lo(),[g,v]=ae.useState(Qs);ae.useEffect(()=>{v(Qs)},[d]);const y=e.filter(w=>w.isPromo).length,S=[{id:"all",label:`Tutti (${e.length})`},...n.map(w=>({id:w.id,label:`${w.label} (${e.filter(_=>_.category===w.id).length})`})),{id:"promo",label:`In Offerta 🔥 (${y})`}],b=s.slice(0,g),M=Math.max(0,s.length-b.length);return l.jsx("section",{id:"catalogo-3d",className:"relative z-10 py-24 section-glass-light border-y border-stone-200/80",children:l.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6",children:[l.jsxs("div",{className:"flex flex-col lg:flex-row lg:items-end justify-between mb-12 sm:mb-14 gap-6",children:[l.jsxs("div",{children:[l.jsx("span",{className:"text-xs uppercase tracking-[0.28em] text-clay font-bold",children:"Creazioni Botaniche d'Autore"}),l.jsx("h2",{className:"font-serif text-4xl sm:text-5xl lg:text-6xl text-botanical-950 mt-1 font-semibold",children:"Bouquet, Piante e Composizioni."}),l.jsx("p",{className:"text-stone-600 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed",children:"Ogni creazione viene confezionata a mano dai nostri mastri fioristi con fiori recisi freschissimi di giornata e recapitata con riserva d'acqua in tutta Roma."})]}),l.jsx("div",{className:"flex flex-wrap gap-2",children:S.map(w=>{const _=d===w.id;return l.jsx("button",{onClick:()=>f(w.id),className:`px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-sm ${_?"bg-botanical-950 text-white shadow-md scale-105":"bg-white/90 text-stone-700 border border-stone-300 hover:border-botanical-900 hover:text-botanical-900"}`,children:w.label},w.id)})})]}),r&&l.jsx("div",{className:"py-20 bg-white/75 rounded-3xl border border-stone-200 p-8 shadow-sm",children:l.jsx(Sx,{title:"Stiamo preparando il catalogo botanico...",subtitle:"Connessione al database di VELORA in corso. Se il server si sta riattivando, potrebbero volerci alcuni secondi."})}),!r&&o&&l.jsxs("div",{className:"text-center py-16 bg-rose-50/90 rounded-3xl border border-rose-200 p-8 shadow-sm space-y-4",children:[l.jsx(Li,{className:"w-10 h-10 text-rose-600 mx-auto"}),l.jsx("p",{className:"font-serif text-2xl sm:text-3xl text-rose-950 font-semibold",children:"Connessione al catalogo temporaneamente non disponibile"}),l.jsx("p",{className:"text-xs text-rose-800 max-w-lg mx-auto",children:o}),l.jsxs("button",{type:"button",onClick:c,className:"mt-2 px-6 py-3 rounded-full bg-botanical-950 hover:bg-clay text-white text-xs font-bold uppercase tracking-wider transition-all inline-flex items-center gap-2 shadow-md",children:[l.jsx(nr,{className:"w-4 h-4"}),l.jsx("span",{children:"Riprova Caricamento"})]})]}),!r&&!o&&s.length>0&&l.jsxs(l.Fragment,{children:[l.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10",children:b.map(w=>l.jsx(dE,{product:w,onAddToCart:()=>p(w)},w.id))}),s.length>Qs&&l.jsxs("div",{className:"mt-12 flex flex-col items-center gap-3 text-center",children:[l.jsxs("p",{className:"text-xs font-medium text-stone-500",children:["Visualizzati ",l.jsx("strong",{children:b.length})," di"," ",l.jsx("strong",{children:s.length})," articoli in questa categoria"]}),l.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3",children:[M>0&&l.jsxs("button",{type:"button",onClick:()=>v(w=>w+Qs),className:"px-7 py-3.5 rounded-full bg-botanical-950 hover:bg-clay text-white text-xs font-bold uppercase tracking-wider shadow-lg transition-all active:scale-95 flex items-center gap-2",children:[l.jsxs("span",{children:["Mostra altri (",M," rimanenti)"]}),l.jsx(Gw,{className:"w-4 h-4"})]}),g>Qs&&l.jsxs("button",{type:"button",onClick:()=>v(Qs),className:"px-6 py-3.5 rounded-full bg-white hover:bg-stone-100 text-botanical-950 border border-stone-300 text-xs font-bold uppercase tracking-wider shadow-sm transition-all active:scale-95 flex items-center gap-2",children:[l.jsx("span",{children:"Mostra meno"}),l.jsx(Kw,{className:"w-4 h-4"})]})]})]})]}),!r&&!o&&s.length===0&&l.jsxs("div",{className:"text-center py-16 bg-white/60 rounded-3xl border border-stone-200 p-8",children:[l.jsx("p",{className:"font-serif text-2xl text-botanical-950 font-semibold",children:d==="all"?"Catalogo in aggiornamento":"Nessun prodotto trovato in questa categoria."}),d==="all"&&l.jsx("p",{className:"text-xs text-stone-500 mt-2",children:"Le nuove creazioni della nostra bottega arriveranno a breve."}),d!=="all"&&l.jsxs(l.Fragment,{children:[l.jsx("p",{className:"text-xs text-stone-500 mt-2",children:`Torna a "Tutti" per esplorare l'intero catalogo botanico.`}),l.jsx("button",{onClick:()=>f("all"),className:"mt-4 px-6 py-2.5 rounded-full bg-botanical-950 text-white text-xs font-bold uppercase tracking-wider",children:"Mostra Tutto il Catalogo"})]})]})]})})},dE=({product:s,onAddToCart:e})=>{const n=ae.useRef(null),r=ae.useRef(null),o=s.stockQuantity===0,c=f=>{const p=n.current;if(!p)return;const g=p.getBoundingClientRect(),v=f.clientX-g.left,y=f.clientY-g.top,S=g.width/2,b=g.height/2,M=(y-b)/b*-14,w=(v-S)/S*14;p.style.transform=`rotateX(${M.toFixed(2)}deg) rotateY(${w.toFixed(2)}deg)`;const _=r.current;if(_){const x=v/g.width*100,P=y/g.height*100;_.style.background=`radial-gradient(circle at ${x}% ${P}%, rgba(255,255,255,0.7), transparent 60%)`,_.style.opacity="1"}},d=()=>{const f=n.current;f&&(f.style.transform="rotateX(0deg) rotateY(0deg)",r.current&&(r.current.style.opacity="0"))};return l.jsx("div",{className:"tilt-card-scene",children:l.jsxs("div",{ref:n,onMouseMove:c,onMouseLeave:d,className:"tilt-card-body relative bg-white/95 rounded-[2rem] p-6 sm:p-7 border border-stone-200/90 shadow-xl flex flex-col justify-between h-full transition-shadow duration-300 select-none",children:[l.jsx("div",{ref:r,className:"tilt-glare"}),l.jsxs("div",{children:[l.jsxs("div",{className:"flex items-center justify-between mb-3 z-layer-badge",children:[l.jsx("span",{className:"px-3.5 py-1 rounded-full bg-botanical-950 text-petal text-[11px] font-bold uppercase tracking-wider shadow-md",children:s.badge}),o?l.jsxs("span",{className:"text-[11px] font-bold text-rose-700 bg-rose-50 px-3 py-0.5 rounded-full border border-rose-200 flex items-center gap-1",children:[l.jsx(Li,{className:"w-3 h-3"})," Esaurito"]}):s.isPromo?l.jsxs("span",{className:"text-[11px] font-bold text-amber-900 bg-amber-100 px-3 py-0.5 rounded-full border border-amber-300 flex items-center gap-1",children:[l.jsx(pa,{className:"w-3 h-3 text-clay fill-clay"})," -",s.promoDiscountPct,"% Offerta"]}):l.jsxs("span",{className:"text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1",children:[l.jsx(xx,{className:"w-3 h-3"})," Consegna a Roma"]})]}),l.jsxs("div",{className:"relative h-64 rounded-2xl overflow-hidden my-3 z-layer-image bg-stone-100 border-2 border-white shadow-inner",children:[l.jsx("img",{src:ga(s.imageUrl||s.img,700),alt:s.name,className:`w-full h-full object-cover pointer-events-none transition-transform duration-700 ${o?"grayscale opacity-60":"hover:scale-105"}`,loading:"lazy"}),o&&l.jsx("div",{className:"absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center",children:l.jsx("span",{className:"px-4 py-2 rounded-full bg-black/80 text-white text-xs font-bold tracking-widest uppercase",children:"Momentaneamente Esaurito"})})]}),l.jsxs("div",{className:"mt-5 flex items-baseline justify-between z-layer-title gap-2",children:[l.jsx("h3",{className:"font-serif text-2xl sm:text-3xl text-botanical-950 font-semibold leading-tight",children:s.name}),l.jsxs("div",{className:"text-right shrink-0",children:[l.jsxs("span",{className:"text-xl sm:text-2xl font-bold text-clay",children:[s.price,",00 €"]}),s.originalPrice&&s.originalPrice>s.price&&l.jsxs("span",{className:"block text-xs text-stone-400 line-through",children:[s.originalPrice,",00 €"]})]})]}),l.jsx("p",{className:"text-xs text-stone-600 mt-2 leading-relaxed z-layer-desc",children:s.desc}),s.dimensions&&l.jsxs("p",{className:"text-[11px] text-stone-400 mt-1 italic font-serif",children:["✦ ",s.dimensions]})]}),l.jsx("div",{className:"pt-6 mt-5 border-t border-stone-200/70 z-layer-btn",children:l.jsxs("button",{type:"button",disabled:o,onClick:e,className:`w-full py-3.5 px-5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 ${o?"bg-stone-300 text-stone-500 cursor-not-allowed shadow-none":"bg-botanical-950 hover:bg-clay text-white active:scale-95"}`,children:[l.jsx(aa,{className:"w-4 h-4"}),l.jsx("span",{children:o?"Esaurito in Bottega":"+ Aggiungi al Carrello"})]})})]})})},fE=()=>{const s=ae.useRef(null),[e,n]=ae.useState([]),[r,o]=ae.useState(!0),[c,d]=ae.useState(null);ae.useEffect(()=>{let v=!1;return Sf().then(y=>{v||n(y)}).catch(y=>console.warn("Could not load Le Quattro Anime from MongoDB:",y)).finally(()=>{v||o(!1)}),()=>{v=!0}},[]);const f=v=>{const y=s.current;if(!y)return;const S=v==="left"?-380:380;y.scrollBy({left:S,behavior:"smooth"})},p=()=>{const v=s.current;if(!v)return;const y=v.querySelectorAll(".apple-card-item"),S=v.getBoundingClientRect(),b=S.left+S.width/2;y.forEach(M=>{const w=M.getBoundingClientRect(),x=(w.left+w.width/2-b)/S.width,P=M.querySelector(".apple-parallax-img");P&&(P.style.transform=`translateX(${(x*25).toFixed(1)}px) scale(1.06)`)})},g=()=>{d(null);const v=document.getElementById("catalogo-3d");v&&v.scrollIntoView({behavior:"smooth"})};return!r&&e.length===0?null:l.jsxs(l.Fragment,{children:[l.jsxs("section",{id:"apple-carousel-sec",className:"relative z-10 py-24 section-glass-dark text-white border-b border-white/10 overflow-hidden",children:[l.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6",children:[l.jsxs("div",{children:[l.jsxs("span",{className:"text-xs uppercase tracking-[0.3em] text-petal font-bold flex items-center gap-2",children:[l.jsx(ya,{className:"w-3.5 h-3.5 text-gold"}),"Collezioni Esclusive"]}),l.jsxs("h2",{className:"font-serif text-4xl sm:text-5xl lg:text-6xl text-white mt-2 font-semibold",children:["Le Quattro Anime di ",Dt.brand.name,"."]}),l.jsx("p",{className:"text-stone-300 text-sm sm:text-base mt-2 max-w-xl leading-relaxed",children:"Esplora i nostri quattro reparti botanici: bouquet freschi di giornata, piante in terracotta, cerimonie sartoriali e omaggi di cordoglio."})]}),l.jsxs("div",{className:"flex items-center gap-3",children:[l.jsx("button",{onClick:()=>f("left"),className:"w-12 h-12 rounded-full bg-white/10 hover:bg-clay border border-white/20 flex items-center justify-center text-white transition-all shadow-lg active:scale-90","aria-label":"Scorri a sinistra",children:l.jsx(Xw,{className:"w-5 h-5"})}),l.jsx("button",{onClick:()=>f("right"),className:"w-12 h-12 rounded-full bg-white/10 hover:bg-clay border border-white/20 flex items-center justify-center text-white transition-all shadow-lg active:scale-90","aria-label":"Scorri a destra",children:l.jsx(qw,{className:"w-5 h-5"})})]})]}),r?l.jsx("div",{className:"py-24",children:l.jsx(Sx,{tone:"dark",title:"Stiamo componendo le Quattro Anime...",subtitle:"Il server si sta risvegliando: pochi istanti."})}):l.jsx("div",{ref:s,onScroll:p,className:"apple-carousel-track flex gap-6 sm:gap-7 overflow-x-auto px-4 sm:px-6 max-w-7xl mx-auto pb-6",children:e.map(v=>l.jsxs("div",{onClick:()=>d(v),className:"apple-card-item relative shrink-0 w-[300px] sm:w-[380px] h-[480px] sm:h-[540px] rounded-[2.2rem] overflow-hidden cursor-pointer group border border-white/15 shadow-2xl transition-transform duration-500 hover:-translate-y-2 select-none bg-botanical-950",children:[v.imageUrl&&l.jsx("img",{src:ga(v.imageUrl,1e3),alt:v.title,className:"apple-parallax-img w-[125%] max-w-none h-full object-cover -ml-[12%] transition-transform duration-300 pointer-events-none",loading:"lazy"}),l.jsx("div",{className:"absolute inset-0 bg-gradient-to-b from-black/75 via-black/20 to-black/90 pointer-events-none"}),l.jsxs("div",{className:"absolute top-7 left-7 right-7 pointer-events-none",children:[l.jsx("span",{className:"inline-block px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-[10px] font-bold uppercase tracking-[0.25em] text-petal border border-white/20",children:v.tag}),l.jsx("h3",{className:"font-serif text-2xl sm:text-3xl lg:text-4xl text-white mt-3 leading-tight font-semibold",children:v.title})]}),l.jsxs("div",{className:"absolute bottom-7 left-7 right-7 flex items-end justify-between pointer-events-none",children:[l.jsx("p",{className:"text-xs text-stone-200 max-w-[220px] leading-relaxed",children:v.shortDescription}),l.jsx("span",{className:"w-11 h-11 rounded-full bg-white text-botanical-950 flex items-center justify-center font-bold text-lg group-hover:bg-clay group-hover:text-white transition-colors shadow-lg shrink-0",children:"+"})]})]},v.id))})]}),c&&l.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200",children:l.jsxs("div",{className:"bg-cream text-stone-800 max-w-2xl w-full rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/40 max-h-[92vh] flex flex-col",children:[l.jsxs("div",{className:"relative h-64 sm:h-80 shrink-0",children:[c.imageUrl&&l.jsx("img",{src:ga(c.imageUrl,1200),alt:c.title,className:"w-full h-full object-cover"}),l.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"}),l.jsx("button",{onClick:()=>d(null),className:"absolute top-5 right-5 w-10 h-10 rounded-full bg-black/60 hover:bg-clay text-white flex items-center justify-center transition-colors shadow-lg","aria-label":"Chiudi modale",children:l.jsx(hs,{className:"w-5 h-5"})}),l.jsxs("div",{className:"absolute bottom-6 left-6 right-6 text-white",children:[l.jsx("span",{className:"text-xs uppercase tracking-widest text-petal font-bold",children:c.tag}),l.jsx("h3",{className:"font-serif text-3xl sm:text-4xl lg:text-5xl mt-1 font-semibold leading-tight",children:c.title})]})]}),l.jsxs("div",{className:"p-6 sm:p-8 space-y-6 overflow-y-auto",children:[l.jsx("p",{className:"text-stone-700 text-sm sm:text-base leading-relaxed whitespace-pre-line",children:c.fullDescription}),l.jsxs("div",{className:"p-4 sm:p-5 rounded-2xl bg-botanical-50 border border-botanical-200/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",children:[l.jsxs("div",{children:[l.jsx("p",{className:"text-xs font-bold text-botanical-900 uppercase tracking-wider",children:"Consegna Espressa a Mano in Tutta Roma"}),l.jsx("p",{className:"text-xs text-stone-600 mt-0.5",children:"Preparato con cura botanica e biglietto calligrafico in omaggio."})]}),l.jsxs("button",{onClick:g,className:"px-6 py-3 bg-botanical-950 hover:bg-clay text-white rounded-full text-xs font-bold uppercase tracking-wider transition-colors shadow-lg flex items-center gap-2 shrink-0",children:[l.jsx("span",{children:"Scegli dal Catalogo"}),l.jsx(gx,{className:"w-4 h-4"})]})]})]})]})})]})},hE=()=>{const{deliverySettings:s}=yi();return l.jsx("section",{id:"bottega-mappa",className:"relative z-10 py-24 section-glass-light border-b border-stone-200/80",children:l.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6",children:[l.jsxs("div",{className:"max-w-3xl mb-12 sm:mb-16",children:[l.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-botanical-950 text-petal text-xs font-semibold mb-3",children:[l.jsx(vf,{className:"w-3.5 h-3.5 text-gold"}),l.jsx("span",{children:"Consegna Espressa a Domicilio in Tutta Roma"})]}),l.jsxs("h2",{className:"font-serif text-4xl sm:text-5xl lg:text-6xl text-botanical-950 leading-tight font-semibold",children:["La Nostra Bottega a ",l.jsx("span",{className:"underline decoration-clay",children:"Tor Lupara"}),"."]}),l.jsxs("p",{className:"text-stone-700 text-sm sm:text-base mt-3 leading-relaxed",children:["Vieni a trovarci nel nostro atelier floreale oppure ordina online: recapitiamo mazzi sartoriali, piante e omaggi per eventi con mezzo climatizzato e riserva idrica agli steli in ",l.jsx("strong",{children:"tutti i quartieri di Roma e provincia"}),"."]})]}),l.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center",children:[l.jsxs("div",{className:"lg:col-span-5 space-y-6",children:[l.jsxs("div",{className:"bg-white p-6 sm:p-7 rounded-[2rem] shadow-xl border border-stone-200 space-y-4",children:[l.jsxs("div",{className:"flex items-start gap-3.5",children:[l.jsx("div",{className:"w-12 h-12 rounded-2xl bg-botanical-50 border border-botanical-100 flex items-center justify-center text-clay shrink-0 shadow-sm",children:l.jsx(ma,{className:"w-6 h-6 text-clay"})}),l.jsxs("div",{children:[l.jsx("span",{className:"text-[10px] font-bold uppercase tracking-[0.2em] text-clay",children:"Sede & Laboratorio"}),l.jsxs("h3",{className:"font-serif text-2xl font-bold text-botanical-950 leading-tight mt-0.5",children:[Dt.brand.name," Atelier"]}),l.jsx("p",{className:"text-xs font-semibold text-stone-700 mt-1",children:Dt.contact.address})]})]}),l.jsxs("div",{className:"pt-3 border-t border-stone-100 space-y-2 text-xs text-stone-600",children:[l.jsxs("div",{className:"flex items-center gap-2.5",children:[l.jsx(oo,{className:"w-4 h-4 text-emerald-600 shrink-0"}),l.jsxs("span",{children:[Dt.contact.openingDays," • ",Dt.contact.operatingHours]})]}),l.jsxs("div",{className:"flex items-center gap-2.5",children:[l.jsx(IM,{className:"w-4 h-4 text-stone-400 shrink-0"}),l.jsxs("span",{children:["Telefono: ",l.jsx("strong",{children:Dt.contact.phoneDisplay})]})]})]}),l.jsxs("a",{href:Dt.storeLocation.directionsUrl,target:"_blank",rel:"noopener noreferrer",className:"w-full py-3.5 px-5 bg-botanical-950 hover:bg-clay text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-lg flex items-center justify-center gap-2 group active:scale-95",children:[l.jsx(sa,{className:"w-4 h-4 text-petal group-hover:scale-110 transition-transform"}),l.jsx("span",{children:"Avvia Navigazione verso la Bottega"}),l.jsx(Jl,{className:"w-3.5 h-3.5 opacity-70"})]})]}),l.jsxs("div",{className:"p-5 sm:p-6 rounded-[2rem] bg-botanical-50 border border-botanical-200/80 space-y-3",children:[l.jsxs("h4",{className:"font-serif text-lg font-bold text-botanical-950 flex items-center gap-2",children:[l.jsx(ya,{className:"w-4 h-4 text-gold"}),l.jsx("span",{children:"Servizio di Consegna a Roma"})]}),l.jsxs("ul",{className:"space-y-2 text-xs text-stone-700",children:[l.jsxs("li",{className:"flex items-start gap-2",children:[l.jsx(Dr,{className:"w-4 h-4 text-emerald-600 shrink-0 mt-0.5"}),l.jsxs("span",{children:[l.jsx("strong",{children:"Consegna in Tutta Roma:"})," Centro Storico, Roma Nord, Roma Sud, Eur, Parioli e zone limitrofe."]})]}),l.jsxs("li",{className:"flex items-start gap-2",children:[l.jsx(Dr,{className:"w-4 h-4 text-emerald-600 shrink-0 mt-0.5"}),l.jsx("span",{children:s.freeShippingEnabled?l.jsxs(l.Fragment,{children:[l.jsx("strong",{children:"Spedizione Gratuita:"})," per tutti gli ordini superiori a ",s.freeShippingThreshold.toFixed(2)," €."]}):l.jsxs(l.Fragment,{children:[l.jsx("strong",{children:"Consegna a Domicilio:"})," tariffa dedicata di ",s.standardShippingFee.toFixed(2)," € (oppure ritiro gratuito in bottega)."]})})]}),l.jsxs("li",{className:"flex items-start gap-2",children:[l.jsx(Dr,{className:"w-4 h-4 text-emerald-600 shrink-0 mt-0.5"}),l.jsxs("span",{children:[l.jsx("strong",{children:"Fiori Sempre Idratati:"})," viaggiano in acqua e con mezzo dedicato refrigerato."]})]})]})]})]}),l.jsx("div",{className:"lg:col-span-7",children:l.jsxs("div",{className:"relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white bg-white group",children:[l.jsx("div",{className:"relative h-80 sm:h-96 w-full",children:l.jsx("iframe",{title:"Mappa Bottega VELORA - Via Nomentana 38 Tor Lupara",src:Dt.storeLocation.embedUrl,width:"100%",height:"100%",style:{border:0},loading:"lazy",allowFullScreen:!0,referrerPolicy:"no-referrer-when-downgrade",className:"w-full h-full object-cover"})}),l.jsxs("div",{className:"p-5 sm:p-6 bg-white border-t border-stone-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4",children:[l.jsxs("div",{children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"}),l.jsx("span",{className:"text-[10px] font-bold uppercase tracking-wider text-stone-500",children:"Posizione Ufficiale Google Maps"})]}),l.jsx("h4",{className:"font-serif text-xl font-bold text-botanical-950 mt-0.5",children:"Via Nomentana 38, Tor Lupara"}),l.jsx("p",{className:"text-xs text-stone-600 mt-0.5",children:"Fonte Nuova (RM) • Ampio parcheggio fronte bottega"})]}),l.jsxs("a",{href:Dt.storeLocation.directionsUrl,target:"_blank",rel:"noopener noreferrer",className:"px-6 py-3.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-2xl text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-2 shrink-0 group active:scale-95",children:[l.jsx(sa,{className:"w-4 h-4 group-hover:rotate-45 transition-transform"}),l.jsx("span",{children:"Apri Navigatore GPS"}),l.jsx(Jl,{className:"w-3.5 h-3.5 opacity-70"})]})]})]})})]})]})})},pE=()=>{const{allProducts:s,setIsSolemnMode:e}=yi(),{addFuneralTributeToCart:n}=lo(),r=ae.useRef(null),o=ae.useMemo(()=>s.filter(x=>x.category==="funebre"||x.isFuneralTribute).map(x=>({id:x.id,name:x.name,price:x.price,badge:x.badge||"Arte Funebre",desc:x.desc,img:x.imageUrl||x.img,stockQuantity:x.stockQuantity})),[s]),[c,d]=ae.useState(o[0]||null),[f,p]=ae.useState(""),[g,v]=ae.useState("Chiesa / Parrocchia"),[y,S]=ae.useState("Entro le ore 09:30"),[b,M]=ae.useState("");ae.useEffect(()=>{if(o.length>0){const _=c?o.find(x=>x.id===c.id):null;d(_||o[0])}else d(null)},[o]),ae.useEffect(()=>{const _=new IntersectionObserver(x=>{x.forEach(P=>{e(P.isIntersecting)})},{threshold:.25});return r.current&&_.observe(r.current),()=>_.disconnect()},[e]);const w=()=>{if(!c)return;const _={tributeId:c.id,tributeName:c.name,ribbonText:f.trim()||"Con affetto e cordoglio",ribbonColor:"crema",goldFoil:!0,venueType:g,ceremonyTime:y,churchVenueDetails:b,price:c.price,img:c.img};n(_)};return l.jsx("section",{ref:r,id:"arte-funebre",className:"relative z-10 py-24 sm:py-28 section-glass-funeral text-stone-100 border-b border-stone-700/60 transition-colors duration-700",children:l.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6",children:[l.jsxs("div",{className:"max-w-3xl mb-12 sm:mb-14",children:[l.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-stone-300 text-xs font-semibold mb-3",children:[l.jsx(uM,{className:"w-3.5 h-3.5 text-amber-300"}),l.jsx("span",{children:"Illuminazione 3D Solenne Attiva • Rispetto e Massima Puntualità"})]}),l.jsx("h2",{className:"font-serif text-4xl sm:text-5xl lg:text-6xl text-white mt-1 font-semibold",children:"Arte Funebre & Omaggi di Cordoglio."}),l.jsxs("p",{className:"text-stone-300 text-sm sm:text-base mt-3 leading-relaxed",children:["In questa sezione anche la rosa 3D sullo sfondo assume una luce argentea e raccolta. Personalizza il"," ",l.jsx("strong",{className:"text-amber-300",children:"Nastro di Cordoglio in raso con stampa a caldo in lamina d'oro"})," ","e indica il luogo della cerimonia a Roma o provincia."]})]}),l.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start",children:[l.jsxs("div",{className:"lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6",children:[o.length===0&&l.jsxs("div",{className:"sm:col-span-2 bg-stone-900/90 rounded-3xl p-8 border border-stone-700/80 text-center space-y-2",children:[l.jsx("p",{className:"font-serif text-2xl text-white font-semibold",children:"Nessun omaggio funebre configurato al momento."}),l.jsx("p",{className:"text-xs text-stone-400",children:'Contattaci direttamente su WhatsApp o aggiungi composizioni nella categoria "Arte Funebre" dalla Dashboard Admin.'})]}),o.map(_=>{const x=(c==null?void 0:c.id)===_.id,P=_.stockQuantity!==void 0&&_.stockQuantity<=0;return l.jsxs("div",{onClick:()=>!P&&d(_),className:`bg-stone-900/90 rounded-3xl p-5 border transition-all duration-300 shadow-xl flex flex-col justify-between cursor-pointer ${P?"opacity-60 cursor-not-allowed border-stone-800":x?"border-amber-400/80 ring-2 ring-amber-400/20":"border-stone-700/80 hover:border-stone-500"}`,children:[l.jsxs("div",{children:[l.jsxs("div",{className:"relative h-56 rounded-2xl overflow-hidden mb-4",children:[l.jsx("img",{src:_.img,alt:_.name,className:"w-full h-full object-cover",loading:"lazy"}),l.jsx("span",{className:"absolute top-3 left-3 bg-black/80 text-stone-200 text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full border border-white/20",children:_.badge}),P&&l.jsx("span",{className:"absolute top-3 right-3 bg-rose-600 text-white text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full shadow-lg",children:"Esaurito"})]}),l.jsx("h3",{className:"font-serif text-2xl text-white font-semibold",children:_.name}),l.jsx("p",{className:"text-xs text-stone-400 mt-1 leading-relaxed",children:_.desc})]}),l.jsxs("div",{className:"mt-5 pt-4 border-t border-stone-800 flex items-center justify-between",children:[l.jsxs("span",{className:"text-xl font-bold text-amber-300",children:[_.price,",00 €"]}),l.jsx("button",{type:"button",disabled:P,onClick:U=>{U.stopPropagation(),P||d(_)},className:`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${P?"bg-stone-800 text-stone-500 cursor-not-allowed":x?"bg-amber-400 text-stone-950 shadow-lg":"bg-white/10 hover:bg-white text-white hover:text-stone-950"}`,children:P?"Esaurito":x?"✓ Selezionato":"Scegli Omaggio"})]})]},_.id)})]}),l.jsxs("div",{className:"lg:col-span-5 bg-stone-900/95 rounded-[2rem] p-6 sm:p-8 border border-stone-700 shadow-2xl space-y-5",children:[l.jsxs("div",{className:"flex items-center justify-between border-b border-stone-800 pb-4",children:[l.jsxs("div",{children:[l.jsx("span",{className:"text-[10px] font-bold uppercase tracking-[0.25em] text-amber-300",children:"Personalizzazione Omaggio"}),l.jsx("h4",{className:"font-serif text-2xl sm:text-3xl text-white font-semibold mt-0.5",children:c?c.name:"Seleziona un Omaggio"})]}),c&&l.jsxs("span",{className:"text-2xl font-bold text-amber-300 shrink-0",children:[c.price,",00 €"]})]}),l.jsxs("div",{children:[l.jsxs("div",{className:"flex justify-between items-center mb-1.5",children:[l.jsx("label",{className:"block text-xs font-bold uppercase tracking-wider text-stone-300",children:"Testo sul Nastro di Cordoglio"}),l.jsxs("span",{className:"text-[11px] font-mono text-stone-400",children:[f.length,"/45"]})]}),l.jsx("input",{type:"text",maxLength:45,value:f,onChange:_=>p(_.target.value),placeholder:"Es. Con affetto, Famiglia...",className:"w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-700 text-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"}),l.jsxs("div",{className:"mt-3 p-4 rounded-xl bg-gradient-to-r from-stone-950 via-stone-900 to-stone-950 border border-amber-500/40 shadow-inner text-center select-none",children:[l.jsx("span",{className:"block text-[9px] uppercase tracking-[0.3em] text-stone-400 mb-1",children:"Anteprima Nastro in Raso & Lamina d'Oro"}),l.jsxs("p",{className:"font-serif italic text-lg sm:text-xl text-amber-300 tracking-wide drop-shadow-[0_2px_8px_rgba(212,175,55,0.35)]",children:["✦ ",f||"Sempre nei nostri cuori"," ✦"]})]})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1",children:[l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-bold uppercase tracking-wider text-stone-300 mb-1.5 flex items-center gap-1.5",children:[l.jsx(Qw,{className:"w-3.5 h-3.5 text-stone-400"})," Luogo Consegna"]}),l.jsxs("select",{value:g,onChange:_=>v(_.target.value),className:"w-full px-3.5 py-3 rounded-xl bg-stone-950 border border-stone-700 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-400",children:[l.jsx("option",{value:"Chiesa / Parrocchia",children:"Chiesa / Parrocchia"}),l.jsx("option",{value:"Camera Ardente / Ospedale",children:"Camera Ardente / Ospedale"}),l.jsx("option",{value:"Cimitero Comunale",children:"Cimitero Comunale"}),l.jsx("option",{value:"Domicilio Famiglia",children:"Domicilio Famiglia"})]})]}),l.jsxs("div",{children:[l.jsxs("label",{className:"block text-xs font-bold uppercase tracking-wider text-stone-300 mb-1.5 flex items-center gap-1.5",children:[l.jsx(oo,{className:"w-3.5 h-3.5 text-stone-400"})," Orario Cerimonia"]}),l.jsxs("select",{value:y,onChange:_=>S(_.target.value),className:"w-full px-3.5 py-3 rounded-xl bg-stone-950 border border-stone-700 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-400",children:[l.jsx("option",{value:"Entro le ore 09:30",children:"Entro le ore 09:30"}),l.jsx("option",{value:"Entro le ore 11:00",children:"Entro le ore 11:00"}),l.jsx("option",{value:"Entro le ore 15:00",children:"Entro le ore 15:00"}),l.jsx("option",{value:"Entro le ore 16:30",children:"Entro le ore 16:30"})]})]})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-bold uppercase tracking-wider text-stone-300 mb-1.5",children:"Nome Defunto / Indicazioni Chiesa / Cimitero"}),l.jsx("input",{type:"text",value:b,onChange:_=>M(_.target.value),placeholder:"Es. Fam. Bianchi - Chiesa Santa Maria in Trastevere",className:"w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-400"})]}),l.jsxs("button",{type:"button",disabled:!c,onClick:w,className:"w-full py-4 bg-amber-400 hover:bg-amber-300 disabled:opacity-50 disabled:cursor-not-allowed text-stone-950 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all shadow-xl flex items-center justify-center gap-2 active:scale-95",children:[l.jsx("span",{children:"Aggiungi Omaggio con Nastro al Carrello"}),l.jsx(VM,{className:"w-3.5 h-3.5"})]})]})]})]})})},mE=()=>{const s=e=>{const n=document.getElementById(e);n&&n.scrollIntoView({behavior:"smooth"})};return l.jsx("footer",{className:"relative z-10 bg-botanical-950 text-stone-400 py-16 sm:py-20 border-t border-white/10 text-sm",children:l.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6",children:[l.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12",children:[l.jsxs("div",{className:"lg:col-span-5 space-y-4",children:[l.jsx("div",{className:"inline-block",children:l.jsx(Ql,{size:"lg",variant:"light"})}),l.jsxs("p",{className:"text-xs text-stone-300 max-w-md leading-relaxed pt-2",children:["Atelier botanico d'autore. Creiamo bouquet sartoriali freschi ogni mattina, selezioniamo piante rare invasate a mano in terrecotte e realizziamo composizioni di cordoglio solenni con consegna espressa in ",l.jsx("strong",{children:"tutta Roma"}),"."]}),l.jsxs("div",{className:"pt-2 flex flex-col gap-2 text-xs",children:[l.jsxs("span",{className:"flex items-center gap-2 text-petal font-medium",children:[l.jsx(ma,{className:"w-4 h-4 text-clay shrink-0"}),Dt.contact.address]}),l.jsxs("span",{className:"flex items-center gap-2 text-stone-300",children:[l.jsx(oo,{className:"w-4 h-4 text-emerald-400 shrink-0"}),Dt.contact.openingDays," (",Dt.contact.operatingHours,")"]})]})]}),l.jsxs("div",{className:"lg:col-span-3 space-y-3",children:[l.jsx("h5",{className:"text-xs font-bold uppercase tracking-[0.25em] text-white",children:"Navigazione Atelier"}),l.jsxs("ul",{className:"space-y-2.5 text-xs",children:[l.jsx("li",{children:l.jsx("button",{onClick:()=>s("hero-parallax"),className:"hover:text-petal transition-colors text-left",children:"Atelier Botanico"})}),l.jsx("li",{children:l.jsx("button",{onClick:()=>s("catalogo-3d"),className:"hover:text-petal transition-colors text-left",children:"Creazioni Floreali"})}),l.jsx("li",{children:l.jsx("button",{onClick:()=>s("apple-carousel-sec"),className:"hover:text-petal transition-colors text-left",children:"Le Nostre Collezioni"})}),l.jsx("li",{children:l.jsx("button",{onClick:()=>s("bottega-mappa"),className:"hover:text-petal transition-colors text-left",children:"Bottega a Tor Lupara & Consegne"})}),l.jsx("li",{children:l.jsx("button",{onClick:()=>s("arte-funebre"),className:"hover:text-petal transition-colors text-left",children:"Arte Funebre & Nastro Oro"})})]})]}),l.jsxs("div",{className:"lg:col-span-4 space-y-4",children:[l.jsx("h5",{className:"text-xs font-bold uppercase tracking-[0.25em] text-white",children:"Bottega & Assistenza"}),l.jsx("p",{className:"text-xs leading-relaxed text-stone-300",children:"Hai richieste floreali speciali o cerimonie su misura? Il nostro mastro fiorista risponde direttamente su WhatsApp e in bottega."}),l.jsxs("div",{className:"flex flex-col sm:flex-row gap-3 pt-1",children:[l.jsxs("a",{href:Dt.storeLocation.directionsUrl,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-clay hover:bg-clay/90 text-white text-xs font-bold transition-all shadow-md group",children:[l.jsx(sa,{className:"w-3.5 h-3.5 text-petal group-hover:scale-110 transition-transform"}),l.jsx("span",{children:"Naviga verso la Bottega"}),l.jsx(Jl,{className:"w-3 h-3 opacity-80"})]}),l.jsxs("a",{href:Dt.contact.whatsappDirectUrl,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors shadow-lg",children:[l.jsx(ac,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"WhatsApp Bottega"})]})]})]})]}),l.jsx("div",{className:"mt-12 pt-8 border-t border-white/10",children:l.jsxs("div",{className:"bg-white/5 border border-white/15 rounded-3xl p-4 sm:p-6 backdrop-blur-md",children:[l.jsxs("div",{className:"flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4",children:[l.jsxs("div",{className:"flex items-center gap-3",children:[l.jsx("div",{className:"w-10 h-10 rounded-xl bg-clay text-white flex items-center justify-center shrink-0",children:l.jsx(ma,{className:"w-5 h-5"})}),l.jsxs("div",{children:[l.jsx("h4",{className:"font-serif text-lg text-white font-bold leading-tight",children:"Finestrina Mappa Bottega • Via Nomentana 38, 00013 Tor Lupara (RM)"}),l.jsx("p",{className:"text-xs text-stone-300",children:"Clicca su qualsiasi punto della mappa o sul pulsante per avviare il navigatore GPS"})]})]}),l.jsxs("a",{href:Dt.storeLocation.directionsUrl,target:"_blank",rel:"noopener noreferrer",className:"px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-lg transition-transform active:scale-95 shrink-0",children:[l.jsx(sa,{className:"w-4 h-4"}),l.jsx("span",{children:"Avvia Navigazione GPS"})]})]}),l.jsxs("div",{className:"relative rounded-2xl overflow-hidden h-56 sm:h-64 border border-white/20 bg-stone-900 group",children:[l.jsx("iframe",{title:"Mappa Bottega VELORA Tor Lupara",src:Dt.storeLocation.embedUrl,width:"100%",height:"100%",style:{border:0},loading:"lazy",referrerPolicy:"no-referrer-when-downgrade",className:"w-full h-full opacity-80 group-hover:opacity-100 transition-opacity"}),l.jsx("a",{href:Dt.storeLocation.directionsUrl,target:"_blank",rel:"noopener noreferrer",className:"absolute inset-0 z-10 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]",title:"Clicca per aprire la navigazione su Google Maps",children:l.jsxs("span",{className:"px-5 py-3 rounded-full bg-botanical-950 text-white font-bold text-xs shadow-2xl border border-white/30 flex items-center gap-2",children:[l.jsx(sa,{className:"w-4 h-4 text-petal"}),l.jsx("span",{children:"Portami a Via Nomentana 38, Tor Lupara →"})]})})]})]})}),l.jsxs("div",{className:"mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-400",children:[l.jsxs("p",{children:["© ",new Date().getFullYear()," ",Dt.brand.name," • Atelier Botanico Sartoriale • Via Nomentana 38, Tor Lupara. Tutti i diritti riservati."]}),l.jsxs("p",{className:"flex items-center gap-1.5 text-stone-400",children:["Consegne a mano in tutta Roma ",l.jsx(vx,{className:"w-3 h-3 text-clay inline fill-clay"})]})]})]})})},gE=()=>{const{items:s,subtotal:e,shippingFee:n,total:r,freeShippingEnabled:o,freeShippingProgressPct:c,amountNeededForFreeShipping:d,isFreeShipping:f,isCartOpen:p,setIsCartOpen:g,greetingCardText:v,setGreetingCardText:y,deliveryDate:S,setDeliveryDate:b,timeSlot:M,setTimeSlot:w,deliveryAddress:_,setDeliveryAddress:x,customerName:P,setCustomerName:U,customerPhone:N,setCustomerPhone:V,updateQuantity:z,removeFromCart:I,clearCart:B,submitOrder:R,openWhatsAppOrder:C}=lo(),[O,Z]=ae.useState(!1),[Y,ue]=ae.useState(null);if(!p)return null;const me=M.includes("Ritiro in Bottega"),oe=()=>{g(!1),ue(null)},fe=async()=>{if(!s.length){ue("Il tuo carrello è vuoto.");return}if(!P.trim()||!N.trim()||!me&&!_.trim()){ue("Inserisci nome, telefono e indirizzo di consegna oppure scegli il ritiro in bottega.");return}Z(!0),ue(null);try{const j=await R();C(),B(),ue(`Ordine confermato (#${j.orderId}).`)}catch(j){console.error("Error confirming order:",j),ue("Si è verificato un errore durante l'invio dell'ordine. Riprova.")}finally{Z(!1)}};return l.jsxs("div",{className:"fixed inset-0 z-50 overflow-hidden font-sans",children:[l.jsx("button",{type:"button","aria-label":"Chiudi carrello",className:"absolute inset-0 w-full cursor-default bg-black/60 backdrop-blur-sm",onClick:oe}),l.jsxs("aside",{className:"fixed inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-stone-200 bg-cream shadow-2xl",children:[l.jsxs("header",{className:"border-b border-stone-200 bg-white p-5 sm:p-6",children:[l.jsxs("div",{className:"flex items-start justify-between gap-4",children:[l.jsxs("div",{children:[l.jsx("h3",{className:"font-serif text-3xl font-semibold text-botanical-950",children:"Il tuo carrello"}),l.jsx("p",{className:"mt-1 text-xs text-stone-500",children:"Consegna espressa a domicilio in tutta Roma"})]}),l.jsx("button",{type:"button",onClick:oe,className:"flex h-9 w-9 items-center justify-center rounded-full bg-stone-100 text-stone-700 transition-colors hover:bg-stone-200","aria-label":"Chiudi carrello",children:l.jsx(hs,{className:"h-5 w-5"})})]}),o&&l.jsxs("div",{className:"mt-4 rounded-2xl border border-botanical-100 bg-botanical-50 p-3.5",children:[l.jsxs("div",{className:"mb-1.5 flex justify-between text-xs font-semibold text-botanical-900",children:[l.jsx("span",{children:f?"Consegna gratuita sbloccata":`Mancano ${d.toFixed(2)} € per la spedizione gratuita`}),l.jsxs("span",{className:"font-mono text-clay",children:[c,"%"]})]}),l.jsx("div",{className:"h-2 overflow-hidden rounded-full bg-stone-200",children:l.jsx("div",{className:"h-full rounded-full bg-botanical-800 transition-all duration-500",style:{width:`${c}%`}})})]})]}),l.jsxs("div",{className:"flex-1 space-y-5 overflow-y-auto p-5 sm:p-6",children:[s.length?l.jsx("div",{className:"space-y-3",children:s.map(j=>l.jsxs("article",{className:"flex gap-3 rounded-2xl border border-stone-200 bg-white p-3",children:[l.jsx("img",{src:j.img,alt:j.name,className:"h-16 w-16 rounded-xl object-cover"}),l.jsxs("div",{className:"min-w-0 flex-1",children:[l.jsxs("div",{className:"flex justify-between gap-2",children:[l.jsx("h4",{className:"truncate font-serif text-lg font-semibold text-botanical-950",children:j.name}),l.jsx("button",{type:"button",onClick:()=>I(j.id),"aria-label":`Rimuovi ${j.name}`,className:"text-stone-400 hover:text-clay",children:l.jsx(ec,{className:"h-4 w-4"})})]}),l.jsx("p",{className:"mt-0.5 text-xs text-stone-500",children:j.meta}),l.jsxs("div",{className:"mt-2 flex items-center justify-between",children:[l.jsxs("span",{className:"text-sm font-bold text-botanical-900",children:[(j.price*j.quantity).toFixed(2)," €"]}),l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx("button",{type:"button",onClick:()=>z(j.id,-1),className:"rounded-full border border-stone-200 p-1","aria-label":"Diminuisci quantità",children:l.jsx(CM,{className:"h-3 w-3"})}),l.jsx("span",{className:"w-4 text-center text-xs font-bold",children:j.quantity}),l.jsx("button",{type:"button",onClick:()=>z(j.id,1),className:"rounded-full border border-stone-200 p-1","aria-label":"Aumenta quantità",children:l.jsx(gf,{className:"h-3 w-3"})})]})]})]})]},j.id))}):l.jsx("p",{className:"py-12 text-center text-sm text-stone-500",children:"Il tuo carrello è ancora vuoto."}),l.jsxs("section",{className:"space-y-3 rounded-2xl border border-stone-200 bg-white p-4",children:[l.jsx("input",{value:P,onChange:j=>U(j.target.value),placeholder:"Nome e cognome *",className:"w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-botanical-600"}),l.jsx("input",{value:N,onChange:j=>V(j.target.value),placeholder:"Telefono *",type:"tel",className:"w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-botanical-600"}),l.jsxs("div",{className:"relative",children:[l.jsx(ma,{className:"pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-stone-400"}),l.jsx("input",{value:_,onChange:j=>x(j.target.value),placeholder:"Indirizzo di consegna *",disabled:me,className:"w-full rounded-xl border border-stone-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-botanical-600 disabled:bg-stone-100"})]}),l.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[l.jsxs("label",{className:"relative",children:[l.jsx(jw,{className:"pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-stone-400"}),l.jsx("input",{value:S,onChange:j=>b(j.target.value),type:"date",className:"w-full rounded-xl border border-stone-200 py-2 pl-9 pr-2 text-sm outline-none focus:border-botanical-600"})]}),l.jsxs("select",{value:M,onChange:j=>w(j.target.value),className:"rounded-xl border border-stone-200 px-2 py-2 text-sm outline-none focus:border-botanical-600",children:[l.jsx("option",{children:"Mattina (09:00 - 12:30)"}),l.jsx("option",{children:"Pomeriggio (15:00 - 19:00)"}),l.jsx("option",{children:"Ritiro in Bottega (Gratis)"})]})]}),l.jsx("textarea",{value:v,onChange:j=>y(j.target.value),placeholder:"Messaggio per il biglietto",rows:3,className:"w-full resize-none rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-botanical-600"})]}),Y&&l.jsx("p",{className:"rounded-xl bg-petal p-3 text-sm text-botanical-950",children:Y})]}),l.jsxs("footer",{className:"border-t border-stone-200 bg-white p-5",children:[l.jsxs("dl",{className:"space-y-1 text-sm text-stone-600",children:[l.jsxs("div",{className:"flex justify-between",children:[l.jsx("dt",{children:"Subtotale"}),l.jsxs("dd",{children:[e.toFixed(2)," €"]})]}),l.jsxs("div",{className:"flex justify-between",children:[l.jsx("dt",{children:"Consegna"}),l.jsx("dd",{children:n===0?"Gratis":`${n.toFixed(2)} €`})]}),l.jsxs("div",{className:"flex justify-between pt-2 font-serif text-xl font-bold text-botanical-950",children:[l.jsx("dt",{children:"Totale"}),l.jsxs("dd",{children:[r.toFixed(2)," €"]})]})]}),l.jsxs("button",{type:"button",onClick:fe,disabled:O||!s.length,className:"mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-botanical-900 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-botanical-700 disabled:cursor-not-allowed disabled:opacity-50",children:[l.jsx(ac,{className:"h-4 w-4"}),O?"Invio in corso...":"Conferma ordine su WhatsApp"]})]})]})]})},xE="Buongiorno VELORA, vorrei informazioni su una composizione floreale.",vE=()=>{const{isSolemnMode:s}=yi(),e=`${Dt.contact.whatsappDirectUrl}?text=${encodeURIComponent(xE)}`,n=s?{outer:"#8A8F98",mid:"#B4B9C2",inner:"#DADDE3",line:"#5B606A"}:{outer:"#9B0F24",mid:"#C8102E",inner:"#E8304A",line:"#6E0818"};return l.jsxs("a",{href:e,target:"_blank",rel:"noopener noreferrer","aria-label":"Scrivici su WhatsApp",className:"group fixed bottom-5 left-5 z-40 select-none",children:[l.jsx("span",{"aria-hidden":"true",className:`absolute inset-0 rounded-full animate-ping opacity-30 ${s?"bg-stone-300":"bg-red-600"}`,style:{animationDuration:"2.6s"}}),l.jsxs("span",{className:`relative flex items-center justify-center w-16 h-16 rounded-full bg-ivory border-2 shadow-2xl transition-transform duration-300 group-hover:scale-110 group-active:scale-95 ${s?"border-stone-300":"border-red-700/70"}`,children:[l.jsxs("svg",{viewBox:"0 0 64 64",className:"w-12 h-12 drop-shadow-md","aria-hidden":"true",children:[l.jsx("path",{d:"M32 44c-9 2-15 8-19 14 9 1 17-3 21-9z",fill:"#2F5D3A"}),l.jsx("path",{d:"M32 44c9 2 15 8 19 14-9 1-17-3-21-9z",fill:"#3F7A4C"}),l.jsx("path",{d:"M31 40h2v18h-2z",fill:"#2F5D3A"}),l.jsx("path",{d:"M32 8C21 8 12 16 12 27c0 10 8 18 20 18s20-8 20-18C52 16 43 8 32 8z",fill:n.outer}),l.jsx("path",{d:"M32 13c-8 0-15 6-15 14 0 8 7 14 15 14s15-6 15-14c0-8-7-14-15-14z",fill:n.mid}),l.jsx("path",{d:"M32 19c-5.5 0-10 4-10 8.5S26.5 36 32 36s10-4 10-8.5S37.5 19 32 19z",fill:n.inner}),l.jsx("path",{d:"M26 27c1-4 5-6 8-4 3 2 3 6 0 8-2 1-5 1-6-1",fill:"none",stroke:n.line,strokeWidth:"1.6",strokeLinecap:"round"}),l.jsx("path",{d:"M20 22c3-6 11-8 17-5M44 31c-2 5-8 8-13 7",fill:"none",stroke:n.line,strokeWidth:"1.2",strokeLinecap:"round",opacity:"0.7"})]}),l.jsx("span",{className:"absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#25D366] border-2 border-white flex items-center justify-center shadow-lg",children:l.jsx(ac,{className:"w-4 h-4 text-white",fill:"currentColor"})})]}),l.jsx("span",{className:"pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 whitespace-nowrap px-3 py-1.5 rounded-full bg-botanical-950/90 text-white text-[11px] font-semibold tracking-wide shadow-xl opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 hidden sm:block",children:"Scrivici su WhatsApp"})]})},_E=({onNavigateToAdmin:s})=>l.jsxs("div",{className:"min-h-screen bg-cream text-stone-800 font-sans antialiased overflow-x-hidden selection:bg-clay selection:text-white relative",children:[l.jsx(Lw,{}),l.jsx(aE,{onNavigateToAdmin:s}),l.jsxs("main",{className:"relative z-10",children:[l.jsx(oE,{}),l.jsx(uE,{}),l.jsx(fE,{}),l.jsx(hE,{}),l.jsx(pE,{})]}),l.jsx(mE,{}),l.jsx(gE,{}),l.jsx(vE,{})]}),bx=({currentImageUrl:s="",onImageUploaded:e,onImageRemoved:n,label:r="Fotografia Botanica del Prodotto",helperText:o="Trascina una foto o carica da smartphone/PC (Cloudinary ottimizza automaticamente la qualità)",className:c=""})=>{const[d,f]=ae.useState(!1),[p,g]=ae.useState(0),[v,y]=ae.useState(null),[S,b]=ae.useState(!1),[M,w]=ae.useState(s),_=ae.useRef(null),x=ae.useRef(null);bg.useEffect(()=>{w(s)},[s]);const P=ae.useCallback(async O=>{if(y(null),!O.type.startsWith("image/")){y("Seleziona un formato immagine valido (JPEG, PNG, WebP).");return}f(!0),g(15);const Z=setInterval(()=>{g(Y=>Y>=85?(clearInterval(Z),Y):Y+15)},250);try{const Y=await lE(O);clearInterval(Z),g(100),w(Y),e(Y)}catch(Y){clearInterval(Z);const ue=Y instanceof Error?Y.message:"Errore durante il caricamento dell'immagine su Cloudinary.";y(ue)}finally{setTimeout(()=>{f(!1),g(0)},400)}},[e]),U=O=>{const Z=O.target.files;Z&&Z[0]&&P(Z[0]),O.target.value=""},N=O=>{O.preventDefault(),O.stopPropagation(),b(!0)},V=O=>{O.preventDefault(),O.stopPropagation(),b(!1)},z=O=>{O.preventDefault(),O.stopPropagation(),b(!1),O.dataTransfer.files&&O.dataTransfer.files[0]&&P(O.dataTransfer.files[0])},I=()=>{w(""),y(null),n?n():e("")},B=()=>{!d&&_.current&&_.current.click()},R=()=>{!d&&x.current&&x.current.click()},C=cE(M);return l.jsxs("div",{className:`space-y-2.5 font-sans ${c}`,children:[l.jsxs("div",{className:"flex items-center justify-between",children:[l.jsxs("label",{className:"block text-xs font-bold uppercase tracking-wider text-botanical-950 flex items-center gap-1.5",children:[l.jsx(hM,{className:"w-3.5 h-3.5 text-clay"}),l.jsx("span",{children:r})]}),C&&l.jsxs("span",{className:"inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-bold border border-emerald-200",children:[l.jsx(ya,{className:"w-3 h-3 text-gold"}),"Cloudinary CDN Attivo"]})]}),o&&l.jsx("p",{className:"text-[11px] text-stone-500 leading-normal",children:o}),l.jsx("input",{ref:_,type:"file",accept:"image/jpeg,image/png,image/webp,image/gif",className:"hidden",onChange:U,disabled:d}),l.jsx("input",{ref:x,type:"file",accept:"image/*",capture:"environment",className:"hidden",onChange:U,disabled:d}),M?l.jsxs("div",{className:"relative rounded-2xl overflow-hidden border-2 border-botanical-900/20 bg-cream/60 p-3 shadow-md transition-all group",children:[l.jsxs("div",{className:"relative h-60 sm:h-72 w-full rounded-xl overflow-hidden bg-stone-900 flex items-center justify-center border border-stone-200",children:[l.jsx("img",{src:ga(M,800),alt:"Anteprima Creazione Botanica",className:"w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"}),l.jsx("div",{className:"absolute top-3 left-3 bg-botanical-950/85 backdrop-blur-md text-petal text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full border border-white/20 shadow-md",children:C?"Ottimizzata WebP / AVIF":"Immagine Esterna"}),l.jsxs("div",{className:"absolute inset-0 bg-botanical-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px] p-4",children:[l.jsxs("button",{type:"button",onClick:B,disabled:d,className:"px-4 py-2 rounded-xl bg-white text-botanical-950 font-bold text-xs uppercase tracking-wider hover:bg-clay hover:text-white transition-all shadow-lg flex items-center gap-1.5 active:scale-95",children:[l.jsx(nr,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"Sostituisci"})]}),l.jsxs("button",{type:"button",onClick:R,disabled:d,className:"sm:hidden px-3.5 py-2 rounded-xl bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider hover:bg-emerald-700 transition-all shadow-lg flex items-center gap-1.5",children:[l.jsx(xg,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"Fotocamera"})]}),l.jsxs("button",{type:"button",onClick:I,disabled:d,className:"px-4 py-2 rounded-xl bg-rose-600/90 text-white font-bold text-xs uppercase tracking-wider hover:bg-rose-700 transition-all shadow-lg flex items-center gap-1.5 active:scale-95",children:[l.jsx(hs,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"Rimuovi"})]})]})]}),l.jsxs("div",{className:"mt-2.5 px-1 flex items-center justify-between text-xs text-stone-600",children:[l.jsx("span",{className:"truncate max-w-[240px] sm:max-w-xs text-[11px] font-mono text-stone-500",children:M}),l.jsxs("a",{href:M,target:"_blank",rel:"noopener noreferrer",className:"text-clay hover:text-botanical-950 font-bold flex items-center gap-1 transition-colors text-[11px] shrink-0",children:[l.jsx("span",{children:"Apri intera"}),l.jsx(Jl,{className:"w-3 h-3"})]})]})]}):l.jsx("div",{onDragOver:N,onDragLeave:V,onDrop:z,onClick:B,className:`relative rounded-2xl border-2 border-dashed p-6 sm:p-8 text-center cursor-pointer transition-all duration-200 select-none ${S?"border-clay bg-petal/20 scale-[1.01]":"border-stone-300 hover:border-botanical-900 bg-cream/40 hover:bg-white"} ${d?"pointer-events-none opacity-80":""}`,children:d?l.jsxs("div",{className:"py-6 flex flex-col items-center justify-center space-y-4",children:[l.jsxs("div",{className:"relative",children:[l.jsx(nr,{className:"w-10 h-10 text-clay animate-spin"}),l.jsxs("span",{className:"absolute inset-0 flex items-center justify-center text-[10px] font-bold text-botanical-950",children:[p,"%"]})]}),l.jsxs("div",{className:"w-full max-w-xs space-y-1.5",children:[l.jsx("div",{className:"h-2 w-full bg-stone-200 rounded-full overflow-hidden",children:l.jsx("div",{className:"h-full bg-gradient-to-r from-clay via-rose-500 to-botanical-900 transition-all duration-300 rounded-full",style:{width:`${p}%`}})}),l.jsx("p",{className:"text-xs font-semibold text-botanical-950",children:"Caricamento su Cloudinary in corso..."}),l.jsx("p",{className:"text-[10px] text-stone-500",children:"Generazione URL sicuro HTTPS e ottimizzazione automatica"})]})]}):l.jsxs("div",{className:"space-y-4 py-3",children:[l.jsx("div",{className:"mx-auto w-14 h-14 rounded-2xl bg-botanical-50 border border-botanical-200/80 flex items-center justify-center text-botanical-950 shadow-sm transition-transform group-hover:scale-110",children:l.jsx(_g,{className:"w-6 h-6 text-clay"})}),l.jsxs("div",{className:"space-y-1",children:[l.jsx("p",{className:"text-sm font-bold text-botanical-950",children:"Trascina qui l'immagine del fiore o pianta"}),l.jsx("p",{className:"text-xs text-stone-500",children:"oppure clicca per sfogliare i file dal tuo computer"})]}),l.jsxs("div",{className:"pt-2 flex flex-wrap items-center justify-center gap-2.5",children:[l.jsxs("button",{type:"button",onClick:O=>{O.stopPropagation(),B()},className:"px-4 py-2 rounded-xl bg-botanical-950 hover:bg-clay text-white text-xs font-bold uppercase tracking-wider transition-all shadow-sm flex items-center gap-1.5 active:scale-95",children:[l.jsx(_g,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"Seleziona File"})]}),l.jsxs("button",{type:"button",onClick:O=>{O.stopPropagation(),R()},className:"px-4 py-2 rounded-xl bg-white hover:bg-stone-50 text-botanical-950 border border-stone-300 text-xs font-bold uppercase tracking-wider transition-all shadow-sm flex items-center gap-1.5 active:scale-95",children:[l.jsx(xg,{className:"w-3.5 h-3.5 text-clay"}),l.jsx("span",{children:"Scatta con Fotocamera"})]})]}),l.jsx("div",{className:"pt-2 text-[10px] text-stone-400",children:"Formati supportati: JPEG, PNG, WebP (max 10MB) • Preset: Unsigned Cloudinary"})]})}),v&&l.jsxs("div",{className:"p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5 animate-in fade-in",children:[l.jsx(eE,{className:"w-4 h-4 text-rose-600 shrink-0 mt-0.5"}),l.jsxs("div",{className:"flex-1",children:[l.jsx("span",{className:"font-bold",children:"Attenzione durante l'upload:"})," ",v]}),l.jsx("button",{type:"button",onClick:()=>y(null),className:"text-rose-600 hover:text-rose-900",children:l.jsx(hs,{className:"w-4 h-4"})})]})]})},yE=({isOpen:s,productToEdit:e,onClose:n,onSave:r,onDelete:o})=>{var q;const{categories:c}=yi(),[d,f]=ae.useState(""),[p,g]=ae.useState(((q=c[0])==null?void 0:q.id)||"bouquet"),[v,y]=ae.useState(45),[S,b]=ae.useState(45),[M,w]=ae.useState(10),[_,x]=ae.useState("Bestseller • Mazzo"),[P,U]=ae.useState(""),[N,V]=ae.useState(""),[z,I]=ae.useState(""),[B,R]=ae.useState(!1),[C,O]=ae.useState(38),[Z,Y]=ae.useState(15),[ue,me]=ae.useState(!1),[oe,fe]=ae.useState(!1);if(ae.useEffect(()=>{var k;e?(f(e.name),g(e.category),y(e.price),b(e.originalPrice||e.price),w(e.stockQuantity),x(e.badge),U(e.desc),V(e.dimensions||""),I(e.imageUrl||e.img||""),R(!!e.isPromo),O(e.price),Y(e.promoDiscountPct||15)):(f(""),g(((k=c[0])==null?void 0:k.id)||"bouquet"),y(45),b(45),w(12),x("Novità • Mazzo"),U("Composizione floreale fresca con fiori di stagione selezionati e riserva d’acqua agli steli."),V("Altezza 45cm • Diametro 30cm"),I(""),R(!1),O(38),Y(15))},[e,s]),!s)return null;const j=k=>{Y(k);const J=Math.round(S*(1-k/100));O(J)},pe=k=>{if(O(k),S>0){const J=Math.round((S-k)/S*100);Y(Math.max(1,J))}},se=k=>{w(k?10:0)},D=async k=>{if(k.preventDefault(),!d.trim()){alert("Inserisci il titolo del prodotto.");return}if(!z){alert("Aggiungi o scatta una foto del prodotto.");return}me(!0);try{const J=B?C:S;await r({name:d.trim(),category:p,price:J,originalPrice:B?S:J,stockQuantity:Number(M),badge:_.trim(),desc:P.trim(),dimensions:N.trim(),img:z,imageUrl:z,isPromo:B,promoDiscountPct:B?Z:void 0}),n()}catch(J){console.error("Error saving product:",J),alert("Si è verificato un errore durante il salvataggio.")}finally{me(!1)}},H=async()=>{if(!(!e||!o)&&window.confirm(`Sei sicuro di voler eliminare definitivamente "${e.name}" dal catalogo?`)){fe(!0);try{await o(e.id),n()}catch(k){console.error("Delete failed:",k)}finally{fe(!1)}}};return l.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md overflow-y-auto",children:l.jsxs("div",{className:"bg-white rounded-[2.2rem] max-w-2xl w-full shadow-2xl border border-stone-200 overflow-hidden my-auto max-h-[95vh] flex flex-col",children:[l.jsxs("div",{className:"p-5 sm:p-6 bg-cream border-b border-stone-200 flex items-center justify-between shrink-0",children:[l.jsxs("div",{children:[l.jsx("span",{className:"text-[10px] uppercase font-bold tracking-[0.25em] text-clay",children:"Gestione Catalogo VELORA"}),l.jsx("h3",{className:"font-serif text-2xl sm:text-3xl font-semibold text-botanical-950 leading-tight",children:e?`Modifica: ${e.name}`:"Aggiungi Nuovo Fiore / Vaso"})]}),l.jsx("button",{type:"button",onClick:n,className:"w-10 h-10 rounded-full bg-white hover:bg-stone-200 flex items-center justify-center text-stone-600 transition-colors shadow-sm",children:l.jsx(hs,{className:"w-5 h-5"})})]}),l.jsxs("form",{onSubmit:D,className:"p-5 sm:p-7 overflow-y-auto space-y-6 flex-1 text-xs",children:[l.jsxs("div",{className:"space-y-4",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block font-bold uppercase tracking-wider text-stone-700 mb-1",children:"Nome Creazione Botanica *"}),l.jsx("input",{type:"text",required:!0,value:d,onChange:k=>f(k.target.value),placeholder:"Es. Bouquet 'Tramonto di Positano'",className:"w-full px-4 py-3 rounded-xl border border-stone-300 text-sm bg-cream focus:outline-none focus:ring-2 focus:ring-botanical-900"})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3.5",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block font-bold uppercase tracking-wider text-stone-700 mb-1",children:"Categoria Catalogo"}),l.jsxs("select",{value:p,onChange:k=>g(k.target.value),className:"w-full px-3.5 py-3 rounded-xl border border-stone-300 text-xs bg-cream focus:outline-none focus:ring-1 focus:ring-botanical-900",children:[c.map(k=>l.jsx("option",{value:k.id,children:k.label},k.id)),!c.some(k=>k.id===p)&&p&&l.jsx("option",{value:p,children:p})]})]}),l.jsxs("div",{children:[l.jsxs("label",{className:"block font-bold uppercase tracking-wider text-stone-700 mb-1 flex items-center gap-1",children:[l.jsx(xf,{className:"w-3.5 h-3.5 text-clay"}),l.jsx("span",{children:"Badge Distintivo"})]}),l.jsx("input",{type:"text",value:_,onChange:k=>x(k.target.value),placeholder:"Es. Bestseller • Vaso Terracotta",className:"w-full px-4 py-3 rounded-xl border border-stone-300 text-xs bg-cream focus:outline-none focus:ring-1 focus:ring-botanical-900"})]})]})]}),l.jsxs("div",{className:"p-4 sm:p-5 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-4",children:[l.jsxs("h4",{className:"font-bold uppercase tracking-wider text-botanical-900 flex items-center gap-2",children:[l.jsx(rM,{className:"w-4 h-4 text-emerald-700"}),l.jsx("span",{children:"Prezzo e Disponibilità Stock"})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4 items-center",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block font-bold text-stone-600 mb-1",children:"Prezzo Base di Listino (€)"}),l.jsx("input",{type:"number",min:"1",step:"1",required:!0,value:S,onChange:k=>{const J=parseFloat(k.target.value)||0;b(J),B||y(J)},className:"w-full px-4 py-3 rounded-xl border border-stone-300 text-base font-bold text-botanical-950 bg-white"})]}),l.jsxs("div",{children:[l.jsxs("div",{className:"flex justify-between items-center mb-1",children:[l.jsxs("label",{className:"font-bold text-stone-600 flex items-center gap-1",children:[l.jsx(yx,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"Giacenza (Quantità)"})]}),l.jsx("span",{className:`font-bold px-2 py-0.5 rounded-full text-[10px] ${M>0?"bg-emerald-100 text-emerald-900":"bg-rose-100 text-rose-900"}`,children:M>0?"Disponibile":"Esaurito"})]}),l.jsxs("div",{className:"flex gap-2",children:[l.jsx("input",{type:"number",min:"0",value:M,onChange:k=>w(parseInt(k.target.value,10)||0),className:"w-24 px-3 py-2.5 rounded-xl border border-stone-300 font-bold text-center bg-white"}),l.jsx("button",{type:"button",onClick:()=>se(!1),className:`flex-1 py-2 rounded-xl font-bold uppercase transition-all ${M===0?"bg-rose-600 text-white shadow":"bg-white border border-stone-200 text-stone-600 hover:bg-stone-100"}`,children:"Segna Esaurito"}),l.jsx("button",{type:"button",onClick:()=>se(!0),className:`flex-1 py-2 rounded-xl font-bold uppercase transition-all ${M>0?"bg-emerald-700 text-white shadow":"bg-white border border-stone-200 text-stone-600 hover:bg-stone-100"}`,children:"In Stock"})]})]})]})]}),l.jsxs("div",{className:"p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-amber-200/90 space-y-4",children:[l.jsxs("div",{className:"flex items-center justify-between",children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx(pa,{className:"w-5 h-5 text-clay fill-clay"}),l.jsxs("div",{children:[l.jsx("h4",{className:"font-bold uppercase tracking-wider text-amber-950",children:"Metti in Offerta Speciale"}),l.jsx("p",{className:"text-[11px] text-amber-800",children:"Mostra il prezzo barrato e il badge dinamico sul sito"})]})]}),l.jsxs("label",{className:"relative inline-flex items-center cursor-pointer",children:[l.jsx("input",{type:"checkbox",checked:B,onChange:k=>R(k.target.checked),className:"sr-only peer"}),l.jsx("div",{className:"w-11 h-6 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-clay"})]})]}),B&&l.jsxs("div",{className:"pt-2 border-t border-amber-200/80 space-y-3 animate-in fade-in",children:[l.jsxs("div",{className:"grid grid-cols-2 gap-3",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block font-bold text-amber-900 mb-1",children:"Prezzo Scontato Finale (€)"}),l.jsx("input",{type:"number",min:"1",value:C,onChange:k=>pe(parseFloat(k.target.value)||0),className:"w-full px-3.5 py-2.5 rounded-xl border border-amber-300 bg-white font-bold text-clay text-sm"})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block font-bold text-amber-900 mb-1",children:"Sconto Applicato (%)"}),l.jsx("input",{type:"number",min:"1",max:"90",value:Z,onChange:k=>j(parseInt(k.target.value,10)||0),className:"w-full px-3.5 py-2.5 rounded-xl border border-amber-300 bg-white font-bold text-amber-950 text-sm"})]})]}),l.jsxs("div",{className:"p-3 bg-white rounded-xl border border-amber-200 flex items-center justify-between",children:[l.jsx("span",{className:"text-[11px] text-stone-500 font-semibold",children:"Anteprima Visiva Prezzo:"}),l.jsxs("div",{className:"flex items-baseline gap-2",children:[l.jsxs("span",{className:"text-sm text-stone-400 line-through",children:[S,",00 €"]}),l.jsxs("span",{className:"text-base font-bold text-clay",children:[C,",00 €"]}),l.jsxs("span",{className:"text-[10px] font-bold bg-clay text-white px-2 py-0.5 rounded-full",children:["-",Z,"%"]})]})]})]})]}),l.jsx("div",{className:"space-y-2",children:l.jsx(bx,{currentImageUrl:z,onImageUploaded:k=>I(k),onImageRemoved:()=>I(""),label:"Fotografia della Creazione Floreale o Pianta *",helperText:"Carica una foto da smartphone/PC o trascinala qui. L'immagine verrà inviata direttamente a Cloudinary con ottimizzazione automatica WebP/AVIF."})}),l.jsxs("div",{className:"space-y-3",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block font-bold uppercase tracking-wider text-stone-700 mb-1",children:"Descrizione Dettagliata"}),l.jsx("textarea",{rows:3,required:!0,value:P,onChange:k=>U(k.target.value),placeholder:"Descrivi i fiori, il profumo, la provenienza...",className:"w-full p-3.5 rounded-xl border border-stone-300 bg-cream text-xs focus:outline-none focus:ring-2 focus:ring-botanical-900"})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block font-bold uppercase tracking-wider text-stone-700 mb-1",children:"Dimensioni / Confezionamento"}),l.jsx("input",{type:"text",value:N,onChange:k=>V(k.target.value),placeholder:"Es. Altezza 50cm • Vaso Ø 22cm in terracotta",className:"w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-cream text-xs"})]})]}),l.jsxs("div",{className:"pt-4 border-t border-stone-200 flex flex-col-reverse sm:flex-row items-center justify-between gap-3",children:[e&&o?l.jsxs("button",{type:"button",disabled:oe,onClick:H,className:"w-full sm:w-auto px-4 py-3 text-rose-600 hover:bg-rose-50 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-colors",children:[l.jsx(ec,{className:"w-4 h-4"}),l.jsx("span",{children:oe?"Eliminazione...":"Elimina dal Catalogo"})]}):l.jsx("div",{}),l.jsxs("div",{className:"flex gap-2.5 w-full sm:w-auto",children:[l.jsx("button",{type:"button",onClick:n,className:"flex-1 sm:flex-none px-6 py-3 rounded-xl border border-stone-300 text-stone-700 font-bold uppercase hover:bg-stone-100 transition-colors",children:"Annulla"}),l.jsxs("button",{type:"submit",disabled:ue,className:"flex-1 sm:flex-none px-8 py-3 rounded-xl bg-botanical-950 hover:bg-clay text-white font-bold uppercase tracking-wider transition-all shadow-xl flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50",children:[l.jsx(If,{className:"w-4 h-4"}),l.jsx("span",{children:ue?"Salvataggio...":"Salva Prodotto"})]})]})]})]})]})})},SE=[{id:"standard",label:"Standard Bottega",dotClass:"bg-botanical-950"},{id:"natale",label:"Natale & Feste",dotClass:"bg-gradient-to-r from-[#133A2A] to-[#7A1C1C]"},{id:"san_valentino",label:"San Valentino",dotClass:"bg-gradient-to-r from-[#7A162E] to-[#9F1239]"},{id:"festa_della_mamma",label:"Festa della Mamma",dotClass:"bg-gradient-to-r from-[#7E2B5B] to-[#B44B79]"},{id:"primavera",label:"Offerta Lampo / Primavera",dotClass:"bg-gradient-to-r from-[#1E4430] to-[#C86D5B]"}],bE=()=>{const{announcement:s,updateAnnouncement:e}=yi(),[n,r]=ae.useState(s.message),[o,c]=ae.useState(s.badge),[d,f]=ae.useState(s.secondaryNotice),[p,g]=ae.useState(s.active),[v,y]=ae.useState(s.specialEvent||"standard"),[S,b]=ae.useState(!1),[M,w]=ae.useState(!1),[_,x]=ae.useState(null);ae.useEffect(()=>{r(s.message),c(s.badge),f(s.secondaryNotice),g(s.active),y(s.specialEvent||"standard")},[s]);const P=async I=>{c(I.badge),r(I.message),f(I.secondary),y(I.specialEvent),g(!0),b(!0),x(null);try{await e({badge:I.badge,message:I.message,secondaryNotice:I.secondary,specialEvent:I.specialEvent,active:!0}),V()}catch(B){x((B==null?void 0:B.message)||"Errore durante il salvataggio del banner su MongoDB.")}finally{b(!1)}},U=async I=>{I.preventDefault(),b(!0),x(null);try{await e({badge:o.trim(),message:n.trim(),secondaryNotice:d.trim(),active:p,specialEvent:v}),V()}catch(B){x((B==null?void 0:B.message)||"Errore durante il salvataggio del banner su MongoDB.")}finally{b(!1)}},N=async I=>{g(I),x(null);try{await e({active:I})}catch(B){x((B==null?void 0:B.message)||"Errore durante l’aggiornamento della visibilità del banner.")}},V=()=>{w(!0),setTimeout(()=>w(!1),3500)},z=Df(v,p);return l.jsxs("div",{className:"bg-white rounded-[2rem] p-6 sm:p-8 border border-stone-200 shadow-xl space-y-6",children:[l.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-stone-200",children:[l.jsxs("div",{children:[l.jsxs("span",{className:"text-[10px] uppercase font-bold tracking-[0.25em] text-clay flex items-center gap-1.5",children:[l.jsx(_x,{className:"w-3.5 h-3.5"}),"Top Announcement Bar & Tema Intestazione"]}),l.jsx("h3",{className:"font-serif text-2xl sm:text-3xl font-semibold text-botanical-950 mt-0.5",children:"Banner Promozionale Superiore"}),l.jsx("p",{className:"text-xs text-stone-500 mt-1",children:"Modifica in tempo reale l'annuncio e adatta i colori della parte alta del sito in base all'evento selezionato."})]}),l.jsxs("div",{className:"flex items-center gap-3 bg-stone-50 px-4 py-2 rounded-2xl border border-stone-200",children:[l.jsx("span",{className:"text-xs font-bold text-stone-700",children:p?"Banner Attivo":"Banner Nascosto"}),l.jsxs("label",{className:"relative inline-flex items-center cursor-pointer",children:[l.jsx("input",{type:"checkbox",checked:p,onChange:I=>N(I.target.checked),className:"sr-only peer"}),l.jsx("div",{className:"w-11 h-6 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"})]})]})]}),_&&l.jsxs("div",{className:"p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-center gap-2",children:[l.jsx(Li,{className:"w-4 h-4 text-rose-600 shrink-0"}),l.jsx("span",{children:_})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2.5",children:"Modelli Rapidi per Festività & Eventi (aggiornano testo e tema in un click):"}),l.jsxs("div",{className:"flex flex-wrap gap-2 text-xs",children:[l.jsxs("button",{type:"button",disabled:S,onClick:()=>P({badge:"VELORA:",message:"Consegna espressa a mano garantita in tutta Roma dalla nostra bottega di Tor Lupara",secondary:"🚚 Mezzo refrigerato a domicilio • 💌 Biglietto a mano incluso",specialEvent:"standard"}),className:"px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50",children:[l.jsx(nr,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"Standard Bottega"})]}),l.jsxs("button",{type:"button",disabled:S,onClick:()=>P({badge:"❤️ SPECIALE SAN VALENTINO:",message:"Prenota il bouquet di rose per la tua dolce metà. Consegna garantita il 14 Febbraio!",secondary:"🌹 Rosa d'Omaggio nei primi 50 ordini • 💌 Biglietto ceralacca gratis",specialEvent:"san_valentino"}),className:"px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-200 font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50",children:[l.jsx(vx,{className:"w-3.5 h-3.5 text-rose-600 fill-rose-600"}),l.jsx("span",{children:"San Valentino"})]}),l.jsxs("button",{type:"button",disabled:S,onClick:()=>P({badge:"🌸 FESTA DELLA MAMMA:",message:"Dille quanto le vuoi bene con le peonie fresche di giornata di VELORA.",secondary:"💐 Mazzi primaverili freschi • 💌 Dedica personalizzata inclusa",specialEvent:"festa_della_mamma"}),className:"px-3.5 py-2 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-900 border border-pink-200 font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50",children:[l.jsx(ya,{className:"w-3.5 h-3.5 text-pink-600"}),l.jsx("span",{children:"Festa della Mamma"})]}),l.jsxs("button",{type:"button",disabled:S,onClick:()=>P({badge:"⚡ PROMOZIONE LAMPO:",message:"Sconto esclusivo 15% su tutti i vasi e composizioni ordinati per oggi!",secondary:"🔥 Selezione in offerta attiva • Valido in tutta Roma",specialEvent:"primavera"}),className:"px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50",children:[l.jsx(KM,{className:"w-3.5 h-3.5 text-amber-600"}),l.jsx("span",{children:"Offerta Lampo 15%"})]}),l.jsxs("button",{type:"button",disabled:S,onClick:()=>P({badge:"🎄 MAGIA DEL NATALE:",message:"Centrotavola profumati con pino nobile, cannella e candele artigianali in pronta consegna.",secondary:"✨ Prenota prima del 20 Dicembre • Consegna refrigerata garantita",specialEvent:"natale"}),className:"px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50",children:[l.jsx(lM,{className:"w-3.5 h-3.5 text-emerald-600"}),l.jsx("span",{children:"Natale & Feste"})]})]})]}),l.jsxs("form",{onSubmit:U,className:"space-y-5 text-xs",children:[l.jsxs("div",{children:[l.jsxs("label",{className:"block font-bold uppercase text-stone-600 mb-2 flex items-center gap-1.5",children:[l.jsx(PM,{className:"w-3.5 h-3.5 text-clay"}),l.jsx("span",{children:"Tema Visivo Parte Alta del Sito"})]}),l.jsx("div",{className:"flex flex-wrap gap-2",children:SE.map(I=>{const B=v===I.id;return l.jsxs("button",{type:"button",onClick:()=>y(I.id),className:`px-3.5 py-2 rounded-xl border font-bold flex items-center gap-2 transition-all ${B?"bg-botanical-950 text-white border-botanical-950 shadow-md scale-[1.02]":"bg-cream text-stone-700 border-stone-300 hover:border-botanical-800"}`,children:[l.jsx("span",{className:`w-3.5 h-3.5 rounded-full border border-white/50 ${I.dotClass}`}),l.jsx("span",{children:$l[I.id].label})]},I.id)})})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block font-bold uppercase text-stone-600 mb-1",children:"Badge Evidenziato"}),l.jsx("input",{type:"text",value:o,onChange:I=>c(I.target.value),placeholder:"Es. VELORA: o SPECIALE:",className:"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-cream font-bold text-botanical-950"})]}),l.jsxs("div",{className:"sm:col-span-2",children:[l.jsx("label",{className:"block font-bold uppercase text-stone-600 mb-1",children:"Messaggio Principale dell'Annuncio"}),l.jsx("input",{type:"text",required:!0,value:n,onChange:I=>r(I.target.value),placeholder:"Testo visibile a tutti i visitatori...",className:"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-cream text-stone-800"})]})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block font-bold uppercase text-stone-600 mb-1",children:"Testo Secondario (Desktop)"}),l.jsx("input",{type:"text",value:d,onChange:I=>f(I.target.value),placeholder:"Es. Consegna a mano in tutta Roma • Biglietto incluso...",className:"w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-cream text-stone-800"})]}),l.jsxs("div",{className:"pt-2",children:[l.jsxs("label",{className:"block text-[11px] font-bold uppercase tracking-wider text-stone-400 mb-2",children:["Anteprima Esatta sul Negozio (Tema: ",z.label,"):"]}),l.jsxs("div",{className:`${z.announcementBar} text-xs py-2.5 px-4 rounded-xl shadow-inner flex flex-wrap justify-between items-center gap-2 transition-all duration-300`,children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx("span",{className:`w-2 h-2 rounded-full ${z.announcementDot} animate-ping`}),l.jsxs("span",{className:"text-[11px] sm:text-xs",children:[l.jsx("strong",{children:o})," ",n]})]}),l.jsx("div",{className:"text-[11px] opacity-90 hidden sm:block",children:d})]})]}),l.jsxs("div",{className:"pt-3 flex items-center justify-between",children:[M?l.jsxs("span",{className:"text-emerald-700 font-bold flex items-center gap-1.5 text-xs",children:[l.jsx(If,{className:"w-4 h-4"})," Banner e tema aggiornati su MongoDB!"]}):l.jsx("div",{}),l.jsx("button",{type:"submit",disabled:S,className:"px-6 py-3 bg-botanical-950 hover:bg-clay text-white rounded-xl font-bold uppercase tracking-wider shadow-lg transition-all active:scale-95 disabled:opacity-50",children:S?"Salvataggio...":"Pubblica Banner Ora"})]})]})]})},yg=[1,2,3,4],Md=s=>({id:`soul-${s}`,orderIndex:s,tag:"",title:"",shortDescription:"",fullDescription:"",imageUrl:""}),wE=()=>{const[s,e]=ae.useState(yg.map(Md)),[n,r]=ae.useState(!0),[o,c]=ae.useState(null),[d,f]=ae.useState(null),[p,g]=ae.useState({}),v=async()=>{r(!0),c(null);try{const w=await Sf();e(yg.map(_=>w.find(x=>x.id===`soul-${_}`)||Md(_)))}catch(w){c((w==null?void 0:w.message)||"Impossibile caricare le card dal server.")}finally{r(!1)}};ae.useEffect(()=>{v()},[]);const y=(w,_)=>{e(x=>x.map(P=>P.id===w?{...P,..._}:P)),g(x=>({...x,[w]:null}))},S=async w=>{f(w.id),g(_=>({..._,[w.id]:null}));try{const _=await Tg({...w,tag:w.tag.trim(),title:w.title.trim(),shortDescription:w.shortDescription.trim(),fullDescription:w.fullDescription.trim(),imageUrl:w.imageUrl.trim()});e(x=>x.map(P=>P.id===_.id?{...Md(P.orderIndex),..._}:P)),g(x=>({...x,[w.id]:{type:"success",text:"Salvato su MongoDB."}}))}catch(_){g(x=>({...x,[w.id]:{type:"error",text:(_==null?void 0:_.message)||"Salvataggio non riuscito."}}))}finally{f(null)}},b="w-full px-3 py-2.5 rounded-xl border border-stone-300 bg-white text-sm text-stone-800 focus:outline-none focus:ring-2 focus:ring-botanical-900/30 focus:border-botanical-900",M="block font-bold uppercase tracking-wider text-stone-700 mb-1 text-[11px]";return l.jsxs("div",{className:"space-y-6",children:[l.jsxs("div",{className:"bg-white rounded-[2rem] p-6 sm:p-8 border border-stone-200 shadow-xl",children:[l.jsxs("span",{className:"text-[10px] uppercase font-bold tracking-[0.25em] text-clay flex items-center gap-1.5",children:[l.jsx(ya,{className:"w-3.5 h-3.5"}),"Sezione 4 Anime (Carosello)"]}),l.jsx("h3",{className:"font-serif text-3xl font-bold text-botanical-950 mt-1",children:"Le Quattro Anime"}),l.jsx("p",{className:"text-xs text-stone-500 mt-1 max-w-2xl",children:"Le card visibili nella home. Testi e foto sono salvati su MongoDB e Cloudinary: sopravvivono a riavvii e nuovi rilasci. Le card non ancora compilate non compaiono sul sito."})]}),n&&l.jsxs("div",{className:"p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2.5",children:[l.jsx(nr,{className:"w-4 h-4 animate-spin text-clay shrink-0"}),l.jsx("span",{children:"Caricamento delle card da MongoDB in corso..."})]}),o&&l.jsxs("div",{className:"p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-center justify-between gap-3",children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx(Li,{className:"w-4 h-4 text-rose-600 shrink-0"}),l.jsx("span",{children:o})]}),l.jsx("button",{type:"button",onClick:v,className:"px-4 py-2 rounded-full bg-botanical-950 text-white font-bold uppercase tracking-wider",children:"Riprova"})]}),!n&&!o&&l.jsx("div",{className:"grid grid-cols-1 xl:grid-cols-2 gap-6",children:s.map(w=>{const _=p[w.id],x=d===w.id;return l.jsxs("form",{onSubmit:P=>{P.preventDefault(),S(w)},className:"bg-white rounded-[2rem] p-6 border border-stone-200 shadow-lg space-y-4 text-xs",children:[l.jsxs("div",{className:"flex items-center gap-3 pb-3 border-b border-stone-200",children:[l.jsx("span",{className:"w-10 h-10 rounded-full bg-botanical-950 text-white font-serif text-lg flex items-center justify-center",children:String(w.orderIndex).padStart(2,"0")}),l.jsxs("div",{children:[l.jsxs("span",{className:"text-[10px] uppercase font-bold tracking-widest text-clay",children:["Card ",w.orderIndex," di 4"]}),l.jsx("p",{className:"font-serif text-lg font-semibold text-botanical-950 leading-tight",children:w.title||"Da compilare"})]})]}),l.jsxs("div",{children:[l.jsx("label",{className:M,children:"Tag"}),l.jsx("input",{className:b,value:w.tag,onChange:P=>y(w.id,{tag:P.target.value})})]}),l.jsxs("div",{children:[l.jsx("label",{className:M,children:"Titolo"}),l.jsx("input",{className:b,value:w.title,onChange:P=>y(w.id,{title:P.target.value})})]}),l.jsxs("div",{children:[l.jsx("label",{className:M,children:"Descrizione breve (sulla card)"}),l.jsx("input",{className:b,value:w.shortDescription,onChange:P=>y(w.id,{shortDescription:P.target.value})})]}),l.jsxs("div",{children:[l.jsx("label",{className:M,children:"Descrizione modale (testo completo)"}),l.jsx("textarea",{rows:4,className:b,value:w.fullDescription,onChange:P=>y(w.id,{fullDescription:P.target.value})})]}),l.jsx(bx,{currentImageUrl:w.imageUrl,onImageUploaded:P=>y(w.id,{imageUrl:P}),onImageRemoved:()=>y(w.id,{imageUrl:""}),label:"Immagine della card",helperText:"Carica una foto (Cloudinary) oppure incolla un URL qui sotto."}),l.jsxs("div",{children:[l.jsx("label",{className:M,children:"URL immagine"}),l.jsx("input",{className:b,placeholder:"https://res.cloudinary.com/...",value:w.imageUrl,onChange:P=>y(w.id,{imageUrl:P.target.value})})]}),l.jsxs("div",{className:"flex items-center justify-between gap-3 pt-2",children:[l.jsx("div",{className:"min-h-[1.25rem]",children:_&&l.jsxs("span",{className:`flex items-center gap-1.5 font-semibold ${_.type==="success"?"text-emerald-700":"text-rose-700"}`,children:[_.type==="success"?l.jsx(Dr,{className:"w-4 h-4"}):l.jsx(Li,{className:"w-4 h-4"}),_.text]})}),l.jsxs("button",{type:"submit",disabled:x,className:"px-6 py-3 rounded-full bg-botanical-950 hover:bg-clay disabled:opacity-60 text-white font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-2 shadow-md",children:[x?l.jsx(nr,{className:"w-4 h-4 animate-spin"}):l.jsx(OM,{className:"w-4 h-4"}),l.jsx("span",{children:x?"Salvataggio...":"Salva card"})]})]})]},w.id)})})]})},ME=({onBackToStore:s})=>{const{isAuthenticated:e,user:n,login:r,changeCredentials:o,logout:c,isLoading:d}=Sv(),{allProducts:f,categories:p,getCategoryLabel:g,addCategory:v,renameCategory:y,deleteCategory:S,isLoading:b,catalogError:M,refreshCatalog:w,addProduct:_,updateProduct:x,deleteProduct:P,toggleStock:U,toggleOffer:N,announcement:V,deliverySettings:z,updateDeliverySettings:I,orders:B,refreshOrders:R,updateOrderStatus:C}=yi(),[O,Z]=ae.useState(null),[Y,ue]=ae.useState(""),[me,oe]=ae.useState(null),[fe,j]=ae.useState(""),[pe,se]=ae.useState(null),[D,H]=ae.useState(!1),[q,k]=ae.useState(""),[J,ge]=ae.useState(""),[xe,Ce]=ae.useState(null),[je,Ge]=ae.useState(!1),[ft,Mt]=ae.useState("catalog"),[ct,G]=ae.useState(""),[It,ut]=ae.useState("all"),[gt,Ye]=ae.useState(!1),[Tt,We]=ae.useState(null),[L,T]=ae.useState(z.standardShippingFee),[ie,ye]=ae.useState(z.freeShippingEnabled),[Se,ve]=ae.useState(z.freeShippingThreshold),[Xe,Re]=ae.useState(z.deliveryArea),[Ue,dt]=ae.useState(null),[Ee,ze]=ae.useState(!1),[Qe,it]=ae.useState((n==null?void 0:n.username)||""),[Oe,pt]=ae.useState(""),[rt,Ct]=ae.useState(""),[$,Pe]=ae.useState(""),[he,_e]=ae.useState(null),[Le,Ne]=ae.useState(null),[ot,Ut]=ae.useState(!1);ae.useEffect(()=>{T(z.standardShippingFee),ye(z.freeShippingEnabled),ve(z.freeShippingThreshold),Re(z.deliveryArea)},[z]),ae.useEffect(()=>{n!=null&&n.username&&it(n.username)},[n]),ae.useEffect(()=>{ft==="orders"&&R()},[ft]);const Kt=async le=>{le.preventDefault(),Ce(null),Ge(!0);try{const Je=await r(q.trim(),J);Je.success?(k(""),ge("")):Ce(Je.error||"Credenziali non valide.")}catch{Ce("Impossibile accedere al servizio.")}finally{Ge(!1)}},xt=ae.useMemo(()=>{const le=f.length,Je=f.filter(Mi=>Mi.stockQuantity>0).length,En=f.filter(Mi=>Mi.stockQuantity===0).length,si=f.filter(Mi=>Mi.isPromo).length,Yn=B.length;return{total:le,inStock:Je,outOfStock:En,inPromo:si,ordersCount:Yn}},[f,B]),sn=ae.useMemo(()=>f.filter(le=>ct===""||le.name.toLowerCase().includes(ct.toLowerCase())||le.desc.toLowerCase().includes(ct.toLowerCase())||le.badge.toLowerCase().includes(ct.toLowerCase())?It==="all"?!0:It==="stock"?le.stockQuantity>0:It==="out_of_stock"?le.stockQuantity===0:It==="promo"?!!le.isPromo:le.category===It:!1),[f,ct,It]),fn=()=>{We(null),Ye(!0)},Ui=le=>{We(le),Ye(!0)},bi=async le=>{Z(null),Tt?(await x(Tt.id,le),Z({type:"success",text:"Prodotto aggiornato con successo su MongoDB!"})):(await _(le),Z({type:"success",text:"Nuova creazione salvata con successo su MongoDB!"})),setTimeout(()=>Z(null),4e3)},qn=async le=>{Z(null);try{await P(le),Z({type:"success",text:"Articolo eliminato definitivamente da MongoDB."}),setTimeout(()=>Z(null),4e3)}catch(Je){Z({type:"error",text:(Je==null?void 0:Je.message)||"Errore durante l’eliminazione dal database MongoDB."})}},ri=async le=>{if(le.preventDefault(),!!Y.trim()){H(!0),se(null);try{const Je=await v(Y);ue(""),se({type:"success",text:`Categoria "${Je.label}" aggiunta e salvata su MongoDB.`}),setTimeout(()=>se(null),4e3)}catch(Je){se({type:"error",text:(Je==null?void 0:Je.message)||"Errore durante la creazione della categoria."})}finally{H(!1)}}},ki=(le,Je)=>{oe(le),j(Je),se(null)},Fi=async le=>{if(fe.trim()){H(!0),se(null);try{await y(le,fe),oe(null),j(""),se({type:"success",text:"Nome categoria aggiornato su MongoDB e visibile subito nel negozio!"}),setTimeout(()=>se(null),4e3)}catch(Je){se({type:"error",text:(Je==null?void 0:Je.message)||"Errore durante la modifica della categoria."})}finally{H(!1)}}},wi=async(le,Je)=>{const En=f.filter(Yn=>Yn.category===le).length,si=En>0?`La categoria "${Je}" contiene ${En} articoli. Rimuovendola, gli articoli resteranno visibili sotto "Tutti" e potranno essere riassegnati. Confermi?`:`Sei sicuro di voler rimuovere la categoria "${Je}"?`;if(window.confirm(si)){H(!0),se(null);try{await S(le),It===le&&ut("all"),se({type:"success",text:`Categoria "${Je}" rimossa definitivamente da MongoDB.`}),setTimeout(()=>se(null),4e3)}catch(Yn){se({type:"error",text:(Yn==null?void 0:Yn.message)||"Errore durante la rimozione della categoria."})}finally{H(!1)}}},ps=async le=>{le.preventDefault(),ze(!0),dt(null);try{await I({standardShippingFee:Number(L),freeShippingEnabled:ie,freeShippingThreshold:Number(Se),deliveryArea:Xe.trim()||"tutta Roma"}),dt("✓ Tariffe di consegna e politiche di spedizione aggiornate con successo!"),setTimeout(()=>dt(null),4e3)}catch{dt("Errore durante il salvataggio delle impostazioni di consegna.")}finally{ze(!1)}},sr=async le=>{if(le.preventDefault(),_e(null),Ne(null),!Oe){Ne("La password attuale è obbligatoria per confermare la modifica.");return}if(rt.length<6){Ne("La nuova password deve contenere almeno 6 caratteri.");return}if(rt!==$){Ne("La nuova password e la conferma non coincidono.");return}Ut(!0);try{const Je=await o(Oe,Qe,rt);Je.success?(_e(Je.message||"Credenziali aggiornate con successo su MongoDB!"),pt(""),Ct(""),Pe("")):Ne(Je.error||"Errore durante l'aggiornamento delle credenziali.")}catch{Ne("Impossibile contattare il server per aggiornare le credenziali.")}finally{Ut(!1)}},Or=()=>{s?s():(window.location.hash="",window.scrollTo({top:0,behavior:"smooth"}))};return!e&&!d?l.jsxs("div",{className:"min-h-screen bg-cream flex flex-col justify-center items-center p-4 sm:p-6 relative select-none",children:[l.jsxs("button",{onClick:Or,className:"absolute top-6 left-6 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-600 hover:text-botanical-950 transition-colors bg-white/80 backdrop-blur-md px-4 py-2.5 rounded-full shadow-sm border border-stone-200",children:[l.jsx(Fw,{className:"w-4 h-4"}),l.jsx("span",{children:"Torna al Negozio"})]}),l.jsxs("div",{className:"max-w-md w-full bg-white rounded-[2.5rem] p-7 sm:p-10 shadow-2xl border border-stone-200 space-y-6",children:[l.jsxs("div",{className:"text-center space-y-2",children:[l.jsx(Ql,{size:"lg",variant:"dark"}),l.jsxs("div",{className:"pt-3",children:[l.jsx("span",{className:"px-3 py-1 rounded-full bg-botanical-950 text-petal text-[10px] font-bold uppercase tracking-[0.25em]",children:"Pannello Riservato Fiorista"}),l.jsx("h2",{className:"font-serif text-3xl font-semibold text-botanical-950 mt-2",children:"Accesso Dashboard"}),l.jsx("p",{className:"text-xs text-stone-500",children:"Gestisci catalogo prodotti, ordini ricevuti, tariffe di consegna e sicurezza."})]})]}),xe&&l.jsxs("div",{className:"p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-center gap-2 animate-in fade-in",children:[l.jsx(Li,{className:"w-4 h-4 text-rose-600 shrink-0"}),l.jsx("span",{children:xe})]}),l.jsxs("form",{onSubmit:Kt,className:"space-y-4 text-xs",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block font-bold uppercase tracking-wider text-stone-600 mb-1",children:"Username / Identificativo"}),l.jsx("input",{type:"text",required:!0,value:q,onChange:le=>k(le.target.value),placeholder:"Inserisci username o email...",className:"w-full px-4 py-3 rounded-xl border border-stone-300 bg-cream text-stone-800 focus:outline-none focus:ring-2 focus:ring-botanical-900 font-medium placeholder:text-stone-400"})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block font-bold uppercase tracking-wider text-stone-600 mb-1",children:"Password Amministratore"}),l.jsx("input",{type:"password",required:!0,value:J,onChange:le=>ge(le.target.value),placeholder:"••••••••",className:"w-full px-4 py-3 rounded-xl border border-stone-300 bg-cream text-stone-800 focus:outline-none focus:ring-2 focus:ring-botanical-900 font-medium placeholder:text-stone-400"})]}),l.jsxs("button",{type:"submit",disabled:je,className:"w-full py-4 bg-botanical-950 hover:bg-clay text-white rounded-2xl font-bold uppercase tracking-widest transition-all shadow-xl flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50",children:[l.jsx(mf,{className:"w-4 h-4"}),l.jsx("span",{children:je?"Verifica in corso...":"Accedi al Pannello →"})]})]})]})]}):l.jsxs("div",{className:"min-h-screen bg-[#F6F4EE] text-stone-800 font-sans antialiased pb-24",children:[l.jsx("header",{className:"sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-stone-200/80 shadow-sm py-3 px-4 sm:px-8",children:l.jsxs("div",{className:"max-w-7xl mx-auto flex items-center justify-between gap-4",children:[l.jsxs("div",{className:"flex items-center gap-3",children:[l.jsx(Ql,{size:"sm",variant:"dark",showTagline:!1}),l.jsxs("div",{className:"hidden sm:block pl-3 border-l border-stone-300",children:[l.jsx("span",{className:"text-[10px] uppercase font-bold tracking-[0.25em] text-clay block",children:"Dashboard Amministrazione"}),l.jsxs("span",{className:"text-xs text-stone-500 font-medium",children:["Connesso come: ",l.jsx("strong",{className:"text-botanical-950",children:(n==null?void 0:n.username)||"Titolare"})]})]})]}),l.jsxs("div",{className:"flex items-center gap-2 sm:gap-3",children:[l.jsxs("button",{onClick:Or,className:"px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-botanical-950 text-xs font-bold transition-colors flex items-center gap-1.5",children:[l.jsx(qM,{className:"w-3.5 h-3.5 text-clay"}),l.jsx("span",{className:"hidden sm:inline",children:"Vedi Negozio Online"})]}),l.jsxs("button",{onClick:c,className:"p-2 sm:px-3 sm:py-2 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-600 text-xs font-bold transition-colors flex items-center gap-1.5",title:"Disconnetti",children:[l.jsx(yM,{className:"w-4 h-4"}),l.jsx("span",{className:"hidden sm:inline",children:"Esci"})]})]})]})}),l.jsxs("main",{className:"max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-6",children:[l.jsxs("div",{className:"grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5",children:[l.jsxs("div",{className:"bg-white p-4 sm:p-5 rounded-2xl border border-stone-200 shadow-sm flex items-center justify-between",children:[l.jsxs("div",{children:[l.jsx("span",{className:"text-[10px] uppercase font-bold tracking-wider text-stone-500",children:"Totale Creazioni"}),l.jsx("p",{className:"text-2xl sm:text-3xl font-serif font-bold text-botanical-950 mt-0.5",children:xt.total})]}),l.jsx("div",{className:"w-10 h-10 rounded-xl bg-botanical-50 text-botanical-900 flex items-center justify-center font-bold",children:"🌿"})]}),l.jsxs("div",{className:"bg-white p-4 sm:p-5 rounded-2xl border border-stone-200 shadow-sm flex items-center justify-between",children:[l.jsxs("div",{children:[l.jsx("span",{className:"text-[10px] uppercase font-bold tracking-wider text-stone-500",children:"Disponibili (In Stock)"}),l.jsx("p",{className:"text-2xl sm:text-3xl font-serif font-bold text-emerald-700 mt-0.5",children:xt.inStock})]}),l.jsx("div",{className:"w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center",children:l.jsx(xx,{className:"w-5 h-5"})})]}),l.jsxs("div",{className:"bg-white p-4 sm:p-5 rounded-2xl border border-stone-200 shadow-sm flex items-center justify-between",children:[l.jsxs("div",{children:[l.jsx("span",{className:"text-[10px] uppercase font-bold tracking-wider text-stone-500",children:"Ordini Ricevuti"}),l.jsx("p",{className:"text-2xl sm:text-3xl font-serif font-bold text-botanical-950 mt-0.5",children:xt.ordersCount})]}),l.jsx("div",{className:"w-10 h-10 rounded-xl bg-amber-50 text-clay flex items-center justify-center",children:l.jsx(aa,{className:"w-5 h-5"})})]}),l.jsxs("div",{className:"bg-white p-4 sm:p-5 rounded-2xl border border-stone-200 shadow-sm flex items-center justify-between",children:[l.jsxs("div",{children:[l.jsx("span",{className:"text-[10px] uppercase font-bold tracking-wider text-stone-500",children:"Tariffa Consegna"}),l.jsxs("p",{className:"text-2xl sm:text-3xl font-serif font-bold text-clay mt-0.5",children:[z.standardShippingFee.toFixed(2)," €"]})]}),l.jsx("div",{className:"w-10 h-10 rounded-xl bg-stone-50 text-stone-700 flex items-center justify-center",children:l.jsx(vf,{className:"w-5 h-5"})})]})]}),l.jsxs("div",{className:"flex border-b border-stone-300 gap-2 sm:gap-4 text-xs font-bold uppercase tracking-wider overflow-x-auto pb-1",children:[l.jsxs("button",{onClick:()=>Mt("catalog"),className:`pb-3 px-2 border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${ft==="catalog"?"border-botanical-950 text-botanical-950 font-bold":"border-transparent text-stone-500 hover:text-stone-800"}`,children:[l.jsx(yx,{className:"w-4 h-4"}),l.jsxs("span",{children:["Catalogo Prodotti (",f.length,")"]})]}),l.jsxs("button",{onClick:()=>Mt("categories"),className:`pb-3 px-2 border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${ft==="categories"?"border-botanical-950 text-botanical-950 font-bold":"border-transparent text-stone-500 hover:text-stone-800"}`,children:[l.jsx(xf,{className:"w-4 h-4"}),l.jsxs("span",{children:["Categorie (",p.length,")"]})]}),l.jsxs("button",{onClick:()=>Mt("orders"),className:`pb-3 px-2 border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${ft==="orders"?"border-botanical-950 text-botanical-950 font-bold":"border-transparent text-stone-500 hover:text-stone-800"}`,children:[l.jsx(aa,{className:"w-4 h-4"}),l.jsxs("span",{children:["Ordini Ricevuti (",B.length,")"]})]}),l.jsxs("button",{onClick:()=>Mt("souls"),className:`pb-3 px-2 border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${ft==="souls"?"border-botanical-950 text-botanical-950 font-bold":"border-transparent text-stone-500 hover:text-stone-800"}`,children:[l.jsx(ya,{className:"w-4 h-4"}),l.jsx("span",{children:"Sezione 4 Anime (Carosello)"})]}),l.jsxs("button",{onClick:()=>Mt("logistics"),className:`pb-3 px-2 border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${ft==="logistics"?"border-botanical-950 text-botanical-950 font-bold":"border-transparent text-stone-500 hover:text-stone-800"}`,children:[l.jsx(vf,{className:"w-4 h-4"}),l.jsx("span",{children:"Tariffe & Spedizioni"})]}),l.jsxs("button",{onClick:()=>Mt("announcement"),className:`pb-3 px-2 border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${ft==="announcement"?"border-botanical-950 text-botanical-950 font-bold":"border-transparent text-stone-500 hover:text-stone-800"}`,children:[l.jsx(_x,{className:"w-4 h-4"}),l.jsx("span",{children:"Top Announcement"}),V.active&&l.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-500"})]}),l.jsxs("button",{onClick:()=>Mt("security"),className:`pb-3 px-2 border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap ${ft==="security"?"border-botanical-950 text-botanical-950 font-bold":"border-transparent text-stone-500 hover:text-stone-800"}`,children:[l.jsx(mM,{className:"w-4 h-4"}),l.jsx("span",{children:"Account & Sicurezza"})]})]}),ft==="catalog"&&l.jsxs("div",{className:"space-y-5",children:[b&&l.jsxs("div",{className:"p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2.5",children:[l.jsx(nr,{className:"w-4 h-4 animate-spin text-clay shrink-0"}),l.jsx("span",{children:"Sincronizzazione catalogo con MongoDB (Render) in corso..."})]}),M&&l.jsxs("div",{className:"p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-center justify-between gap-3",children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsx(Li,{className:"w-4 h-4 text-rose-600 shrink-0"}),l.jsx("span",{children:M})]}),l.jsx("button",{type:"button",onClick:w,className:"px-3 py-1.5 rounded-lg bg-rose-700 text-white font-bold uppercase text-[10px] shrink-0",children:"Riprova"})]}),O&&l.jsxs("div",{className:`p-3.5 rounded-2xl border text-xs flex items-center gap-2 ${O.type==="success"?"bg-emerald-50 border-emerald-200 text-emerald-900":"bg-rose-50 border-rose-200 text-rose-900"}`,children:[O.type==="success"?l.jsx(Dr,{className:"w-4 h-4 text-emerald-600 shrink-0"}):l.jsx(Li,{className:"w-4 h-4 text-rose-600 shrink-0"}),l.jsx("span",{children:O.text})]}),l.jsxs("div",{className:"bg-white p-4 sm:p-5 rounded-2xl border border-stone-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4",children:[l.jsxs("div",{className:"relative flex-1",children:[l.jsx(jM,{className:"w-4 h-4 text-stone-400 absolute left-3.5 top-3.5"}),l.jsx("input",{type:"text",value:ct,onChange:le=>G(le.target.value),placeholder:"Cerca per titolo, fiore o categoria...",className:"w-full pl-9 pr-4 py-2.5 rounded-xl border border-stone-200 text-xs bg-cream focus:outline-none focus:ring-1 focus:ring-botanical-900"})]}),l.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[l.jsxs("button",{type:"button",onClick:w,className:"px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-botanical-950 text-xs font-bold transition-all flex items-center gap-1.5",title:"Ricarica catalogo da MongoDB",children:[l.jsx(nr,{className:`w-3.5 h-3.5 text-clay ${b?"animate-spin":""}`}),l.jsx("span",{children:"Sincronizza DB"})]}),l.jsxs("button",{type:"button",onClick:fn,className:"px-5 py-2.5 rounded-xl bg-botanical-950 hover:bg-clay text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 shrink-0 active:scale-95",children:[l.jsx(gf,{className:"w-4 h-4"}),l.jsx("span",{children:"+ Aggiungi Creazione"})]})]})]}),l.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-xs",children:[l.jsx("span",{className:"text-stone-500 font-semibold text-[11px] uppercase mr-1",children:"Filtra:"}),l.jsxs("button",{onClick:()=>ut("all"),className:`px-3 py-1.5 rounded-full font-bold uppercase text-[11px] transition-all ${It==="all"?"bg-botanical-950 text-white":"bg-white border border-stone-300 text-stone-600 hover:bg-stone-50"}`,children:["Tutti (",f.length,")"]}),l.jsxs("button",{onClick:()=>ut("stock"),className:`px-3 py-1.5 rounded-full font-bold uppercase text-[11px] transition-all ${It==="stock"?"bg-emerald-800 text-white":"bg-white border border-stone-300 text-stone-600 hover:bg-stone-50"}`,children:["In Stock (",xt.inStock,")"]}),l.jsxs("button",{onClick:()=>ut("out_of_stock"),className:`px-3 py-1.5 rounded-full font-bold uppercase text-[11px] transition-all ${It==="out_of_stock"?"bg-rose-700 text-white":"bg-white border border-stone-300 text-stone-600 hover:bg-stone-50"}`,children:["Esauriti (",xt.outOfStock,")"]}),l.jsxs("button",{onClick:()=>ut("promo"),className:`px-3 py-1.5 rounded-full font-bold uppercase text-[11px] transition-all ${It==="promo"?"bg-clay text-white":"bg-white border border-stone-300 text-stone-600 hover:bg-stone-50"}`,children:["In Offerta 🔥 (",xt.inPromo,")"]}),p.map(le=>{const Je=f.filter(En=>En.category===le.id).length;return l.jsxs("button",{onClick:()=>ut(le.id),className:`px-3 py-1.5 rounded-full font-bold uppercase text-[11px] transition-all ${It===le.id?"bg-botanical-950 text-white":"bg-white border border-stone-300 text-stone-600 hover:bg-stone-50"}`,children:[le.label," (",Je,")"]},le.id)})]}),l.jsxs("div",{className:"bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden",children:[l.jsx("div",{className:"hidden lg:block overflow-x-auto",children:l.jsxs("table",{className:"w-full text-left text-xs",children:[l.jsx("thead",{className:"bg-stone-50 text-stone-500 font-bold uppercase tracking-wider border-b border-stone-200",children:l.jsxs("tr",{children:[l.jsx("th",{className:"py-3.5 px-4",children:"Foto & Titolo"}),l.jsx("th",{className:"py-3.5 px-4",children:"Categoria"}),l.jsx("th",{className:"py-3.5 px-4",children:"Prezzo / Offerta"}),l.jsx("th",{className:"py-3.5 px-4 text-center",children:"Giacenza Stock"}),l.jsx("th",{className:"py-3.5 px-4 text-center",children:"Stato Offerta"}),l.jsx("th",{className:"py-3.5 px-4 text-right",children:"Azioni"})]})}),l.jsx("tbody",{className:"divide-y divide-stone-100",children:sn.map(le=>{const Je=le.stockQuantity===0;return l.jsxs("tr",{className:"hover:bg-cream/40 transition-colors",children:[l.jsx("td",{className:"py-3 px-4",children:l.jsxs("div",{className:"flex items-center gap-3",children:[l.jsx("img",{src:ga(le.imageUrl||le.img,150),alt:le.name,className:"w-12 h-12 rounded-xl object-cover shrink-0 border border-stone-200"}),l.jsxs("div",{className:"min-w-0",children:[l.jsx("p",{className:"font-serif text-base font-bold text-botanical-950 leading-tight",children:le.name}),l.jsx("span",{className:"text-[10px] text-stone-500 font-medium",children:le.badge})]})]})}),l.jsx("td",{className:"py-3 px-4 uppercase text-[11px] font-semibold text-stone-600",children:g(le.category)}),l.jsx("td",{className:"py-3 px-4",children:le.isPromo?l.jsxs("div",{children:[l.jsxs("span",{className:"font-bold text-clay text-sm",children:[le.price,",00 €"]}),le.originalPrice&&l.jsxs("span",{className:"text-[11px] text-stone-400 line-through ml-1.5",children:[le.originalPrice,",00 €"]})]}):l.jsxs("span",{className:"font-bold text-botanical-950 text-sm",children:[le.price,",00 €"]})}),l.jsx("td",{className:"py-3 px-4 text-center",children:l.jsx("button",{type:"button",onClick:()=>U(le.id),className:`px-3 py-1 rounded-full font-bold text-[11px] transition-all active:scale-95 ${Je?"bg-rose-100 text-rose-800 border border-rose-300":"bg-emerald-100 text-emerald-900 border border-emerald-300"}`,children:Je?"Esaurito (0)":`Disponibile (${le.stockQuantity})`})}),l.jsx("td",{className:"py-3 px-4 text-center",children:l.jsxs("button",{type:"button",onClick:()=>N(le.id,!le.isPromo),className:`px-3 py-1 rounded-full font-bold text-[11px] transition-all flex items-center justify-center gap-1 mx-auto ${le.isPromo?"bg-amber-100 text-amber-900 border border-amber-300":"bg-stone-100 text-stone-600 hover:bg-stone-200"}`,children:[l.jsx(pa,{className:"w-3.5 h-3.5 text-clay"}),l.jsx("span",{children:le.isPromo?`Offerta (-${le.promoDiscountPct||15}%)`:"No Sconto"})]})}),l.jsx("td",{className:"py-3 px-4 text-right",children:l.jsxs("div",{className:"flex items-center justify-end gap-1.5",children:[l.jsx("button",{onClick:()=>Ui(le),className:"p-2 rounded-lg hover:bg-stone-100 text-stone-600 hover:text-botanical-950 transition-colors",title:"Modifica",children:l.jsx(vg,{className:"w-4 h-4"})}),l.jsx("button",{onClick:()=>qn(le.id),className:"p-2 rounded-lg hover:bg-rose-50 text-stone-400 hover:text-rose-600 transition-colors",title:"Elimina",children:l.jsx(ec,{className:"w-4 h-4"})})]})})]},le.id)})})]})}),l.jsx("div",{className:"lg:hidden divide-y divide-stone-100",children:sn.map(le=>{const Je=le.stockQuantity===0;return l.jsxs("div",{className:"p-4 space-y-3",children:[l.jsxs("div",{className:"flex gap-3",children:[l.jsx("img",{src:ga(le.imageUrl||le.img,200),alt:le.name,className:"w-20 h-20 rounded-xl object-cover shrink-0 border border-stone-200"}),l.jsxs("div",{className:"flex-1 min-w-0",children:[l.jsxs("span",{className:"text-[10px] uppercase font-bold text-clay",children:[g(le.category)," • ",le.badge]}),l.jsx("h4",{className:"font-serif text-lg font-bold text-botanical-950 leading-tight",children:le.name}),l.jsxs("div",{className:"flex items-baseline gap-2 mt-1",children:[l.jsxs("span",{className:"font-bold text-clay text-base",children:[le.price,",00 €"]}),le.originalPrice&&le.originalPrice>le.price&&l.jsxs("span",{className:"text-xs text-stone-400 line-through",children:[le.originalPrice,",00 €"]})]})]})]}),l.jsxs("div",{className:"flex items-center gap-2 pt-2 border-t border-stone-100",children:[l.jsx("button",{type:"button",onClick:()=>U(le.id),className:`px-3 py-1.5 rounded-lg text-xs font-bold ${Je?"bg-rose-100 text-rose-800":"bg-emerald-100 text-emerald-900"}`,children:Je?"Esaurito":`In Stock (${le.stockQuantity})`}),l.jsxs("button",{type:"button",onClick:()=>N(le.id,!le.isPromo),className:`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 ${le.isPromo?"bg-amber-100 text-amber-900 border border-amber-300":"bg-stone-100 text-stone-600"}`,children:[l.jsx(pa,{className:"w-3.5 h-3.5 text-clay"}),l.jsx("span",{children:le.isPromo?"Offerta Attiva":"Metti Offerta"})]}),l.jsx("button",{onClick:()=>Ui(le),className:"px-3.5 py-1.5 rounded-lg bg-botanical-950 text-white text-xs font-bold ml-auto",children:"Modifica"})]})]},le.id)})}),sn.length===0&&l.jsx("div",{className:"text-center py-12 text-stone-400 text-xs",children:"Nessuna creazione corrisponde ai criteri di ricerca."})]})]}),ft==="categories"&&l.jsxs("div",{className:"bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-sm max-w-3xl space-y-6",children:[l.jsxs("div",{children:[l.jsx("span",{className:"text-[10px] uppercase font-bold tracking-[0.25em] text-clay",children:"Struttura Catalogo Negozio"}),l.jsx("h3",{className:"font-serif text-3xl font-bold text-botanical-950 mt-1",children:"Gestione Categorie"}),l.jsx("p",{className:"text-xs text-stone-500 mt-1",children:"Aggiungi nuove categorie, rinomina quelle esistenti o rimuovi quelle non più necessarie. Tutte le modifiche sono salvate su MongoDB e aggiornate subito sul sito."})]}),pe&&l.jsxs("div",{className:`p-3.5 rounded-xl border text-xs flex items-center gap-2 ${pe.type==="success"?"bg-emerald-50 border-emerald-200 text-emerald-900":"bg-rose-50 border-rose-200 text-rose-900"}`,children:[pe.type==="success"?l.jsx(Dr,{className:"w-4 h-4 text-emerald-600 shrink-0"}):l.jsx(Li,{className:"w-4 h-4 text-rose-600 shrink-0"}),l.jsx("span",{children:pe.text})]}),l.jsxs("form",{onSubmit:ri,className:"flex flex-col sm:flex-row gap-3 text-xs",children:[l.jsx("input",{type:"text",required:!0,value:Y,onChange:le=>ue(le.target.value),placeholder:"Nome nuova categoria (es. Rose Stabilizzate, Matrimoni...)",className:"flex-1 px-4 py-3 rounded-xl border border-stone-300 bg-cream text-stone-800 focus:outline-none focus:ring-2 focus:ring-botanical-900 font-medium"}),l.jsxs("button",{type:"submit",disabled:D||!Y.trim(),className:"px-6 py-3 rounded-xl bg-botanical-950 hover:bg-clay text-white font-bold uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 shrink-0 disabled:opacity-50",children:[l.jsx(gf,{className:"w-4 h-4"}),l.jsx("span",{children:"Aggiungi Categoria"})]})]}),l.jsx("div",{className:"divide-y divide-stone-200 border border-stone-200 rounded-2xl overflow-hidden",children:p.map(le=>{const Je=f.filter(si=>si.category===le.id).length,En=me===le.id;return l.jsx("div",{className:"p-4 bg-white hover:bg-cream/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:En?l.jsxs("div",{className:"flex flex-1 items-center gap-2",children:[l.jsx("input",{type:"text",value:fe,onChange:si=>j(si.target.value),autoFocus:!0,className:"flex-1 px-3.5 py-2 rounded-xl border border-botanical-600 bg-cream text-sm font-semibold text-botanical-950 focus:outline-none"}),l.jsxs("button",{type:"button",disabled:D||!fe.trim(),onClick:()=>Fi(le.id),className:"px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1 disabled:opacity-50",children:[l.jsx(If,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"Salva"})]}),l.jsx("button",{type:"button",onClick:()=>{oe(null),j("")},className:"p-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-600",title:"Annulla",children:l.jsx(hs,{className:"w-4 h-4"})})]}):l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"flex items-center gap-3",children:[l.jsx("span",{className:"w-9 h-9 rounded-xl bg-botanical-50 text-botanical-900 flex items-center justify-center shrink-0",children:l.jsx(xf,{className:"w-4 h-4 text-clay"})}),l.jsxs("div",{children:[l.jsx("p",{className:"font-serif text-lg font-bold text-botanical-950 leading-tight",children:le.label}),l.jsxs("p",{className:"text-[11px] text-stone-500",children:[Je," ",Je===1?"articolo presente":"articoli presenti"]})]})]}),l.jsxs("div",{className:"flex items-center gap-2 self-end sm:self-auto",children:[l.jsxs("button",{type:"button",onClick:()=>ki(le.id,le.label),className:"px-3 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-botanical-950 text-xs font-bold flex items-center gap-1.5 transition-colors",children:[l.jsx(vg,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"Rinomina"})]}),l.jsxs("button",{type:"button",disabled:D||p.length<=1,onClick:()=>wi(le.id,le.label),className:"px-3 py-2 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-600 text-xs font-bold flex items-center gap-1.5 transition-colors disabled:opacity-40",title:p.length<=1?"Deve rimanere almeno una categoria":"Elimina categoria",children:[l.jsx(ec,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"Elimina"})]})]})]})},le.id)})})]}),ft==="orders"&&l.jsxs("div",{className:"space-y-4",children:[l.jsxs("div",{className:"bg-white p-5 rounded-2xl border border-stone-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[l.jsxs("div",{children:[l.jsx("h3",{className:"font-serif text-2xl font-bold text-botanical-950",children:"Registro Ordini Ricevuti"}),l.jsx("p",{className:"text-xs text-stone-500 mt-0.5",children:"Ordini confermati dal carrello e sincronizzati con il database MongoDB."})]}),l.jsxs("button",{type:"button",onClick:R,className:"px-4 py-2 bg-stone-100 hover:bg-stone-200 rounded-xl text-xs font-bold text-botanical-950 flex items-center gap-1.5 self-start sm:self-auto",children:[l.jsx(nr,{className:"w-3.5 h-3.5 text-clay"}),l.jsx("span",{children:"Aggiorna Elenco"})]})]}),B.length===0?l.jsxs("div",{className:"bg-white rounded-2xl border border-stone-200 p-12 text-center text-stone-400 space-y-2",children:[l.jsx(aa,{className:"w-10 h-10 mx-auto text-stone-300"}),l.jsx("p",{className:"text-sm font-semibold",children:"Nessun ordine presente al momento."}),l.jsx("p",{className:"text-xs",children:"Quando un cliente conferma un ordine nel carrello, apparirà istantaneamente qui."})]}):l.jsx("div",{className:"space-y-4",children:B.map(le=>l.jsxs("div",{className:"bg-white rounded-2xl border border-stone-200 p-5 shadow-sm space-y-4",children:[l.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-100 pb-3",children:[l.jsxs("div",{children:[l.jsxs("div",{className:"flex items-center gap-2",children:[l.jsxs("span",{className:"font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-botanical-950 text-petal",children:["#",le.orderId]}),l.jsx("span",{className:`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${le.status==="COMPLETED"?"bg-emerald-100 text-emerald-800":le.status==="DELIVERING"?"bg-amber-100 text-amber-800":"bg-blue-100 text-blue-800"}`,children:le.status})]}),l.jsxs("p",{className:"text-[11px] text-stone-400 mt-1 flex items-center gap-1",children:[l.jsx(oo,{className:"w-3 h-3"}),l.jsx("span",{children:le.createdAt?new Date(le.createdAt).toLocaleString("it-IT"):"Recente"})]})]}),l.jsxs("div",{className:"text-right",children:[l.jsx("span",{className:"text-xs text-stone-500",children:"Totale Ordine:"}),l.jsxs("p",{className:"font-serif text-xl font-bold text-clay leading-tight",children:[le.total.toFixed(2)," €"]})]})]}),l.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs bg-stone-50/70 p-4 rounded-xl border border-stone-200/80",children:[l.jsxs("div",{className:"space-y-1.5",children:[l.jsxs("p",{className:"font-bold text-botanical-950 flex items-center gap-1.5",children:[l.jsx(rE,{className:"w-3.5 h-3.5 text-clay"}),l.jsxs("span",{children:["Cliente: ",le.customer.fullName]})]}),l.jsxs("p",{className:"text-stone-600",children:["Telefono: ",l.jsx("strong",{children:le.customer.phone})]}),l.jsxs("p",{className:"text-stone-600 flex items-start gap-1",children:[l.jsx(ma,{className:"w-3.5 h-3.5 text-clay shrink-0 mt-0.5"}),l.jsx("span",{children:le.customer.deliveryAddress})]})]}),l.jsxs("div",{className:"space-y-1.5",children:[l.jsxs("p",{className:"text-stone-600 flex items-center gap-1",children:[l.jsx(oo,{className:"w-3.5 h-3.5 text-stone-400"}),l.jsxs("span",{children:["Data Consegna: ",l.jsx("strong",{children:le.customer.deliveryDate})," (",le.customer.timeSlot,")"]})]}),le.greetingCardText&&le.greetingCardText!=="Nessun bigliettino"&&l.jsxs("div",{className:"p-2 bg-white rounded-lg border border-stone-200 text-stone-700 italic",children:['💌 "',le.greetingCardText,'"']})]})]}),l.jsxs("div",{className:"space-y-1.5",children:[l.jsx("p",{className:"text-[11px] font-bold uppercase text-stone-500",children:"Articoli Ordinati:"}),l.jsx("div",{className:"space-y-1",children:le.items.map((Je,En)=>l.jsxs("div",{className:"flex justify-between text-xs text-stone-700",children:[l.jsxs("span",{children:[Je.quantity,"x ",l.jsx("strong",{children:Je.name})]}),l.jsxs("span",{className:"font-bold text-stone-900",children:[(Je.price*Je.quantity).toFixed(2)," €"]})]},En))})]}),l.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-100",children:[l.jsxs("a",{href:`https://wa.me/${le.customer.phone.replace(/[^0-9]/g,"")}`,target:"_blank",rel:"noopener noreferrer",className:"px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm",children:[l.jsx(ac,{className:"w-3.5 h-3.5"}),l.jsx("span",{children:"Contatta su WhatsApp"})]}),l.jsxs("div",{className:"flex items-center gap-2 text-xs",children:[l.jsx("span",{className:"text-stone-500 font-semibold",children:"Stato:"}),l.jsxs("select",{value:le.status,onChange:Je=>C(le.orderId,Je.target.value),className:"px-3 py-1.5 rounded-lg border border-stone-300 bg-white font-bold text-botanical-950 focus:outline-none",children:[l.jsx("option",{value:"CONFIRMED",children:"Confermato"}),l.jsx("option",{value:"DELIVERING",children:"In Consegna"}),l.jsx("option",{value:"COMPLETED",children:"Completato"}),l.jsx("option",{value:"CANCELLED",children:"Annullato"})]})]})]})]},le.orderId))})]}),ft==="logistics"&&l.jsxs("div",{className:"bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-sm max-w-3xl space-y-6",children:[l.jsxs("div",{children:[l.jsx("span",{className:"text-[10px] uppercase font-bold tracking-[0.25em] text-clay",children:"Logistica & Politiche Commerciali"}),l.jsx("h3",{className:"font-serif text-3xl font-bold text-botanical-950 mt-1",children:"Configurazione Tariffe di Consegna"}),l.jsx("p",{className:"text-xs text-stone-500 mt-1",children:"Configura se la consegna ha sempre un costo standard (non azzerabile oltre i 50 €) oppure se attivare la soglia di spedizione gratuita."})]}),Ue&&l.jsxs("div",{className:"p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2 animate-in fade-in",children:[l.jsx(Dr,{className:"w-4 h-4 text-emerald-600 shrink-0"}),l.jsx("span",{children:Ue})]}),l.jsxs("form",{onSubmit:ps,className:"space-y-6 text-xs",children:[l.jsxs("div",{className:"space-y-1.5",children:[l.jsx("label",{className:"block font-bold uppercase tracking-wider text-stone-700",children:"Costo Standard di Consegna a Domicilio (€) *"}),l.jsx("p",{className:"text-[11px] text-stone-500",children:"Importo applicato per le consegne a mano su Roma."}),l.jsxs("div",{className:"relative max-w-xs",children:[l.jsx("input",{type:"number",step:"0.5",min:"0",required:!0,value:L,onChange:le=>T(parseFloat(le.target.value)||0),className:"w-full px-4 py-3 rounded-xl border border-stone-300 bg-cream text-base font-bold text-botanical-950 focus:outline-none focus:ring-2 focus:ring-botanical-900"}),l.jsx("span",{className:"absolute right-4 top-3.5 text-stone-400 font-bold",children:"€"})]})]}),l.jsxs("div",{className:"p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-4",children:[l.jsxs("div",{className:"flex items-center justify-between",children:[l.jsxs("div",{className:"pr-4",children:[l.jsx("span",{className:"font-bold text-sm text-botanical-950 block",children:"Abilita Spedizione Gratuita oltre Soglia di Spesa"}),l.jsxs("p",{className:"text-[11px] text-stone-500 mt-0.5 leading-relaxed",children:["Se ",l.jsx("strong",{children:"disattivata"}),", il costo di consegna (",L.toFixed(2)," €) viene sempre applicato a tutti gli ordini a domicilio, anche superando 50 € (il ritiro in bottega resta sempre a 0 €)."]})]}),l.jsxs("label",{className:"relative inline-flex items-center cursor-pointer shrink-0",children:[l.jsx("input",{type:"checkbox",checked:ie,onChange:le=>ye(le.target.checked),className:"sr-only peer"}),l.jsx("div",{className:"w-12 h-6 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-clay"})]})]}),ie&&l.jsxs("div",{className:"pt-3 border-t border-stone-200/80 space-y-2 animate-in fade-in",children:[l.jsx("label",{className:"block font-bold uppercase tracking-wider text-stone-700",children:"Soglia Minima di Spesa per la Spedizione Gratuita (€)"}),l.jsxs("div",{className:"relative max-w-xs",children:[l.jsx("input",{type:"number",step:"1",min:"1",value:Se,onChange:le=>ve(parseFloat(le.target.value)||0),className:"w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-bold text-botanical-950"}),l.jsx("span",{className:"absolute right-4 top-3 text-stone-400 font-bold",children:"€"})]})]})]}),l.jsxs("div",{className:"space-y-1.5",children:[l.jsx("label",{className:"block font-bold uppercase tracking-wider text-stone-700",children:"Area Geografica Coperta"}),l.jsx("input",{type:"text",value:Xe,onChange:le=>Re(le.target.value),placeholder:"Es. tutta Roma e provincia",className:"w-full px-4 py-3 rounded-xl border border-stone-300 bg-cream text-xs focus:outline-none focus:ring-1 focus:ring-botanical-900"})]}),l.jsx("button",{type:"submit",disabled:Ee,className:"px-7 py-3.5 bg-botanical-950 hover:bg-clay text-white rounded-xl font-bold uppercase tracking-wider transition-all shadow-md active:scale-95 disabled:opacity-50",children:Ee?"Salvataggio...":"Salva Impostazioni Consegna"})]})]}),ft==="souls"&&l.jsx(wE,{}),ft==="announcement"&&l.jsx(bE,{}),ft==="security"&&l.jsxs("div",{className:"bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-sm max-w-2xl space-y-6",children:[l.jsxs("div",{children:[l.jsx("span",{className:"text-[10px] uppercase font-bold tracking-[0.25em] text-clay",children:"Sicurezza Bottega & Accesso"}),l.jsx("h3",{className:"font-serif text-3xl font-bold text-botanical-950 mt-1",children:"Modifica Credenziali Amministratore"}),l.jsx("p",{className:"text-xs text-stone-500 mt-1",children:"Aggiorna il nome utente o la password di accesso alla Dashboard. Le credenziali vengono verificate e salvate direttamente su MongoDB con cifratura sicura BCrypt."})]}),he&&l.jsxs("div",{className:"p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2 animate-in fade-in",children:[l.jsx(Dr,{className:"w-4 h-4 text-emerald-600 shrink-0"}),l.jsx("span",{children:he})]}),Le&&l.jsxs("div",{className:"p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-center gap-2 animate-in fade-in",children:[l.jsx(Li,{className:"w-4 h-4 text-rose-600 shrink-0"}),l.jsx("span",{children:Le})]}),l.jsxs("form",{onSubmit:sr,className:"space-y-4 text-xs",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block font-bold uppercase tracking-wider text-stone-700 mb-1",children:"Nuovo Username / Email"}),l.jsx("input",{type:"text",required:!0,value:Qe,onChange:le=>it(le.target.value),placeholder:"Es. fiorista_peter",className:"w-full px-4 py-3 rounded-xl border border-stone-300 bg-cream text-stone-800 focus:outline-none focus:ring-2 focus:ring-botanical-900 font-medium"})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block font-bold uppercase tracking-wider text-stone-700 mb-1",children:"Password Attuale (per verifica sicurezza) *"}),l.jsx("input",{type:"password",required:!0,value:Oe,onChange:le=>pt(le.target.value),placeholder:"Inserisci la password attuale...",className:"w-full px-4 py-3 rounded-xl border border-stone-300 bg-cream text-stone-800 focus:outline-none focus:ring-2 focus:ring-botanical-900 font-medium"})]}),l.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[l.jsxs("div",{children:[l.jsx("label",{className:"block font-bold uppercase tracking-wider text-stone-700 mb-1",children:"Nuova Password *"}),l.jsx("input",{type:"password",required:!0,value:rt,onChange:le=>Ct(le.target.value),placeholder:"Minimo 6 caratteri...",className:"w-full px-4 py-3 rounded-xl border border-stone-300 bg-cream text-stone-800 focus:outline-none focus:ring-2 focus:ring-botanical-900 font-medium"})]}),l.jsxs("div",{children:[l.jsx("label",{className:"block font-bold uppercase tracking-wider text-stone-700 mb-1",children:"Conferma Nuova Password *"}),l.jsx("input",{type:"password",required:!0,value:$,onChange:le=>Pe(le.target.value),placeholder:"Ripeti la nuova password...",className:"w-full px-4 py-3 rounded-xl border border-stone-300 bg-cream text-stone-800 focus:outline-none focus:ring-2 focus:ring-botanical-900 font-medium"})]})]}),l.jsxs("button",{type:"submit",disabled:ot,className:"px-7 py-3.5 bg-botanical-950 hover:bg-clay text-white rounded-xl font-bold uppercase tracking-wider transition-all shadow-md active:scale-95 disabled:opacity-50 flex items-center gap-2",children:[l.jsx(GM,{className:"w-4 h-4 text-petal"}),l.jsx("span",{children:ot?"Salvataggio su MongoDB...":"Aggiorna Credenziali su MongoDB"})]})]})]})]}),l.jsx(yE,{isOpen:gt,productToEdit:Tt,onClose:()=>Ye(!1),onSave:bi,onDelete:qn})]})},EE=()=>{const[s,e]=ae.useState(()=>{const r=window.location.pathname.toLowerCase(),o=window.location.hash.toLowerCase();return r==="/admin"||r.startsWith("/admin/")||o==="#admin"?"admin":"home"});ae.useEffect(()=>{const r=()=>{const o=window.location.pathname.toLowerCase(),c=window.location.hash.toLowerCase();o==="/admin"||o.startsWith("/admin/")||c==="#admin"?e("admin"):e("home")};return window.addEventListener("popstate",r),window.addEventListener("hashchange",r),()=>{window.removeEventListener("popstate",r),window.removeEventListener("hashchange",r)}},[]);const n=r=>{e(r),r==="admin"?window.location.hash="admin":(window.location.hash="",window.history.pushState(null,"","/")),window.scrollTo({top:0,behavior:"smooth"})};return l.jsx(yv,{children:l.jsx(vv,{children:l.jsx(_v,{children:s==="admin"?l.jsx(ME,{onBackToStore:()=>n("home")}):l.jsx(_E,{onNavigateToAdmin:()=>n("admin")})})})})},wx=document.getElementById("root");if(!wx)throw new Error("Root element not found in DOM.");dv.createRoot(wx).render(l.jsx(bg.StrictMode,{children:l.jsx(EE,{})}));
