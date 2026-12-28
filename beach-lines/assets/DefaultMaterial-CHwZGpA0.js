const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DefaultMaterial.glsl-JKvcFBMC.js","assets/VertexColor.glsl-B7Wyqn8S.js","assets/index-Ba9xI1Re.js","assets/rolldown-runtime-DRW34idl.js","assets/index-FCgajUSl.css","assets/projectPointToVector-C6KJVZHI.js","assets/computeTranslationToOriginAndRotation-esgLbM3F.js","assets/BufferView-C_QM1_WX.js","assets/Indices-DfjOxd4i.js","assets/plane-CEVwJyu0.js","assets/vectorStacks-DXuZJBw9.js","assets/quatf64-BZYigH99.js","assets/mathUtils-CuPEWXXQ.js","assets/ray-WzkUQwwu.js","assets/lineSegment-BRHW-yX3.js","assets/projectVectorToVector-Bu26pOsF.js","assets/dehydratedPoint-B3iX4ubX.js","assets/orientedBoundingBox-l8zJqDPv.js","assets/quat-CKMtXnKu.js","assets/getEmissions.glsl-TXtjePSV.js","assets/NoParameters-ZDc3QXO4.js","assets/sphere-CFgqoeQN.js","assets/VertexElementDescriptor-DVcI4qMB.js","assets/InterleavedLayout-hx2Rs52A.js","assets/types-Ct5BpG05.js","assets/VertexAttributeLocations-D1C8P05s.js","assets/AlphaCutoff-Ca-ZbHB7.js","assets/HUDIntersectorResult-BTGlgcf7.js","assets/RenderingContext-phvBvolm.js","assets/ProgramCache-CC11Ast0.js","assets/VertexArrayObject-C6d7qvt4.js","assets/VertexBuffer-DzpUHmZk.js","assets/frustumPlanes-C2WfMzl6.js","assets/GLTextureMaterial-DkHO8ztH.js","assets/doublePrecisionUtils-BGBkzGzm.js","assets/RealisticTree.glsl-Da10njsT.js"])))=>i.map(i=>d[i]);
import{Ak as a,DC as d,DP as ne,FT as y,HT as i,Hv as e,JE as o,Nj as s,Qv as c,Sy as l,TP as u,Tk as t,WT as x,Wv as p,Xv as T,Zv as ee,_C as h,_g as te,_o as g,cy as _,eA as n,fv as re,gd as ie,hC as v,jC as ae,my as oe,nv as se,oy as ce,rv as le,uv as ue,vC as de,vy as et,wk as r,wy as tt,xy as nt,yC as rt,yd as it,zT as at}from"./index-Ba9xI1Re.js";import{S as ot,a as b,c as st,d as ct,f,g as S,i as C,j,m,o as E,p as D,s as O}from"./getEmissions.glsl-TXtjePSV.js";import{T as lt,_ as ut,a as dt,c as si,h as tn,i as ia,l as rn,m as an,o as on,p as la,r as cn,s as ta,t as eo,u as oi,w as er,y as tr}from"./GLTextureMaterial-DkHO8ztH.js";import{B as nr,Bt as rr,Ct as k,Ft as ir,G as ar,Jt as A,Lt as or,Mt as w,Q as sr,Rt as cr,Sn as lr,St as ur,X as dr,Yt as ei,Z as ti,_t as ni,a as ri,bn as ii,c as ai,dn,dt as M,en,et as N,gt as ci,h as li,ht as ui,i as di,jt as ea,ln,m as na,mt as ra,n as z,nn,o as aa,pn as oa,r as sa,s as ca,sn,t as ua,u as da,un,vt as to,wt as F,zt as no}from"./VertexColor.glsl-B7Wyqn8S.js";import{a as ro,t as io}from"./AlphaCutoff-Ca-ZbHB7.js";import{t as ao}from"./DefaultBufferWriter-8X0U8UVX.js";import{i as I,n as L,s as R}from"./InterleavedLayout-hx2Rs52A.js";import{E as oo,P,a as so}from"./BufferView-C_QM1_WX.js";import{t as co}from"./VertexBuffer-DzpUHmZk.js";import{r as lo}from"./mathUtils-CuPEWXXQ.js";import{n as uo}from"./pbrUtils-2N9R-g51.js";import{a as es,n as ts,r as ns}from"./doublePrecisionUtils-BGBkzGzm.js";import"./NoParameters-ZDc3QXO4.js";import{a as rs,o as is,r as as}from"./RenderingContext-phvBvolm.js";function B(e,t){switch(e.fragment.code.add(D`vec3 screenDerivativeNormal(vec3 positionView) {
return normalize(cross(dFdx(positionView), dFdy(positionView)));
}`),t.normalType){case 1:e.attributes.add(`normalCompressed`,`vec2`),e.vertex.code.add(D`vec3 decompressNormal(vec2 normal) {
float z = 1.0 - abs(normal.x) - abs(normal.y);
return vec3(normal + sign(normal) * min(z, 0.0), z);
}
vec3 normalModel() {
return decompressNormal(normalCompressed);
}`);break;case 0:e.attributes.add(`normal`,`vec3`),e.vertex.code.add(D`vec3 normalModel() {
return normal;
}`);break;default:t.normalType;case 2:case 3:}}function os(e,t){let{vertex:n,varyings:r}=e;switch(t.normalType){case 0:case 1:e.include(B,t),r.add(`vNormalWorld`,`vec3`),r.add(`vNormalView`,`vec3`),n.uniforms.add(new M(`transformNormalViewFromGlobal`,e=>e.transformNormalViewFromGlobal)),n.code.add(D`void forwardNormal() {
vNormalWorld = normalModel();
vNormalView = transformNormalViewFromGlobal * vNormalWorld;
}`);break;case 2:e.vertex.code.add(D`void forwardNormal() {}`);break;default:t.normalType;case 3:}}var ss=class extends di{constructor(){super(...arguments),this.transformNormalViewFromGlobal=v()}},cs=class extends sa{constructor(){super(...arguments),this.toMapSpace=ie()}},ls=class{constructor(e,t,n){this.elementSize=t.stride,this._buffer=new co(e,R(t,1)),this.resize(n)}destroy(){this._buffer.dispose()}get capacity(){return this._capacity}get array(){return this._array}get buffer(){return this._buffer}get usedMemory(){return this._array.byteLength+this._buffer.usedMemory}copyRange(e,t,n,r=0){let i=new Uint8Array(this.array,e*this.elementSize,(t-e)*this.elementSize);new Uint8Array(n.array,r*this.elementSize).set(i)}transferAll(){this._buffer.setData(this._array)}transferRange(e,t){let n=e*this.elementSize,r=t*this.elementSize;this._buffer.setSubData(new Uint8Array(this._array),n,n,r)}resize(e){let t=e*this.elementSize,n=new ArrayBuffer(t);this._array&&(e>=this._capacity?new Uint8Array(n).set(new Uint8Array(this._array)):new Uint8Array(n).set(new Uint8Array(this._array).subarray(0,e*this.elementSize))),this._array=n,this._buffer.setSize(t),this._capacity=e}},us=class{constructor(e){this.localTransform=e.localTransform,this.globalTransform=e.globalTransform,this.modelOrigin=e.modelOrigin,this.model=e.instanceModel,this.modelNormal=e.instanceModelNormal,this.modelScaleFactors=e.modelScaleFactors,this.boundingSphere=e.boundingSphere,this.featureAttribute=e.getField(`instanceFeatureAttribute`,oo),this.color=e.getField(`instanceColor`,P),this.olidColor=e.getField(`instanceOlidColor`,P),this.state=e.getField(`state`,so),this.lodLevel=e.getField(`lodLevel`,so)}},V=class extends a{constructor(e,t){super(e),this.events=new o,this._capacity=0,this._size=0,this._next=0,this._highlightOptionsMap=new Map,this._highlightOptionsMapPrev=new Map,this._layout=function(e){return ec(ds.clone(),e).u8(`state`).u8(`lodLevel`)}(t),this._capacity=64,this._buffer=this._layout.createBuffer(this._capacity),this._view=new us(this._buffer)}get capacity(){return this._capacity}get size(){return this._size}get view(){return this._view}addInstance(){this._size+1>this._capacity&&this._grow();let e=this._findSlot();return this._view.state.set(e,1),this._size++,this.events.emit(`instances-changed`),e}removeInstance(e){let t=this._view.state;I(e>=0&&e<this._capacity&&!!(t.get(e)&1),`invalid instance handle`),this._getStateFlag(e,18)?this._setStateFlags(e,32):this.freeInstance(e),this.events.emit(`instances-changed`)}freeInstance(e){let t=this._view.state;I(e>=0&&e<this._capacity&&!!(t.get(e)&1),`invalid instance handle`),t.set(e,0),this._size--}setLocalTransform(e,t,n=!0){this._view.localTransform.setMat(e,t),n&&this.updateModelTransform(e)}getLocalTransform(e,t){this._view.localTransform.getMat(e,t)}setGlobalTransform(e,t,n=!0){this._view.globalTransform.setMat(e,t),n&&this.updateModelTransform(e)}getGlobalTransform(e,t){this._view.globalTransform.getMat(e,t)}updateModelTransform(e){let t=this._view,n=H,r=U;t.localTransform.getMat(e,tc),t.globalTransform.getMat(e,W);let i=te(W,W,tc);_(n,i[12],i[13],i[14]),t.modelOrigin.setVec(e,n),ae(r,i),t.model.setMat(e,r);let a=lo(H,i);a.sort(),t.modelScaleFactors.set(e,0,a[1]),t.modelScaleFactors.set(e,1,a[2]),d(r,r),de(r,r),t.modelNormal.setMat(e,r),this._setStateFlags(e,64),this.events.emit(`instance-transform-changed`,{index:e})}getModelTransform(e,t){let n=this._view;n.model.getMat(e,U),n.modelOrigin.getVec(e,H),t[0]=U[0],t[1]=U[1],t[2]=U[2],t[3]=0,t[4]=U[3],t[5]=U[4],t[6]=U[5],t[7]=0,t[8]=U[6],t[9]=U[7],t[10]=U[8],t[11]=0,t[12]=H[0],t[13]=H[1],t[14]=H[2],t[15]=1}applyShaderTransformation(e,t){this.shaderTransformation!=null&&this.shaderTransformation.applyTransform(this,e,t)}getCombinedModelTransform(e,t){return this.getModelTransform(e,t),this.shaderTransformation!=null&&this.shaderTransformation.applyTransform(this,e,t),t}getCombinedLocalTransform(e,t){this._view.localTransform.getMat(e,t),this.shaderTransformation!=null&&this.shaderTransformation.applyTransform(this,e,t)}getCombinedMaxScaleFactor(e){let t=this._view.modelScaleFactors.get(e,1);return this.shaderTransformation!=null&&(this.shaderTransformation.scaleFactor(H,this,e),t*=Math.max(H[0],H[1],H[2])),t}getCombinedMedianScaleFactor(e){let t=this._view.modelScaleFactors.get(e,0);return this.shaderTransformation!=null&&(this.shaderTransformation.scaleFactor(H,this,e),t*=function(e,t,n){return Math.max(Math.min(e,t),Math.min(Math.max(e,t),n))}(H[0],H[1],H[2])),t}getModel(e,t){this._view.model.getMat(e,t)}setFeatureAttribute(e,t){this._view.featureAttribute?.setVec(e,t)}getFeatureAttribute(e,t){this._view.featureAttribute?.getVec(e,t)}setColor(e,t){this._view.color?.setVec(e,t)}setObjectAndLayerIdColor(e,t){this._view.olidColor?.setVec(e,t)}setVisible(e,t){t!==this.getVisible(e)&&(this._setStateFlag(e,4,t),this.events.emit(`instance-visibility-changed`,{index:e}))}getVisible(e){return this._getStateFlag(e,4)}setHighlight(e,t){let{_highlightOptionsMap:n}=this,r=n.get(e);t?t!==r&&(n.set(e,t),this._setStateFlag(e,8,!0),this.events.emit(`instance-highlight-changed`)):r&&(n.delete(e),this._setStateFlag(e,8,!1),this.events.emit(`instance-highlight-changed`))}get highlightOptionsMap(){return this._highlightOptionsMap}getHighlightStateFlag(e){return this._getStateFlag(e,8)}geHighlightOptionsPrev(e){let t=this._highlightOptionsMapPrev.get(e)??null;return this._highlightOptionsMapPrev.delete(e),t}getHighlightName(e){let t=this.highlightOptionsMap.get(e)??null;return t?this._highlightOptionsMapPrev.set(e,t):this._highlightOptionsMapPrev.delete(e),t}getState(e){return this._view.state.get(e)}getLodLevel(e){return this._view.lodLevel.get(e)}countFlags(e){let t=0;for(let n=0;n<this._capacity;++n)this.getState(n)&e&&++t;return t}_setStateFlags(e,t){let n=this._view.state;t=n.get(e)|t,n.set(e,t)}_clearStateFlags(e,t){let n=this._view.state;t=n.get(e)&~t,n.set(e,t)}_setStateFlag(e,t,n){n?this._setStateFlags(e,t):this._clearStateFlags(e,t)}_getStateFlag(e,t){return!!(this._view.state.get(e)&t)}_grow(){this._capacity=Math.max(64,Math.floor(this._capacity*u)),this._buffer=this._layout.createBuffer(this._capacity).copyFrom(this._buffer),this._view=new us(this._buffer)}_findSlot(){let e=this._view.state,t=this._next;for(;e.get(t)&1;)t=t+1===this._capacity?0:t+1;return this._next=t+1===this._capacity?0:t+1,t}};n([r({constructOnly:!0})],V.prototype,`shaderTransformation`,void 0),n([r()],V.prototype,`_size`,void 0),n([r({readOnly:!0})],V.prototype,`size`,null),V=n([t(`esri.views.3d.webgl-engine.lib.lodRendering.InstanceData`)],V);var ds=L().mat4f64(`localTransform`).mat4f64(`globalTransform`).vec4f64(`boundingSphere`).vec3f64(`modelOrigin`).mat3f(`instanceModel`).mat3f(`instanceModelNormal`).vec2f(`modelScaleFactors`);function ec(e,t){return t.instancedFeatureAttribute&&e.vec4f(`instanceFeatureAttribute`),t.instancedColor&&e.vec4u8(`instanceColor`),rr()&&e.vec4u8(`instanceOlidColor`),e}var H=y(),U=v(),tc=e(),W=e(),nc=class{constructor(e){this.model=e.instanceModel,this.modelNormal=e.instanceModelNormal,this.modelOriginHi=e.instanceModelOriginHi,this.modelOriginLo=e.instanceModelOriginLo,this.featureAttribute=e.getField(`instanceFeatureAttribute`,oo),this.color=e.getField(`instanceColor`,P),this.olidColor=e.getField(`instanceOlidColor`,P)}},rc=class{constructor(e,t){this._rctx=e,this._layout=t,this._headIndex=0,this._tailIndex=0,this._firstIndex=null,this._captureFirstIndex=!0,this._updating=!1,this._prevHeadIndex=0,this._resized=!1,this._capacity=1}destroy(){this._buffer&&this._buffer.destroy()}get buffer(){return this._buffer.buffer}get view(){return this._view}get capacity(){return this._capacity}get size(){let e=this._headIndex,t=this._tailIndex;return e>=t?e-t:e+this._capacity-t}get isEmpty(){return this._headIndex===this._tailIndex}get isFull(){return this._tailIndex===(this._headIndex+1)%this._capacity}get headIndex(){return this._headIndex}get tailIndex(){return this._tailIndex}get firstIndex(){return this._firstIndex}get usedMemory(){return this._buffer?.usedMemory??0}reset(){this._headIndex=0,this._tailIndex=0,this._firstIndex=null}startUpdateCycle(){this._captureFirstIndex=!0}beginUpdate(){I(!this._updating,`already updating`),this._updating=!0,this._prevHeadIndex=this._headIndex}endUpdate(){I(this._updating,`not updating`),this.size<.5*this.capacity&&this._shrink(),this._resized?(this._buffer.transferAll(),this._resized=!1):this._transferRange(this._prevHeadIndex,this._headIndex),this._updating=!1}allocateHead(){I(this._updating,`not updating`),this.isFull&&this._grow();let e=this.headIndex;return this._captureFirstIndex&&=(this._firstIndex=e,!1),this._incrementHead(),I(this._headIndex!==this._tailIndex,`invalid pointers`),e}freeTail(){I(this._updating,`not updating`),I(this.size>0,`invalid size`);let e=this._tailIndex===this._firstIndex;this._incrementTail(),e&&(this._firstIndex=this._tailIndex)}_grow(){let e=Math.max(64,Math.floor(this._capacity*u));this._resize(e)}_shrink(){let e=Math.max(64,Math.floor(this._capacity*ne));this._resize(e)}_resize(e){if(I(this._updating,`not updating`),e===this._capacity)return;let t=new ls(this._rctx,this._layout,e);if(this._buffer){this._firstIndex&&=(this._firstIndex+this._capacity-this._tailIndex)%this._capacity;let e=this.size,n=this._compactInstances(t);I(n===e,`invalid compaction`),this._buffer.destroy(),this._tailIndex=0,this._headIndex=n,this._prevHeadIndex=0}this._resized=!0,this._capacity=e,this._buffer=t,this._view=new nc(this._layout.createView(this._buffer.array))}_compactInstances(e){let t=this._headIndex,n=this._tailIndex;return n<t?(this._buffer.copyRange(n,t,e),t-n):n>t?(this._buffer.copyRange(n,this._capacity,e),t>0&&this._buffer.copyRange(0,t,e,this._capacity-n),t+(this._capacity-n)):0}_incrementHead(e=1){this._headIndex=(this._headIndex+e)%this._capacity}_incrementTail(e=1){this._tailIndex=(this._tailIndex+e)%this._capacity}_transferRange(e,t){e<t?this._buffer.transferRange(e,t):e>t&&(t>0&&this._buffer.transferRange(0,t),this._buffer.transferRange(e,this._capacity))}},ic=L().vec3f(`instanceModelOriginHi`).vec3f(`instanceModelOriginLo`).mat3f(`instanceModel`).mat3f(`instanceModelNormal`);function ac(e){return ec(ic.clone(),e)}function G(e){e.vertex.code.add(D`vec4 offsetBackfacingClipPosition(vec4 posClip, vec3 posWorld, vec3 normalWorld, vec3 camPosWorld) {
vec3 camToVert = posWorld - camPosWorld;
bool isBackface = dot(camToVert, normalWorld) > 0.0;
if (isBackface) {
posClip.z += 0.0000003 * posClip.w;
}
return posClip;
}`)}var oc=v();function sc(e,t){let{hasModelTransformation:n,instancedDoublePrecision:r,instanced:i,output:a,hasVertexTangents:o}=t;n&&e.vertex.uniforms.add(new lt(`model`,e=>e.modelTransformation??p),new M(`normalLocalOriginFromModel`,e=>(rt(oc,e.modelTransformation??p),oc))),i&&r&&(e.attributes.add(`instanceModelOriginHi`,`vec3`),e.attributes.add(`instanceModelOriginLo`,`vec3`),e.attributes.add(`instanceModel`,`mat3`),e.attributes.add(`instanceModelNormal`,`mat3`));let s=e.vertex;r&&(s.include(ri),s.uniforms.add(new un(`viewOriginHi`,e=>ts(_(K,e.camera.viewInverseTransposeMatrix[3],e.camera.viewInverseTransposeMatrix[7],e.camera.viewInverseTransposeMatrix[11]),K)),new un(`viewOriginLo`,e=>ns(_(K,e.camera.viewInverseTransposeMatrix[3],e.camera.viewInverseTransposeMatrix[7],e.camera.viewInverseTransposeMatrix[11]),K)))),s.code.add(D`
    vec3 getVertexInLocalOriginSpace() {
      return ${n?r?`(model * vec4(instanceModel * localPosition().xyz, 1.0)).xyz`:`(model * localPosition()).xyz`:r?`instanceModel * localPosition().xyz`:`localPosition().xyz`};
    }

    vec3 subtractOrigin(vec3 _pos) {
      ${r?D`
          // Issue: (should be resolved now with invariant position) https://devtopia.esri.com/WebGIS/arcgis-js-api/issues/56280
          vec3 originDelta = dpAdd(viewOriginHi, viewOriginLo, -instanceModelOriginHi, -instanceModelOriginLo);
          return _pos - originDelta;`:`return vpos;`}
    }

    vec3 dpNormal(vec4 _normal) {
      return normalize(${n?r?`normalLocalOriginFromModel * (instanceModelNormal * _normal.xyz)`:`normalLocalOriginFromModel * _normal.xyz`:r?`instanceModelNormal * _normal.xyz`:`_normal.xyz`});
    }
  `),a===4&&s.uniforms.add(ii).code.add(D`
    vec3 dpNormalView(vec4 _normal) {
      return normalize((viewNormal * ${n?r?`vec4(normalLocalOriginFromModel * (instanceModelNormal * _normal.xyz), 1.0)`:`vec4(normalLocalOriginFromModel * _normal.xyz, 1.0)`:r?`vec4(instanceModelNormal * _normal.xyz, 1.0)`:`_normal`}).xyz);
    }
    `),o&&s.code.add(D`
    vec4 dpTransformVertexTangent(vec4 _tangent) {
      ${n?r?`return vec4(normalLocalOriginFromModel * (instanceModelNormal * _tangent.xyz), _tangent.w);`:`return vec4(normalLocalOriginFromModel * _tangent.xyz, _tangent.w);`:r?`return vec4(instanceModelNormal * _tangent.xyz, _tangent.w);`:`return _tangent;`}
    }`)}var K=y();function cc(e,t){t.instancedColor?(e.attributes.add(`instanceColor`,`vec4`),e.vertex.include(ni),e.vertex.include(ui),e.vertex.include(ci),e.vertex.code.add(D`
      MaskedColor applyInstanceColor(MaskedColor color) {
        return multiplyMaskedColors( color, createMaskedFromUInt8NaNColor(${`instanceColor`}));
      }
    `)):e.vertex.code.add(D`MaskedColor applyInstanceColor(MaskedColor color) {
return color;
}`)}function lc(e,t){e.varyings.add(`colorMixMode`,`float`),e.varyings.add(`opacityMixMode`,`float`),e.vertex.uniforms.add(new sr(`symbolColorMixMode`,e=>A[e.colorMixMode])),t.hasSymbolColors?(e.vertex.include(ni),e.vertex.include(ui),e.vertex.include(ci),e.attributes.add(`symbolColor`,`vec4`),e.vertex.code.add(D`
    MaskedColor applySymbolColor(MaskedColor color) {
      return multiplyMaskedColors(color, createMaskedFromUInt8NaNColor(${`symbolColor`}));
    }
  `)):e.vertex.code.add(D`MaskedColor applySymbolColor(MaskedColor color) {
return color;
}`),e.vertex.code.add(D`
    void forwardColorMixMode(bvec4 mask) {
      colorMixMode = float(mask.r ? ${D.int(A.ignore)} : symbolColorMixMode) + 0.5;
      opacityMixMode = float(mask.a ? ${D.int(A.ignore)} : symbolColorMixMode) + 0.5;
    }
  `)}function q(e,t){let{vertex:n,fragment:r,varyings:i}=e;e.include(cc,t),e.include(lc,t),e.include(ua,t),n.include(ni),n.include(ra),n.include(ti),n.uniforms.add(new ln(`externalColor`,e=>e.externalColor,{supportsNaN:!0})),i.add(`vExternalColor`,`vec4`),n.code.add(D`
    void forwardDefaultMaterialExternalColor() {
      forwardVertexColor();

      MaskedColor maskedColor =
        applySymbolColor(applyVVColor(applyInstanceColor(createMaskedFromNaNColor(externalColor))));

      vExternalColor = maskedColor.color;
      forwardColorMixMode(maskedColor.mask);
    }

    bool shouldCullByOpacity() {
      return int(opacityMixMode) != ${D.int(A.ignore)} && vExternalColor.a < alphaCutoff;
    }
  `),r.include(ia),r.uniforms.add(new E(`opacity`,e=>e.opacity),new E(`layerOpacity`,e=>e.layerOpacity)),r.code.add(D`
    float getDefaultMaterialOpacity(float textureOpacity) {
      return layerOpacity * mixExternalOpacity(
        ${m(t.hasVertexColors,`vColor.a * `)} opacity,
        textureOpacity,
        vExternalColor.a,
        int(opacityMixMode)
      );
    }
  `)}function uc(e,t){switch(t.output){case 5:case 6:case 7:case 8:e.fragment.code.add(D`void outputDepth(float _linearDepth){
const float slope_scale = 2.0;
const float bias = 20.0 * .000015259;
float m = max(abs(dFdx(_linearDepth)), abs(dFdy(_linearDepth)));
gl_FragDepth = _linearDepth + slope_scale * m + bias;
}`)}}function J(e,t){{let n=new E(`textureAlphaCutoff`,e=>e.textureAlphaCutoff),r=e.fragment;switch(r.code.add(`void discardOrAdjustAlpha(inout vec4 color) {`),t.alphaDiscardMode){case 1:r.code.add(`color.a = 1.0;`);break;case 0:t.output!==0&&(r.include(ti),r.code.add(`if (color.a < alphaCutoff) discard;`));break;case 3:t.output!==0&&r.uniforms.add(n).code.add(`if (color.a < textureAlphaCutoff) discard;`);break;case 2:r.uniforms.add(n).code.add(`
        if (color.a < textureAlphaCutoff) discard;
        color.a = 1.0;
      `);break;case 4:break;default:t.alphaDiscardMode}r.code.add(`}`)}}function dc(e,t){let{vertex:n,fragment:r,varyings:i}=e,{hasColorTexture:a,alphaDiscardMode:o}=t,s=a&&o!==1,{output:c,normalType:l,hasColorTextureTransform:u}=t;switch(c){case 3:F(n,t),e.include(z),r.include(w,t),e.include(f,t),s&&r.uniforms.add(new C(`tex`,e=>e.texture)),n.main.add(D`vpos = getVertexInLocalOriginSpace();
vpos = subtractOrigin(vpos);
vpos = addVerticalOffset(vpos, localOrigin);
gl_Position = transformPosition(proj, view, vpos);
forwardTextureCoordinates();`),e.include(J,t),r.main.add(D`
        discardBySlice(vpos);
        ${m(s,D`vec4 texColor = texture(tex, ${u?`colorUV`:`vuv0`});
                discardOrAdjustAlpha(texColor);`)}`);break;case 5:case 6:case 7:case 8:case 11:F(n,t),e.include(z),e.include(f,t),e.include(N,t),e.include(uc,t),r.include(w,t),e.include(ea,t),i.add(`depth`,`float`,{invariant:!0}),s&&r.uniforms.add(new C(`tex`,e=>e.texture)),n.uniforms.add(oa).main.add(D`vpos = getVertexInLocalOriginSpace();
vpos = subtractOrigin(vpos);
vpos = addVerticalOffset(vpos, localOrigin);
gl_Position = transformPositionWithDepth(proj, view, vpos, nearFar, depth);
forwardTextureCoordinates();
forwardObjectAndLayerIdColor();`),e.include(J,t),r.main.add(D`
        discardBySlice(vpos);
        ${m(s,D`vec4 texColor = texture(tex, ${u?`colorUV`:`vuv0`});
               discardOrAdjustAlpha(texColor);`)}
        ${c===11?D`outputObjectAndLayerIdColor();`:D`outputDepth(depth);`}`);break;case 4:{F(n,t),e.include(z),e.include(B,t),e.include(os,t),e.include(f,t),e.include(N,t),e.include(q,t),s&&r.uniforms.add(new C(`tex`,e=>e.texture)),l===2&&i.add(`vPositionView`,`vec3`,{invariant:!0});let a=l===0||l===1;n.main.add(D`
        forwardDefaultMaterialExternalColor();

        if (shouldCullByOpacity()) {
          gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
          return;
        }

        vpos = getVertexInLocalOriginSpace();
        ${a?D`vNormalWorld = dpNormalView(vvLocalNormal(normalModel()));`:D`vPositionView = (view * vec4(vpos, 1.0)).xyz;`}
        vpos = subtractOrigin(vpos);
        vpos = addVerticalOffset(vpos, localOrigin);
        gl_Position = transformPosition(proj, view, vpos);
        forwardTextureCoordinates();`),r.include(w,t),e.include(J,t),r.main.add(D`
        discardBySlice(vpos);
        ${m(s,D`vec4 texColor = texture(tex, ${u?`colorUV`:`vuv0`});
               discardOrAdjustAlpha(texColor);`,D`vec4 texColor = vec4(1.0);`)}
        float opacity = getDefaultMaterialOpacity(texColor.a);

        ${l===2?D`vec3 normal = screenDerivativeNormal(vPositionView);`:D`vec3 normal = normalize(vNormalWorld);
                    if (gl_FrontFacing == false){
                      normal = -normal;
                    }`}
        fragColor = vec4(0.5 + 0.5 * normal, opacity);`);break}case 10:F(n,t),e.include(z),e.include(f,t),e.include(N,t),s&&r.uniforms.add(new C(`tex`,e=>e.texture)),n.main.add(D`vpos = getVertexInLocalOriginSpace();
vpos = subtractOrigin(vpos);
vpos = addVerticalOffset(vpos, localOrigin);
gl_Position = transformPosition(proj, view, vpos);
forwardTextureCoordinates();`),r.include(w,t),e.include(J,t),e.include(to,t),r.main.add(D`
        discardBySlice(vpos);
        ${m(s,D`vec4 texColor = texture(tex, ${u?`colorUV`:`vuv0`});
                discardOrAdjustAlpha(texColor);`)}
        calculateOcclusionAndOutputHighlight();`)}}function el(e,t){return function(e,t){let n=e.fragment,{hasVertexTangents:r,doubleSidedMode:i,hasNormalTexture:a,textureCoordinateType:o,bindType:s,hasNormalTextureTransform:c}=t;r?(e.attributes.add(`tangent`,`vec4`),e.varyings.add(`vTangent`,`vec4`),i===2?n.code.add(D`mat3 computeTangentSpace(vec3 normal) {
float tangentHeadedness = gl_FrontFacing ? vTangent.w : -vTangent.w;
vec3 tangent = normalize(gl_FrontFacing ? vTangent.xyz : -vTangent.xyz);
vec3 bitangent = cross(normal, tangent) * tangentHeadedness;
return mat3(tangent, bitangent, normal);
}`):n.code.add(D`mat3 computeTangentSpace(vec3 normal) {
float tangentHeadedness = vTangent.w;
vec3 tangent = normalize(vTangent.xyz);
vec3 bitangent = cross(normal, tangent) * tangentHeadedness;
return mat3(tangent, bitangent, normal);
}`)):n.code.add(D`mat3 computeTangentSpace(vec3 normal, vec3 pos, vec2 st) {
vec3 Q1 = dFdx(pos);
vec3 Q2 = dFdy(pos);
vec2 stx = dFdx(st);
vec2 sty = dFdy(st);
float det = stx.t * sty.s - sty.t * stx.s;
vec3 T = stx.t * Q2 - sty.t * Q1;
T = T - normal * dot(normal, T);
T *= inversesqrt(max(dot(T,T), 1.e-10));
vec3 B = sign(det) * cross(normal, T);
return mat3(T, B, normal);
}`),a&&o!==0&&(e.include(ct,t),n.uniforms.add(s===1?new C(`normalTexture`,e=>e.textureNormal):new b(`normalTexture`,e=>e.textureNormal)),c&&(n.uniforms.add(s===1?new dn(`scale`,e=>e.scale??g):new tr(`scale`,e=>e.scale??g)),n.uniforms.add(new M(`normalTextureTransformMatrix`,e=>e.normalTextureTransformMatrix??h))),n.code.add(D`vec3 computeTextureNormal(mat3 tangentSpace, vec2 uv) {
vec3 rawNormal = textureLookup(normalTexture, uv).rgb * 2.0 - 1.0;`),c&&n.code.add(D`mat3 normalRotation = mat3(normalTextureTransformMatrix[0][0]/scale[0], normalTextureTransformMatrix[0][1]/scale[1], 0.0,
normalTextureTransformMatrix[1][0]/scale[0], normalTextureTransformMatrix[1][1]/scale[1], 0.0,
0.0, 0.0, 0.0 );
rawNormal.xy = (normalRotation * vec3(rawNormal.x, rawNormal.y, 1.0)).xy;`),n.code.add(D`return tangentSpace * rawNormal;
}`))}(e,t)}function tl(e,t){let n=e.fragment;switch(t.doubleSidedMode){case 0:n.code.add(`vec3 shadingNormal(vec3 normalView, vec3 viewDirection) { return normalize(normalView); }`);break;case 1:n.code.add(D`vec3 shadingNormal(vec3 normalView, vec3 viewDirection) {
return dot(normalView, viewDirection) > 0.0 ? normalize(-normalView) : normalize(normalView);
}`);break;case 2:n.code.add(D`vec3 shadingNormal(vec3 normalView, vec3 viewDirection) {
return gl_FrontFacing ? normalize(normalView) : normalize(-normalView);
}`);break;default:t.doubleSidedMode;case 3:}}function Y(e,t){let n=t.pbrMode,r=e.fragment;switch(n){case 5:case 3:case 4:case 6:r.code.add(D`void applyPBRFactors() {}`);return;case 0:case 7:r.code.add(D`void applyPBRFactors() {}
float getBakedOcclusion() { return 1.0; }`);return;case 2:r.code.add(D`float occlusion = 1.0;
void applyPBRFactors() {}
float getBakedOcclusion() { return 1.0; }`);return;case 1:{let{hasMetallicRoughnessTexture:n,hasMetallicRoughnessTextureTransform:i,hasOcclusionTexture:a,hasOcclusionTextureTransform:o,bindType:s}=t;(n||a)&&e.include(ct,t),r.code.add(`float occlusion;`),n&&r.uniforms.add(s===1?new C(`texMetallicRoughness`,e=>e.textureMetallicRoughness):new b(`texMetallicRoughness`,e=>e.textureMetallicRoughness)),a&&r.uniforms.add(s===1?new C(`texOcclusion`,e=>e.textureOcclusion):new b(`texOcclusion`,e=>e.textureOcclusion)),r.uniforms.add(s===1?new O(`mrrFactors`,e=>e.mrrFactors):new st(`mrrFactors`,e=>e.mrrFactors)),r.include(la),n&&r.code.add(D`void applyMetallicRoughness(vec2 uv) {
vec3 metallicRoughness = textureLookup(texMetallicRoughness, uv).rgb;
mrr[0] *= metallicRoughness.b;
mrr[1] *= metallicRoughness.g;
}`),a&&r.code.add(`void applyOcclusion(vec2 uv) { occlusion *= textureLookup(texOcclusion, uv).r; }`),r.code.add(D`
          float getBakedOcclusion() {
            return ${a?`occlusion`:`1.0`};
          }

          void applyPBRFactors() {
            mrr = mrrFactors;
            occlusion = 1.0;

            ${m(n,`applyMetallicRoughness(${i?`metallicRoughnessUV`:`vuv0`});`)}
            ${m(a,`applyOcclusion(${o?`occlusionUV`:`vuv0`});`)}
          }`)}}}function nl(e,t){t.hasColorTextureTransform?(e.varyings.add(`colorUV`,`vec2`),e.vertex.uniforms.add(new M(`colorTextureTransformMatrix`,e=>e.colorTextureTransformMatrix??h)).code.add(D`void forwardColorUV(){
colorUV = (colorTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(D`void forwardColorUV(){}`)}function rl(e,t){t.hasNormalTextureTransform&&t.textureCoordinateType!==0?(e.varyings.add(`normalUV`,`vec2`),e.vertex.uniforms.add(new M(`normalTextureTransformMatrix`,e=>e.normalTextureTransformMatrix??h)).code.add(D`void forwardNormalUV(){
normalUV = (normalTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(D`void forwardNormalUV(){}`)}function il(e,t){t.hasEmissionTextureTransform&&t.textureCoordinateType!==0?(e.varyings.add(`emissiveUV`,`vec2`),e.vertex.uniforms.add(new M(`emissiveTextureTransformMatrix`,e=>e.emissiveTextureTransformMatrix??h)).code.add(D`void forwardEmissiveUV(){
emissiveUV = (emissiveTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(D`void forwardEmissiveUV(){}`)}function al(e,t){t.hasOcclusionTextureTransform&&t.textureCoordinateType!==0?(e.varyings.add(`occlusionUV`,`vec2`),e.vertex.uniforms.add(new M(`occlusionTextureTransformMatrix`,e=>e.occlusionTextureTransformMatrix??h)).code.add(D`void forwardOcclusionUV(){
occlusionUV = (occlusionTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(D`void forwardOcclusionUV(){}`)}function ol(e,t){t.hasMetallicRoughnessTextureTransform&&t.textureCoordinateType!==0?(e.varyings.add(`metallicRoughnessUV`,`vec2`),e.vertex.uniforms.add(new M(`metallicRoughnessTextureTransformMatrix`,e=>e.metallicRoughnessTextureTransformMatrix??h)).code.add(D`void forwardMetallicRoughnessUV(){
metallicRoughnessUV = (metallicRoughnessTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(D`void forwardMetallicRoughnessUV(){}`)}function X(e,t){t.snowCover&&(e.uniforms.add(new lr(`snowCover`,e=>e.snowCover)).code.add(D`float getSnow(vec3 normal, vec3 groundNormal) {
return smoothstep(0.5, 0.55, dot(normal, groundNormal)) * snowCover;
}
float getRealisticTreeSnow(vec3 faceNormal, vec3 shadingNormal, vec3 groundNormal) {
float snow = min(1.0, smoothstep(0.5, 0.55, dot(faceNormal, groundNormal)) +
smoothstep(0.5, 0.55, dot(-faceNormal, groundNormal)) +
smoothstep(0.0, 0.1, dot(shadingNormal, groundNormal)));
return snow * snowCover;
}`),e.include(la),e.code.add(D`void applySnowToMRR(float snow) {
mrr = mix(mrr, vec3(0.0, 1.0, 0.04), snow);
}`))}function sl(e){let t=new es,{attributes:n,vertex:r,fragment:i,varyings:a}=t,{output:o,normalType:s,offsetBackfaces:c,snowCover:l,pbrMode:u,textureAlphaPremultiplied:d,instancedDoublePrecision:x,hasVertexColors:p,hasVertexTangents:T,hasColorTexture:ee,hasNormalTexture:h,hasNormalTextureTransform:te,hasColorTextureTransform:g}=e;if(F(r,e),n.add(`position`,`vec3`),r.inputs.add(`position`,()=>`position`),a.add(`vpos`,`vec3`,{invariant:!0}),t.include(N,e),t.include(sc,e),t.include(ur,e),t.include(nl,e),!j(o))return t.include(dc,e),t;t.include(rl,e),t.include(il,e),t.include(al,e),t.include(ol,e),k(r,e),t.include(B,e),t.include(z);let _=s===0||s===1;return _&&c&&t.include(G),t.include(el,e),t.include(os,e),a.add(`vPositionLocal`,`vec3`),t.include(f,e),t.include(q,e),t.include(x?on:dt,e),r.main.add(D`
    forwardDefaultMaterialExternalColor();

    vpos = getVertexInLocalOriginSpace();
    vPositionLocal = vpos - view[3].xyz;
    vpos = subtractOrigin(vpos);
    ${m(_,`vNormalWorld = dpNormal(vvLocalNormal(normalModel()));`)}
    vpos = addVerticalOffset(vpos, localOrigin);
    ${m(T,`vTangent = dpTransformVertexTangent(tangent);`)}
    gl_Position = transformPosition(proj, view, vpos);
    ${m(_&&c,`gl_Position = offsetBackfacingClipPosition(gl_Position, vpos, vNormalWorld, cameraPosition);`)}

    forwardTextureCoordinates();
    forwardColorUV();
    forwardNormalUV();
    forwardEmissiveUV();
    forwardOcclusionUV();
    forwardMetallicRoughnessUV();

    if (shouldCullByOpacity()) {
      gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
    }
    forwardLinearDepthToReadShadow();
  `),i.include(rn,e),i.include(ut,e),t.include(J,e),i.include(w,e),t.include(dr,e),k(i,e),i.uniforms.add(r.uniforms.get(`localOrigin`),new O(`ambient`,e=>e.ambient),new O(`diffuse`,e=>e.diffuse)),ee&&i.uniforms.add(new C(`tex`,e=>e.texture)),t.include(Y,e),i.include(oi,e),t.include(tl,e),i.include(X,e),i.include(cn,e),si(i),i.uniforms.add(ta),i.uniforms.add(tn).main.add(D`
    discardBySlice(vpos);
    ${ee?D`
            vec4 texColor = texture(tex, ${g?`colorUV`:`vuv0`});
            ${m(d,`texColor.rgb /= texColor.a;`)}
            discardOrAdjustAlpha(texColor);`:`vec4 texColor = vec4(1.0);`}
    vec3 viewDirection = normalize(vpos - cameraPosition);
    vec3 posWorld = vpos + localOrigin;
    vec3 upNormal = getLocalUp(posWorld);
    ${s===2?`vec3 normal = screenDerivativeNormal(vPositionLocal);`:`vec3 normal = shadingNormal(vNormalWorld, viewDirection);`}
    applyPBRFactors();
    float ssao = evaluateAmbientOcclusionInverse() * getBakedOcclusion();

    float additionalAmbientScale = additionalDirectedAmbientLight(posWorld);
    float shadow = readShadow(additionalAmbientScale, vpos);

    vec3 matColor = max(ambient, diffuse);
    vec3 albedo = mixExternalColor(
      ${m(p,`vColor.rgb *`)} matColor,
      texColor.rgb,
      vExternalColor.rgb,
      int(colorMixMode)
    );
    float opacity_ = getDefaultMaterialOpacity(texColor.a);

    ${h?`mat3 tangentSpace = computeTangentSpace(${T?`normal`:`normal, vpos, vuv0`});
           vec3 shadingNormal = computeTextureNormal(tangentSpace, ${te?`normalUV`:`vuv0`});`:`vec3 shadingNormal = normal;`}

    ${m(l,D`
          float snow = getSnow(normal, upNormal);
          albedo = mix(albedo, vec3(1), snow);
          shadingNormal = mix(shadingNormal, normal, snow);
          ssao = mix(ssao, 1.0, snow);`)}

    vec3 additionalLight = ssao * mainLightIntensity * additionalAmbientScale * ambientBoostFactor * lightingGlobalFactor;
    ${m((u===1||u===2)&&l,`applySnowToMRR(snow);`)}

    vec3 shadedColor = evaluateSceneLighting(shadingNormal, albedo, shadow, 1.0 - ssao, additionalLight, viewDirection, upNormal);
    vec4 finalColor = vec4(shadedColor, opacity_);
    outputColorHighlightOLID(applySlice(finalColor, vpos), albedo ${m(l,`, snow`)});
  `),t}var cl=Object.freeze(Object.defineProperty({__proto__:null,build:sl},Symbol.toStringTag,{value:`Module`})),ll=class extends ss{constructor(){super(...arguments),this.isSchematic=!1,this.usePBR=!1,this.mrrFactors=uo,this.hasVertexColors=!1,this.hasSymbolColors=!1,this.doubleSided=!1,this.doubleSidedType=`normal`,this.cullFace=2,this.instanced=!1,this.instancedFeatureAttribute=!1,this.instancedColor=!1,this.instanceColorEncodesAlphaIgnore=!1,this.emissiveStrengthFromSymbol=0,this.emissiveStrengthKHR=1,this.emissiveSource=1,this.emissiveBaseColor=x,this.instancedDoublePrecision=!1,this.normalType=0,this.receiveShadows=!0,this.receiveAmbientOcclusion=!0,this.castShadows=!0,this.ambient=i(.2,.2,.2),this.diffuse=i(.8,.8,.8),this.externalColor=it(1,1,1,1),this.colorMixMode=`multiply`,this.opacity=1,this.layerOpacity=1,this.origin=y(),this.hasSlicePlane=!1,this.offsetTransparentBackfaces=!1,this.vvSize=null,this.vvColor=null,this.vvOpacity=null,this.modelTransformation=null,this.drivenOpacity=!1,this.customDepthTest=0,this.textureAlphaMode=0,this.textureAlphaCutoff=io,this.textureAlphaPremultiplied=!1,this.renderOccluded=1,this.testsTransparentRenderOrder=0,this.isDecoration=!1}get emissiveStrength(){return this.emissiveStrengthFromSymbol*this.emissiveStrengthKHR}get hasVVSize(){return!!this.vvSize}get hasVVColor(){return!!this.vvColor}get hasVVOpacity(){return!!this.vvOpacity}},ul=class extends cs{constructor(){super(...arguments),this.origin=y(),this.slicePlaneLocalOrigin=this.origin}get localOrigin(){return this.origin}},Z=class extends en{constructor(e,t){let n=R(eu(t));t.instanced&&t.instancedDoublePrecision&&(n=n.concat(R(ac(t)))),super(e,t,n),this.shader=new nn(cl,()=>s(()=>import(`./DefaultMaterial.glsl-JKvcFBMC.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34]))),this.ignoreUnused=!0}_makePipeline(e,t){let{output:n,transparent:r,cullFace:i,customDepthTest:a,hasOccludees:o}=e;return as({blending:r?cr(n,!1,e.emissionDimmingPass):null,culling:dl(e)?rs(i):null,depthTest:or(n,function(e){switch(e){case 1:return 515;case 0:return 513;case 2:return 516;case 3:return 514;case 4:return 513}}(a)),depthWrite:no(e),colorWrite:is,stencilWrite:o?na:null,stencilTest:o?t?da:li:null,polygonOffset:ir(e)})}initializePipeline(e){return this._occludeePipelineState=this._makePipeline(e,!0),this._makePipeline(e,!1)}getPipeline(e,t,n){return n?this._occludeePipelineState:super.getPipeline(e,t,n)}};Z=n([t(`esri.views.3d.webgl-engine.shaders.DefaultMaterialTechnique`)],Z);function dl(e){return e.cullFace!==0||!e.hasSlicePlane&&!e.transparent&&!e.doubleSidedMode}function eu(e){let t=L().vec3f(`position`);return e.normalType===1?t.vec2i16(`normalCompressed`,{glNormalized:!0}):t.vec3f(`normal`),e.hasVertexTangents&&t.vec4f(`tangent`),e.hasTextures&&t.vec2f16(`uv0`),e.hasVertexColors&&t.vec4u8(`color`,{glNormalized:!0}),e.hasSymbolColors&&t.vec4u8(`symbolColor`),!e.instanced&&rr()&&t.vec4u8(`olidColor`),t}var Q=class extends ai{constructor(e){super(),this.spherical=e,this.alphaDiscardMode=1,this.doubleSidedMode=0,this.pbrMode=0,this.cullFace=0,this.normalType=0,this.customDepthTest=0,this.emissionSource=0,this.hasVertexColors=!1,this.hasSymbolColors=!1,this.hasVerticalOffset=!1,this.hasColorTexture=!1,this.hasMetallicRoughnessTexture=!1,this.hasOcclusionTexture=!1,this.hasNormalTexture=!1,this.hasScreenSizePerspective=!1,this.hasVertexTangents=!1,this.hasOccludees=!1,this.instanced=!1,this.instancedDoublePrecision=!1,this.hasModelTransformation=!1,this.offsetBackfaces=!1,this.hasVVSize=!1,this.hasVVColor=!1,this.receiveShadows=!1,this.hasShadowHighlights=!1,this.receiveAmbientOcclusion=!1,this.receiveGlobalIllumination=!1,this.textureAlphaPremultiplied=!1,this.instancedFeatureAttribute=!1,this.instancedColor=!1,this.writeDepth=!0,this.snowCover=!1,this.hasColorTextureTransform=!1,this.hasEmissionTextureTransform=!1,this.hasNormalTextureTransform=!1,this.hasOcclusionTextureTransform=!1,this.hasMetallicRoughnessTextureTransform=!1,this.useCustomDTRExponentForWater=!1,this.useFillLights=!0,this.draped=!1,this.renderOccluded=!1}get textureCoordinateType(){return+!!this.hasTextures}get hasTextures(){return this.hasColorTexture||this.hasNormalTexture||this.hasMetallicRoughnessTexture||this.emissionSource===3||this.hasOcclusionTexture}get hasVVInstancing(){return this.instanced}};n([S({count:4})],Q.prototype,`alphaDiscardMode`,void 0),n([S({count:3})],Q.prototype,`doubleSidedMode`,void 0),n([S({count:8})],Q.prototype,`pbrMode`,void 0),n([S({count:3})],Q.prototype,`cullFace`,void 0),n([S({count:3})],Q.prototype,`normalType`,void 0),n([S({count:4})],Q.prototype,`customDepthTest`,void 0),n([S({count:8})],Q.prototype,`emissionSource`,void 0),n([S()],Q.prototype,`hasVertexColors`,void 0),n([S()],Q.prototype,`hasSymbolColors`,void 0),n([S()],Q.prototype,`hasVerticalOffset`,void 0),n([S()],Q.prototype,`hasColorTexture`,void 0),n([S()],Q.prototype,`hasMetallicRoughnessTexture`,void 0),n([S()],Q.prototype,`hasOcclusionTexture`,void 0),n([S()],Q.prototype,`hasNormalTexture`,void 0),n([S()],Q.prototype,`hasScreenSizePerspective`,void 0),n([S()],Q.prototype,`hasVertexTangents`,void 0),n([S()],Q.prototype,`hasOccludees`,void 0),n([S()],Q.prototype,`instanced`,void 0),n([S()],Q.prototype,`instancedDoublePrecision`,void 0),n([S()],Q.prototype,`hasModelTransformation`,void 0),n([S()],Q.prototype,`offsetBackfaces`,void 0),n([S()],Q.prototype,`hasVVSize`,void 0),n([S()],Q.prototype,`hasVVColor`,void 0),n([S()],Q.prototype,`receiveShadows`,void 0),n([S()],Q.prototype,`hasShadowHighlights`,void 0),n([S()],Q.prototype,`receiveAmbientOcclusion`,void 0),n([S()],Q.prototype,`receiveGlobalIllumination`,void 0),n([S()],Q.prototype,`textureAlphaPremultiplied`,void 0),n([S()],Q.prototype,`instancedFeatureAttribute`,void 0),n([S()],Q.prototype,`instancedColor`,void 0),n([S()],Q.prototype,`writeDepth`,void 0),n([S()],Q.prototype,`snowCover`,void 0),n([S()],Q.prototype,`hasColorTextureTransform`,void 0),n([S()],Q.prototype,`hasEmissionTextureTransform`,void 0),n([S()],Q.prototype,`hasNormalTextureTransform`,void 0),n([S()],Q.prototype,`hasOcclusionTextureTransform`,void 0),n([S()],Q.prototype,`hasMetallicRoughnessTextureTransform`,void 0);function tu(e){let t=new es,{attributes:n,vertex:r,fragment:i,varyings:a}=t,{output:o,offsetBackfaces:s,pbrMode:c,snowCover:l}=e,u=c===1||c===2;if(F(r,e),n.add(`position`,`vec3`),r.inputs.add(`position`,()=>`position`),a.add(`vpos`,`vec3`,{invariant:!0}),t.include(N,e),t.include(sc,e),t.include(ur,e),t.include(nl,e),!j(o))return t.include(dc,e),t;t.include(il,e),k(t.vertex,e),t.include(B,e),t.include(z),s&&t.include(G),a.add(`vNormalWorld`,`vec3`),a.add(`localvpos`,`vec3`,{invariant:!0}),t.include(f,e),t.include(q,e),t.include(e.instancedDoublePrecision?on:dt,e),r.main.add(D`
    forwardDefaultMaterialExternalColor();

    vpos = getVertexInLocalOriginSpace();

    localvpos = vpos - view[3].xyz;
    vpos = subtractOrigin(vpos);
    vNormalWorld = dpNormal(vvLocalNormal(normalModel()));
    vpos = addVerticalOffset(vpos, localOrigin);
    vec4 basePosition = transformPosition(proj, view, vpos);

    forwardTextureCoordinates();
    forwardColorUV();
    forwardEmissiveUV();
    forwardLinearDepthToReadShadow();

    gl_Position = shouldCullByOpacity() ? vec4(1e38, 1e38, 1e38, 1.0) :
    ${m(s,`offsetBackfacingClipPosition(basePosition, vpos, vNormalWorld, cameraPosition);`,`basePosition;`)}
  `);let{hasColorTexture:d,hasColorTextureTransform:x}=e;return i.include(rn,e),i.include(ut,e),t.include(J,e),i.include(w,e),t.include(dr,e),k(i,e),si(i),i.uniforms.add(an,ta,r.uniforms.get(`localOrigin`),r.uniforms.get(`view`),new O(`ambient`,e=>e.ambient),new O(`diffuse`,e=>e.diffuse)),d&&i.uniforms.add(new C(`tex`,e=>e.texture)),t.include(Y,e),i.include(oi,e),i.include(X,e),i.include(cn,e),i.uniforms.add(tn).main.add(D`
    discardBySlice(vpos);
    vec4 texColor = ${d?`texture(tex, ${x?`colorUV`:`vuv0`})`:` vec4(1.0)`};
    ${m(d,`${m(e.textureAlphaPremultiplied,`texColor.rgb /= texColor.a;`)}
      discardOrAdjustAlpha(texColor);`)}
    applyPBRFactors();
    float ssao = evaluateAmbientOcclusionInverse();
    ssao *= getBakedOcclusion();

    float additionalAmbientScale = additionalDirectedAmbientLight(vpos + localOrigin);
    vec3 additionalLight = ssao * mainLightIntensity * additionalAmbientScale * ambientBoostFactor * lightingGlobalFactor;
    float shadow = readShadow(additionalAmbientScale, vpos);
    vec3 matColor = max(ambient, diffuse);
    vec3 albedo = mixExternalColor(
      ${m(e.hasVertexColors,`vColor.rgb * `)} matColor,
      texColor.rgb,
      vExternalColor.rgb,
      int(colorMixMode)
    );
    float opacity_ = getDefaultMaterialOpacity(texColor.a);

    vec3 shadingNormal = normalize(vNormalWorld);
    vec3 viewDirection = normalize(vpos - cameraPosition);
    vec3 upNormal = getLocalUp(vpos, localOrigin);

    ${m(l,`vec3 faceNormal = screenDerivativeNormal(vpos);
        float snow = getRealisticTreeSnow(faceNormal, shadingNormal, upNormal);
        albedo = mix(albedo, vec3(1), snow);`)}

    ${D`albedo *= 1.2;
            vec3 viewForward = vec3(view[0][2], view[1][2], view[2][2]);
            float alignmentLightView = clamp(dot(viewForward, -mainLightDirection), 0.0, 1.0);
            float transmittance = 1.0 - clamp(dot(viewForward, shadingNormal), 0.0, 1.0);
            float treeRadialFalloff = vColor.r;
            float backLightFactor = 0.5 * treeRadialFalloff * alignmentLightView * transmittance * (1.0 - shadow);
            additionalLight += backLightFactor * mainLightIntensity;`}

    ${m(u&&l,`applySnowToMRR(snow);`)}

    vec3 shadedColor = evaluateSceneLighting(shadingNormal, albedo, shadow, 1.0 - ssao, additionalLight, viewDirection, upNormal);
    vec4 finalColor = vec4(shadedColor, opacity_);
    outputColorHighlightOLID(applySlice(finalColor, vpos), albedo ${m(l,`, 1.0`)});
  `),t}var nu=Object.freeze(Object.defineProperty({__proto__:null,build:tu},Symbol.toStringTag,{value:`Module`})),ru=class extends Z{constructor(){super(...arguments),this.shader=new nn(nu,()=>s(()=>import(`./RealisticTree.glsl-Da10njsT.js`),__vite__mapDeps([35,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34])))}};ru=n([t(`esri.views.3d.webgl-engine.shaders.RealisticTreeTechnique`)],ru);var iu=class extends ar{constructor(e,t){super(e,ou),this.materialType=`default`,this.supportsEdges=!0,this.intersectRayDraped=void 0,this.intersectScreenPolygonDraped=void 0,this.produces=new Map([[2,e=>ot(e)&&!this.transparent],[4,e=>ot(e)&&this.transparent]]),this._layout=eu(this.parameters),this._configuration=new Q(t.spherical)}isVisibleForOutput(e){return e===5||e===7||e===6?this.parameters.castShadows:!0}get visible(){let{layerOpacity:e,colorMixMode:t,opacity:n,externalColor:r}=this.parameters,i=t===`replace`?1:n,a=t===`ignore`||isNaN(r[3])?1:r[3];return e*i*a>=io}get _hasEmissiveBase(){return!!this.parameters.emissiveTextureId||!c(this.parameters.emissiveBaseColor,x)}get emissions(){return this.parameters.emissiveStrength>0&&(this.parameters.emissiveSource===0&&this._hasEmissiveBase||this.parameters.emissiveSource===1)?this.transparent?2:1:0}updateConfiguration(e){super.updateConfiguration(e);let{parameters:t,_configuration:n}=this;n.hasNormalTexture=t.hasNormalTexture,n.hasColorTexture=t.hasColorTexture,n.hasMetallicRoughnessTexture=t.hasMetallicRoughnessTexture,n.hasOcclusionTexture=t.hasOcclusionTexture;let{treeRendering:r,doubleSided:i,doubleSidedType:a}=t;n.hasVertexTangents=!r&&t.hasVertexTangents,n.instanced=t.instanced,n.instancedDoublePrecision=t.instancedDoublePrecision,n.hasVVColor=!!t.vvColor,n.hasVVSize=!!t.vvSize,n.hasVerticalOffset=t.verticalOffset!=null,n.hasScreenSizePerspective=t.screenSizePerspective!=null,n.hasSlicePlane=t.hasSlicePlane,n.alphaDiscardMode=t.textureAlphaMode,n.normalType=r?0:t.normalType,n.transparent=this.transparent,n.enableOITOffset=e.enableOITOffset,n.customDepthTest=t.customDepthTest??0,n.hasOccludees=e.hasOccludees,n.cullFace=t.hasSlicePlane?0:t.cullFace,n.hasModelTransformation=!r&&t.modelTransformation!=null,n.hasVertexColors=t.hasVertexColors,n.hasSymbolColors=t.hasSymbolColors,n.doubleSidedMode=r?2:i&&a===`normal`?1:i&&a===`winding-order`?2:0,n.instancedFeatureAttribute=t.instancedFeatureAttribute,n.instancedColor=t.instancedColor,j(e.output)?(n.receiveShadows=t.receiveShadows,n.hasShadowHighlights=er(n,e),n.receiveAmbientOcclusion=t.receiveAmbientOcclusion&&e.ssao!=null,n.receiveGlobalIllumination=t.receiveAmbientOcclusion&&e.globalIlluminationEnabled):n.receiveShadows=n.hasShadowHighlights=n.receiveAmbientOcclusion=n.receiveGlobalIllumination=!1,n.textureAlphaPremultiplied=!!t.textureAlphaPremultiplied,n.pbrMode=t.usePBR?t.unlit?7:t.isSchematic?2:1:0,n.emissionSource=t.emissionSource,n.offsetBackfaces=!!(this.transparent&&t.offsetTransparentBackfaces),n.snowCover=e.snowCover>0,n.hasColorTextureTransform=!!t.colorTextureTransformMatrix,n.hasNormalTextureTransform=!!t.normalTextureTransformMatrix,n.hasEmissionTextureTransform=!!t.emissiveTextureTransformMatrix,n.hasOcclusionTextureTransform=!!t.occlusionTextureTransformMatrix,n.hasMetallicRoughnessTextureTransform=!!t.metallicRoughnessTextureTransformMatrix}intersectRay(e,t,n,r,i,a){let o=this._getMaterialVerticalOffset(t,n);o!=null&&(r=l(su,r,o),i=l(cu,i,o)),a=aa(a,this._configuration,r,i),ro(e,n,r,i,sn(n.verticalOffset),a)}intersectScreenPolygon(e,t,n,r){return ca(nr(e,n,t,r,this._createScreenPolygonVertexDisplacement(t,n)),this._configuration,n.camera.eye)}createGLMaterial(e){return new au(e)}createBufferWriter(){return new ao(this._layout)}get transparent(){let{drivenOpacity:e,opacity:t,externalColor:n,layerOpacity:r,texture:i,textureId:a,textureAlphaMode:o,colorMixMode:s}=this.parameters,c=n[3];return e||t<1&&s!==`replace`||c<1&&s!==`ignore`||r<1||(i!=null||a!=null)&&o!==1&&o!==2&&s!==`replace`}_createScreenPolygonVertexDisplacement(e,t){let n=this._getMaterialVerticalOffset(e,t);return n==null?null:{applyToVertex:(e,t,r,i)=>(e[0]=t+n[0],e[1]=r+n[1],e[2]=i+n[2],e),applyToAabb:e=>(re(e,et($,le(e,$),n)),se(e,et($,ue(e,$),n)),e)}}_getMaterialVerticalOffset(e,t){if(this.parameters.verticalOffset==null)return null;let n=t.camera;_(du,e[12],e[13],e[14]);let r=null;switch(t.viewingMode){case 1:r=ce(uu,du);break;case 2:r=oe(uu,lu)}let i=l(ed,du,n.eye),a=nt(i),o=tt(i,i,1/a),s=null;this.parameters.screenSizePerspective&&(s=T(r,o));let c=ei(n,a,this.parameters.verticalOffset,s??0,this.parameters.screenSizePerspective,null);return tt(r,r,c),ee(td,r,t.transform.inverseRotation)}},au=class extends eo{constructor(e){super({...e,...e.material.parameters})}beginSlot(e){this._material.setParameters({receiveShadows:e.shadowMap.enabled});let t=this._material.parameters;this.updateTexture(t.textureId);let n=e.camera.viewInverseTransposeMatrix;return _(t.origin,n[3],n[7],n[11]),this._material.setParameters(this.textureBindParameters),this.getTechnique(t.treeRendering?ru:Z,e)}},ou=class extends ll{constructor(){super(...arguments),this.treeRendering=!1,this.useIndexing=!1,this.hasVertexTangents=!1,this.unlit=!1}get hasNormalTexture(){return!this.treeRendering&&!!this.normalTextureId}get hasColorTexture(){return!!this.textureId}get hasMetallicRoughnessTexture(){return!this.treeRendering&&!!this.metallicRoughnessTextureId}get hasOcclusionTexture(){return!this.treeRendering&&!!this.occlusionTextureId}get emissionSource(){return this.emissiveTextureId!=null&&this.emissiveSource===0?3:this.emissiveSource===0?2:1}get hasTextures(){return this.hasColorTexture||this.hasNormalTexture||this.hasMetallicRoughnessTexture||this.emissionSource===3||this.hasOcclusionTexture}},su=y(),cu=y(),lu=at(0,0,1),uu=y(),du=y(),ed=y(),td=y(),$=y();export{sl as a,tl as c,rc as d,ac as f,dl as i,uc as l,tu as n,X as o,V as p,ul as r,Y as s,iu as t,G as u};