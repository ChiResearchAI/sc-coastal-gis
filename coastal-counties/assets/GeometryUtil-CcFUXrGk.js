const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/FocusArea.glsl-HzTbSIkW.js","assets/index-DSAu5oFm.js","assets/rolldown-runtime-DRW34idl.js","assets/index-B3NYC740.css","assets/VertexColor.glsl-DEEQRDJp.js","assets/projectPointToVector-tFZLvjKU.js","assets/computeTranslationToOriginAndRotation-D5Aaj40I.js","assets/BufferView-A_rN_QiW.js","assets/Indices-yguyUZu5.js","assets/plane-DdwrPSli.js","assets/vectorStacks-rjlBKdgM.js","assets/quatf64-BZYigH99.js","assets/mathUtils-Gtng805a.js","assets/ray-8CFovPNz.js","assets/lineSegment-BPmEpu-e.js","assets/projectVectorToVector-CaUiWrQD.js","assets/dehydratedPoint-B3iX4ubX.js","assets/orientedBoundingBox-CT4Qp63F.js","assets/quat-DWq-8FEz.js","assets/getEmissions.glsl-DMHgyaED.js","assets/NoParameters-ZDc3QXO4.js","assets/sphere-DK14XpMT.js","assets/VertexElementDescriptor-DVcI4qMB.js","assets/InterleavedLayout-Dg13FsLJ.js","assets/types-Ct5BpG05.js","assets/VertexAttributeLocations-DyBSWJAo.js","assets/AlphaCutoff-Hhf5cNYK.js","assets/HUDIntersectorResult-w-WfkO9o.js","assets/RenderingContext-dBZczZyc.js","assets/ProgramCache-DPXaHG1i.js","assets/VertexArrayObject-Cvf_y8WB.js","assets/VertexBuffer-DJUGGlw4.js","assets/frustumPlanes-DNlz6Urq.js","assets/doublePrecisionUtils-BUjZn5MW.js","assets/HUDMaterial.glsl-Dm7Gx6vB.js"])))=>i.map(i=>d[i]);
import{$_ as i,$k as e,$v as o,Bv as x,Ck as t,Cv as a,Dk as n,Dv as s,Eb as c,GA as l,Gv as u,Iv as d,Jv as f,KE as p,Kk as m,Kv as h,LT as g,NT as _,Nj as v,Qo as y,Rv as b,Sk as r,Sy as S,VT as C,YO as w,Y_ as T,ZC as E,Zo as ee,_w as te,bk as ne,by as D,cg as O,dN as re,dP as ie,dg as ae,eS as oe,fA as se,fw as ce,iA as le,iy as k,jP as ue,ld,mg as ni,my as A,ny as j,oO as tt,oT as nt,ov as rt,rs,sd,so,uT as st,uy as M,vy as N}from"./index-DSAu5oFm.js";import{n as ct,t as lt}from"./Indices-yguyUZu5.js";import{S as ut,l as dt,n as ti}from"./plane-DdwrPSli.js";import{i as tn}from"./mathUtils-Gtng805a.js";import{i as li}from"./ray-8CFovPNz.js";import{$ as ui,An as an,At as on,Bt as sn,Cn as cn,Ct as si,Dn as un,Dt as ei,Ft as er,Gt as tr,Kt as P,Nt as nr,Ot as rr,Q as ir,Rt as ar,Sn as or,Tt as sr,Ut as cr,Vt as F,X as lr,Z as ur,bn as dr,dn,en,et,in as ri,jt as ii,kn as ai,kt as oi,ln,mn as ci,nn,rn,vt as di,wn as ea,wt as ta,xt as na}from"./VertexColor.glsl-DEEQRDJp.js";import{r as I}from"./orientedBoundingBox-CT4Qp63F.js";import{g as ra,i as L,j as ia,k as aa,m as R,o as z,p as B,r as oa}from"./getEmissions.glsl-DMHgyaED.js";import{t as sa}from"./NoParameters-ZDc3QXO4.js";import{n as ca}from"./sphere-DK14XpMT.js";import{i as la,n as ua,s as da}from"./InterleavedLayout-Dg13FsLJ.js";import{a as eo,t as to}from"./doublePrecisionUtils-BUjZn5MW.js";import{n as V,r as no,t as H}from"./vec3f32-CQLLad-g.js";import{o as ro,r as io,s as ao,u as oo}from"./RenderingContext-dBZczZyc.js";import{t as ot}from"./Octree-hkNTK6wq.js";function co(e){return lo.has(e)}var lo=new Set(`position.normal.normalCompressed.uv0.size.rotation.offset.perspectiveDivide.centerOffset.groundDistance.previousDelta.lineParameters.sizeFeatureAttribute.profileRight.profileUp.pathVertexInfo.profileRotation.pathRotationUp.pathMaxStretchDistance.featureAttribute.position.size.sizeFeatureAttribute.profileRight.profileUp.profileRotation.pathRotationUp.pathMaxStretchDistance`.split(`.`)),uo=class{constructor(){this.box=a(),this.sphere=new ca}};function es(e,t,n){let r=i(t,ns),a=rt(t,it);if(ae(n)){let t=k(ts,n[12],n[13],n[14]);A(U,r,t),A(W,a,t),s(e,U),s(e,W)}else if(o(U,r,n),s(e,U),!f(r,a)){o(W,a,n),s(e,W);for(let t=0;t<3;++t)M(U,r),M(W,a),U[t]=a[t],W[t]=r[t],o(U,U,n),o(W,W,n),s(e,U),s(e,W)}}var ts=_(),U=_(),W=_(),ns=_(),it=_();function is(e,t){return(e??=[]).push(t),e}function as(e,t){if(e==null)return null;let n=e.filter(e=>e!==t);return n.length===0?null:n}function os(e,t,n,r,i){ss[0]=e.get(t,0),ss[1]=e.get(t,1),ss[2]=e.get(t,2),to(ss,G,3),n.set(i,0,G[0]),r.set(i,0,G[1]),n.set(i,1,G[2]),r.set(i,1,G[3]),n.set(i,2,G[4]),r.set(i,2,G[5])}var ss=_(),G=new Float32Array(6),cs=class{constructor(e={}){this.id=se(),this.type=0,this._highlightIds=new Set,this._shaderTransformation=null,this._visible=!0,this.castShadow=e.castShadow??!0,this.usesVerticalDistanceToGround=e.usesVerticalDistanceToGround??!1,this.graphicUid=e.graphicUid,this.layerViewUid=e.layerViewUid,e.isElevationSource&&(this.lastValidElevationBB=a()),this._geometries=e.geometries?Array.from(e.geometries):[]}dispose(){this._geometries.length=0}get layer(){return this._layer}set layer(e){la(this._layer==null||e==null,`Object3D can only be added to a single Layer`),this._layer=e}addGeometry(e){e.visible=this._visible,this._geometries.push(e);for(let t of this._highlightIds)e.addHighlight(t);this._emit(`geometriesChanged`,{object:this,removed:[],added:[e]}),this._highlightIds.size&&this._emit(`highlightChanged`,this),this._invalidateBoundingVolume()}removeGeometry(e){let t=this._geometries.splice(e,1)[0];if(t){for(let e of this._highlightIds)t.removeHighlight(e);this._emit(`geometriesChanged`,{object:this,removed:[t],added:[]}),this._highlightIds.size&&this._emit(`highlightChanged`,this),this._invalidateBoundingVolume()}}removeAllGeometries(){for(;this._geometries.length>0;)this.removeGeometry(0)}replaceGeometries(e){let t=this._geometries,n=Array.from(e);for(let e of t)for(let t of this._highlightIds)e.removeHighlight(t);for(let e of n){e.visible=this._visible;for(let t of this._highlightIds)e.addHighlight(t)}this._geometries=n,this._invalidateBoundingVolume(),this._emit(`geometriesChanged`,{object:this,removed:t,added:n}),this._highlightIds.size&&this._emit(`highlightChanged`,this)}geometryVertexAttributeUpdated(e,t,n=!1){this._emit(`attributesChanged`,{object:this,geometry:e,attribute:t,sync:n}),co(t)&&this._invalidateBoundingVolume()}get visible(){return this._visible}set visible(e){if(this._visible!==e){this._visible=e;for(let e of this._geometries)e.visible=this._visible;this._emit(`visibilityChanged`,this)}}maskOccludee(){let e=new an;for(let t of this._geometries)t.occludees=is(t.occludees,e);return this._emit(`occlusionChanged`,this),e}removeOcclude(e){for(let t of this._geometries)t.occludees=as(t.occludees,e);this._emit(`occlusionChanged`,this)}highlight(e){let t=new ai(e);for(let e of this._geometries)e.addHighlight(t);return this._emit(`highlightChanged`,this),this._highlightIds.add(t),t}removeHighlight(e){this._highlightIds.delete(e);for(let t of this._geometries)t.removeHighlight(e);this._emit(`highlightChanged`,this)}removeStateID(e){e.channel===0?this.removeHighlight(e):this.removeOcclude(e)}getCombinedStaticTransformation(e,t){return ni(t,this.transformation,e.transformation)}getCombinedShaderTransformation(e,t=b()){return ni(t,this.effectiveTransformation,e.transformation)}get boundingVolumeWorldSpace(){return this._bvWorldSpace||(this._bvWorldSpace=new uo,this._validateBoundingVolume(this._bvWorldSpace,0)),this._bvWorldSpace}get boundingVolumeObjectSpace(){return this._bvObjectSpace||(this._bvObjectSpace=new uo,this._validateBoundingVolume(this._bvObjectSpace,1)),this._bvObjectSpace}_validateBoundingVolume(e,t){let n=t===1;for(let t of this._geometries){let r=t.boundingInfo;r&&es(e.box,r.box,n?t.transformation:this.getCombinedShaderTransformation(t))}T(e.box,e.sphere.center);for(let t of this._geometries){let r=t.boundingInfo;if(r==null)continue;let i=n?t.transformation:this.getCombinedShaderTransformation(t),a=tn(i);o(ls,r.sphere.center,i);let s=S(ls,e.sphere.center),c=r.sphere.radius*a;e.sphere.radius=Math.max(e.sphere.radius,s+c)}}_invalidateBoundingVolume(){let e=this._bvWorldSpace?.sphere;this._bvObjectSpace=this._bvWorldSpace=void 0,this.layer&&e&&this.layer.notifyObjectBBChanged(this,e)}_emit(e,t){this.layer?.events.emit(e,t)}get geometries(){return this._geometries}get transformation(){return this._transformation??x}set transformation(e){this._transformation=O(this._transformation??b(),e),this._invalidateBoundingVolume(),this._emit(`transformationChanged`,this)}get shaderTransformation(){return this._shaderTransformation}set shaderTransformation(e){this._shaderTransformation=e?O(this._shaderTransformation??b(),e):null,this._invalidateBoundingVolume(),this._emit(`shaderTransformationChanged`,this)}get effectiveTransformation(){return this.shaderTransformation??this.transformation}get test(){}},ls=_(),us=[`layerObjectAdded`,`layerObjectRemoved`,`layerObjectsAdded`,`layerObjectsRemoved`,`transformationChanged`,`shaderTransformationChanged`,`visibilityChanged`,`occlusionChanged`,`highlightChanged`,`geometriesChanged`,`attributesChanged`],ds=class{constructor(e,t,n=``){this.stage=e,this.apiLayerViewUid=n,this.id=se(),this.events=new p,this.visible=!0,this.sliceable=!1,this._objectsAdded=[],this._handles=new m,this._objects=new Map,this._pickable=!0,this.visible=t?.visible??!0,this._pickable=t?.pickable??!0,this.updatePolicy=t?.updatePolicy??0,e.addLayer(this);for(let t of us)this._handles.add(this.events.on(t,n=>e.handleEvent(t,n)))}destroy(){this._handles.size&&(this._handles.destroy(),this.stage.removeLayer(this),this.invalidateSpatialQueryAccelerator())}get objects(){return this._objects}getObject(e){return ue(this._objects.get(e))}set pickable(e){this._pickable=e}get pickable(){return this._pickable&&this.visible}add(e){this._objects.set(e.id,e),e.layer=this,this.events.emit(`layerObjectAdded`,e),this._octree!=null&&this._objectsAdded.push(e)}remove(e){this._objects.delete(e.id)&&(this.events.emit(`layerObjectRemoved`,e),e.layer=null,this._octree!=null&&(ie(this._objectsAdded,e)||this._octree.remove([e])))}addMany(e){for(let t of e)this._objects.set(t.id,t),t.layer=this;this.events.emit(`layerObjectsAdded`,e),this._octree!=null&&this._objectsAdded.push(...e)}removeMany(e){let t=[];for(let n of e)this._objects.delete(n.id)&&t.push(n);if(t.length!==0&&(this.events.emit(`layerObjectsRemoved`,t),t.forEach(e=>e.layer=null),this._octree!=null)){for(let e=0;e<t.length;)ie(this._objectsAdded,t[e])?(t[e]=t[t.length-1],--t.length):++e;this._octree.remove(t)}}commit(){this.stage.commitLayer(this)}sync(){this.updatePolicy!==1&&this.stage.syncLayer(this.id)}notifyObjectBBChanged(e,t){this._octree!=null&&!this._objectsAdded.includes(e)&&this._octree.update(e,t)}getSpatialQueryAccelerator(){return this._octree==null&&this._objects.size>50?(this._octree=new ot(e=>e.boundingVolumeWorldSpace.sphere),this._octree.add(this._objects.values())):this._octree!=null&&this._objectsAdded.length>0&&(this._octree.add(this._objectsAdded),this._objectsAdded.length=0),this._octree}invalidateSpatialQueryAccelerator(){this._octree=re(this._octree),this._objectsAdded.length=0}get test(){}},ec,tc=class extends ne{static{ec=this}constructor(e){super(e),this.type=`foggy`,this.fogStrength=.5}clone(){return new ec({fogStrength:this.fogStrength})}get scattering(){return st(ec.minScattering,ec.maxScattering,this.fogStrength**3)}static{this.minScattering=3e-5}static{this.maxScattering=.005}};e([n({foggy:`foggy`}),r({json:{write:{isRequired:!0}}})],tc.prototype,`type`,void 0),e([r({type:Number,nonNullable:!0,range:{min:0,max:1},json:{write:!0}})],tc.prototype,`fogStrength`,void 0),tc=ec=e([t(`esri.views.3d.environment.FoggyWeather`)],tc);var nc=tc,rc=class extends oa{constructor(){super(...arguments),this.hasFog=!1}};e([ra()],rc.prototype,`hasFog`,void 0);var ic=class extends rc{constructor(){super(...arguments),this.hasEmissive=!1}};e([ra()],ic.prototype,`hasEmissive`,void 0);function ac(e,t,n){e.push([`olidColor`,new I(t,n,4,!0)])}function oc(e,t=!1){return e<=1024?t?Array(e).fill(0):Array(e):new Float16Array(e)}function sc(e,t,n){let r=e.isGeographic&&t,{metersPerUnit:i}=e,a=0;return r?(i=1,a=nt(n)):e.isGeographic?i=w(e).metersPerDegree:e.isWebMercator&&(a=tt(n)),i*Math.max(.2,Math.cos(a))}var K={dash:[4,3],dot:[1,3],"long-dash":[8,3],"short-dash":[4,1],"short-dot":[1,1]},cc={dash:K.dash,"dash-dot":[...K.dash,...K.dot],dot:K.dot,"long-dash":K[`long-dash`],"long-dash-dot":[...K[`long-dash`],...K.dot],"long-dash-dot-dot":[...K[`long-dash`],...K.dot,...K.dot],none:null,"short-dash":K[`short-dash`],"short-dash-dot":[...K[`short-dash`],...K[`short-dot`]],"short-dash-dot-dot":[...K[`short-dash`],...K[`short-dot`],...K[`short-dot`]],"short-dot":K[`short-dot`],solid:null},lc=class{constructor(e,t,n){this.image=e,this.width=t,this.length=n,this.uuid=c()}};function uc(e){return e!=null&&`image`in e}function dc(e,t){return e==null?e:{pattern:e.slice(),pixelRatio:t}}function el(e){return{pattern:[e,e],pixelRatio:2}}function tl(e){switch(e?.type){case`style`:return nl(e.style);case`template`:return rl(e.normalizedDashTemplate);case`image`:return new lc(e.image,e.width,e.length);case void 0:}return null}function nl(e){return e==null?null:dc(cc[e],8)}function rl({dashTemplate:e,hidesLine:t}){return dc(t||e.length===0?null:e,8)}function il(e){switch(e?.type){case`style`:return e.style===`none`;case`template`:return e.normalizedDashTemplate.hidesLine;case`image`:case void 0:}return!1}function al(e,t,n=null){let r=[],i=t.mapPositions,a=function(e,t){let{attributeData:{position:n},removeDuplicateStartEnd:r}=e,i=n.length/3,a=i>2&&function(e){let t=e.length;return e[0]===e[t-3]&&e[1]===e[t-2]&&e[2]===e[t-1]}(n)&&r,o=i-+!!a,s=Array(2*(o-1)),c=a?n.slice(0,-3):n,l=0;for(let e=0;e<o-1;e++)s[l++]=e,s[l++]=e+1;let u=new I(c,s,3,a);return t.push([`position`,u]),u}(t,r),o=a.data,s=a.indices.length,c=ct(s);return function(e,t,n){if(e.attributeData.colorFeature!=null)return;let r=e.attributeData.color;t.push([`color`,new I(r??ld,n,4)])}(t,r,c),t.attributeData.sizeFeature??r.push([`size`,new I([t.attributeData.size??1],c,1,!0)]),t.attributeData.normal&&r.push([`normal`,new I(t.attributeData.normal,c,3)]),function(e,t,n,r){let i=e.attributeData.colorFeature;i!=null&&(typeof i==`number`?t.push([`colorFeatureAttribute`,new I([i],r,1,!0)]):t.push([`colorFeatureAttribute`,new I(i,n,1,!0)]))}(t,r,a.indices,c),function(e,t,n,r){let i=e.attributeData.sizeFeature;i!=null&&(typeof i==`number`?t.push([`sizeFeatureAttribute`,new I([i],r,1,!0)]):t.push([`sizeFeatureAttribute`,new I(i,n,1,!0)]))}(t,r,a.indices,c),function(e,t){let{attributeData:{position:n,timeStamps:r}}=e;if(!r)return;let i=n.length/3,a=Array(2*(i-1)),o=0;for(let e=0;e<i-1;e++)a[o++]=e,a[o++]=e+1;t.push([`timeStamps`,new I(r,a,4,!0)])}(t,r),function(e,t,n,r){let i=e.attributeData.opacityFeature;i!=null&&(typeof i==`number`?t.push([`opacityFeatureAttribute`,new I([i],r,1,!0)]):t.push([`opacityFeatureAttribute`,new I(i,n,1,!0)]))}(t,r,a.indices,c),ol(e,t,r,o),n!=null&&ac(r,n,c),new F(e,r,i)}function ol(e,{overlayInfo:t},n,r){let i=e.parameters;if(t==null||!function(e){return`stipplePattern`in e}(i)||i.stipplePattern==null)return;let{renderCoordsHelper:a,spatialReference:o}=t,s=o.isGeographic&&a.viewingMode===1,c=i.worldSized||uc(i.stipplePattern);if(!c&&!s)return;let l=r;if(s){let e=d(r.length),t=w(o);for(let n=0;n<e.length;n+=3)oe(r,n,e,n,t);l=e}let u=r.length/3,f=P(u+1),p=a.viewingMode===1,m=sl,h=cl,g=0,_=0,v=0;ce(m,l[_++],l[_++]),_++,f[0]=0;for(let e=1;e<u+1;++e){e===u&&(_=0);let t=_;ce(h,l[_++],l[_++]),_++;let n=(r[v+1]+r[t+1])/2,i=c?sc(o,p,n):1;g+=E(m,h)*i,f[e]=g,[m,h]=[h,m],v=t}n.push([`distanceToStart`,new I(f,n[0][1].indices,1,!0)])}var sl=so(),cl=so();function ll(e,t){let n=e[t],r=e[t+1],i=e[t+2];return Math.sqrt(n*n+r*r+i*i)}function ul(e,t){let n=e[t],r=e[t+1],i=e[t+2],a=1/Math.sqrt(n*n+r*r+i*i);e[t]*=a,e[t+1]*=a,e[t+2]*=a}function dl(e,t,n){e[t]*=n,e[t+1]*=n,e[t+2]*=n}function eu(e,t,n,r,i,a=t){i||=e,i[a]=e[t]+n[r],i[a+1]=e[t+1]+n[r+1],i[a+2]=e[t+2]+n[r+2]}function tu(e){e.uniforms.add(new on(`alignPixelEnabled`,e=>e.alignPixelEnabled)),e.code.add(B`vec4 alignToPixelCenter(vec4 clipCoord, vec2 widthHeight) {
if (!alignPixelEnabled)
return clipCoord;
vec2 xy = vec2(0.500123) + 0.5 * clipCoord.xy / clipCoord.w;
vec2 pixelSz = vec2(1.0) / widthHeight;
vec2 ij = (floor(xy * widthHeight) + vec2(0.5)) * pixelSz;
vec2 result = (ij * 2.0 - vec2(1.0)) * clipCoord.w;
return vec4(result, clipCoord.zw);
}`),e.code.add(B`vec4 alignToPixelOrigin(vec4 clipCoord, vec2 widthHeight) {
if (!alignPixelEnabled)
return clipCoord;
vec2 xy = vec2(0.5) + 0.5 * clipCoord.xy / clipCoord.w;
vec2 pixelSz = vec2(1.0) / widthHeight;
vec2 ij = floor((xy + 0.5 * pixelSz) * widthHeight) * pixelSz;
vec2 result = (ij * 2.0 - vec2(1.0)) * clipCoord.w;
return vec4(result, clipCoord.zw);
}`)}var nu=.5;function ru(e,t){let n=e.vertex;e.include(rr),e.attributes.add(`position`,`vec3`),e.vertex.inputs.add(`position`,()=>`position`),e.attributes.add(`normal`,`vec3`),t.hasVertexCenterOffset?e.attributes.add(`centerOffset`,`vec3`):n.constants.add(`centerOffset`,`vec3`,[0,0,0]),e.attributes.add(`groundDistance`,`float`),ta(n,t),si(n,t),n.uniforms.add(ci,new z(`polygonOffset`,e=>e.shaderPolygonOffset),new or(`aboveGround`,e=>e.camera.aboveGround?1:-1)),t.hasVerticalOffset&&na(n),n.code.add(B`struct ProjectHUDAux {
vec3 posModel;
vec3 posView;
vec3 vnormal;
float distanceToCamera;
float absCosAngle;
};`),n.code.add(B`float applyHUDViewDependentPolygonOffset(float pointGroundDistance, float absCosAngle, inout vec3 posView) {
float pointGroundSign = sign(pointGroundDistance);
if (pointGroundSign == 0.0) {
pointGroundSign = aboveGround;
}
float groundRelative = aboveGround * pointGroundSign;
if (polygonOffset > .0) {
float cosAlpha = clamp(absCosAngle, 0.01, 1.0);
float tanAlpha = sqrt(1.0 - cosAlpha * cosAlpha) / cosAlpha;
float factor = (1.0 - tanAlpha / viewport[2]);
if (groundRelative > 0.0) {
posView *= factor;
}
else {
posView /= factor;
}
}
return groundRelative;
}`),(!t.draped||t.hasVerticalOffset)&&n.uniforms.add(dr),t.draped||(n.uniforms.add(new or(`hudPixelSizePerDistance`,e=>Math.tan(e.camera.fovY/2)/(e.camera.fullViewport[2]/2))),n.code.add(B`
      void applyHUDVerticalGroundOffset(vec3 normalModel, inout vec3 posModel, inout vec3 posView) {
        float distanceToCamera = length(posView);

        // Compute offset in world units for a half pixel shift
        float pixelOffset = distanceToCamera * hudPixelSizePerDistance * ${B.float(.5)};

        // Apply offset along normal in the direction away from the ground surface
        vec3 modelOffset = normalModel * aboveGround * pixelOffset;

        // Apply the same offset also on the view space position
        vec3 viewOffset = (viewNormal * vec4(modelOffset, 1.0)).xyz;

        posModel += modelOffset;
        posView += viewOffset;
      }
    `)),t.screenCenterOffsetUnitsEnabled&&sr(n),t.hasScreenSizePerspective&&oi(n),n.code.add(B`
    vec4 projectPositionHUD(out ProjectHUDAux aux) {
      float pointGroundDistance = groundDistance;
      aux.posModel = position;
      aux.posView = (view * vec4(aux.posModel, 1.0)).xyz;
      aux.vnormal = normal;
      ${t.draped?``:`applyHUDVerticalGroundOffset(aux.vnormal, aux.posModel, aux.posView);`}

      // Screen sized offset in world space, used for example for line callouts
      // Note: keep this implementation in sync with the CPU implementation, see
      //   - MaterialUtil.verticalOffsetAtDistance
      //   - HUDMaterial.applyVerticalOffsetTransformation

      aux.distanceToCamera = length(aux.posView);

      vec3 viewDirObjSpace = normalize(cameraPosition - aux.posModel);
      float cosAngle = dot(aux.vnormal, viewDirObjSpace);

      aux.absCosAngle = abs(cosAngle);

      ${t.hasScreenSizePerspective&&(t.hasVerticalOffset||t.screenCenterOffsetUnitsEnabled)?`vec3 perspectiveFactor = screenSizePerspectiveScaleFactor(aux.absCosAngle, aux.distanceToCamera, screenSizePerspectiveAlignment);`:``}

      ${t.hasVerticalOffset?t.hasScreenSizePerspective?`float verticalOffsetScreenHeight = applyScreenSizePerspectiveScaleFactorFloat(verticalOffset.x, perspectiveFactor);`:`float verticalOffsetScreenHeight = verticalOffset.x;`:``}

      ${t.hasVerticalOffset?B`
            float worldOffset = clamp(verticalOffsetScreenHeight * verticalOffset.y * aux.distanceToCamera, verticalOffset.z, verticalOffset.w);
            vec3 modelOffset = aux.vnormal * worldOffset;
            aux.posModel += modelOffset;
            vec3 viewOffset = (viewNormal * vec4(modelOffset, 1.0)).xyz;
            aux.posView += viewOffset;
            // Since we elevate the object, we need to take that into account
            // in the distance to ground
            pointGroundDistance += worldOffset;`:``}

      float groundRelative = applyHUDViewDependentPolygonOffset(pointGroundDistance, aux.absCosAngle, aux.posView);

      ${t.screenCenterOffsetUnitsEnabled?``:B`
            // Apply x/y in view space, but z in screen space (i.e. along posView direction)
            aux.posView += vec3(centerOffset.x, centerOffset.y, 0.0);

            // Same material all have same z != 0.0 condition so should not lead to
            // branch fragmentation and will save a normalization if it's not needed
            if (centerOffset.z != 0.0) {
              aux.posView -= normalize(aux.posView) * centerOffset.z;
            }
          `}

      vec4 posProj = proj * vec4(aux.posView, 1.0);

      ${t.screenCenterOffsetUnitsEnabled?t.hasScreenSizePerspective?`float centerOffsetY = applyScreenSizePerspectiveScaleFactorFloat(centerOffset.y, perspectiveFactor);`:`float centerOffsetY = centerOffset.y;`:``}

      ${t.screenCenterOffsetUnitsEnabled?`posProj.xy += vec2(centerOffset.x, centerOffsetY) * pixelRatio * 2.0 / viewport.zw * posProj.w;`:``}

      // constant part of polygon offset emulation
      posProj.z -= groundRelative * polygonOffset * posProj.w;
      return posProj;
    }
  `)}var iu=B`vec4(0.0, 0.0, 2.0, 1.0)`,au=class extends sa{constructor(){super(...arguments),this.effect=0,this.fadeFactor=l(1)}};function ou(e){let t=new eo;return t.include(cn),t.outputs.add(`fragColor`,`vec4`,0),t.fragment.uniforms.add(new L(`colorTexture`,e=>e.color),new L(`emissionTexture`,e=>e.emission),new L(`focusArea`,e=>e.focusArea),new ir(`focusAreaEffectMode`,e=>e.effect),new z(`fadeFactor`,e=>e.fadeFactor.value)).constants.add(`EffectBright`,`int`,0).code.add(`float getLuminance(in vec4 color) { return color.r * 0.25 + color.g * 0.5 + color.b * 0.25; }`).main.add(`
      float mask = texture(focusArea, uv).r;
      
      if (focusAreaEffectMode == EffectBright) {
        vec4 color = texture(colorTexture, uv);
        float luminance = getLuminance(color);
        fragColor = mask > 0.0 ? color : mix(color, vec4(0.55 * luminance + 0.45), fadeFactor);
      } else {
        if(mask > 0.0) discard;
        fragColor = vec4(vec3(0.0), fadeFactor * 0.67);
      }
  `),e.hasEmissive&&(t.outputs.add(`fragEmission`,`vec4`,1),t.fragment.main.add(B`if (focusAreaEffectMode == EffectBright) {
vec4 color = texture(emissionTexture, uv);
float luminance = getLuminance(color);
fragEmission = mask > 0.0 ? color : mix(color, vec4(0.67 * luminance), fadeFactor);
} else
fragEmission = vec4(vec3(0.0), fadeFactor * 0.9);`)),t}var su=Object.freeze(Object.defineProperty({__proto__:null,FocusAreaPassParameters:au,build:ou},Symbol.toStringTag,{value:`Module`})),cu=class extends en{constructor(){super(...arguments),this.shader=new nn(su,()=>v(()=>import(`./FocusArea.glsl-HzTbSIkW.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33]))),this.ignoreUnused=!0}initializePipeline(){return io({colorWrite:ro,blending:oo})}};cu=e([t(`esri.views.3d.webgl-engine.effects.focusArea.FocusAreaTechnique`)],cu);var lu=class extends rn{constructor(e){super({...e,view:e.focusAreasView.view}),this.consumes={required:[ri.FOCUSAREA,ri.FOCUSAREA_MASK]},this.produces=ri.FOCUSAREA,this._fadeDirection=0,this._configuration=new ic,this._passParameters=new au}fadeOut(e){this.removeAllHandles(),this._startTime=null,this._fadeDirection=1,this.addHandles(le(()=>this._passParameters.fadeFactor.value,t=>{t===0&&(this.removeAllHandles(),e())})),this.requestRender(2)}precompile(){this._configuration.hasEmissive=this.bindParameters.emissions!==0,this.techniques.precompile(cu,this._configuration)}render(e){let t=this.bindParameters;this._startTime??=this.view.stage?.renderer.renderContext.time;let n=this.view.qualitySettings.fadeDuration,r=n>0?Math.min(n,this.view.stage?.renderer.renderContext.time-this._startTime)/n:1,i=this.renderingContext,a=this.techniques.get(cu,this._configuration),o=this.input,s=e.find(({name:e})=>e===ri.FOCUSAREA_MASK),c=this.focusAreasView.style===`bright`;this._passParameters.color=this._passParameters.emission=i.emptyTexture,this._passParameters.focusArea=s.getTexture(),this._passParameters.effect=uu[this.focusAreasView.style],this._passParameters.fadeFactor.value=this._fadeDirection===0?r:1-r;let l=t.camera,u=l.fullViewport[2],d=l.fullViewport[3],f=c?this.fboCache.acquire(u,d,this.produces):o;if(c){if(this._passParameters.color=o.getTexture(),this._configuration.hasEmissive){this._passParameters.emission=o.getTexture(y);let e=this._passParameters.emission?.descriptor.internalFormat===rs.RGBA16F?8:5;f.acquireColor(y,e,`emissive`)}f.moveAttachments(o),i.bindFramebuffer(f.fbo),i.setClearColor(0,0,0,0),i.clear(16384)}else i.bindFramebuffer(f.fbo);return i.bindTechnique(a,t,this._passParameters),i.screen.draw(),r<1&&this.requestRender(2),f}};e([r()],lu.prototype,`consumes`,void 0),e([r()],lu.prototype,`produces`,void 0),e([r({constructOnly:!0})],lu.prototype,`focusAreasView`,void 0),lu=e([t(`esri.views.3d.webgl-engine.effects.focusArea.FocusArea`)],lu);var uu={bright:0,dark:1},du=e=>e?uu[e]:0;function ed(e){let t=new eo;t.include(ru,e),t.vertex.include(nr,e);let{output:n,hasOcclusionTexture:r,signedDistanceFieldEnabled:i,pixelSnappingEnabled:a,hasEmission:o,hasScreenSizePerspective:s,debugDrawLabelBorder:c,hasVVSize:l,hasVVColor:u,hasRotation:d,occludedFragmentFade:f,sampleSignedDistanceFieldTexelCenter:p,hasVertexColor:m,hasVertexSize:h,hasVertexRotation:g,hasVertexUVi:_}=e;t.include(rr),t.include(et,e),t.include(ii,e),t.include(lr,e);let{vertex:v,fragment:y}=t;y.include(ui),y.code.add(B`
    vec4 applyFocusAreaStyle(vec4 color, int style) {
      const float factor = 0.46;
      const float factorBright = 0.32;

      if (style == ${B.int(0)}) {
        float luma = (color.r + color.g + color.b) / 3.0;
        float bright = luma * (1.0 - 0.6 * factorBright) + 0.6 * factorBright * color.a;
        float brightScaled = bright * factorBright;
        return vec4(brightScaled, brightScaled, brightScaled, color.a * factorBright);
      }

      float darkScaled = factor * factor;
      return vec4(color.rgb * darkScaled, color.a * factor);
    }
  `),t.varyings.add(`vcolor`,`vec4`),t.varyings.add(`vtc`,`vec2`),t.varyings.add(`vsize`,`vec2`);let b=n===10;v.uniforms.add(ci,new dn(`screenOffset`,(e,t)=>ce(rd,e.screenOffset[0]*2*t.camera.pixelRatio,e.screenOffset[1]*2*t.camera.pixelRatio)),new dn(`anchorPosition`,e=>nd(e)),new ln(`materialColor`,({color:e})=>e),new z(`materialRotation`,e=>e.rotation),new dn(`materialSize`,e=>e.size),new L(`tex`,e=>e.texture)),sr(v),i&&(v.uniforms.add(new ln(`outlineColor`,e=>e.outlineColor)),y.uniforms.add(new ln(`outlineColor`,e=>td(e)?e.outlineColor:sd),new z(`outlineSize`,e=>td(e)?e.outlineSize:0))),a&&v.include(tu),s&&(ei(v),oi(v)),c&&t.varyings.add(`debugBorderCoords`,`vec4`),t.attributes.add(`uv0`,`vec2`),_&&t.attributes.add(`uvi`,`vec4`),m&&t.attributes.add(`color`,`vec4`),h&&t.attributes.add(`size`,`vec2`),g&&t.attributes.add(`rotation`,`float`),(l||u)&&t.attributes.add(`featureAttribute`,`vec4`),v.main.add(B`
    ProjectHUDAux projectAux;
    vec4 posProj = projectPositionHUD(projectAux);
    forwardObjectAndLayerIdColor();

    if (rejectBySlice(projectAux.posModel)) {
      gl_Position = ${iu};
      return;
    }

    vec2 vertexSize = materialSize${R(h,` * size`)};
    vec2 inputSize;
    ${R(s,B`
        inputSize = screenSizePerspectiveScaleVec2(vertexSize, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspective);
        vec2 screenOffsetScaled = screenSizePerspectiveScaleVec2(screenOffset, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspectiveAlignment);`,B`
        inputSize = vertexSize;
        vec2 screenOffsetScaled = screenOffset;`)}
    ${R(l,B`inputSize *= vvScale(featureAttribute).xx;`)}

    vec2 combinedSize = inputSize * pixelRatio;
    vec4 quadOffset = vec4(0.0);
  `);let x=B`
  ${R(_,B`
    vec2 texSize = vec2(textureSize(tex, 0));
    vec2 uv = mix(uvi.xy, uvi.zw, bvec2(uv0)) / texSize;
    `,B`
    vec2 uv = mix(vec2(0.), vec2(1.), bvec2(uv0));
    `)}

    quadOffset.xy = (uv0 - anchorPosition) * 2.0 * combinedSize;

    ${R(d,B`
        float angle = radians(materialRotation${R(g,` + rotation`)});
        float cosAngle = cos(angle);
        float sinAngle = sin(angle);
        mat2 rotate = mat2(cosAngle, -sinAngle, sinAngle,  cosAngle);

        quadOffset.xy = rotate * quadOffset.xy;
      `)}

    quadOffset.xy = (quadOffset.xy + screenOffsetScaled) / viewport.zw * posProj.w;
  `,S=a?i?B`posProj = alignToPixelOrigin(posProj, viewport.zw) + quadOffset;`:B`posProj += quadOffset;
if (inputSize.x == vertexSize.x) {
posProj = alignToPixelOrigin(posProj, viewport.zw);
}`:B`posProj += quadOffset;`;v.include(ur),v.main.add(B`
    ${x}
    ${u?`vcolor = interpolateVVColor(featureAttribute.y) * materialColor;`:m?`vcolor = color * materialColor;`:`vcolor = materialColor;`}

    ${R(n===11,B`vcolor.a = 1.0;`)}

    bool alphaDiscard = vcolor.a < alphaCutoff;
    ${R(i,`alphaDiscard = alphaDiscard && outlineColor.a < alphaCutoff;`)}
    if (alphaDiscard) {
      // "early discard" if both symbol color (= fill) and outline color (if applicable) are transparent
      gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
      return;
    } else {
      ${S}
      gl_Position = posProj;
    }

    vtc = uv;

    ${R(c,B`debugBorderCoords = vec4(uv0, 1.5 / combinedSize);`)}
    vsize = inputSize;
  `);let C=ia(n)&&e.hasFocusAreaStyle&&!e.draped;switch(y.uniforms.add(new L(`tex`,e=>e.texture)),C&&y.uniforms.add(new ir(`focusAreaStyle`,e=>du(e.focusAreaStyle))),f&&!b&&(y.include(un),y.uniforms.add(new ea(`depthMap`,e=>e.mainDepth),new z(`occludedOpacity`,e=>e.occludedFragmentOpacity?.value??1))),r&&y.uniforms.add(new ea(`texOcclusion`,e=>e.hudOcclusion?.attachment)),c?y.main.add(`
        float isBorder = float(any(lessThan(debugBorderCoords.xy, debugBorderCoords.zw)) || any(greaterThan(debugBorderCoords.xy, 1.0 - debugBorderCoords.zw)));
        // don't discard fragments on debug border
        float textureAlphaCutoff = isBorder > 0.0 ? 0.0 : alphaCutoff;
      `):y.main.add(`float textureAlphaCutoff = alphaCutoff;`),y.main.add(`vec2 samplePos = vtc;`),p&&y.main.add(B`float txSize = float(textureSize(tex, 0).x);
float texelSize = 1.0 / txSize;
vec2 scaleFactor = (vsize - txSize) * texelSize;
samplePos += (vec2(1.0, -1.0) * texelSize) * scaleFactor;`),i?y.main.add(B`
      vec4 fillPixelColor = vcolor;

      // Get distance in output units (i.e. pixels)

      float sdf = texture(tex, samplePos).r;
      float pixelDistance = sdf * vsize.x;

      // Create smooth transition from the icon into its outline
      float fillAlphaFactor = clamp(0.5 - pixelDistance, 0.0, 1.0);
      fillPixelColor.a *= fillAlphaFactor;

      if (outlineSize > 0.25) {
        vec4 outlinePixelColor = outlineColor;
        float clampedOutlineSize = min(outlineSize, 0.5*vsize.x);

        // Create smooth transition around outline
        float outlineAlphaFactor = clamp(0.5 - (abs(pixelDistance) - 0.5*clampedOutlineSize), 0.0, 1.0);
        outlinePixelColor.a *= outlineAlphaFactor;

        if (
          outlineAlphaFactor + fillAlphaFactor < textureAlphaCutoff ||
          fillPixelColor.a + outlinePixelColor.a < alphaCutoff
        ) {
          discard;
        }

        // perform un-premultiplied over operator (see https://en.wikipedia.org/wiki/Alpha_compositing#Description)
        float compositeAlpha = outlinePixelColor.a + fillPixelColor.a * (1.0 - outlinePixelColor.a);
        vec3 compositeColor = vec3(outlinePixelColor) * outlinePixelColor.a +
                              vec3(fillPixelColor) * fillPixelColor.a * (1.0 - outlinePixelColor.a);

        ${R(!b,B`fragColor = vec4(compositeColor, compositeAlpha);`)}
      } else {
        if (fillAlphaFactor < textureAlphaCutoff) {
          discard;
        }

        ${R(!b,B`fragColor = premultiplyAlpha(fillPixelColor);`)}
      }

      // visualize SDF:
      // fragColor = vec4(clamp(-pixelDistance/vsize.x*2.0, 0.0, 1.0), clamp(pixelDistance/vsize.x*2.0, 0.0, 1.0), 0.0, 1.0);
      `):y.main.add(B`
        vec4 texColor = texture(tex, samplePos, -0.5);
        if (texColor.a < textureAlphaCutoff) {
          discard;
        }
        ${R(!b,B`fragColor = texColor * premultiplyAlpha(vcolor);`)}
      `),f&&!b&&y.main.add(B`
        float zSample = -linearizeDepth(texelFetch(depthMap, ivec2(gl_FragCoord.xy), 0).x);
        float zFragment = -linearizeDepth(gl_FragCoord.z);
        if (zSample < ${B.float(1-id)} * zFragment) {
          fragColor *= occludedOpacity;
        }
      `),r&&y.main.add(`fragColor *= texelFetch(texOcclusion, ivec2(gl_FragCoord.xy), 0).r;`),!b&&c&&y.main.add(`fragColor = mix(fragColor, vec4(1.0, 0.0, 1.0, 1.0), isBorder * 0.5);`),n===2&&y.main.add(B`if (fragColor.a < alphaCutoff) {
discard;
}`),C&&y.main.add(B`fragColor = applyFocusAreaStyle(fragColor, focusAreaStyle);`),ia(n)&&o&&y.main.add(`fragEmission = vec4(0.0);`),n){case 1:y.main.add(`
        fragColor = vec4(fragColor.rgb * floatBlendOutputScale, fragColor.a);
        fragAlpha = fragColor.a * floatBlendOutputScale;
      `);break;case 2:y.main.add(`fragColor.rgb /= fragColor.a;`);break;case 11:y.main.add(`outputObjectAndLayerIdColor();`);break;case 10:t.include(di,e),y.main.add(`outputHighlight(false);`)}return t}function td(e){return e.outlineColor[3]>0&&e.outlineSize>0}function nd(e){return e.textureIsSignedDistanceField?function(e,t,n){ce(n,e[0]*(t[2]-t[0])+t[0],e[1]*(t[3]-t[1])+t[1])}(e.anchorPosition,e.distanceFieldBoundingBox,rd):te(rd,e.anchorPosition),rd}var rd=so(),id=.08,ad=Object.freeze(Object.defineProperty({__proto__:null,anchorPosition:nd,build:ed},Symbol.toStringTag,{value:`Module`})),od=class extends en{constructor(e,t){super(e,t,da(at).concat(da(cd(t)))),this.shader=new nn(ad,()=>v(()=>import(`./HUDMaterial.glsl-Dm7Gx6vB.js`),__vite__mapDeps([34,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33]))),this.ignoreUnused=!0,this.primitiveType=ee.TRIANGLE_STRIP}initializePipeline(e){let{draped:t,output:n,depthTestEnabled:r}=e,i=aa(n),a=r&&!t&&!i&&n!==10;return io({blending:ar(n,!0),depthTest:r&&!t?{func:515}:null,depthWrite:a?ao:null,colorWrite:ro,polygonOffset:er(e)})}};od=e([t(`esri.views.3d.webgl-engine.shaders.HUDMaterialTechnique`)],od);var at=ua().vec2u8(`uv0`,{glNormalized:!0});function cd(e){let t=ua().vec3f(`position`).vec3f(`normal`).f32(`groundDistance`);return e.hasVertexCenterOffset&&(t=t.vec3f(`centerOffset`)),e.hasVertexColor&&(t=t.vec4u8(`color`,{glNormalized:!0})),e.hasVertexSize&&(t=t.vec2f(`size`)),e.hasVertexRotation&&(t=t.f32(`rotation`)),(e.hasVVColor||e.hasVVSize)&&(t=t.vec4f(`featureAttribute`)),e.hasVertexUVi&&(t=t.vec4i16(`uvi`)),sn()?t.vec4u8(`olidColor`):t}function de(){return ud??=function(){let e=new I([0,0,0,255,255,0,255,255],[0,1,2,3],2,!0);return new cr([[`uv0`,e]])}()}var ud=null,dd=[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5],[-.5,-.5,-.5],[.5,-.5,-.5],[.5,.5,-.5],[-.5,.5,-.5]],ef=[0,0,1,-1,0,0,1,0,0,0,-1,0,0,1,0,0,0,-1],tf=[0,0,1,0,1,1,0,1],nf=[0,1,2,2,3,0,4,0,3,3,7,4,1,5,6,6,2,1,1,0,4,4,5,1,3,2,6,6,7,3,5,4,7,7,6,5],rf=Array(36);for(let e=0;e<6;e++)for(let t=0;t<6;t++)rf[e*6+t]=e;var q=Array(36);for(let e=0;e<6;e++)q[e*6]=0,q[e*6+1]=1,q[e*6+2]=2,q[e*6+3]=2,q[e*6+4]=3,q[e*6+5]=0;function af(e,t){Array.isArray(t)||(t=[t,t,t]);let n=Array(24);for(let e=0;e<8;e++)n[e*3]=dd[e][0]*t[0],n[e*3+1]=dd[e][1]*t[1],n[e*3+2]=dd[e][2]*t[2];return new F(e,[[`position`,new I(n,nf,3,!0)],[`normal`,new I(ef,rf,3)],[`uv0`,new I(tf,q,2)]])}var of=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[0,-.5,0],[0,.5,0]],sf=[0,1,-1,1,1,0,0,1,1,-1,1,0,0,-1,-1,1,-1,0,0,-1,1,-1,-1,0],cf=[5,1,0,5,2,1,5,3,2,5,0,3,4,0,1,4,1,2,4,2,3,4,3,0],lf=[0,0,0,1,1,1,2,2,2,3,3,3,4,4,4,5,5,5,6,6,6,7,7,7];function uf(e,t){Array.isArray(t)||(t=[t,t,t]);let n=Array(18);for(let e=0;e<6;e++)n[e*3]=of[e][0]*t[0],n[e*3+1]=of[e][1]*t[1],n[e*3+2]=of[e][2]*t[2];return new F(e,[[`position`,new I(n,cf,3,!0)],[`normal`,new I(sf,lf,3)]])}var df=V(-.5,0,-.5),ep=V(.5,0,-.5),tp=V(0,0,.5),np=V(0,.5,0),J=H(),Y=H(),X=H(),Z=H(),Q=H();N(J,df,np),N(Y,df,ep),u(X,J,Y),j(X,X),N(J,ep,np),N(Y,ep,tp),u(Z,J,Y),j(Z,Z),N(J,tp,np),N(Y,tp,df),u(Q,J,Y),j(Q,Q);var rp=[df,ep,tp,np],ip=[0,-1,0,X[0],X[1],X[2],Z[0],Z[1],Z[2],Q[0],Q[1],Q[2]],ap=[0,1,2,3,1,0,3,2,1,3,0,2],op=[0,0,0,1,1,1,2,2,2,3,3,3];function sp(e,t){Array.isArray(t)||(t=[t,t,t]);let n=Array(12);for(let e=0;e<4;e++)n[e*3]=rp[e][0]*t[0],n[e*3+1]=rp[e][1]*t[1],n[e*3+2]=rp[e][2]*t[2];return new F(e,[[`position`,new I(n,ap,3,!0)],[`normal`,new I(ip,op,3)]])}function cp(e,t,n,r,i={uv:!0}){let a=-Math.PI,o=Math.PI*2,s=-Math.PI/2,c=Math.PI,l=Math.max(3,Math.floor(n)),u=Math.max(2,Math.floor(r)),d=(l+1)*(u+1),f=P(d*3),p=P(d*3),m=P(d*2),h=[],g=0;for(let e=0;e<=u;e++){let n=[],r=e/u,i=s+r*c,d=Math.cos(i);for(let e=0;e<=l;e++){let s=e/l,c=a+s*o,u=Math.cos(c)*d,h=Math.sin(i),_=-Math.sin(c)*d;f[3*g]=u*t,f[3*g+1]=h*t,f[3*g+2]=_*t,p[3*g]=u,p[3*g+1]=h,p[3*g+2]=_,m[2*g]=s,m[2*g+1]=r,n.push(g),++g}h.push(n)}let _=[];for(let e=0;e<u;e++)for(let t=0;t<l;t++){let n=h[e][t],r=h[e][t+1],i=h[e+1][t+1],a=h[e+1][t];e===0?(_.push(n),_.push(i),_.push(a)):e===u-1?(_.push(n),_.push(r),_.push(i)):(_.push(n),_.push(r),_.push(i),_.push(i),_.push(a),_.push(n))}let v=[[`position`,new I(f,_,3,!0)],[`normal`,new I(p,_,3,!0)]];return i.uv&&v.push([`uv0`,new I(m,_,2,!0)]),i.offset&&(v[0][0]=`offset`,v.push([`position`,new I(Float64Array.from(i.offset),ct(_.length),3,!0)])),new F(e,v)}function lp(e,t,n,r){let i=up(t,n,r);return new F(e,i)}function up(e,t,n){let r,i;if(n)r=[0,-1,0,1,0,0,0,0,1,-1,0,0,0,0,-1,0,1,0],i=[0,1,2,0,2,3,0,3,4,0,4,1,1,5,2,2,5,3,3,5,4,4,5,1];else{let t=e*(1+Math.sqrt(5))/2;r=[-e,t,0,e,t,0,-e,-t,0,e,-t,0,0,-e,t,0,e,t,0,-e,-t,0,e,-t,t,0,-e,t,0,e,-t,0,-e,-t,0,e],i=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1]}for(let t=0;t<r.length;t+=3)dl(r,t,e/ll(r,t));let a={};function o(t,n){t>n&&([t,n]=[n,t]);let i=t.toString()+`.`+n.toString();if(a[i])return a[i];let o=r.length;return r.length+=3,eu(r,t*3,r,n*3,r,o),dl(r,o,e/ll(r,o)),o/=3,a[i]=o,o}for(let e=0;e<t;e++){let e=i.length,t=Array(e*4);for(let n=0;n<e;n+=3){let e=i[n],r=i[n+1],a=i[n+2],s=o(e,r),c=o(r,a),l=o(a,e),u=n*4;t[u]=e,t[u+1]=s,t[u+2]=l,t[u+3]=r,t[u+4]=c,t[u+5]=s,t[u+6]=a,t[u+7]=l,t[u+8]=c,t[u+9]=s,t[u+10]=c,t[u+11]=l}i=t,a={}}let s=tr(r);for(let e=0;e<s.length;e+=3)ul(s,e);return[[`position`,new I(tr(r),i,3,!0)],[`normal`,new I(s,i,3,!0)]]}function dp(e,{normal:t,position:n,color:r,rotation:i,size:a,centerOffset:o,groundDistance:s,uvi:c,featureAttribute:l,olidColor:u=null}={}){let d=n?C(n):_(),f=t?C(t):g(0,0,1),p=s==null?[1]:[s],m=ct(1),h=[[`position`,new I(d,m,3,!0)],[`normal`,new I(f,m,3,!0)]],v=a!=null&&a.length===2?a:null;if(v&&h.push([`size`,new I(v,m,2)]),i!=null&&h.push([`rotation`,new I([i],m,1,!0)]),r){let e=[r[0],r[1],r[2],r.length>3?r[3]:255];h.push([`color`,new I(e,m,4,!0)])}if(c&&h.push([`uvi`,new I(c,m,c.length)]),o&&h.push([`centerOffset`,new I(o,m,3)]),h.push([`groundDistance`,new I(p,m,1)]),l){let e=[l[0],l[1],l[2],l[3]];h.push([`featureAttribute`,new I(e,m,4)])}return u!=null&&ac(h,u,m),new F(e,h,null,void 0,de())}function em(e,t,n,r,i=!0,a=!0){let o=0,s=t,c=e,l=V(0,o,0),u=V(0,o+c,0),d=V(0,-1,0),f=V(0,1,0);r&&(o=c,u=V(0,0,0),l=V(0,o,0),d=V(0,1,0),f=V(0,-1,0));let p=[u,l],m=[d,f],h=n+2,g=Math.sqrt(c*c+s*s);if(r)for(let e=n-1;e>=0;e--){let t=2*Math.PI/n*e,r=V(Math.cos(t)*s,o,Math.sin(t)*s);p.push(r);let i=V(c*Math.cos(t)/g,-s/g,c*Math.sin(t)/g);m.push(i)}else for(let e=0;e<n;e++){let t=2*Math.PI/n*e,r=V(Math.cos(t)*s,o,Math.sin(t)*s);p.push(r);let i=V(c*Math.cos(t)/g,s/g,c*Math.sin(t)/g);m.push(i)}let _=[],v=[];if(i){for(let e=3;e<p.length;e++)_.push(1),_.push(e-1),_.push(e),v.push(0),v.push(0),v.push(0);_.push(p.length-1),_.push(2),_.push(1),v.push(0),v.push(0),v.push(0)}if(a){for(let e=3;e<p.length;e++)_.push(e),_.push(e-1),_.push(0),v.push(e),v.push(e-1),v.push(1);_.push(0),_.push(2),_.push(p.length-1),v.push(1),v.push(2),v.push(m.length-1)}let y=P(h*3);for(let e=0;e<h;e++)y[e*3]=p[e][0],y[e*3+1]=p[e][1],y[e*3+2]=p[e][2];let b=P(h*3);for(let e=0;e<h;e++)b[e*3]=m[e][0],b[e*3+1]=m[e][1],b[e*3+2]=m[e][2];return[[`position`,new I(y,_,3,!0)],[`normal`,new I(b,v,3,!0)]]}function tm(e,t,n,r,i,a=!0,o=!0){return new F(e,em(t,n,r,i,a,o))}function nm(e,t,n,r,i,a,o){let s=i?no(i):V(1,0,0),c=a?no(a):V(0,0,0);o??=!0;let l=H();j(l,s);let d=H();D(d,l,Math.abs(t));let f=H();D(f,d,-.5),A(f,f,c);let p=V(0,1,0);Math.abs(1-h(l,p))<.2&&k(p,0,0,1);let m=H();u(m,l,p),j(m,m),u(p,m,l);let g=r*2+(o?2:0),_=r+(o?2:0),v=P(g*3),y=P(_*3),b=P(g*2),x=Array(r*3*(o?4:2)),S=Array(r*3*(o?4:2));o&&(v[(g-2)*3]=f[0],v[(g-2)*3+1]=f[1],v[(g-2)*3+2]=f[2],b[(g-2)*2]=0,b[(g-2)*2+1]=0,v[(g-1)*3]=v[(g-2)*3]+d[0],v[(g-1)*3+1]=v[(g-2)*3+1]+d[1],v[(g-1)*3+2]=v[(g-2)*3+2]+d[2],b[(g-1)*2]=1,b[(g-1)*2+1]=1,y[(_-2)*3]=-l[0],y[(_-2)*3+1]=-l[1],y[(_-2)*3+2]=-l[2],y[(_-1)*3]=l[0],y[(_-1)*3+1]=l[1],y[(_-1)*3+2]=l[2]);let C=(e,t,n)=>{x[e]=t,S[e]=n},w=0,T=H(),E=H();for(let e=0;e<r;e++){let t=2*Math.PI/r*e;D(T,p,Math.sin(t)),D(E,m,Math.cos(t)),A(T,T,E),y[e*3]=T[0],y[e*3+1]=T[1],y[e*3+2]=T[2],D(T,T,n),A(T,T,f),v[e*3]=T[0],v[e*3+1]=T[1],v[e*3+2]=T[2],b[e*2]=e/r,b[e*2+1]=0,v[(e+r)*3]=v[e*3]+d[0],v[(e+r)*3+1]=v[e*3+1]+d[1],v[(e+r)*3+2]=v[e*3+2]+d[2],b[(e+r)*2]=e/r,b[e*2+1]=1;let i=(e+1)%r;C(w++,e,e),C(w++,e+r,e),C(w++,i,i),C(w++,i,i),C(w++,e+r,e),C(w++,i+r,i)}if(o){for(let e=0;e<r;e++){let t=(e+1)%r;C(w++,g-2,_-2),C(w++,e,_-2),C(w++,t,_-2)}for(let e=0;e<r;e++){let t=(e+1)%r;C(w++,e+r,_-1),C(w++,g-1,_-1),C(w++,t+r,_-1)}}let ee=[[`position`,new I(v,x,3,!0)],[`normal`,new I(y,S,3,!0)],[`uv0`,new I(b,x,2,!0)]];return new F(e,ee)}function rm(e,t,n,r,i,a){r||=10,i??=!0,la(t.length>1);let o=[[0,0,0]],s=[],c=[];for(let e=0;e<r;e++){s.push([0,-e-1,-((e+1)%r)-1]);let t=e/r*2*Math.PI;c.push([Math.cos(t)*n,Math.sin(t)*n])}return im(e,c,t,o,s,i,a)}function im(e,t,n,r,i,a,o=V(0,0,0)){let s=t.length,c=P(n.length*s*3+(r.length*6||0)),l=P(n.length*s*3+(r?6:0)),d=[],f=[],p=0,m=0,h=_(),g=_(),v=_(),y=_(),b=_(),x=_(),S=_(),C=_(),w=_(),T=_(),E=_(),ee=_(),te=_(),ne=ut();k(w,0,1,0),N(g,n[1],n[0]),j(g,g),a?(A(C,n[0],o),j(v,C)):k(v,0,0,1),um(g,v,w,w,b,v,dm),M(y,v),M(ee,b);for(let e=0;e<r.length;e++)D(x,b,r[e][0]),D(C,v,r[e][2]),A(x,x,C),A(x,x,n[0]),c[p++]=x[0],c[p++]=x[1],c[p++]=x[2];l[m++]=-g[0],l[m++]=-g[1],l[m++]=-g[2];for(let e=0;e<i.length;e++)d.push(i[e][0]>0?i[e][0]:-i[e][0]-1+r.length),d.push(i[e][1]>0?i[e][1]:-i[e][1]-1+r.length),d.push(i[e][2]>0?i[e][2]:-i[e][2]-1+r.length),f.push(0),f.push(0),f.push(0);let O=r.length,re=r.length-1;for(let e=0;e<n.length;e++){let r=!1;e>0&&(M(h,g),e<n.length-1?(N(g,n[e+1],n[e]),j(g,g)):r=!0,A(T,h,g),j(T,T),A(E,n[e-1],y),ti(n[e],T,ne),dt(ne,li(E,h),C)?(N(C,C,n[e]),j(v,C),u(b,T,v),j(b,b)):um(T,y,ee,w,b,v,dm),M(y,v),M(ee,b)),a&&(A(C,n[e],o),j(te,C));for(let i=0;i<s;i++)if(D(x,b,t[i][0]),D(C,v,t[i][1]),A(x,x,C),j(S,x),l[m++]=S[0],l[m++]=S[1],l[m++]=S[2],A(x,x,n[e]),c[p++]=x[0],c[p++]=x[1],c[p++]=x[2],!r){let e=(i+1)%s;d.push(O+i),d.push(O+s+i),d.push(O+e),d.push(O+e),d.push(O+s+i),d.push(O+s+e);for(let e=0;e<6;e++){let t=d.length-6;f.push(d[t+e]-re)}}O+=s}let ie=n[n.length-1];for(let e=0;e<r.length;e++)D(x,b,r[e][0]),D(C,v,r[e][1]),A(x,x,C),A(x,x,ie),c[p++]=x[0],c[p++]=x[1],c[p++]=x[2];let ae=m/3;l[m++]=g[0],l[m++]=g[1],l[m++]=g[2];let oe=O-s;for(let e=0;e<i.length;e++)d.push(i[e][0]>=0?O+i[e][0]:-i[e][0]-1+oe),d.push(i[e][2]>=0?O+i[e][2]:-i[e][2]-1+oe),d.push(i[e][1]>=0?O+i[e][1]:-i[e][1]-1+oe),f.push(ae),f.push(ae),f.push(ae);let se=[[`position`,new I(c,d,3,!0)],[`normal`,new I(l,f,3,!0)]];return new F(e,se)}function am(e,t,n,r,i){let a=d(t.length*3),o=Array(2*(t.length-1)),s=0,c=0;for(let e=0;e<t.length;e++){for(let n=0;n<3;n++)a[s++]=t[e][n];e>0&&(o[c++]=e-1,o[c++]=e)}let l=[[`position`,new I(a,o,3,!0)]];if(n?.length===t.length&&n[0].length===3){let e=P(n.length*3),r=0;for(let i=0;i<t.length;i++)for(let t=0;t<3;t++)e[r++]=n[i][t];l.push([`normal`,new I(e,o,3,!0)])}if(r&&l.push([`color`,new I(r,lt(r.length/4),4)]),i?.length===t.length){let e=function(e,t){let n=oc(e.length*4),r=e[0],i=e[e.length-1];for(let t=0;t<e.length;t++)n[t*4]=e[t],n[t*4+1]=r,n[t*4+2]=i,n[t*4+3]=1.5;return n}(i,1);l.push([`timeStamps`,new I(e,o,4,!0)])}return new F(e,l,null)}function om(e,t,n,r,i,a=0){let o=Array(18),s=[[-n,a,i/2],[r,a,i/2],[0,t+a,i/2],[-n,a,-i/2],[r,a,-i/2],[0,t+a,-i/2]],c=[0,1,2,3,0,2,2,5,3,1,4,5,5,2,1,1,0,3,3,4,1,4,3,5];for(let e=0;e<6;e++)o[e*3]=s[e][0],o[e*3+1]=s[e][1],o[e*3+2]=s[e][2];return new F(e,[[`position`,new I(o,c,3,!0)]])}function sm(e,t){let n=e.getMutableAttribute(`position`).data;for(let e=0;e<n.length;e+=3){let r=n[e],i=n[e+1],a=n[e+2];k($,r,i,a),o($,$,t),n[e]=$[0],n[e+1]=$[1],n[e+2]=$[2]}}function cm(e,t=e){let n=e.attributes,r=n.get(`position`).data,i=n.get(`normal`).data;if(i){let e=t.getMutableAttribute(`normal`).data;for(let t=0;t<i.length;t+=3){let n=i[t+1];e[t+1]=-i[t+2],e[t+2]=n}}if(r){let e=t.getMutableAttribute(`position`).data;for(let t=0;t<r.length;t+=3){let n=r[t+1];e[t+1]=-r[t+2],e[t+2]=n}}}function lm(e,t,n,r,i){return Math.abs(h(t,e))>i?!1:(u(n,e,t),j(n,n),u(r,n,e),j(r,r),!0)}function um(e,t,n,r,i,a,o){return lm(e,t,i,a,o)||lm(e,n,i,a,o)||lm(e,r,i,a,o)}var dm=.99619469809,$=_();export{tl as A,iu as C,al as D,tu as E,nc as F,ds as I,cs as L,oc as M,ac as N,uc as O,ic as P,os as R,ou as S,ru as T,at as _,cp as a,ed as b,tm as c,sp as d,im as f,cd as g,am as h,om as i,il as j,el as k,lp as l,sm as m,af as n,dp as o,um as p,rm as r,nm as s,cm as t,uf as u,od as v,nu as w,au as x,nd as y,co as z};