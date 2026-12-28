const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/FocusArea.glsl-B9vJqXn9.js","assets/index-Ba9xI1Re.js","assets/rolldown-runtime-DRW34idl.js","assets/index-FCgajUSl.css","assets/VertexColor.glsl-B7Wyqn8S.js","assets/projectPointToVector-C6KJVZHI.js","assets/computeTranslationToOriginAndRotation-esgLbM3F.js","assets/BufferView-C_QM1_WX.js","assets/Indices-DfjOxd4i.js","assets/plane-CEVwJyu0.js","assets/vectorStacks-DXuZJBw9.js","assets/quatf64-BZYigH99.js","assets/mathUtils-CuPEWXXQ.js","assets/ray-WzkUQwwu.js","assets/lineSegment-BRHW-yX3.js","assets/projectVectorToVector-Bu26pOsF.js","assets/dehydratedPoint-B3iX4ubX.js","assets/orientedBoundingBox-l8zJqDPv.js","assets/quat-CKMtXnKu.js","assets/getEmissions.glsl-TXtjePSV.js","assets/NoParameters-ZDc3QXO4.js","assets/sphere-CFgqoeQN.js","assets/VertexElementDescriptor-DVcI4qMB.js","assets/InterleavedLayout-hx2Rs52A.js","assets/types-Ct5BpG05.js","assets/VertexAttributeLocations-D1C8P05s.js","assets/AlphaCutoff-Ca-ZbHB7.js","assets/HUDIntersectorResult-BTGlgcf7.js","assets/RenderingContext-phvBvolm.js","assets/ProgramCache-CC11Ast0.js","assets/VertexArrayObject-C6d7qvt4.js","assets/VertexBuffer-DzpUHmZk.js","assets/frustumPlanes-C2WfMzl6.js","assets/doublePrecisionUtils-BGBkzGzm.js","assets/HUDMaterial.glsl-CiVSyT0C.js"])))=>i.map(i=>d[i]);
import{$C as m,$_ as ne,Ab as ae,Bv as rt,Dv as i,Ey as a,FT as o,GA as s,Hv as c,JE as l,Nj as u,Qv as d,Sk as f,Sy as p,Tk as e,UT as h,Wv as g,Xv as _,Yv as v,ZO as y,_d as b,_g as x,aA as S,cO as C,cT as w,cs as T,cy as ee,dN as E,dP as te,dg as D,eA as t,fT as re,hd as O,jP as ie,jv as k,kk as n,ls as oe,mg as se,ms as ce,mw as le,my as A,nS as ue,oy as j,pA as de,qk as ti,rv as tt,ry as M,uv as nt,vo as r,vy as N,wk as it,wy as P,yw as at,zT as ot}from"./index-Ba9xI1Re.js";import{n as st,t as ct}from"./Indices-DfjOxd4i.js";import{S as lt,l as ut,n as dt}from"./plane-CEVwJyu0.js";import{i as ei}from"./mathUtils-CuPEWXXQ.js";import{i as tn}from"./ray-WzkUQwwu.js";import{$ as ci,An as li,At as an,Bt as on,Cn as sn,Ct as cn,Dn as oi,Dt as un,Ft as dr,Gt as er,Kt as F,Nt as tr,Ot as nr,Q as rr,Rt as ir,Sn as ar,Tt as or,Ut as sr,Vt as I,X as cr,Z as lr,bn as ur,dn,en,et,in as ni,jt as ri,kn as ii,kt as ai,ln,mn as si,nn,rn,vt as ui,wn as di,wt as ea,xt as ta}from"./VertexColor.glsl-B7Wyqn8S.js";import{r as L}from"./orientedBoundingBox-l8zJqDPv.js";import{g as na,i as ra,j as ia,k as aa,m as R,o as oa,p as z,r as sa}from"./getEmissions.glsl-TXtjePSV.js";import{t as ca}from"./NoParameters-ZDc3QXO4.js";import{n as la}from"./sphere-CFgqoeQN.js";import{i as ua,n as da,s as eo}from"./InterleavedLayout-hx2Rs52A.js";import{a as to,t as no}from"./doublePrecisionUtils-BGBkzGzm.js";import{n as B,r as ro,t as V}from"./vec3f32-CQLLad-g.js";import{o as io,r as ao,s as oo,u as so}from"./RenderingContext-phvBvolm.js";import{t as co}from"./Octree-BPLU97LW.js";function lo(e){return uo.has(e)}var uo=new Set(`position.normal.normalCompressed.uv0.size.rotation.offset.perspectiveDivide.centerOffset.groundDistance.previousDelta.lineParameters.sizeFeatureAttribute.profileRight.profileUp.pathVertexInfo.profileRotation.pathRotationUp.pathMaxStretchDistance.featureAttribute.position.size.sizeFeatureAttribute.profileRight.profileUp.profileRotation.pathRotationUp.pathMaxStretchDistance`.split(`.`)),es=class{constructor(){this.box=i(),this.sphere=new la}};function ts(e,t,n){let r=tt(t,rs),i=nt(t,is);if(se(n)){let t=ee(ns,n[12],n[13],n[14]);N(H,r,t),N(U,i,t),k(e,H),k(e,U)}else if(M(H,r,n),k(e,H),!d(r,i)){M(U,i,n),k(e,U);for(let t=0;t<3;++t)A(H,r),A(U,i),H[t]=i[t],U[t]=r[t],M(H,H,n),M(U,U,n),k(e,H),k(e,U)}}var ns=o(),H=o(),U=o(),rs=o(),is=o();function as(e,t){return(e??=[]).push(t),e}function os(e,t){if(e==null)return null;let n=e.filter(e=>e!==t);return n.length===0?null:n}function ss(e,t,n,r,i){cs[0]=e.get(t,0),cs[1]=e.get(t,1),cs[2]=e.get(t,2),no(cs,W,3),n.set(i,0,W[0]),r.set(i,0,W[1]),n.set(i,1,W[2]),r.set(i,1,W[3]),n.set(i,2,W[4]),r.set(i,2,W[5])}var cs=o(),W=new Float32Array(6),ls=class{constructor(e={}){this.id=de(),this.type=0,this._highlightIds=new Set,this._shaderTransformation=null,this._visible=!0,this.castShadow=e.castShadow??!0,this.usesVerticalDistanceToGround=e.usesVerticalDistanceToGround??!1,this.graphicUid=e.graphicUid,this.layerViewUid=e.layerViewUid,e.isElevationSource&&(this.lastValidElevationBB=i()),this._geometries=e.geometries?Array.from(e.geometries):[]}dispose(){this._geometries.length=0}get layer(){return this._layer}set layer(e){ua(this._layer==null||e==null,`Object3D can only be added to a single Layer`),this._layer=e}addGeometry(e){e.visible=this._visible,this._geometries.push(e);for(let t of this._highlightIds)e.addHighlight(t);this._emit(`geometriesChanged`,{object:this,removed:[],added:[e]}),this._highlightIds.size&&this._emit(`highlightChanged`,this),this._invalidateBoundingVolume()}removeGeometry(e){let t=this._geometries.splice(e,1)[0];if(t){for(let e of this._highlightIds)t.removeHighlight(e);this._emit(`geometriesChanged`,{object:this,removed:[t],added:[]}),this._highlightIds.size&&this._emit(`highlightChanged`,this),this._invalidateBoundingVolume()}}removeAllGeometries(){for(;this._geometries.length>0;)this.removeGeometry(0)}replaceGeometries(e){let t=this._geometries,n=Array.from(e);for(let e of t)for(let t of this._highlightIds)e.removeHighlight(t);for(let e of n){e.visible=this._visible;for(let t of this._highlightIds)e.addHighlight(t)}this._geometries=n,this._invalidateBoundingVolume(),this._emit(`geometriesChanged`,{object:this,removed:t,added:n}),this._highlightIds.size&&this._emit(`highlightChanged`,this)}geometryVertexAttributeUpdated(e,t,n=!1){this._emit(`attributesChanged`,{object:this,geometry:e,attribute:t,sync:n}),lo(t)&&this._invalidateBoundingVolume()}get visible(){return this._visible}set visible(e){if(this._visible!==e){this._visible=e;for(let e of this._geometries)e.visible=this._visible;this._emit(`visibilityChanged`,this)}}maskOccludee(){let e=new li;for(let t of this._geometries)t.occludees=as(t.occludees,e);return this._emit(`occlusionChanged`,this),e}removeOcclude(e){for(let t of this._geometries)t.occludees=os(t.occludees,e);this._emit(`occlusionChanged`,this)}highlight(e){let t=new ii(e);for(let e of this._geometries)e.addHighlight(t);return this._emit(`highlightChanged`,this),this._highlightIds.add(t),t}removeHighlight(e){this._highlightIds.delete(e);for(let t of this._geometries)t.removeHighlight(e);this._emit(`highlightChanged`,this)}removeStateID(e){e.channel===0?this.removeHighlight(e):this.removeOcclude(e)}getCombinedStaticTransformation(e,t){return x(t,this.transformation,e.transformation)}getCombinedShaderTransformation(e,t=c()){return x(t,this.effectiveTransformation,e.transformation)}get boundingVolumeWorldSpace(){return this._bvWorldSpace||(this._bvWorldSpace=new es,this._validateBoundingVolume(this._bvWorldSpace,0)),this._bvWorldSpace}get boundingVolumeObjectSpace(){return this._bvObjectSpace||(this._bvObjectSpace=new es,this._validateBoundingVolume(this._bvObjectSpace,1)),this._bvObjectSpace}_validateBoundingVolume(e,t){let n=t===1;for(let t of this._geometries){let r=t.boundingInfo;r&&ts(e.box,r.box,n?t.transformation:this.getCombinedShaderTransformation(t))}ne(e.box,e.sphere.center);for(let t of this._geometries){let r=t.boundingInfo;if(r==null)continue;let i=n?t.transformation:this.getCombinedShaderTransformation(t),o=ei(i);M(us,r.sphere.center,i);let s=a(us,e.sphere.center),c=r.sphere.radius*o;e.sphere.radius=Math.max(e.sphere.radius,s+c)}}_invalidateBoundingVolume(){let e=this._bvWorldSpace?.sphere;this._bvObjectSpace=this._bvWorldSpace=void 0,this.layer&&e&&this.layer.notifyObjectBBChanged(this,e)}_emit(e,t){this.layer?.events.emit(e,t)}get geometries(){return this._geometries}get transformation(){return this._transformation??g}set transformation(e){this._transformation=D(this._transformation??c(),e),this._invalidateBoundingVolume(),this._emit(`transformationChanged`,this)}get shaderTransformation(){return this._shaderTransformation}set shaderTransformation(e){this._shaderTransformation=e?D(this._shaderTransformation??c(),e):null,this._invalidateBoundingVolume(),this._emit(`shaderTransformationChanged`,this)}get effectiveTransformation(){return this.shaderTransformation??this.transformation}get test(){}},us=o(),ds=[`layerObjectAdded`,`layerObjectRemoved`,`layerObjectsAdded`,`layerObjectsRemoved`,`transformationChanged`,`shaderTransformationChanged`,`visibilityChanged`,`occlusionChanged`,`highlightChanged`,`geometriesChanged`,`attributesChanged`],ec=class{constructor(e,t,n=``){this.stage=e,this.apiLayerViewUid=n,this.id=de(),this.events=new l,this.visible=!0,this.sliceable=!1,this._objectsAdded=[],this._handles=new ti,this._objects=new Map,this._pickable=!0,this.visible=t?.visible??!0,this._pickable=t?.pickable??!0,this.updatePolicy=t?.updatePolicy??0,e.addLayer(this);for(let t of ds)this._handles.add(this.events.on(t,n=>e.handleEvent(t,n)))}destroy(){this._handles.size&&(this._handles.destroy(),this.stage.removeLayer(this),this.invalidateSpatialQueryAccelerator())}get objects(){return this._objects}getObject(e){return ie(this._objects.get(e))}set pickable(e){this._pickable=e}get pickable(){return this._pickable&&this.visible}add(e){this._objects.set(e.id,e),e.layer=this,this.events.emit(`layerObjectAdded`,e),this._octree!=null&&this._objectsAdded.push(e)}remove(e){this._objects.delete(e.id)&&(this.events.emit(`layerObjectRemoved`,e),e.layer=null,this._octree!=null&&(te(this._objectsAdded,e)||this._octree.remove([e])))}addMany(e){for(let t of e)this._objects.set(t.id,t),t.layer=this;this.events.emit(`layerObjectsAdded`,e),this._octree!=null&&this._objectsAdded.push(...e)}removeMany(e){let t=[];for(let n of e)this._objects.delete(n.id)&&t.push(n);if(t.length!==0&&(this.events.emit(`layerObjectsRemoved`,t),t.forEach(e=>e.layer=null),this._octree!=null)){for(let e=0;e<t.length;)te(this._objectsAdded,t[e])?(t[e]=t[t.length-1],--t.length):++e;this._octree.remove(t)}}commit(){this.stage.commitLayer(this)}sync(){this.updatePolicy!==1&&this.stage.syncLayer(this.id)}notifyObjectBBChanged(e,t){this._octree!=null&&!this._objectsAdded.includes(e)&&this._octree.update(e,t)}getSpatialQueryAccelerator(){return this._octree==null&&this._objects.size>50?(this._octree=new co(e=>e.boundingVolumeWorldSpace.sphere),this._octree.add(this._objects.values())):this._octree!=null&&this._objectsAdded.length>0&&(this._octree.add(this._objectsAdded),this._objectsAdded.length=0),this._octree}invalidateSpatialQueryAccelerator(){this._octree=E(this._octree),this._objectsAdded.length=0}get test(){}},tc,nc=class extends f{static{tc=this}constructor(e){super(e),this.type=`foggy`,this.fogStrength=.5}clone(){return new tc({fogStrength:this.fogStrength})}get scattering(){return re(tc.minScattering,tc.maxScattering,this.fogStrength**3)}static{this.minScattering=3e-5}static{this.maxScattering=.005}};t([n({foggy:`foggy`}),it({json:{write:{isRequired:!0}}})],nc.prototype,`type`,void 0),t([it({type:Number,nonNullable:!0,range:{min:0,max:1},json:{write:!0}})],nc.prototype,`fogStrength`,void 0),nc=tc=t([e(`esri.views.3d.environment.FoggyWeather`)],nc);var rc=nc,ic=class extends sa{constructor(){super(...arguments),this.hasFog=!1}};t([na()],ic.prototype,`hasFog`,void 0);var ac=class extends ic{constructor(){super(...arguments),this.hasEmissive=!1}};t([na()],ac.prototype,`hasEmissive`,void 0);function oc(e,t,n){e.push([`olidColor`,new L(t,n,4,!0)])}function sc(e,t=!1){return e<=1024?t?Array(e).fill(0):Array(e):new Float16Array(e)}function cc(e,t,n){let r=e.isGeographic&&t,{metersPerUnit:i}=e,a=0;return r?(i=1,a=w(n)):e.isGeographic?i=y(e).metersPerDegree:e.isWebMercator&&(a=C(n)),i*Math.max(.2,Math.cos(a))}var G={dash:[4,3],dot:[1,3],"long-dash":[8,3],"short-dash":[4,1],"short-dot":[1,1]},lc={dash:G.dash,"dash-dot":[...G.dash,...G.dot],dot:G.dot,"long-dash":G[`long-dash`],"long-dash-dot":[...G[`long-dash`],...G.dot],"long-dash-dot-dot":[...G[`long-dash`],...G.dot,...G.dot],none:null,"short-dash":G[`short-dash`],"short-dash-dot":[...G[`short-dash`],...G[`short-dot`]],"short-dash-dot-dot":[...G[`short-dash`],...G[`short-dot`],...G[`short-dot`]],"short-dot":G[`short-dot`],solid:null},uc=class{constructor(e,t,n){this.image=e,this.width=t,this.length=n,this.uuid=ae()}};function dc(e){return e!=null&&`image`in e}function el(e,t){return e==null?e:{pattern:e.slice(),pixelRatio:t}}function tl(e){return{pattern:[e,e],pixelRatio:2}}function nl(e){switch(e?.type){case`style`:return rl(e.style);case`template`:return il(e.normalizedDashTemplate);case`image`:return new uc(e.image,e.width,e.length);case void 0:}return null}function rl(e){return e==null?null:el(lc[e],8)}function il({dashTemplate:e,hidesLine:t}){return el(t||e.length===0?null:e,8)}function al(e){switch(e?.type){case`style`:return e.style===`none`;case`template`:return e.normalizedDashTemplate.hidesLine;case`image`:case void 0:}return!1}function ol(e,t,n=null){let r=[],i=t.mapPositions,a=function(e,t){let{attributeData:{position:n},removeDuplicateStartEnd:r}=e,i=n.length/3,a=i>2&&function(e){let t=e.length;return e[0]===e[t-3]&&e[1]===e[t-2]&&e[2]===e[t-1]}(n)&&r,o=i-+!!a,s=Array(2*(o-1)),c=a?n.slice(0,-3):n,l=0;for(let e=0;e<o-1;e++)s[l++]=e,s[l++]=e+1;let u=new L(c,s,3,a);return t.push([`position`,u]),u}(t,r),o=a.data,s=a.indices.length,c=st(s);return function(e,t,n){if(e.attributeData.colorFeature!=null)return;let r=e.attributeData.color;t.push([`color`,new L(r??b,n,4)])}(t,r,c),t.attributeData.sizeFeature??r.push([`size`,new L([t.attributeData.size??1],c,1,!0)]),t.attributeData.normal&&r.push([`normal`,new L(t.attributeData.normal,c,3)]),function(e,t,n,r){let i=e.attributeData.colorFeature;i!=null&&(typeof i==`number`?t.push([`colorFeatureAttribute`,new L([i],r,1,!0)]):t.push([`colorFeatureAttribute`,new L(i,n,1,!0)]))}(t,r,a.indices,c),function(e,t,n,r){let i=e.attributeData.sizeFeature;i!=null&&(typeof i==`number`?t.push([`sizeFeatureAttribute`,new L([i],r,1,!0)]):t.push([`sizeFeatureAttribute`,new L(i,n,1,!0)]))}(t,r,a.indices,c),function(e,t){let{attributeData:{position:n,timeStamps:r}}=e;if(!r)return;let i=n.length/3,a=Array(2*(i-1)),o=0;for(let e=0;e<i-1;e++)a[o++]=e,a[o++]=e+1;t.push([`timeStamps`,new L(r,a,4,!0)])}(t,r),function(e,t,n,r){let i=e.attributeData.opacityFeature;i!=null&&(typeof i==`number`?t.push([`opacityFeatureAttribute`,new L([i],r,1,!0)]):t.push([`opacityFeatureAttribute`,new L(i,n,1,!0)]))}(t,r,a.indices,c),sl(e,t,r,o),n!=null&&oc(r,n,c),new I(e,r,i)}function sl(e,{overlayInfo:t},n,r){let i=e.parameters;if(t==null||!function(e){return`stipplePattern`in e}(i)||i.stipplePattern==null)return;let{renderCoordsHelper:a,spatialReference:o}=t,s=o.isGeographic&&a.viewingMode===1,c=i.worldSized||dc(i.stipplePattern);if(!c&&!s)return;let l=r;if(s){let e=rt(r.length),t=y(o);for(let n=0;n<e.length;n+=3)ue(r,n,e,n,t);l=e}let u=r.length/3,d=F(u+1),f=a.viewingMode===1,p=cl,h=ll,g=0,_=0,v=0;le(p,l[_++],l[_++]),_++,d[0]=0;for(let e=1;e<u+1;++e){e===u&&(_=0);let t=_;le(h,l[_++],l[_++]),_++;let n=(r[v+1]+r[t+1])/2,i=c?cc(o,f,n):1;g+=m(p,h)*i,d[e]=g,[p,h]=[h,p],v=t}n.push([`distanceToStart`,new L(d,n[0][1].indices,1,!0)])}var cl=r(),ll=r();function ul(e,t){let n=e[t],r=e[t+1],i=e[t+2];return Math.sqrt(n*n+r*r+i*i)}function dl(e,t){let n=e[t],r=e[t+1],i=e[t+2],a=1/Math.sqrt(n*n+r*r+i*i);e[t]*=a,e[t+1]*=a,e[t+2]*=a}function eu(e,t,n){e[t]*=n,e[t+1]*=n,e[t+2]*=n}function tu(e,t,n,r,i,a=t){i||=e,i[a]=e[t]+n[r],i[a+1]=e[t+1]+n[r+1],i[a+2]=e[t+2]+n[r+2]}function nu(e){e.uniforms.add(new an(`alignPixelEnabled`,e=>e.alignPixelEnabled)),e.code.add(z`vec4 alignToPixelCenter(vec4 clipCoord, vec2 widthHeight) {
if (!alignPixelEnabled)
return clipCoord;
vec2 xy = vec2(0.500123) + 0.5 * clipCoord.xy / clipCoord.w;
vec2 pixelSz = vec2(1.0) / widthHeight;
vec2 ij = (floor(xy * widthHeight) + vec2(0.5)) * pixelSz;
vec2 result = (ij * 2.0 - vec2(1.0)) * clipCoord.w;
return vec4(result, clipCoord.zw);
}`),e.code.add(z`vec4 alignToPixelOrigin(vec4 clipCoord, vec2 widthHeight) {
if (!alignPixelEnabled)
return clipCoord;
vec2 xy = vec2(0.5) + 0.5 * clipCoord.xy / clipCoord.w;
vec2 pixelSz = vec2(1.0) / widthHeight;
vec2 ij = floor((xy + 0.5 * pixelSz) * widthHeight) * pixelSz;
vec2 result = (ij * 2.0 - vec2(1.0)) * clipCoord.w;
return vec4(result, clipCoord.zw);
}`)}var ru=.5;function iu(e,t){let n=e.vertex;e.include(nr),e.attributes.add(`position`,`vec3`),e.vertex.inputs.add(`position`,()=>`position`),e.attributes.add(`normal`,`vec3`),t.hasVertexCenterOffset?e.attributes.add(`centerOffset`,`vec3`):n.constants.add(`centerOffset`,`vec3`,[0,0,0]),e.attributes.add(`groundDistance`,`float`),ea(n,t),cn(n,t),n.uniforms.add(si,new oa(`polygonOffset`,e=>e.shaderPolygonOffset),new ar(`aboveGround`,e=>e.camera.aboveGround?1:-1)),t.hasVerticalOffset&&ta(n),n.code.add(z`struct ProjectHUDAux {
vec3 posModel;
vec3 posView;
vec3 vnormal;
float distanceToCamera;
float absCosAngle;
};`),n.code.add(z`float applyHUDViewDependentPolygonOffset(float pointGroundDistance, float absCosAngle, inout vec3 posView) {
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
}`),(!t.draped||t.hasVerticalOffset)&&n.uniforms.add(ur),t.draped||(n.uniforms.add(new ar(`hudPixelSizePerDistance`,e=>Math.tan(e.camera.fovY/2)/(e.camera.fullViewport[2]/2))),n.code.add(z`
      void applyHUDVerticalGroundOffset(vec3 normalModel, inout vec3 posModel, inout vec3 posView) {
        float distanceToCamera = length(posView);

        // Compute offset in world units for a half pixel shift
        float pixelOffset = distanceToCamera * hudPixelSizePerDistance * ${z.float(.5)};

        // Apply offset along normal in the direction away from the ground surface
        vec3 modelOffset = normalModel * aboveGround * pixelOffset;

        // Apply the same offset also on the view space position
        vec3 viewOffset = (viewNormal * vec4(modelOffset, 1.0)).xyz;

        posModel += modelOffset;
        posView += viewOffset;
      }
    `)),t.screenCenterOffsetUnitsEnabled&&or(n),t.hasScreenSizePerspective&&ai(n),n.code.add(z`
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

      ${t.hasVerticalOffset?z`
            float worldOffset = clamp(verticalOffsetScreenHeight * verticalOffset.y * aux.distanceToCamera, verticalOffset.z, verticalOffset.w);
            vec3 modelOffset = aux.vnormal * worldOffset;
            aux.posModel += modelOffset;
            vec3 viewOffset = (viewNormal * vec4(modelOffset, 1.0)).xyz;
            aux.posView += viewOffset;
            // Since we elevate the object, we need to take that into account
            // in the distance to ground
            pointGroundDistance += worldOffset;`:``}

      float groundRelative = applyHUDViewDependentPolygonOffset(pointGroundDistance, aux.absCosAngle, aux.posView);

      ${t.screenCenterOffsetUnitsEnabled?``:z`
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
  `)}var au=z`vec4(0.0, 0.0, 2.0, 1.0)`,ou=class extends ca{constructor(){super(...arguments),this.effect=0,this.fadeFactor=s(1)}};function su(e){let t=new to;return t.include(sn),t.outputs.add(`fragColor`,`vec4`,0),t.fragment.uniforms.add(new ra(`colorTexture`,e=>e.color),new ra(`emissionTexture`,e=>e.emission),new ra(`focusArea`,e=>e.focusArea),new rr(`focusAreaEffectMode`,e=>e.effect),new oa(`fadeFactor`,e=>e.fadeFactor.value)).constants.add(`EffectBright`,`int`,0).code.add(`float getLuminance(in vec4 color) { return color.r * 0.25 + color.g * 0.5 + color.b * 0.25; }`).main.add(`
      float mask = texture(focusArea, uv).r;
      
      if (focusAreaEffectMode == EffectBright) {
        vec4 color = texture(colorTexture, uv);
        float luminance = getLuminance(color);
        fragColor = mask > 0.0 ? color : mix(color, vec4(0.55 * luminance + 0.45), fadeFactor);
      } else {
        if(mask > 0.0) discard;
        fragColor = vec4(vec3(0.0), fadeFactor * 0.67);
      }
  `),e.hasEmissive&&(t.outputs.add(`fragEmission`,`vec4`,1),t.fragment.main.add(z`if (focusAreaEffectMode == EffectBright) {
vec4 color = texture(emissionTexture, uv);
float luminance = getLuminance(color);
fragEmission = mask > 0.0 ? color : mix(color, vec4(0.67 * luminance), fadeFactor);
} else
fragEmission = vec4(vec3(0.0), fadeFactor * 0.9);`)),t}var cu=Object.freeze(Object.defineProperty({__proto__:null,FocusAreaPassParameters:ou,build:su},Symbol.toStringTag,{value:`Module`})),lu=class extends en{constructor(){super(...arguments),this.shader=new nn(cu,()=>u(()=>import(`./FocusArea.glsl-B9vJqXn9.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33]))),this.ignoreUnused=!0}initializePipeline(){return ao({colorWrite:io,blending:so})}};lu=t([e(`esri.views.3d.webgl-engine.effects.focusArea.FocusAreaTechnique`)],lu);var K=class extends rn{constructor(e){super({...e,view:e.focusAreasView.view}),this.consumes={required:[ni.FOCUSAREA,ni.FOCUSAREA_MASK]},this.produces=ni.FOCUSAREA,this._fadeDirection=0,this._configuration=new ac,this._passParameters=new ou}fadeOut(e){this.removeAllHandles(),this._startTime=null,this._fadeDirection=1,this.addHandles(S(()=>this._passParameters.fadeFactor.value,t=>{t===0&&(this.removeAllHandles(),e())})),this.requestRender(2)}precompile(){this._configuration.hasEmissive=this.bindParameters.emissions!==0,this.techniques.precompile(lu,this._configuration)}render(e){let t=this.bindParameters;this._startTime??=this.view.stage?.renderer.renderContext.time;let n=this.view.qualitySettings.fadeDuration,r=n>0?Math.min(n,this.view.stage?.renderer.renderContext.time-this._startTime)/n:1,i=this.renderingContext,a=this.techniques.get(lu,this._configuration),o=this.input,s=e.find(({name:e})=>e===ni.FOCUSAREA_MASK),c=this.focusAreasView.style===`bright`;this._passParameters.color=this._passParameters.emission=i.emptyTexture,this._passParameters.focusArea=s.getTexture(),this._passParameters.effect=uu[this.focusAreasView.style],this._passParameters.fadeFactor.value=this._fadeDirection===0?r:1-r;let l=t.camera,u=l.fullViewport[2],d=l.fullViewport[3],f=c?this.fboCache.acquire(u,d,this.produces):o;if(c){if(this._passParameters.color=o.getTexture(),this._configuration.hasEmissive){this._passParameters.emission=o.getTexture(oe);let e=this._passParameters.emission?.descriptor.internalFormat===ce.RGBA16F?8:5;f.acquireColor(oe,e,`emissive`)}f.moveAttachments(o),i.bindFramebuffer(f.fbo),i.setClearColor(0,0,0,0),i.clear(16384)}else i.bindFramebuffer(f.fbo);return i.bindTechnique(a,t,this._passParameters),i.screen.draw(),r<1&&this.requestRender(2),f}};t([it()],K.prototype,`consumes`,void 0),t([it()],K.prototype,`produces`,void 0),t([it({constructOnly:!0})],K.prototype,`focusAreasView`,void 0),K=t([e(`esri.views.3d.webgl-engine.effects.focusArea.FocusArea`)],K);var uu={bright:0,dark:1},du=e=>e?uu[e]:0;function ed(e){let t=new to;t.include(iu,e),t.vertex.include(tr,e);let{output:n,hasOcclusionTexture:r,signedDistanceFieldEnabled:i,pixelSnappingEnabled:a,hasEmission:o,hasScreenSizePerspective:s,debugDrawLabelBorder:c,hasVVSize:l,hasVVColor:u,hasRotation:d,occludedFragmentFade:f,sampleSignedDistanceFieldTexelCenter:p,hasVertexColor:m,hasVertexSize:h,hasVertexRotation:g,hasVertexUVi:_}=e;t.include(nr),t.include(et,e),t.include(ri,e),t.include(cr,e);let{vertex:v,fragment:y}=t;y.include(ci),y.code.add(z`
    vec4 applyFocusAreaStyle(vec4 color, int style) {
      const float factor = 0.46;
      const float factorBright = 0.32;

      if (style == ${z.int(0)}) {
        float luma = (color.r + color.g + color.b) / 3.0;
        float bright = luma * (1.0 - 0.6 * factorBright) + 0.6 * factorBright * color.a;
        float brightScaled = bright * factorBright;
        return vec4(brightScaled, brightScaled, brightScaled, color.a * factorBright);
      }

      float darkScaled = factor * factor;
      return vec4(color.rgb * darkScaled, color.a * factor);
    }
  `),t.varyings.add(`vcolor`,`vec4`),t.varyings.add(`vtc`,`vec2`),t.varyings.add(`vsize`,`vec2`);let b=n===10;v.uniforms.add(si,new dn(`screenOffset`,(e,t)=>le(rd,e.screenOffset[0]*2*t.camera.pixelRatio,e.screenOffset[1]*2*t.camera.pixelRatio)),new dn(`anchorPosition`,e=>nd(e)),new ln(`materialColor`,({color:e})=>e),new oa(`materialRotation`,e=>e.rotation),new dn(`materialSize`,e=>e.size),new ra(`tex`,e=>e.texture)),or(v),i&&(v.uniforms.add(new ln(`outlineColor`,e=>e.outlineColor)),y.uniforms.add(new ln(`outlineColor`,e=>td(e)?e.outlineColor:O),new oa(`outlineSize`,e=>td(e)?e.outlineSize:0))),a&&v.include(nu),s&&(un(v),ai(v)),c&&t.varyings.add(`debugBorderCoords`,`vec4`),t.attributes.add(`uv0`,`vec2`),_&&t.attributes.add(`uvi`,`vec4`),m&&t.attributes.add(`color`,`vec4`),h&&t.attributes.add(`size`,`vec2`),g&&t.attributes.add(`rotation`,`float`),(l||u)&&t.attributes.add(`featureAttribute`,`vec4`),v.main.add(z`
    ProjectHUDAux projectAux;
    vec4 posProj = projectPositionHUD(projectAux);
    forwardObjectAndLayerIdColor();

    if (rejectBySlice(projectAux.posModel)) {
      gl_Position = ${au};
      return;
    }

    vec2 vertexSize = materialSize${R(h,` * size`)};
    vec2 inputSize;
    ${R(s,z`
        inputSize = screenSizePerspectiveScaleVec2(vertexSize, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspective);
        vec2 screenOffsetScaled = screenSizePerspectiveScaleVec2(screenOffset, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspectiveAlignment);`,z`
        inputSize = vertexSize;
        vec2 screenOffsetScaled = screenOffset;`)}
    ${R(l,z`inputSize *= vvScale(featureAttribute).xx;`)}

    vec2 combinedSize = inputSize * pixelRatio;
    vec4 quadOffset = vec4(0.0);
  `);let x=z`
  ${R(_,z`
    vec2 texSize = vec2(textureSize(tex, 0));
    vec2 uv = mix(uvi.xy, uvi.zw, bvec2(uv0)) / texSize;
    `,z`
    vec2 uv = mix(vec2(0.), vec2(1.), bvec2(uv0));
    `)}

    quadOffset.xy = (uv0 - anchorPosition) * 2.0 * combinedSize;

    ${R(d,z`
        float angle = radians(materialRotation${R(g,` + rotation`)});
        float cosAngle = cos(angle);
        float sinAngle = sin(angle);
        mat2 rotate = mat2(cosAngle, -sinAngle, sinAngle,  cosAngle);

        quadOffset.xy = rotate * quadOffset.xy;
      `)}

    quadOffset.xy = (quadOffset.xy + screenOffsetScaled) / viewport.zw * posProj.w;
  `,S=a?i?z`posProj = alignToPixelOrigin(posProj, viewport.zw) + quadOffset;`:z`posProj += quadOffset;
if (inputSize.x == vertexSize.x) {
posProj = alignToPixelOrigin(posProj, viewport.zw);
}`:z`posProj += quadOffset;`;v.include(lr),v.main.add(z`
    ${x}
    ${u?`vcolor = interpolateVVColor(featureAttribute.y) * materialColor;`:m?`vcolor = color * materialColor;`:`vcolor = materialColor;`}

    ${R(n===11,z`vcolor.a = 1.0;`)}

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

    ${R(c,z`debugBorderCoords = vec4(uv0, 1.5 / combinedSize);`)}
    vsize = inputSize;
  `);let C=ia(n)&&e.hasFocusAreaStyle&&!e.draped;switch(y.uniforms.add(new ra(`tex`,e=>e.texture)),C&&y.uniforms.add(new rr(`focusAreaStyle`,e=>du(e.focusAreaStyle))),f&&!b&&(y.include(oi),y.uniforms.add(new di(`depthMap`,e=>e.mainDepth),new oa(`occludedOpacity`,e=>e.occludedFragmentOpacity?.value??1))),r&&y.uniforms.add(new di(`texOcclusion`,e=>e.hudOcclusion?.attachment)),c?y.main.add(`
        float isBorder = float(any(lessThan(debugBorderCoords.xy, debugBorderCoords.zw)) || any(greaterThan(debugBorderCoords.xy, 1.0 - debugBorderCoords.zw)));
        // don't discard fragments on debug border
        float textureAlphaCutoff = isBorder > 0.0 ? 0.0 : alphaCutoff;
      `):y.main.add(`float textureAlphaCutoff = alphaCutoff;`),y.main.add(`vec2 samplePos = vtc;`),p&&y.main.add(z`float txSize = float(textureSize(tex, 0).x);
float texelSize = 1.0 / txSize;
vec2 scaleFactor = (vsize - txSize) * texelSize;
samplePos += (vec2(1.0, -1.0) * texelSize) * scaleFactor;`),i?y.main.add(z`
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

        ${R(!b,z`fragColor = vec4(compositeColor, compositeAlpha);`)}
      } else {
        if (fillAlphaFactor < textureAlphaCutoff) {
          discard;
        }

        ${R(!b,z`fragColor = premultiplyAlpha(fillPixelColor);`)}
      }

      // visualize SDF:
      // fragColor = vec4(clamp(-pixelDistance/vsize.x*2.0, 0.0, 1.0), clamp(pixelDistance/vsize.x*2.0, 0.0, 1.0), 0.0, 1.0);
      `):y.main.add(z`
        vec4 texColor = texture(tex, samplePos, -0.5);
        if (texColor.a < textureAlphaCutoff) {
          discard;
        }
        ${R(!b,z`fragColor = texColor * premultiplyAlpha(vcolor);`)}
      `),f&&!b&&y.main.add(z`
        float zSample = -linearizeDepth(texelFetch(depthMap, ivec2(gl_FragCoord.xy), 0).x);
        float zFragment = -linearizeDepth(gl_FragCoord.z);
        if (zSample < ${z.float(1-id)} * zFragment) {
          fragColor *= occludedOpacity;
        }
      `),r&&y.main.add(`fragColor *= texelFetch(texOcclusion, ivec2(gl_FragCoord.xy), 0).r;`),!b&&c&&y.main.add(`fragColor = mix(fragColor, vec4(1.0, 0.0, 1.0, 1.0), isBorder * 0.5);`),n===2&&y.main.add(z`if (fragColor.a < alphaCutoff) {
discard;
}`),C&&y.main.add(z`fragColor = applyFocusAreaStyle(fragColor, focusAreaStyle);`),ia(n)&&o&&y.main.add(`fragEmission = vec4(0.0);`),n){case 1:y.main.add(`
        fragColor = vec4(fragColor.rgb * floatBlendOutputScale, fragColor.a);
        fragAlpha = fragColor.a * floatBlendOutputScale;
      `);break;case 2:y.main.add(`fragColor.rgb /= fragColor.a;`);break;case 11:y.main.add(`outputObjectAndLayerIdColor();`);break;case 10:t.include(ui,e),y.main.add(`outputHighlight(false);`)}return t}function td(e){return e.outlineColor[3]>0&&e.outlineSize>0}function nd(e){return e.textureIsSignedDistanceField?function(e,t,n){le(n,e[0]*(t[2]-t[0])+t[0],e[1]*(t[3]-t[1])+t[1])}(e.anchorPosition,e.distanceFieldBoundingBox,rd):at(rd,e.anchorPosition),rd}var rd=r(),id=.08,ad=Object.freeze(Object.defineProperty({__proto__:null,anchorPosition:nd,build:ed},Symbol.toStringTag,{value:`Module`})),od=class extends en{constructor(e,t){super(e,t,eo(sd).concat(eo(cd(t)))),this.shader=new nn(ad,()=>u(()=>import(`./HUDMaterial.glsl-CiVSyT0C.js`),__vite__mapDeps([34,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33]))),this.ignoreUnused=!0,this.primitiveType=T.TRIANGLE_STRIP}initializePipeline(e){let{draped:t,output:n,depthTestEnabled:r}=e,i=aa(n),a=r&&!t&&!i&&n!==10;return ao({blending:ir(n,!0),depthTest:r&&!t?{func:515}:null,depthWrite:a?oo:null,colorWrite:io,polygonOffset:dr(e)})}};od=t([e(`esri.views.3d.webgl-engine.shaders.HUDMaterialTechnique`)],od);var sd=da().vec2u8(`uv0`,{glNormalized:!0});function cd(e){let t=da().vec3f(`position`).vec3f(`normal`).f32(`groundDistance`);return e.hasVertexCenterOffset&&(t=t.vec3f(`centerOffset`)),e.hasVertexColor&&(t=t.vec4u8(`color`,{glNormalized:!0})),e.hasVertexSize&&(t=t.vec2f(`size`)),e.hasVertexRotation&&(t=t.f32(`rotation`)),(e.hasVVColor||e.hasVVSize)&&(t=t.vec4f(`featureAttribute`)),e.hasVertexUVi&&(t=t.vec4i16(`uvi`)),on()?t.vec4u8(`olidColor`):t}function ld(){return ud??=function(){let e=new L([0,0,0,255,255,0,255,255],[0,1,2,3],2,!0);return new sr([[`uv0`,e]])}()}var ud=null,dd=[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5],[-.5,-.5,-.5],[.5,-.5,-.5],[.5,.5,-.5],[-.5,.5,-.5]],ef=[0,0,1,-1,0,0,1,0,0,0,-1,0,0,1,0,0,0,-1],tf=[0,0,1,0,1,1,0,1],nf=[0,1,2,2,3,0,4,0,3,3,7,4,1,5,6,6,2,1,1,0,4,4,5,1,3,2,6,6,7,3,5,4,7,7,6,5],rf=Array(36);for(let e=0;e<6;e++)for(let t=0;t<6;t++)rf[e*6+t]=e;var q=Array(36);for(let e=0;e<6;e++)q[e*6]=0,q[e*6+1]=1,q[e*6+2]=2,q[e*6+3]=2,q[e*6+4]=3,q[e*6+5]=0;function af(e,t){Array.isArray(t)||(t=[t,t,t]);let n=Array(24);for(let e=0;e<8;e++)n[e*3]=dd[e][0]*t[0],n[e*3+1]=dd[e][1]*t[1],n[e*3+2]=dd[e][2]*t[2];return new I(e,[[`position`,new L(n,nf,3,!0)],[`normal`,new L(ef,rf,3)],[`uv0`,new L(tf,q,2)]])}var of=[[-.5,0,-.5],[.5,0,-.5],[.5,0,.5],[-.5,0,.5],[0,-.5,0],[0,.5,0]],sf=[0,1,-1,1,1,0,0,1,1,-1,1,0,0,-1,-1,1,-1,0,0,-1,1,-1,-1,0],cf=[5,1,0,5,2,1,5,3,2,5,0,3,4,0,1,4,1,2,4,2,3,4,3,0],lf=[0,0,0,1,1,1,2,2,2,3,3,3,4,4,4,5,5,5,6,6,6,7,7,7];function uf(e,t){Array.isArray(t)||(t=[t,t,t]);let n=Array(18);for(let e=0;e<6;e++)n[e*3]=of[e][0]*t[0],n[e*3+1]=of[e][1]*t[1],n[e*3+2]=of[e][2]*t[2];return new I(e,[[`position`,new L(n,cf,3,!0)],[`normal`,new L(sf,lf,3)]])}var df=B(-.5,0,-.5),ep=B(.5,0,-.5),tp=B(0,0,.5),np=B(0,.5,0),J=V(),Y=V(),X=V(),Z=V(),Q=V();p(J,df,np),p(Y,df,ep),v(X,J,Y),j(X,X),p(J,ep,np),p(Y,ep,tp),v(Z,J,Y),j(Z,Z),p(J,tp,np),p(Y,tp,df),v(Q,J,Y),j(Q,Q);var rp=[df,ep,tp,np],ip=[0,-1,0,X[0],X[1],X[2],Z[0],Z[1],Z[2],Q[0],Q[1],Q[2]],ap=[0,1,2,3,1,0,3,2,1,3,0,2],op=[0,0,0,1,1,1,2,2,2,3,3,3];function sp(e,t){Array.isArray(t)||(t=[t,t,t]);let n=Array(12);for(let e=0;e<4;e++)n[e*3]=rp[e][0]*t[0],n[e*3+1]=rp[e][1]*t[1],n[e*3+2]=rp[e][2]*t[2];return new I(e,[[`position`,new L(n,ap,3,!0)],[`normal`,new L(ip,op,3)]])}function cp(e,t,n,r,i={uv:!0}){let a=-Math.PI,o=Math.PI*2,s=-Math.PI/2,c=Math.PI,l=Math.max(3,Math.floor(n)),u=Math.max(2,Math.floor(r)),d=(l+1)*(u+1),f=F(d*3),p=F(d*3),m=F(d*2),h=[],g=0;for(let e=0;e<=u;e++){let n=[],r=e/u,i=s+r*c,d=Math.cos(i);for(let e=0;e<=l;e++){let s=e/l,c=a+s*o,u=Math.cos(c)*d,h=Math.sin(i),_=-Math.sin(c)*d;f[3*g]=u*t,f[3*g+1]=h*t,f[3*g+2]=_*t,p[3*g]=u,p[3*g+1]=h,p[3*g+2]=_,m[2*g]=s,m[2*g+1]=r,n.push(g),++g}h.push(n)}let _=[];for(let e=0;e<u;e++)for(let t=0;t<l;t++){let n=h[e][t],r=h[e][t+1],i=h[e+1][t+1],a=h[e+1][t];e===0?(_.push(n),_.push(i),_.push(a)):e===u-1?(_.push(n),_.push(r),_.push(i)):(_.push(n),_.push(r),_.push(i),_.push(i),_.push(a),_.push(n))}let v=[[`position`,new L(f,_,3,!0)],[`normal`,new L(p,_,3,!0)]];return i.uv&&v.push([`uv0`,new L(m,_,2,!0)]),i.offset&&(v[0][0]=`offset`,v.push([`position`,new L(Float64Array.from(i.offset),st(_.length),3,!0)])),new I(e,v)}function lp(e,t,n,r){let i=up(t,n,r);return new I(e,i)}function up(e,t,n){let r,i;if(n)r=[0,-1,0,1,0,0,0,0,1,-1,0,0,0,0,-1,0,1,0],i=[0,1,2,0,2,3,0,3,4,0,4,1,1,5,2,2,5,3,3,5,4,4,5,1];else{let t=e*(1+Math.sqrt(5))/2;r=[-e,t,0,e,t,0,-e,-t,0,e,-t,0,0,-e,t,0,e,t,0,-e,-t,0,e,-t,t,0,-e,t,0,e,-t,0,-e,-t,0,e],i=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1]}for(let t=0;t<r.length;t+=3)eu(r,t,e/ul(r,t));let a={};function o(t,n){t>n&&([t,n]=[n,t]);let i=t.toString()+`.`+n.toString();if(a[i])return a[i];let o=r.length;return r.length+=3,tu(r,t*3,r,n*3,r,o),eu(r,o,e/ul(r,o)),o/=3,a[i]=o,o}for(let e=0;e<t;e++){let e=i.length,t=Array(e*4);for(let n=0;n<e;n+=3){let e=i[n],r=i[n+1],a=i[n+2],s=o(e,r),c=o(r,a),l=o(a,e),u=n*4;t[u]=e,t[u+1]=s,t[u+2]=l,t[u+3]=r,t[u+4]=c,t[u+5]=s,t[u+6]=a,t[u+7]=l,t[u+8]=c,t[u+9]=s,t[u+10]=c,t[u+11]=l}i=t,a={}}let s=er(r);for(let e=0;e<s.length;e+=3)dl(s,e);return[[`position`,new L(er(r),i,3,!0)],[`normal`,new L(s,i,3,!0)]]}function dp(e,{normal:t,position:n,color:r,rotation:i,size:a,centerOffset:s,groundDistance:c,uvi:l,featureAttribute:u,olidColor:d=null}={}){let f=n?h(n):o(),p=t?h(t):ot(0,0,1),m=c==null?[1]:[c],g=st(1),_=[[`position`,new L(f,g,3,!0)],[`normal`,new L(p,g,3,!0)]],v=a!=null&&a.length===2?a:null;if(v&&_.push([`size`,new L(v,g,2)]),i!=null&&_.push([`rotation`,new L([i],g,1,!0)]),r){let e=[r[0],r[1],r[2],r.length>3?r[3]:255];_.push([`color`,new L(e,g,4,!0)])}if(l&&_.push([`uvi`,new L(l,g,l.length)]),s&&_.push([`centerOffset`,new L(s,g,3)]),_.push([`groundDistance`,new L(m,g,1)]),u){let e=[u[0],u[1],u[2],u[3]];_.push([`featureAttribute`,new L(e,g,4)])}return d!=null&&oc(_,d,g),new I(e,_,null,void 0,ld())}function em(e,t,n,r,i=!0,a=!0){let o=0,s=t,c=e,l=B(0,o,0),u=B(0,o+c,0),d=B(0,-1,0),f=B(0,1,0);r&&(o=c,u=B(0,0,0),l=B(0,o,0),d=B(0,1,0),f=B(0,-1,0));let p=[u,l],m=[d,f],h=n+2,g=Math.sqrt(c*c+s*s);if(r)for(let e=n-1;e>=0;e--){let t=2*Math.PI/n*e,r=B(Math.cos(t)*s,o,Math.sin(t)*s);p.push(r);let i=B(c*Math.cos(t)/g,-s/g,c*Math.sin(t)/g);m.push(i)}else for(let e=0;e<n;e++){let t=2*Math.PI/n*e,r=B(Math.cos(t)*s,o,Math.sin(t)*s);p.push(r);let i=B(c*Math.cos(t)/g,s/g,c*Math.sin(t)/g);m.push(i)}let _=[],v=[];if(i){for(let e=3;e<p.length;e++)_.push(1),_.push(e-1),_.push(e),v.push(0),v.push(0),v.push(0);_.push(p.length-1),_.push(2),_.push(1),v.push(0),v.push(0),v.push(0)}if(a){for(let e=3;e<p.length;e++)_.push(e),_.push(e-1),_.push(0),v.push(e),v.push(e-1),v.push(1);_.push(0),_.push(2),_.push(p.length-1),v.push(1),v.push(2),v.push(m.length-1)}let y=F(h*3);for(let e=0;e<h;e++)y[e*3]=p[e][0],y[e*3+1]=p[e][1],y[e*3+2]=p[e][2];let b=F(h*3);for(let e=0;e<h;e++)b[e*3]=m[e][0],b[e*3+1]=m[e][1],b[e*3+2]=m[e][2];return[[`position`,new L(y,_,3,!0)],[`normal`,new L(b,v,3,!0)]]}function tm(e,t,n,r,i,a=!0,o=!0){return new I(e,em(t,n,r,i,a,o))}function nm(e,t,n,r,i,a,o){let s=i?ro(i):B(1,0,0),c=a?ro(a):B(0,0,0);o??=!0;let l=V();j(l,s);let u=V();P(u,l,Math.abs(t));let d=V();P(d,u,-.5),N(d,d,c);let f=B(0,1,0);Math.abs(1-_(l,f))<.2&&ee(f,0,0,1);let p=V();v(p,l,f),j(p,p),v(f,p,l);let m=r*2+(o?2:0),h=r+(o?2:0),g=F(m*3),y=F(h*3),b=F(m*2),x=Array(r*3*(o?4:2)),S=Array(r*3*(o?4:2));o&&(g[(m-2)*3]=d[0],g[(m-2)*3+1]=d[1],g[(m-2)*3+2]=d[2],b[(m-2)*2]=0,b[(m-2)*2+1]=0,g[(m-1)*3]=g[(m-2)*3]+u[0],g[(m-1)*3+1]=g[(m-2)*3+1]+u[1],g[(m-1)*3+2]=g[(m-2)*3+2]+u[2],b[(m-1)*2]=1,b[(m-1)*2+1]=1,y[(h-2)*3]=-l[0],y[(h-2)*3+1]=-l[1],y[(h-2)*3+2]=-l[2],y[(h-1)*3]=l[0],y[(h-1)*3+1]=l[1],y[(h-1)*3+2]=l[2]);let C=(e,t,n)=>{x[e]=t,S[e]=n},w=0,T=V(),E=V();for(let e=0;e<r;e++){let t=2*Math.PI/r*e;P(T,f,Math.sin(t)),P(E,p,Math.cos(t)),N(T,T,E),y[e*3]=T[0],y[e*3+1]=T[1],y[e*3+2]=T[2],P(T,T,n),N(T,T,d),g[e*3]=T[0],g[e*3+1]=T[1],g[e*3+2]=T[2],b[e*2]=e/r,b[e*2+1]=0,g[(e+r)*3]=g[e*3]+u[0],g[(e+r)*3+1]=g[e*3+1]+u[1],g[(e+r)*3+2]=g[e*3+2]+u[2],b[(e+r)*2]=e/r,b[e*2+1]=1;let i=(e+1)%r;C(w++,e,e),C(w++,e+r,e),C(w++,i,i),C(w++,i,i),C(w++,e+r,e),C(w++,i+r,i)}if(o){for(let e=0;e<r;e++){let t=(e+1)%r;C(w++,m-2,h-2),C(w++,e,h-2),C(w++,t,h-2)}for(let e=0;e<r;e++){let t=(e+1)%r;C(w++,e+r,h-1),C(w++,m-1,h-1),C(w++,t+r,h-1)}}let te=[[`position`,new L(g,x,3,!0)],[`normal`,new L(y,S,3,!0)],[`uv0`,new L(b,x,2,!0)]];return new I(e,te)}function rm(e,t,n,r,i,a){r||=10,i??=!0,ua(t.length>1);let o=[[0,0,0]],s=[],c=[];for(let e=0;e<r;e++){s.push([0,-e-1,-((e+1)%r)-1]);let t=e/r*2*Math.PI;c.push([Math.cos(t)*n,Math.sin(t)*n])}return im(e,c,t,o,s,i,a)}function im(e,t,n,r,i,a,s=B(0,0,0)){let c=t.length,l=F(n.length*c*3+(r.length*6||0)),u=F(n.length*c*3+(r?6:0)),d=[],f=[],m=0,h=0,g=o(),_=o(),y=o(),b=o(),x=o(),S=o(),C=o(),w=o(),T=o(),E=o(),te=o(),D=o(),ne=o(),re=lt();ee(T,0,1,0),p(_,n[1],n[0]),j(_,_),a?(N(w,n[0],s),j(y,w)):ee(y,0,0,1),um(_,y,T,T,x,y,dm),A(b,y),A(D,x);for(let e=0;e<r.length;e++)P(S,x,r[e][0]),P(w,y,r[e][2]),N(S,S,w),N(S,S,n[0]),l[m++]=S[0],l[m++]=S[1],l[m++]=S[2];u[h++]=-_[0],u[h++]=-_[1],u[h++]=-_[2];for(let e=0;e<i.length;e++)d.push(i[e][0]>0?i[e][0]:-i[e][0]-1+r.length),d.push(i[e][1]>0?i[e][1]:-i[e][1]-1+r.length),d.push(i[e][2]>0?i[e][2]:-i[e][2]-1+r.length),f.push(0),f.push(0),f.push(0);let O=r.length,ie=r.length-1;for(let e=0;e<n.length;e++){let r=!1;e>0&&(A(g,_),e<n.length-1?(p(_,n[e+1],n[e]),j(_,_)):r=!0,N(E,g,_),j(E,E),N(te,n[e-1],b),dt(n[e],E,re),ut(re,tn(te,g),w)?(p(w,w,n[e]),j(y,w),v(x,E,y),j(x,x)):um(E,b,D,T,x,y,dm),A(b,y),A(D,x)),a&&(N(w,n[e],s),j(ne,w));for(let i=0;i<c;i++)if(P(S,x,t[i][0]),P(w,y,t[i][1]),N(S,S,w),j(C,S),u[h++]=C[0],u[h++]=C[1],u[h++]=C[2],N(S,S,n[e]),l[m++]=S[0],l[m++]=S[1],l[m++]=S[2],!r){let e=(i+1)%c;d.push(O+i),d.push(O+c+i),d.push(O+e),d.push(O+e),d.push(O+c+i),d.push(O+c+e);for(let e=0;e<6;e++){let t=d.length-6;f.push(d[t+e]-ie)}}O+=c}let k=n[n.length-1];for(let e=0;e<r.length;e++)P(S,x,r[e][0]),P(w,y,r[e][1]),N(S,S,w),N(S,S,k),l[m++]=S[0],l[m++]=S[1],l[m++]=S[2];let ae=h/3;u[h++]=_[0],u[h++]=_[1],u[h++]=_[2];let oe=O-c;for(let e=0;e<i.length;e++)d.push(i[e][0]>=0?O+i[e][0]:-i[e][0]-1+oe),d.push(i[e][2]>=0?O+i[e][2]:-i[e][2]-1+oe),d.push(i[e][1]>=0?O+i[e][1]:-i[e][1]-1+oe),f.push(ae),f.push(ae),f.push(ae);let se=[[`position`,new L(l,d,3,!0)],[`normal`,new L(u,f,3,!0)]];return new I(e,se)}function am(e,t,n,r,i){let a=rt(t.length*3),o=Array(2*(t.length-1)),s=0,c=0;for(let e=0;e<t.length;e++){for(let n=0;n<3;n++)a[s++]=t[e][n];e>0&&(o[c++]=e-1,o[c++]=e)}let l=[[`position`,new L(a,o,3,!0)]];if(n?.length===t.length&&n[0].length===3){let e=F(n.length*3),r=0;for(let i=0;i<t.length;i++)for(let t=0;t<3;t++)e[r++]=n[i][t];l.push([`normal`,new L(e,o,3,!0)])}if(r&&l.push([`color`,new L(r,ct(r.length/4),4)]),i?.length===t.length){let e=function(e,t){let n=sc(e.length*4),r=e[0],i=e[e.length-1];for(let t=0;t<e.length;t++)n[t*4]=e[t],n[t*4+1]=r,n[t*4+2]=i,n[t*4+3]=1.5;return n}(i,1);l.push([`timeStamps`,new L(e,o,4,!0)])}return new I(e,l,null)}function om(e,t,n,r,i,a=0){let o=Array(18),s=[[-n,a,i/2],[r,a,i/2],[0,t+a,i/2],[-n,a,-i/2],[r,a,-i/2],[0,t+a,-i/2]],c=[0,1,2,3,0,2,2,5,3,1,4,5,5,2,1,1,0,3,3,4,1,4,3,5];for(let e=0;e<6;e++)o[e*3]=s[e][0],o[e*3+1]=s[e][1],o[e*3+2]=s[e][2];return new I(e,[[`position`,new L(o,c,3,!0)]])}function sm(e,t){let n=e.getMutableAttribute(`position`).data;for(let e=0;e<n.length;e+=3){let r=n[e],i=n[e+1],a=n[e+2];ee($,r,i,a),M($,$,t),n[e]=$[0],n[e+1]=$[1],n[e+2]=$[2]}}function cm(e,t=e){let n=e.attributes,r=n.get(`position`).data,i=n.get(`normal`).data;if(i){let e=t.getMutableAttribute(`normal`).data;for(let t=0;t<i.length;t+=3){let n=i[t+1];e[t+1]=-i[t+2],e[t+2]=n}}if(r){let e=t.getMutableAttribute(`position`).data;for(let t=0;t<r.length;t+=3){let n=r[t+1];e[t+1]=-r[t+2],e[t+2]=n}}}function lm(e,t,n,r,i){return Math.abs(_(t,e))>i?!1:(v(n,e,t),j(n,n),v(r,n,e),j(r,r),!0)}function um(e,t,n,r,i,a,o){return lm(e,t,i,a,o)||lm(e,n,i,a,o)||lm(e,r,i,a,o)}var dm=.99619469809,$=o();export{nl as A,au as C,ol as D,nu as E,rc as F,ec as I,ls as L,sc as M,oc as N,dc as O,ac as P,ss as R,su as S,iu as T,sd as _,cp as a,ed as b,tm as c,sp as d,im as f,cd as g,am as h,om as i,al as j,tl as k,lp as l,sm as m,af as n,dp as o,um as p,rm as r,nm as s,cm as t,uf as u,od as v,ru as w,ou as x,nd as y,lo as z};