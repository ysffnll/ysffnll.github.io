import{i as e,n as t,r as n}from"./RoomEnvironment-OXggCNpH.js";import{$n as r,$r as i,$t as a,A as o,An as s,Br as c,C as l,Cr as u,Dr as d,E as f,Fr as p,Ft as m,G as h,Gr as g,Hn as _,In as v,Ir as y,Ja as b,Kn as x,Ln as S,Ma as C,Mn as w,Nr as T,O as E,Qi as D,Rn as ee,St as O,U as k,Un as A,V as j,Wi as te,Wn as M,Wr as N,_a as ne,_n as re,_r as ie,a as ae,ao as oe,ar as se,br as ce,ca as le,ea as ue,fa as de,fn as fe,ft as P,gn as pe,gr as me,in as he,io as F,ir as ge,j as I,ja as L,jr as _e,kr as ve,mn as ye,mr as be,no as R,or as xe,pn as Se,pr as z,qn as Ce,qt as we,ro as B,rr as V,sn as Te,tr as H,ua as Ee,ut as De,wr as Oe,xr as ke}from"./three.core-Dp-eO7LC.js";import{n as Ae,t as je}from"./part-manifest-B4Yofd3J.js";import{i as Me}from"./BufferGeometryUtils-BQUZb3zE.js";import{A as Ne,B as Pe,D as Fe,F as Ie,H as Le,I as Re,L as ze,M as U,N as Be,O as Ve,P as He,R as Ue,V as We,_ as Ge,b as Ke,f as qe,g as Je,j as Ye,k as Xe,m as Ze,z as Qe}from"./catalog-admitted-CGak-H9k.js";import{a as $e,n as et,o as tt,r as nt,s as rt}from"./first-texture-prefetch-DAcN7TZW.js";import{c as it,i as at,s as ot}from"./appearance-versions-D_4jCH7U.js";var st=`jew-studio.polish.v10`,ct=`jew-studio.metal-finish.v10`,W=(e,t,n,r={})=>Object.freeze({clearcoat:e,clearcoatRoughness:t,specular:n,...r}),lt=Math.PI*2,ut=W(1,.045,.55),dt=W(1,.03,.6),ft=Object.freeze({sheen:.55,sheenColor:`#f3efe6`,sheenRoughness:.6}),pt=Object.freeze({"onyx-polished":W(1,.02,.6),"moonstone-cloud":W(1,.035,.6,{milky:Object.freeze({sheen:.7,sheenColor:`#a9c2f2`,sheenRoughness:.32}),translucent:Object.freeze({glow:Object.freeze([1,.98,.95]),schiller:Object.freeze([.15,.26,.52])})}),"amethyst-zoned":dt,"turquoise-matrix":W(.3,.2,.5,{tint:`#f4f7f6`,wave:.014,satin:!0}),"lapis-pyrite":W(.4,.16,.45,{wave:.012,satin:!0}),"garnet-wine":W(1,.03,.7,{gain:Object.freeze([.66,.42,.42]),rim:Object.freeze({sheen:.45,sheenColor:`#b0202a`,sheenRoughness:.45}),attenuation:Object.freeze({color:`#c03040`,distanceScale:.85})}),"tiger-eye-banded":W(1,.04,.6),"pearl-ivory":W(.9,.07,1.35,{gain:Object.freeze([1.03,.985,.93]),pearlCoat:!0,wave:.005,orient:Object.freeze({sheen:.7,sheenColor:`#efd2dc`,sheenRoughness:.5,iridescence:.8,iridescenceIOR:1.45,iridescenceThicknessRange:Object.freeze([250,400])})}),"jade-cloud":W(.8,.08,.5,{milky:ft}),"hematite-steel":W(1,.04,1),"mine-rose-opal":W(.35,.1,1),"mine-opal":W(.8,.05,.7,{milky:ft,translucent:Object.freeze({glow:Object.freeze([1,.97,.96]),schiller:Object.freeze([.05,.07,.06])})}),"mine-white-howlite-v1":W(.7,.08,.6,{milky:ft}),"mine-pyrite":W(.5,.06,1),"coral-red":W(.8,.07,.55),"shell-white":W(.6,.08,.6,{milky:ft}),"nacre-mother-of-pearl":W(.8,.07,.7),"freshwater-pearl-baroque":W(.8,.08,.8),"goldstone-blue":W(1,.04,.7)}),mt=new Set([`larvikite-matte`,`wood-grain`,`oud-wood-grain`,`rudraksha-seed`,`amber-raw`]);function ht(e){return typeof e!=`string`||mt.has(e)?null:Object.hasOwn(pt,e)?pt[e]:ut}var gt=Object.freeze({"gold-warm":Object.freeze({color:`#f2bd52`,roughness:.1}),"silver-polished":Object.freeze({color:`#eef0f2`,roughness:.11}),"copper-warm":Object.freeze({color:`#e8a785`,roughness:.17}),"silver-satin":Object.freeze({color:`#dadde1`,roughness:.32})}),_t=new Set([`stone-body`,`main-stone`,`accent-stone`]);function vt(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);let n=[];for(let e=0;e<4;e++)t=Math.imul(t^t>>>15,2246822507),t=Math.imul(t^t>>>13,3266489909),n.push(((t^t>>>16)>>>0)/4294967296);return n}var yt=Object.freeze({pearl:Object.freeze({lightness:.045,hue:.03,specular:.14,clearcoat:.08}),stone:Object.freeze({lightness:.025,hue:.015,specular:.08,clearcoat:0})});function bt(e,t){if(typeof e!=`string`||!e.length)return null;let n=t===`pearl-ivory`?yt.pearl:yt.stone,[r,i,a,o]=vt(`jew-studio.v10-jitter/`+e).map(e=>2*e-1);return{lightness:1+n.lightness*r,warm:n.hue*i,specular:1+n.specular*a,clearcoat:n.clearcoat*o}}function xt(e,{appearance:t,role:n,variantKey:r}={}){if(!e?.isMeshPhysicalMaterial||!_t.has(n))return!1;let i=ht(t);if(!i)return!1;e.clearcoat=i.pearlCoat||i.satin?i.clearcoat:Math.max(e.clearcoat,i.clearcoat),e.clearcoatRoughness=i.clearcoatRoughness,e.specularIntensity*=i.specular,i.tint&&e.color.multiply(new k(i.tint)),i.gain&&e.color.multiply(new k().setRGB(...i.gain,M)),i.attenuation&&e.transmission>0&&Number.isFinite(e.attenuationDistance)&&(e.attenuationColor.set(i.attenuation.color),e.attenuationDistance*=i.attenuation.distanceScale);let a=bt(r,t);a&&(e.color.multiply(new k().setRGB(a.lightness*(1+a.warm),a.lightness,a.lightness*(1-a.warm),M)),e.specularIntensity*=a.specular,e.clearcoat=Math.min(1,Math.max(0,e.clearcoat+a.clearcoat)),e.userData.studioV10Jitter=a);let o=i.rim??i.milky;o&&(e.sheen=o.sheen,e.sheenColor.set(o.sheenColor),e.sheenRoughness=o.sheenRoughness);let[s,c,l]=vt(`jew-studio.v10-wave/`+(typeof r==`string`?r:t));if(Yt(e,{hole:!0,garnet:t===`garnet-wine`,pearl:t===`pearl-ivory`&&e.userData.studioNacreVersion===`natural-v6`,turquoise:t===`turquoise-matrix`,milky:i.translucent??null,wave:{phase:[s*lt,c*lt,l*lt],amount:i.wave??.008}}),i.orient){let t=i.orient;e.sheen=t.sheen,e.sheenColor.set(t.sheenColor),e.sheenRoughness=t.sheenRoughness,e.iridescence=Math.max(e.iridescence,t.iridescence),e.iridescenceIOR=t.iridescenceIOR,e.iridescenceThicknessRange=[...t.iridescenceThicknessRange]}return e.userData.studioPolish=st,e.userData.studioRequestedAppearanceVersion=`natural-v10`,!0}var St=`jew-studio.natural-v10-shader`,Ct=Object.freeze({garnetGlow:{value:1}});function wt({garnetGlow:e=1}={}){return Ct.garnetGlow.value!==e&&(Ct.garnetGlow.value=e,!0)}var Tt=`#include <opaque_fragment>`,Et=`#include <begin_vertex>`,G=`#include <common>`,Dt=`varying vec3 vV10P;
varying vec3 vV10N;
`,Ot=`uniform vec3 v10HoleCentre;
uniform float v10HoleOn;
`,kt=`
{
  float v10Radial = dot( normalize( vV10P - v10HoleCentre + vec3( 1e-6 ) ), normalize( vV10N ) );
  outgoingLight *= mix( vec3( 1.0 ), mix( vec3( 0.20, 0.17, 0.15 ), vec3( 1.0 ), smoothstep( 0.12, 0.5, v10Radial ) ), v10HoleOn );
}
`,At=`uniform vec3 v10WavePhase;
uniform float v10WaveAmount;
varying vec3 vV10Wave;
`,jt=`
{
  vec3 wD = normalize( position - v10HoleCentre + vec3( 1e-6 ) );
  vec3 wG = vec3( 0.0 );
  const vec3 wA = vec3( 0.83, 0.41, -0.38 ), wB = vec3( -0.27, 0.86, 0.43 ), wC = vec3( 0.48, -0.36, 0.80 ), wE = vec3( -0.71, -0.52, -0.47 );
  wG += 3.1 * cos( 3.1 * dot( wD, wA ) + v10WavePhase.x ) * wA;
  wG += 4.3 * cos( 4.3 * dot( wD, wB ) + v10WavePhase.y ) * wB;
  wG += 5.9 * cos( 5.9 * dot( wD, wC ) + v10WavePhase.z ) * wC * 0.6;
  wG += 7.7 * cos( 7.7 * dot( wD, wE ) + v10WavePhase.x + v10WavePhase.y ) * wE * 0.35;
  wG -= dot( wG, wD ) * wD;
  // normalMatrix carries the inverse model scale: keep only its direction.
  float wL = length( wG );
  vV10Wave = wL > 1e-6 ? normalize( normalMatrix * wG ) * wL * v10WaveAmount * v10HoleOn : vec3( 0.0 );
}
`,Mt=`
#ifdef USE_CLEARCOAT
  clearcoatNormal = normalize( clearcoatNormal + vV10Wave );
#endif
normal = normalize( normal + 0.6 * vV10Wave );
`,Nt=`#include <lights_fragment_begin>`,Pt=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;`,Ft=`
    float gate = smoothstep( 0.22 + 0.24 * uV14Morph.z, 0.78, s.a );
    float width = 0.006 + 0.031 * uV14Morph.y * uV14Morph.y;
    float primary = v14MatrixBranch( abs( s.r - ( 0.45 + 0.07 * s.b ) ), width, fwidth( s.r ) );
    float secondary = v14MatrixBranch( abs( s.g - 0.48 ), width * 0.60, fwidth( s.g ) ) * smoothstep( 0.43, 0.71, s.b );
    float deposit = smoothstep( 0.66, 0.83, s.b ) * smoothstep( 0.54, 0.78, s.r ) * 0.60;
    float matrix = max( max( primary, secondary ) * gate, deposit );
    matrix *= 1.0 - smoothstep( 0.045, 0.13, v14Footprint( vV14Point ) );
    color = mix( color, mix( v14MatrixLow, v14MatrixHigh, s.b ), matrix );
    finish += 0.11 * matrix;
`,It=`
    vec3 tq = vV14Point;
    vec2 tqW = v14Noise( tq * 2.1 + vec3( 4.1, 1.7, 8.3 ) ).rg;
    vec2 tqF = v14Noise( tq * 6.3 + vec3( 2.6, 9.4, 0.7 ) ).rg;
    // Body: robin's-egg blue-green, soft patchy value (5-8%), a few paler nodules.
    color = mix( v10TqLow, v10TqHigh, clamp( 0.52 + 0.36 * ( s.r - 0.5 ) + 0.12 * ( tqF.x - 0.5 ), 0.0, 1.0 ) );
    vec3 tqP = tq * 2.7 + 0.5 * vec3( tqW.x - 0.5, tqW.y - 0.5, tqF.y - 0.5 );
    vec2 tqC = v10Cells( tqP );
    float tqE = tqC.y - tqC.x;
    float tqAA = max( 0.004, 0.6 * fwidth( tqE ) );
    float tqWidth = 0.006 + 0.026 * tqF.y * tqF.y;
    float tqVein = 1.0 - smoothstep( tqWidth, tqWidth + tqAA, tqE );
    // Partly broken webbing: some borders fade out instead of closing every cell.
    tqVein *= smoothstep( 0.36, 0.60, v14Noise( tqP * 0.8 + vec3( 7.3, 3.1, 5.5 ) ).r );
    vec2 tqC2 = v10Cells( tqP * 2.1 + vec3( 3.7, 1.3, 9.1 ) );
    float tqE2 = tqC2.y - tqC2.x, tqAA2 = max( 0.004, 0.6 * fwidth( tqE2 ) );
    float tqFine = ( 1.0 - smoothstep( 0.012, 0.012 + tqAA2, tqE2 ) ) * smoothstep( 0.62, 0.80, tqW.y ) * 0.4;
    float tqStain = ( 1.0 - smoothstep( tqWidth, tqWidth * 4.0 + 0.05, tqE ) ) * 0.10;
    float tqFoot = v14Footprint( vV14Point );
    float matrix = max( tqVein, tqFine ) * ( 1.0 - smoothstep( 0.05, 0.14, tqFoot ) );
    color *= 1.0 - tqStain;
    color = mix( color, mix( v10TqVeinDark, v10TqVeinLight, tqF.x ), 0.62 * matrix );
    finish += 0.16 * matrix;
`,Lt=`vec4 v14SurfaceFromSignals( vec4 s ) {`,Rt=`
vec3 v10CellHash( vec3 p ) {
  p = vec3( dot( p, vec3( 127.1, 311.7, 74.7 ) ), dot( p, vec3( 269.5, 183.3, 246.1 ) ), dot( p, vec3( 113.5, 271.9, 124.6 ) ) );
  return fract( sin( p ) * 43758.5453123 );
}
vec2 v10Cells( vec3 x ) {
  vec3 n = floor( x ), f = fract( x );
  float f1 = 8.0, f2 = 8.0;
  for ( int k = -1; k <= 1; k ++ ) for ( int j = -1; j <= 1; j ++ ) for ( int i = -1; i <= 1; i ++ ) {
    vec3 g = vec3( float( i ), float( j ), float( k ) );
    vec3 r = g + 0.15 + 0.7 * v10CellHash( n + g ) - f;
    float d = dot( r, r );
    if ( d < f1 ) { f2 = f1; f1 = d; } else if ( d < f2 ) f2 = d;
  }
  return vec2( sqrt( f1 ), sqrt( f2 ) );
}
const vec3 v10TqLow = vec3( 0.0600, 0.3800, 0.4300 ), v10TqHigh = vec3( 0.1500, 0.6000, 0.6000 );
const vec3 v10TqVeinDark = vec3( 0.1000, 0.0780, 0.0580 ), v10TqVeinLight = vec3( 0.2000, 0.1600, 0.1200 );
`,zt=`v14Paint = vec4( v14GarnetCherry( cherryDensity )`,Bt=`cherryDensity = mix( 0.58, cherryDensity, 0.4 );
  `,Vt=new WeakMap;function Ht(e){if(!e)return{centre:[0,0,0],on:0};let t=Vt.get(e);if(t)return t;e.boundingBox||e.computeBoundingBox?.();let n=e.boundingBox;if(!n||n.isEmpty?.())t={centre:[0,0,0],on:0};else{let e=[n.max.x-n.min.x,n.max.y-n.min.y,n.max.z-n.min.z],r=Math.min(...e)>0&&Math.max(...e)/Math.min(...e)<=1.3;t={centre:[(n.min.x+n.max.x)/2,(n.min.y+n.max.y)/2,(n.min.z+n.max.z)/2],on:+!!r}}return Vt.set(e,t),t}var Ut=`
{
  vec3 gN = normalize( normal ), gV = isOrthographic ? vec3( 0.0, 0.0, 1.0 ) : normalize( vViewPosition );
  float gRim = 1.0 - clamp( dot( gN, gV ), 0.0, 1.0 );
  vec3 gKey = vec3( 0.0, 1.0, 0.0 );
  #if NUM_DIR_LIGHTS > 0
    float gBest = -1.0;
    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
      if ( dot( directionalLights[ i ].color, vec3( 1.0 ) ) > gBest ) {
        gBest = dot( directionalLights[ i ].color, vec3( 1.0 ) ); gKey = directionalLights[ i ].direction;
      }
    }
    #pragma unroll_loop_end
  #endif
  // Only the screen-side opposite the key glows (not a full ring), deep red
  // rather than orange, and less when the bead is small on screen.
  vec2 gK2 = gKey.xy + vec2( 1e-4 ), gN2 = gN.xy + vec2( 1e-4 );
  float gAway = smoothstep( 0.25, 0.95, -dot( normalize( gN2 ), normalize( gK2 ) ) ) * smoothstep( -0.2, 0.6, -dot( gN, gKey ) );
  float gSmall = 1.0 - smoothstep( 0.05, 0.16, length( fwidth( gN ) ) );
  outgoingLight *= mix( 0.8, 1.0, smoothstep( 0.0, 0.55, gRim ) );
  outgoingLight += vec3( 0.30, 0.022, 0.03 ) * v10GarnetGlow * gAway * smoothstep( 0.3, 0.9, gRim ) * gSmall;
}
`,Wt=`    diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 1.048, 0.985, 1.006 ), smoothstep( 0.2, 0.9, pow( 1.0 - v6Nv, 1.4 ) ) );
    totalEmissiveRadiance += diffuseColor.rgb * 0.14 * smoothstep( 0.35, 1.0, 1.0 - v6Nv );`,Gt=`    {
      float v10T = 1.0 - v6Nv;
      vec3 v10Overtone = mix( vec3( 1.22, 0.93, 1.0 ), vec3( 0.92, 1.10, 0.99 ), smoothstep( 0.5, 0.88, v10T ) );
      diffuseColor.rgb *= mix( vec3( 1.0 ), v10Overtone, smoothstep( 0.10, 0.50, v10T ) );
      // r2e: a deeper, warmer falloff toward the limb gives nacre its depth (not flat porcelain).
      diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 0.50, 0.46, 0.43 ), smoothstep( 0.35, 0.97, v10T ) );
      totalEmissiveRadiance += diffuseColor.rgb * 0.03 * smoothstep( 0.35, 1.0, v10T );
      // r2e lustre: light returned from the layered nacre makes the face of a
      // pearl glow softly, brightest toward the viewer (porcelain stays flat).
      totalEmissiveRadiance += diffuseColor.rgb * vec3( 0.16, 0.15, 0.14 ) * smoothstep( 0.35, 0.95, v6Nv );
      // r3e lustre: a soft bright core (light returned from deep nacre layers),
      // warm, centred on the face; the orient keeps its pink/green shoulders.
      totalEmissiveRadiance += diffuseColor.rgb * vec3( 0.30, 0.27, 0.235 ) * pow( smoothstep( 0.55, 1.0, v6Nv ), 2.0 );
    }`,Kt=`
{
  vec3 mN = normalize( normal ), mV = isOrthographic ? vec3( 0.0, 0.0, 1.0 ) : normalize( vViewPosition );
  float mNv = clamp( dot( mN, mV ), 0.0, 1.0 );
  vec3 mKey = vec3( 0.0, 1.0, 0.0 );
  #if NUM_DIR_LIGHTS > 0
    float mBest = -1.0;
    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
      if ( dot( directionalLights[ i ].color, vec3( 1.0 ) ) > mBest ) {
        mBest = dot( directionalLights[ i ].color, vec3( 1.0 ) ); mKey = directionalLights[ i ].direction;
      }
    }
    #pragma unroll_loop_end
  #endif
  float mThick = smoothstep( 0.15, 0.95, mNv );
  // Inner glow: the body is lit from inside, warm-white at the core.
  outgoingLight += v10MilkyGlow * diffuseColor.rgb * ( 0.10 + 0.32 * mThick * mThick );
  // A translucent limb: cooler and a little lighter than an opaque grey falloff.
  outgoingLight = mix( outgoingLight, outgoingLight * vec3( 0.86, 0.93, 1.06 ) + 0.03 * v10MilkyGlow, ( 1.0 - mThick ) * 0.55 );
  // Adularescence: a soft billow, strongest where the surface turns away from the key.
  float mAway = smoothstep( -0.05, 0.6, -dot( mN, mKey ) );
  float mBillow = smoothstep( 0.35, 0.9, mNv ) * mAway;
  outgoingLight += v10MilkySchiller * mBillow * ( 0.55 + 0.45 * mThick );
}
`,qt=`s.coatRoughness = clamp( 0.07 + 0.01 * ( lamella.y - 0.5 ) + 0.004 * ( finish.y - 0.5 ), 0.06, 0.08 );`,Jt=`s.coatRoughness = clamp( 0.05 + 0.01 * ( lamella.y - 0.5 ) + 0.004 * ( finish.y - 0.5 ), 0.04, 0.06 );`;function Yt(e,{hole:t,garnet:n,pearl:i,turquoise:a=!1,wave:o=null,milky:s=null}){let c=[t&&`hole`,t&&o&&`wave`,n&&`garnet`,i&&`pearl`,a&&`matrix`,s&&`milky`].filter(Boolean);if(!c.length||typeof e.onBeforeCompile!=`function`)return;let l=e.onBeforeCompile,u=e.customProgramCacheKey===r.prototype.customProgramCacheKey,d=u?e.customProgramCacheKey():null,f=u?()=>d:e.customProgramCacheKey.bind(e);e.customProgramCacheKey=()=>`${f()}/${St}/${c.join(`+`)}`;let p=t?{v10HoleCentre:{value:new B},v10HoleOn:{value:0}}:null,m=t&&o?{v10WavePhase:{value:new B(...o.phase)},v10WaveAmount:{value:o.amount}}:null;if(m&&(e.userData.studioV10Wave=m),t){let t=e.onBeforeRender;e.onBeforeRender=function(n,r,i,a,o,s){t?.call(this,n,r,i,a,o,s);let{centre:c,on:l}=Ht(a),u=p.v10HoleCentre.value;(l!==p.v10HoleOn.value||u.x!==c[0]||u.y!==c[1]||u.z!==c[2])&&(u.set(...c),p.v10HoleOn.value=l,e.uniformsNeedUpdate=!0)},e.userData.studioV10HoleUniforms=p}e.onBeforeCompile=(r,o)=>{let c=l.call(e,r,o);if(c===!1)return!1;let u={},d=(e,t)=>e.split(t).length===2,f=r.vertexShader,h=r.fragmentShader;if(t){if(d(f,G)&&d(f,Et)&&d(h,G)&&d(h,Tt)){if(f=f.replace(G,G+`
`+Dt).replace(Et,Et+`
vV10P = position;
vV10N = normal;`),h=h.replace(G,G+`
`+Dt+Ot).replace(Tt,kt+Tt),Object.assign(r.uniforms,p),u.hole=`active`,m){let e=d(h,Nt)?Nt:d(h,Pt)?Pt:null;e?(f=f.replace(G,G+`
`+Ot+At).replace(`vV10N = normal;`,`vV10N = normal;
`+jt),h=h.replace(G,G+`
varying vec3 vV10Wave;
`).replace(e,Mt+e),Object.assign(r.uniforms,m),u.wave=`active`):u.wave=`anchor-mismatch`}}else u.hole=`anchor-mismatch`}return a&&(d(h,Ft)&&d(h,Lt)?(h=h.replace(Ft,It).replace(Lt,Rt+Lt),u.matrix=`active`):u.matrix=`anchor-mismatch`),n&&(d(h,Tt)&&d(h,G)?(h=h.replace(G,G+`
uniform float v10GarnetGlow;
`).replace(Tt,Ut+Tt),r.uniforms.v10GarnetGlow=Ct.garnetGlow,u.garnet=`active`,d(h,zt)?(h=h.replace(zt,Bt+zt),u.garnetBody=`active`):u.garnetBody=`anchor-mismatch`):u.garnet=`anchor-mismatch`),s&&(d(h,Tt)&&d(h,G)?(h=h.replace(G,G+`
uniform vec3 v10MilkyGlow;
uniform vec3 v10MilkySchiller;
`).replace(Tt,Kt+Tt),r.uniforms.v10MilkyGlow={value:new k(...s.glow)},r.uniforms.v10MilkySchiller={value:new k(...s.schiller)},u.milky=`active`):u.milky=`anchor-mismatch`),i&&(d(h,Wt)&&d(h,qt)?(h=h.replace(Wt,Gt).replace(qt,Jt),u.pearl=`active`):u.pearl=`v6:anchor-mismatch`),r.vertexShader=f,r.fragmentShader=h,e.userData.studioV10Shader=u,c}}function Xt(e){return Object.hasOwn(gt,e)?gt[e]:null}Object.freeze({turquoiseMatrix:Ft,garnetCherry:zt});var Zt=Object.freeze({garnet:Ut,milky:Kt,pearlRim:Gt,pearlCoat:Jt}),Qt=`jew-studio.finish.v11`,$t=`jew-studio.metal-finish.v11`,en=`jew-studio.part-finish.v11`,tn=`jew-studio.natural-v11-shader`,K=Object.freeze,nn=K({direct:K([.1,.45])}),rn=K({"onyx-polished":K({direct:K([.08,.3]),gain:K([.55,.55,.58]),coat:K([1,.03])}),"amethyst-zoned":K({direct:K([.1,.45]),coat:K([.8,.085])}),"hematite-steel":K({direct:K([0,0]),coat:K([0,.04]),mirror:K([.17,1.2,0,.5]),f0:K([.225,.222,.245]),table:K([1.7,.4]),polish:K([.018,.62,.38,.45])}),"mine-black-tourmaline":K({direct:K([.1,.4]),coat:K([.9,.07]),striae:.8}),"pearl-ivory":K({direct:K([.08,0]),gain:K([.98,.955,.905]),sceneEnvironment:!0,nacre:K([.14,.5,.16,.8]),glow:.38,orient:K([K([1.19,.88,.97]),K([.91,1.09,.95])]),crease:K([.85,.7]),table:K([1.9,.45]),coatRoughness:.035,native:K({sheen:0,iridescence:0,clearcoat:1})}),"mine-opal":K({direct:K([.1,.4]),coat:K([.8,.17]),through:K([1.25,.82,.56,1]),mottle:K([.07,1.7,.6]),mottleTint:K([.8,.94,1.16]),fire:K([.26,1.9,-.04]),tint:K([.85,.9,.96])}),"mine-rose-opal":K({direct:K([.1,.4]),coat:K([.7,.12]),tint:K([.95,.93,.93]),through:K([1,.78,.76,.16]),mottle:K([.1,2.6,.5]),mottleTint:K([1.1,1.06,1.02]),lobe:K([.05,.3,.7]),lobeTint:K([1,.96,.95])}),"moonstone-cloud":K({direct:K([.15,.3]),coat:K([1,.05]),adular:K([.15,.24,.25,.8]),billow:K([6.2,4.8,.7,.26]),billowTint:K([.24,.46,1]),clear:K([.74,.3,.92]),table:K([1.8,.45]),native:K({sheen:0})}),"garnet-wine":K({direct:K([.1,.4]),coat:K([1,.025]),gain:K([.5,.36,.36]),garnet:K([.44,.012,.021,.34]),pool:K([.7,.4,.26,.1]),attenuation:K({color:`#5a0d16`,distanceScale:.5}),rim:K({sheen:0,sheenColor:`#000000`,sheenRoughness:.5})}),"tiger-eye-banded":K({direct:K([.1,1]),coat:K([.55,.09])}),"jade-cloud":K({direct:K([.1,.4]),through:K([.9,1,.86,.3])}),"mine-malachite-v1":K({direct:K([.1,.45]),bands:K({deep:`#0a4031`,mid:`#1b8460`,light:`#51b58a`,shape:K([.26,5.2,1])})}),"mine-white-howlite-v1":K({direct:K([.1,.4])})});function an(e){return typeof e==`string`&&Object.hasOwn(rn,e)?rn[e]:nn}var on=K({"gold-warm":K({color:`#e9b95e`,roughness:.13}),"silver-polished":K({color:`#f1f0ee`,roughness:.12}),"copper-warm":K({color:`#e8a785`,roughness:.22}),"silver-satin":K({color:`#dadde1`,roughness:.32})});function sn(e){return Object.hasOwn(on,e)?on[e]:null}var cn=K({silver:K({color:`#efeeec`,roughness:.12}),gold:K({color:`#e9b95e`,roughness:.13}),antiqueGold:K({color:`#c8964a`,roughness:.25}),copper:K({color:`#e2a27e`,roughness:.22}),enamel:K({saturation:3.2,maxSaturation:.62,lightness:.74,roughness:.5,clearcoat:1,clearcoatRoughness:.05,charmRoughness:.36})}),ln=e=>.2126*e.r+.7152*e.g+.0722*e.b;function un(e,t){if(!e?.isMeshStandardMaterial||e.map||!e.color)return null;let n=e.color.getHSL({},D);if(e.metalness>=.5){let t=ln(e.color);return t<.06?null:n.s<.18?`silver`:n.h<.085||n.h>.95?`copper`:t<.22?`antiqueGold`:`gold`}return(t===`main-stone`||t===`accent-stone`)&&e.isMeshPhysicalMaterial&&!(e.transmission>0)&&ln(e.color)>.03?`enamel`:null}function dn(e,{role:t,componentId:n,variantKey:r}={}){let i=e?.isMeshStandardMaterial&&!e.map?xn(n,t):null,a=i?i.body:un(e,t);if(!a)return!1;let o=cn[a];if(a===`enamel`){let t=e.color.getHSL({},D);i?e.color.set(i.color):t.s>.08&&e.color.setHSL(t.h,Math.min(o.maxSaturation,t.s*o.saturation),t.l*o.lightness,D),e.metalness=0,e.roughness=o.roughness,e.clearcoat=o.clearcoat,e.clearcoatRoughness=o.clearcoatRoughness,i&&(e.roughness=o.charmRoughness,On(e,r),e.userData.studioCharmFinish=yn)}else e.color.set(o.color),e.metalness=1,e.roughness=o.roughness,e.isMeshPhysicalMaterial&&(e.clearcoat=0),i&&(e.userData.studioCharmFinish=yn),vn(e);return e.userData.studioPartFinish=en,e.userData.studioPartFinishKind=a,!0}var fn=`jew-studio.metal-polish.v11`,pn=K({share:.3,cap:.5,lift:K([.03,.14,2.2]),room:K([.3,.65])}),mn=`material.roughness += geometryRoughness;`,hn=`#include <lights_physical_fragment>`,gn=`vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );`,_n=`#include <lights_fragment_maps>`;function vn(e){if(!e?.isMeshStandardMaterial||e.userData.studioV11MetalPolish)return!1;let t=n.lights_physical_fragment,i=n.lights_fragment_maps;if(typeof t!=`string`||t.split(mn).length!==2||typeof i!=`string`||i.split(gn).length!==2)return!1;let{share:a,cap:o,lift:s,room:c}=pn,l=t.replace(mn,`float v11Bright = 0.0;
#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
	v11Bright = smoothstep( ${c[0].toFixed(3)}, ${c[1].toFixed(3)}, dot( getIBLIrradiance( - normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ) ), vec3( 0.2126, 0.7152, 0.0722 ) ) );
#endif
material.roughness += mix( geometryRoughness, min( geometryRoughness, ${o.toFixed(3)} ) * ${a.toFixed(3)}, v11Bright );`),u=i.replace(gn,`vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
		{
			float v11Small = v11Bright * smoothstep( ${s[0].toFixed(3)}, ${s[1].toFixed(3)}, geometryRoughness );
			float v11Level = dot( iblRadiance, vec3( 0.2126, 0.7152, 0.0722 ) );
			iblRadiance *= mix( 1.0, ${s[2].toFixed(3)}, v11Small * smoothstep( 0.035, 0.12, v11Level ) * ( 1.0 - smoothstep( 0.35, 1.2, v11Level ) ) );
		}`),d=e.onBeforeCompile,f=e.customProgramCacheKey===r.prototype.customProgramCacheKey,p=f?e.customProgramCacheKey():null,m=f?()=>p:e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>`${m()}/${tn}/metal-footprint`,e.onBeforeCompile=(t,n)=>{let r=d.call(e,t,n);return r===!1?!1:t.fragmentShader.split(hn).length!==2||t.fragmentShader.split(_n).length!==2?(e.userData.studioV11MetalPolish=`anchor-mismatch`,r):(t.fragmentShader=t.fragmentShader.replace(hn,l).replace(_n,u),e.userData.studioV11MetalPolish=`active`,r)},e.userData.studioV11MetalPolish=`uncompiled`,e.userData.studioMetalPolish=fn,!0}var yn=`jew-studio.charm-finish.v11`,bn=Ae;function xn(e,t){return t===`main-stone`&&typeof e==`string`&&Object.hasOwn(bn,e)?bn[e]:null}var Sn=K([.5,.06,7]),Cn=new WeakMap;function wn(e){let t=e?Cn.get(e):null;if(t)return t;e&&!e.boundingBox&&e.computeBoundingBox?.();let n=e?.boundingBox;if(!n||n.isEmpty?.())t={centre:[0,0,0],inverse:1};else{let e=Math.max(n.max.x-n.min.x,n.max.y-n.min.y,n.max.z-n.min.z);t={centre:[(n.min.x+n.max.x)/2,(n.min.y+n.max.y)/2,(n.min.z+n.max.z)/2],inverse:e>0?1/e:1}}return e&&Cn.set(e,t),t}var Tn=`#include <clearcoat_normal_fragment_maps>`,En=`#include <begin_vertex>`,Dn=`
#ifdef USE_CLEARCOAT
{
  vec3 wL = ( vV11E - v11EnamelCentre ) * v11Enamel.x;
  vec3 wG = wL * v11Enamel.y + v11Enamel.z * vec3( sin( v11Enamel.w * ( wL.y + 0.7 * wL.z ) + v11EnamelSeed.x ), sin( v11Enamel.w * ( wL.z + 0.8 * wL.x ) + v11EnamelSeed.y ), sin( v11Enamel.w * ( wL.x + 0.6 * wL.y ) + v11EnamelSeed.z ) );
  // normalMatrix carries the part's display scale: keep the direction, restore the length.
  vec3 wT = normalMatrix * wG;
  wT *= length( wG ) / max( length( wT ), 1e-6 );
  wT -= clearcoatNormal * dot( wT, clearcoatNormal );
  clearcoatNormal = normalize( clearcoatNormal + wT );
}
#endif
`;function On(e,t){if(!e?.isMeshPhysicalMaterial||e.userData.studioV11EnamelCoat)return!1;let[n,i,a]=Sn,o=Nn(`jew-studio.v11-enamel/`+(typeof t==`string`&&t.length?t:`enamel`)),s={v11Enamel:{value:new F(1,n,i,a)},v11EnamelCentre:{value:new B},v11EnamelSeed:{value:new B(...o.map(e=>e*6.2832))}},c=e.onBeforeRender;e.onBeforeRender=function(t,n,r,i,a,o){c?.call(this,t,n,r,i,a,o);let{centre:l,inverse:u}=wn(i),d=s.v11EnamelCentre.value;(s.v11Enamel.value.x!==u||d.x!==l[0]||d.y!==l[1]||d.z!==l[2])&&(d.set(...l),s.v11Enamel.value.x=u,e.uniformsNeedUpdate=!0)};let l=e.onBeforeCompile,u=e.customProgramCacheKey===r.prototype.customProgramCacheKey,d=u?e.customProgramCacheKey():null,f=u?()=>d:e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>`${f()}/${tn}/enamel-coat`,e.onBeforeCompile=(t,n)=>{let r=l.call(e,t,n);if(r===!1)return!1;let i=(e,t)=>e.split(t).length===2;return!i(t.fragmentShader,Tn)||!i(t.fragmentShader,Fn)||!i(t.vertexShader,En)||!i(t.vertexShader,Fn)?(e.userData.studioV11EnamelCoat=`anchor-mismatch`,r):(t.vertexShader=t.vertexShader.replace(Fn,Fn+`
varying vec3 vV11E;`).replace(En,En+`
vV11E = position;`),t.fragmentShader=t.fragmentShader.replace(Fn,Fn+`
varying vec3 vV11E;
uniform vec4 v11Enamel;
uniform vec3 v11EnamelCentre;
uniform vec3 v11EnamelSeed;`+(t.fragmentShader.includes(`uniform mat3 normalMatrix;`)?``:`
uniform mat3 normalMatrix;`)).replace(Tn,Tn+Dn),Object.assign(t.uniforms,s),e.userData.studioV11EnamelCoat=`active`,r)},e.userData.studioV11EnamelCoat=`uncompiled`,e.userData.studioV11EnamelUniforms=s,!0}var kn=`jew-studio.bead-finish.v11`,An=je,jn=K({"stock-deneme1-r1":K({color:[.043,.047,.052],roughness:.5})});function Mn(e,t){if(typeof t==`string`&&Object.hasOwn(jn,t)&&e?.isMeshStandardMaterial&&!e.map){let n=jn[t];return e.color.setRGB(...n.color,M),e.roughness=n.roughness,e.userData.studioBeadFinish=kn,!0}if(typeof t!=`string`||!Object.hasOwn(An,t)||!e?.isMeshStandardMaterial||!e.map)return!1;let n=An[t];return e.color.multiply(new k(n.tint)),e.normalMap&&e.normalScale.multiplyScalar(n.normalScale),e.roughness=Math.min(1,e.roughness*n.roughness),e.userData.studioBeadFinish=kn,!0}function Nn(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);let n=[];for(let e=0;e<3;e++)t=Math.imul(t^t>>>15,2246822507),t=Math.imul(t^t>>>13,3266489909),n.push(((t^t>>>16)>>>0)/4294967296);return n}var Pn=`vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;`,Fn=`#include <common>`,In=`
uniform vec4 v11Direct;
uniform vec4 v11Lobe;
uniform vec3 v11LobeTint;
uniform vec4 v11Through;
uniform vec4 v11Mottle;
uniform vec3 v11MottleTint;
uniform vec4 v11Fx;
uniform vec4 v11Garnet;
uniform vec3 v11Seed;
uniform vec4 v11A;
uniform vec4 v11B;
uniform vec4 v11C;
uniform vec4 v11D;
float v11Hash( vec3 p ) { p = fract( p * vec3( 0.1031, 0.1030, 0.0973 ) ); p += dot( p, p.yzx + 33.33 ); return fract( ( p.x + p.y ) * p.z ); }
vec3 v11Hash3( vec3 p ) { return vec3( v11Hash( p ), v11Hash( p + 17.17 ), v11Hash( p + 41.3 ) ); }
float v11Noise( vec3 p ) {
  vec3 i = floor( p ), u = fract( p ); u = u * u * ( 3.0 - 2.0 * u );
  return mix( mix( mix( v11Hash( i ), v11Hash( i + vec3( 1.0, 0.0, 0.0 ) ), u.x ), mix( v11Hash( i + vec3( 0.0, 1.0, 0.0 ) ), v11Hash( i + vec3( 1.0, 1.0, 0.0 ) ), u.x ), u.y ),
    mix( mix( v11Hash( i + vec3( 0.0, 0.0, 1.0 ) ), v11Hash( i + vec3( 1.0, 0.0, 1.0 ) ), u.x ), mix( v11Hash( i + vec3( 0.0, 1.0, 1.0 ) ), v11Hash( i + 1.0 ), u.x ), u.y ), u.z );
}
`,Ln=e=>`
{
  vec3 eN = normalize( normal );
  vec3 eV = isOrthographic ? vec3( 0.0, 0.0, 1.0 ) : normalize( vViewPosition );
  float eNv = clamp( dot( eN, eV ), 0.0, 1.0 );
  ${e?`vec3 eD = normalize( vV10P - v10HoleCentre + vec3( 1e-6 ) );`:``}
  // Windows, not dots: the punctual key and fill keep their diffuse light.
  #ifdef USE_CLEARCOAT
    clearcoatSpecularDirect *= v11Direct.x;
  #endif
  reflectedLight.directSpecular *= v11Direct.y;
  vec3 eKey = vec3( 0.0, 1.0, 0.0 ), eKeyColor = vec3( 0.0 ), eBack = vec3( 0.0 );
  #if NUM_DIR_LIGHTS > 0
    float eBest = -1.0;
    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
      eBack += directionalLights[ i ].color * clamp( 0.3 - 0.7 * dot( eN, directionalLights[ i ].direction ), 0.0, 1.0 );
      if ( dot( directionalLights[ i ].color, vec3( 1.0 ) ) > eBest ) {
        eBest = dot( directionalLights[ i ].color, vec3( 1.0 ) ); eKey = directionalLights[ i ].direction; eKeyColor = directionalLights[ i ].color;
      }
    }
    #pragma unroll_loop_end
  #endif
  #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
    eBack += getIBLIrradiance( - eN );
  #endif
  eBack *= RECIPROCAL_PI;
`,Rn={mottle:`
  {
    vec3 mP = eD * v11Mottle.y + v11Seed * 7.0;
    float mA = v11Noise( mP );
    float mB = v11Noise( mP * 2.6 + vec3( mA * 1.7 ) + 3.1 );
    float mCloud = smoothstep( 0.28, 0.78, 0.6 * mA + 0.4 * mB );
    float mVeil = smoothstep( 0.55, 0.9, v11Noise( mP * 0.9 + 9.4 ) );
    vec3 mAlbedo = ( 1.0 + v11Mottle.x * ( 2.0 * mCloud - 1.0 ) ) * mix( vec3( 1.0 ), v11MottleTint, v11Mottle.z * mVeil );
    reflectedLight.directDiffuse *= mAlbedo; reflectedLight.indirectDiffuse *= mAlbedo;
  }`,through:`
  reflectedLight.indirectDiffuse += diffuseColor.rgb * v11Through.rgb * eBack * v11Through.a * mix( 0.6, 1.9, pow( 1.0 - eNv, 1.5 ) );`,lobe:`
  #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
    {
      vec3 lR = getIBLRadiance( eV, eN, v11Lobe.y );
      // Optional mirror contrast (v11Lobe.w): dim rooms stay dark, windows stay bright.
      lR *= mix( 1.0, 0.3 + 0.7 * smoothstep( 0.1, 1.1, dot( lR, vec3( 0.333 ) ) ), v11Lobe.w );
      reflectedLight.indirectSpecular += lR * v11LobeTint * v11Lobe.x * mix( 1.0, 0.3 + 0.7 * pow( 1.0 - eNv, 3.0 ), v11Lobe.z );
    }
  #endif`,fire:`
  {
    // Broad, soft patches of pastel colour floating in the body; they drift and
    // change hue as the bead turns (the pattern reads the view-space normal).
    vec3 fP = eD * v11Fx.y + v11Seed * 5.0;
    float fField = v11Noise( fP + 0.9 * eN + 2.7 );
    float fMask = smoothstep( 0.5 - v11Fx.w, 0.72 - v11Fx.w, fField ) * smoothstep( 0.05, 0.45, eNv );
    // One colour per patch (the hue field is slower than the patches): never a rainbow film.
    float fHueAt = v11Noise( fP * 0.45 + 0.4 * eN + 13.0 ) + 0.2 * dot( eN, eV );
    vec3 fHue = 0.5 + 0.5 * cos( 6.2832 * ( fHueAt * 1.6 + vec3( 0.58, 0.25, 0.0 ) ) );
    float fK = fMask * v11Fx.x;
    vec3 fTint = mix( vec3( 1.0 ), 0.72 + 0.5 * fHue, min( fK * 0.6, 0.92 ) );
    reflectedLight.directDiffuse *= fTint; reflectedLight.indirectDiffuse *= fTint;
    reflectedLight.indirectDiffuse += fHue * fK * 0.1 * dot( reflectedLight.directDiffuse + reflectedLight.indirectDiffuse, vec3( 0.333 ) );
  }`,striae:`
  {
    // Coarse lengthwise ridges of uneven width that start and stop, with a dull
    // cast between glossy bands (schorl is never as clean as onyx).
    vec2 sR = normalize( eD.xz + vec2( 1e-5 ) );
    float sBreak = v11Noise( vec3( sR * 5.0, eD.y * 3.2 ) + v11Seed * 9.0 );
    float sS = 0.65 * v11Noise( vec3( sR * 8.0, eD.y * 0.5 ) + v11Seed * 3.0 ) + 0.35 * v11Noise( vec3( sR * 24.0, eD.y * 0.9 ) + v11Seed * 5.0 );
    float sK = v11Fx.z * smoothstep( 0.40, 0.62, sS ) * smoothstep( 0.25, 0.6, sBreak ) * ( 1.0 - smoothstep( 0.8, 0.98, abs( eD.y ) ) );
    #ifdef USE_CLEARCOAT
      clearcoatSpecularIndirect *= 1.0 - 0.9 * sK;
    #endif
    reflectedLight.indirectSpecular *= 1.0 - 0.6 * sK;
    vec3 sLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
    reflectedLight.indirectDiffuse += vec3( 0.022, 0.021, 0.024 ) * sK * ( 0.2 + dot( eBack, vec3( 0.333 ) ) + 4.0 * dot( sLight, vec3( 0.333 ) ) );
  }`,garnet:`
  {
    // The pool sits inside the disc of the bead (view-space normal = position on the disc),
    // opposite the key, elongated along the far wall; every bead carries it a little differently.
    vec2 gK = normalize( eKey.xy + vec2( 1e-4 ) );
    vec2 gD = eN.xy + gK * ( v11A.y + 0.1 * ( v11Seed.x - 0.5 ) ) - 0.1 * ( v11Seed.yz - 0.5 );
    float gAlong = dot( gD, vec2( - gK.y, gK.x ) ), gAcross = dot( gD, gK );
    float gPool = exp( - ( gAlong * gAlong / v11A.z + gAcross * gAcross / v11A.w ) );
    // Set in from the outline: gone by ~.95 of the radius, so it never draws the edge.
    gPool *= 1.0 - smoothstep( 0.45, 0.9, 1.0 - eNv * eNv );
    gPool *= 0.6 + 0.8 * v11Noise( eN * 1.7 + v11Seed * 9.0 );
    // Fed by the key through the stone and by what the table sends up behind it.
    vec3 gTable = vec3( 0.0 );
    #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
      gTable = getIBLIrradiance( - normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz ) ) * RECIPROCAL_PI;
    #endif
    reflectedLight.indirectDiffuse += v11Garnet.rgb * ( eKeyColor * RECIPROCAL_PI * v11Garnet.a + gTable * v11A.x ) * gPool;
    reflectedLight.indirectDiffuse += v11Garnet.rgb * eBack * 0.05;
  }`},zn=`
vec3 v11Env( vec3 d, float rough ) {
  #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
    return getIBLRadiance( d, d, rough );
  #else
    return vec3( 0.0 );
  #endif
}
// The room along ray r from point p (bead centre at the origin, radius 1), with
// the table: lifted to the visible sweep (table.x) and carrying the strand's
// cast shadow (a band along the strand, pushed away from the key) and the
// contact crease (table.y).
vec3 v11Room( vec3 p, vec3 r, float rough, vec3 up, vec3 axis, vec3 key, vec2 table, float isRound ) {
  vec3 L = v11Env( r, rough );
  float down = - dot( r, up );
  if ( down > 0.0 ) {
    vec3 h = p + r * ( ( 1.0 + dot( p, up ) ) / max( down, 1e-3 ) ) + up;
    vec3 rel = h + ( key - up * dot( key, up ) ) / max( dot( key, up ), 0.25 );
    vec3 along = normalize( axis - up * dot( axis, up ) + vec3( 1e-4 ) );
    float shadow = 1.0 - smoothstep( 0.7, 1.3 + 2.0 * rough, length( rel - along * dot( rel, along ) ) );
    float contact = 1.0 - smoothstep( 0.1, 0.6, length( h ) );
    L *= mix( 1.0, table.x * mix( 1.0, table.y, max( shadow, contact ) * isRound ), smoothstep( 0.0, 0.12 + 0.4 * rough, down ) );
  }
  return L;
}
// near.x: softness of the neighbour's outline, near.y: how dark the gap between two touching beads is.
vec3 v11Around( vec3 p, vec3 r, float rough, vec3 up, vec3 axis, vec3 key, vec3 tint, vec3 body, vec2 table, vec2 near, float isRound ) {
  vec3 L = v11Room( p, r, rough, up, axis, key, table, isRound );
  vec3 c = ( dot( r, axis ) >= 0.0 ? 2.03 : -2.03 ) * axis, oc = p - c;
  float b = dot( oc, r ), disc = b * b - dot( oc, oc ) + 1.0;
  if ( isRound > 0.5 && b < 0.0 && disc > 0.0 ) {
    float t = - b - sqrt( disc );
    vec3 hn = normalize( p + r * t - c );
    // The neighbour as a bead of the same stone: its mirror image of the room and its lit body.
    float nv = clamp( - dot( r, hn ), 0.0, 1.0 );
    vec3 Ln = v11Room( hn, reflect( r, hn ), max( rough, 0.08 ), up, axis, key, table, 1.0 ) * ( tint + ( 1.0 - tint ) * pow( 1.0 - nv, 5.0 ) );
    #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
      Ln += body * getIBLIrradiance( hn ) * RECIPROCAL_PI;
    #endif
    Ln *= mix( near.y, 1.0, smoothstep( 0.0, 0.6, t ) );
    L = mix( L, Ln, smoothstep( 0.0, near.x, disc ) );
  }
  return L;
}
// Shade from the two neighbouring beads on a diffuse body (analytic sphere occluder).
float v11Crease( vec3 p, vec3 n, vec3 axis ) {
  vec3 c1 = 2.03 * axis - p, c2 = - 2.03 * axis - p;
  return clamp( max( dot( n, c1 ), 0.0 ) / pow( dot( c1, c1 ), 1.5 ) + max( dot( n, c2 ), 0.0 ) / pow( dot( c2, c2 ), 1.5 ), 0.0, 1.0 );
}
// Hand polish is never optically flat: a slow unevenness fixed to the bead (bead space).
vec3 v11Grain( vec3 d, vec3 seed ) {
  vec3 g = vec3( sin( dot( d, vec3( 11.3, 7.1, -5.3 ) ) + seed.x * 6.283 ), sin( dot( d, vec3( -6.7, 12.9, 8.3 ) ) + seed.y * 6.283 ), sin( dot( d, vec3( 9.1, -4.7, 13.7 ) ) + seed.z * 6.283 ) );
  g += 0.5 * vec3( sin( dot( d, vec3( 27.1, -19.3, 23.9 ) ) + seed.z * 9.0 ), sin( dot( d, vec3( 21.7, 25.3, -17.9 ) ) + seed.x * 9.0 ), sin( dot( d, vec3( -23.3, 18.7, 26.1 ) ) + seed.y * 9.0 ) );
  return g;
}
`,Bn=`
    mat3 lRot = mat3( normalize( normalMatrix[ 0 ] ), normalize( normalMatrix[ 1 ] ), normalize( normalMatrix[ 2 ] ) );
    vec3 lAxis = lRot[ 1 ];
    vec3 lUp = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz );
    vec3 lP = normalize( lRot * eD );
    vec3 lGrain = lRot * v11Grain( eD, v11Seed );
    float lT = 1.0 - eNv;`;Object.assign(Rn,{mirror:`
  {${Bn}
    vec3 hN = normalize( eN + lGrain * v11C.x );
    vec3 hR = reflect( - eV, hN );
    vec3 hF0 = v11B.rgb * ( 0.84 + 0.32 * v11Seed.x );
    vec3 hF = hF0 + ( 1.0 - hF0 ) * pow( lT, 5.0 );
    vec3 hSharp = v11Around( lP, hR, v11A.x * ( 0.75 + 0.6 * v11Seed.y ), lUp, lAxis, eKey, hF0 * v11A.y, vec3( 0.0 ), v11D.zw, v11C.zw, v10HoleOn );
    vec3 hHaze = v11Env( hR, v11C.y ) * smoothstep( -0.3, 0.35, dot( hR, lUp ) );
    reflectedLight.directDiffuse = vec3( 0.0 ); reflectedLight.indirectDiffuse = vec3( 0.0 );
    reflectedLight.directSpecular *= v11A.z;
    reflectedLight.indirectSpecular = ( hSharp + hHaze * v11A.w ) * hF;
  }`,nacre:`
  {${Bn}
    vec3 nN = normalize( eN + lGrain * 0.01 );
    vec3 nR = reflect( - eV, nN );
    float nLit = 0.75 + 0.25 * clamp( dot( eN, eKey ), 0.0, 1.0 );
    // The orient slides over the surface: viewing angle plus a slow drift fixed to the bead.
    float nU = lT + 0.26 * ( v11Noise( eD * 2.1 + v11Seed * 5.0 ) - 0.5 );
    float nStrength = ( 0.65 + 0.7 * v11Seed.y ) * nLit;
    vec3 nOrient = mix( vec3( 1.0 ), v11B.rgb, smoothstep( 0.05, 0.45, nU ) * ( 1.0 - smoothstep( 0.45, 0.8, nU ) ) * nStrength );
    nOrient = mix( nOrient, v11C.rgb, smoothstep( 0.56, 0.88, nU ) * nStrength );
    vec3 nBody = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
    // Light that crossed the nacre: a warm rose lift on the shadow side and the limb.
    nBody += diffuseColor.rgb * vec3( 1.0, 0.82, 0.76 ) * eBack * v11A.w * ( 1.0 + 0.6 * lT );
    nBody *= ( 1.0 - v11D.x * v10HoleOn * v11Crease( lP, eN, lAxis ) ) * mix( vec3( 1.0 ), nOrient, v11D.y );
    vec3 nSoft = v11Env( reflect( - eV, eN ), v11A.y );
    float nLayer = v11A.x * ( 0.8 + 0.4 * v11Seed.x );
    vec3 nMirror = v11Around( lP, nR, v11A.z, lUp, lAxis, eKey, vec3( nLayer ), diffuseColor.rgb * 0.85, v11D.zw, vec2( 0.25, 0.4 ), v10HoleOn );
    float nF = nLayer + ( 1.0 - nLayer ) * 0.18 * pow( lT, 4.0 );
    reflectedLight.directDiffuse = nBody * ( 1.0 - nF ); reflectedLight.indirectDiffuse = vec3( 0.0 );
    vec3 nCream = mix( vec3( 1.0 ), diffuseColor.rgb / max( max( diffuseColor.r, diffuseColor.g ), max( diffuseColor.b, 1e-3 ) ), 0.85 );
    reflectedLight.indirectSpecular = ( nMirror * nOrient * nF + nSoft * v11B.w * nOrient ) * nCream;
    #ifdef USE_CLEARCOAT
      vec3 nTop = normalize( eN + lGrain * 0.012 );
      clearcoatSpecularIndirect = v11Env( reflect( - eV, nTop ), v11C.w ) * ( 0.06 + 0.94 * pow( 1.0 - clamp( dot( nTop, eV ), 0.0, 1.0 ), 5.0 ) );
    #endif
  }`,adular:`
  {${Bn}
    mat3 aObject = transpose( lRot );
    vec3 aIn = refract( - eV, eN, 0.658 );
    vec3 aInO = aObject * aIn;
    // The layers' normal (bead space): a few thin veils lie along the layers, seen at depth.
    vec3 aPl = normalize( v11Seed * 2.0 - 1.0 + vec3( 0.0, 0.0, 1e-3 ) );
    vec3 aQ = eD + aInO * 0.35;
    float aAlong = dot( aQ, aPl );
    vec3 aFlat = aQ - aAlong * aPl;
    float aVeil = 0.6 * v11Noise( aFlat * 1.3 + aPl * ( aAlong * 5.0 ) + v11Seed * 7.0 ) + 0.4 * v11Noise( aFlat * 2.6 + aPl * ( aAlong * 13.0 ) + v11Seed * 3.0 );
    float aWisp = smoothstep( 0.5, 0.82, aVeil ) * smoothstep( 0.35, 0.65, v11Noise( aQ * 0.9 + v11Seed * 13.0 ) );
    float aDepth = smoothstep( 0.0, 0.9, eNv );
    float aClear = 0.8 + 0.4 * v11Seed.y;
    // Clear and milky zones, and a rim that passes light instead of closing in a grey ring.
    float aMilk = 0.65 + 0.7 * v11Noise( aQ * 1.1 + v11Seed * 17.0 );
    // The body loses most of its own (pale blue) pigment: what colours a moonstone is the billow.
    vec3 aLit = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
    aLit = mix( aLit, vec3( dot( aLit, vec3( 0.3, 0.55, 0.15 ) ) ), v11D.y );
    vec3 aBody = aLit * v11A.x * aMilk * ( 1.0 + v11B.z * aWisp ) / aClear * vec3( 0.99, 1.0, 1.02 );
    aBody += mix( diffuseColor.rgb, vec3( dot( diffuseColor.rgb, vec3( 0.333 ) ) ), v11D.y ) * eBack * v11A.y * aClear * mix( 1.25, 0.8, aDepth ) * vec3( 1.05, 1.0, 0.93 );
    // E6a: seen THROUGH. The refracted view ray crosses the bead (unit sphere), leaves on the far
    // side and meets the table and the room; the milk blurs it and the clearer beads pass more.
    // The deeper the ray runs, the more the body swallows: a smoky core inside a lighter limb. On
    // flat forms (a rondelle) the sphere's chord does not hold: the depth follows how squarely the surface faces
    // the viewer, and what the milk scatters back dims with it, so the ring has a core instead of one pale tone.
    float aForm = 1.0 - v10HoleOn, aSlab = aForm * aDepth;
    aBody *= 1.0 - 0.45 * aSlab;
    float aChord = max( - 2.0 * dot( aIn, lP ), 0.0 );
    vec3 aExit = normalize( lP + aIn * aChord );
    vec3 aOut = refract( aIn, - aExit, 1.52 );
    aOut = dot( aOut, aOut ) > 0.5 ? aOut : reflect( aIn, - aExit );
    vec3 aSeen = v11Room( aExit, aOut, 0.68, lUp, lAxis, eKey, v11D.zw, v10HoleOn ) * aClear * ( 1.3 - 0.45 * aMilk ) * exp( - mix( 1.6 + 3.0 * aSlab, aChord, v10HoleOn ) * vec3( 0.28, 0.27, 0.25 ) );
    // Light that crossed the bead gathers low on the side away from the key (a soft bright zone inside).
    vec2 aKs = normalize( eKey.xy + vec2( 1e-4 ) );
    vec2 aPd = eN.xy + aKs * ( 0.46 + 0.1 * ( v11Seed.x - 0.5 ) );
    float aPool = exp( - dot( aPd, aPd ) / 0.16 ) * ( 1.0 - smoothstep( 0.5, 0.95, 1.0 - eNv * eNv ) );
    aSeen += eKeyColor * RECIPROCAL_PI * 0.55 * aPool * aClear;
    // The drill channel with its thread lies inside, along the bead's axis: a soft darker line at depth.
    vec3 aBo = lP - lAxis * dot( lP, lAxis ), aBd = aIn - lAxis * dot( aIn, lAxis );
    float aBt = clamp( - dot( aBo, aBd ) / max( dot( aBd, aBd ), 1e-4 ), 0.0, aChord );
    float aBore = ( 1.0 - smoothstep( 0.05, 0.13, length( aBo + aBd * aBt ) ) ) * v10HoleOn * exp( - 0.9 * aBt ) * ( 0.45 + 0.9 * v11Noise( ( lP + aIn * aBt ) * 2.3 + v11Seed * 19.0 ) );
    aBody += aSeen * v11C.w * vec3( 0.98, 0.99, 1.0 );
    // A drilled channel is frosted: it scatters a little light around the darker thread.
    float aThread = ( 1.0 - smoothstep( 0.02, 0.06, length( aBo + aBd * aBt ) ) ) * v10HoleOn * exp( - 0.9 * aBt );
    aBody = aBody * ( 1.0 - v11D.x * aThread * aBore ) + aLit * 0.3 * v11D.x * aBore * ( 1.0 - aThread );
    // Adularescence: the key light returned by the layers. Every bead's layers lie its own way
    // (aPl, leaned toward the viewer-key half-way direction) and the billow sits where they send
    // the light back along the inner view ray, so it slides as the bead, the light or the viewer
    // move; blue where faint, white where strongest.
    vec3 aPlane = normalize( lRot * aPl + 2.4 * normalize( eV + eKey ) );
    vec3 aBack = reflect( aIn, aPlane );
    float aSpot = pow( clamp( dot( aBack, eKey ), 0.0, 1.0 ), v11B.y );
    float aBillow = 0.55 + 0.9 * v11Noise( ( eD + aInO * 0.45 ) * 1.2 + v11Seed * 11.0 );
    // E6a: the billow floats on ONE side of the bead (toward the key, each bead a little elsewhere),
    // about a third of the disc; the rest of the body stays colourless. On flat forms it is weaker (it does not
    // bleach the core) and also follows the place on the ring, so it does not run along the whole band.
    vec2 aWd = eN.xy + 0.5 * aForm * ( lP.xy - eN.xy ) - aKs * ( 0.34 + 0.12 * ( v11Seed.y - 0.5 ) ) - 0.3 * ( v11Seed.zx - 0.5 );
    float aSide = exp( - dot( aWd, aWd ) / 0.24 );
    float aK = v11B.x * ( 1.0 - 0.32 * aForm ) * aSpot * aDepth * aBillow * ( 0.75 + 0.5 * v11Seed.x ) * aSide;
    vec3 aGlow = 0.8 * ( 1.0 - exp( - ( eKeyColor * RECIPROCAL_PI + v11Env( aBack, 0.5 ) ) * aK ) );
    aBody += aGlow * mix( v11C.rgb, vec3( 0.8, 0.9, 1.0 ), clamp( dot( aGlow, vec3( 0.333 ) ) * v11B.w, 0.0, 1.0 ) );
    aBody *= ( 1.0 - v11A.w * v10HoleOn * v11Crease( lP, eN, lAxis ) ) * ( 1.0 + 0.25 * pow( lT, 3.0 ) );
    reflectedLight.directDiffuse = aBody; reflectedLight.indirectDiffuse = vec3( 0.0 );
    reflectedLight.directSpecular *= v11A.z; reflectedLight.indirectSpecular *= v11A.z;
  }`});var Vn=[`mirror`,`nacre`,`adular`],Hn=`color=mix(color,uMBMinor,clamp(fine*.13+.09*shellNoise.g,0.,.22));`,Un=`
    {
      // The boundaries wander a little (the shells are never ruled).
      float bN = phase / 6.2831853 + 0.42 * ( shellNoise.r - 0.5 ) + 0.3 * ( mbNoise( q * 4.6 + vec3( 5.0, 2.0, 9.0 ) ).g - 0.5 );
      float bW = fwidth( bN );
      // Where the fine lines gather: a slow field along the shells, its own on every bead.
      float bGroup = smoothstep( 0.3, 0.72, 0.5 + 0.5 * sin( 6.2831853 * ( bN * 0.19 + 0.8 * shellNoise.b + uMBMorph.x ) ) );
      float bBroad = 0.5 + 0.5 * sin( 6.2831853 * ( bN * 0.36 + 0.55 * shellNoise.g + uMBMorph.y ) );
      float bSoft = v11B.w + 1.3 * bW;
      float bLine = smoothstep( 0.5 - bSoft, 0.5 + bSoft, 0.5 + 0.5 * sin( 6.2831853 * bN * 1.4 + 2.4 * shellNoise.r ) );
      float bHairFade = 1.0 - smoothstep( 0.1, 0.28, bW * v11C.w );
      float bHair = ( 0.5 + 0.5 * sin( 6.2831853 * bN * v11C.w + 5.0 * shellNoise.g ) ) * bHairFade;
      float bT = clamp( 0.22 + 0.6 * bBroad + ( bLine - 0.5 ) * mix( 0.16, 0.6, bGroup ) + ( bHair - 0.5 * bHairFade ) * 0.26 * bGroup * v11A.w, 0.0, 1.0 );
      color = mix( v11A.rgb, v11B.rgb, smoothstep( 0.1, 0.5, bT ) );
      color = mix( color, v11C.rgb, smoothstep( 0.55, 0.95, bT ) );
      surfaceGrain = bT;
    }`,Wn=e=>`s.coatRoughness = clamp( ${e.toFixed(4)} + 0.012 * ( lamella.y - 0.5 ) + 0.004 * ( finish.y - 0.5 ), ${(e-.012).toFixed(4)}, ${(e+.012).toFixed(4)} );`;function Gn(e){let t=(...e)=>({value:new F(...e)}),n=e.table??[1,1];if(e.mirror)return{v11A:t(...e.mirror),v11B:t(...e.f0,0),v11C:t(...e.polish),v11D:t(0,0,...n)};if(e.nacre)return{v11A:t(...e.nacre),v11B:t(...e.orient[0],e.glow),v11C:t(...e.orient[1],e.coatRoughness),v11D:t(...e.crease,...n)};if(e.adular)return{v11A:t(...e.adular),v11B:t(...e.billow),v11C:t(...e.billowTint,e.clear[0]),v11D:t(e.clear[1],e.clear[2],...n)};if(e.pool)return{v11A:t(...e.pool),v11B:t(0,0,0,0),v11C:t(0,0,0,0),v11D:t(0,0,1,1)};if(e.bands){let n=e=>{let t=new k(e);return[t.r,t.g,t.b]},[r,i,a]=e.bands.shape;return{v11A:t(...n(e.bands.deep),a),v11B:t(...n(e.bands.mid),r),v11C:t(...n(e.bands.light),i),v11D:t(0,0,1,1)}}return{v11A:t(0,0,0,0),v11B:t(0,0,0,0),v11C:t(0,0,0,0),v11D:t(0,0,1,1)}}function Kn(e,{appearance:t,role:n,variantKey:r}={}){if(!e?.isMeshPhysicalMaterial||e.userData.studioPolish!==`jew-studio.polish.v10`)return!1;let i=an(t);i.coat&&(e.clearcoat=i.coat[0],e.clearcoatRoughness=i.coat[1]),i.gain&&e.color.multiply(new k().setRGB(...i.gain,M)),i.tint&&e.color.multiply(new k().setRGB(...i.tint,M)),i.attenuation&&e.transmission>0&&Number.isFinite(e.attenuationDistance)&&(e.attenuationColor.set(i.attenuation.color),e.attenuationDistance*=i.attenuation.distanceScale);let a=i.rim??i.sheen;if(a&&(e.sheen=a.sheen,e.sheenColor.set(a.sheenColor),e.sheenRoughness=a.sheenRoughness),i.iridescence!==void 0&&(e.iridescence=Math.min(e.iridescence,i.iridescence)),i.native)for(let[t,n]of Object.entries(i.native))e[t]=n;let o=[`direct`,...[`mottle`,`through`,`lobe`,`fire`,`striae`,`garnet`,`bands`,...Vn].filter(e=>i[e]!==void 0)],s=[`mottle`,`fire`,`striae`,...Vn],c=o.some(e=>s.includes(e)),l=Vn.find(e=>i[e]!==void 0),u=Nn(`jew-studio.v11-seed/`+(typeof r==`string`&&r.length?r:t)),d={v11Direct:{value:new F(i.direct[0],i.direct[1],0,0)},v11Lobe:{value:new F(...i.lobe??[0,.2,0],i.lobeContrast??0)},v11LobeTint:{value:new B(...i.lobeTint??[1,1,1])},v11Through:{value:new F(...i.through??[1,1,1,0])},v11Mottle:{value:new F(...i.mottle??[0,1,0],0)},v11MottleTint:{value:new B(...i.mottleTint??[1,1,1])},v11Fx:{value:new F(i.fire?.[0]??0,i.fire?.[1]??1,i.striae??0,i.fire?.[2]??0)},v11Garnet:{value:new F(...i.garnet??[0,0,0,0])},v11Seed:{value:new B(...u)},...Gn(i)},f=e.onBeforeCompile,p=e.customProgramCacheKey.bind(e);return e.customProgramCacheKey=()=>`${p()}/${tn}/${o.join(`+`)}`,e.onBeforeCompile=(t,n)=>{let r=f.call(e,t,n);if(r===!1)return!1;let a=(e,t)=>e.split(t).length===2,u=t.fragmentShader,p={};if(!a(u,Pn)||!a(u,Fn))return e.userData.studioV11Shader={block:`anchor-mismatch`},r;a(u,Zt.garnet)&&(u=u.replace(Zt.garnet,``),p[`v10-garnet`]=`removed`),a(u,Zt.milky)&&(u=u.replace(Zt.milky,``),p[`v10-milky`]=`removed`);let m=u.includes(`varying vec3 vV10P;`)&&u.includes(`uniform vec3 v10HoleCentre;`),h=`void main() {`,g=!!l&&m&&a(u,h);i.nacre&&g&&a(u,Zt.pearlRim)&&(u=u.replace(Zt.pearlRim,``),p[`v10-pearl`]=`removed`,a(u,Zt.pearlCoat)&&(u=u.replace(Zt.pearlCoat,Wn(i.coatRoughness)),p.pearlCoat=`active`)),i.bands&&(a(u,`color=mix(color,uMBMinor,clamp(fine*.13+.09*shellNoise.g,0.,.22));`)?(u=u.replace(Hn,Hn+Un),p.bands=`active`):p.bands=`anchor-mismatch`);let _=Ln(m);for(let e of o)Object.hasOwn(Rn,e)&&(s.includes(e)&&!m?p[e]=`no-point`:Vn.includes(e)&&!g?p[e]=`anchor-mismatch`:(_+=Rn[e],p[e]=`active`));return _+=`
}
`,g&&(u=u.replace(h,zn+h).replace(Fn,Fn+(u.includes(`uniform mat3 normalMatrix;`)?``:`
uniform mat3 normalMatrix;`))),u=u.replace(Fn,Fn+`
`+In).replace(Pn,_+Pn),Object.assign(t.uniforms,d),p.block=`active`,p.needsPoint=c,t.fragmentShader=u,e.userData.studioV11Shader=p,r},i.sceneEnvironment&&(e.userData.studioV11SceneEnvironment=!0),e.userData.studioV11Uniforms=d,e.userData.studioFinish=Qt,e.userData.studioRequestedAppearanceVersion=`natural-v11`,!0}function qn(e){let t=new Map,n=new Map,r=e.clone();return Jn(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Jn(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Jn(e.children[r],t.children[r],n)}var Yn=class extends x{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new er(e)}),this.register(function(e){return new tr(e)}),this.register(function(e){return new ur(e)}),this.register(function(e){return new dr(e)}),this.register(function(e){return new fr(e)}),this.register(function(e){return new rr(e)}),this.register(function(e){return new ir(e)}),this.register(function(e){return new ar(e)}),this.register(function(e){return new or(e)}),this.register(function(e){return new $n(e)}),this.register(function(e){return new sr(e)}),this.register(function(e){return new nr(e)}),this.register(function(e){return new lr(e)}),this.register(function(e){return new cr(e)}),this.register(function(e){return new Zn(e)}),this.register(function(e){return new pr(e,J.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new pr(e,J.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new mr(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Ce.extractUrlBase(e);a=Ce.resolveURL(t,this.path)}else a=Ce.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new m(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===hr){try{a[J.KHR_BINARY_GLTF]=new vr(e)}catch(e){r&&r(e);return}i=JSON.parse(a[J.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Wr(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case J.KHR_MATERIALS_UNLIT:a[t]=new Qn;break;case J.KHR_DRACO_MESH_COMPRESSION:a[t]=new yr(i,this.dracoLoader);break;case J.KHR_TEXTURE_TRANSFORM:a[t]=new br;break;case J.KHR_MESH_QUANTIZATION:a[t]=new xr;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Xn(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function q(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var J={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Zn=class{constructor(e){this.parser=e,this.name=J.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new k(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],M);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new O(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new T(s),o.distance=c;break;case`spot`:o=new ne(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),Ir(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Qn=class{constructor(){this.name=J.KHR_MATERIALS_UNLIT}getMaterialType(){return xe}extendParams(e,t,n){let r=[];e.color=new k(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],M),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,D))}return Promise.all(r)}},$n=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=q(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},er=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return q(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=q(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new R(e,e)}return Promise.all(r)}},tr=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_DISPERSION}getMaterialType(e){return q(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=q(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},nr=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return q(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=q(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},rr=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_SHEEN}getMaterialType(e){return q(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=q(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new k(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],M)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,D)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},ir=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return q(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=q(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},ar=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_VOLUME}getMaterialType(e){return q(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=q(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new k().setRGB(i[0],i[1],i[2],M),Promise.all(r)}},or=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_IOR}getMaterialType(e){return q(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=q(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},sr=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_SPECULAR}getMaterialType(e){return q(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=q(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new k().setRGB(i[0],i[1],i[2],M),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,D)),Promise.all(r)}},cr=class{constructor(e){this.parser=e,this.name=J.EXT_MATERIALS_BUMP}getMaterialType(e){return q(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=q(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},lr=class{constructor(e){this.parser=e,this.name=J.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return q(this.parser,e,this.name)===null?null:z}extendMaterialParams(e,t){let n=q(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},ur=class{constructor(e){this.parser=e,this.name=J.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},dr=class{constructor(e){this.parser=e,this.name=J.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},fr=class{constructor(e){this.parser=e,this.name=J.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},pr=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},mr=class{constructor(e){this.name=J.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==Tr.TRIANGLES&&e.mode!==Tr.TRIANGLE_STRIP&&e.mode!==Tr.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new ge,n=new B,a=new N,s=new B(1,1,1),c=new Te(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new he(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new I,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new he(t.array,t.itemSize,t.normalized))}Oe.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},hr=`glTF`,gr=12,_r={JSON:1313821514,BIN:5130562},vr=class{constructor(e){this.name=J.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,gr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==hr)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-gr,i=new DataView(e,gr),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===_r.JSON){let r=new Uint8Array(e,gr+a,t);this.content=n.decode(r)}else if(r===_r.BIN){let n=gr+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},yr=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=J.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Ar[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Ar[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Er[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,M,n)})})}},br=class{constructor(){this.name=J.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},xr=class{constructor(){this.name=J.KHR_MESH_QUANTIZATION}},Sr=class extends ye{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},Cr=new N,wr=class extends Sr{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Cr.fromArray(i).normalize().toArray(i),i}},Tr={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Er={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dr={9728:ie,9729:ee,9984:ke,9985:A,9986:ce,9987:_},Or={33071:j,33648:me,10497:te},kr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ar={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},jr={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},Mr={CUBICSPLINE:void 0,LINEAR:re,STEP:pe},Nr={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Pr(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new be({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Fr(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Ir(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Lr(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Rr(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function zr(e){let t,n=e.extensions&&e.extensions[J.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Br(n.attributes):e.indices+`:`+Br(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Br(e.targets[n]);return t}function Br(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Vr(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Hr(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var Ur=new ge,Wr=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Xn,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,o=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,o=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&o<98?new C(this.options.manager):new a(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new m(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Fr(i,a,r),Ir(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[J.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Ce.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=kr[r.type],t=Er[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new o(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=kr[r.type],s=Er[r.componentType],c=s.BYTES_PER_ELEMENT,l=c*a,u=r.byteOffset||0,d=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,f=r.normalized===!0,p,m;if(d&&d!==l){let e=Math.floor(u/d),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,o=t.cache.get(n);o||(p=new s(i,e*d,r.count*d/c),o=new fe(p,d/c),t.cache.add(n,o)),m=new Se(o,a,u%d/c,f)}else p=i===null?new s(r.count*a):new s(i,u,r.count*a),m=new o(p,a,f);if(r.sparse!==void 0){let t=kr.SCALAR,n=Er[r.sparse.indices.componentType],c=r.sparse.indices.byteOffset||0,l=r.sparse.values.byteOffset||0,u=new n(e[1],c,r.sparse.count*t),d=new s(e[2],l,r.sparse.count*a);i!==null&&(m=new o(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(m.setX(t,d[e*a]),a>=2&&m.setY(t,d[e*a+1]),a>=3&&m.setZ(t,d[e*a+2]),a>=4&&m.setW(t,d[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}m.normalized=f}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Dr[n.magFilter]||1006,t.minFilter=Dr[n.minFilter]||1008,t.wrapS=Or[n.wrapS]||1e3,t.wrapT=Or[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new L(e);t.needsUpdate=!0,n(t)}),t.load(Ce.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),Ir(e,a),e.userData.mimeType=a.mimeType||Hr(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[J.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[J.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[J.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new y,r.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new w,r.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(i||a||o){let e=`ClonedMaterial:`+n.uuid+`:`;i&&(e+=`derivative-tangents:`),a&&(e+=`vertex-colors:`),o&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),a&&(t.vertexColors=!0),o&&(t.flatShading=!0),i&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return be}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[J.KHR_MATERIALS_UNLIT]){let e=r[J.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new k(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],M),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,D)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||Nr.OPAQUE;if(l===Nr.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===Nr.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==xe&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new R(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==xe&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==xe){let e=i.emissiveFactor;o.emissive=new k().setRGB(e[0],e[1],e[2],M)}return i.emissiveTexture!==void 0&&a!==xe&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,D)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Ir(n,i),t.associations.set(n,{materials:e}),i.extensions&&Fr(r,n,i),n})}createUniqueName(e){let t=c.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[J.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Kr(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=zr(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[J.KHR_DRACO_MESH_COMPRESSION]?i(o):Kr(new I,o,t),o.mode===Tr.TRIANGLE_STRIP?e=e.then(e=>Me(e,1)):o.mode===Tr.TRIANGLE_FAN&&(e=e.then(e=>Me(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Pr(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),c=n[n.length-1],l=[];for(let n=0,u=c.length;n<u;n++){let u=c[n],d=a[n],f,m=o[n];if(d.mode===Tr.TRIANGLES||d.mode===Tr.TRIANGLE_STRIP||d.mode===Tr.TRIANGLE_FAN||d.mode===void 0){let e=i.isSkinnedMesh===!0,t=u.hasAttribute(`skinIndex`)&&u.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),f=e&&t?new Ee(u,m):new se(u,m),f.isSkinnedMesh===!0&&f.normalizeSkinWeights()}else if(d.mode===Tr.LINES)f=new S(u,m);else if(d.mode===Tr.LINE_STRIP)f=new s(u,m);else if(d.mode===Tr.LINE_LOOP)f=new v(u,m);else if(d.mode===Tr.POINTS)f=new p(u,m);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+d.mode);Object.keys(f.geometry.morphAttributes).length>0&&Rr(f,i),f.name=t.createUniqueName(i.name||`mesh_`+e),Ir(f,i),d.extensions&&Fr(r,f,d),t.assignFinalMaterial(f),l.push(f)}for(let n=0,r=l.length;n<r;n++)t.associations.set(l[n],{meshes:e,primitives:n});if(l.length===1)return i.extensions&&Fr(r,l[0],i),l[0];let u=new we;i.extensions&&Fr(r,u,i),t.associations.set(u,{meshes:e});for(let e=0,t=l.length;e<t;e++)u.add(l[e]);return u})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new ve(H.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new d(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ir(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new ge;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new le(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new ae(i,void 0,l);return Ir(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Ur)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new B().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new l:t.length>1?new we:t.length===1?t[0]:new Oe,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Ir(o,i),i.extensions&&Fr(n,o,i),i.matrix!==void 0){let e=new ge;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,a=new we;n.name&&(a.name=i.createUniqueName(n.name)),Ir(a,n),n.extensions&&Fr(t,a,n);let o=n.nodes||[],s=[];for(let e=0,t=o.length;e<t;e++)s.push(i.getDependency(`node`,o[e]));return Promise.all(s).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?a.add(n):a.add(qn(n))}return i.associations=(e=>{let t=new Map;for(let[e,n]of i.associations)(e instanceof r||e instanceof L)&&t.set(e,n);return e.traverse(e=>{let n=i.associations.get(e);n!=null&&t.set(e,n)}),t})(a),a})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}jr[i.path]===jr.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(jr[i.path]){case jr.weights:l=u;break;case jr.rotation:l=g;break;case jr.translation:case jr.scale:l=oe;break;default:switch(n.itemSize){case 1:l=u;break;default:l=oe}}let d=r.interpolation===void 0?re:Mr[r.interpolation],f=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+jr[i.path],t.array,f,d);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Vr(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof g?wr:Sr)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Gr(e,t,n){let r=t.attributes,i=new f;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new B(t[0],t[1],t[2]),new B(a[0],a[1],a[2])),e.normalized){let t=Vr(Er[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new B,t=new B;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Vr(Er[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new de;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Kr(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Ar[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return h.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${h.workingColorSpace}" not supported.`),Ir(e,t),Gr(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Lr(e,t.targets,n)})}var qr=`jew-studio.stone-fields.natural.v2`,Jr=32**3*4,Yr=(e,t,n,r,i)=>Object.freeze({kind:e,low:Object.freeze(t),high:Object.freeze(n),roughness:r,spread:i}),Xr=Object.freeze({"onyx-polished":Yr(0,[.01,.013,.018],[.034,.04,.05],.125,.035),"moonstone-cloud":Yr(1,[.65,.69,.73],[.91,.91,.87],.17,.045),"amethyst-zoned":Yr(2,[.19,.065,.29],[.58,.35,.69],.14,.045),"turquoise-matrix":Yr(3,[.115,.42,.43],[.37,.7,.66],.25,.05),"lapis-pyrite":Yr(4,[.036,.046,.19],[.13,.205,.47],.22,.045),"garnet-wine":Yr(5,[.105,.008,.022],[.39,.045,.085],.135,.04),"tiger-eye-banded":Yr(6,[.135,.062,.018],[.68,.405,.115],.15,.04),"jade-cloud":Yr(7,[.14,.28,.18],[.57,.66,.45],.235,.055),"larvikite-matte":Yr(8,[.25,.285,.3],[.55,.6,.63],.405,.1),"hematite-steel":Yr(9,[.24,.26,.29],[.43,.46,.5],.17,.055),"pearl-ivory":Yr(10,[.78,.735,.655],[.95,.925,.865],.2,.065)});function Zr(e,t,n,r){let i=Math.imul(e+1123,374761393)^Math.imul(t+1597,668265263)^Math.imul(n+761,1442695041)^Math.imul(r+53,2654435769);return i=Math.imul(i^i>>>16,2246822507),i=Math.imul(i^i>>>13,3266489909),((i^i>>>16)>>>0)/4294967296}var Qr=(e,t)=>(e%t+t)%t,$r=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),ei=(e,t,n)=>{let r=$r((n-e)/(t-e));return r*r*(3-2*r)};function ti(){let e=new Uint8Array(Jr),t=Array(512);for(let e=0;e<8;e++)for(let n=0;n<8;n++)for(let r=0;r<8;r++){let i=.1+.84*Zr(r,n,e,19),a=Zr(r,n,e,23);t[(e*8+n)*8+r]={x:.18+.64*Zr(r,n,e,7),y:.18+.64*Zr(r,n,e,11),z:.18+.64*Zr(r,n,e,13),tone:i,mineral:a<.23?.03+.12*a/.23:.72+.25*(a-.23)/.77}}for(let n=0;n<32;n++)for(let r=0;r<32;r++)for(let i=0;i<32;i++){let a=((n*32+r)*32+i)*4;e[a]=Math.floor(256*Zr(i,r,n,0)),e[a+1]=Math.floor(256*Zr(i,r,n,1));let o=i/4,s=r/4,c=n/4,l=Math.floor(o),u=Math.floor(s),d=Math.floor(c),f=1/0,p=1/0,m=null,h=null;for(let e=-2;e<=2;e++)for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++){let i=l+r,a=u+n,g=d+e,_=t[(Qr(g,8)*8+Qr(a,8))*8+Qr(i,8)],v=o-i-_.x,y=s-a-_.y,b=c-g-_.z,x=v*v+y*y+b*b;x<f?(p=f,h=m,f=x,m=_):x<p&&(p=x,h=_)}let g=.5+.5*ei(0,.19,Math.sqrt(p)-Math.sqrt(f));e[a+2]=Math.round(255*(g*m.tone+(1-g)*h.tone)),e[a+3]=Math.round(255*(g*m.mineral+(1-g)*h.mineral))}return e}var ni=`
uniform mat3 uV14Rotation;
uniform vec3 uV14Offset;
uniform float uV14Scale;
uniform float uV14Diameter;
varying vec3 vV14Point;
varying float vV14Frame;
float v14RigidBasis( mat3 basis ) {
  vec3 lengths = vec3( length( basis[0] ), length( basis[1] ), length( basis[2] ) );
  float small = min( lengths.x, min( lengths.y, lengths.z ) );
  float large = max( lengths.x, max( lengths.y, lengths.z ) );
  if ( !( small > 1e-8 && large <= small * 1.001 ) ) return 0.0;
  mat3 unitBasis = basis / small;
  float shear = max( abs( dot( unitBasis[0], unitBasis[1] ) ),
    max( abs( dot( unitBasis[0], unitBasis[2] ) ), abs( dot( unitBasis[1], unitBasis[2] ) ) ) );
  float determinant = abs( dot( cross( unitBasis[0], unitBasis[1] ), unitBasis[2] ) );
  return shear <= 0.001 && determinant >= 0.999 && determinant <= 1.004 ? 1.0 : 0.0;
}
`,ri=`
vV14Point = uV14Rotation * ( position / uV14Diameter ) * uV14Scale + uV14Offset;
vV14Frame = 0.0;
#if !defined( USE_SKINNING ) && !defined( USE_MORPHTARGETS ) && !defined( USE_MORPHNORMALS ) && !defined( USE_INSTANCING_MORPH ) && !defined( USE_DISPLACEMENTMAP )
  mat3 v14Basis = mat3( 1.0 );
  float v14Stages = 1.0;
  #ifdef USE_BATCHING
    v14Stages *= v14RigidBasis( mat3( batchingMatrix ) );
    v14Basis = mat3( batchingMatrix ) * v14Basis;
  #endif
  #ifdef USE_INSTANCING
    v14Stages *= v14RigidBasis( mat3( instanceMatrix ) );
    v14Basis = mat3( instanceMatrix ) * v14Basis;
  #endif
  v14Stages *= v14RigidBasis( mat3( modelViewMatrix ) );
  vV14Frame = v14Stages * v14RigidBasis( mat3( modelViewMatrix ) * v14Basis );
#endif
`,ii=`
uniform sampler3D uV14Field;
uniform vec4 uV14Morph;
uniform float uV14Scale;
uniform float uV14AlbedoGain;
uniform float uV14RoughnessOffset;
varying vec3 vV14Point;
varying float vV14Frame;
float v14Footprint( vec3 p ) {
  vec3 width = fwidth( p );
  return max( width.x, max( width.y, width.z ) );
}
vec4 v14Noise( vec3 p ) {
  vec3 cell = floor( p ), f = fract( p );
  f = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 );
  vec4 value = textureLod( uV14Field, ( cell + f + 0.5 ) / 32.0, 0.0 );
  // RG are stochastic. BA contain a different, deliberately structured field;
  // generic species noise only consumes RG, not mineral-domain mean values.
  return mix( value, vec4( 0.5 ), smoothstep( 0.42, 1.20, v14Footprint( p ) ) );
}
vec2 v14Mineral( vec3 p ) {
  vec2 value = textureLod( uV14Field, ( p + 0.5 ) / 32.0, 0.0 ).ba;
  // Retire unresolved grain interiors toward the baked field's bounded means.
  return mix( value, vec2( 0.52, 0.67 ), smoothstep( 0.85, 2.2, v14Footprint( p ) ) );
}
float v14Wave( float phase ) {
  return 0.5 + 0.5 * sin( phase ) * ( 1.0 - smoothstep( 0.65, 2.8, fwidth( phase ) ) );
}
vec4 v14Signals( vec3 p ) {
  vec2 warp = v14Noise( p * 1.35 + vec3( 2.1, 5.4, 9.2 ) ).rg;
  vec3 bend = vec3( warp.x, warp.y, 0.65 * warp.x + 0.35 * warp.y ) - 0.5;
  #if V14_KIND == 6
    // Fibres run along FIELD X. Only transverse coordinates bend strongly;
    // the same p and axis are used by the optical near/far density samples.
    vec3 q = p + bend * ( 0.025 + 0.045 * uV14Morph.w );
    vec2 coarse = v14Noise( q * vec3( 0.45, 10.0, 10.0 ) ).rg;
    float frequency = 27.0 + 9.0 * uV14Morph.x;
    vec2 fine = v14Noise( q * vec3( 0.85, frequency, frequency ) + vec3( 1.2, 7.1, 3.4 ) ).rg;
    float bundle = v14Noise( q * vec3( 0.32, 3.0, 3.0 ) + vec3( 5.3, 2.2, 8.1 ) ).r;
    float striation = v14Wave( q.y * ( 132.0 + 36.0 * uV14Morph.y ) + q.z * 37.0 + warp.x * 3.0 );
    return vec4( 0.60 * coarse.r + 0.27 * fine.r + 0.13 * bundle,
      0.60 * coarse.g + 0.27 * fine.g + 0.13 * bundle, striation, bundle );
  #elif V14_KIND == 8
    // One denser cut through the same baked mineral field gives smaller,
    // interlocking crystals rather than a few soft lava-like patches. A bounded
    // grey palette follows matte bead references, not polished slab contrast. The
    // existing third read supplies subgrains/inclusions, never global stripes.
    vec3 q = p + bend * ( 0.018 + 0.025 * uV14Morph.w );
    vec3 grainPoint = vec3( q.x + 0.21 * q.y, 0.83 * q.y + 0.14 * q.z, q.z );
    vec2 mineral = v14Mineral( grainPoint * ( 40.0 + 6.0 * uV14Morph.x ) );
    vec2 fine = v14Noise( q * ( 19.0 + 5.0 * uV14Morph.y ) + vec3( 3.4, 7.2, 1.7 ) ).rg;
    return vec4( mineral.x, mineral.y, fine.r, 0.25 * warp.x + 0.75 * fine.g );
  #else
    vec3 q = p + bend * ( 0.10 + 0.16 * uV14Morph.w );
    vec2 broad = v14Noise( q * ( 2.0 + 0.8 * uV14Morph.x ) ).rg;
    vec2 detail = v14Noise( q * ( 5.3 + 2.5 * uV14Morph.y ) + vec3( 3.4, 7.2, 1.7 ) ).rg;
    vec4 fields = vec4( 0.68 * broad.r + 0.32 * detail.r,
      0.72 * broad.g + 0.28 * detail.g, detail.g, warp.x );
    #if V14_KIND == 2
      float zone = v14Wave( q.x * ( 5.5 + 4.0 * uV14Morph.y ) + 5.2 * ( broad.g - 0.5 ) + 3.0 * ( detail.r - 0.5 ) );
      fields.r = mix( fields.r, zone, 0.22 + 0.14 * uV14Morph.z );
    #elif V14_KIND == 4
      fields.b = v14Noise( q * ( 40.0 + 10.0 * uV14Morph.z ) + vec3( 9.7, 2.3, 5.1 ) ).g;
    #elif V14_KIND == 10
      // Independent smooth nacre body/orient fields. No rainbow is baked into
      // the body colour; angular orient is the material layer's responsibility.
      fields = vec4( broad.r, broad.g, detail.g, 0.64 * broad.r + 0.36 * detail.r );
    #endif
    return fields;
  #endif
}
// Coherent volumetric masks, sampled at the optical layer's refracted points.
vec2 v14Density( vec3 p ) {
  vec4 s = v14Signals( p );
  #if V14_KIND == 2
    return vec2( 0.06 + 0.88 * s.r, 0.04 + 0.80 * s.g * s.g );
  #elif V14_KIND == 5
    return vec2( smoothstep( 0.24, 0.77, s.r ), smoothstep( 0.29, 0.76, s.g ) );
  #elif V14_KIND == 6
    return vec2( smoothstep( 0.22, 0.78, s.r ), smoothstep( 0.22, 0.78, s.g ) );
  #else
    return vec2( 0.08 + 0.84 * s.r, 0.08 + 0.84 * s.g );
  #endif
}
float v14MatrixBranch( float distance, float width, float derivative ) {
  float aa = max( 0.003, min( 0.023, 0.55 * derivative ) );
  return 1.0 - smoothstep( width * 0.45, width + aa, distance );
}
vec4 v14SurfaceFromSignals( vec4 s ) {
  float tone = s.r;
  float finish = v14BaseRoughness + v14RoughnessSpread * s.a;
  #if V14_KIND == 0
    tone = 0.22 + 0.42 * s.r;
  #elif V14_KIND == 1 || V14_KIND == 7
    tone = 0.62 * s.r + 0.38 * s.g;
  #elif V14_KIND == 5
    tone = smoothstep( 0.25, 0.76, s.r );
  #elif V14_KIND == 6
    // Pigment/fibre structure, not a fixed bright stripe: the moving golden
    // body lobe is evaluated separately from this albedo and native white GGX.
    tone = clamp( 0.13 + 0.68 * s.a + 0.15 * ( s.r - 0.5 ) + 0.045 * ( s.b - 0.5 ), 0.06, 0.94 );
  #elif V14_KIND == 8
    // Narrow mineral transitions retain crystal interiors. Derivative width
    // softens only unresolved edges instead of blurring every grain equally.
    float mineralAA = clamp( 0.70 * fwidth( s.g ), 0.018, 0.16 );
    float feldspar = smoothstep( 0.49 - mineralAA, 0.59 + mineralAA, s.g );
    float crystal = 0.18 + 0.76 * smoothstep( 0.08, 0.94, s.r );
    tone = mix( 0.025 + 0.17 * s.r, crystal, feldspar );
    tone += 0.07 * ( s.b - 0.5 ) * feldspar;
    // Sparse dark grains interrupt the feldspar, using the existing fine RG
    // read. They are small mineral inclusions, not an outline of every cell.
    float inclusionAA = clamp( 0.55 * fwidth( s.b ), 0.012, 0.075 );
    float inclusion = ( 1.0 - smoothstep( 0.105 - inclusionAA, 0.105 + inclusionAA, s.b ) )
      * smoothstep( 0.56, 0.78, s.a );
    float fineVisibility = 1.0 - smoothstep( 0.016, 0.055, v14Footprint( vV14Point ) );
    tone = mix( tone, 0.035 + 0.10 * s.r, inclusion * fineVisibility * 0.85 );
    tone = clamp( tone, 0.025, 0.94 );
    // Matte throughout, with modest mineral-dependent polish; never wet gloss.
    finish = clamp( 0.49 - 0.085 * feldspar + 0.035 * ( s.a - 0.5 ), 0.38, 0.53 );
  #elif V14_KIND == 4
    // Deeper lapis: the dark and the light zones of the baked field are pushed apart (depth, not a flat blue).
    tone = clamp( 0.5 + 1.3 * ( s.r - 0.5 ), 0.0, 1.0 );
  #elif V14_KIND == 10
    tone = 0.60 + 0.20 * ( s.r - 0.5 ) + 0.045 * ( s.b - 0.5 );
  #endif
  vec3 color = mix( v14Low, v14High, tone );
  #if V14_KIND == 2
    // Soft cloud and a few pale veils instead of crisp glass; colour deepens where the field is dense.
    color = mix( color, v14Pale, 0.28 * s.g * s.g + 0.10 * smoothstep( 0.62, 0.9, s.b ) );
    color *= 0.90 + 0.20 * s.b;
  #elif V14_KIND == 3
    float gate = smoothstep( 0.22 + 0.24 * uV14Morph.z, 0.78, s.a );
    float width = 0.006 + 0.031 * uV14Morph.y * uV14Morph.y;
    float primary = v14MatrixBranch( abs( s.r - ( 0.45 + 0.07 * s.b ) ), width, fwidth( s.r ) );
    float secondary = v14MatrixBranch( abs( s.g - 0.48 ), width * 0.60, fwidth( s.g ) ) * smoothstep( 0.43, 0.71, s.b );
    float deposit = smoothstep( 0.66, 0.83, s.b ) * smoothstep( 0.54, 0.78, s.r ) * 0.60;
    float matrix = max( max( primary, secondary ) * gate, deposit );
    matrix *= 1.0 - smoothstep( 0.045, 0.13, v14Footprint( vV14Point ) );
    color = mix( color, mix( v14MatrixLow, v14MatrixHigh, s.b ), matrix );
    finish += 0.11 * matrix;
  #elif V14_KIND == 4
    float aa = max( 0.017, min( 0.055, 0.55 * fwidth( s.b ) ) );
    float threshold = 0.875 - 0.035 * uV14Morph.z;
    float fleck = smoothstep( threshold - aa, threshold + aa, s.b ) * smoothstep( 0.40, 0.72, s.a );
    fleck *= 1.0 - smoothstep( 0.013, 0.037, v14Footprint( vV14Point ) );
    float calcite = smoothstep( 0.67, 0.84, s.g ) * ( 0.14 + 0.28 * uV14Morph.w );
    color = mix( mix( color, v14Pale, calcite ), v14Ochre, fleck * 0.92 );
    finish -= 0.055 * fleck;
  #endif
  return vec4( color, finish );
}
vec4 v14Surface( vec3 p ) { return v14SurfaceFromSignals( v14Signals( p ) ); }
`,ai=`fields.b = v14Noise( q * ( 40.0 + 10.0 * uV14Morph.z ) + vec3( 9.7, 2.3, 5.1 ) ).g;`,oi=`tone = clamp( 0.5 + 1.3 * ( s.r - 0.5 ), 0.0, 1.0 );`,si=/    float aa = max\( 0\.017[\s\S]*?finish -= 0\.055 \* fleck;\n/;function ci(){let e=(e,t,n)=>{if(e.split(t).length!==2)throw Error(`Lapis field anchor changed`);return e.replace(t,()=>n)},t=e(ii,`vec4 v14Signals( vec3 p ) {`,`float v14Fleck = 0.0;
vec3 v14FleckCell = vec3( 0.0 );
vec4 v14LapisGrain = vec4( 0.5 );
vec4 v14Signals( vec3 p ) {`);return t=e(t,ai,`vec3 grainPoint = q * ( 34.0 + 10.0 * uV14Morph.z ) + 2.2 * ( vec3( detail, broad.r ) - 0.5 ) + vec3( 9.7, 2.3, 5.1 );
      vec3 cell = floor( grainPoint ), f = fract( grainPoint );
      f = f * f * ( 3.0 - 2.0 * f );
      v14LapisGrain = textureLod( uV14Field, ( cell + f + 0.5 ) / 32.0, 0.0 );
      v14FleckCell = floor( grainPoint + 0.5 );
      fields.b = v14LapisGrain.g;`),t=e(t,oi,`float grainSeen = 1.0 - smoothstep( 0.02, 0.06, v14Footprint( vV14Point ) );
    tone = clamp( 0.40 + 1.75 * ( s.r - 0.5 ) + ( 0.20 * ( v14LapisGrain.b - 0.5 ) + 0.16 * ( v14LapisGrain.r - 0.5 ) ) * grainSeen, 0.0, 1.0 );`),e(t,si,`    // Veils follow a level line of the broad field and break up along it.
    float veil = 1.0 - smoothstep( 0.008, 0.055, abs( s.g - 0.56 ) );
    veil *= smoothstep( 0.50, 0.72, s.a ) * ( 0.45 + 0.75 * v14LapisGrain.r );
    color = mix( color, v14Pale * ( 0.45 + 0.75 * tone ), clamp( veil * ( 0.07 + 0.24 * uV14Morph.w ), 0.0, 0.32 ) );
    // Grains: rare dust everywhere, more and larger ones in some mineral domains and along short threads.
    float thread = ( 1.0 - smoothstep( 0.008, 0.035, abs( s.r - 0.53 ) ) ) * smoothstep( 0.42, 0.62, s.a );
    float cluster = ( 1.0 - smoothstep( 0.20, 0.55, v14LapisGrain.a ) ) * smoothstep( 0.40, 0.58, s.g );
    float threshold = 0.95 - 0.03 * uV14Morph.y - 0.24 * max( thread, 0.8 * cluster );
    float aa = clamp( 0.6 * fwidth( s.b ), 0.012, 0.11 );
    v14Fleck = smoothstep( threshold - aa, threshold + aa, s.b );
    v14Fleck *= 1.0 - smoothstep( 0.024, 0.05, v14Footprint( vV14Point ) );
    // The stone closes over the edge of a grain; deeper grains keep more of the blue.
    color *= 1.0 - 0.35 * smoothstep( threshold - 0.16, threshold, s.b ) * ( 1.0 - v14Fleck );
    v14Fleck *= 0.50 + 0.45 * fract( dot( v14FleckCell, vec3( 0.7548777, 0.5698403, 0.3247180 ) ) );
    color = mix( color, v14Ochre, v14Fleck );
    finish = mix( finish, 0.34, v14Fleck );
`)}var li=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,ui=e=>`vec3( ${e.map(e=>li(e).toFixed(9)).join(`, `)} )`;function di(e){if(!Object.hasOwn(Xr,e))throw RangeError(`Unsupported natural-v2 stone family`);let t=Xr[e];return`#define V14_KIND ${t.kind}\nconst vec3 v14Low = ${ui(t.low)}, v14High = ${ui(t.high)};\nconst float v14BaseRoughness = ${t.roughness.toFixed(6)}, v14RoughnessSpread = ${t.spread.toFixed(6)};\nconst vec3 v14Pale = ${ui(e===`amethyst-zoned`?[.69,.57,.77]:[.6,.62,.64])};\nconst vec3 v14MatrixLow = ${ui([.08,.055,.03])}, v14MatrixHigh = ${ui([.4,.29,.16])};\nconst vec3 v14Ochre = ${ui(e===`lapis-pyrite`?[.74,.62,.37]:[.8,.62,.26])};\n`+(e===`lapis-pyrite`?ci():ii)}var fi=(e,t,n,r)=>Object.freeze({transmission:e,path:t,distance:n,color:r}),pi=fi(.22,.68,.92,`#ca708b`),mi=Object.freeze({"onyx-polished":Object.freeze({ior:1.54}),"moonstone-cloud":Object.freeze({ior:1.522,strength:.42,depth:.065,volume:fi(.09,.5,.9,`#dce4ed`)}),"amethyst-zoned":Object.freeze({ior:1.548,strength:1,depth:.09,volume:fi(.46,.65,1.05,`#bba0d7`)}),"turquoise-matrix":Object.freeze({ior:1.61}),"lapis-pyrite":Object.freeze({ior:1.5}),"garnet-wine":Object.freeze({ior:1.77,strength:1,depth:.065,volume:fi(.3,.72,.85,`#bc6779`)}),"tiger-eye-banded":Object.freeze({ior:1.54,strength:.684,depth:.055}),"jade-cloud":Object.freeze({ior:1.62,strength:1,depth:.045,volume:fi(.055,.45,1.05,`#c3d8b1`)}),"larvikite-matte":Object.freeze({ior:1.55,strength:.14,depth:.012}),"hematite-steel":Object.freeze({ior:1.5,metalness:1}),"pearl-ivory":Object.freeze({ior:1.53,strength:.17,depth:0})}),hi=e=>Number.isFinite(e)&&e>0&&Number.isFinite(Math.fround(e))&&Math.fround(e)>0;function gi(e){return e?.closed===!0&&e?.uv===!0&&hi(e.localDiameter)&&hi(1/e.localDiameter)&&hi(e.attenuationReferenceWorld)}function _i(e){if(typeof e!=`string`||!Object.hasOwn(Xr,e))throw RangeError(`Unknown natural-v2 appearance`);let t=Xr[e],n=new Uint8Array([...t.low.map((e,n)=>Math.round(255*(e+t.high[n])*.5)),255]),r=new P(n,1,1,i,b);return r.name=`jew-studio.stone-fields.natural.v2/${e}/native-swatch`,r.colorSpace=D,r.magFilter=r.minFilter=ie,r.generateMipmaps=!1,r.flipY=!1,r.needsUpdate=!0,r}var vi=Object.freeze([[`common`,2565,1508857522],[`begin_vertex`,95,2274845183],[`batching_vertex`,101,576572759],[`defaultnormal_vertex`,912,3127635910],[`map_fragment`,215,1754959721],[`roughnessmap_fragment`,170,300469365],[`normal_fragment_begin`,1154,3923353030],[`normal_fragment_maps`,666,840116296],[`lights_physical_pars_fragment`,18110,2720785685],[`lights_physical_fragment`,4104,23431202],[`lights_fragment_begin`,7454,400040809],[`lights_fragment_maps`,1373,4189401063],[`lights_fragment_end`,472,2434761682],[`transmission_fragment`,1097,3411046945],[`transmission_pars_fragment`,5861,4186869908],[`envmap_physical_pars_fragment`,2500,1163910336],[`cube_uv_reflection_fragment`,3319,4288480649],[`iridescence_fragment`,2713,2857938845],[`iridescence_pars_fragment`,154,1398139716],[`clearcoat_normal_fragment_begin`,71,3849319329],[`aomap_fragment`,571,1397622403]]),yi=new Map;function bi(e,t,n,r){let i=yi.get(e);if(i?.source===t&&i.length===n&&i.signature===r)return i.ok;let a=2166136261;if(typeof t==`string`)for(let e=0;e<t.length;e++)a=Math.imul(a^t.charCodeAt(e),16777619);let o=typeof t==`string`&&t.length===n&&a>>>0===r;return yi.set(e,{source:t,length:n,signature:r,ok:o}),o}var xi=(e,t)=>bi(`physical.vertex`,e,1208,2842448394)&&bi(`physical.fragment`,t,4010,2828379371);function Si(){return xi(e.physical.vertexShader,e.physical.fragmentShader)&&vi.every(([e,t,r])=>bi(e,n[e],t,r))}var Ci=(e,t)=>typeof e==`string`&&e.split(t).length===2,wi=`
varying vec3 vV14AxisX;
varying vec3 vV14AxisY;
varying vec3 vV14AxisZ;
`,Ti=`
vV14AxisX = vec3( 1.0, 0.0, 0.0 );
vV14AxisY = vec3( 0.0, 1.0, 0.0 );
vV14AxisZ = vec3( 0.0, 0.0, 1.0 );
#if !defined( USE_SKINNING ) && !defined( USE_MORPHTARGETS ) && !defined( USE_MORPHNORMALS ) && !defined( USE_INSTANCING_MORPH ) && !defined( USE_DISPLACEMENTMAP )
  if ( vV14Frame > 0.5 ) {
    // Field X is ROW 0 of the column-major rotation, transformed as a direction.
    // Transform all three axes, preserving handedness without rotating normals.
    mat3 opticalBasis = mat3( modelViewMatrix ) * v14Basis;
    opticalBasis /= length( opticalBasis[0] );
    vV14AxisX = opticalBasis * vec3( uV14Rotation[0].x, uV14Rotation[1].x, uV14Rotation[2].x );
    vV14AxisY = opticalBasis * vec3( uV14Rotation[0].y, uV14Rotation[1].y, uV14Rotation[2].y );
    vV14AxisZ = opticalBasis * vec3( uV14Rotation[0].z, uV14Rotation[1].z, uV14Rotation[2].z );
  }
#endif
`,Ei=`
vec3 v14GarnetCherry( float density ) {
  return mix( vec3( 0.038, 0.003, 0.009 ), vec3( 0.268, 0.018, 0.046 ), density );
}
`,Di=`
if ( vV14Frame > 0.5 ) {
  vec3 viewDirection = isOrthographic ? vec3( 0.0, 0.0, 1.0 ) : normalize( vViewPosition );
  float facing = smoothstep( 0.05, 0.82, dot( normal, viewDirection ) );
  diffuseColor.rgb *= mix( vec3( 0.53, 0.63, 0.58 ), vec3( 1.0 ), facing );
}
`,Oi=e=>`
uniform float uV14OpticalStrength;
uniform float uV14LayerDepth;
varying vec3 vV14AxisX;
varying vec3 vV14AxisY;
varying vec3 vV14AxisZ;
float v14BodyWeight = 0.0;
float v14Near = 0.5;
float v14Far = 0.5;
float v14Transmission = 1.0;
vec4 v14OpticalSignals = vec4( 0.5 );
vec3 v14PearlF0 = vec3( 0.0 ), v14PearlF90 = vec3( 0.0 );
vec3 v14PearlEnergyV = vec3( 0.0 ), v14PearlEnergyMean = vec3( 0.0 );
const float v14PearlRoughness = 0.38;
// Cosine-weighted mean of r186's bilinear DFG at EXACTLY roughness .38.
const vec2 v14PearlFabMean = vec2( 0.9199937375, 0.0284994803 );

float v14FrameWeight( float nv, float frame ) {
  // Native normals and a front/grazing guard apply equally at bore mouths.
  // No invented spherical origin/+Y bore: supported pendants use other frames.
  return clamp( frame, 0.0, 1.0 ) * smoothstep( 0.04, 0.22, nv );
}
float v14FibreLobe( float axisHalf, float normalHalf, float halfSq, float nl, float nv ) {
  if ( halfSq <= 1e-8 || nl <= 0.0 || nv <= 0.0 ) return 0.0;
  return pow( clamp( 1.0 - axisHalf * axisHalf, 0.0, 1.0 ), 22.0 ) *
    sqrt( clamp( normalHalf, 0.0, 1.0 ) );
}
float v14ExitDiscriminant( float nInside, float eta ) {
  return 1.0 - eta * eta * ( 1.0 - nInside * nInside );
}
float v14EnvironmentBound( float radiance, float irradiance ) {
  return min( max( radiance, 0.0 ), 3.0 * max( irradiance, 0.0 ) * RECIPROCAL_PI );
}
float v14PearlCompletion( float ev, float el, float mean ) {
  return ( 1.0 - clamp( ev, 0.0, 1.0 ) ) * ( 1.0 - clamp( el, 0.0, 1.0 ) ) /
    max( 1.0 - clamp( mean, 0.0, 1.0 ), 1e-4 );
}
vec3 v14PearlEnergy( float direction ) {
  vec2 fab = textureLod( dfgLUT, vec2( v14PearlRoughness, clamp( direction, 0.0, 1.0 ) ), 0.0 ).rg;
  return clamp( v14PearlF0 * fab.x + v14PearlF90 * fab.y, 0.0, 1.0 );
}
void v14PrepareOptics( vec3 N, vec3 V, vec4 signals ) {
  v14OpticalSignals = signals;
  v14BodyWeight = v14FrameWeight( dot( N, V ), vV14Frame ) * clamp( uV14OpticalStrength, 0.0, 1.0 );
  if ( vV14Frame < 0.5 ) return;
  #if V14_KIND == 1 || V14_KIND == 2 || V14_KIND == 5 || V14_KIND == 6 || V14_KIND == 7
    vec3 ray = refract( -V, N, 1.0 / max( ior, 1.0 ) );
    float distance = uV14LayerDepth / max( -dot( ray, N ), 0.35 );
    vec3 travel = vec3( dot( ray, vV14AxisX ), dot( ray, vV14AxisY ), dot( ray, vV14AxisZ ) );
    travel = clamp( travel * distance, vec3( -0.18 ), vec3( 0.18 ) ) * uV14Scale;
    v14Near = v14Density( vV14Point + travel * 0.32 ).x;
    v14Far = v14Density( vV14Point + travel ).y;
    #if V14_KIND == 2
      v14Transmission = mix( 1.0, clamp( 0.92 - 0.50 * v14Far + 0.16 * v14Near, 0.25, 1.0 ), v14BodyWeight );
    #elif V14_KIND == 5
      v14Transmission = mix( 1.0, 0.55 + 0.40 * v14Near, v14BodyWeight );
    #elif V14_KIND == 7
      v14Transmission = mix( 1.0, 0.45 + 0.25 * v14Near, v14BodyWeight );
    #elif V14_KIND == 1
      v14Transmission = mix( 1.0, 0.40 + 0.35 * v14Near, v14BodyWeight );
    #endif
  #elif V14_KIND == 10
    // Spatially fixed complementary broad/diffuse shares; angular Schlick
    // response remains reciprocal. No view-only additive pearl glow.
    v14BodyWeight *= 0.55 + 0.45 * signals.g;
    float phase = 0.045 * ( signals.g - 0.5 );
    v14PearlF0 = vec3( 0.88, 0.73, 0.55 ) + vec3( -phase, 0.0, phase );
    v14PearlF90 = vec3( 0.65, 0.78, 0.88 ) + vec3( phase, 0.0, -phase );
    v14PearlEnergyV = v14PearlEnergy( dot( N, V ) );
    v14PearlEnergyMean = v14PearlF0 * v14PearlFabMean.x + v14PearlF90 * v14PearlFabMean.y;
  #endif
}
vec3 v14BodyTint() {
  #if V14_KIND == 6
    // Brighter fibres respond to light; this colour is NEVER emitted or added
    // after lighting. The opaque field supplies separate underlying striation.
    return mix( vec3( 0.43, 0.18, 0.025 ), vec3( 0.94, 0.62, 0.16 ),
      clamp( 0.65 * v14Near + 0.35 * v14OpticalSignals.b, 0.0, 1.0 ) );
  #elif V14_KIND == 8
    return vec3( 0.40, 0.46, 0.56 );
  #else
    return vec3( 0.52, 0.66, 0.82 );
  #endif
}
float v14BodyCoverage() {
  #if V14_KIND == 6
    return 0.45 + 0.55 * mix( v14Near, v14Far, 0.35 );
  #elif V14_KIND == 8
    return smoothstep( 0.38, 0.82, v14OpticalSignals.g ) * ( 0.35 + 0.65 * v14OpticalSignals.r );
  #else
    return 0.30 + 0.70 * mix( v14Near, v14Far, 0.55 );
  #endif
}
vec3 v14TransmissionTint( vec3 nativeTint ) {
  #if V14_KIND == 2
    vec3 filterColor = mix( vec3( 0.28, 0.12, 0.46 ), vec3( 0.82, 0.65, 0.94 ), v14Near );
    filterColor *= 1.0 - 0.20 * v14Far;
    return mix( nativeTint, filterColor * clamp( diffuse, 0.0, 1.0 ), v14BodyWeight );
  #elif V14_KIND == 5
    vec3 filterColor = ${e?`mix( vec3( 0.38, 0.033, 0.081 ), vec3( 0.72, 0.16, 0.24 ), 0.68 * v14Near + 0.32 * v14Far )`:`mix( vec3( 0.26, 0.017, 0.035 ), vec3( 0.66, 0.17, 0.23 ), v14Near )`};
    return mix( nativeTint, filterColor * clamp( diffuse, 0.0, 1.0 ), v14BodyWeight );
  #else
    return nativeTint;
  #endif
}
vec3 v14VolumeDiffuse( vec3 nativeColor ) {
  #if V14_KIND == 2 || V14_KIND == 5 || V14_KIND == 7
    // The same two refracted field depths temper the *lit diffuse body*, not
    // only transmission. Jade stays mostly diffuse; no glass-on-all-stones.
    float density = clamp( 0.62 * v14Near + 0.38 * v14Far, 0.0, 1.0 );
    vec3 bodyColor = ${e?`v14GarnetCherry( 0.12 + 0.76 * density )`:`mix( v14Low, v14High, density )`};
    #if V14_KIND == 2
      bodyColor = mix( bodyColor, v14Pale, 0.20 * v14Far );
    #endif
    return mix( nativeColor, bodyColor * clamp( diffuse, 0.0, 1.0 ) * uV14AlbedoGain, 0.48 * v14BodyWeight );
  #else
    return nativeColor;
  #endif
}
`,ki=`
#if V14_KIND == 1 || V14_KIND == 6 || V14_KIND == 8 || V14_KIND == 10
void RE_Direct_V14( const in IncidentLight directLight, const in vec3 geometryPosition,
  const in vec3 geometryNormal, const in vec3 geometryViewDir,
  const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material,
  inout ReflectedLight reflectedLight ) {
  vec3 before = reflectedLight.directDiffuse;
  RE_Direct_Physical( directLight, geometryPosition, geometryNormal, geometryViewDir,
    geometryClearcoatNormal, material, reflectedLight );
  float nl = dot( geometryNormal, directLight.direction ), nv = dot( geometryNormal, geometryViewDir );
  if ( v14BodyWeight <= 0.0 || nl <= 0.0 || nv <= 0.0 ) return;
  vec3 sum = directLight.direction + geometryViewDir;
  float halfSq = dot( sum, sum );
  if ( halfSq <= 1e-8 ) return;
  vec3 H = sum * inversesqrt( halfSq );
  vec3 available = vec3( 1.0 ) - F_Schlick( material.specularColor, material.specularF90,
    clamp( dot( geometryViewDir, H ), 0.0, 1.0 ) );
  vec3 lit = reflectedLight.directDiffuse - before;
  #if V14_KIND == 10
    float kernel = D_GGX( v14PearlRoughness * v14PearlRoughness, clamp( dot( geometryNormal, H ), 0.0, 1.0 ) ) *
      V_GGX_SmithCorrelated( v14PearlRoughness * v14PearlRoughness, nl, nv );
    float phase = F_Schlick( 0.0, 1.0, clamp( dot( geometryViewDir, H ), 0.0, 1.0 ) );
    vec3 energyL = v14PearlEnergy( nl );
    vec3 completion = vec3( v14PearlCompletion( v14PearlEnergyV.r, energyL.r, v14PearlEnergyMean.r ),
      v14PearlCompletion( v14PearlEnergyV.g, energyL.g, v14PearlEnergyMean.g ),
      v14PearlCompletion( v14PearlEnergyV.b, energyL.b, v14PearlEnergyMean.b ) );
    vec3 single = directLight.color * nl * kernel * mix( v14PearlF0, v14PearlF90, phase ) *
      material.diffuseContribution * clamp( available, 0.0, 1.0 );
    reflectedLight.directDiffuse += v14BodyWeight * ( single + completion * lit - lit );
  #else
    vec3 internalL = -refract( -directLight.direction, geometryNormal, 1.0 / material.ior );
    vec3 internalV = -refract( -geometryViewDir, geometryNormal, 1.0 / material.ior );
    vec3 sumInside = internalL + internalV;
    float insideSq = dot( sumInside, sumInside );
    vec3 insideHalf = sumInside * inversesqrt( max( insideSq, 1e-8 ) );
    vec3 axis = normalize( vV14AxisX );
    float angular;
    #if V14_KIND == 6
      angular = v14FibreLobe( dot( axis, insideHalf ), dot( geometryNormal, insideHalf ), insideSq, nl, nv );
    #elif V14_KIND == 8
      angular = pow( clamp( abs( dot( axis, insideHalf ) ), 0.0, 1.0 ), 4.0 );
    #else
      angular = pow( clamp( abs( dot( axis, insideHalf ) ), 0.0, 1.0 ), 2.0 );
    #endif
    vec3 target = directLight.color * nl * RECIPROCAL_PI * clamp( available, 0.0, 1.0 ) *
      v14BodyTint() * clamp( diffuse, 0.0, 1.0 );
    float amount = clamp( v14BodyWeight * v14BodyCoverage() * angular, 0.0, 1.0 );
    // Shadowed actual light and a convex non-Fresnel diffuse budget. Native
    // white GGX/clearcoat remain untouched; darkness stays dark.
    reflectedLight.directDiffuse += mix( lit, target, amount ) - lit;
  #endif
}
#undef RE_Direct
#define RE_Direct RE_Direct_V14

#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
vec4 v14InternalEnvironment( vec3 N, vec3 V, float eta ) {
  vec3 axis = normalize( vV14AxisX );
  vec3 internalV = -refract( -V, N, 1.0 / eta );
  vec3 layerNormal;
  float width, angular;
  #if V14_KIND == 6
    vec3 transverse = N - axis * dot( N, axis );
    float lengthSq = dot( transverse, transverse );
    if ( lengthSq < 1e-6 ) return vec4( 0.0 );
    layerNormal = transverse * inversesqrt( lengthSq );
    width = 0.29;
    angular = smoothstep( 0.10, 0.60, dot( N, layerNormal ) );
  #elif V14_KIND == 8
    layerNormal = normalize( mix( N, axis * dot( N, axis ), 0.26 ) );
    width = 0.46;
    angular = pow( abs( dot( axis, layerNormal ) ), 4.0 );
  #else
    layerNormal = normalize( mix( N, axis * dot( N, axis ), 0.36 ) );
    width = 0.40;
    angular = pow( abs( dot( axis, layerNormal ) ), 2.0 );
  #endif
  vec3 internalL = reflect( -internalV, layerNormal );
  float normalInside = dot( N, internalL );
  float k = v14ExitDiscriminant( normalInside, eta );
  if ( normalInside <= 0.0 || k <= 0.0 ) return vec4( 0.0 );
  vec3 outside = normalize( eta * internalL + ( sqrt( k ) - eta * normalInside ) * N );
  vec3 world = transformDirectionByInverseViewMatrix( outside, viewMatrix );
  vec3 incident = textureCubeUV( envMap, envMapRotation * world, width ).rgb * envMapIntensity;
  return vec4( incident, angular * smoothstep( 0.0, 0.25, k ) );
}
void RE_IndirectSpecular_V14( const in vec3 radiance, const in vec3 irradiance,
  const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal,
  const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal,
  const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
  vec3 before = reflectedLight.indirectDiffuse;
  RE_IndirectSpecular_Physical( radiance, irradiance, clearcoatRadiance, geometryPosition,
    geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
  if ( v14BodyWeight <= 0.0 ) return;
  vec3 singleScatter = vec3( 0.0 ), multiScatter = vec3( 0.0 );
  #ifdef USE_IRIDESCENCE
    computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90,
      material.iridescence, material.iridescenceF0Dielectric, singleScatter, multiScatter );
  #else
    computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatter, multiScatter );
  #endif
  vec3 available = clamp( vec3( 1.0 ) - singleScatter - multiScatter, 0.0, 1.0 );
  vec3 lit = reflectedLight.indirectDiffuse - before;
  #if V14_KIND == 10
    vec3 broad = getIBLRadiance( geometryViewDir, geometryNormal, v14PearlRoughness );
    vec3 target = broad * v14PearlEnergyV * material.diffuseContribution * available;
    reflectedLight.indirectDiffuse += v14BodyWeight * ( target - v14PearlEnergyV * lit );
  #else
    vec4 interior = v14InternalEnvironment( geometryNormal, geometryViewDir, material.ior );
    vec3 bounded = vec3( v14EnvironmentBound( interior.r, irradiance.r ),
      v14EnvironmentBound( interior.g, irradiance.g ), v14EnvironmentBound( interior.b, irradiance.b ) );
    vec3 target = bounded * available * v14BodyTint() * clamp( diffuse, 0.0, 1.0 );
    float amount = clamp( v14BodyWeight * v14BodyCoverage() * interior.a, 0.0, 1.0 );
    reflectedLight.indirectDiffuse += mix( lit, target, amount ) - lit;
  #endif
}
#undef RE_IndirectSpecular
#define RE_IndirectSpecular RE_IndirectSpecular_V14
#endif
#endif
`;function Ai({appearance:e,variation:t,geometry:r,field:i,swatch:a,directionalEffects:o=!0,fibreStrength:s=.38,variationEnabled:c=!0,garnetV9:l=!1}){if(typeof e!=`string`||!Object.hasOwn(Xr,e))throw RangeError(`Unknown natural-v2 appearance`);let u=Xr[e],d=mi[e];if(!u||!d||!a?.isTexture)throw TypeError(`Expected a natural-v2 species and shared swatch`);let f=l===!0&&e===`garnet-wine`,p=f?`natural-v9`:`natural-v2`,m=gi(r),h=m&&c&&!!t?.rotation&&i?.isData3DTexture===!0,g=new z({color:`#ffffff`,map:a,roughness:u.roughness+u.spread*.5,metalness:d.metalness??0,ior:d.ior,transparent:!1,opacity:1,depthWrite:!0});g.dispersion=0,f&&(g.roughness=.23,g.specularIntensity=.68);let _=f?pi:d.volume;if(m&&_&&hi(r.localDiameter*_.path)&&hi(r.attenuationReferenceWorld*_.distance)&&(g.transmission=_.transmission,g.thickness=r.localDiameter*_.path,g.attenuationDistance=r.attenuationReferenceWorld*_.distance,g.attenuationColor.set(_.color)),e===`pearl-ivory`&&(g.clearcoat=.18,g.clearcoatRoughness=.18,m&&o&&(g.iridescence=.1,g.iridescenceIOR=1.3,g.iridescenceThicknessRange=[270,330])),Object.assign(g.userData,{studioAppearance:e,studioAppearanceVersion:p,studioVariant:t?.variant??0,studioGeometryOpticsEligible:m,studioVariation:t??null,studioNaturalStatus:c?m?t?`uncompiled`:`fallback:identity`:`fallback:geometry`:`disabled`,studioVariationStatus:c?m?t?`uncompiled`:`fallback:identity`:`fallback:geometry`:`disabled`}),f&&(g.userData.studioRenderedAppearanceVersion=p),!h)return g.customProgramCacheKey=()=>`jew-studio.${p}/${e}/native-swatch/three-0.186.1`,{material:g,body:void 0};let v=e===`tiger-eye-banded`?Math.min(.82,s*1.8):d.strength??0,y=o&&v>0?{enabled:!0,baseStrength:v,strengthUniform:{value:v}}:void 0,b={uV14Field:{value:i},uV14Rotation:{value:new V().fromArray(t.rotation)},uV14Offset:{value:new B(...t.offset)},uV14Scale:{value:t.scale},uV14Diameter:{value:r.localDiameter},uV14Morph:{value:new F(...t.morphology)},uV14AlbedoGain:{value:t.albedoGain},uV14RoughnessOffset:{value:t.roughnessOffset},uV14LayerDepth:{value:f?.095:d.depth??0},uV14OpticalStrength:y?.strengthUniform??{value:0}};y&&(g.userData.studioDirectional=`${p}/${e}/uncompiled`,g.userData.studioBodyModel=`artistic-continuous-object-depth-${p}`);let x=()=>Si()&&g.map===a&&a.isTexture===!0&&i.isData3DTexture===!0&&g.normalMap===null&&g.roughnessMap===null;return g.customProgramCacheKey=()=>`jew-studio.${p}/${e}/three-0.186.1/${y?.enabled?`optics`:`surface`}/${x()?`active`:`native`}`,g.onBeforeCompile=t=>{let r=[[t.vertexShader,`#include <common>`],[t.vertexShader,`#include <begin_vertex>`],[t.fragmentShader,`#include <common>`],[t.fragmentShader,`#include <map_fragment>`],[t.fragmentShader,`#include <roughnessmap_fragment>`],[t.fragmentShader,`#include <lights_physical_pars_fragment>`],[t.fragmentShader,`#include <lights_physical_fragment>`],[t.fragmentShader,`#include <transmission_fragment>`]];if(!x()||!xi(t.vertexShader,t.fragmentShader)||r.some(([e,t])=>!Ci(e,t)))return g.userData.studioNaturalStatus=g.userData.studioVariationStatus=`native:shader-mismatch`,y&&(g.userData.studioDirectional=`base:shader-mismatch`),!1;let i=t.vertexShader.replace(`#include <common>`,`#include <common>
`+ni+(y?.enabled?wi:``)).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+ri+(y?.enabled?Ti:``)),a=t.fragmentShader.replace(`#include <common>`,`#include <common>
`+di(e)+(f?Ei:``)).replace(`#include <map_fragment>`,`
vec4 v14SignalsAtSurface = vec4( 0.5 );
vec4 v14Paint = vec4( 1.0, 1.0, 1.0, roughness );
if ( vV14Frame > 0.5 ) {
  v14SignalsAtSurface = v14Signals( vV14Point );
  ${f?`float cherryDensity = smoothstep( 0.20, 0.80, dot( v14SignalsAtSurface.rgb, vec3( 0.64, 0.24, 0.12 ) ) );
  v14Paint = vec4( v14GarnetCherry( cherryDensity ), mix( 0.207, 0.25, v14SignalsAtSurface.a ) );`:`v14Paint = v14SurfaceFromSignals( v14SignalsAtSurface );`}
  diffuseColor.rgb *= v14Paint.rgb * uV14AlbedoGain;
} else {
  #include <map_fragment>
}`).replace(`#include <roughnessmap_fragment>`,`
float roughnessFactor = roughness;
if ( vV14Frame > 0.5 ) {
  #if V14_KIND == 8
    // Identity's polish offset must not cross the catalog's matte boundary.
    roughnessFactor = clamp( v14Paint.a + uV14RoughnessOffset, 0.38, 0.55 );
  #else
    roughnessFactor = clamp( v14Paint.a + uV14RoughnessOffset, 0.0, 1.0 );
  #endif
}
`);return e===`lapis-pyrite`&&(a=a.replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor = max( metalnessFactor, 0.85 * v14Fleck );`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
if ( v14Fleck > 0.0 ) normal = normalize( normal + 0.9 * v14Fleck * ( fract( v14FleckCell.yzx * vec3( 0.6180340, 0.4142136, 0.7320508 ) + v14FleckCell.zxy * 0.3819660 ) - 0.5 ) );`)),y?.enabled&&(a=a.replace(`#include <lights_physical_pars_fragment>`,`#include <lights_physical_pars_fragment>
`+Oi(f)+ki).replace(`#include <lights_physical_fragment>`,`
v14PrepareOptics( normal, isOrthographic ? vec3( 0.0, 0.0, 1.0 ) : normalize( vViewPosition ), v14SignalsAtSurface );
diffuseColor.rgb = v14VolumeDiffuse( diffuseColor.rgb );
#include <lights_physical_fragment>
#if V14_KIND == 10 && defined( USE_IRIDESCENCE )
  material.iridescence *= 0.65 + 0.35 * v14SignalsAtSurface.g;
  material.iridescenceThickness = mix( 270.0, 330.0, v14SignalsAtSurface.g );
#endif
`).replace(`#include <transmission_fragment>`,n.transmission_fragment.replace(`material.transmission = transmission;`,`material.transmission = transmission * v14Transmission;`).replace(`material.roughness, material.diffuseContribution,`,`material.roughness, v14TransmissionTint( material.diffuseContribution ),`))),t.vertexShader=i,t.fragmentShader=a,f&&(t.fragmentShader=t.fragmentShader.replace(`#include <lights_physical_fragment>`,Di+`#include <lights_physical_fragment>`)),Object.assign(t.uniforms,b),g.userData.studioNaturalStatus=g.userData.studioVariationStatus=`active`,y&&(g.userData.studioDirectional=y.enabled?`${p}/${e}`:`disabled`),!0},{material:g,body:y}}var ji=`natural-v3`,Mi=Object.freeze([`larvikite-matte`,`pearl-ivory`]);Object.freeze({additionalTextureBytes:0,sharedFieldBytes:Jr,fieldSamplers:1,larvikiteFieldReads:5,pearlFieldReads:4,extraVaryingFloatsOverV2Surface:1});var Ni=Object.freeze([[`project_vertex`,273,3142433427],[`normal_vertex`,270,3417178400],[`clearcoat_normal_fragment_maps`,228,1980024262]]),Pi=new Map;function Fi(e,t,r){let i=n[e],a=Pi.get(e);if(a?.source===i)return a.ok;let o=2166136261;if(typeof i==`string`)for(let e=0;e<i.length;e++)o=Math.imul(o^i.charCodeAt(e),16777619);let s=typeof i==`string`&&i.length===t&&o>>>0===r;return Pi.set(e,{source:i,ok:s}),s}function Ii(){return Si()&&Ni.every(e=>Fi(...e))}var Li=e=>Number.isFinite(e)&&Number.isFinite(Math.fround(e)),Ri=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Li);function zi(e){if(!Ri(e,9))return!1;let t=(t,n)=>e[t]*e[n]+e[t+1]*e[n+1]+e[t+2]*e[n+2],n=e[0]*(e[4]*e[8]-e[5]*e[7])-e[3]*(e[1]*e[8]-e[2]*e[7])+e[6]*(e[1]*e[5]-e[2]*e[4]);return[0,3,6].every(e=>Math.abs(t(e,e)-1)<1e-5)&&Math.abs(t(0,3))<1e-5&&Math.abs(t(0,6))<1e-5&&Math.abs(t(3,6))<1e-5&&Math.abs(n-1)<1e-5}function Bi(e){return e?.algorithm===`jew-studio.appearance.natural.v2`&&zi(e.rotation)&&Ri(e.offset,3)&&e.offset.every(e=>e>=0&&e<32)&&Ri(e.morphology,4)&&e.morphology.every(e=>e>=0&&e<=1)&&Li(e.scale)&&e.scale>=Math.fround(.84)&&e.scale<=Math.fround(.84+.48*(1-2**-24))&&Li(e.albedoGain)&&e.albedoGain>=.9&&e.albedoGain<=1.1&&Li(e.roughnessOffset)&&Math.abs(e.roughnessOffset)<=.02}function Vi(e){let t=e?.image;return e?.isData3DTexture===!0&&t?.data instanceof Uint8Array&&t.data.byteLength===Jr&&t.width===32&&t.height===32&&t.depth===32&&e.format===1023&&e.type===1009&&e.colorSpace===``&&e.wrapS===1e3&&e.wrapT===1e3&&e.wrapR===1e3&&e.magFilter===1006&&e.minFilter===1006&&e.generateMipmaps===!1&&e.flipY===!1}var Hi=(e,t)=>typeof e==`string`&&e.split(t).length===2,Ui=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Wi=e=>`vec3( ${e.map(e=>Ui(e).toFixed(9)).join(`, `)} )`,Gi=ni+`
varying float vV32ViewDiameter;
`,Ki=ri+`
// The same rigid-frame admission includes source geometry, instance, batch and
// model transforms. Bump height is in source-diameter units, not world metres.
vV32ViewDiameter = 1.0;
#if !defined( USE_SKINNING ) && !defined( USE_MORPHTARGETS ) && !defined( USE_MORPHNORMALS ) && !defined( USE_INSTANCING_MORPH ) && !defined( USE_DISPLACEMENTMAP )
  if ( vV14Frame > 0.5 ) {
    mat3 v32ViewBasis = mat3( modelViewMatrix ) * v14Basis;
    vV32ViewDiameter = uV14Diameter * length( v32ViewBasis[0] );
  }
#endif
`,qi=`
uniform sampler3D uV32Field;
uniform vec4 uV32Morph;
uniform float uV32AlbedoGain;
uniform float uV32RoughnessOffset;
varying vec3 vV14Point;
varying float vV14Frame;
varying float vV32ViewDiameter;
float v32Footprint( vec3 p ) {
  vec3 width = fwidth( p );
  return max( width.x, max( width.y, width.z ) );
}
vec2 v32Noise( vec3 p ) {
  vec3 cell = floor( p ), f = fract( p );
  f = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 );
  return textureLod( uV32Field, ( cell + f + 0.5 ) / 32.0, 0.0 ).rg;
}
float v32NoiseVisibility( vec3 p ) {
  return 1.0 - smoothstep( 0.42, 1.20, v32Footprint( p ) );
}
vec2 v32FilteredNoise( vec2 raw, vec3 p ) {
  return mix( vec2( 0.5 ), raw, v32NoiseVisibility( p ) );
}
vec2 v32Mineral( vec3 p ) {
  vec2 value = textureLod( uV32Field, ( p + 0.5 ) / 32.0, 0.0 ).ba;
  return mix( value, vec2( 0.52, 0.67 ), smoothstep( 0.85, 2.2, v32Footprint( p ) ) );
}
struct V32Surface {
  vec3 pigment;
  float roughness;
  float height;
  float fineHeight;
  float heightVisibility;
  float fineVisibility;
  float layer;
  float coatRoughness;
};
V32Surface v32Evaluate( vec3 p ) {
  V32Surface s;
  #if V32_MINERAL == 1
    // Five reads: warp, parent mineral, nested mineral, incomplete cleavage,
    // independent finish. Both light and dark domains have mineral interiors.
    vec2 warpRaw = v32Noise( p * 1.35 + vec3( 2.1, 5.4, 9.2 ) );
    // A raw warp keeps coordinates view-independent and free of derivatives.
    vec3 q = p + ( vec3( warpRaw, 0.65 * warpRaw.x + 0.35 * warpRaw.y ) - 0.5 ) *
      ( 0.018 + 0.020 * uV32Morph.w );
    vec3 parentPoint = vec3( q.x + 0.21 * q.y, 0.83 * q.y + 0.14 * q.z, q.z );
    vec2 parent = v32Mineral( parentPoint * ( 33.0 + 5.0 * uV32Morph.x ) );
    vec3 nestedPoint = vec3( q.z + 0.19 * q.y, q.x - 0.13 * q.z, q.y + 0.16 * q.x );
    vec2 nested = v32Mineral( nestedPoint * ( 90.0 + 18.0 * uV32Morph.y ) + vec3( 7.2, 1.9, 12.4 ) );
    vec3 cleavagePoint = nestedPoint * vec3( 13.0, 57.0, 73.0 ) + vec3( 2.7, 11.3, 5.8 );
    vec2 cleavage = v32FilteredNoise( v32Noise( cleavagePoint ), cleavagePoint );
    vec3 finishPoint = q * ( 78.0 + 14.0 * uV32Morph.z ) + vec3( 19.6, 3.2, 8.7 );
    vec2 finishRaw = v32Noise( finishPoint );
    vec2 finish = v32FilteredNoise( finishRaw, finishPoint );
    float member = smoothstep( 0.20, 0.88, parent.y );
    float interior = 0.62 * nested.x + 0.38 * nested.y;
    float feldspar = 0.23 + 0.43 * parent.x + 0.38 * ( interior - 0.5 ) + 0.12 * ( cleavage.y - 0.5 );
    float mafic = 0.10 + 0.16 * interior + 0.08 * cleavage.x + 0.04 * parent.x;
    float tone = mix( mafic, feldspar, member );
    tone += 0.024 * ( 2.0 * cleavage.y - 1.0 ) * ( 0.4 + 0.6 * member );
    s.pigment = mix( v32Low, v32High, clamp( tone, 0.08, 0.88 ) );
    s.roughness = clamp( 0.585 - 0.035 * member + 0.065 * ( finish.y - 0.5 ) +
      0.018 * ( cleavage.x - 0.5 ) + uV32RoughnessOffset, 0.50, 0.66 );
    // No albedo/membership derivative drives the normal: islands are internal
    // mineral composition, not holes or raised stones on the bead surface.
    s.height = 0.00085 * ( finishRaw.x - 0.5 );
    s.fineHeight = 0.0;
    s.heightVisibility = v32NoiseVisibility( finishPoint );
    s.fineVisibility = 0.0;
    s.layer = 0.0;
    s.coatRoughness = 0.0;
  #else
    // Four reads. Warm body pigment, lamellar film, mid-scale relief and fine
    // finish are distinct signals. This is native PBR nacre approximation,
    // not a measured multi-layer scattering or subsurface transport solution.
    vec3 bodyPoint = p * 2.3 + vec3( 1.4, 7.9, 3.2 );
    vec2 bodyRaw = v32Noise( bodyPoint );
    vec2 body = v32FilteredNoise( bodyRaw, bodyPoint );
    vec3 q = p + ( vec3( bodyRaw, 0.35 * bodyRaw.x + 0.65 * bodyRaw.y ) - 0.5 ) *
      ( 0.014 + 0.018 * uV32Morph.w );
    vec3 lamellaPoint = q * vec3( 2.6, 8.0, 4.1 ) + vec3( 9.3, 2.7, 14.1 );
    vec2 lamella = v32FilteredNoise( v32Noise( lamellaPoint ), lamellaPoint );
    vec3 undulationPoint = q * vec3( 15.0, 21.0, 12.0 ) + vec3( 4.6, 17.2, 1.8 );
    vec2 undulationRaw = v32Noise( undulationPoint );
    vec2 undulation = v32FilteredNoise( undulationRaw, undulationPoint );
    vec3 finishPoint = q * ( 70.0 + 8.0 * uV32Morph.z ) + vec3( 16.1, 6.4, 10.8 );
    vec2 finishRaw = v32Noise( finishPoint );
    vec2 finish = v32FilteredNoise( finishRaw, finishPoint );
    s.pigment = mix( v32Low, v32High, 0.64 + 0.22 * ( body.x - 0.5 ) );
    s.roughness = clamp( 0.29 + 0.035 * ( lamella.y - 0.5 ) + 0.014 * ( finish.y - 0.5 ) +
      uV32RoughnessOffset, 0.26, 0.34 );
    // Height contains NO fwidth result. Differentiate raw heights first, then
    // retire their gradients separately: higher-order GLSL derivatives are
    // undefined, including a filtered domain warp hidden upstream of height.
    s.height = 0.0010 * ( undulationRaw.x - 0.5 );
    s.fineHeight = 0.00012 * ( finishRaw.x - 0.5 );
    s.heightVisibility = v32NoiseVisibility( undulationPoint );
    s.fineVisibility = v32NoiseVisibility( finishPoint );
    s.layer = clamp( 0.57 * lamella.x + 0.28 * body.y + 0.15 * undulation.y, 0.0, 1.0 );
    s.coatRoughness = clamp( 0.155 + 0.024 * ( lamella.y - 0.5 ) + 0.008 * ( finish.y - 0.5 ), 0.13, 0.18 );
  #endif
  return s;
}
vec3 v32MicroNormal( vec3 N, vec3 viewPoint, float height, float fineHeight,
  float visibility, float fineVisibility, float maxSlope ) {
  // Surface-gradient bump without tangent/UV seams. Derivatives are evaluated
  // before any runtime branch; guards/cap bound degenerate and grazing frames.
  vec3 dx = dFdx( viewPoint ), dy = dFdy( viewPoint );
  vec2 dh = vec2( dFdx( height ), dFdy( height ) ) * visibility +
    vec2( dFdx( fineHeight ), dFdy( fineHeight ) ) * fineVisibility;
  vec3 r1 = cross( dy, N ), r2 = cross( N, dx );
  float det = dot( dx, r1 );
  float area = max( length( dx ) * length( dy ), 1e-20 );
  vec3 gradient = ( dh.x * r1 + dh.y * r2 ) * sign( det ) / max( abs( det ), 1e-20 );
  gradient *= min( 1.0, maxSlope / max( length( gradient ), 1e-10 ) );
  float stable = smoothstep( 0.015, 0.08, abs( det ) / area );
  return normalize( N - gradient * stable );
}
`;function Ji(e){let t=e===`larvikite-matte`,n=Xr[e],r=t?n.low:[.78,.718,.61],i=t?n.high:[.97,.942,.88];return`#define V32_MINERAL ${+!!t}\nconst vec3 v32Low = ${Wi(r)}, v32High = ${Wi(i)};\n`+qi}function Yi(t={}){let{appearance:n,variation:r,geometry:i,field:a,swatch:o,directionalEffects:s=!0,variationEnabled:c=!0}=t;if(!Mi.includes(n)){let e=Ai(t);return e.material.userData.studioAppearanceVersion=ji,e.material.userData.studioNaturalDelegate=`natural-v2`,e}if(!o?.isTexture)throw TypeError(`Expected the existing shared natural-v2 species swatch`);if(typeof s!=`boolean`||typeof c!=`boolean`)throw TypeError(`directionalEffects and variationEnabled must be boolean`);let l=n===`larvikite-matte`,u=gi(i),d=c?u?Bi(r)?Vi(a)?null:`fallback:field`:`fallback:identity`:`fallback:geometry`:`disabled`,f=new z({color:`#ffffff`,map:o,metalness:0,roughness:l?.565:.29,ior:l?1.55:1.53,transparent:!1,opacity:1,depthWrite:!0});f.transmission=0,f.dispersion=0,l||(f.clearcoat=.36,f.clearcoatRoughness=.155,f.iridescence=d===null&&s?.16:0,f.iridescenceIOR=1.31,f.iridescenceThicknessRange=[285,345]),Object.assign(f.userData,{studioAppearance:n,studioAppearanceVersion:ji,studioVariant:r?.variant??0,studioGeometryOpticsEligible:u,studioVariation:Bi(r)?r:null,studioNaturalStatus:d??`uncompiled`,studioVariationStatus:d??`uncompiled`,studioNaturalModel:l?`native-nested-matte-mineral-v3`:`native-layered-nacre-v3`,...f.iridescence>0?{studioDirectional:`native-layered-nacre-v3`}:{}});let p=`jew-studio.natural-v3/${n}/three-0.186.1`;if(d)return f.customProgramCacheKey=()=>`${p}/native-swatch`,{material:f,body:void 0};let m={uV32Field:{value:a},uV14Rotation:{value:new V().fromArray(r.rotation)},uV14Offset:{value:new B(...r.offset)},uV14Scale:{value:r.scale},uV14Diameter:{value:i.localDiameter},uV32Morph:{value:new F(...r.morphology)},uV32AlbedoGain:{value:r.albedoGain},uV32RoughnessOffset:{value:r.roughnessOffset}},h=()=>Ii()&&f.map===o&&o.isTexture===!0&&Vi(a)&&f.normalMap===null&&f.bumpMap===null&&f.roughnessMap===null&&f.clearcoatNormalMap===null&&f.iridescenceMap===null&&f.iridescenceThicknessMap===null;return f.customProgramCacheKey=()=>`${p}/${h()?`active`:`native`}`,f.onBeforeCompile=t=>{let r=[[t.vertexShader,`#include <common>`],[t.vertexShader,`#include <begin_vertex>`],[t.fragmentShader,`#include <common>`],[t.fragmentShader,`#include <map_fragment>`],[t.fragmentShader,`#include <roughnessmap_fragment>`],[t.fragmentShader,`#include <normal_fragment_maps>`],[t.fragmentShader,`#include <clearcoat_normal_fragment_maps>`],[t.fragmentShader,`#include <lights_physical_fragment>`]];if(!h()||t.vertexShader!==e.physical.vertexShader||t.fragmentShader!==e.physical.fragmentShader||r.some(([e,t])=>!Hi(e,t)))return f.userData.studioNaturalStatus=f.userData.studioVariationStatus=`native:shader-mismatch`,!1;let i=t.vertexShader.replace(`#include <common>`,`#include <common>
`+Gi).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+Ki),a=t.fragmentShader.replace(`#include <common>`,`#include <common>
`+Ji(n)).replace(`#include <map_fragment>`,`
V32Surface v32Surface = v32Evaluate( vV14Point );
if ( vV14Frame > 0.5 ) {
  diffuseColor.rgb *= v32Surface.pigment * uV32AlbedoGain;
} else {
  #include <map_fragment>
}`).replace(`#include <roughnessmap_fragment>`,`
#include <roughnessmap_fragment>
if ( vV14Frame > 0.5 ) roughnessFactor = v32Surface.roughness;
`).replace(`#include <normal_fragment_maps>`,`
#include <normal_fragment_maps>
vec3 v32Perturbed = v32MicroNormal( normal, -vViewPosition / max( vV32ViewDiameter, 1e-10 ),
  v32Surface.height, v32Surface.fineHeight, v32Surface.heightVisibility, v32Surface.fineVisibility,
  ${l?`0.08`:`0.025`} );
if ( vV14Frame > 0.5 ) normal = v32Perturbed;
`).replace(`#include <clearcoat_normal_fragment_maps>`,`
#include <clearcoat_normal_fragment_maps>
#if V32_MINERAL == 0 && defined( USE_CLEARCOAT )
  if ( vV14Frame > 0.5 ) clearcoatNormal = normalize( mix( clearcoatNormal, normal, 0.22 ) );
#endif
`).replace(`#include <lights_physical_fragment>`,`
#include <lights_physical_fragment>
#if V32_MINERAL == 0
  if ( vV14Frame > 0.5 ) {
    #ifdef USE_IRIDESCENCE
      // Multiply the native uniform: the existing optics OFF stays truly OFF.
      material.iridescence *= 0.75 + 0.25 * v32Surface.layer;
      material.iridescenceThickness = mix( iridescenceThicknessMinimum, iridescenceThicknessMaximum, v32Surface.layer );
    #endif
    #ifdef USE_CLEARCOAT
      material.clearcoatRoughness = min( v32Surface.coatRoughness + geometryRoughness, 1.0 );
    #endif
  }
#endif
`);return t.vertexShader=i,t.fragmentShader=a,Object.assign(t.uniforms,m),f.userData.studioNaturalStatus=f.userData.studioVariationStatus=`active`,!0},{material:f,body:void 0}}var Xi=`native-layered-nacre-v6`,Zi=`jew-studio.natural-v6-nacre/pearl-ivory/three-0.186.1`,Qi=`jew-studio.natural-v3/pearl-ivory/three-0.186.1`,$i=`s.coatRoughness = clamp( 0.155 + 0.024 * ( lamella.y - 0.5 ) + 0.008 * ( finish.y - 0.5 ), 0.13, 0.18 );`,ea=`  diffuseColor.rgb *= v32Surface.pigment * uV32AlbedoGain;
`,ta=(e,t)=>e.split(t).length===2;function na(e={}){if(e.appearance!==`pearl-ivory`)throw TypeError(`natural-v6 nacre is pearl-ivory only`);let t=Yi(e),{material:n}=t;n.clearcoat=.8,n.clearcoatRoughness=.07,n.userData.studioNaturalModel=Xi,n.userData.studioNacreVersion=`natural-v6`;let r=n.customProgramCacheKey.bind(n);n.customProgramCacheKey=()=>r().replace(Qi,Zi);let i=n.onBeforeCompile;return n.userData.studioNaturalStatus===`uncompiled`&&(n.onBeforeCompile=(e,t)=>i.call(n,e,t)===!1?!1:!ta(e.fragmentShader,$i)||!ta(e.fragmentShader,ea)?(n.userData.studioNacreStatus=`v3:anchor-mismatch`,!0):(e.fragmentShader=e.fragmentShader.replace($i,`s.coatRoughness = clamp( 0.07 + 0.01 * ( lamella.y - 0.5 ) + 0.004 * ( finish.y - 0.5 ), 0.06, 0.08 );`).replace(ea,`  diffuseColor.rgb *= v32Surface.pigment * uV32AlbedoGain;
  {
    float v6Nv = clamp( abs( dot( normalize( vNormal ), normalize( vViewPosition ) ) ), 0.0, 1.0 );
    diffuseColor.rgb *= mix( vec3( 1.0 ), vec3( 1.048, 0.985, 1.006 ), smoothstep( 0.2, 0.9, pow( 1.0 - v6Nv, 1.4 ) ) );
    totalEmissiveRadiance += diffuseColor.rgb * 0.14 * smoothstep( 0.35, 1.0, 1.0 - v6Nv );
  }
`),n.userData.studioNacreStatus=`active`,!0)),t}var ra=Object.freeze({id:`jew-studio.pearl-studio-environment.v1`,envMapIntensity:.85,sigma:.02,shell:9077112,panels:Object.freeze([Object.freeze({size:[4.2,3],position:[-2.6,3.6,2.2],value:6,tint:16777215}),Object.freeze({size:[1.1,4.6],position:[4.2,1,-.8],value:4,tint:16777215}),Object.freeze({size:[5,1.4],position:[0,-2.2,3.8],value:.9,tint:16770767}),Object.freeze({size:[1.1,.75],position:[-2.45,3.4,2.05],value:28,tint:16777215}),Object.freeze({size:[.3,1.6],position:[4,1,-.76],value:19.6,tint:16777215})])});function ia(){let e=new ue,t=[],n=(n,r,i)=>{let a=new se(n,r);i&&(a.position.set(...i),a.lookAt(0,0,0)),t.push(n,r),e.add(a)};n(new E(10,10,10),new xe({color:ra.shell,side:1}));for(let e of ra.panels){let t=new xe({color:e.tint,side:2});t.color.multiplyScalar(e.value),n(new _e(...e.size),t,e.position)}return{room:e,dispose(){for(let e of t)e.dispose()}}}function aa(e){let n=new t(e),r=ia();try{let e=n.fromScene(r.room,ra.sigma);return{texture:e.texture,dispose(){e.dispose()}}}finally{r.dispose(),n.dispose()}}var oa=`jew-studio.appearance.natural.v2`,sa=Object.freeze({"onyx-polished":[.035,.008],"moonstone-cloud":[.04,.008],"amethyst-zoned":[.07,.01],"turquoise-matrix":[.055,.014],"lapis-pyrite":[.065,.012],"garnet-wine":[.06,.008],"tiger-eye-banded":[.065,.01],"pearl-ivory":[.018,.008],"jade-cloud":[.06,.012],"larvikite-matte":[.055,.018],"hematite-steel":[.045,.01]});function ca(e){return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)>>>0}function la(e){let t=[2166136261,2654435769,608135816,3084996962];for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);for(let e=0;e<4;e++)t[e]=Math.imul(t[e]^r+e*65537,16777619+e*2)}return t.map((t,n)=>ca(t^Math.imul(e.length+1,2654435769+2*n)))}function ua(e={}){let{appearance:t,variantKey:n,role:r}=e??{};if(typeof n!=`string`||!n.length||typeof t!=`string`||!Object.hasOwn(sa,t))return null;let i=Object.freeze(la(n)),a=la(`${oa}/${t}/${typeof r==`string`?r:``}`),o=i.map((e,t)=>ca(e^a[t])),s=e=>(ca(o[e%4]^o[(e+1)%4]^Math.imul(e+1,2654435769))>>>8)/16777216,c=Math.sqrt(1-s(3)),l=Math.sqrt(s(3)),u=2*Math.PI*s(4),d=2*Math.PI*s(5),f=c*Math.sin(u),p=c*Math.cos(u),m=l*Math.sin(d),h=l*Math.cos(d),g=Object.freeze([1-2*(p*p+m*m),2*(f*p+m*h),2*(f*m-p*h),2*(f*p-m*h),1-2*(f*f+m*m),2*(p*m+f*h),2*(f*m+p*h),2*(p*m-f*h),1-2*(f*f+p*p)].map(Math.fround)),[_,v]=sa[t];return Object.freeze({algorithm:oa,seed:i[0],variant:i[0]&1,identityWords:i,rotation:g,offset:Object.freeze([s(0)*32,s(1)*32,s(2)*32]),scale:Math.fround(.84+.48*s(6)),morphology:Object.freeze([s(7),s(8),s(9),s(10)]),albedoGain:1+_*(2*s(11)-1),roughnessOffset:v*(2*s(12)-1)})}var da=`jew-studio.private.tiger-atlas.projection.v1`,fa=.04;function pa({occurrenceId:e,geometry:t,localDiameter:n}={}){if(typeof e!=`string`||!e.length)throw TypeError(`An unchanged complete occurrence ID is required`);if(!t?.isBufferGeometry||!(n>0)||!Number.isFinite(n))throw TypeError(`Expected actual source-local BufferGeometry and attested optical diameter`);let r=t.getAttribute(`position`),i=t.getAttribute(`normal`);if(!r||r.itemSize!==3||!Number.isInteger(r.count)||r.count<3||!i||i.itemSize!==3||i.count!==r.count)throw TypeError(`Finite source positions and normals are required`);let a=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0];for(let e=0;e<r.count;e++){let t=[r.getX(e),r.getY(e),r.getZ(e)],n=[i.getX(e),i.getY(e),i.getZ(e)];if(!t.every(Number.isFinite)||!n.every(Number.isFinite)||!(Math.hypot(...n)>1e-12))throw TypeError(`Non-finite/zero source frame`);for(let e=0;e<3;e++)a[e]=Math.min(a[e],t[e]),o[e]=Math.max(o[e],t[e])}let s=a.map((e,t)=>(e+o[t])*.5),c=o.map((e,t)=>e-a[t]);if(c.some(e=>!(e>0)||!Number.isFinite(e)))throw TypeError(`Degenerate source bounds`);let l=0;for(let e=0;e<r.count;e++)l=Math.max(l,Math.hypot(r.getX(e)-s[0],r.getY(e)-s[1],r.getZ(e)-s[2]));let u=1/(2*l);if(!(u>0)||!Number.isFinite(Math.fround(u)))throw TypeError(`Unsupported source metric`);let d=ua({variantKey:e,appearance:`tiger-eye-banded`,role:`main-stone`}),f=.3+.36*d.morphology[1],p=fa+f*.5,m=[p+(1-2*p)*d.offset[0]/32,p+(1-2*p)*d.offset[1]/32,f];return Object.freeze({algorithm:da,occurrenceId:e,identityWords:d.identityWords,rotation:d.rotation,center:Object.freeze(s),inverseDiameter:u,crop:Object.freeze(m),sourceBounds:Object.freeze({min:Object.freeze(a),max:Object.freeze(o),extent:Object.freeze(c),sourceRadius:l,opticalDiameter:n,positionCount:r.count,normalCount:i.count}),sampleSpace:`centered-source-position; geometric envelope independent of optical path/nominal size`})}var ma=`
uniform vec3 uT221Center;
uniform float uT221InverseDiameter;
uniform mat3 uT221Rotation;
varying vec3 vT221Point;
`,ha=`
vT221Point = uT221Rotation * ( ( position - uT221Center ) * uT221InverseDiameter );
`,ga=`
uniform sampler2D uT221Atlas;
uniform vec3 uT221Crop;
varying vec3 vT221Point;
vec3 t221AtlasPigment() {
  vec3 q2 = vT221Point * vT221Point;
  vec3 weights = q2 * q2 + vec3( 0.0001 );
  weights /= weights.x + weights.y + weights.z;
  vec2 base = uT221Crop.xy;
  float span = uT221Crop.z;
  return weights.x * texture2D( uT221Atlas, base + span * vT221Point.yz ).rgb +
    weights.y * texture2D( uT221Atlas, base + span * vT221Point.zx ).rgb +
    weights.z * texture2D( uT221Atlas, base + span * vT221Point.xy ).rgb;
}
`,_a=`jew-studio.private-tiger-atlas-v221/three-0.186.1`,va=`jew-studio.material.natural.v5`,ya=`jew-studio.material.natural.v5/three-0.186.1/tiger-atlas`,ba=`jew-studio.material.natural.v8`,xa=ya+`/natural-v8-straight-fibre`,Sa=Object.freeze({id:`jew-studio.tiger-straight-fibre.v8`,appearance:`tiger-eye-banded`,role:`main-stone`,authoredNotMeasured:!0,basis:`blind-visual-review`,note:`Procedural straight-fibre pigment replacing the swirled atlas image, plus a soft chatoyant band; authored look, not measured optics.`}),Ca=`varying vec3 vT8Fibre;
float t8T;
float t8h( float x ) { return fract( sin( x * 127.1 ) * 43758.5453 ); }
float t8n( float x ) { float i = floor( x ), f = fract( x ); f = f * f * ( 3.0 - 2.0 * f ); return mix( t8h( i ), t8h( i + 1.0 ), f ); }
vec3 t8Pigment() {
  vec3 p = vT221Point;
  float u = p.y + 0.05 * sin( p.x * 4.0 + p.z * 2.0 ) + 0.025 * sin( p.x * 9.0 + 1.3 );
  float broad = t8n( u * 7.0 + 3.1 ) * 0.65 + t8n( u * 15.0 + 8.4 ) * 0.35;
  float fine = t8n( u * 90.0 + p.z * 2.0 ) * 0.5 + t8n( u * 170.0 ) * 0.5;
  t8T = clamp( broad * 0.85 + fine * 0.25 - 0.05, 0.0, 1.0 );
  vec3 c = mix( vec3( 0.05, 0.018, 0.004 ), vec3( 0.40, 0.18, 0.028 ), smoothstep( 0.35, 0.62, t8T ) );
  return mix( c, vec3( 0.78, 0.46, 0.08 ), smoothstep( 0.70, 0.92, t8T ) );
}`,wa=`jew-studio.material.natural.v10`,Ta=ya+`/natural-v10-fibrous`,Ea=`varying vec3 vT8Fibre;
float t8T;
float t8h( float x ) { return fract( sin( x * 127.1 ) * 43758.5453 ); }
float t8n( float x ) { float i = floor( x ), f = fract( x ); f = f * f * ( 3.0 - 2.0 * f ); return mix( t8h( i ), t8h( i + 1.0 ), f ); }
float t10h( vec2 q ) { return fract( sin( dot( q, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
float t10n( vec2 q ) {
  vec2 i = floor( q ), f = fract( q ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( t10h( i ), t10h( i + vec2( 1.0, 0.0 ) ), f.x ), mix( t10h( i + vec2( 0.0, 1.0 ) ), t10h( i + vec2( 1.0, 1.0 ) ), f.x ), f.y );
}
vec3 t8Pigment() {
  vec3 p = vT221Point;
  float u = p.y + 0.07 * sin( p.x * 2.6 + p.z * 1.7 );
  float broad = t8n( u * 4.5 + 3.1 ) * 0.6 + t8n( u * 9.0 + 8.4 ) * 0.4;
  broad = smoothstep( 0.15, 0.85, broad );
  vec2 q = vec2( p.y, p.z );
  float fine = t10n( q * vec2( 150.0, 18.0 ) ) * 0.55 + t10n( q * vec2( 55.0, 7.0 ) + 3.7 ) * 0.45;
  t8T = clamp( broad * 0.85 + ( fine - 0.5 ) * 0.45 + 0.02, 0.0, 1.0 );
  vec3 c = mix( vec3( 0.05, 0.018, 0.004 ), vec3( 0.40, 0.18, 0.028 ), smoothstep( 0.32, 0.60, t8T ) );
  return mix( c, vec3( 0.78, 0.46, 0.08 ), smoothstep( 0.68, 0.92, t8T ) );
}`,Da=`jew-studio.material.natural.v11`,Oa=ya+`/natural-v11-drill-axis`,ka=`varying vec3 vT8Fibre;
varying vec3 vT11Local;
uniform mat3 uT221Rotation;
float t8T;
float t8h( float x ) { return fract( sin( x * 127.1 ) * 43758.5453 ); }
float t8n( float x ) { float i = floor( x ), f = fract( x ); f = f * f * ( 3.0 - 2.0 * f ); return mix( t8h( i ), t8h( i + 1.0 ), f ); }
float t10h( vec2 q ) { return fract( sin( dot( q, vec2( 127.1, 311.7 ) ) ) * 43758.5453 ); }
float t10n( vec2 q ) {
  vec2 i = floor( q ), f = fract( q ); f = f * f * ( 3.0 - 2.0 * f );
  return mix( mix( t10h( i ), t10h( i + vec2( 1.0, 0.0 ) ), f.x ), mix( t10h( i + vec2( 0.0, 1.0 ) ), t10h( i + vec2( 1.0, 1.0 ) ), f.x ), f.y );
}
vec3 t8Pigment() {
  vec3 l = vT11Local;
  vec3 seed = uT221Rotation[ 0 ], seed2 = uT221Rotation[ 1 ];
  vec3 axis = normalize( vec3( 0.32 * seed.x, 1.0, 0.32 * seed.z ) );
  float u = dot( l, axis );
  vec3 side = l - axis * u;
  vec2 around = normalize( side.xz + vec2( 1e-5 ) );
  // E5a (round 5): silky fibres along the axis, finer than round 4's (whose coarse teeth
  // read as comb streaks at zoom). Toward the holes the threads are seen end-on: there the
  // pattern becomes a faint grain over the bead's cross-section instead of pinching into a star.
  float fibre = t10n( around * 64.0 + 4.0 * seed2.xy ) * 0.55 + t10n( around * 150.0 + 3.7 ) * 0.45;
  float ends = t10n( side.xz * 86.0 + 4.0 * seed2.xy ) * 0.55 + t10n( side.xz * 190.0 + 3.7 ) * 0.45;
  fibre = mix( fibre, 0.5 + 0.6 * ( ends - 0.5 ), smoothstep( 0.27, 0.42, abs( u ) ) );
  float cap = smoothstep( 0.37, 0.48, abs( u ) );
  // Three to five bands across a bead, undulating a little (never ruled rings); each fibre
  // bundle shifts the band edge by a hair, so edges are silky instead of drawn.
  u += 0.03 * sin( side.x * 4.2 + 6.2832 * seed2.x ) + 0.022 * sin( side.z * 5.6 + 6.2832 * seed2.y )
    + 0.012 * sin( ( side.x - side.z ) * 9.0 + 6.2832 * seed2.z ) + 0.011 * ( fibre - 0.5 );
  // Irregular bands (two octaves of noise along the axis) over a slow regular swell with the
  // bead's own count and phase, so a bead never shows one two-tone split and never a ruled stripe.
  float swell = 0.5 + 0.5 * sin( 6.2832 * ( u * ( 2.3 + 1.2 * fract( seed2.z * 7.3 + seed.y * 3.1 ) ) + seed.y ) );
  float broad = t8n( u * 6.2 + 17.0 * seed.y ) * 0.48 + t8n( u * 13.0 + 8.4 + 9.0 * seed2.z ) * 0.32 + swell * 0.2;
  broad = smoothstep( 0.22, 0.78, broad );
  // No band closes into a dark disc beside the hole: both caps settle on the honey mid-tone.
  broad = mix( broad, 0.62, cap );
  t8T = clamp( broad * 0.86 + ( fibre - 0.5 ) * 0.22 + 0.04, 0.0, 1.0 );
  vec3 c = mix( vec3( 0.058, 0.022, 0.006 ), vec3( 0.36, 0.165, 0.03 ), smoothstep( 0.28, 0.58, t8T ) );
  return mix( c, vec3( 0.74, 0.45, 0.09 ), smoothstep( 0.64, 0.92, t8T ) );
}`,Aa=`varying vec3 vT8Fibre;
varying vec3 vT11Local;`,ja=`vT11Local = ( position - uT221Center ) * uT221InverseDiameter;
vT8Fibre = normalize( normalMatrix * normalize( vec3( 0.32 * uT221Rotation[ 0 ].x, 1.0, 0.32 * uT221Rotation[ 0 ].z ) ) );`,Ma=`{
  vec3 cN = normalize( normal ), cV = normalize( vViewPosition ), cR = reflect( -cV, cN );
  vec3 cT = normalize( vT8Fibre - cN * dot( vT8Fibre, cN ) + vec3( 1e-5 ) );
  float cBand = pow( clamp( 1.0 - abs( dot( cT, cR ) ), 0.0, 1.0 ), 6.0 );
  // The silky band lights up where the surface mirrors the key side of the room, not as a full ring.
  cBand *= smoothstep( 0.0, 0.9, dot( cR, vec3( -0.42, 0.78, 0.46 ) ) );
  float cLight = dot( reflectedLight.directDiffuse + reflectedLight.indirectDiffuse, vec3( 0.333 ) ) / max( dot( diffuseColor.rgb, vec3( 0.333 ) ), 0.03 );
  reflectedLight.directSpecular += vec3( 0.95, 0.68, 0.27 ) * ( 0.2 + 0.8 * t8T ) * cBand * 1.0 * min( cLight, 1.6 );
}`,Na=`diffuseColor.rgb *= t8Pigment() * uV14AlbedoGain;`,Pa=`varying vec3 vT8Fibre;`,Fa=`vT8Fibre = normalize( normalMatrix * ( transpose( uT221Rotation ) * vec3( 1.0, 0.0, 0.0 ) ) );`,Ia=`{
  vec3 cN = normalize( normal ), cV = normalize( vViewPosition ), cR = reflect( -cV, cN );
  vec3 cT = normalize( vT8Fibre - cN * dot( vT8Fibre, cN ) );
  float cBand = pow( clamp( 1.0 - abs( dot( cT, cR ) ), 0.0, 1.0 ), 10.0 );
  reflectedLight.directSpecular += vec3( 0.95, 0.66, 0.24 ) * ( 0.25 + 0.75 * t8T ) * cBand * 0.35;
}`,La=`vec3 t221AtlasPigment() {`,Ra=`#include <lights_fragment_end>`,za=`diffuseColor.rgb *= v14Paint.rgb * uV14AlbedoGain;`,Ba=(e,t)=>typeof e==`string`&&e.split(t).length===2,Va=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite),Ha=/^[a-f0-9]{64}$/,Ua=Object.freeze([`natural-v4`,`natural-v5`,`natural-v6`,`natural-v7`,`natural-v8`,`natural-v9`,`natural-v10`,`natural-v11`,`natural-v12`]),Wa=e=>e===`natural-v5`||e===`natural-v6`||e===`natural-v7`,Ga=e=>e===`natural-v8`||e===`natural-v9`||e===`natural-v10`||e===`natural-v11`||e===`natural-v12`,Ka=e=>e===`natural-v10`,qa=e=>e===`natural-v11`||e===`natural-v12`,Ja,Ya=e=>{let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0},Xa=e=>e&&typeof e.vertexShader==`string`&&e.vertexShader.trim().length>0&&typeof e.fragmentShader==`string`&&e.fragmentShader.trim().length>0&&e.uniforms&&typeof e.uniforms==`object`&&!Array.isArray(e.uniforms)&&Object.values(e.uniforms).every(e=>e&&typeof e==`object`&&Object.hasOwn(e,`value`));function Za({appearanceVersion:e,appearance:t,role:n,geometryOptics:r,variantKey:i,requestedAppearanceVersion:a,tigerAtlasBinding:o}={}){let s=o?.projection,c=a??e;return Ua.includes(c)&&(o?.requestedAppearanceVersion===void 0||o.requestedAppearanceVersion===c)&&e===`natural-v4`&&t===`tiger-eye-banded`&&n===`main-stone`&&gi(r)&&typeof i==`string`&&i.length>0&&o?.occurrenceId===i&&o.role===n&&o.stockId===null&&typeof o.componentId==`string`&&Ha.test(o.verifiedSha256??``)&&Number.isSafeInteger(o.verifiedBytes)&&o.verifiedBytes>0&&s?.algorithm===`jew-studio.private.tiger-atlas.projection.v1`&&s.occurrenceId===i&&Va(s.center,3)&&Va(s.rotation,9)&&Va(s.crop,3)&&Array.isArray(s.identityWords)&&s.identityWords.length===4&&s.identityWords.every(e=>Number.isInteger(e)&&e>=0&&e<=4294967295)&&Number.isFinite(Math.fround(s.inverseDiameter))&&s.inverseDiameter>0}function Qa(e,t,n,r,i){if(!Xa(e))return!1;let a={...e,uniforms:{...e.uniforms}};try{let e=t?.call(n,a,r);if(e!==void 0&&e!==!0||!Xa(a)||i&&i(a)!==!0||!Xa(a))return!1}catch{return!1}return e.vertexShader=a.vertexShader,e.fragmentShader=a.fragmentShader,Object.assign(e.uniforms,a.uniforms),!0}function $a(e,{binding:t,resource:n,onDispose:i=()=>{}}={}){if(!e?.isMeshPhysicalMaterial||e.userData.studioAppearance!==`tiger-eye-banded`||e.userData.studioNaturalDelegate!==`natural-v2`||!t?.projection||!n||typeof n.diagnostics!=`function`||typeof n.ensure!=`function`)return null;if(Ja?.has(e))return Ja.get(e);let a=e.onBeforeCompile,o=e.customProgramCacheKey;if(typeof a!=`function`||typeof o!=`function`)return null;let s=o===r.prototype.customProgramCacheKey,c=s?o.call(e):null,l=()=>String(s?c:o.call(e)),u=t.projection,d=t.requestedAppearanceVersion??`natural-v4`;if(!Ua.includes(d))return null;let f=Ga(d),p=Ka(d),m=qa(d),h=m?ka:p?Ea:Ca,g=m?Aa:Pa,_=m?ja:Fa,v=m?Ma:Ia,y=m?Oa:p?Ta:f?xa:Wa(d)?ya:_a,b={uT221Atlas:{value:null},uT221Center:{value:new B(...u.center)},uT221InverseDiameter:{value:u.inverseDiameter},uT221Rotation:{value:new V().fromArray(u.rotation)},uT221Crop:{value:new B(...u.crop)}},x=!1,S=!1,C=0,w=0,T=0,E=`pending`,D=`source-pending`,ee=null,O=null,k=()=>!x&&e.onBeforeCompile===te&&e.customProgramCacheKey===j,A=()=>k()&&S&&Si()&&n.texture?.isTexture===!0&&b.uT221Atlas.value===n.texture&&n.texture.colorSpace===`srgb`;function j(){return l()+(A()?`/`+y:``)}function te(t,n){C++;let r=A(),i=r?e=>!Ba(e.vertexShader,`#include <common>`)||!Ba(e.vertexShader,`#include <begin_vertex>`)||!Ba(e.fragmentShader,`#include <common>`)||!Ba(e.fragmentShader,za)||!e.vertexShader.includes(`vV14Frame`)||!e.fragmentShader.includes(`#define V14_KIND 6`)||Object.keys(b).some(t=>Object.hasOwn(e.uniforms,t))?!1:f?!Ba(e.fragmentShader,Ra)||!Ba(`
uniform sampler2D uT221Atlas;
uniform vec3 uT221Crop;
varying vec3 vT221Point;
vec3 t221AtlasPigment() {
  vec3 q2 = vT221Point * vT221Point;
  vec3 weights = q2 * q2 + vec3( 0.0001 );
  weights /= weights.x + weights.y + weights.z;
  vec2 base = uT221Crop.xy;
  float span = uT221Crop.z;
  return weights.x * texture2D( uT221Atlas, base + span * vT221Point.yz ).rgb +
    weights.y * texture2D( uT221Atlas, base + span * vT221Point.zx ).rgb +
    weights.z * texture2D( uT221Atlas, base + span * vT221Point.xy ).rgb;
}
`,La)?!1:(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+ma+g+`
`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+ha+_+`
`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+ga.replace(La,h+`
vec3 t221AtlasPigment() {`)).replace(za,Na).replace(Ra,Ra+`
`+v),Object.assign(e.uniforms,b),!0):(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+ma).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+ha),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+ga).replace(za,`diffuseColor.rgb *= t221AtlasPigment() * uV14AlbedoGain;`),Object.assign(e.uniforms,b),!0):null;return k()&&Qa(t,a,e,n,i)?(r&&(w++,E=`active`,D=null,ee=j(),O=Object.freeze({vertexCharacters:t.vertexShader.length,fragmentCharacters:t.fragmentShader.length,vertexFnv1a:Ya(t.vertexShader),fragmentFnv1a:Ya(t.fragmentShader),proof:`factory-composed-JS-source; not driver/link/draw proof`})),!0):(T++,E=`fallback`,D=`atomic-compose-rejected`,!1)}function M(){return!x&&(x=!0,e.removeEventListener(`dispose`,M),Ja.delete(e),b.uT221Atlas.value=null,i(e),!0)}let N={refresh(){if(!k())return!1;let t=n.texture,r=t?.isTexture===!0;return b.uT221Atlas.value===t&&S===r?!1:(S=r,b.uT221Atlas.value=t,E=r?`uncompiled`:n.diagnostics().state===`unavailable`?`fallback`:`pending`,D=r?`awaiting-factory-compile`:`source-unavailable`,e.needsUpdate=!0,!0)},diagnostics(){let n=E===`active`&&A();return{requestedAppearanceVersion:d,baseAppearanceVersion:`natural-v4`,renderedAppearanceVersion:n&&m?`natural-v11`:n&&p?`natural-v10`:n&&f?`natural-v8`:n&&Wa(d)?`natural-v5`:e.userData.studioRenderedAppearanceVersion??null,delegatedMaterialVersion:`natural-v4`,nativeBaseRenderedAppearanceVersion:e.userData.studioRenderedAppearanceVersion??null,materialModel:n&&m?Da:n&&p?wa:n&&f?ba:n&&Wa(d)?va:null,...f?{straightFibre:Sa.id}:{},privateTrial:d===`natural-v4`,occurrenceId:t.occurrenceId,componentId:t.componentId,role:t.role,verifiedSha256:t.verifiedSha256,verifiedBytes:t.verifiedBytes,stockId:t.stockId,state:x?`released`:k()?E:`fallback`,reason:!k()&&!x?`hook-ownership-lost`:D,materialUuid:e.uuid,programKey:k()?j():null,lastComposedKey:ee,compileAttempts:C,acceptedCompositions:w,rejectedCompositions:T,textureId:b.uT221Atlas.value?.id??null,textureUuid:b.uT221Atlas.value?.uuid??null,uniformValues:{center:b.uT221Center.value.toArray(),inverseDiameter:b.uT221InverseDiameter.value,rotation:b.uT221Rotation.value.toArray(),crop:b.uT221Crop.value.toArray()},projection:{occurrenceId:u.occurrenceId,center:[...u.center],inverseDiameter:u.inverseDiameter,rotation:[...u.rotation],crop:[...u.crop],identityWords:[...u.identityWords]},source:tt,shaderProof:O}},release:M};return e.onBeforeCompile=te,e.customProgramCacheKey=j,e.addEventListener(`dispose`,M),(Ja??=new WeakMap).set(e,N),N}var eo=`jew-studio.material.natural.v4`,to=`jew-studio.material.natural.v4/three-0.186.1/physical`,no=`jew-studio.mineral-image-projection.v1`,ro=Object.freeze({id:`jew-studio.mineral-image-source.v1`,appearanceVersion:`natural-v4`,url:new URL(`/assets/mineral-albedo-original-DMBTItrT.png`,``+import.meta.url).href,width:1254,height:1254,encodedBytes:3969394,expectedSha256:`ffcb14ba8d6b0e0ad1d6e305ae51645a913e72615d24297369a45d4f498a9e4d`,transport:Object.freeze({url:`/assets/mineral/larvikite-albedo-lossless-7c0b9096.webp`,encodedBytes:2316784,expectedSha256:`7c0b9096af4621c505fb23c55aa8c49b8e9b2cc2d7dc60fe21d17f10f11e6f9e`}),authoredNotMeasuredOrPhoto:!0,textureFetchesPerFragment:3,logicalRgba8BaseBytes:6290064,logicalRgba8MipBytes:8384072,mipLevels:11,note:`Expected input metadata and arithmetic payload only; not runtime hash verification, measured VRAM or image acceptance.`}),io=`larvikite-matte`,ao=e=>Number.isFinite(e)&&e>0&&Number.isFinite(Math.fround(e))&&Math.fround(e)>0,oo=e=>Number.isFinite(e)&&Number.isFinite(Math.fround(e)),so=e=>e&&[e.x,e.y,e.z].every(oo),co=Object.freeze([[`begin_vertex`,95,2274845183],[`beginnormal_vertex`,104,2514751718],[`defaultnormal_vertex`,912,3127635910],[`normal_vertex`,270,3417178400],[`map_pars_fragment`,45,226020261],[`map_fragment`,215,1754959721],[`roughnessmap_fragment`,170,300469365],[`normal_fragment_begin`,1154,3923353030],[`normal_fragment_maps`,666,840116296]]),lo=new Map;function uo(e,t,n,r){let i=lo.get(e);if(i?.source===t)return i.ok;let a=2166136261;if(typeof t==`string`)for(let e=0;e<t.length;e++)a=Math.imul(a^t.charCodeAt(e),16777619);let o=typeof t==`string`&&t.length===n&&a>>>0===r;return lo.set(e,{source:t,ok:o}),o}var fo=(e,t)=>uo(`physical.vertex`,e,1208,2842448394)&&uo(`physical.fragment`,t,4010,2828379371);function po(){return fo(e.physical?.vertexShader,e.physical?.fragmentShader)&&co.every(([e,t,r])=>uo(e,n[e],t,r))}function mo(e){if(!e||e.length!==16||!Array.from(e).every(oo)||Math.abs(e[3])>1e-8||Math.abs(e[7])>1e-8||Math.abs(e[11])>1e-8||Math.abs(e[15]-1)>1e-8)return!1;let t=[e[0],e[1],e[2]],n=[e[4],e[5],e[6]],r=[e[8],e[9],e[10]],i=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],a=i(t,t),o=i(n,n),s=i(r,r);return![a,o,s].every(ao)||Math.abs(a-o)>1e-6*a||Math.abs(a-s)>1e-6*a||Math.abs(i(t,n))>1e-6*a||Math.abs(i(t,r))>1e-6*a||Math.abs(i(n,r))>1e-6*a?!1:i([t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]],r)>0}function ho(e){let t=1,n=0;for(let r=e;r;r=r.parent){let e,i;if(r.matrixAutoUpdate===!1){if(!mo(r.matrix?.elements))return!1;let t=r.matrix.elements;e=Math.hypot(t[0],t[1],t[2]),i=Math.hypot(t[12],t[13],t[14])}else{let t=r.scale,n=r.quaternion;if(!so(r.position)||!t||![t.x,t.y,t.z].every(ao)||Math.abs(t.x-t.y)>1e-6*t.x||Math.abs(t.x-t.z)>1e-6*t.x||!n||![n.x,n.y,n.z,n.w].every(Number.isFinite)||Math.abs(n.x**2+n.y**2+n.z**2+n.w**2-1)>1e-5)return!1;e=t.x,i=Math.hypot(r.position.x,r.position.y,r.position.z)}if(t*=e,n=e*n+i,!ao(t)||!ao(1/t)||t<1e-12||t>0xe8d4a51000||!oo(n))return!1}return!0}function go(e,t,n){let r=e?.geometry;if(!e?.isMesh||e.isSkinnedMesh||e.isInstancedMesh||e.isBatchedMesh||!r?.isBufferGeometry||r.isInstancedBufferGeometry||Object.values(r.morphAttributes||{}).some(e=>e?.length)||t?.closed!==!0||t?.uv!==!0||!ao(t.localDiameter)||!ao(1/t.localDiameter)||!ho(e))return null;let i=r.getAttribute(`position`),a=r.getAttribute(`normal`),o=r.getAttribute(`uv`),s=r.index;if(!i||!a||!o||i.itemSize!==3||a.itemSize!==3||o.itemSize!==2||!Number.isInteger(i.count)||i.count<4||a.count!==i.count||o.count!==i.count||(s?s.count:i.count)%3!=0)return null;let c=`${i.version}:${a.version}:${o.version}:${s?.version??-1}:${t.localDiameter}`,l=n?.get(r);if(l?.stamp===c&&l.p===i&&l.n===a&&l.uv===o&&l.index===s)return l.frame;let u=[1/0,1/0,1/0],d=[-1/0,-1/0,-1/0];for(let e=0;e<i.count;e++){let t=[i.getX(e),i.getY(e),i.getZ(e)],n=[a.getX(e),a.getY(e),a.getZ(e)],r=Math.hypot(...n);if(!t.every(oo)||!n.every(oo)||!oo(o.getX(e))||!oo(o.getY(e))||!(r>=1e-6&&r<=1e6))return null;for(let e=0;e<3;e++)u[e]=Math.min(u[e],t[e]),d[e]=Math.max(d[e],t[e])}if(s)for(let e=0;e<s.count;e++){let t=s.getX(e);if(!Number.isInteger(t)||t<0||t>=i.count)return null}let f=t.localDiameter,p=d.map((e,t)=>e-u[t]);if(Math.abs(p[0]/f-1)>.005||Math.abs(p[2]/f-1)>.005||p[1]/f<.7||p[1]/f>1.005)return null;let m=u.map((e,t)=>(e+d[t])*.5);if(!m.every(Number.isFinite)||!m.every(e=>Number.isFinite(Math.fround(e))))return null;for(let e=0;e<i.count;e++)if(Math.hypot(i.getX(e)-m[0],i.getY(e)-m[1],i.getZ(e)-m[2])>.505*f)return null;let h=Object.freeze({center:Object.freeze(m),localDiameter:f,inverseDiameter:1/f});return n?.set(r,{stamp:c,p:i,n:a,uv:o,index:s,frame:h}),h}function _o(e){return e?.isMeshStandardMaterial===!0&&e.isMaterial===!0&&e.transparent===!1&&e.opacity===1&&e.flatShading===!1&&e.wireframe===!1&&e.vertexColors===!1&&e.displacementMap===null&&e.alphaMap===null&&e.alphaTest===0&&e.alphaHash===!1&&e.color?.isColor===!0&&[e.color.r,e.color.g,e.color.b].every(e=>oo(e)&&e>=0)&&Number.isFinite(e.roughness)&&e.roughness>=0&&e.roughness<=1&&Number.isFinite(e.metalness)&&e.metalness>=0&&e.metalness<=1&&oo(e.envMapIntensity)&&e.envMapIntensity>=0&&(e.envMap===null||e.envMap?.isTexture===!0)&&e.envMapRotation?.isEuler===!0&&so(e.envMapRotation)&&[`XYZ`,`YXZ`,`ZXY`,`ZYX`,`YZX`,`XZY`].includes(e.envMapRotation.order)&&[0,1,2].includes(e.side)&&e.depthWrite===!0&&e.depthTest===!0&&e.depthFunc===3&&e.colorWrite===!0&&e.blending===1&&e.visible===!0&&e.alphaToCoverage===!1&&e.premultipliedAlpha===!1&&e.polygonOffset===!1&&e.stencilWrite===!1&&e.dithering===!1&&e.precision===null&&e.shadowSide===null&&e.allowOverride===!0&&typeof e.toneMapped==`boolean`&&typeof e.fog==`boolean`&&typeof e.clipIntersection==`boolean`&&typeof e.clipShadows==`boolean`&&(e.clippingPlanes===null||Array.isArray(e.clippingPlanes)&&Array.from(e.clippingPlanes).every(e=>so(e?.normal)&&oo(e.constant)))&&(!e.isMeshPhysicalMaterial||ao(e.ior)&&e.transmission===0)}function vo(e){let t=e?.userData?.studioOriginalColor;return t===void 0?e?.color?.getHex()===16777215:t===16777215}var yo=e=>_o(e)&&vo(e);function bo(e={}){if(!e||typeof e!=`object`||Array.isArray(e))return!1;let{mesh:t,appearance:n,appearanceVersion:r,role:i,occurrenceId:a,geometryOptics:o,nominalSizeMm:s}=e;return r===`natural-v4`&&n===io&&i===`main-stone`&&typeof a==`string`&&a.length>0&&(s===void 0||[4,6,8].includes(s))&&yo(t?.material)&&go(t,o)!==null}var xo=(e,t)=>Array.isArray(e)&&e.length===t&&Array.from({length:t},(t,n)=>Object.hasOwn(e,n)&&Number.isFinite(e[n])).every(Boolean);function So(e){let t=ua({appearance:io,variantKey:e,role:`main-stone`});return t?Object.freeze({algorithm:no,identityWords:t.identityWords,rotation:t.rotation,offset:t.offset,scale:t.scale}):null}function Co(e){if(!e||e.algorithm!==`jew-studio.mineral-image-projection.v1`||!xo(e.rotation,9)||!xo(e.offset,3)||!e.offset.every(e=>e>=0&&e<32)||!Number.isFinite(e.scale)||e.scale<.8399999||e.scale>1.3200001||!xo(e.identityWords,4)||!e.identityWords.every(e=>Number.isInteger(e)&&e>=0&&e<=4294967295))return!1;let t=[e.rotation.slice(0,3),e.rotation.slice(3,6),e.rotation.slice(6,9)],n=(e,t)=>e.reduce((e,n,r)=>e+n*t[r],0);for(let e=0;e<3;e++)for(let r=0;r<3;r++)if(Math.abs(n(t[e],t[r])-+(e===r))>1e-5)return!1;let r=[t[0][1]*t[1][2]-t[0][2]*t[1][1],t[0][2]*t[1][0]-t[0][0]*t[1][2],t[0][0]*t[1][1]-t[0][1]*t[1][0]];return Math.abs(n(r,t[2])-1)<1e-5}Object.freeze([`normalMap`,`bumpMap`,`roughnessMap`,`metalnessMap`,`displacementMap`,`alphaMap`,`emissiveMap`,`lightMap`,`aoMap`,`specularColorMap`,`specularIntensityMap`,`clearcoatMap`,`clearcoatRoughnessMap`,`clearcoatNormalMap`,`anisotropyMap`,`iridescenceMap`,`iridescenceThicknessMap`,`transmissionMap`,`thicknessMap`,`sheenColorMap`,`sheenRoughnessMap`]),Object.freeze([1,0,0,0,1,0,0,0,1]);var wo=`jew-studio.material.natural.v7`,To=`jew-studio.material.natural.v7/three-0.186.1/physical`,Eo=Object.freeze({id:`jew-studio.larvikite-schiller.v7`,appearance:`larvikite-matte`,role:`main-stone`,anchor:`#include <lights_fragment_end>`,authoredNotMeasured:!0,note:`Blue labradorescence flash on bright feldspar cells; authored look, not measured optics.`}),Do=`#include <lights_fragment_end>`,Oo=`#include <lights_fragment_end>
{ // natural-v7 larvikite schiller (blind review 3: FIX)
#ifdef USE_MAP
  vec3 sN = normalize( normal ), sV = normalize( vViewPosition ), sR = reflect( -sV, sN );
  vec3 sq = vMIRadialPoint * 3.6, sc = floor( sq ), sBest = sc; float sD = 9.0;
  for ( int x = -1; x <= 1; x++ ) for ( int y = -1; y <= 1; y++ ) for ( int z = -1; z <= 1; z++ ) {
    vec3 g = sc + vec3( float( x ), float( y ), float( z ) );
    vec3 h = fract( g * vec3( 0.1031, 0.1030, 0.0973 ) ); h += dot( h, h.yxz + 33.33 ); h = fract( ( h.xxy + h.yxx ) * h.zyx );
    vec3 f = g + h; float d = dot( sq - f, sq - f ); if ( d < sD ) { sD = d; sBest = g; }
  }
  vec3 sr = fract( sin( vec3( dot( sBest, vec3( 12.9898, 78.233, 37.719 ) ), dot( sBest, vec3( 39.346, 11.135, 83.155 ) ), dot( sBest, vec3( 73.156, 52.235, 9.151 ) ) ) ) * 43758.5453 );
  vec3 sDir = normalize( mix( fract( sr * 7.13 + 0.31 ) * 2.0 - 1.0, vec3( 0.0, 0.0, 1.0 ), 0.55 ) );
  float sFeld = smoothstep( 0.08, 0.22, dot( miColor, vec3( 0.2126, 0.7152, 0.0722 ) ) );
  float sch = step( 0.5, sr.x ) * sFeld * smoothstep( 0.55, 0.88, dot( sR, sDir ) ) * ( 1.0 - smoothstep( 0.05, 0.55, sD ) );
  reflectedLight.directSpecular += vec3( 0.12, 0.26, 0.70 ) * sch * 1.0;
#endif
}`,ko=Object.freeze([`natural-v4`,`natural-v5`,`natural-v6`,`natural-v7`,`natural-v8`,`natural-v9`,`natural-v10`,`natural-v11`,`natural-v12`]),Ao=Object.freeze([`natural-v7`,`natural-v8`,`natural-v9`,`natural-v10`,`natural-v11`,`natural-v12`]),jo=`larvikite-matte`,Mo=e=>Number.isFinite(e)&&e>0&&Number.isFinite(Math.fround(e))&&Math.fround(e)>0,No=e=>Number.isFinite(e)&&Number.isFinite(Math.fround(e)),Po=e=>e&&[e.x,e.y,e.z].every(No),Fo=new Map;function Io(e,t,n,r){let i=Fo.get(e);if(i?.source===t)return i.ok;let a=2166136261;if(typeof t==`string`)for(let e=0;e<t.length;e++)a=Math.imul(a^t.charCodeAt(e),16777619);let o=typeof t==`string`&&t.length===n&&a>>>0===r;return Fo.set(e,{source:t,ok:o}),o}var Lo=(e,t)=>Io(`physical.vertex`,e,1208,2842448394)&&Io(`physical.fragment`,t,4010,2828379371);function Ro(e){if(!e||e.length!==16||!Array.from(e).every(No)||Math.abs(e[3])>1e-8||Math.abs(e[7])>1e-8||Math.abs(e[11])>1e-8||Math.abs(e[15]-1)>1e-8)return!1;let t=[e[0],e[1],e[2]],n=[e[4],e[5],e[6]],r=[e[8],e[9],e[10]],i=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],a=i(t,t),o=i(n,n),s=i(r,r);return![a,o,s].every(Mo)||Math.abs(a-o)>1e-6*a||Math.abs(a-s)>1e-6*a||Math.abs(i(t,n))>1e-6*a||Math.abs(i(t,r))>1e-6*a||Math.abs(i(n,r))>1e-6*a?!1:i([t[1]*n[2]-t[2]*n[1],t[2]*n[0]-t[0]*n[2],t[0]*n[1]-t[1]*n[0]],r)>0}function zo(e){let t=1,n=0;for(let r=e;r;r=r.parent){let e,i;if(r.matrixAutoUpdate===!1){if(!Ro(r.matrix?.elements))return!1;let t=r.matrix.elements;e=Math.hypot(t[0],t[1],t[2]),i=Math.hypot(t[12],t[13],t[14])}else{let t=r.scale,n=r.quaternion;if(!Po(r.position)||!t||![t.x,t.y,t.z].every(Mo)||Math.abs(t.x-t.y)>1e-6*t.x||Math.abs(t.x-t.z)>1e-6*t.x||!n||![n.x,n.y,n.z,n.w].every(Number.isFinite)||Math.abs(n.x**2+n.y**2+n.z**2+n.w**2-1)>1e-5)return!1;e=t.x,i=Math.hypot(r.position.x,r.position.y,r.position.z)}if(t*=e,n=e*n+i,!Mo(t)||!Mo(1/t)||t<1e-12||t>0xe8d4a51000||!No(n))return!1}return!0}function Bo(e,t,n){let r=e?.geometry;if(!e?.isMesh||e.isSkinnedMesh||e.isInstancedMesh||e.isBatchedMesh||!r?.isBufferGeometry||r.isInstancedBufferGeometry||Object.values(r.morphAttributes||{}).some(e=>e?.length)||t?.closed!==!0||t?.uv!==!0||!Mo(t.localDiameter)||!Mo(1/t.localDiameter)||!zo(e))return null;let i=r.getAttribute(`position`),a=r.getAttribute(`normal`),o=r.getAttribute(`uv`),s=r.index;if(!i||!a||!o||i.itemSize!==3||a.itemSize!==3||o.itemSize!==2||!Number.isInteger(i.count)||i.count<4||a.count!==i.count||o.count!==i.count||(s?s.count:i.count)%3!=0)return null;let c=`${i.version}:${a.version}:${o.version}:${s?.version??-1}:${t.localDiameter}`,l=n?.get(r);if(l?.stamp===c&&l.p===i&&l.n===a&&l.uv===o&&l.index===s)return l.frame;let u=[1/0,1/0,1/0],d=[-1/0,-1/0,-1/0];for(let e=0;e<i.count;e++){let t=[i.getX(e),i.getY(e),i.getZ(e)],n=[a.getX(e),a.getY(e),a.getZ(e)],r=Math.hypot(...n);if(!t.every(No)||!n.every(No)||!No(o.getX(e))||!No(o.getY(e))||!(r>=1e-6&&r<=1e6))return null;for(let e=0;e<3;e++)u[e]=Math.min(u[e],t[e]),d[e]=Math.max(d[e],t[e])}if(s)for(let e=0;e<s.count;e++){let t=s.getX(e);if(!Number.isInteger(t)||t<0||t>=i.count)return null}let f=t.localDiameter,p=d.map((e,t)=>e-u[t]);if(Math.abs(p[0]/f-1)>.005||Math.abs(p[2]/f-1)>.005||p[1]/f<.7||p[1]/f>1.005)return null;let m=u.map((e,t)=>(e+d[t])*.5);if(!m.every(Number.isFinite)||!m.every(e=>Number.isFinite(Math.fround(e))))return null;for(let e=0;e<i.count;e++)if(Math.hypot(i.getX(e)-m[0],i.getY(e)-m[1],i.getZ(e)-m[2])>.505*f)return null;let h=Object.freeze({center:Object.freeze(m),localDiameter:f,inverseDiameter:1/f});return n?.set(r,{stamp:c,p:i,n:a,uv:o,index:s,frame:h}),h}function Vo(e){return e?.isMeshStandardMaterial===!0&&e.isMaterial===!0&&e.transparent===!1&&e.opacity===1&&e.flatShading===!1&&e.wireframe===!1&&e.vertexColors===!1&&e.displacementMap===null&&e.alphaMap===null&&e.alphaTest===0&&e.alphaHash===!1&&e.color?.isColor===!0&&[e.color.r,e.color.g,e.color.b].every(e=>No(e)&&e>=0)&&Number.isFinite(e.roughness)&&e.roughness>=0&&e.roughness<=1&&Number.isFinite(e.metalness)&&e.metalness>=0&&e.metalness<=1&&No(e.envMapIntensity)&&e.envMapIntensity>=0&&(e.envMap===null||e.envMap?.isTexture===!0)&&e.envMapRotation?.isEuler===!0&&Po(e.envMapRotation)&&[`XYZ`,`YXZ`,`ZXY`,`ZYX`,`YZX`,`XZY`].includes(e.envMapRotation.order)&&[0,1,2].includes(e.side)&&e.depthWrite===!0&&e.depthTest===!0&&e.depthFunc===3&&e.colorWrite===!0&&e.blending===1&&e.visible===!0&&e.alphaToCoverage===!1&&e.premultipliedAlpha===!1&&e.polygonOffset===!1&&e.stencilWrite===!1&&e.dithering===!1&&e.precision===null&&e.shadowSide===null&&e.allowOverride===!0&&typeof e.toneMapped==`boolean`&&typeof e.fog==`boolean`&&typeof e.clipIntersection==`boolean`&&typeof e.clipShadows==`boolean`&&(e.clippingPlanes===null||Array.isArray(e.clippingPlanes)&&Array.from(e.clippingPlanes).every(e=>Po(e?.normal)&&No(e.constant)))&&(!e.isMeshPhysicalMaterial||Mo(e.ior)&&e.transmission===0)}function Ho(e){let t=e?.userData?.studioOriginalColor;return t===void 0?e?.color?.getHex()===16777215:t===16777215}var Uo=e=>Vo(e)&&Ho(e),Wo=`
uniform vec3 uMICenter;
uniform float uMIInverseDiameter;
uniform mat3 uMIRotation;
uniform vec3 uMIOffset;
uniform float uMIScale;
varying vec3 vMIRadialPoint;
varying vec3 vMIImagePoint;
`,Go=`
vMIRadialPoint = uMIRotation * ((position - uMICenter) * uMIInverseDiameter);
vMIImagePoint = vMIRadialPoint * uMIScale + uMIOffset;
`,Ko=`
varying vec3 vMIRadialPoint;
varying vec3 vMIImagePoint;
`,qo=`
#ifdef USE_MAP
  vec3 miWeights = vMIRadialPoint * vMIRadialPoint;
  miWeights = miWeights * miWeights + vec3(1e-12);
  miWeights /= dot(miWeights, vec3(1.0));
  // Ordinary SRGB8_ALPHA8 texture samples are already linear. No manual EOTF.
  vec3 miColor = texture2D(map, vMIImagePoint.yz).rgb * miWeights.x
    + texture2D(map, vMIImagePoint.zx).rgb * miWeights.y
    + texture2D(map, vMIImagePoint.xy).rgb * miWeights.z;
  diffuseColor.rgb *= miColor;
#endif
`,Jo=(e,t)=>typeof e==`string`&&e.split(t).length===2,Yo=Object.freeze([`normalMap`,`bumpMap`,`roughnessMap`,`metalnessMap`,`displacementMap`,`alphaMap`,`emissiveMap`,`lightMap`,`aoMap`,`specularColorMap`,`specularIntensityMap`,`clearcoatMap`,`clearcoatRoughnessMap`,`clearcoatNormalMap`,`anisotropyMap`,`iridescenceMap`,`iridescenceThicknessMap`,`transmissionMap`,`thicknessMap`,`sheenColorMap`,`sheenRoughnessMap`]),Xo=new WeakMap,Zo=e=>typeof e==`object`&&!!e&&[Object.prototype,null].includes(Object.getPrototypeOf(e));function Qo(e,t,n){if(!Zo(e))return null;let r=Object.getOwnPropertyDescriptors(e);for(let e of[`vertexShader`,`fragmentShader`,`uniforms`])if(!r[e]||!Object.hasOwn(r[e],`value`)||r[e].writable!==!0)return null;let i=r.vertexShader.value,a=r.fragmentShader.value,o=r.uniforms.value;if(!Lo(i,a)||!Zo(o))return null;let s=Object.getOwnPropertyDescriptors(o);if(Object.values(s).some(e=>!Object.hasOwn(e,`value`))||Object.keys(t).some(e=>Object.hasOwn(s,e))||!s.map||[[i,`#include <common>`],[i,`#include <begin_vertex>`],[a,`#include <common>`],[a,`#include <map_fragment>`]].some(([e,t])=>!Jo(e,t))||n&&!Jo(a,Do))return null;let c=Object.create(Object.getPrototypeOf(o),s);Object.assign(c,t);let l=a.replace(`#include <common>`,`#include <common>
`+Ko).replace(`#include <map_fragment>`,qo);return{vertexShader:{...r.vertexShader,value:i.replace(`#include <common>`,`#include <common>
`+Wo).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+Go)},fragmentShader:{...r.fragmentShader,value:n?l.replace(Do,Oo):l},uniforms:{...r.uniforms,value:c}}}var $o=Object.freeze([1,0,0,0,1,0,0,0,1]);function es(e){e.name=eo+`:shared-color`,e.colorSpace=D,e.format=i,e.type=b,e.internalFormat=null,e.wrapS=e.wrapT=me,e.magFilter=ee,e.minFilter=_,e.generateMipmaps=!0,e.anisotropy=1,e.flipY=!0,e.premultiplyAlpha=!1,e.unpackAlignment=4,e.channel=0,e.mapping=300,e.matrixAutoUpdate=!1,e.offset.set(0,0),e.repeat.set(1,1),e.center.set(0,0),e.rotation=0,e.matrix.identity()}function ts(e={}){if(!e||typeof e!=`object`||Array.isArray(e))return null;let{renderer:t,enabled:n=!1}=e;if(!t||typeof t!=`object`||t.isWebGLRenderer!==!0||n!==!1||Xo.has(t)||Object.hasOwn(e,`imageUrl`))return null;let r=ro.transport.url,i={},a=new Map,o=new WeakMap,s=new WeakMap,c=!1,l=!1,u=!1,d=0,f=!1,p=null,m=!1,h=null,g=0,_=0,v=0,y=0,b=null,x=null,S=null,w=null,T=`unrequested`,E=0,D=0,ee=0,O=0;Xo.set(t,i);function k(e){p===null&&(p=e),c=!1}function A(e,t){return Object.freeze({ready:e,prepared:e,state:T,reason:t,width:e?ro.width:null,height:e?ro.height:null,expectedSha256:ro.expectedSha256,runtimeHashVerified:!1,nativeCompiled:!1,pendingRetirement:!(!l&&!p||!w?.pending&&!w?.cleanupRequested)})}function j(e,t){S||(S=A(e,t),x?.(S),x=null)}function te(){l&&!m&&(!w||!w.pending&&w.cleaned)&&Xo.get(t)===i&&Xo.delete(t)}function M(e){w?.pending&&(T=`retiring-pending`,j(!1,e))}function N(e,t){e.v4Material&&e.mesh.material===e.v4Material&&(e.mesh.material=e.original,v++),e.status=t}function ne(e){let t=e.v4Material;if(t)try{if(t.visible=!1,t.removeEventListener(`dispose`,e.onOwnedDispose),e.materialDisposed)return;e.materialDisposed=!0,g++,t.dispose()}catch{_++,m=!0,k(`owned-material-disposal-failed`)}}function re(){let e=w;if(!e||e.pending||e.cleaned||(e.cleanupRequested=!0,u||d))return;e.cleanupRequested=!1,e.cleaned=!0;let t=e.texture,n=e.nativeSource;try{t&&(t.removeEventListener(`dispose`,e.onDispose),!e.disposalAttempted&&!e.externalDisposed&&(e.disposalAttempted=!0,D++,t.dispose()))}catch{ee++,m=!0,k(`owned-texture-disposal-failed`)}finally{n&&(n.data=null),e.image=null,e.texture=null,e.nativeSource=null,T=l?`released`:`failed`,te()}}function ie(){if(!l){l=!0,c=!1,f=!0;for(let e of a.values())N(e,p?`retired:`+p:`disposed`);for(let e of a.values())ne(e),e.released=!0;a.clear(),f=!1,w?.pending?M(p??`owner-disposed`):re(),te()}}function ae(e){w.texture||(w.texture=e,w.nativeSource=e.source,w.textureId=e.id,w.sourceId=e.source?.id,w.onDispose=()=>{w.cleaned||(w.externalDisposed=!0,O++,m=!0,k(`external-owned-texture-disposal`),M(`external-owned-texture-disposal`))},e.addEventListener(`dispose`,w.onDispose))}function oe(){let e=w;if(!e||!e.returned||!e.event||e.settled)return;e.settled=!0,e.pending=!1;let t=!1,n=e.event.kind===`error`?`source-load-failed`:`source-invalid`;try{if(e.event.kind===`load`){let r=e.event.texture;e.texture||ae(r);let i=r.image;e.image=i;let a=i?.naturalWidth||i?.width,o=i?.naturalHeight||i?.height;t=r===e.texture&&r.isTexture===!0&&r.source===e.nativeSource&&e.nativeSource?.isTextureSource===!0&&a===1254&&o===1254&&!e.externalDisposed,t&&(es(r),T=`ready`,n=`source-prepared`)}}catch{t=!1,n=`source-preparation-failed`}(l||p||!t)&&(T=l?`retiring`:`failed`,re(),t=!1,n=p??(l?`owner-disposed`:n)),e.event=null,j(t,n),te()}function se(){if(b)return b;if(!a.size)return Promise.resolve(A(!1,`no-current-bindings`));if(l||u||d||p)return Promise.resolve(A(!1,`owner-unavailable`));b=new Promise(e=>{x=e});let e=t.capabilities?.maxTextureSize;if(!po()||!Number.isInteger(e)||e<1254)return T=`failed`,j(!1,po()?`texture-capability`:`native-abi`),b;T=`pending`,w={pending:!0,returned:!1,settled:!1,cleaned:!1,cleanupRequested:!1,texture:null,nativeSource:null,image:null,event:null,externalDisposed:!1,disposalAttempted:!1,textureId:null,sourceId:null};let n=(e,t=null)=>{if(!(w.settled||w.event)){w.event={kind:e,texture:t};try{oe()}catch{m=!0,k(`source-callback-failed`),j(!1,`source-callback-failed`)}}};E++;try{let e=new C().load(r,e=>n(`load`,e),void 0,()=>n(`error`));ae(e),es(e),w.returned=!0,oe()}catch{w.returned=!0,T=`failed`,m=!0,k(`source-loader-threw`),j(!1,`source-loader-threw`);try{oe()}catch{}}return b}function ce(){let e=w,t=e?.texture;return T===`ready`&&e.settled&&!e.pending&&!e.cleaned&&!e.externalDisposed&&t?.isTexture===!0&&t.source===e.nativeSource&&t.image===e.image&&t.colorSpace===`srgb`&&t.format===1023&&t.type===1009&&t.internalFormat===null&&!t.isVideoTexture&&!t.isDataTexture&&!t.isCompressedTexture&&!t.isRenderTargetTexture&&Array.isArray(t.mipmaps)&&t.mipmaps.length===0&&t.compareFunction===void 0&&t.wrapS===1002&&t.wrapT===1002&&t.magFilter===1006&&t.minFilter===1008&&t.generateMipmaps===!0&&t.anisotropy===1&&t.flipY===!0&&t.premultiplyAlpha===!1&&t.unpackAlignment===4&&t.channel===0&&t.mapping===300&&t.matrixAutoUpdate===!1&&t.rotation===0&&t.offset.x===0&&t.offset.y===0&&t.repeat.x===1&&t.repeat.y===1&&t.center.x===0&&t.center.y===0&&$o.every((e,n)=>t.matrix.elements[n]===e)}function le(e){let t=e.v4Material,n=e.original;return!e.materialDisposed&&ce()&&t?.isMeshPhysicalMaterial&&Uo(t)&&t.map===w.texture&&Yo.every(e=>t[e]===null)&&t.metalness===0&&t.roughness===.27&&t.ior===1.5&&t.dispersion===0&&t.thickness===0&&t.transmission===0&&t.iridescence===0&&t.clearcoat===0&&t.anisotropy===0&&t.sheen===0&&t.specularIntensity===1&&t.specularColor.r===1&&t.specularColor.g===1&&t.specularColor.b===1&&t.emissive.r===0&&t.emissive.g===0&&t.emissive.b===0&&t.emissiveIntensity===1&&t.side===n.side&&t.envMap===n.envMap&&t.envMapIntensity===n.envMapIntensity&&t.envMapRotation.equals(n.envMapRotation)&&t.clippingPlanes===n.clippingPlanes&&t.clipIntersection===n.clipIntersection&&t.clipShadows===n.clipShadows&&t.fog===n.fog&&t.toneMapped===n.toneMapped&&t.defines&&Object.keys(t.defines).length===2&&t.defines.STANDARD===``&&t.defines.PHYSICAL===``&&t.onBeforeCompile===e.compileHook&&t.customProgramCacheKey===e.programKeyHook}function ue(e,n){let r=So(e.occurrenceId);if(!Co(r)||!ce())return!1;let i=e.original,a=new z({color:16777215,map:w.texture,roughness:.27,metalness:0,ior:1.5,transparent:!1,opacity:1,depthWrite:!0});a.transmission=a.thickness=a.dispersion=a.clearcoat=a.iridescence=a.anisotropy=a.sheen=0,a.specularColor.setRGB(1,1,1),a.specularIntensity=1,a.emissive.setRGB(0,0,0),a.color.copy(i.color),a.side=i.side,a.fog=i.fog,a.toneMapped=i.toneMapped,a.envMap=i.envMap,a.envMapIntensity=i.envMapIntensity,a.envMapRotation.copy(i.envMapRotation),a.clippingPlanes=i.clippingPlanes,a.clipIntersection=i.clipIntersection,a.clipShadows=i.clipShadows,a.name=e.schiller?wo:eo,a.userData={...i.userData,studioAppearance:jo,studioAppearanceVersion:`natural-v4`,studioRenderedAppearanceVersion:`natural-v4`,studioMaterialModel:eo,studioNaturalModel:eo,studioNaturalDelegate:null,studioNaturalStatus:`uncompiled`,studioVariationStatus:`uncompiled`,studioVariation:r,studioNaturalV4Status:`image:selected`,stockKey:null,physicalVerified:!1,studioOriginalColor:16777215,opticalValuesMeasured:!1,projectionVersion:no,authoredImageExpectedSha256:ro.expectedSha256,studioNaturalV4Source:ro},e.schiller&&Object.assign(a.userData,{studioRenderedAppearanceVersion:`natural-v7`,studioMaterialModel:wo,studioNaturalModel:wo,studioNaturalV7Status:`schiller:selected`,studioNaturalV7Schiller:Eo});let o={uMICenter:{value:new B(...n.center)},uMIInverseDiameter:{value:n.inverseDiameter},uMIRotation:{value:new V().fromArray(r.rotation)},uMIOffset:{value:new B(...r.offset)},uMIScale:{value:r.scale}},s=e.schiller?To:to;return a.customProgramCacheKey=()=>s,a.onBeforeCompile=(n,r)=>{d++;try{if(r!==t)return m=!0,k(`compile-renderer-mismatch`),!1;if(p||l||!u||e.materialDisposed||!po()||!le(e))return k(u?`shader-readiness-rejected`:`compile-outside-render-window`),!1;let i=Qo(n,o,e.schiller);return i?!p&&(Object.defineProperties(n,i),e.compiledVersion=a.version,e.status=`active:compiled`,a.userData.studioNaturalStatus=a.userData.studioVariationStatus=`active`,a.userData.studioNaturalV4Status=`image:compiled`,e.schiller&&(a.userData.studioNaturalV7Status=`schiller:compiled`),!0):(k(`shader-template-rejected`),!1)}catch{return k(`shader-preparation-rejected`),!1}finally{d--}},e.descriptor=r,e.v4Material=a,e.frame=n,e.compileHook=a.onBeforeCompile,e.programKeyHook=a.customProgramCacheKey,e.onOwnedDispose=()=>{e.materialDisposed=!0,f||(y++,m=!0,k(`external-owned-material-disposal`))},a.addEventListener(`dispose`,e.onOwnedDispose),!0}function de(e,t,n){if(e.released)return;if(e.mesh.material!==e.original&&e.mesh.material!==e.v4Material){e.status=`detached:external-material`;return}if(!c)return N(e,`off`);if(!t)return N(e,`fallback:native-abi`);if(!n)return N(e,`fallback:source`);if(!Uo(e.original))return N(e,`fallback:original-material`);let r=Bo(e.mesh,e.geometryOptics,s);if(!r)return N(e,`fallback:geometry`);if(e.v4Material&&(e.mesh.geometry!==e.geometry||r.localDiameter!==e.frame.localDiameter||r.center.some((t,n)=>t!==e.frame.center[n])))return N(e,`fallback:changed-frame`);if(!e.v4Material&&!ue(e,r))return N(e,`fallback:identity`);if(!le(e))return N(e,`fallback:owned-material`);e.mesh.material=e.v4Material,e.status=e.compiledVersion===e.v4Material.version?`active:compiled`:`active:selected`}function fe(){if(l||u||d||p)return!1;let e=c&&po(),t=c&&ce();for(let n of a.values())de(n,e,t);return!!(c&&e&&t)}function P(e){let t=o.get(e);return!t||t.released?!1:u||d?(k(`release-during-render`),!1):!p&&(N(t,`released`),t.released=!0,a.delete(t.mesh),f=!0,ne(t),f=!1,!m)}function pe(){return Object.freeze({acceptFrame:!1,terminal:!0,disposed:l,reason:p??`disposed`,quarantined:m,requiresSceneReset:m,pendingRetirement:!!(w?.pending||w?.cleanupRequested),rendererSlotHeld:Xo.get(t)===i,ownedDisposals:g,disposeErrors:_,sourceDisposals:D,sourceDisposeErrors:ee,restoredReferences:v})}return Object.freeze({ensureReady:se,bind(e={}){if(!e||typeof e!=`object`||Array.isArray(e)||l||u||d||p)return null;let{mesh:t,appearance:n,appearanceVersion:r,role:i,occurrenceId:f,geometryOptics:m,nominalSizeMm:h}=e,g=e.requestedAppearanceVersion===void 0?r:e.requestedAppearanceVersion;if(!ko.includes(g))return null;let _=Ao.includes(g);if(r!==`natural-v4`||i!==`main-stone`||n!==jo||typeof f!=`string`||!f.length||h!==void 0&&![4,6,8].includes(h)||!Uo(t?.material)||!Bo(t,m,s))return null;if(a.has(t)){let e=a.get(t);return e.occurrenceId===f&&e.schiller===_&&e.geometry===t.geometry&&e.geometryOptics.localDiameter===m.localDiameter&&(t.material===e.original||t.material===e.v4Material)?e.handle:null}if(c&&(!po()||!ce()))return null;let v={mesh:t,original:t.material,geometry:t.geometry,geometryOptics:m,occurrenceId:f,schiller:_,v4Material:null,descriptor:null,status:`off`,compiledVersion:null,released:!1,materialDisposed:!1},y=Object.freeze({get original(){return v.original},get material(){return v.mesh.material},get v4Material(){return v.v4Material},get descriptor(){return v.descriptor},get status(){return v.status},get schiller(){return v.schiller},release(){return P(y)}});return v.handle=y,a.set(t,v),o.set(y,v),de(v,c&&po(),c&&ce()),y},setEnabled(e){return typeof e!=`boolean`||l||u||d||p||e&&(!a.size||!ce()||!po())?!1:(c=e,fe(),c)},sync:fe,release:P,beforeRender(){return l||u||d||p?!1:(fe(),u=!0,!0)},get failurePending(){return p!==null},contextLost(){return l&&!w?.pending&&!w?.cleanupRequested?!1:(m=!0,k(`context-lost`),M(`context-lost`),!0)},afterRender({completedNormally:e=!0}={}){if(d)return k(`post-boundary-called-inside-callback`),Object.freeze({acceptFrame:!1,terminal:!0,deferred:!0,reason:p,quarantined:m,pendingRetirement:!!w?.pending,requiresSceneReset:!0});let t=u;return u=!1,e!==!0&&(m=!0,k(`native-call-did-not-return-normally`),M(p)),l?(w?.cleanupRequested&&!w.pending&&re(),h=pe(),h):(p?(ie(),h=pe()):(w?.cleanupRequested&&!w.pending&&re(),p?(ie(),h=pe()):h=Object.freeze({acceptFrame:t,terminal:!1,disposed:!1,reason:t?`completed`:`no-render-window`,quarantined:!1,requiresSceneReset:!1,pendingRetirement:!1})),h)},stats(){let e=0,n=0,r=0;for(let t of a.values())t.v4Material&&!t.materialDisposed&&e++,t.v4Material&&t.mesh.material===t.v4Material&&n++,t.status===`active:compiled`&&r++;return{enabled:c,disposed:l,frameOpen:u,failurePending:p!==null,failureReason:p,quarantined:m,bindings:a.size,ownedMaterials:e,selectedMaterials:n,compiledMaterials:r,ownedDisposals:g,externalDisposals:y,disposeErrors:_,restoredReferences:v,sourceState:T,sourcePrepared:!(l||p||!ce()),sourcePending:!!w?.pending,sourceLoads:E,sourceDisposals:D,sourceDisposeErrors:ee,externalSourceDisposals:O,sourceTextureId:w?.textureId??null,sourceContainerId:w?.sourceId??null,ownedTextures:w?.texture&&!w.cleaned?1:0,pendingRetirement:!(!l&&!p||!w?.pending&&!w?.cleanupRequested),rendererSlotHeld:Xo.get(t)===i,preparationReceipt:S,lastReceipt:l?pe():h,textureFetchesPerFragment:3,customUniformFloat32BytesPerMaterial:68,descriptorFloat32BytesPerMaterial:52,descriptorIdentityUint32BytesPerMaterial:16,logicalRgba8BaseBytes:6290064,logicalRgba8MipBytes:8384072,note:`Logical payload/source counts only; no GPU allocation, compile, cleanup, VRAM, FPS or visual proof.`}},dispose(){return l?!m&&!w?.pending&&!w?.cleanupRequested:u||d?(k(`dispose-during-render`),M(p),!1):!p&&(ie(),h=pe(),!m&&!w?.pending&&!w?.cleanupRequested)}})}var ns=`jew-studio.appearance.r43.v1`,rs=Object.freeze({"onyx-polished":Object.freeze([.04,.006]),"moonstone-cloud":Object.freeze([.045,.006]),"amethyst-zoned":Object.freeze([.08,.008]),"turquoise-matrix":Object.freeze([.06,.012]),"lapis-pyrite":Object.freeze([.07,.01]),"garnet-wine":Object.freeze([.065,.006]),"tiger-eye-banded":Object.freeze([.055,.006]),"pearl-ivory":Object.freeze([.025,.004]),"jade-cloud":Object.freeze([.065,.01]),"larvikite-matte":Object.freeze([.07,.014]),"hematite-steel":Object.freeze([.05,.01])});function is(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function as(e){return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)>>>0}function os(e={}){let{appearance:t,variantKey:n,role:r}=e??{};if(typeof n!=`string`||n.length===0||typeof t!=`string`||!Object.hasOwn(rs,t))return null;let i=is(n),a=i&1,o=as(i^is(`${ns}/${t}/${typeof r==`string`?r:``}`)),s=e=>(as(o+Math.imul(e+1,2654435769)>>>0)>>>8)/16777216,c=Object.freeze([s(0),s(1)]),l=Object.freeze([...c,s(2)]),[u,d]=rs[t];return Object.freeze({algorithm:ns,seed:i,variant:a,uvPhase:c,bodyPhase:l,albedoGain:1+u*(2*s(3)-1),roughnessOffset:d*(2*s(4)-1)})}var ss=Object.freeze({"onyx-polished":Object.freeze([.04,.006]),"moonstone-cloud":Object.freeze([.045,.006]),"amethyst-zoned":Object.freeze([.08,.008]),"turquoise-matrix":Object.freeze([.06,.012]),"lapis-pyrite":Object.freeze([.07,.01]),"garnet-wine":Object.freeze([.065,.006]),"tiger-eye-banded":Object.freeze([.055,.006]),"jade-cloud":Object.freeze([.065,.01]),"larvikite-matte":Object.freeze([.07,.014]),"hematite-steel":Object.freeze([.05,.01])}),cs=`jew-studio.appearance.natural.v1`;function ls({appearance:e,variantKey:t,role:n}){if(typeof t!=`string`||t.length===0||typeof e!=`string`||!Object.hasOwn(ss,e))return null;let r=is(t),i=r&1,a=as(r^is(`${cs}/${e}/${typeof n==`string`?n:``}`)),o=e=>(as(a+Math.imul(e+1,2654435769)>>>0)>>>8)/16777216,s=Object.freeze([o(0)*16,o(1)*16,o(2)*16]),[c,l,u,d]=[3,4,5,6].map(e=>2*o(e)-1),f=Math.hypot(c,l,u,d);f<1e-10?(c=l=u=0,d=1):(c/=f,l/=f,u/=f,d/=f);let p=Object.freeze([1-2*(l*l+u*u),2*(c*l+u*d),2*(c*u-l*d),2*(c*l-u*d),1-2*(c*c+u*u),2*(l*u+c*d),2*(c*u+l*d),2*(l*u-c*d),1-2*(c*c+l*l)].map(Math.fround)),[m,h]=ss[e];return Object.freeze({algorithm:cs,seed:r,variant:i,offset:s,rotation:p,scale:Math.fround(.78+.64*o(7)),morphology:Object.freeze([o(8),o(9),o(10),o(11)]),albedoGain:1+m*(2*o(12)-1),roughnessOffset:h*(2*o(13)-1)})}function us(e={}){let t=e??{},n=it(t.appearanceVersion).baseVersion;return n===`legacy-r27`?null:n===`natural-v2`||n===`natural-v3`||n===`natural-v4`?ua(t):n===`id-r43`||t.appearance===`pearl-ivory`?os(t):ls(t)}var ds=`jew-studio.surface-families.v12`,Y=Object.freeze,fs=Y({"mine-rose-opal":Y({coat:Y([.3,.32]),roughness:.52,specular:.6,sheen:Y([.4,.6]),sheenColor:`#f6e4e6`}),"mine-black-tourmaline":Y({coat:Y([.6,.19]),roughness:.48,specular:.8}),"turquoise-matrix":Y({coat:Y([.12,.45]),roughness:.6,specular:.55,sheen:Y([.14,.7]),sheenColor:`#eef6f3`}),"lapis-pyrite":Y({coat:Y([.35,.26]),roughness:.45,specular:.75}),"tiger-eye-banded":Y({coat:Y([.4,.22]),roughness:.4}),"jade-cloud":Y({coat:Y([.5,.2]),roughness:.42,specular:.9}),"mine-unakite-original-bore-v2":Y({coat:Y([.5,.2]),roughness:.5}),"mine-unakite-v1":Y({coat:Y([.5,.2]),roughness:.5}),"mine-banded-agate-v1":Y({coat:Y([.3,.3]),roughness:.4,specular:.75,sheen:Y([.3,.6]),sheenColor:`#efe4d2`}),"mine-carnelian-round-v1":Y({coat:Y([.36,.24]),roughness:.3,specular:.9,sheen:Y([.1,.5]),sheenColor:`#e49a68`})});function ps(e){return typeof e==`string`&&Object.hasOwn(fs,e)?fs[e]:null}function ms(e,{appearance:t}={}){if(!e?.isMeshPhysicalMaterial||e.userData.studioFinish!==`jew-studio.finish.v11`)return!1;e.userData.studioRequestedAppearanceVersion=`natural-v12`;let n=ps(t);return n?(e.clearcoat=n.coat[0],e.clearcoatRoughness=n.coat[1],e.roughness=n.roughness,n.specular!==void 0&&(e.specularIntensity*=n.specular),n.sheen&&(e.sheen=n.sheen[0],e.sheenRoughness=n.sheen[1],e.sheenColor.set(n.sheenColor)),e.userData.studioSurface=ds,!0):!1}var hs=Object.freeze({mevcut:0,dogal:1,"daha-dogal":1.8});function gs(e){let t=null;try{t=new URLSearchParams(typeof e==`string`?e:``).get(`doku`)}catch{return 1}if(t===null)return 1;if(Object.hasOwn(hs,t))return hs[t];let n=Number(t);return Number.isFinite(n)&&t.trim()!==``?Math.min(2,Math.max(0,n)):1}var _s=globalThis.location?gs(globalThis.location.search):0,vs=Object.freeze({glass:Object.freeze({rough:.03,spec:.9,coat:.62,coatRough:.12,bump:.9}),milky:Object.freeze({rough:.012,spec:.96,coat:.9,coatRough:.03,bump:0}),hard:Object.freeze({rough:.05,spec:.92,coat:.78,coatRough:.05,bump:.35}),waxy:Object.freeze({rough:.07,spec:.88,coat:.72,coatRough:.08,bump:.65}),stone:Object.freeze({rough:.06,spec:.9,coat:.82,coatRough:.06,bump:.5}),nacre:Object.freeze({rough:.02,spec:.96,coat:.92,coatRough:.02,bump:.18})}),ys=[[`nacre`,/pearl|shell|nacre/],[`milky`,/rose|milky|moonstone|clear-quartz|snowflake/],[`hard`,/onyx|hematite|tourmaline|pyrite|bronzite|obsidian|larvikite/],[`waxy`,/opal|turquoise|jade|lapis|agate|carnelian|jasper|unakite|aventurine|calcite|amber|tiger|sunstone|rudraksha/],[`glass`,/quartz|citrine|garnet|amethyst|topaz|peridot|labradorite|moonstone|ruby|sapphire|emerald|crystal/]];function bs(e){let t=String(e??``).toLowerCase();for(let[e,n]of ys)if(n.test(t))return e;return`stone`}var xs=128,Ss=16;function Cs(e=xs){let t=1592594996,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),r=t=>{let r=Float32Array.from({length:t*t},n);return(n,i)=>{let a=n/e*t,o=i/e*t,s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,d=l*l*(3-2*l),f=u*u*(3-2*u),p=(e,n)=>r[n%t*t+e%t],m=p(s,c)*(1-d)+p(s+1,c)*d,h=p(s,c+1)*(1-d)+p(s+1,c+1)*d;return m*(1-f)+h*f}},i=r(Ss/2),a=r(Ss),o=new Uint8Array(e*e*4);for(let t=0;t<e;t++)for(let n=0;n<e;n++){let r=Math.min(1,Math.max(0,.62*i(n,t)+.38*a(n,t))),s=(t*e+n)*4;o[s]=o[s+1]=o[s+2]=Math.round(r*255),o[s+3]=255}return o}function ws(){let e=new P(Cs(),xs,xs,i,b);return e.name=`jew-studio.stone-micro-relief.v1`,e.colorSpace=``,e.wrapS=e.wrapT=te,e.magFilter=ee,e.minFilter=_,e.generateMipmaps=!0,e.repeat.set(3,3),e.needsUpdate=!0,e}function Ts(e,t){let n=vs[bs(e)],r=Math.min(2,Math.max(0,t));return{cls:bs(e),rough:n.rough*r,spec:Math.max(.4,1-(1-n.spec)*r),coat:Math.max(.3,1-(1-n.coat)*r),coatRough:n.coatRough*r,bump:n.bump*r}}function Es(e){return e.onBeforeCompile!==r.prototype.onBeforeCompile||e.customProgramCacheKey!==r.prototype.customProgramCacheKey}function Ds(e,{appearance:t,level:n=_s,texture:r}={}){if(!(n>0)||!e?.isMeshPhysicalMaterial||e.userData.studioNaturalness!==void 0)return!1;let i=Ts(t,n);return e.roughness=Math.min(1,e.roughness+i.rough),e.specularIntensity!==void 0&&(e.specularIntensity*=i.spec),e.clearcoat>0&&(e.clearcoat*=i.coat,e.clearcoatRoughness=Math.min(1,e.clearcoatRoughness+i.coatRough)),r&&i.bump>0&&!e.bumpMap&&!Es(e)&&(e.bumpMap=r,e.bumpScale=i.bump),e.userData.studioNaturalness={level:n,cls:i.cls},!0}var Os=`jew-studio.stone-fields.natural.v1`,ks=(e,t,n,r,i)=>Object.freeze({kind:e,low:Object.freeze(t),high:Object.freeze(n),roughness:r,spread:i}),As=Object.freeze({"onyx-polished":ks(0,[.014,.019,.025],[.045,.052,.063],.13,.045),"moonstone-cloud":ks(1,[.72,.75,.75],[.9,.9,.86],.145,.045),"amethyst-zoned":ks(2,[.24,.1,.36],[.59,.4,.7],.145,.045),"turquoise-matrix":ks(3,[.18,.49,.48],[.39,.7,.65],.26,.035),"lapis-pyrite":ks(4,[.026,.055,.24],[.14,.28,.53],.23,.055),"garnet-wine":ks(5,[.17,.014,.038],[.38,.055,.105],.135,.045),"tiger-eye-banded":ks(6,[.26,.16,.065],[.46,.3,.12],.155,.035),"jade-cloud":ks(7,[.17,.31,.21],[.51,.62,.42],.2,.065),"larvikite-matte":ks(8,[.2,.25,.26],[.63,.67,.65],.35,.11),"hematite-steel":ks(9,[.28,.3,.32],[.42,.44,.47],.17,.07)});function js(e,t,n,r){let i=Math.imul(e+1013,374761393)^Math.imul(t+1619,668265263)^Math.imul(n+733,1442695041)^Math.imul(r+29,2654435769);return i=Math.imul(i^i>>>16,2246822507),i=Math.imul(i^i>>>13,3266489909),(i^i>>>16)>>>24&255}function Ms(){let e=new Uint8Array(32**3*4);for(let t=0;t<32;t++)for(let n=0;n<32;n++)for(let r=0;r<32;r++){let i=((t*32+n)*32+r)*4;for(let a=0;a<4;a++)e[i+a]=js(r,n,t,a)}return e}var Ns=`
uniform mat3 uR52Rotation;
uniform vec3 uR52Offset;
uniform float uR52Scale;
uniform float uR52Diameter;
varying vec3 vR52Point;
varying float vR52Frame;
float r52RigidBasis( mat3 basis ) {
  vec3 lengths = vec3( length( basis[0] ), length( basis[1] ), length( basis[2] ) );
  float small = min( lengths.x, min( lengths.y, lengths.z ) );
  float large = max( lengths.x, max( lengths.y, lengths.z ) );
  if ( !( small > 1e-8 && large <= small * 1.001 ) ) return 0.0;
  mat3 unitBasis = basis / small;
  float shear = max( abs( dot( unitBasis[0], unitBasis[1] ) ),
    max( abs( dot( unitBasis[0], unitBasis[2] ) ), abs( dot( unitBasis[1], unitBasis[2] ) ) ) );
  float determinant = abs( dot( cross( unitBasis[0], unitBasis[1] ), unitBasis[2] ) );
  return shear <= 0.001 && determinant >= 0.999 && determinant <= 1.004 ? 1.0 : 0.0;
}
`,Ps=`
vR52Point = uR52Rotation * ( position / uR52Diameter ) * uR52Scale + uR52Offset;
vR52Frame = 0.0;
#if !defined( USE_SKINNING ) && !defined( USE_MORPHTARGETS ) && !defined( USE_MORPHNORMALS ) && !defined( USE_INSTANCING_MORPH ) && !defined( USE_DISPLACEMENTMAP )
  mat3 r52Basis = mat3( 1.0 );
  float r52Stages = 1.0;
  #ifdef USE_BATCHING
    r52Stages *= r52RigidBasis( mat3( batchingMatrix ) );
    r52Basis = mat3( batchingMatrix ) * r52Basis;
  #endif
  #ifdef USE_INSTANCING
    r52Stages *= r52RigidBasis( mat3( instanceMatrix ) );
    r52Basis = mat3( instanceMatrix ) * r52Basis;
  #endif
  r52Stages *= r52RigidBasis( mat3( modelViewMatrix ) );
  vR52Frame = r52Stages * r52RigidBasis( mat3( modelViewMatrix ) * r52Basis );
#endif
`,Fs=`
uniform sampler3D uR52Field;
uniform vec4 uR52Morph;
uniform float uR52Scale;
uniform float uR52AlbedoGain;
uniform float uR52RoughnessOffset;
varying vec3 vR52Point;
varying float vR52Frame;

float r52Footprint( vec3 p ) {
  vec3 width = fwidth( p );
  return max( width.x, max( width.y, width.z ) );
}
vec4 r52Noise( vec3 p ) {
  vec3 cell = floor( p ), f = fract( p );
  f = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 );
  // No explicit coordinate wrap: repeat addressing keeps derivatives across
  // the 32-cell boundary continuous. LOD0 cubic lattice, not a UV atlas.
  vec4 value = textureLod( uR52Field, ( cell + f + 0.5 ) / 32.0, 0.0 );
  // High-frequency fields retire to their mean before becoming unresolved.
  // This is bounded approximate antialiasing, not an exact pixel-area integral.
  return mix( value, vec4( 0.5 ), smoothstep( 0.45, 1.25, r52Footprint( p ) ) );
}
// R65 angular aggregate: four fixed taps, no Voronoi search or extra texture.
// The affine tetrahedra retain angular boundaries but remain C0 at all faces.
// Coordinate-order ties have a zero intervening weight, so either side agrees.
float r65TetraMix( float a, float b, float c, float d, float high, float middle, float low ) {
  return a * ( 1.0 - high ) + b * ( high - middle ) + c * ( middle - low ) + d * low;
}
vec4 r65Angular( vec3 p ) {
  vec3 cell = floor( p ), f = fract( p );
  vec3 first, second, order;
  if ( f.x >= f.y ) {
    if ( f.y >= f.z ) {
      first = vec3( 1.0, 0.0, 0.0 ); second = vec3( 1.0, 1.0, 0.0 ); order = f.xyz;
    } else if ( f.x >= f.z ) {
      first = vec3( 1.0, 0.0, 0.0 ); second = vec3( 1.0, 0.0, 1.0 ); order = f.xzy;
    } else {
      first = vec3( 0.0, 0.0, 1.0 ); second = vec3( 1.0, 0.0, 1.0 ); order = f.zxy;
    }
  } else {
    if ( f.x >= f.z ) {
      first = vec3( 0.0, 1.0, 0.0 ); second = vec3( 1.0, 1.0, 0.0 ); order = f.yxz;
    } else if ( f.y >= f.z ) {
      first = vec3( 0.0, 1.0, 0.0 ); second = vec3( 0.0, 1.0, 1.0 ); order = f.yzx;
    } else {
      first = vec3( 0.0, 0.0, 1.0 ); second = vec3( 0.0, 1.0, 1.0 ); order = f.zyx;
    }
  }
  vec4 a = textureLod( uR52Field, ( cell + 0.5 ) / 32.0, 0.0 );
  vec4 b = textureLod( uR52Field, ( cell + first + 0.5 ) / 32.0, 0.0 );
  vec4 c = textureLod( uR52Field, ( cell + second + 0.5 ) / 32.0, 0.0 );
  vec4 d = textureLod( uR52Field, ( cell + 1.5 ) / 32.0, 0.0 );
  vec4 value = vec4(
    r65TetraMix( a.r, b.r, c.r, d.r, order.x, order.y, order.z ),
    r65TetraMix( a.g, b.g, c.g, d.g, order.x, order.y, order.z ),
    r65TetraMix( a.b, b.b, c.b, d.b, order.x, order.y, order.z ),
    r65TetraMix( a.a, b.a, c.a, d.a, order.x, order.y, order.z ) );
  return mix( value, vec4( 0.5 ), smoothstep( 0.45, 1.25, r52Footprint( p ) ) );
}
float r65FibreDensity( float coarse, float fine, float bundle ) {
  return clamp( ( 0.52 + 0.16 * bundle ) * coarse +
    ( 0.34 - 0.16 * bundle ) * fine + 0.14 * bundle, 0.0, 1.0 );
}
float r65FibreExitWeight( float k, float nearDensity, float farDensity ) {
  float density = clamp( 0.65 * nearDensity + 0.35 * farDensity, 0.0, 1.0 );
  float start = 0.025 + 0.055 * ( 1.0 - density );
  float width = 0.28 + 0.10 * ( 1.0 - density );
  return smoothstep( start, start + width, k );
}
vec4 r52Signals( vec3 p ) {
  vec4 warp = r52Noise( p * 1.37 + vec3( 2.1, 5.4, 9.2 ) );
  vec3 q = p + ( warp.xyz - 0.5 ) * ( 0.12 + 0.30 * uR52Morph.w );
  #if R52_KIND == 6
    // Fibres run along field X; the R11 optical crystal axis is the same
    // rotated object axis. Restrained lateral bend, never a painted light band.
    vec4 a = r52Noise( q * vec3( 0.70, 12.0, 12.0 ) );
    float fine = 26.0 + 8.0 * uR52Morph.x;
    vec4 b = r52Noise( q * vec3( 1.15, fine, fine ) + vec3( 1.2, 7.1, 3.4 ) );
    return vec4( r65FibreDensity( a.r, b.r, warp.r ),
      r65FibreDensity( a.g, b.g, warp.g ), b.b, warp.a );
  #elif R52_KIND == 8
    // Small irregular mineral domains, not the old repeating UV plates.
    vec4 grain = r65Angular( q * ( 10.0 + 4.0 * uR52Morph.x ) );
    vec4 fine = r52Noise( q * ( 21.0 + 5.0 * uR52Morph.y ) + vec3( 3.4, 7.2, 1.7 ) );
    return vec4( grain.r, grain.g, fine.b, 0.72 * grain.a + 0.28 * fine.a );
  #else
    vec4 a = r52Noise( q * ( 2.1 + 0.7 * uR52Morph.x ) );
    vec4 b = r52Noise( q * ( 5.4 + 2.8 * uR52Morph.y ) + vec3( 3.4, 7.2, 1.7 ) );
    vec4 fields = vec4( 0.68 * a.r + 0.32 * b.r, 0.72 * a.g + 0.28 * b.g, b.b, a.a );
    #if R52_KIND == 2
      float phase = q.x * ( 5.0 + 3.0 * uR52Morph.y ) + 2.2 * ( a.g - 0.5 );
      float zone = 0.5 + 0.5 * sin( phase ) * ( 1.0 - smoothstep( 1.0, 3.0, fwidth( phase ) ) );
      fields.r = mix( fields.r, zone, 0.12 + 0.18 * uR52Morph.z );
    #elif R52_KIND == 4
      fields.b = r52Noise( q * ( 52.0 + 12.0 * uR52Morph.z ) + vec3( 9.7, 2.3, 5.1 ) ).b;
    #endif
    return fields;
  #endif
}
// Scalar morphology functions also receive independent arithmetic tests from
// these EXACT declarations. Density/width controls change occupied areas and
// spatial form, not only uniform hue or brightness.
float r52Vein( float distance, float width, float derivative ) {
  float aa = max( 0.004, derivative * 0.65 );
  return 1.0 - smoothstep( width * 0.65, width + aa, distance );
}
float r52Fleck( float field, float density, float derivative ) {
  float threshold = 0.92 - 0.07 * density;
  float aa = max( 0.025, derivative * 0.65 );
  return smoothstep( threshold - aa, threshold + aa, field );
}
float r52MatrixCoverage( float coverage, float footprint ) {
  // Noise fading to .5 can land ON an isoband; retire the final occupancy too
  // so unresolved turquoise cannot turn into a uniformly brown bead.
  return coverage * ( 1.0 - smoothstep( 0.045, 0.13, footprint ) );
}
float r65AggregateTone( float grain, float neighbor, float fine, float derivative ) {
  float aa = max( 0.045, min( 0.12, derivative * 0.65 ) );
  float mineral = 0.60 * smoothstep( 0.39 - aa, 0.39 + aa, grain ) +
    0.40 * smoothstep( 0.58 - aa, 0.58 + aa, neighbor );
  return clamp( 0.28 + 0.36 * mineral + 0.10 * ( fine - 0.5 ), 0.23, 0.69 );
}
float r65ClusteredFleck( float fine, float cluster, float density, float derivative, float footprint ) {
  // Smaller, locally grouped inclusions. AA is capped; the final mask retires
  // before an unresolved noise mean or wide threshold can become global glitter.
  float point = r52Fleck( fine, 0.50 * density, min( derivative, 0.055 ) );
  return point * smoothstep( 0.48, 0.73, cluster ) *
    ( 1.0 - smoothstep( 0.009, 0.027, footprint ) );
}
float r65MatrixBranch( float distance, float gate, float widthControl, float breakup, float derivative ) {
  float width = 0.004 + 0.036 * widthControl * widthControl;
  float aa = max( 0.004, min( 0.028, derivative * 0.5 ) );
  float edge = 1.0 - smoothstep( width * 0.35, width + aa, distance );
  return edge * smoothstep( 0.28, 0.72, gate ) * smoothstep( 0.32, 0.64, breakup );
}
float r65MatrixDeposit( float field, float edgeNoise, float gate, float density ) {
  float threshold = 0.68 - 0.07 * density + 0.10 * ( edgeNoise - 0.5 );
  return smoothstep( threshold, threshold + 0.13, field ) * gate * 0.80;
}
vec2 r52Density( vec3 p ) {
  vec4 s = r52Signals( p );
  #if R52_KIND == 2
    return vec2( 0.06 + 0.88 * s.r, 0.04 + 0.78 * s.g * s.g );
  #elif R52_KIND == 5
    return vec2( smoothstep( 0.27, 0.73, s.r ), smoothstep( 0.28, 0.75, s.g ) );
  #elif R52_KIND == 6
    return vec2( smoothstep( 0.25, 0.76, s.r ), smoothstep( 0.23, 0.78, s.g ) );
  #else
    return vec2( 0.08 + 0.84 * s.r, 0.08 + 0.84 * s.g );
  #endif
}
vec4 r52Surface( vec3 p ) {
  vec4 s = r52Signals( p );
  float tone = s.r;
  float finish = r52BaseRoughness + r52RoughnessSpread * s.a;
  #if R52_KIND == 0
    tone = clamp( 0.22 + 0.48 * s.r, 0.0, 1.0 );
  #elif R52_KIND == 1 || R52_KIND == 7
    tone = 0.62 * s.r + 0.38 * s.g;
  #elif R52_KIND == 5
    tone = smoothstep( 0.27, 0.73, s.r );
  #elif R52_KIND == 6
    tone = 0.26 + 0.52 * s.a + 0.025 * ( s.r - 0.5 );
  #elif R52_KIND == 8
    tone = r65AggregateTone( s.r, s.g, s.b, max( fwidth( s.r ), fwidth( s.g ) ) );
    finish = 0.46 - 0.11 * tone + 0.025 * ( s.b - 0.5 );
  #endif
  vec3 color = mix( r52Low, r52High, tone );
  #if R52_KIND == 2
    color = mix( color, r52Pale, 0.24 * s.g * s.g );
  #elif R52_KIND == 3
    float gate = smoothstep( 0.25 + 0.28 * uR52Morph.z, 0.78, s.a );
    float width = clamp( 0.30 * uR52Morph.y + 0.70 * s.b, 0.0, 1.0 );
    float distance = abs( s.r - ( 0.43 + 0.12 * s.b ) );
    float primary = r65MatrixBranch( distance, gate, width, 0.40 * s.g + 0.60 * s.b, fwidth( s.r ) );
    float secondary = r65MatrixBranch( abs( s.g - ( 0.44 + 0.07 * s.b ) ), gate,
      0.20 + 0.70 * s.r, s.b, fwidth( s.g ) ) * 0.55 * smoothstep( 0.45, 0.72, s.r );
    float vein = max( primary, secondary );
    float deposit = r65MatrixDeposit( s.b, s.r, gate, uR52Morph.z );
    float matrix = r52MatrixCoverage( max( vein, deposit ), r52Footprint( p ) );
    color = mix( color, mix( r52MatrixLow, r52MatrixHigh, s.b ), matrix );
    finish += 0.11 * matrix;
  #elif R52_KIND == 4
    float fleck = r65ClusteredFleck( s.b, s.a, uR52Morph.z, fwidth( s.b ), r52Footprint( p ) );
    // Fade sparse inclusions when their footprint exceeds their width; avoid
    // frozen pinpricks at distance. No metallic/emissive glitter is added.
    fleck *= 1.0 - smoothstep( 0.025, 0.085, r52Footprint( p ) );
    float pale = smoothstep( 0.62, 0.83, s.g ) * ( 0.12 + 0.28 * uR52Morph.w );
    color = mix( mix( color, r52Pale, pale ), r52Ochre, fleck * 0.70 );
    // A quiet polished inclusion responds to native light; never emissive paint.
    finish -= 0.055 * fleck;
  #endif
  return vec4( color, finish );
}
`,Is=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Ls=e=>`vec3( ${e.map(e=>Is(e).toFixed(9)).join(`, `)} )`;function Rs(e){let t=As[e];if(!Object.hasOwn(As,e))throw RangeError(`Unsupported natural stone family`);return`#define R52_KIND ${t.kind}\nconst vec3 r52Low = ${Ls(t.low)}, r52High = ${Ls(t.high)};\nconst float r52BaseRoughness = ${t.roughness.toFixed(6)}, r52RoughnessSpread = ${t.spread.toFixed(6)};\nconst vec3 r52Pale = ${Ls(e===`amethyst-zoned`?[.7,.62,.76]:[.54,.56,.6])};\nconst vec3 r52MatrixLow = ${Ls([.13,.09,.045])}, r52MatrixHigh = ${Ls([.48,.34,.18])};\nconst vec3 r52Ochre = ${Ls(e===`lapis-pyrite`?[.52,.4,.19]:[.66,.49,.19])};\n`+Fs}var zs=`three-0.186.1`,Bs=e=>Number.isFinite(e)&&e>0&&Number.isFinite(Math.fround(e))&&Math.fround(e)>0,Vs=(e,t)=>typeof e==`string`&&e.split(t).length===2,Hs=(e,t,n)=>e.replace(t,()=>n),Us=e=>{let t=new k(e);return new B(t.r,t.g,t.b)},Ws=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function Gs(e){return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)>>>0}function Ks(e){let t=[2166136261,2654435769,608135816,3084996962];for(let n=0;n<e.length;n++)for(let r=0;r<4;r++)t[r]=Math.imul(t[r]^e.charCodeAt(n)+r*65537,16777619+r*2);return t.map((t,n)=>Gs(t^Math.imul(e.length+1,2654435769+n*2)))}function qs({appearance:e,role:t,variantKey:n}={}){if(!Le(e)||typeof n!=`string`||!n.length)return null;let r=Object.freeze(Ks(n)),i=Ks(`${We.generator}/${e}/${typeof t==`string`?t:``}`),a=r.map((e,t)=>Gs(e^i[t])),o=e=>(Gs(a[e%4]^a[(e+1)%4]^Math.imul(e+1,2654435769))>>>8)/16777216,s=Math.sqrt(1-o(3)),c=Math.sqrt(o(3)),l=2*Math.PI*o(4),u=2*Math.PI*o(5),[d,f,p,m]=[s*Math.sin(l),s*Math.cos(l),c*Math.sin(u),c*Math.cos(u)],h=Object.freeze([1-2*(f*f+p*p),2*(d*f+p*m),2*(d*p-f*m),2*(d*f-p*m),1-2*(d*d+p*p),2*(f*p+d*m),2*(d*p+f*m),2*(f*p-d*m),1-2*(d*d+f*f)].map(Math.fround)),[g,_]=Pe[e].identityRanges;return Object.freeze({algorithm:We.generator,seed:r[0],identityWords:r,variant:r[0]&1,rotation:h,offset:Object.freeze([o(0)*32,o(1)*32,o(2)*32]),scale:Math.fround(.87+.38*o(6)),morphology:Object.freeze([o(7),o(8),o(9),o(10)]),albedoGain:1+g*(2*o(11)-1),roughnessOffset:_*(2*o(12)-1)})}var Js=`
varying vec3 vQAxisX;
varying vec3 vQAxisY;
varying vec3 vQAxisZ;
`,Ys=`
vQAxisX = vec3(1.0,0.0,0.0);
vQAxisY = vec3(0.0,1.0,0.0);
vQAxisZ = vec3(0.0,0.0,1.0);
#if !defined(USE_SKINNING) && !defined(USE_MORPHTARGETS) && !defined(USE_MORPHNORMALS) && !defined(USE_INSTANCING_MORPH) && !defined(USE_DISPLACEMENTMAP)
  if (vV14Frame > 0.5) {
    mat3 qBasis = mat3(modelViewMatrix) * v14Basis;
    qBasis /= length(qBasis[0]);
    vQAxisX = qBasis * vec3(uV14Rotation[0].x, uV14Rotation[1].x, uV14Rotation[2].x);
    vQAxisY = qBasis * vec3(uV14Rotation[0].y, uV14Rotation[1].y, uV14Rotation[2].y);
    vQAxisZ = qBasis * vec3(uV14Rotation[0].z, uV14Rotation[1].z, uV14Rotation[2].z);
  }
#endif
`,Xs=`
uniform sampler3D uQField;
uniform vec4 uQMorph;
uniform vec4 uQShape;
uniform vec3 uQLow;
uniform vec3 uQHigh;
uniform vec3 uQAccent;
uniform vec2 uQFinish;
uniform vec2 uQRoughLimits;
uniform float uQAlbedoGain;
uniform float uQRoughOffset;
uniform float uQDepth;
uniform float uV14Scale;
varying vec3 vV14Point;
varying float vV14Frame;
#if Q_GRAMMAR == 1 || Q_GRAMMAR == 2
varying vec3 vQAxisX;
varying vec3 vQAxisY;
varying vec3 vQAxisZ;
#endif
float qFoot(vec3 p) { vec3 w = fwidth(p); return max(w.x,max(w.y,w.z)); }
vec4 qNoise(vec3 p) {
  vec3 cell = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec4 n = textureLod(uQField, (cell + f + 0.5) / 32.0, 0.0);
  return mix(n, vec4(0.5), smoothstep(.42,1.2,qFoot(p)));
}
vec3 qWarp(vec3 p) {
  vec2 a = qNoise(p * 1.8 + vec3(4.1,1.7,9.2)).rg;
  return p + (vec3(a, .55*a.x+.45*a.y)-.5) * (.08 + .13*uQMorph.w);
}
// Long, thin 3D rutile needles; orientation is transformed in the SAME rigid
// material frame as the quartz cloud. No pole/sphere UV/2D sprites.
float qNeedles(vec3 p) {
  vec3 q = p * (6.3 + 1.8*uQMorph.y);
  vec2 a = fract(vec2(dot(q,vec3(.31,.93,.19)), dot(q,vec3(.87,-.23,.43)))+vec2(.21,.48))-.5;
  vec2 b = fract(vec2(dot(q,vec3(.22,.43,.88)), dot(q,vec3(.93,-.15,.25)))+vec2(.51,.12))-.5;
  vec2 c = fract(vec2(dot(q,vec3(.72,.21,.65)), dot(q,vec3(.47,.76,-.43)))+vec2(.31,.74))-.5;
  float width = max(.016, 1.15*qFoot(q));
  float needles = max(1.0-smoothstep(width,width*1.8,length(a)),
    max(1.0-smoothstep(width,width*1.8,length(b)), 1.0-smoothstep(width,width*1.8,length(c))));
  float strands = smoothstep(.28,.64,qNoise(p*2.2 + vec3(3.,7.,1.)).b);
  return needles * strands * uQShape.y;
}
vec4 qSignals(vec3 p) {
  vec3 q = qWarp(p);
  vec4 n = qNoise(q * (2.8+.7*uQMorph.x));
  vec4 d = qNoise(q * (6.2+1.4*uQMorph.y) + vec3(8.2,3.1,6.7));
#if Q_GRAMMAR == 0 || Q_GRAMMAR == 4
  // Nested curved iso-distance shells on warped object-space volumes: rings,
  // broad chalcedony clouds and sparse independent veins.
  vec3 center = vec3(.23*(uQMorph.x-.5),.19*(uQMorph.y-.5),.18*(uQMorph.z-.5));
  float r = length((q-center) * vec3(.9,1.14,.94));
  float wave = sin((17.0+16.0*uQShape.x)*r+5.0*(n.g-.5)+2.8*(d.b-.5));
  float band = .5 + .5*wave;
  float vein = 1.0-smoothstep(.028,.065+2.0*fwidth(n.b),abs(n.b-.53));
  float cloud = .7*n.r + .3*d.g;
  #if Q_GRAMMAR == 4
    float dome = smoothstep(.30,.72,n.b) * smoothstep(.35,.73,d.g);
    float layer = smoothstep(.62,.93,band) * dome;
    return vec4(cloud,band,vein,layer);
  #else
    return vec4(cloud,band,vein,.5*(n.g+d.r));
  #endif
#elif Q_GRAMMAR == 1
  float veil = .67*n.r + .33*d.g;
  float fracture = 1.0-smoothstep(.018,.075+1.6*fwidth(d.a),abs(d.a-.54));
  return vec4(veil, qNeedles(q), fracture, d.b);
#elif Q_GRAMMAR == 2
  float layer = .5+.5*sin(dot(q,vec3(1.0,.51,.78)) * (14.0+5.0*uQMorph.z)+2.1*(n.r-.5));
  float plate = 1.0-smoothstep(.025,.095+1.5*fwidth(layer),abs(layer-.66));
  return vec4(.6*n.r+.4*d.g,layer,plate,d.b);
#else
  // Platy inclusions, not arbitrary uniform sparkly pixels: small coherent
  // mica-bearing domains + orientation-bound planar flecks.
  vec4 m = qNoise(q*10.3 + vec3(5.3,8.1,2.7));
  float strata = .5+.5*sin(dot(q,vec3(.58,.91,.30))*37.0 + 3.1*(n.r-.5));
  float fleck = smoothstep(.73,.90,m.b) * smoothstep(.77,.91,strata) *
    smoothstep(.58,.85,d.a) * uQShape.x;
  fleck *= 1.0-smoothstep(.055,.19,qFoot(q)*10.3);
  return vec4(.60*n.r+.40*d.g,fleck,strata,d.b);
#endif
}
vec4 qPaint(vec4 s) {
  float tone = clamp(.5+(s.x-.5)*(1.1+uQShape.w),0.0,1.0);
  vec3 colour = mix(uQLow,uQHigh,tone);
  float finish = uQFinish.x + uQFinish.y * s.w;
#if Q_GRAMMAR == 0
  float bands = (smoothstep(.48,.72,s.y)-smoothstep(.85,.98,s.y)) * uQShape.x;
  colour = mix(colour,uQAccent,.60*bands + .16*uQShape.z*s.w);
  colour = mix(colour,uQLow,s.z*uQShape.w*.43);
#elif Q_GRAMMAR == 4
  colour = mix(colour,uQAccent,.28*s.y + .46*s.w);
  colour = mix(colour,uQLow,.24*s.z);
  finish = max(.11,finish-.05*s.w);
#elif Q_GRAMMAR == 1
  colour = mix(colour,uQAccent,.68*s.y + .20*uQShape.z*s.z);
  colour = mix(colour,uQHigh,.15*uQShape.x*(s.x+s.w));
  finish -= .035*s.y;
#elif Q_GRAMMAR == 2
  colour = mix(colour,uQAccent,.16*uQShape.y*s.w + .44*uQShape.z*s.z);
  colour = mix(colour,uQLow,.20*uQShape.x*(1.0-s.y));
  finish += .09*s.z;
#else
  colour = mix(colour,uQAccent,.65*s.y*uQShape.y);
  colour = mix(colour,uQLow,.14*s.z*uQShape.z);
  finish -= .13*s.y;
#endif
  return vec4(colour,finish);
}
`,Zs=`
vec4 qSurface = vec4(.5);
vec4 qColour = vec4(1.0,1.0,1.0,roughness);
if (vV14Frame > .5) {
  qSurface = qSignals(vV14Point);
  qColour = qPaint(qSurface);
  diffuseColor.rgb *= qColour.rgb * uQAlbedoGain;
} else {
  #include <map_fragment>
}
`,Qs=`
float roughnessFactor = roughness;
if (vV14Frame > .5) roughnessFactor = clamp(qColour.a+uQRoughOffset,uQRoughLimits.x,uQRoughLimits.y);
`,$s=`
float qTransmission = 1.0;
if (vV14Frame > .5) {
  vec3 viewQ = isOrthographic ? vec3(0.0,0.0,1.0) : normalize(vViewPosition);
  float facing = smoothstep(.03,.29,dot(normal,viewQ));
  vec3 refracted = refract(-viewQ, normal, 1.0/max(ior,1.0));
  vec3 rayQ = vec3(dot(refracted,vQAxisX),dot(refracted,vQAxisY),dot(refracted,vQAxisZ));
  float lengthQ = uQDepth/max(-dot(refracted,normal),.30);
  rayQ = clamp(rayQ*lengthQ,vec3(-.20),vec3(.20))*uV14Scale;
  vec4 nearQ = qSignals(vV14Point + rayQ*.36);
  vec4 farQ  = qSignals(vV14Point + rayQ);
  float cloud = smoothstep(.33,.81,.48*nearQ.x+.52*farQ.x) * uQShape.x;
  vec3 bodyQ = mix(mix(uQLow,uQHigh,nearQ.x),uQAccent, .18*cloud + .38*farQ.y);
  diffuseColor.rgb = mix(diffuseColor.rgb,bodyQ*clamp(diffuse,0.0,1.0)*uQAlbedoGain,.40*facing);
  qTransmission = 1.0-.67*cloud*facing;
}
`,ec=`
float qFireMask = 0.0;
float qFireThickness = 0.5;
if (vV14Frame > .5) {
  vec3 V = isOrthographic ? vec3(0.0,0.0,1.0) : normalize(vViewPosition);
  float angleFactor = mix(.81,1.0,smoothstep(.08,.91,abs(dot(normal,V))));
  qFireMask = qSurface.w * uQShape.x * angleFactor;
  qFireThickness = clamp(.25+.52*qSurface.y+.19*qSurface.x,.0,1.0);
}
`;function tc(e){let t=Ws(e.palette.low),n=Ws(e.palette.high),r=new Uint8Array([0,1,2].map(e=>Math.round(.5*(t[e]+n[e]))).concat(255)),a=new P(r,1,1,i,b);return a.name=`${We.programKey}/${e.key}/native-swatch`,a.colorSpace=D,a.minFilter=a.magFilter=ie,a.generateMipmaps=!1,a.flipY=!1,a.needsUpdate=!0,a}function nc(){let t=new Map,r=new Map,i=!1,a=e=>(t.has(e)||t.set(e,tc(Pe[e])),t.get(e));function o({appearance:t,role:o,variantKey:s,geometry:c,requestedVersion:l,variationEnabled:u=!0,getField:d}={}){if(i)throw Error(`Mine quartz owner has been disposed`);if(!Le(t))throw RangeError(`Unknown mine quartz appearance`);let f=Pe[t],p=We.grammars.indexOf(f.grammar),m=a(t),h=gi(c),g=u?qs({appearance:t,role:o,variantKey:s}):null,_=h&&g&&typeof d==`function`?d():void 0,v=u?h?g?_?.isData3DTexture===!0?`uncompiled`:`fallback:field`:`fallback:identity`:`fallback:geometry`:`disabled`,y=v===`uncompiled`,b=new z({color:`#ffffff`,map:m,roughness:f.finish[0]+f.finish[1]/2,metalness:0,ior:f.ior,transparent:!1,opacity:1,depthWrite:!0});b.dispersion=0,h&&f.volume&&Bs(c.localDiameter*f.volume.path)&&Bs(c.attenuationReferenceWorld*f.volume.distance)&&(b.transmission=f.volume.transmission,b.thickness=c.localDiameter*f.volume.path,b.attenuationDistance=c.attenuationReferenceWorld*f.volume.distance,b.attenuationColor.set(f.volume.color)),y&&f.iridescence&&(b.iridescence=f.iridescence.strength,b.iridescenceIOR=f.iridescence.ior,b.iridescenceThicknessRange=[...f.iridescence.thicknessRange]);let x=e=>{b.userData.studioVariationStatus=b.userData.studioNaturalStatus=b.userData.studioMineQuartzStatus=e};Object.assign(b.userData,{studioAppearance:t,studioAppearanceVersion:l,studioRequestedAppearanceVersion:l,studioEffectiveMaterialVersion:We.id,studioRenderedAppearanceVersion:We.id,studioMineQuartzModel:We.materialModel,studioMineQuartzGrammar:f.grammar,studioMineQuartzRow:f.row,studioGeometryOpticsEligible:h,studioVariation:g,studioVariant:g?.variant??0,studioSourceStockVerified:!1}),x(v);let S={surface:y,grammar:f.grammar,onDispose:null};if(S.onDispose=()=>{b.removeEventListener(`dispose`,S.onDispose),r.delete(b)},b.addEventListener(`dispose`,S.onDispose),r.set(b,S),!y)return b.customProgramCacheKey=()=>`${We.programKey}/native-swatch/${zs}`,b;let C={uQField:{value:_},uQMorph:{value:new F(...g.morphology)},uQShape:{value:new F(...f.shape)},uQLow:{value:Us(f.palette.low)},uQHigh:{value:Us(f.palette.high)},uQAccent:{value:Us(f.palette.accent)},uQFinish:{value:new R(...f.finish)},uQRoughLimits:{value:new R(...f.roughnessLimits)},uQAlbedoGain:{value:g.albedoGain},uQRoughOffset:{value:g.roughnessOffset},uQDepth:{value:f.depth},uV14Rotation:{value:new V().fromArray(g.rotation)},uV14Offset:{value:new B(...g.offset)},uV14Scale:{value:g.scale},uV14Diameter:{value:c.localDiameter}},w=()=>Si()&&b.map===m&&_.isData3DTexture===!0&&b.normalMap===null&&b.bumpMap===null&&b.roughnessMap===null&&b.iridescenceMap===null&&b.iridescenceThicknessMap===null;return b.customProgramCacheKey=()=>`${We.programKey}/${f.grammar}/${zs}/${w()?`active`:`native`}`,b.onBeforeCompile=t=>{let r=e.physical,i=p===1||p===2,a=p===4,o=[[t.vertexShader,`#include <common>`],[t.vertexShader,`#include <begin_vertex>`],[t.fragmentShader,`#include <common>`],[t.fragmentShader,`#include <map_fragment>`],[t.fragmentShader,`#include <roughnessmap_fragment>`],...i||a?[[t.fragmentShader,`#include <lights_physical_fragment>`]]:[],...i?[[t.fragmentShader,`#include <transmission_fragment>`],[n.transmission_fragment,`material.transmission = transmission;`]]:[],...a?[[n.lights_physical_fragment,`material.iridescence = iridescence;`],[n.lights_physical_fragment,`material.iridescenceThickness = iridescenceThicknessMaximum;`]]:[]];if(!w()||t.vertexShader!==r.vertexShader||t.fragmentShader!==r.fragmentShader||o.some(([e,t])=>!Vs(e,t)))return x(`native:shader-mismatch`),!1;let s=Hs(t.vertexShader,`#include <common>`,`#include <common>`+ni+(i?Js:``));s=Hs(s,`#include <begin_vertex>`,`#include <begin_vertex>`+ri+(i?Ys:``));let c=Hs(t.fragmentShader,`#include <common>`,`#include <common>
#define Q_GRAMMAR `+p+`
`+Xs);if(c=Hs(c,`#include <map_fragment>`,Zs),c=Hs(c,`#include <roughnessmap_fragment>`,Qs),i){c=Hs(c,`#include <lights_physical_fragment>`,$s+`
#include <lights_physical_fragment>`);let e=Hs(n.transmission_fragment,`material.transmission = transmission;`,`material.transmission = transmission * qTransmission;`);c=Hs(c,`#include <transmission_fragment>`,e)}if(a){let e=Hs(Hs(n.lights_physical_fragment,`material.iridescence = iridescence;`,`material.iridescence = iridescence * qFireMask;`),`material.iridescenceThickness = iridescenceThicknessMaximum;`,`material.iridescenceThickness = mix(iridescenceThicknessMinimum,iridescenceThicknessMaximum,qFireThickness);`);c=Hs(c,`#include <lights_physical_fragment>`,ec+`
`+e)}return t.vertexShader=s,t.fragmentShader=c,Object.assign(t.uniforms,C),x(`active`),!0},b}function s(){let e=[...r.entries()],n=e.filter(([,e])=>e.surface),a={};for(let[t]of e)a[t.userData.studioMineQuartzStatus]=(a[t.userData.studioMineQuartzStatus]??0)+1;return{specification:We.id,disposed:i,species:t.size,ownedTextures:t.size,cpuTextureBytes:t.size*4,borrowedFieldTextures:+!!n.length,liveMaterials:e.length,surfaceMaterials:n.length,nativeFallbackMaterials:e.length-n.length,statuses:a,programKeys:[...new Set(n.map(([,e])=>`${We.programKey}/${e.grammar}/${zs}`))].sort()}}function c(){if(!i){i=!0;for(let[e,t]of r)e.removeEventListener(`dispose`,t.onDispose);r.clear();for(let e of t.values())e.dispose();t.clear()}}return Object.freeze({createMaterial:o,stats:s,dispose:c})}var rc=`three-0.186.1`,ic=e=>Number.isFinite(e)&&e>0&&Math.fround(e)>0,ac=(e,t)=>typeof e==`string`&&e.split(t).length===2,oc=(e,t,n)=>e.replace(t,()=>n),sc=e=>{let t=new k(e);return new B(t.r,t.g,t.b)},cc=e=>[1,3,5].map(t=>Number.parseInt(e.slice(t,t+2),16));function lc(e){return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)>>>0}function uc(e){let t=[2166136261,2654435769,608135816,3084996962];for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);for(let e=0;e<4;e++)t[e]=Math.imul(t[e]^r+e*65537,16777619+e*2)}return t.map((t,n)=>lc(t^Math.imul(e.length+1,2654435769+n*2)))}function dc({appearance:e,variantKey:t,role:n}={}){if(!Ue(e)||typeof t!=`string`||t.length===0)return null;let r=uc(t),i=uc(`${ze.generator}/${e}/${typeof n==`string`?n:``}`),a=r.map((e,t)=>lc(e^i[t])),o=e=>(lc(a[e%4]^a[(e+1)%4]^Math.imul(e+1,2654435769))>>>8)/16777216,s=Math.sqrt(1-o(3)),c=Math.sqrt(o(3)),l=2*Math.PI*o(4),u=2*Math.PI*o(5),d=s*Math.sin(l),f=s*Math.cos(l),p=c*Math.sin(u),m=c*Math.cos(u),h=[1-2*(f*f+p*p),2*(d*f+p*m),2*(d*p-f*m),2*(d*f-p*m),1-2*(d*d+p*p),2*(f*p+d*m),2*(d*p+f*m),2*(f*p-d*m),1-2*(d*d+f*f)],g=Re[e].identityRanges;return Object.freeze({algorithm:ze.generator,seed:r[0],identityWords:Object.freeze(r),rotation:Object.freeze(h.map(Math.fround)),offset:Object.freeze([o(0)*32,o(1)*32,o(2)*32]),scale:Math.fround(.86+.38*o(6)),morphology:Object.freeze([o(7),o(8),o(9),o(10)]),albedoGain:1+g[0]*(2*o(11)-1),roughnessOffset:g[1]*(2*o(12)-1)})}var fc=`
uniform sampler3D uMBField;
// vV14Point is translated by the occurrence offset in the SHARED vertex code.
// Structure has a centered body frame; noise retains its translated sampling.
uniform vec3 uMBFrameOffset;
uniform vec4 uMBShape;
uniform vec4 uMBMorph;
uniform float uMBStyle;
uniform vec3 uMBLow;
uniform vec3 uMBHigh;
uniform vec3 uMBAccent;
uniform vec3 uMBMinor;
uniform vec2 uMBFinish;
uniform vec2 uMBRoughLimits;
uniform float uMBGain;
uniform float uMBRoughOffset;
varying vec3 vV14Point;
varying float vV14Frame;

float mbFootprint(vec3 p) { vec3 d = fwidth(p); return max(d.x,max(d.y,d.z)); }
vec4 mbNoise(vec3 p) {
  vec3 cell=floor(p), t=fract(p);
  t=t*t*t*(t*(t*6.0-15.0)+10.0);
  vec4 v=textureLod(uMBField,(cell+t+0.5)/32.0,0.0);
  return mix(v,vec4(.5),smoothstep(.42,1.2,mbFootprint(p)));
}
float mbHash(vec3 p) {
  p=fract(p*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.x+p.y)*p.z);
}
vec3 mbHash3(vec3 p) {
  return vec3(mbHash(p),mbHash(p+vec3(19.8,7.4,12.3)),mbHash(p+vec3(3.7,31.1,8.6)));
}
#if MB_KIND == 1 || MB_KIND == 2
// Nearest/runner-up 3D cellular distances and the nearest cell material ID.
// Fixed 27-cell neighborhood; bounded but expensive, GPU cost NOT measured.
vec4 mbCells(vec3 p, out vec3 nearestDelta) {
  vec3 cell=floor(p), f=fract(p);
  float d1=100.0, d2=100.0, h=0.0, twist=0.0;
  nearestDelta=vec3(0.0);
  for(int ix=-1;ix<=1;ix++) for(int iy=-1;iy<=1;iy++) for(int iz=-1;iz<=1;iz++) {
    vec3 id=vec3(float(ix),float(iy),float(iz));
    vec3 seed=cell+id;
    vec3 center=id+.22+.56*mbHash3(seed);
    vec3 delta=f-center;
    float d=dot(delta,delta);
    if(d<d1) {d2=d1;d1=d;nearestDelta=delta;h=mbHash(seed+vec3(8.3,1.7,14.2));twist=mbHash(seed+vec3(2.1,23.4,5.9));}
    else if(d<d2) d2=d;
  }
  return vec4(sqrt(d1),max(sqrt(d2)-sqrt(d1),0.0),h,twist);
}
vec4 mbCells(vec3 p) { vec3 unusedDelta; return mbCells(p,unusedDelta); }
#endif

vec4 mbPaint(vec3 p) {
  vec3 local=p-uMBFrameOffset;
  vec4 basis=mbNoise(p*1.65+vec3(2.8,9.4,1.3));
  vec3 bend=basis.rgb-vec3(.5);
  vec3 q=p+bend*(.025+.065*uMBMorph.w);
  vec3 color=uMBLow;
  float surfaceGrain=.5;
  #if MB_KIND == 0
    // Structural strata are body-local, while phase jitter and weathering are
    // sampled in the occurrence-translated field. Wood: fine, broken grain;
    // picture: broad contour steps with local erosional interruptions.
    float picture=step(.5,uMBStyle);
    vec4 strata=mbNoise(q*vec3(1.8,2.3,2.0)+vec3(7.,2.,5.));
    float terrain=mbNoise(q*vec3(3.8,3.1,2.7)+vec3(2.,8.,1.)).g;
    float warped=(strata.r-.5)*uMBShape.y*.30+(terrain-.5)*uMBShape.y*.10;
    float axis=mix(local.y+.14*local.z,local.y*.69+local.z*.27+
      .23*local.x*local.z,picture);
    float phase=6.2831853*uMBShape.x*(axis+warped)+
      2.3*(strata.g-.5)+1.1*sin(axis*5.3+strata.b*4.0);
    float wave=.5+.5*sin(phase);
    float duty=.30+.27*strata.b+.09*sin(phase*.19+local.x*2.7);
    float band=smoothstep(duty-.16,duty+.16,wave);
    float weather=mbNoise(q*vec3(4.0,5.2,3.2)+vec3(2.7,11.5,4.4)).g;
    float broken=smoothstep(.34,.65,weather+.15*(strata.r-.5));
    float fine=.5+.5*sin(phase*2.1+terrain*3.1);
    float grain=mbNoise(q*vec3(6.5,17.0,4.1)+vec3(7.8,2.1,5.0)).r;
    surfaceGrain=grain;
    float woodStreak=(1.0-smoothstep(.79,.94,fine))*broken;
    float pictureStep=smoothstep(.60,.82,band)*broken;
    float quietContour=mix(woodStreak,pictureStep,picture);
    float topography=mix(.26+.57*band,.35+.38*band+.21*strata.g,picture);
    color=mix(uMBLow,uMBHigh,clamp(topography+.12*(grain-.5),0.,1.));
    color=mix(color,uMBAccent,clamp(quietContour*uMBShape.w,0.,.85));
    color=mix(color,uMBMinor,clamp((1.0-broken)*uMBShape.z*.18+
      (1.0-picture)*fine*uMBShape.z*.12,0.,.23));
  #elif MB_KIND == 1
    // Cell IDs are internal seam seeds, NEVER host color or whole-tile mineral
    // labels. Continuous multi-scale rock field leaves quiet matrix regions.
    // Style 0=thin veins, 1=clouds/inclusions, 2=both, 3=feldspar cleavage.
    vec4 c=mbCells(q*uMBShape.x+vec3(.13*q.y,-.09*q.z,.11*q.x));
    vec4 rock=mbNoise(q*vec3(2.6,3.0,2.7)+vec3(9.,1.,5.));
    vec4 mineral=mbNoise(q*vec3(4.1,3.6,4.5)+vec3(3.,7.,6.));
    float body=.72*rock.r+.28*mineral.g;
    color=mix(uMBLow,uMBHigh,smoothstep(.19,.79,body));
    float cluster=mbNoise(q*vec3(1.7,1.9,1.6)+vec3(4.,6.,2.)).g;
    float patches=.60*rock.b+.28*mineral.r+.12*mineral.b;
    // Differentiated density via the per-species coverage control, not c.z.
    float mineralPatch=smoothstep(.70-.48*uMBShape.z,.81-.43*uMBShape.z,patches);
    float seamSeed=1.0-smoothstep(uMBShape.y*.32,uMBShape.y*1.75,c.y);
    float run=smoothstep(.53,.80,cluster+.13*(c.z-.5));
    float breaks=smoothstep(.30,.62,mineral.b+.13*(c.w-.5));
    float seam=seamSeed*run*breaks;
    // A pair of discontinuous oblique cleavage planes gives amazonite a
    // blockier structure without selecting and filling Voronoi polygons.
    float cleavage=abs(fract(q.x*.92+q.y*.27-q.z*.41+rock.g*.12)-.5);
    float slab=1.0-smoothstep(.13,.24,cleavage);
    slab*=smoothstep(.43,.70,cluster)*smoothstep(.36,.67,mineral.r);
    float clouds=smoothstep(.10,.75,mineralPatch);
    float accents=seam;
    if(uMBStyle>.5 && uMBStyle<1.5) accents=clouds*(.45+.45*rock.g);
    if(uMBStyle>1.5 && uMBStyle<2.5) accents=max(seam*.64,clouds*.80);
    if(uMBStyle>2.5) accents=max(slab*.64,clouds*.36+seam*.14);
    color=mix(color,uMBAccent,clamp(accents,0.,.88));
    color=mix(color,uMBMinor,clamp((1.0-run)*mineralPatch*.18,0.,.2));
    surfaceGrain=body;
  #elif MB_KIND == 2
    // Dalmatian: stable per-seed aggregates with highly unequal radii, lobe
    // irregularity, regionally clustered occupancy and quiet host; no veins.
    vec3 nearestDelta;
    vec4 c=mbCells(q*uMBShape.x,nearestDelta);
    float grain=mbNoise(q*vec3(6.,9.,7.)+vec3(1.,8.,2.)).r;
    float lobe=mbNoise(q*vec3(17.,14.,19.)+vec3(5.,3.,8.)).g;
    float colony=mbNoise(q*vec3(2.2,2.8,2.3)+vec3(3.,4.,2.)).b;
    float radius=uMBShape.y*(.30+1.43*c.z*c.z)+
      .08*(colony-.5)*uMBShape.z;
    // Seed-specific aspect ratios produce irregular elliptical/angular specks
    // rather than equal-size radial dots (the SAME 27-neighbor search).
    vec3 aspect=vec3(.80+.55*c.z,.77+.61*c.w,1.10-.35*c.z);
    float irregular=length(nearestDelta*aspect)+
      (.5-grain)*.15*uMBShape.z+(.5-lobe)*.12;
    float antialias=max(.015,fwidth(irregular)*.70);
    float spot=1.0-smoothstep(radius-antialias,radius+antialias,irregular);
    float occupancy=smoothstep(.28,.49,c.w+.22*(colony-.5));
    // Sparse adjacent large seeds can merge; most cells remain host.
    spot*=occupancy*smoothstep(.21,.45,colony+.12*(c.z-.5));
    color=mix(uMBLow,uMBHigh,clamp(.46+.33*grain,0.,1.));
    color=mix(color,uMBAccent,spot);
    color=mix(color,uMBMinor,uMBShape.w*(1.-spot)*smoothstep(.76,.92,grain));
    surfaceGrain=grain;
  #elif MB_KIND == 3
    // Bounded near-surface body-local focus gives truly nested curved shells.
    // Applying length() to q would shift the focus 0..32 units out of bead.
    vec3 focus=vec3(.23+.12*(uMBMorph.x-.5),.08*(uMBMorph.y-.5),
      .19+.12*(uMBMorph.z-.5));
    vec3 w=local-focus;
    vec4 shellNoise=mbNoise(q*vec3(2.1,2.6,2.3)+vec3(3.,1.,7.));
    float shells=length(w*vec3(1.17,.84,1.26))+
      .065*(shellNoise.r-.5)*uMBShape.y;
    float varied=shells+.085*shells*shells+.018*sin(shells*11.7)+
      .033*(shellNoise.g-.5);
    float phase=6.2831853*uMBShape.x*varied;
    float width=.38+.17*shellNoise.b+.11*sin(shells*9.4);
    float fringe=.5+.5*sin(phase);
    float folded=smoothstep(width-.15,width+.15,fringe);
    float fine=.5+.5*sin(phase*2.05+shellNoise.r*1.8);
    float dark=(1.0-smoothstep(.12,.31,fringe))*uMBShape.w;
    color=mix(uMBLow,uMBHigh,clamp(folded*uMBShape.z+.05,0.,1.));
    color=mix(color,uMBAccent,clamp(dark*.72,0.,.51));
    color=mix(color,uMBMinor,clamp(fine*.13+.09*shellNoise.g,0.,.22));
    surfaceGrain=fine;
  #else
    // Unakite/anyolite: warped CONTINUOUS coarse mineral concentrations,
    // locally intergrown with finer grains; no cell-ID fill or cell outlines.
    float domainScale=uMBShape.x*.30;
    vec4 country=mbNoise(q*vec3(2.3,2.6,2.2)*domainScale+vec3(8.,2.,5.));
    vec4 domains=mbNoise(q*vec3(4.2,3.8,4.6)*domainScale+vec3(1.,2.,7.));
    float grain=mbNoise(q*vec3(10.,12.,9.)+vec3(5.,9.,3.)).g;
    float secondField=.62*country.r+(.38-.15*uMBShape.w)*domains.b+
      .15*uMBShape.w*grain;
    float darkField=.53*country.b+.33*domains.r+.14*domains.g;
    float second=1.0-smoothstep(uMBShape.y-.075,uMBShape.y+.10,secondField);
    float dark=smoothstep(1.0-uMBShape.z-.09,1.0-uMBShape.z+.07,darkField);
    if(uMBStyle>.5) second*=smoothstep(.31,.63,domains.g); // ruby scarcer
    else second=mix(second,second*smoothstep(.22,.64,domains.g),.27);
    color=mix(uMBLow,uMBHigh,clamp(.30+.38*grain+.23*country.g,0.,1.));
    color=mix(color,uMBAccent,clamp(second*(.76+.16*grain),0.,.91));
    color=mix(color,uMBMinor,clamp(dark*(1.0-second*.39)*.84,0.,.86));
    surfaceGrain=grain;
  #endif
  float rough=clamp(uMBFinish.x+uMBFinish.y*surfaceGrain+uMBRoughOffset,
    uMBRoughLimits.x,uMBRoughLimits.y);
  return vec4(color,rough);
}
`,pc=`
vec4 mbColor=vec4(1.0,1.0,1.0,roughness);
if(vV14Frame>0.5) {
  mbColor=mbPaint(vV14Point);
  diffuseColor.rgb*=mbColor.rgb*uMBGain;
} else {
  #include <map_fragment>
}
`,mc=`
float roughnessFactor=roughness;
if(vV14Frame>0.5) roughnessFactor=mbColor.a;
`;function hc(e){let t=cc(e.palette.low),n=cc(e.palette.high),r=new Uint8Array([0,1,2].map(e=>Math.round((t[e]+n[e])/2)).concat(255)),a=new P(r,1,1,i,b);return a.name=`${ze.programKey}/${e.preset}/native-swatch`,a.colorSpace=D,a.magFilter=a.minFilter=ie,a.generateMipmaps=!1,a.flipY=!1,a.needsUpdate=!0,a}function gc({getField:t}={}){let n=new Map,r=new Map,i=!1;function a(e){return n.has(e.preset)||n.set(e.preset,hc(e)),n.get(e.preset)}function o({appearance:n,role:o,variantKey:s,geometry:c,requestedVersion:l,variationEnabled:u=!0,getField:d}={}){if(i)throw Error(`Mine matrix owner has been disposed`);if(!Ue(n))throw RangeError(`Unknown mine matrix appearance`);let f=Re[n],p=ze.grammars.indexOf(f.grammar),m=a(f),h=gi(c),g=u?dc({appearance:n,variantKey:s,role:o}):null,_=typeof d==`function`?d:t,v=h&&g&&typeof _==`function`?_():void 0,y=u?h?g?v?.isData3DTexture===!0?`uncompiled`:`fallback:field`:`fallback:identity`:`fallback:geometry`:`disabled`,b=y===`uncompiled`,x=new z({color:`#ffffff`,map:m,roughness:f.finish[0]+f.finish[1]*.5,metalness:0,ior:f.ior,transparent:!1,opacity:1,depthWrite:!0});x.dispersion=0,h&&f.volume&&ic(c.localDiameter*f.volume.path)&&ic(c.attenuationReferenceWorld*f.volume.distance)&&(x.transmission=f.volume.transmission,x.thickness=c.localDiameter*f.volume.path,x.attenuationDistance=c.attenuationReferenceWorld*f.volume.distance,x.attenuationColor.set(f.volume.color));let S=e=>{x.userData.studioMineMatrixStatus=x.userData.studioNaturalStatus=x.userData.studioVariationStatus=e};Object.assign(x.userData,{studioAppearance:n,studioAppearanceVersion:l,studioRequestedAppearanceVersion:l,studioEffectiveMaterialVersion:ze.id,studioRenderedAppearanceVersion:ze.id,studioMineMatrix:ze.id,studioMineMatrixGrammar:f.grammar,studioNaturalModel:ze.materialModel,studioGeometryOpticsEligible:h,studioVariation:g,studioVariant:g?.seed&1||0,studioOpticBasis:f.volume?`artistic-volume-approximation`:`artistic-opaque-matrix-approximation`}),S(y);let C={surface:b,grammar:f.grammar,disposeListener:null};if(C.disposeListener=()=>{x.removeEventListener(`dispose`,C.disposeListener),r.delete(x)},x.addEventListener(`dispose`,C.disposeListener),r.set(x,C),!b)return x.customProgramCacheKey=()=>`${ze.programKey}/native-swatch/${rc}`,x;let w={uMBField:{value:v},uMBFrameOffset:{value:new B(...g.offset)},uMBShape:{value:new F(...f.shape)},uMBMorph:{value:new F(...g.morphology)},uMBStyle:{value:f.style},uMBLow:{value:sc(f.palette.low)},uMBHigh:{value:sc(f.palette.high)},uMBAccent:{value:sc(f.palette.accent)},uMBMinor:{value:sc(f.palette.minor)},uMBFinish:{value:new R(...f.finish)},uMBRoughLimits:{value:new R(...f.roughnessLimits)},uMBGain:{value:g.albedoGain},uMBRoughOffset:{value:g.roughnessOffset},uV14Rotation:{value:new V().fromArray(g.rotation)},uV14Offset:{value:new B(...g.offset)},uV14Scale:{value:g.scale},uV14Diameter:{value:c.localDiameter}},T=()=>Si()&&x.map===m&&v.isData3DTexture===!0&&x.normalMap===null&&x.roughnessMap===null&&x.bumpMap===null;return x.customProgramCacheKey=()=>`${ze.programKey}/${f.grammar}/${rc}/${T()?`active`:`native`}`,x.onBeforeCompile=t=>{let n=e.physical,r=[[t.vertexShader,`#include <common>`],[t.vertexShader,`#include <begin_vertex>`],[t.fragmentShader,`#include <common>`],[t.fragmentShader,`#include <map_fragment>`],[t.fragmentShader,`#include <roughnessmap_fragment>`]];return!T()||t.vertexShader!==n.vertexShader||t.fragmentShader!==n.fragmentShader||r.some(([e,t])=>!ac(e,t))?(S(`native:shader-mismatch`),!1):(t.vertexShader=oc(oc(t.vertexShader,`#include <common>`,`#include <common>`+ni),`#include <begin_vertex>`,`#include <begin_vertex>`+ri),t.fragmentShader=oc(oc(oc(t.fragmentShader,`#include <common>`,`#include <common>\n#define MB_KIND ${p}\n`+fc),`#include <map_fragment>`,pc),`#include <roughnessmap_fragment>`,mc),Object.assign(t.uniforms,w),S(`active`),!0)},x}function s(){let e=[...r.entries()],t={};for(let[n]of e){let e=n.userData.studioMineMatrixStatus;t[e]=(t[e]??0)+1}let a=e.filter(([e,t])=>t.surface&&[`uncompiled`,`active`].includes(e.userData.studioMineMatrixStatus));return{specification:ze.id,disposed:i,species:n.size,ownedTextures:n.size,cpuTextureBytes:n.size*4,borrowedFieldTextures:+!!a.length,liveMaterials:r.size,surfaceMaterials:a.length,nativeFallbackMaterials:r.size-a.length,statuses:t,programKeys:[...new Set(a.map(([,e])=>`${ze.programKey}/${e.grammar}/${rc}`))].sort()}}function c(){if(!i){i=!0;for(let[e,t]of r)e.removeEventListener(`dispose`,t.disposeListener);r.clear();for(let e of n.values())e.dispose();n.clear()}}return Object.freeze({createMaterial:o,stats:s,dispose:c})}var _c=`three-0.186.1`,vc=`v287-g1g2`,yc=`RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );`,bc=`material.transmission = transmission;`,xc=e=>Number.isFinite(e)&&e>0&&Number.isFinite(Math.fround(e))&&Math.fround(e)>0,Sc=(e,t)=>typeof e==`string`&&e.split(t).length===2,Cc=(e,t,n)=>e.replace(t,()=>n),wc=e=>{let t=new k(e);return new B(t.r,t.g,t.b)};function Tc(e){return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)>>>0}function Ec(e){let t=[2166136261,2654435769,608135816,3084996962];for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);for(let e=0;e<4;e++)t[e]=Math.imul(t[e]^r+e*65537,16777619+e*2)}return t.map((t,n)=>Tc(t^Math.imul(e.length+1,2654435769+2*n)))}function Dc({appearance:e,variantKey:t,role:n}={}){if(!Be(e)||typeof t!=`string`||!t.length)return null;let r=Object.freeze(Ec(t)),i=Ec(`${U.generator}/${e}/${typeof n==`string`?n:``}`),a=r.map((e,t)=>Tc(e^i[t])),o=e=>(Tc(a[e%4]^a[(e+1)%4]^Math.imul(e+1,2654435769))>>>8)/16777216,s=Math.sqrt(1-o(3)),c=Math.sqrt(o(3)),l=2*Math.PI*o(4),u=2*Math.PI*o(5),d=s*Math.sin(l),f=s*Math.cos(l),p=c*Math.sin(u),m=c*Math.cos(u),h=Object.freeze([1-2*(f*f+p*p),2*(d*f+p*m),2*(d*p-f*m),2*(d*f-p*m),1-2*(d*d+p*p),2*(f*p+d*m),2*(f*p-d*m),2*(d*p-f*m),1-2*(d*d+f*f)].map(Math.fround)),[g,_]=Ye[e].identityRanges;return Object.freeze({algorithm:U.generator,seed:r[0],words:r,variant:r[0]&1,rotation:h,offset:Object.freeze([32*o(0),32*o(1),32*o(2)]),scale:Math.fround(.84+.48*o(6)),morphology:Object.freeze([o(7),o(8),o(9),o(10)]),albedoGain:1+g*(2*o(11)-1),roughnessOffset:_*(2*o(12)-1)})}var Oc=`
varying vec3 vOAxisX;
varying vec3 vOAxisY;
varying vec3 vOAxisZ;
`,kc=`
vOAxisX = vec3( 1.0, 0.0, 0.0 );
vOAxisY = vec3( 0.0, 1.0, 0.0 );
vOAxisZ = vec3( 0.0, 0.0, 1.0 );
#if !defined( USE_SKINNING ) && !defined( USE_MORPHTARGETS ) && !defined( USE_MORPHNORMALS ) && !defined( USE_INSTANCING_MORPH ) && !defined( USE_DISPLACEMENTMAP )
if ( vV14Frame > 0.5 ) {
  // V14's v14Basis is scoped to its own setup block; recompute it here.
  mat3 oBasis = mat3( modelViewMatrix );
  #ifdef USE_BATCHING
    oBasis = oBasis * mat3( batchingMatrix );
  #endif
  #ifdef USE_INSTANCING
    oBasis = oBasis * mat3( instanceMatrix );
  #endif
  oBasis /= length( oBasis[0] );
  vOAxisX = oBasis * vec3( uV14Rotation[0].x, uV14Rotation[1].x, uV14Rotation[2].x );
  vOAxisY = oBasis * vec3( uV14Rotation[0].y, uV14Rotation[1].y, uV14Rotation[2].y );
  vOAxisZ = oBasis * vec3( uV14Rotation[0].z, uV14Rotation[1].z, uV14Rotation[2].z );
}
#endif
`,Ac=`
uniform sampler3D uOField;
uniform vec4 uOMorph;
uniform vec4 uOShape;
uniform vec3 uOLow;
uniform vec3 uOHigh;
uniform vec3 uOAccent;
uniform vec2 uOFinish;
uniform vec2 uORoughLimits;
uniform vec2 uODirection;
uniform float uOFeature;
uniform float uOAlbedoGain;
uniform float uORoughnessOffset;
uniform float uODepth;
uniform float uV14Scale;
varying vec3 vV14Point;
varying float vV14Frame;
varying vec3 vOAxisX;
varying vec3 vOAxisY;
varying vec3 vOAxisZ;
float oSheenMask = 0.0;
float oFlashMask = 0.0;
float oDirectScore = 0.0;
vec3 oAxis = vec3( 0.0, 1.0, 0.0 );
float oFootprint( vec3 p ) { vec3 w = fwidth( p ); return max( w.x, max( w.y, w.z ) ); }
vec4 oNoise( vec3 p ) {
  vec3 cell = floor( p ), f = fract( p );
  f = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 );
  vec4 value = textureLod( uOField, ( cell + f + 0.5 ) / 32.0, 0.0 );
  return mix( value, vec4( 0.5 ), smoothstep( 0.42, 1.20, oFootprint( p ) ) );
}
float oWave( float phase ) {
  return 0.5 + 0.5 * sin( phase ) * ( 1.0 - smoothstep( 0.55, 2.25, fwidth( phase ) ) );
}
vec3 oSignals( vec3 p ) {
  vec2 warp = oNoise( p * 1.5 + vec3( 2.1, 5.4, 9.2 ) ).rg;
  vec3 bend = vec3( warp.x, warp.y, 0.6 * warp.x + 0.4 * warp.y ) - 0.5;
  vec3 q = p + bend * ( 0.08 + 0.12 * uOMorph.w );
  vec4 broad = oNoise( q * ( 2.0 + 1.1 * uOMorph.x ) );
  vec4 detail = oNoise( q * ( 7.3 + 2.2 * uOMorph.y ) + vec3( 3.7, 7.1, 1.5 ) );
  return vec3( broad.r, broad.b, 0.55 * detail.g + 0.45 * broad.g );
}
float oAngular( vec3 V, vec3 L, vec3 N ) {
  vec3 sum = V + L;
  if ( dot( sum, sum ) < 1e-8 ) return 0.0;
  vec3 H = normalize( sum );
  return pow( clamp( 1.0 - abs( dot( oAxis, H ) ), 0.0, 1.0 ),
    max( 1.0, uODirection.x ) ) * max( 0.0, dot( N, L ) );
}
float oFlake( vec3 p ) {
  vec3 q = p * ( 5.4 + 1.3 * uOShape.y );
  vec3 c = floor( q ), f = fract( q ) - 0.5;
  vec3 center = oNoise( c + vec3( 3.1, 9.2, 2.4 ) ).rgb - 0.5;
  f -= center * 0.26;
  float r = length( f );
  float petal = 0.55 + 0.45 * abs( sin( 5.0 * atan( f.y, f.x ) + 2.0 * f.z ) );
  return ( 1.0 - smoothstep( 0.13, 0.43, r ) ) * petal;
}
vec4 oPaint( vec3 p, vec3 V ) {
  vec3 s = oSignals( p );
  float tone = clamp( 0.18 + 0.62 * s.x + 0.20 * s.z, 0.0, 1.0 );
  vec3 base = mix( uOLow, uOHigh, tone );
  float finish = uOFinish.x + uOFinish.y * s.z;
  #if O_GRAMMAR == 0
    float bend = 0.6 * s.x + 0.4 * s.z;
    float phase = ( p.x * ( 35.0 + 14.0 * uOShape.y ) + p.y * 3.0 + 2.5 * bend );
    float fibres = oWave( phase ) * ( 0.25 + 0.75 * s.y );
    oSheenMask = smoothstep( 0.32, 0.83, fibres ) * uOShape.z;
    float viewGate = pow( 1.0 - abs( dot( oAxis, V ) ), 3.0 );
    base = mix( base, uOAccent, oSheenMask * viewGate * uOShape.x * 0.66 );
    finish -= 0.04 * oSheenMask;
  #elif O_GRAMMAR == 1
    // Labradorite-style lamellar domains: teal/blue flash confined to
    // spatially coherent regions. This is not universal rainbow iridescence.
    float domain = smoothstep( 0.48, 0.70, 0.67 * s.y + 0.33 * s.x );
    float angle = abs( dot( oAxis, V ) );
    float gate = smoothstep( 0.12, 0.58, angle ) * ( 1.0 - smoothstep( 0.82, 0.98, angle ) );
    oFlashMask = domain * gate * uOShape.z;
    vec3 blue = vec3( uOAccent.z * 0.75, uOAccent.y * 0.65, uOAccent.z * 1.35 );
    vec3 flash = mix( uOAccent, blue, smoothstep( 0.28, 0.77, s.z ) );
    base = mix( base, flash, 0.66 * oFlashMask );
    finish -= 0.06 * oFlashMask;
  #elif O_GRAMMAR == 2
    if ( uOFeature < 0.5 ) {
      // Sparse reflective copper/hematite-like platelets in feldspar;
      // no random pixels or animated stars.
      float flakes = smoothstep( 0.68, 0.85, 0.5 * s.z + 0.5 * oNoise( p * 17.0 ).r );
      oSheenMask = flakes * uOShape.w;
      base = mix( base, uOAccent, flakes * 0.48 );
      finish -= 0.055 * flakes;
    } else if ( uOFeature < 1.5 ) {
      float snow = oFlake( p ) * uOShape.z;
      base = mix( base, uOAccent, snow );
      finish += 0.04 * snow;
    } else if ( uOFeature < 2.5 ) {
      // Angular metallic crystal-grain appearance; not glitter dust.
      vec3 q = p * ( 11.0 + 5.0 * uOShape.y );
      vec3 f = abs( fract( q ) - 0.5 );
      float edges = max( f.x, max( f.y, f.z ) );
      float grains = smoothstep( 0.20, 0.47, edges ) * smoothstep( 0.42, 0.72, s.y );
      base = mix( base, uOAccent, grains * uOShape.w );
      finish = clamp( finish + 0.22 * grains, 0.10, 0.90 );
    } else {
      // Longitudinal dark striae from 3D body-fixed coordinates.
      float ridges = oWave( p.x * 65.0 + 2.7 * s.x + 0.35 * p.y );
      float lines = smoothstep( 0.47, 0.83, ridges ) * uOShape.z;
      base = mix( base, uOAccent, 0.29 * lines );
      finish += 0.11 * lines;
    }
  #else
    // Blue topaz/peridot clearer, common opals more cloudy/absorbing.
    float cloud = smoothstep( 0.42, 0.77, 0.62 * s.y + 0.38 * s.z ) * uOShape.x;
    base = mix( base, uOAccent, 0.49 * cloud );
    finish += 0.03 * cloud;
  #endif
  return vec4( base, clamp( finish, uORoughLimits.x, uORoughLimits.y ) );
}
`,jc=(e,t,n,r)=>{if(!Sc(e,t))throw Error(`V287 optical anchor drift: ${r}`);return Cc(e,t,n)},X=Ac;X=jc(X,`float oFlake( vec3 p ) {
  vec3 q = p * ( 5.4 + 1.3 * uOShape.y );
  vec3 c = floor( q ), f = fract( q ) - 0.5;
  vec3 center = oNoise( c + vec3( 3.1, 9.2, 2.4 ) ).rgb - 0.5;
  f -= center * 0.26;
  float r = length( f );
  float petal = 0.55 + 0.45 * abs( sin( 5.0 * atan( f.y, f.x ) + 2.0 * f.z ) );
  return ( 1.0 - smoothstep( 0.13, 0.43, r ) ) * petal;
}
`,`float oFlake( vec3 p ) {
  // Body-fixed cristobalite-like spherulitic aggregates: variable sparse
  // occupancy, centre, radius, anisotropy and radii; never an animated stamp.
  vec3 q = p * ( 4.8 + 1.1 * uOShape.y );
  vec3 cell = floor( q );
  vec4 seed = oNoise( cell + vec3( 3.1, 9.2, 2.4 ) );
  vec3 f = fract( q ) - 0.5 - 0.20 * ( seed.rgb - 0.5 );
  float stretch = 0.82 + 0.46 * seed.g;
  float r = length( vec3( f.x * stretch, f.y / stretch,
    f.z * ( 0.79 + 0.45 * seed.b ) ) );
  float angle = atan( f.y, f.x );
  float sectors = 3.0 + floor( 5.0 * seed.r );
  // Upper radial support (0.305) lies inside the closest possible cell
  // face (0.4 / 1.28 = 0.3125), so no per-cell seed seam cuts a bloom.
  float edge = 0.15 + 0.09 * seed.a +
    0.020 * sin( sectors * angle + seed.b * 6.283185 + 1.9 * f.z ) +
    0.010 * sin( ( sectors + 2.0 ) * angle + seed.g * 11.0 );
  float bloom = 1.0 - smoothstep( edge - 0.07, edge + 0.035, r );
  float radial = 0.91 + 0.09 * sin( sectors * angle + seed.r * 6.283185 );
  return bloom * radial * smoothstep( 0.29, 0.57, seed.g );
}
`,`snowflake aggregate`),X=jc(X,`    float bend = 0.6 * s.x + 0.4 * s.z;
    float phase = ( p.x * ( 35.0 + 14.0 * uOShape.y ) + p.y * 3.0 + 2.5 * bend );
    float fibres = oWave( phase ) * ( 0.25 + 0.75 * s.y );
    oSheenMask = smoothstep( 0.32, 0.83, fibres ) * uOShape.z;
    float viewGate = pow( 1.0 - abs( dot( oAxis, V ) ), 3.0 );
    base = mix( base, uOAccent, oSheenMask * viewGate * uOShape.x * 0.66 );
    finish -= 0.04 * oSheenMask;
`,`    float bend = 0.6 * s.x + 0.4 * s.z;
    float phase = ( p.x * ( 35.0 + 14.0 * uOShape.y ) + p.y * 3.0 + 2.5 * bend );
    float fibres = oWave( phase ) * ( 0.25 + 0.75 * s.y );
    // Data-selected tiger-eye has fine fibres underneath irregular bundles.
    // Gold-sheen glass and bronzite retain their smoother silk operator.
    float tiger = smoothstep( 0.73, 0.79, uOShape.x );
    float drift = 8.0 * ( s.x - 0.5 ) + 4.0 * ( s.z - 0.5 );
    float bundle = oWave( p.x * ( 18.0 + 4.0 * uOShape.y ) +
      p.y * 1.4 + drift * 0.6 );
    float filament = oWave( p.x * ( 111.0 + 17.0 * uOShape.y ) +
      p.y * 0.75 + drift );
    float subfibre = oWave( p.x * ( 77.0 + 13.0 * uOShape.y ) +
      p.z * 1.3 + 5.0 * ( s.y - 0.5 ) );
    float fine = smoothstep( 0.55, 0.89, filament ) *
      ( 0.56 + 0.44 * subfibre ) * ( 0.38 + 0.62 * bundle );
    fibres = mix( fibres, fine, tiger );
    oSheenMask = smoothstep( 0.32, 0.83, fibres ) * uOShape.z;
    float viewGate = pow( 1.0 - abs( dot( oAxis, V ) ), 3.0 );
    float bodyFibre = mix( oSheenMask, 0.22 * bundle + 0.78 * fine, tiger );
    base = mix( base, uOAccent, bodyFibre * viewGate * uOShape.x * 0.66 );
    finish -= 0.04 * oSheenMask;
`,`tiger fine fibres`),X=jc(X,`      // Angular metallic crystal-grain appearance; not glitter dust.
      vec3 q = p * ( 11.0 + 5.0 * uOShape.y );
      vec3 f = abs( fract( q ) - 0.5 );
      float edges = max( f.x, max( f.y, f.z ) );
      float grains = smoothstep( 0.20, 0.47, edges ) * smoothstep( 0.42, 0.72, s.y );
      base = mix( base, uOAccent, grains * uOShape.w );
      finish = clamp( finish + 0.22 * grains, 0.10, 0.90 );
`,`      // Grain-scale roughness and brass coloration; no cubic edge lattice.
      vec3 q = p * ( 19.0 + 9.0 * uOShape.y );
      vec4 coarse = oNoise( q + vec3( 8.1, 1.7, 4.6 ) );
      vec4 fine = oNoise( q * 1.82 + vec3( 2.4, 9.5, 6.1 ) );
      float grain = 0.59 * coarse.r + 0.41 * fine.b;
      float facets = smoothstep( 0.38, 0.70, grain );
      base = mix( base, uOAccent, facets * uOShape.w * 0.35 );
      finish = clamp( finish + ( grain - 0.5 ) * 0.23,
        uORoughLimits.x, uORoughLimits.y );
`,`pyrite grain`),X=jc(X,`      // Longitudinal dark striae from 3D body-fixed coordinates.
      float ridges = oWave( p.x * 65.0 + 2.7 * s.x + 0.35 * p.y );
      float lines = smoothstep( 0.47, 0.83, ridges ) * uOShape.z;
      base = mix( base, uOAccent, 0.29 * lines );
      finish += 0.11 * lines;
`,`      // Fine interrupted body-fixed vitreous striae, not cat's-eye bands.
      vec4 drift = oNoise( vec3( p.x * 5.0, p.y * 1.4, p.z * 4.5 ) +
        vec3( 4.1, 0.7, 8.9 ) );
      float phase = p.x * ( 83.0 + 17.0 * uOShape.y ) +
        7.5 * ( s.x - 0.5 ) + 4.0 * ( drift.g - 0.5 );
      float ridges = oWave( phase );
      float intermittent = smoothstep( 0.27, 0.69,
        0.65 * drift.r + 0.35 * s.z );
      float lines = smoothstep( 0.73, 0.96, ridges ) *
        intermittent * uOShape.z;
      base = mix( base, uOAccent, 0.14 * lines );
      finish += 0.055 * lines;
`,`tourmaline striae`),X=jc(X,`float oSheenMask = 0.0;
float oFlashMask = 0.0;`,`float oSheenMask = 0.0;
float oFlashMask = 0.0;
vec3 oReflectHue = vec3( 1.0 );`,`reflection hue cell`),X=jc(X,`  float finish = uOFinish.x + uOFinish.y * s.z;
  #if O_GRAMMAR == 0`,`  float finish = uOFinish.x + uOFinish.y * s.z;
  oReflectHue = uOAccent;
  #if O_GRAMMAR == 0`,`reflection species hue`),X=jc(X,`    float domain = smoothstep( 0.48, 0.70, 0.67 * s.y + 0.33 * s.x );
    float angle = abs( dot( oAxis, V ) );
    float gate = smoothstep( 0.12, 0.58, angle ) * ( 1.0 - smoothstep( 0.82, 0.98, angle ) );
    oFlashMask = domain * gate * uOShape.z;
    vec3 blue = vec3( uOAccent.z * 0.75, uOAccent.y * 0.65, uOAccent.z * 1.35 );
    vec3 flash = mix( uOAccent, blue, smoothstep( 0.28, 0.77, s.z ) );
    base = mix( base, flash, 0.66 * oFlashMask );
    finish -= 0.06 * oFlashMask;`,`    float domain = smoothstep( 0.41, 0.62, 0.67 * s.y + 0.33 * s.x );
    float angle = abs( dot( oAxis, V ) );
    // One broad restricted lamellar angular window; the exact camera45
    // sample can fall toward its shoulder. No automatic rainbow everywhere.
    float gate = ( 0.32 + 0.68 * smoothstep( 0.035, 0.31, angle ) ) *
      ( 1.0 - smoothstep( 0.78, 0.96, angle ) );
    oFlashMask = domain * gate * uOShape.z;
    vec3 blue = vec3( uOAccent.z * 0.75, uOAccent.y * 0.65, uOAccent.z * 1.35 );
    vec3 flash = mix( uOAccent, blue, smoothstep( 0.28, 0.77, s.z ) );
    oReflectHue = flash;
    base = mix( base, flash, 0.13 * domain );
    finish -= 0.025 * oFlashMask;`,`lamellar reflected-domain window`),X=jc(X,`      float flakes = smoothstep( 0.68, 0.85, 0.5 * s.z + 0.5 * oNoise( p * 17.0 ).r );
      oSheenMask = flakes * uOShape.w;
      base = mix( base, uOAccent, flakes * 0.48 );`,`      float flakes = smoothstep( 0.60, 0.77, 0.5 * s.z + 0.5 * oNoise( p * 17.0 ).r );
      oSheenMask = flakes * uOShape.w;
      base = mix( base, uOAccent, flakes * 0.24 );`,`sunstone sparse reflective platelets`);var Mc=`
vec4 oPaintAtSurface = vec4( 1.0, 1.0, 1.0, roughness );
if ( vV14Frame > 0.5 ) {
  oAxis = normalize( vOAxisY );
  vec3 oView = isOrthographic ? vec3( 0.0, 0.0, 1.0 ) : normalize( vViewPosition );
  oPaintAtSurface = oPaint( vV14Point, oView );
  diffuseColor.rgb *= oPaintAtSurface.rgb * uOAlbedoGain;
} else {
  #include <map_fragment>
}
`,Nc=`
float roughnessFactor = roughness;
if ( vV14Frame > 0.5 ) {
  roughnessFactor = clamp( oPaintAtSurface.a + uORoughnessOffset,
    uORoughLimits.x, uORoughLimits.y );
}
`,Pc=`
if ( vV14Frame > 0.5 && uODirection.y > 0.0 ) {
  oDirectScore += min( 1.0, dot( directLight.color, vec3( 0.2126, 0.7152, 0.0722 ) ) ) *
    oAngular( geometryViewDir, directLight.direction, geometryNormal );
}
`,Fc=`
if ( vV14Frame > 0.5 ) {
  #if O_GRAMMAR == 0
    float oGain = min( 1.0, oDirectScore ) * oSheenMask * uODirection.y;
    reflectedLight.directDiffuse += reflectedLight.directDiffuse * oGain * uOAccent * 0.75;
  #elif O_GRAMMAR == 1
    float oGain = min( 1.0, oDirectScore ) * oFlashMask * uODirection.y;
    reflectedLight.directDiffuse += reflectedLight.directDiffuse * oGain * uOAccent * 0.65;
  #elif O_GRAMMAR == 2
    float oGain = min( 1.0, oDirectScore ) * oSheenMask * uODirection.y;
    reflectedLight.directDiffuse += reflectedLight.directDiffuse * oGain * uOAccent * 0.55;
  #endif
}
`,Ic=`
if ( vV14Frame > 0.5 ) {
  float oAlignment = abs( dot( oAxis, geometryViewDir ) );
  float oWeight = 0.0;
  #if O_GRAMMAR == 0
    // Gold sheen: narrow face-on silk; bronzite: broader bronze lustre;
    // tiger eye: many fine fibres beneath a broad moving chatoyant band.
    float oGoldWindow = smoothstep( 0.38, 0.73, oAlignment ) *
      ( 1.0 - smoothstep( 0.95, 0.995, oAlignment ) );
    float oBronzeWindow = 0.44 + 0.56 *
      ( 1.0 - smoothstep( 0.15, 0.80, abs( oAlignment - 0.52 ) ) );
    float oTigerWindow = 0.28 + 0.72 *
      ( 1.0 - smoothstep( 0.12, 0.93, oAlignment ) );
    float oWindow = mix( oGoldWindow, oBronzeWindow,
      smoothstep( 0.32, 0.51, uOShape.x ) );
    oWindow = mix( oWindow, oTigerWindow,
      smoothstep( 0.72, 0.79, uOShape.x ) );
    oWeight = smoothstep( 0.035, 0.26, oSheenMask ) *
      oWindow * uODirection.y * 1.12;
  #elif O_GRAMMAR == 1
    // Restrained blue/teal flashes only inside coherent lamellar domains;
    // the view window was computed by oPaint with the same object-space axis.
    oWeight = smoothstep( 0.035, 0.38, oFlashMask ) *
      uODirection.y * 1.16;
  #elif O_GRAMMAR == 2
    // Sparse feldspar platelets, never the pale snowflakes, pyrite grains
    // or vitreous tourmaline striae in this otherwise shared grammar.
    if ( uOFeature < 0.5 ) {
      oWeight = smoothstep( 0.045, 0.32, oSheenMask ) *
        uODirection.y * 1.35;
    }
  #endif
  oWeight = clamp( oWeight, 0.0, 0.78 );
  float oHueY = dot( oReflectHue, vec3( 0.2126, 0.7152, 0.0722 ) );
  vec3 oSelective = min( oReflectHue / max( oHueY, 0.08 ), vec3( 1.8 ) );
  vec3 oReflectance = mix( vec3( 1.0 ), oSelective, oWeight );
  reflectedLight.directSpecular *= oReflectance;
  reflectedLight.indirectSpecular *= oReflectance;
}
`,Lc=`
float oTransmission = 1.0;
if ( vV14Frame > 0.5 ) {
  vec3 oView = isOrthographic ? vec3( 0.0, 0.0, 1.0 ) : normalize( vViewPosition );
  float oFacing = smoothstep( 0.04, 0.24, dot( normal, oView ) );
  vec3 oRay = refract( -oView, normal, 1.0 / max( ior, 1.0 ) );
  float oReach = uODepth / max( -dot( oRay, normal ), 0.35 );
  vec3 oTravel = vec3( dot( oRay, vOAxisX ), dot( oRay, vOAxisY ), dot( oRay, vOAxisZ ) );
  oTravel = clamp( oTravel * oReach, vec3( -0.18 ), vec3( 0.18 ) ) * uV14Scale;
  vec3 oNear = oSignals( vV14Point + oTravel * 0.32 );
  vec3 oFar = oSignals( vV14Point + oTravel );
  float oHaze = smoothstep( 0.39, 0.76, 0.48 * oNear.y + 0.52 * oFar.z ) * uOShape.x;
  vec3 oBody = mix( uOLow, uOHigh, 0.5 * oNear.x + 0.5 * oFar.x );
  oBody = mix( oBody, uOAccent, oHaze * 0.54 );
  diffuseColor.rgb = mix( diffuseColor.rgb, oBody * clamp( diffuse, 0.0, 1.0 ) *
    uOAlbedoGain, 0.40 * oFacing );
  oTransmission = 1.0 - 0.82 * uOShape.y * oHaze * oFacing;
}
`;function Rc(e,t){let n=new k(t.palette.low),r=new k(t.palette.high),a=n.lerp(r,.5).convertLinearToSRGB(),o=new P(new Uint8Array([Math.round(255*a.r),Math.round(255*a.g),Math.round(255*a.b),255]),1,1,i,b);return o.name=`${U.programKey}/${e}/fallback`,o.colorSpace=D,o.magFilter=o.minFilter=ie,o.generateMipmaps=!1,o.flipY=!1,o.needsUpdate=!0,o}function zc(){let t=new Map,r=new Map,i=!1,a=(e,n)=>(t.has(e)||t.set(e,Rc(e,n)),t.get(e));function o({appearance:t,role:o,variantKey:s,geometry:c,requestedVersion:l,variationEnabled:u=!0,getField:d}={}){if(i)throw Error(`Mine optical owner disposed`);if(!Be(t))throw RangeError(`Unknown mine optical appearance`);let f=Ye[t],p=a(t,f),m=gi(c),h=u?Dc({appearance:t,role:o,variantKey:s}):null,g=m&&h&&typeof d==`function`?d():void 0,_=u?m?h?g?.isData3DTexture===!0?`uncompiled`:`fallback:field`:`fallback:identity`:`fallback:geometry`:`disabled`,v=_===`uncompiled`,y=new z({color:`#ffffff`,map:p,roughness:f.finish[0]+f.finish[1]*.5,metalness:f.metalness,ior:f.ior,transparent:!1,opacity:1,depthWrite:!0});y.dispersion=0,m&&f.volume&&xc(c.localDiameter*f.volume.path)&&xc(c.attenuationReferenceWorld*f.volume.distance)&&(y.transmission=f.volume.transmission,y.thickness=c.localDiameter*f.volume.path,y.attenuationDistance=c.attenuationReferenceWorld*f.volume.distance,y.attenuationColor.set(f.volume.color));let b=e=>{y.userData.studioMineOpticalStatus=y.userData.studioVariationStatus=y.userData.studioNaturalStatus=e};Object.assign(y.userData,{studioAppearance:t,studioAppearanceVersion:l,studioRequestedAppearanceVersion:l,studioEffectiveMaterialVersion:U.id,studioRenderedAppearanceVersion:U.id,studioMineOptical:U.id,studioNaturalModel:U.materialModel,studioMineOpticalGrammar:f.grammar,studioMineInventoryRow:f.row,studioGeometryOpticsEligible:m,studioVariation:h,studioVariant:h?.variant??0}),b(_);let x={active:v,grammar:f.grammar,onDispose:null};if(x.onDispose=()=>{y.removeEventListener(`dispose`,x.onDispose),r.delete(y)},y.addEventListener(`dispose`,x.onDispose),r.set(y,x),!v)return y.customProgramCacheKey=()=>`${U.programKey}/native-swatch/${_c}`,y;let S=U.grammars.indexOf(f.grammar),C={uOField:{value:g},uOMorph:{value:new F(...h.morphology)},uOShape:{value:new F(...f.shape)},uOLow:{value:wc(f.palette.low)},uOHigh:{value:wc(f.palette.high)},uOAccent:{value:wc(f.palette.accent)},uOFinish:{value:new R(...f.finish)},uORoughLimits:{value:new R(...f.roughnessLimits)},uODirection:{value:new R(...f.direction)},uOFeature:{value:f.feature},uOAlbedoGain:{value:h.albedoGain},uORoughnessOffset:{value:h.roughnessOffset},uODepth:{value:.075},uV14Rotation:{value:new V().fromArray(h.rotation)},uV14Offset:{value:new B(...h.offset)},uV14Scale:{value:h.scale},uV14Diameter:{value:c.localDiameter}},w=()=>Si()&&y.map===p&&g.isData3DTexture===!0&&y.normalMap===null&&y.bumpMap===null&&y.roughnessMap===null,T=S===3?``:`/${vc}`;return y.customProgramCacheKey=()=>`${U.programKey}/${f.grammar}/${_c}${T}/${w()?`active`:`native`}`,y.onBeforeCompile=t=>{let r=e.physical,i=[t.vertexShader,t.fragmentShader],a=[[`#include <common>`,`#include <begin_vertex>`],[`#include <common>`,`#include <map_fragment>`,`#include <roughnessmap_fragment>`,`#include <lights_fragment_begin>`,`#include <lights_fragment_end>`]];S===3&&a[1].push(`#include <lights_physical_fragment>`,`#include <transmission_fragment>`);let o=n.lights_fragment_begin;if(!w()||i[0]!==r.vertexShader||i[1]!==r.fragmentShader||a.some((e,t)=>e.some(e=>!Sc(i[t],e)))||o.split(yc).length!==5||S===3&&!Sc(n.transmission_fragment,bc))return b(`native:shader-mismatch`),!1;let s=Cc(Cc(i[0],`#include <common>`,`#include <common>`+ni+Oc),`#include <begin_vertex>`,`#include <begin_vertex>`+ri+kc),c=Cc(i[1],`#include <common>`,`#include <common>\n#define O_GRAMMAR ${S}\n`+(S===3?Ac:X));c=Cc(c,`#include <map_fragment>`,Mc),c=Cc(c,`#include <roughnessmap_fragment>`,Nc);let l=o.split(yc).join(Pc+yc);return c=Cc(c,`#include <lights_fragment_begin>`,l),c=Cc(c,`#include <lights_fragment_end>`,`#include <lights_fragment_end>`+(S===3?Fc:Ic)),S===3&&(c=Cc(c,`#include <lights_physical_fragment>`,Lc+`#include <lights_physical_fragment>`),c=Cc(c,`#include <transmission_fragment>`,Cc(n.transmission_fragment,bc,`material.transmission = transmission * oTransmission;`))),t.vertexShader=s,t.fragmentShader=c,Object.assign(t.uniforms,C),b(`active`),!0},y}function s(){let e=[...r.entries()],n={};for(let[t]of e){let e=t.userData.studioMineOpticalStatus;n[e]=(n[e]??0)+1}let a=e.filter(([,e])=>e.active);return{specification:U.id,disposed:i,species:t.size,ownedTextures:t.size,cpuTextureBytes:t.size*4,borrowedFieldTextures:+!!a.length,borrowedFieldCpuBytes:a.length?131072:0,liveMaterials:r.size,surfaceMaterials:a.length,nativeFallbackMaterials:r.size-a.length,statuses:n,programKeys:[...new Set(a.map(([,e])=>`${U.programKey}/${e.grammar}/${_c}${e.grammar===`translucent-volume`?``:`/${vc}`}`))].sort()}}function c(){if(!i){i=!0;for(let[e,t]of r)e.removeEventListener(`dispose`,t.onDispose);r.clear();for(let e of t.values())e.dispose();t.clear()}}return Object.freeze({createMaterial:o,stats:s,dispose:c})}var Bc=Object.freeze({"raw-amber":Object.freeze({seed:`T07/raw-amber/visual-master/v1`,nominalDiameterMm:8,boreDiameterMm:1.1,sides:96,latitudes:48,label:`Authored irregular rough amber visual study`,physicalVerified:!1}),rudraksha:Object.freeze({seed:`T07/rudraksha/visual-master/v1`,nominalDiameterMm:8,boreDiameterMm:1.1,sides:120,latitudes:56,lobeCount:5,label:`Authored 5-groove seed visual study; actual mukhi count unknown`,physicalVerified:!1}),"freshwater-baroque":Object.freeze({seed:`T07/freshwater-baroque/visual-master/v1`,nominalDiameterMm:7.5,boreDiameterMm:.9,sides:96,latitudes:48,label:`Authored baroque freshwater-pearl visual study`,physicalVerified:!1}),"shell-irregular":Object.freeze({seed:`T07/shell-irregular/visual-master/v1`,nominalDiameterMm:8,boreDiameterMm:1.1,sides:96,latitudes:48,label:`Optional generic shell-chip visual study; no species inference`,physicalVerified:!1})});function Vc(e){let t=2166136261;for(let n=0;n<String(e).length;n++)t^=String(e).charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t>>>0}function Hc(e,t){let n=e+Math.imul(t+1,2654435769)>>>0;return n^=n>>>16,n=Math.imul(n,2146121005)>>>0,n^=n>>>15,n=Math.imul(n,2221713035)>>>0,((n^n>>>16)>>>0)/4294967295}var Uc=2*Math.PI,Wc=Hc(Vc(`rudraksha\u0000${Bc.rudraksha.seed}`),0)*Uc*.2,Gc=`three-0.186.1`,Kc=(e,t)=>typeof e==`string`&&e.split(t).length===2,qc=(e,t,n)=>e.replace(t,()=>n),Jc=e=>Number.isFinite(e)&&e>0&&Number.isFinite(Math.fround(e))&&Math.fround(e)>0;function Yc(e){return e=Math.imul(e^e>>>16,2246822507),e=Math.imul(e^e>>>13,3266489909),(e^e>>>16)>>>0}function Xc(e){let t=[2166136261,2654435769,608135816,3084996962];for(let n=0;n<e.length;n++)for(let r=0;r<t.length;r++)t[r]=Math.imul(t[r]^e.charCodeAt(n)+r*65537,16777619+r*2);return t.map((t,n)=>Yc(t^Math.imul(e.length+1,2654435769+2*n)))}function Zc({appearance:e,variantKey:t,role:n}={}){if(!Ne(e)||typeof t!=`string`||!t.length)return null;let r=Xc(t),i=Xc(`${Xe.generator}/${e}/${typeof n==`string`?n:``}`),a=r.map((e,t)=>Yc(e^i[t])),o=e=>(Yc(a[e%4]^a[(e+1)%4]^Math.imul(e+1,2654435769))>>>8)/16777216,s=Math.sqrt(1-o(3)),c=Math.sqrt(o(3)),l=Math.PI*2*o(4),u=Math.PI*2*o(5),[d,f,p,m]=[s*Math.sin(l),s*Math.cos(l),c*Math.sin(u),c*Math.cos(u)],h=[1-2*(f*f+p*p),2*(d*f+p*m),2*(d*p-f*m),2*(d*f-p*m),1-2*(d*d+p*p),2*(f*p+d*m),2*(d*p+f*m),2*(f*p-d*m),1-2*(d*d+f*f)].map(Math.fround),[g,_]=Ve[e].identityRanges;return Object.freeze({algorithm:Xe.generator,identityWords:Object.freeze(r),seed:r[0],variant:r[0]&1,rotation:Object.freeze(h),offset:Object.freeze([o(0)*32,o(1)*32,o(2)*32].map(Math.fround)),scale:Math.fround(.84+.48*o(6)),morphology:Object.freeze([o(7),o(8),o(9),o(10)].map(Math.fround)),grainOffset:Object.freeze([o(13),o(14),o(15)].map(Math.fround)),albedoGain:Math.fround(1+g*(2*o(11)-1)),roughnessOffset:Math.fround(_*(2*o(12)-1))})}var Qc=ni+`
varying vec3 vOBody;
`,$c=ri+`
// The anatomical axis is LOCAL +Y, independent of stochastic field rotation.
// It remains fixed on resize via the occurrence transform.
vOBody = position / uV14Diameter;
`,el=`
uniform sampler3D uOField;
uniform vec3 uOLow;
uniform vec3 uOHigh;
uniform vec3 uOAccent;
uniform vec4 uOShape;
uniform vec4 uOMorph;
uniform vec3 uOGrain;
uniform vec2 uOFinish;
uniform vec2 uORoughRange;
uniform float uOMode;
uniform float uOGroovePhase;
uniform float uOAlbedoGain;
uniform float uORoughnessOffset;
varying vec3 vV14Point;
varying float vV14Frame;
varying vec3 vOBody;

float oSmooth( float a, float b, float x ) { return smoothstep( a, b, x ); }
float oFootprint( vec3 p ) {
  vec3 w = fwidth( p ); return max( w.x, max( w.y, w.z ) );
}
vec4 oField( vec3 p ) {
  vec3 cell = floor( p ), f = fract( p );
  f = f*f*f*(f*(f*6.0-15.0)+10.0);
  vec4 n = textureLod( uOField, ( cell + f + 0.5 ) / 32.0, 0.0 );
  return mix( n, vec4( 0.5 ), smoothstep( 0.42, 1.2, oFootprint( p ) ) );
}
float oHash( vec3 p ) {
  p = fract( p * vec3( .1031, .1030, .0973 ) );
  p += dot( p, p.yxz + 33.33 );
  return fract( ( p.x + p.y ) * p.z );
}
// The centre and full support of each tapered amber inclusion lie *inside*
// its cell. Its pigment vanishes before a cell boundary; a hashed cell never
// becomes a visible square. This is surface-projected color, NOT a depth map.
float oAmberInclusion( vec3 q ) {
  vec3 cell = floor( q );
  vec3 f = fract( q );
  vec3 centre = vec3( oHash(cell+vec3(1.7,3.1,5.9)),
    oHash(cell+vec3(7.3,2.1,4.7)), oHash(cell+vec3(3.7,8.3,1.9)) );
  centre = mix( vec3(.36), vec3(.64), centre );
  float r = mix( .070, .125, oHash(cell+vec3(9.3,1.2,6.8)) );
  float distanceToCentre = length( (f-centre)*vec3(.85,1.25,1.0) );
  float footprint = oFootprint( q );
  float aa = max( .012, .48*footprint );
  float spot = 1.0-smoothstep( r-aa, r+aa, distanceToCentre );
  // Limit footprint so the local support never reaches a cell wall.
  spot *= 1.0-smoothstep(.12,.30,footprint);
  return spot*smoothstep(.88,.96,oHash(cell+vec3(11.4,7.2,2.8)));
}
// Output: pigment (linear RGB), roughness, height signal.
vec4 oEvaluate( vec3 localBody, vec3 stableField, out float height ) {
  vec4 parent = oField( stableField * 2.7 );
  vec4 detail = oField( stableField * 11.0 + vec3( 7.4, 2.1, 12.8 ) );
  float t = clamp( .60*parent.r + .40*detail.g, 0.0, 1.0 );
  vec3 pigment = mix( uOLow, uOHigh, t );
  float roughness = uOFinish.x + uOFinish.y * ( detail.r - 0.5 );
  height = 0.0;

  #if O_GRAMMAR == 0 // timber: longitudinal grain with resin-rich oud data
    // Annual bands and pores share a cross-section. The axis is ALWAYS body
    // +Y, not the randomly rotated stochastic field. Slowly varying Y bends
    // carry narrow fibres longitudinally across the full surface.
    vec2 centre = .09*(uOGrain.xz-.5);
    float bend = (.012+.028*uOMorph.y)*sin((4.0+3.0*uOMorph.z)*localBody.y+
      6.28318*uOGrain.y) + .020*(parent.r-.5);
    vec2 crossSection = localBody.xz-centre+vec2(bend,.40*bend);
    float radius = length(crossSection);
    float phase = radius*(2.5*uOShape.y+22.0*uOMorph.x) + 1.0*parent.b;
    float thinPhase = phase*(2.55+.40*uOMorph.z) + 1.3*parent.g;
    float filtering = 1.0-smoothstep(.65,1.6,fwidth(thinPhase));
    float bands = .5+.5*cos(phase);
    float fibres = pow(.5+.5*cos(thinPhase),4.0);
    vec2 p = crossSection*(18.0+7.0*uOMorph.w)+uOGrain.xz*9.0;
    vec2 cell = floor(p);
    vec2 poreCentre = .30+.40*vec2(oHash(vec3(cell,2.3)),oHash(vec3(cell,7.1)));
    float pore = (1.0-smoothstep(.055,.12,length(fract(p)-poreCentre))) *
      smoothstep(.84,.95,oHash(vec3(cell,5.6))) *
      smoothstep(.05,.65,sin(18.0*localBody.y+oHash(vec3(cell,8.2))*6.28318));
    float grain = clamp(.45+.32*(bands-.5)+.40*(fibres-.45)*filtering+
      .10*(parent.g-.5)-.25*pore*filtering,0.0,1.0);
    pigment = mix(uOLow,uOHigh,grain);
    // Only the oud profile carries intermittent narrow resin-like strands.
    // They are an artistic appearance cue, not verified agarwood/resin.
    float resinStrand = pow(.5+.5*cos(phase*1.44+1.2*parent.a),9.0);
    float interruption = smoothstep(.26,.78,.62*parent.a+.38*detail.g+
      .12*sin(12.0*localBody.y+6.28318*uOMorph.w));
    pigment = mix(pigment,uOAccent,uOShape.w*resinStrand*interruption*filtering);
    roughness += filtering*(.070*(.5-fibres)+.035*pore);
    height = .00010*(fibres-.5)*filtering;

  #elif O_GRAMMAR == 1 // fossil-resin-like amber: body, veils, inclusions
    vec4 nearVeil = oField( stableField * 3.1 + vec3( 11.1, 4.2, 9.5 ) );
    float flowPhase = (17.0+5.0*uOMorph.y)*localBody.y + 4.0*localBody.x +
      2.6*sin(4.0*localBody.z+6.28318*uOMorph.z) + 2.4*nearVeil.g;
    float flow = (.5+.5*sin(flowPhase))*(1.0-smoothstep(.45,1.4,fwidth(flowPhase)));
    float veil = .56*flow+.44*nearVeil.r;
    float inclusion = oAmberInclusion(stableField*(16.0+6.0*uOMorph.x)+uOGrain*7.0);
    pigment = mix( mix( uOLow, uOHigh, .25+.65*t ), uOAccent,
      .20*veil*uOShape.x + .50*inclusion*uOShape.z );
    roughness += .10*(nearVeil.b-.5)+uOShape.w*.12+.045*(flow-.5);
    height = .00015*(detail.r-.5);

  #elif O_GRAMMAR == 2 // red coral visual category, not species identification
    float theta = atan(localBody.z,localBody.x);
    float phase = (16.0+9.0*uOMorph.x)*theta+
      (1.5+1.1*uOMorph.y)*sin(5.0*localBody.y+6.28318*uOGrain.y)+.7*parent.g;
    float axial = pow(.5+.5*cos(phase),3.0);
    float grooveCoherence = 1.0-smoothstep(.65,1.5,fwidth(phase));
    float branch = .5+.5*sin(7.0*localBody.y+.9*parent.b+2.0*theta);
    float striation = .60*axial+.40*branch;
    pigment = mix(uOLow,uOHigh,clamp(.52+.20*(t-.5)+.30*(striation-.5)*grooveCoherence,0.0,1.0));
    pigment = mix(pigment,uOAccent,.12*axial*grooveCoherence*uOShape.y);
    roughness += .055*(.5-striation)*grooveCoherence;
    height = .00009*(striation-.5)*grooveCoherence;

  #elif O_GRAMMAR == 3 // manufactured aventurescent glass, deterministic flecks
    // One candidate per stable body cell. No per-frame scatter, no textures.
    vec3 point = localBody*(uOShape.y*(.96+.08*uOMorph.y)) + uOGrain*17.0;
    vec3 cell = floor( point ), centre = vec3(
      oHash(cell+vec3(1.2,2.3,3.4)), oHash(cell+vec3(4.3,5.2,6.1)),
      oHash(cell+vec3(7.5,8.4,9.3)) );
    float exists = smoothstep( .85+.025*(uOMorph.x-.5), .96,
      oHash(cell+vec3(17.2,12.3,7.4)) );
    float radius = length( fract(point)-centre );
    float aa = max( .025, 1.2*oFootprint(point) );
    float sparkle = exists*(1.0-smoothstep( .08, .08+aa, radius ));
    sparkle *= 1.0-smoothstep( .35, .95, oFootprint(point) );
    pigment = mix( uOLow, uOHigh, .4+.3*parent.b+.2*detail.g );
    pigment = mix( pigment, uOAccent, .75*sparkle*uOShape.x );
    roughness -= .035*sparkle;
    height = .00008*sparkle;

  #elif O_GRAMMAR == 4 // seed grooves exist in ACTUAL mesh, not just paint
    float theta = atan( localBody.z, localBody.x );
    // Match the five broad *geometry* furrows exactly: no unrelated twist.
    float groove = pow(.5+.5*cos(uOShape.x*theta+uOGroovePhase),7.0);
    float branches = .5+.5*sin(15.0*theta+18.0*localBody.y+
      .8*sin(5.0*theta-9.0*localBody.y)+6.28318*uOMorph.x);
    float cracks = pow(.5+.5*cos(22.0*theta-14.0*localBody.y+
      6.28318*uOMorph.y),5.0);
    float fissure = (.55*branches+.45*cracks)*uOShape.w;
    float filtered = 1.0-smoothstep(.55,1.4,fwidth(15.0*theta+18.0*localBody.y));
    pigment = mix(uOLow,uOHigh,clamp(.56+.23*(t-.5)+.24*(branches-.5)*filtered,0.0,1.0));
    pigment = mix(pigment,uOAccent,clamp(.70*groove*uOShape.y+.24*fissure*filtered,0.0,1.0));
    roughness += .06*groove+.09*(cracks-.5)*filtered;
    height = -.00018*groove+.00010*(branches-.5)*filtered;

  #elif O_GRAMMAR == 5 // nacre plate vs pearl radial growth (mode uniform)
    float sheetCoord = localBody.y+.13*localBody.x+
      (.025+.025*uOMorph.z)*sin(8.0*localBody.z+6.28318*uOGrain.y);
    float polar = atan(localBody.y,max(.02,length(localBody.xz)));
    // A baroque pearl has gently curving radial growth and orient, not the
    // sheet-normal bands of a sawn sedef bead.
    float pearlCoord = .73*length(localBody)+.24*polar+
      .025*sin(6.0*atan(localBody.z,localBody.x)+6.28318*uOMorph.z);
    float layerCoord = mix(sheetCoord,pearlCoord,clamp(uOMode,0.0,1.0));
    float layerPhase = layerCoord*uOShape.y*(1.05+.18*uOMorph.x) +
      1.2*parent.g+6.28318*uOMorph.y;
    float lamella = .5+.5*sin(layerPhase);
    float layerVisibility = 1.0-smoothstep(.50,1.5,fwidth(layerPhase));
    float orient = sin(.45*layerPhase+2.0*polar+1.2*parent.b);
    float sheetContrast = mix(.35,.56,1.0-clamp(uOMode,0.0,1.0));
    pigment = mix(uOLow,uOHigh,clamp(.51+.16*(t-.5)+sheetContrast*(lamella-.5)*layerVisibility,0.0,1.0));
    pigment = mix(pigment,uOAccent,.10*(1.0-lamella)*layerVisibility);
    pigment *= 1.0+(.075+.025*(1.0-uOMode))*orient*layerVisibility*vec3(-.35,-.08,.65);
    roughness += .045*(lamella-.5)*layerVisibility;
    height = .00007*(lamella-.5)*layerVisibility;

  #else // white shell: visibly distinct non-nacreous carbonate-like ribbing
    float theta = atan( localBody.z, localBody.x );
    float ribs = .5+.5*sin( theta*uOShape.y + 5.0*localBody.y + 3.0*parent.g );
    float growth = .5+.5*sin( localBody.y*22.0+2.0*detail.r );
    float surface = (.65*ribs+.35*growth) *
      (1.0-smoothstep(.25,.90,fwidth(theta*uOShape.y)));
    pigment = mix( uOLow, uOHigh, clamp(.55*t+.45*surface,0.0,1.0) );
    pigment = mix( pigment, uOAccent, .12*growth );
    roughness += .10*(ribs-.5);
    height = .00040*(ribs-.5)+.00018*(detail.r-.5);
  #endif
  return vec4( pigment, clamp( roughness, uORoughRange.x, uORoughRange.y ) );
}
`,tl=`
vec4 oPaint = vec4( 1.0, 1.0, 1.0, roughness );
float oHeight = 0.0;
if ( vV14Frame > 0.5 ) {
  oPaint = oEvaluate( vOBody, vV14Point, oHeight );
  diffuseColor.rgb *= oPaint.rgb * uOAlbedoGain;
} else {
  #include <map_fragment>
}
`,nl=`
float roughnessFactor = roughness;
if ( vV14Frame > 0.5 ) roughnessFactor = clamp(
  oPaint.a + uORoughnessOffset, uORoughRange.x, uORoughRange.y );
`;function rl(e){let t=Ve[e].palette,n=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),[r,a]=[n(t.low),n(t.high)],o=new Uint8Array([0,1,2].map(e=>Math.round((r[e]+a[e])/2)).concat(255)),s=new P(o,1,1,i,b);return s.name=`${Xe.programKey}/${e}/fallback-swatch`,s.colorSpace=D,s.minFilter=s.magFilter=ie,s.generateMipmaps=!1,s.flipY=!1,s.needsUpdate=!0,s}function il(e){let t=e?.image;return e?.isData3DTexture===!0&&t?.data instanceof Uint8Array&&t.width===32&&t.height===32&&t.depth===32&&t.data.byteLength===131072&&e.format===1023&&e.type===1009&&e.colorSpace===``&&e.wrapS===1e3&&e.wrapT===1e3&&e.wrapR===1e3&&e.minFilter===1006&&e.magFilter===1006&&e.generateMipmaps===!1&&e.flipY===!1}var al=e=>{let t=new k(e);return new B(t.r,t.g,t.b)};function ol(){let t=new Map,n=new Map,r=!1,i=e=>(t.has(e)||t.set(e,rl(e)),t.get(e));function a({appearance:t,role:a,variantKey:o,geometry:s,requestedVersion:c,variationEnabled:l=!0,getField:u}={}){if(r)throw Error(`Mine organic owner disposed`);if(!Ne(t))throw RangeError(`Unknown mine organic appearance`);if(typeof l!=`boolean`)throw TypeError(`variationEnabled must be boolean`);let d=Ve[t],f=i(t),p=Xe.grammars.indexOf(d.grammar),m=gi(s),h=l?Zc({appearance:t,variantKey:o,role:a}):null,g=m&&h&&typeof u==`function`?u():void 0,_=l?m?h?il(g)?null:`fallback:field`:`fallback:identity`:`fallback:geometry`:`disabled`,v=_===null,y=new z({color:`#ffffff`,map:f,roughness:d.finish[0],metalness:0,ior:d.ior,transparent:!1,opacity:1,depthWrite:!0});y.dispersion=0,d.volume&&m&&Jc(s.localDiameter*d.volume.path)&&Jc(s.attenuationReferenceWorld*d.volume.distance)&&(y.transmission=d.volume.transmission,y.thickness=s.localDiameter*d.volume.path,y.attenuationDistance=s.attenuationReferenceWorld*d.volume.distance,y.attenuationColor.set(d.volume.color)),d.iridescence&&(y.clearcoat=.24,y.clearcoatRoughness=d.finish[0]*.75,y.iridescence=v?d.iridescence:0,y.iridescenceIOR=1.31,y.iridescenceThicknessRange=[...d.iridescenceThicknessRange]);let b=e=>{y.userData.studioOrganicStatus=y.userData.studioVariationStatus=y.userData.studioNaturalStatus=e};Object.assign(y.userData,{studioAppearance:t,studioAppearanceVersion:c??null,studioRequestedAppearanceVersion:c??null,studioEffectiveMaterialVersion:Xe.id,studioRenderedAppearanceVersion:Xe.id,studioOrganicSpecification:Xe.id,studioOrganicGrammar:d.grammar,studioNaturalModel:Xe.materialModel,studioGeometryOpticsEligible:m,studioVariation:h,studioVariant:h?.variant??0,studioPreviewBasis:`pending-clean-native-capture`}),b(_??`uncompiled`);let x={surface:v,grammar:d.grammar,onDispose:null};if(x.onDispose=()=>{y.removeEventListener(`dispose`,x.onDispose),n.delete(y)},y.addEventListener(`dispose`,x.onDispose),n.set(y,x),!v)return y.customProgramCacheKey=()=>`${Xe.programKey}/fallback/${Gc}`,y;let S={uOField:{value:g},uOLow:{value:al(d.palette.low)},uOHigh:{value:al(d.palette.high)},uOAccent:{value:al(d.palette.accent)},uOShape:{value:new F(...d.shape)},uOMorph:{value:new F(...h.morphology)},uOGrain:{value:new B(...h.grainOffset)},uOFinish:{value:new R(...d.finish)},uORoughRange:{value:new R(...d.roughnessLimits)},uOMode:{value:d.mode},uOGroovePhase:{value:Wc},uOAlbedoGain:{value:h.albedoGain},uORoughnessOffset:{value:h.roughnessOffset},uV14Rotation:{value:new V().fromArray(h.rotation)},uV14Offset:{value:new B(...h.offset)},uV14Scale:{value:h.scale},uV14Diameter:{value:s.localDiameter}},C=!1,w=()=>!C&&Si()&&y.map===f&&il(g)&&y.normalMap===null&&y.roughnessMap===null&&y.bumpMap===null;return y.customProgramCacheKey=()=>`${Xe.programKey}/${d.grammar}/${Gc}/${w()?`active`:`native`}`,y.onBeforeCompile=t=>{let n=e.physical,r=[[t.vertexShader,`#include <common>`],[t.vertexShader,`#include <begin_vertex>`],[t.fragmentShader,`#include <common>`],[t.fragmentShader,`#include <map_fragment>`],[t.fragmentShader,`#include <roughnessmap_fragment>`]];if(!w()||t.vertexShader!==n.vertexShader||t.fragmentShader!==n.fragmentShader||r.some(([e,t])=>!Kc(e,t)))return C=!0,b(`native:shader-mismatch`),!1;let i=qc(t.vertexShader,`#include <common>`,`#include <common>`+Qc);i=qc(i,`#include <begin_vertex>`,`#include <begin_vertex>`+$c);let a=qc(t.fragmentShader,`#include <common>`,`#include <common>
#define O_GRAMMAR `+p+`
`+el);return a=qc(a,`#include <map_fragment>`,tl),a=qc(a,`#include <roughnessmap_fragment>`,nl),t.vertexShader=i,t.fragmentShader=a,Object.assign(t.uniforms,S),b(`active`),!0},y}function o(){let e=[...n.entries()],i=e.filter(([,e])=>e.surface),a={};for(let[t]of e){let e=t.userData.studioOrganicStatus;a[e]=(a[e]??0)+1}return{specification:Xe.id,disposed:r,species:t.size,ownedTextures:t.size,cpuTextureBytes:4*t.size,borrowedFieldTextures:+!!i.length,borrowedFieldCpuBytes:i.length?131072:0,liveMaterials:n.size,surfaceMaterials:i.length,nativeFallbackMaterials:n.size-i.length,statuses:a,programKeys:[...new Set(i.map(([,e])=>`${Xe.programKey}/${e.grammar}/${Gc}`))].sort(),gpuProgramCount:`unmeasured`,gpuMemoryBytes:`unmeasured`}}function s(){if(!r){r=!0;for(let[e,t]of n)e.removeEventListener(`dispose`,t.onDispose);n.clear();for(let e of t.values())e.dispose();t.clear()}}return Object.freeze({createMaterial:a,stats:o,dispose:s})}var sl=Object.freeze({url:`/assets/materials/unakite-original-v1/cae5ed718b91166ce7512a68dd26cae5a7065d7814610a8bf03674fb740add51.png`,bytes:4042570,sha256:`cae5ed718b91166ce7512a68dd26cae5a7065d7814610a8bf03674fb740add51`,width:1254,height:1254,pngChannels:3,pngBitDepth:8,provenance:`original ChatGPT generated artistic diffuse input; not a supplier photo`}),cl=`jew-studio.hidden.unakite-original.projection.v1`,ll=`jew-studio.mine-unakite-original.v1/three-0.186.1`,ul=`jew-studio.hidden.unakite-original.projection.bore-v2`,dl=`jew-studio.mine-unakite-original.bore-v2/three-0.186.1`,fl=.025,pl=.88,ml=Object.freeze({colorSpaceConversion:`none`,premultiplyAlpha:`none`,imageOrientation:`none`}),hl=class extends Error{constructor(e){super(e),this.code=e}},gl=(e,t)=>Array.isArray(e)&&e.length===t&&e.every(Number.isFinite),_l=(e,t)=>typeof e==`string`&&e.split(t).length===2,vl=ze.sourceGeometrySha256;async function yl(e){if(!(e instanceof Uint8Array)||e.byteLength!==sl.bytes)throw new hl(`source-byte-length`);let t=new DataView(e.buffer,e.byteOffset,e.byteLength);if([137,80,78,71,13,10,26,10].some((t,n)=>e[n]!==t)||t.getUint32(8)!==13||String.fromCharCode(...e.subarray(12,16))!==`IHDR`||t.getUint32(16)!==1254||t.getUint32(20)!==1254||e[24]!==8||e[25]!==2||e[26]!==0||e[27]!==0||e[28]!==0)throw new hl(`source-png-header`);if(!globalThis.crypto?.subtle)throw new hl(`sha256-unavailable`);let n=[...new Uint8Array(await globalThis.crypto.subtle.digest(`SHA-256`,e))].map(e=>e.toString(16).padStart(2,`0`)).join(``);if(n!==sl.sha256)throw new hl(`source-sha256`);return Object.freeze({sha256:n,bytes:e.byteLength,width:1254,height:1254,channels:3,bitDepth:8})}function bl(){let e=1254,t=1254,n=0,r=0;for(;n+=4*e*t,r++,e!==1||t!==1;)e=Math.max(1,Math.floor(e/2)),t=Math.max(1,Math.floor(t/2));return Object.freeze({encodedPngBytes:4042570,decodedRgb8Bytes:4717548,decodedRgba8EstimateBytes:6290064,gpuRgba8BaseBytes:6290064,gpuRgba8MipChainArithmeticBytes:n,mipLevels:r,textureObjectsPerScene:1,samplesPerFragment:3,browserDecodeCopiesGpuOverheadAndDriverCost:`unmeasured`})}function xl(e,t){if(typeof globalThis.createImageBitmap!=`function`)throw new hl(`image-bitmap-unavailable`);return globalThis.createImageBitmap(e,t)}function Sl({sourceUrl:e=sl.url,fetchImpl:t=globalThis.fetch,decodeImage:n=xl,onInvalidate:r=()=>{},timeoutMs:a=15e3}={}){if(typeof e!=`string`||!e||typeof t!=`function`||typeof n!=`function`||typeof r!=`function`)throw TypeError(`Invalid R44 atlas resource`);if(!Number.isFinite(a)||a<1||a>6e4)throw RangeError(`Invalid atlas timeout`);let o=`unused`,s=null,c=null,l=null,u=null,d=null,f=0,p=0,m=0,h=0,g=0,v=0,y=0,x=new WeakSet;function S(e){if(!(!e||typeof e!=`object`&&typeof e!=`function`||x.has(e))&&(x.add(e),typeof e.close==`function`)){g++;try{e.close()}catch{y++}}}let C=e=>e===c&&!e.settled&&o===`loading`;function w(e,t,n,i){if(!e||e!==c||e.settled)return!1;if(e.settled=!0,clearTimeout(e.timer),e.timer=null,o=t,s=n,e.resolve(i),t!==`disposed`){v++;try{r()}catch{y++}}return!0}async function T(r){let a=null;try{f++;let o=await t(e,{signal:r.controller.signal,credentials:`same-origin`,cache:`force-cache`});if(!C(r))return;if(!o?.ok||typeof o.arrayBuffer!=`function`)throw new hl(`source-http`);let s=await o.arrayBuffer();if(!C(r))return;if(!(s instanceof ArrayBuffer))throw new hl(`source-buffer`);let c=await yl(new Uint8Array(s));if(!C(r))return;if(d=c,p++,a=await n(new Blob([s],{type:`image/png`}),{...ml}),!C(r)){S(a);return}if(!a||a.width!==1254||a.height!==1254||typeof a.close!=`function`)throw new hl(`decoded-dimensions`);let h=new L(a);h.name=`jew-studio.mine-unakite-original.v1/${sl.sha256}`,h.colorSpace=D,h.format=i,h.type=b,h.wrapS=h.wrapT=j,h.magFilter=ee,h.minFilter=_,h.generateMipmaps=!0,h.flipY=!1,h.premultiplyAlpha=!1,h.needsUpdate=!0,m++,l=a,u=h,a=null,w(r,`ready`,null,h)}catch(e){S(a),C(r)&&(r.controller.abort(),w(r,`unavailable`,e instanceof hl?e.code:`source-load-or-decode`,null))}}return Object.freeze({ensure(){if(o===`disposed`)return Promise.resolve(null);if(c)return c.promise;o=`loading`,s=null;let e={controller:new AbortController,settled:!1,timer:null,resolve:null,promise:null};return e.promise=new Promise(t=>{e.resolve=t}),c=e,e.timer=setTimeout(()=>{C(e)&&(e.controller.abort(),w(e,`unavailable`,`source-timeout`,null))},a),T(e),e.promise},get texture(){return o===`ready`?u:null},diagnostics(){return{state:o,reason:s,pending:o===`loading`,sourceUrl:e,expected:sl,verified:d,loads:f,decodes:p,creations:m,textureDisposeCalls:h,bitmapCloseCalls:g,notifications:v,cleanupErrors:y,timerActive:!!c?.timer,textureId:u?.id??null,colorSpace:u?.colorSpace??null,budgets:bl(),nativeDrawVerified:!1,visualQualityVerified:!1}},dispose(){if(o!==`disposed`){if(c&&!c.settled?(c.controller.abort(),w(c,`disposed`,`owner-disposed`,null)):(o=`disposed`,s=`owner-disposed`),u){h++;try{u.dispose()}catch{y++}u=null}S(l),l=null}}})}function Cl({occurrenceId:e,geometry:t,localDiameter:n}={}){if(typeof e!=`string`||!e.length||!t?.isBufferGeometry||!(n>0)||!Number.isFinite(n))throw TypeError(`Full occurrence ID, attested diameter and actual geometry required`);let r=t.getAttribute(`position`),i=t.getAttribute(`normal`);if(!r||r.itemSize!==3||r.count<3||!i||i.itemSize!==3||i.count!==r.count)throw TypeError(`Invalid source frame`);let a=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0];for(let e=0;e<r.count;e++){let t=[r.getX(e),r.getY(e),r.getZ(e)],n=[i.getX(e),i.getY(e),i.getZ(e)];if(!t.every(Number.isFinite)||!n.every(Number.isFinite)||Math.hypot(...n)<1e-12)throw TypeError(`Nonfinite or zero source frame`);for(let e=0;e<3;e++)a[e]=Math.min(a[e],t[e]),o[e]=Math.max(o[e],t[e])}let s=a.map((e,t)=>(e+o[t])*.5),c=a.map((e,t)=>o[t]-e);if(c.some(e=>!(e>0)))throw TypeError(`Degenerate frame`);let l=0;for(let e=0;e<r.count;e++)l=Math.max(l,Math.hypot(r.getX(e)-s[0],r.getY(e)-s[1],r.getZ(e)-s[2]));let u=1/(2*l);if(!(u>0)||!Number.isFinite(Math.fround(u)))throw TypeError(`Invalid metric`);let d=dc({appearance:`mine-unakite-v1`,role:`main-stone`,variantKey:e}),f=.31+.22*d.morphology[2],p=.035+f*.5,m=[p+(1-2*p)*d.offset[0]/32,p+(1-2*p)*d.offset[1]/32,f];return Object.freeze({algorithm:cl,occurrenceId:e,identityWords:d.identityWords,rotation:d.rotation,center:Object.freeze(s),inverseDiameter:u,crop:Object.freeze(m),sourceBounds:Object.freeze({min:Object.freeze(a),max:Object.freeze(o),extent:Object.freeze(c),radius:l,opticalDiameter:n,positionCount:r.count}),sampleSpace:`centered source position / enclosing diameter; body-local and camera-independent`})}var wl=`
uniform vec3 uUNCenter;
uniform float uUNInverseDiameter;
varying vec3 vUNPoint;
`,Tl=`
vUNPoint = uV14Rotation * ( ( position - uUNCenter ) * uUNInverseDiameter );
`,El=`
uniform sampler2D uUNAtlas;
uniform vec3 uUNCrop;
varying vec3 vUNPoint;
vec3 unAtlasPigment() {
  vec3 q2 = vUNPoint * vUNPoint;
  vec3 weights = q2 * q2 + vec3( 0.0001 );
  weights /= weights.x + weights.y + weights.z;
  vec2 base = uUNCrop.xy;
  float span = uUNCrop.z;
  return weights.x * texture2D( uUNAtlas, base + span * vUNPoint.yz ).rgb +
    weights.y * texture2D( uUNAtlas, base + span * vUNPoint.zx ).rgb +
    weights.z * texture2D( uUNAtlas, base + span * vUNPoint.xy ).rgb;
}
`;function Dl(e){let t=Cl(e);return Object.freeze({...t,algorithm:ul,sampleSpace:t.sampleSpace+`; inward-normal bore blend with mouth-depth continuity`})}var Ol=wl+`
varying vec4 vUNNormalY;
`,kl=Tl+`
vUNNormalY = vec4( uV14Rotation * normal, ( position.y - uUNCenter.y ) * uUNInverseDiameter );
`,Al=El.replace(`varying vec3 vUNPoint;`,`varying vec3 vUNPoint;
varying vec4 vUNNormalY;
uniform vec2 uUNBoreLip;`).replace(`  weights /= weights.x + weights.y + weights.z;`,`  weights /= weights.x + weights.y + weights.z;
  vec3 sourceNormal = normalize( vUNNormalY.xyz );
  float facing = dot( normalize( vUNPoint ), sourceNormal );
  float boreBlend = ( 1.0 - smoothstep( -0.05, 0.0, facing ) ) *
    smoothstep( 0.0, uUNBoreLip.y, uUNBoreLip.x - abs( vUNNormalY.w ) );
  if ( boreBlend > 0.0 ) {
    vec3 n2 = sourceNormal * sourceNormal;
    vec3 normalWeights = n2 * n2 + vec3( 0.0001 );
    normalWeights /= normalWeights.x + normalWeights.y + normalWeights.z;
    weights = mix( weights, normalWeights, boreBlend );
  }`),jl=`diffuseColor.rgb*=mbColor.rgb*uMBGain;`,Ml=new WeakMap,Nl=e=>{let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0};function Pl({appearance:e,role:t,variantKey:n,geometryOptics:r,binding:i}={}){let a=i?.projection,o=e===`mine-unakite-original-v1`&&i?.componentId===`mine-material-r44-original-v1`&&a?.algorithm===`jew-studio.hidden.unakite-original.projection.v1`,s=e===`mine-unakite-original-bore-v2`&&i?.componentId===`mine-material-r44-original-bore-v2`&&a?.algorithm===`jew-studio.hidden.unakite-original.projection.bore-v2`;return(o||s)&&i?.appearance===e&&t===`main-stone`&&gi(r)&&typeof n==`string`&&n.length>0&&i.occurrenceId===n&&i.role===t&&i.stockId===null&&i.verifiedSha256===vl&&i.verifiedBytes===81412&&i.nodeName===`round-bead`&&i.meshIndex===0&&(!s||gl(a.sourceBounds?.extent,3)&&a.sourceBounds.extent.every(e=>e>0)&&Number.isFinite(Math.fround(a.sourceBounds.extent[1]*.5*a.inverseDiameter)))&&a.occurrenceId===n&&gl(a.center,3)&&gl(a.rotation,9)&&gl(a.crop,3)&&a.identityWords?.length===4&&a.identityWords.every(e=>Number.isInteger(e)&&e>=0&&e<=4294967295)&&a.inverseDiameter>0&&Number.isFinite(Math.fround(a.inverseDiameter))&&a.crop[2]>=.31&&a.crop[2]<=.53&&a.crop[0]>=a.crop[2]/2+.035&&a.crop[1]>=a.crop[2]/2+.035&&a.crop[0]<=1-a.crop[2]/2-.035&&a.crop[1]<=1-a.crop[2]/2-.035}function Fl(e,{binding:t,geometryOptics:n,resource:r,onDispose:i=()=>{}}={}){let a=e?.userData?.studioAppearance===`mine-unakite-original-v1`?Ge:e?.userData?.studioAppearance===`mine-unakite-original-bore-v2`?Ze:null;if(!e?.isMeshPhysicalMaterial||!a||e.userData.studioMaterialModel!==a||e.userData.studioMineMatrixGrammar!==`multi-mineral-domains`||!t?.projection||!Pl({appearance:e.userData.studioAppearance,role:`main-stone`,variantKey:t.occurrenceId,geometryOptics:n,binding:t})||typeof e.onBeforeCompile!=`function`||typeof e.customProgramCacheKey!=`function`||typeof r?.ensure!=`function`||typeof r?.diagnostics!=`function`)return null;if(Ml.has(e))return Ml.get(e);let o=e.onBeforeCompile,s=e.customProgramCacheKey,c=t.projection,l=c.algorithm===ul,u={uUNAtlas:{value:null},uUNCenter:{value:new B(...c.center)},uUNInverseDiameter:{value:c.inverseDiameter},uUNCrop:{value:new B(...c.crop)},...l?{uUNBoreLip:{value:new R(c.sourceBounds.extent[1]*.5*c.inverseDiameter,fl)}}:{}},d=!1,f=!1,p=`pending`,m=`source-pending`,h=0,g=0,_=0,v=null,y=()=>!d&&e.onBeforeCompile===S&&e.customProgramCacheKey===x,b=()=>y()&&f&&Si()&&r.texture?.isTexture===!0&&u.uUNAtlas.value===r.texture&&r.texture.colorSpace===`srgb`;function x(){return String(s.call(e))+(b()?`/`+(l?dl:ll):``)}function S(t,n){h++;let r=b(),i=r?e=>!_l(e.vertexShader,`#include <common>`)||!_l(e.vertexShader,`#include <begin_vertex>`)||!_l(e.fragmentShader,`#include <common>`)||!_l(e.fragmentShader,jl)||!e.vertexShader.includes(`uniform mat3 uV14Rotation;`)||!e.fragmentShader.includes(`#define MB_KIND 4`)||Object.keys(u).some(t=>Object.hasOwn(e.uniforms,t))?!1:(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+(l?Ol:wl)).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+(l?kl:Tl)),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
`+(l?Al:El)).replace(jl,`diffuseColor.rgb*=mix(mbColor.rgb,unAtlasPigment(),${pl.toFixed(2)})*uMBGain;`),Object.assign(e.uniforms,u),!0):null;return y()&&Qa(t,o,e,n,i)?(r&&(g++,p=`composed`,m=null,v=Object.freeze({vertexFnv:Nl(t.vertexShader),fragmentFnv:Nl(t.fragmentShader),vertexCharacters:t.vertexShader.length,fragmentCharacters:t.fragmentShader.length,scope:`CPU shader-string composition; not native driver/link/draw`})),!0):(_++,p=`fallback`,m=`atomic-compose-rejected`,!1)}function C(){return!d&&(d=!0,e.removeEventListener(`dispose`,C),Ml.delete(e),u.uUNAtlas.value=null,e.onBeforeCompile===S&&(e.onBeforeCompile=o),e.customProgramCacheKey===x&&(e.customProgramCacheKey=s),i(e),!0)}let w=Object.freeze({refresh(){if(!y())return!1;let t=r.texture,n=t?.isTexture===!0;return u.uUNAtlas.value===t&&f===n?!1:(u.uUNAtlas.value=t,f=n,p=n?`uncompiled`:r.diagnostics().state===`unavailable`?`unavailable`:`pending`,m=n?`awaiting-factory-composition`:r.diagnostics().reason??`source-pending`,e.needsUpdate=!0,!0)},diagnostics(){return{scope:`hidden-unaccepted-R44-original-albedo`,occurrenceId:t.occurrenceId,componentId:t.componentId,materialModel:e.userData.studioMaterialModel,requestedAppearanceVersion:e.userData.studioRequestedAppearanceVersion,renderedAppearanceVersion:e.userData.studioRenderedAppearanceVersion,materialUuid:e.uuid,state:d?`released`:y()?p:`fallback`,reason:!y()&&!d?`hook-ownership-lost`:m,composed:b()&&p===`composed`,delegatedMaterialVersion:`mine-matrix-v1`,materialDerivative:e.userData.studioMaterialDerivative,programKey:y()?x():null,attempts:h,compositions:g,rejections:_,textureId:u.uUNAtlas.value?.id??null,projection:c,shaderProof:v,nativeDrawVerified:!1}},release:C});return e.onBeforeCompile=S,e.customProgramCacheKey=x,e.addEventListener(`dispose`,C),Ml.set(e,w),w}var Il=new Set([`stone-body`,`main-stone`,`accent-stone`]),Ll=new Set([`setting-metal`,`metal-body`,`metal-gate`,`metal-lever`,`metal-eye`]),Rl=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),Z=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*Rl(n)),Q=(e,t,n)=>{let r=Rl((n-e)/(t-e));return r*r*(3-2*r)},zl=Math.PI*2,Bl=.5;function Vl(e){if(!Number.isFinite(e))return 1;let t=Math.min(1,Math.max(0,(e-.01)/.24));return+(Bl+.5*t*t*(3-2*t)).toFixed(4)}var Hl=(e,t,n,r)=>Object.freeze({transmission:e,pathFraction:t,absorptionDistance:n,attenuationColor:r}),Ul=Object.freeze({...Qe,...Ie,...He,...Fe,...qe}),Wl=Object.freeze(Object.defineProperties({"onyx-polished":Object.freeze({family:`stone`,roughness:.16,ior:1.54}),"moonstone-cloud":Object.freeze({family:`stone`,roughness:.17,ior:1.522,optics:Hl(.14,.55,.85,`#d8e1ec`),directional:`moon`}),"amethyst-zoned":Object.freeze({family:`stone`,roughness:.19,ior:1.548,optics:Hl(.52,.65,1.1,`#bb92dd`),body:`amethyst`}),"turquoise-matrix":Object.freeze({family:`stone`,roughness:.31,ior:1.61,surface:5e-4}),"lapis-pyrite":Object.freeze({family:`stone`,roughness:.25,ior:1.5}),"garnet-wine":Object.freeze({family:`stone`,roughness:.16,ior:1.77,optics:Hl(.34,.75,.8,`#c77591`),body:`garnet`}),"tiger-eye-banded":Object.freeze({family:`stone`,roughness:.18,ior:1.54,directional:`fibre`}),"pearl-ivory":Object.freeze({family:`stone`,roughness:.21,ior:1.53,surface:3e-4,orient:.38}),"jade-cloud":Object.freeze({family:`stone`,roughness:.27,ior:1.62,optics:Hl(.1,.45,1,`#bed2a7`),body:`jade`}),"larvikite-matte":Object.freeze({family:`stone`,roughness:.42,ior:1.55,surface:6e-4}),"hematite-steel":Object.freeze({family:`stone`,roughness:.21,ior:1.5,metalness:1}),"silver-polished":Object.freeze({family:`metal`,color:`#e2e5e8`,roughness:.22}),"gold-warm":Object.freeze({family:`metal`,color:`#e6b85c`,roughness:.25}),"copper-warm":Object.freeze({family:`metal`,color:`#d38c64`,roughness:.28}),"silver-satin":Object.freeze({family:`metal`,color:`#cdd1d6`,roughness:.43})},Object.fromEntries(Object.entries(Ul).map(([e,t])=>[e,{value:t,enumerable:!1,writable:!1,configurable:!1}])))),Gl=Object.freeze({"mine-quartz-v1":nc,"mine-matrix-v1":gc,"mine-optical-stones-v1":zc,"mine-organic-v1":ol});function Kl(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function ql(e,t,n){let r=Math.imul(e+1013,374761393)^Math.imul(t+1619,668265263)^n;return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967295}var Jl=(e,t)=>(e%t+t)%t;function $(e,t,n,r,i=n){let a=e*n,o=t*i,s=Math.floor(a),c=Math.floor(o),l=Q(0,1,a-s),u=Q(0,1,o-c),d=(e,t)=>ql(Jl(s+e,n),Jl(c+t,i),r),f=d(0,0)*(1-l)+d(1,0)*l,p=d(0,1)*(1-l)+d(1,1)*l;return f*(1-u)+p*u}function Yl(e,t,n){return .58*$(e,t,4,n)+.29*$(e,t,8,n+3)+.13*$(e,t,16,n+7)}function Xl(e,t,n){let r=e+.12*($(e,t,4,n+131)-.5),i=t+.12*($(e,t,4,n+149)-.5);return .48*$(r,i,6,n)+.32*$(r,i,12,n+11)+.2*$(r,i,24,n+23)}function Zl(e,t){let n=e===`flecks`?37:11,r=Array(n*n);for(let i=0;i<n;i++)for(let a=0;a<n;a++)if(e===`flecks`){let e=Q(.38,.72,Yl((a+.5)/n,(i+.5)/n,t+201));if(ql(a,i,t)<.98-.56*e)continue;let o=zl*ql(a,i,t+17);r[i*n+a]={x:.12+.76*ql(a,i,t+3),y:.12+.76*ql(a,i,t+7),radius:.065+.18*ql(a,i,t+11),cos:Math.cos(o),sin:Math.sin(o)}}else{let e=zl*ql(a,i,t+53);r[i*n+a]={x:.18+.64*ql(a,i,t),y:.18+.64*ql(a,i,t+19),shade:ql(a,i,t+47),cos:Math.cos(e),sin:Math.sin(e),width:.3+.52*ql(a,i,t+59),height:.25+.47*ql(a,i,t+61)}}return{count:n,cells:r}}function Ql(e,t,n,r){let{count:i,cells:a}=n,o=e*i,s=t*i,c=Math.floor(o),l=Math.floor(s),u=0,d=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n=c+t,f=l+e,p=a[Jl(f,i)*i+Jl(n,i)],m=o-n-p.x,h=s-f-p.y,g=m*p.cos-h*p.sin,_=m*p.sin+h*p.cos,{width:v,height:y,shade:b}=p,x=1-Q(.76,1.06,((Math.abs(g)/v)**3+(Math.abs(_)/y)**3)**(1/3)+(.12*(r-.5)+.07*Math.sin(9*g+13*_+zl*b))),S=.5+.5*Math.sin(22*_+4*b);d+=x*(.12+.84*b+.025*S),u+=x}return{tone:u?d/u:.5,coverage:Rl(u)}}function $l(e,t,n){let{count:r,cells:i}=n,a=e*r,o=t*r,s=Math.floor(a),c=Math.floor(o),l=0;for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n=s+t,u=c+e,d=i[Jl(u,r)*r+Jl(n,r)];if(!d)continue;let f=a-n-d.x,p=o-u-d.y,m=(f*d.cos-p*d.sin)*1.6,h=(f*d.sin+p*d.cos)*.75,g=(Math.abs(m)+Math.abs(h))/d.radius;l=Math.max(l,1-Q(.38,1,g))}return l}function eu(e,t,n,r,i,a){let o=Yl(t,n,r),s,c,l,u;switch(e){case`onyx-polished`:{let e=Math.sin(zl*(n*3+.04*Math.sin(t*zl*2)));s=Z([.014,.019,.025],[.045,.052,.063],Rl(.22+.48*o+.1*e)),c=.13+.045*o;break}case`moonstone-cloud`:l=.08+.84*Xl(t,n,r+71),u=.08+.84*Xl(t+.17,n+.11,r+61),s=Z([.72,.75,.75],[.9,.9,.86],.55*l+.45*u),c=.145+.045*o;break;case`amethyst-zoned`:{l=.06+.88*Xl(t,n,r+13);let e=Xl(t+.13,n-.21,r+67);u=.04+.78*e*e,s=Z([.24,.1,.36],[.59,.4,.7],l),s=Z(s,[.7,.62,.76],u*.24),c=.145+.045*o;break}case`turquoise-matrix`:{let e=t+.065*($(t,n,8,r+71)-.5),i=n+.055*($(t,n,8,r+79)-.5),a=.62*$(e,i,32,r+131)+.38*$(e,i,64,r+139),l=.62*$(e,i,6,r+41)+.28*$(e,i,12,r+47)+.1*a,u=Q(.48,.66,Yl(t+.21,n-.13,r+97)),d=Math.abs(l-.51),f=(.01+.006*$(e,i,12,r+157))*u,p=(1-Q(f*.65,f+.004,d))*Q(.1,.35,u),m=(1-Q(f,f+.018,d))*Q(.38,.68,a)*u*.22,h=Q(.6,.66,(.72*$(e,i,8,r+23)+.28*a)*u),g=Math.max(Math.max(p,m),h),_=Z([.13,.09,.045],[.48,.34,.18],.65*a+.35*o);s=Z(Z([.18,.49,.48],[.39,.7,.65],o),_,g),c=.26+.11*g+.035*a;break}case`lapis-pyrite`:{let e=Xl(t,n,r+17);s=Z([.026,.055,.24],[.14,.28,.53],.35*o+.65*e),s=Z(s,[.2,.3,.46],.22*$(t,n,32,r+53));let i=Q(.62,.83,Yl(t+.21,n,r+29))*.32;s=Z(s,[.54,.56,.6],i);let l=$l(t,n,a);s=Z(s,[.66,.49,.19],l*.88),c=.23+.055*o+.035*l;break}case`garnet-wine`:l=Q(.27,.73,o),u=Q(.28,.75,$(t+.09,n,6,r+67)),s=Z([.17,.014,.038],[.38,.055,.105],l),c=.135+.045*o;break;case`tiger-eye-banded`:{let e=.018*Math.sin(zl*t)+.008*Math.sin(zl*t*3),a=i>=128?.3:0,d=(1-a)*$(t,n+e,8,r+91,32)+a*$(t,n-e,16,r+103,64);l=Q(.25,.76,.85*d+.15*o),u=Q(.23,.78,.85*$(t+.125,n+e+.17,8,r+137,32)+.15*o),s=Z([.26,.16,.065],[.46,.3,.12],.26+.52*o+.025*(d-.5)),c=.155+.035*o;break}case`pearl-ivory`:{let e=.5+.5*Math.sin(zl*(n*9+.12*o));s=Z([.84,.77,.75],[.97,.95,.88],Q(.25,.76,o)),l=.24+.65*Q(.26,.74,Yl(t,n,r+41)),c=.14+.065*o+.004*e;break}case`jade-cloud`:l=.06+.88*Xl(t+.19,n,r+51),u=.06+.88*Xl(t,n,r+89),s=Z([.17,.31,.21],[.51,.62,.42],.62*l+.38*u),c=.2+.065*o;break;case`larvikite-matte`:{let e=.55*$(t,n,32,r+151)+.45*$(t,n,64,r+163),i=Ql(t+.025*Math.sin(zl*n*2),n+.025*Math.sin(zl*t*3),a,e);s=Z(Z([.29,.33,.33],[.48,.52,.5],.6*o+.4*e),Z([.2,.25,.26],[.63,.67,.65],i.tone),i.coverage).map(t=>t+.065*(e-.5)),c=.46-.11*i.coverage*(.35+.65*i.tone)+.025*(e-.5);break}case`hematite-steel`:s=Z([.28,.3,.32],[.42,.44,.47],o),c=.17+.07*o;break;default:throw TypeError(`Unknown stone appearance: ${e}`)}return{color:s,roughness:c,bodyNear:l,bodyFar:u}}function tu(e,t,n,r){let a=new P(e,t,t,i,b);return a.name=r,a.colorSpace=n,a.wrapS=a.wrapT=te,a.magFilter=ee,a.minFilter=_,a.generateMipmaps=!0,a.flipY=!1,a.needsUpdate=!0,a}var nu=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,ru=e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055;function iu(e,t,n){let r=new Uint8Array(t*t*4),i=new Uint8Array(r.length),a=Kl(`jew-studio.materials.r05/${e}/${n}`),o=e===`lapis-pyrite`?Zl(`flecks`,a+81):e===`larvikite-matte`?Zl(`aggregate`,a):void 0,s=Wl[e].surface,c=s?new Float32Array(t*t):null,l=e===`turquoise-matrix`||e===`lapis-pyrite`||t<256&&(e===`tiger-eye-banded`||e===`larvikite-matte`);for(let n=0;n<t;n++)for(let u=0;u<t;u++){let d=(u+.5)/t,f=(n+.5)/t,p;if(l){let n=[];for(let r of[-.25,.25])for(let i of[-.25,.25])n.push(eu(e,d+i/t,f+r/t,a,t,o));p={color:[0,1,2].map(e=>ru(n.reduce((t,n)=>t+nu(n.color[e]),0)/4))};for(let e of[`roughness`,`bodyNear`,`bodyFar`])n[0][e]!==void 0&&(p[e]=n.reduce((t,n)=>t+n[e],0)/4)}else p=eu(e,d,f,a,t,o);let m=(n*t+u)*4;for(let e=0;e<3;e++)r[m+e]=Math.round(255*Rl(p.color[e]));r[m+3]=255;let h=Math.round(255*p.roughness);i[m]=i[m+1]=i[m+2]=h,i[m+3]=255,p.bodyNear!==void 0&&(i[m]=Math.round(255*Rl(p.bodyNear))),p.bodyFar!==void 0&&(i[m+2]=Math.round(255*Rl(p.bodyFar))),c&&(c[n*t+u]=s*(e===`pearl-ivory`?.5*Math.sin(zl*(f*9+.08*Math.sin(zl*d*2)))+.15*$(d,f,32,a+113):$(d,f,32,a+113)))}let u={map:tu(r,t,D,`${e}/${n}/albedo.r13`),roughnessMap:tu(i,t,``,`${e}/${n}/roughness-layers.r13`)};if(c){let i=new Uint8Array(r.length),a=(e,n)=>c[Jl(n,t)*t+Jl(e,t)];for(let e=0;e<t;e++)for(let n=0;n<t;n++){let r=(a(n+1,e)-a(n-1,e))*t*.5,o=(a(n,e+1)-a(n,e-1))*t*.5,s=Math.hypot(r,o,1),c=(e*t+n)*4;i[c]=Math.round(255*(.5-.5*r/s)),i[c+1]=Math.round(255*(.5-.5*o/s)),i[c+2]=Math.round(255*(.5+.5/s)),i[c+3]=255}u.normalMap=tu(i,t,``,`${e}/${n}/surface.r05`)}return u}function au(e){return e&&/^#[0-9a-f]{6}$/i.test(e.color||``)&&[`metalness`,`roughness`].every(t=>Number.isFinite(e[t])&&e[t]>=0&&e[t]<=1)}function ou(e,t,n){e.ior=Number.isFinite(t.ior)?Rl(t.ior,1,2.333):1.5,e.transmission=t.closed===!0&&Number.isFinite(t.transmission)?Rl(t.transmission,0,.85):0,e.thickness=0,e.transmission>0&&Number.isFinite(n)&&n>0&&Number.isFinite(t.thicknessLocal)&&t.thicknessLocal>0&&Number.isFinite(t.attenuationDistanceLocal)&&t.attenuationDistanceLocal>0&&(e.thickness=t.thicknessLocal,e.attenuationDistance=t.attenuationDistanceLocal*n,/^#[0-9a-f]{6}$/i.test(t.attenuationColor||``)&&e.attenuationColor.set(t.attenuationColor)),e.dispersion=0,e.transparent=!1,e.opacity=1,e.depthWrite=!0}var su=e=>Number.isFinite(e)&&e>0&&Number.isFinite(Math.fround(e))&&Math.fround(e)>0;function cu(e,t){su(t)&&e.isMeshPhysicalMaterial&&e.transmission>0&&e.thickness>0&&Number.isFinite(e.attenuationDistance)&&e.attenuationDistance>0&&(e.attenuationDistance*=t)}function lu(e){let t=new Set;e.traverse(e=>{if(e.isMesh)for(let n of Array.isArray(e.material)?e.material:[e.material])t.add(n)});let n=new Set,r=new Set;for(let e of t){if(!e)continue;let t=e.map,i=e.isMeshStandardMaterial&&!e.transparent&&e.opacity===1&&!e.alphaTest&&!(e.transmission>0)&&t?.isTexture&&t.colorSpace===`srgb`&&t.generateMipmaps&&t.minFilter===1008&&t.magFilter===1006;i&&n.add(t);for(let[t,n]of Object.entries(e))n?.isTexture&&(t!==`map`||!i)&&r.add(n.source)}for(let e of n)!r.has(e.source)&&e.anisotropy<4&&(e.anisotropy=4)}function uu(e){return e?.closed===!0&&e?.uv===!0&&su(e.localDiameter)&&su(e.attenuationReferenceWorld)}function du(e,t,n){if(ou(e,{ior:t.ior}),!uu(n))return!1;let r=t.optics;if(r){let t=n.localDiameter*r.pathFraction,i=n.attenuationReferenceWorld*r.absorptionDistance;if(!su(t)||!su(i))return!1;e.transmission=r.transmission,e.thickness=t,e.attenuationDistance=i,e.attenuationColor.set(r.attenuationColor)}return!0}var fu=new Map;function pu(e,t,n,r){let i=fu.get(e);if(i?.source===t&&i.length===n&&i.signature===r)return i.matches;let a=typeof t==`string`&&t.length===n&&Kl(t)===r;return fu.set(e,{source:t,length:n,signature:r,matches:a}),a}function mu(e,t){return pu(`physical.vertex`,e,1208,2842448394)&&pu(`physical.fragment`,t,4010,2828379371)}function hu(){return mu(e.physical.vertexShader,e.physical.fragmentShader)&&[[`lights_physical_pars_fragment`,18110,2720785685],[`lights_physical_fragment`,4104,23431202],[`lights_fragment_begin`,7454,400040809],[`normal_fragment_begin`,1154,3923353030],[`transmission_fragment`,1097,3411046945],[`transmission_pars_fragment`,5861,4186869908],[`envmap_physical_pars_fragment`,2500,1163910336],[`cube_uv_reflection_fragment`,3319,4288480649],[`lights_fragment_maps`,1373,4189401063],[`lights_fragment_end`,472,2434761682],[`aomap_fragment`,571,1397622403]].every(([e,t,r])=>pu(e,n[e],t,r))}var gu=Object.freeze({moon:Object.freeze({kind:0,depth:.095,strength:.78,label:`moon-angular`}),fibre:Object.freeze({kind:1,depth:.065,strength:.38,label:`fibre-angular`}),amethyst:Object.freeze({kind:2,depth:.095,strength:1,label:`amethyst-depth`}),jade:Object.freeze({kind:3,depth:.045,strength:1,label:`jade-depth`}),garnet:Object.freeze({kind:4,depth:.055,strength:1,label:`garnet-depth`})}),_u=`
uniform vec3 uR11CrystalAxis;
uniform vec3 uR11CrossAxis;
uniform float uR11LayerDepth;
uniform float uR11LocalDiameter;
varying vec3 vR11BodyCoord;
varying vec4 vR11AxisDepth;
varying vec4 vR11CrossDiameter;
`,vu=`
vR11BodyCoord = vec3( dot( position, uR11CrystalAxis ), dot( position, uR11CrossAxis ),
  dot( position, cross( uR11CrystalAxis, uR11CrossAxis ) ) ) / uR11LocalDiameter + vec3( 0.371, 0.217, 0.693 );
vR11AxisDepth = vec4( 0.0 );
vR11CrossDiameter = vec4( 0.0 );
// Rigid uniform transforms only. Unsupported deformation, shear or non-uniform
// instance/batch/occurrence scale falls back to the complete native material.
#if !defined( USE_SKINNING ) && !defined( USE_MORPHTARGETS ) && !defined( USE_DISPLACEMENTMAP )
  mat3 r11Basis = mat3( 1.0 );
  #ifdef USE_BATCHING
    r11Basis = mat3( batchingMatrix ) * r11Basis;
  #endif
  #ifdef USE_INSTANCING
    r11Basis = mat3( instanceMatrix ) * r11Basis;
  #endif
  r11Basis = mat3( modelViewMatrix ) * r11Basis;
  vec3 r11Lengths = vec3( length( r11Basis[ 0 ] ), length( r11Basis[ 1 ] ), length( r11Basis[ 2 ] ) );
  float r11Small = min( r11Lengths.x, min( r11Lengths.y, r11Lengths.z ) );
  float r11Large = max( r11Lengths.x, max( r11Lengths.y, r11Lengths.z ) );
  float r11Shear = max( abs( dot( r11Basis[ 0 ], r11Basis[ 1 ] ) ),
    max( abs( dot( r11Basis[ 0 ], r11Basis[ 2 ] ) ), abs( dot( r11Basis[ 1 ], r11Basis[ 2 ] ) ) ) );
  if ( r11Small > 1e-8 && r11Large <= r11Small * 1.001 && r11Shear <= r11Small * r11Small * 0.001 ) {
    vR11AxisDepth = vec4( r11Basis * uR11CrystalAxis / r11Small, uR11LayerDepth * r11Small );
    float r11Handedness = sign( dot( cross( r11Basis[ 0 ], r11Basis[ 1 ] ), r11Basis[ 2 ] ) );
    vR11CrossDiameter = vec4( r11Basis * uR11CrossAxis / r11Small, uR11LocalDiameter * r11Small * r11Handedness );
  }
#endif
`,yu=`
uniform sampler2D uR11BodyMap;
uniform float uR11BodyStrength;
varying vec3 vR11BodyCoord;
varying vec4 vR11AxisDepth;
varying vec4 vR11CrossDiameter;
float r11Frame = 0.0;
float r11Near = 0.5;
float r11Far = 0.5;
float r11Transmission = 1.0;

// Scalar functions are exercised from this exact GLSL by CPU tests. That is
// arithmetic coverage, NOT GLSL compilation, GPU evidence or visual acceptance.
float r11FrameWeight( float normalView, float depth, float diameter ) {
  if ( depth <= 0.0 || diameter <= 1e-8 ) return 0.0;
  return smoothstep( 0.025, 0.12, normalView );
}
float r11FibreLobe( float axisHalf, float normalHalf, float halfLengthSq, float normalLight, float normalView ) {
  if ( halfLengthSq <= 1e-8 || normalLight <= 0.0 || normalView <= 0.0 ) return 0.0;
  return pow( clamp( 1.0 - axisHalf * axisHalf, 0.0, 1.0 ), 16.0 ) * sqrt( clamp( normalHalf, 0.0, 1.0 ) );
}
float r11MoonLobe( float axisHalf, float normalHalf, float halfLengthSq, float normalLight, float normalView ) {
  if ( halfLengthSq <= 1e-8 || normalLight <= 0.0 || normalView <= 0.0 ) return 0.0;
  return pow( clamp( abs( axisHalf ), 0.0, 1.0 ), 2.0 ) * sqrt( clamp( normalHalf, 0.0, 1.0 ) );
}
float r11BodyAmount( float strength, float density, float lobe, float frame ) {
  return clamp( strength, 0.0, 1.0 ) * clamp( density, 0.0, 1.0 ) * clamp( lobe, 0.0, 1.0 ) * clamp( frame, 0.0, 1.0 );
}
float r11FibreBase( float density ) {
  return 0.94 + 0.12 * clamp( density, 0.0, 1.0 );
}
float r11LayerTravel( float depth, float inwardNormal ) {
  return max( depth, 0.0 ) / max( inwardNormal, 0.35 );
}
float r11TransmissionFactor( float opacityDensity, float floorValue, float frame ) {
  return 1.0 - clamp( frame, 0.0, 1.0 ) * ( 1.0 - clamp( 1.0 - opacityDensity, floorValue, 1.0 ) );
}
float r11EnvironmentChannel( float radiance, float irradiance ) {
  // A directional reflection may exceed Lambert radiance. Bound it to real
  // incoming PMREM radiance AND three times its cosine-weighted average.
  return min( max( radiance, 0.0 ), 3.0 * max( irradiance, 0.0 ) * RECIPROCAL_PI );
}
float r11ExitDiscriminant( float normalInside, float refractiveIndex ) {
  return 1.0 - refractiveIndex * refractiveIndex * ( 1.0 - normalInside * normalInside );
}

void r11PrepareBody( vec3 N, vec3 V ) {
  float diameter = abs( vR11CrossDiameter.w );
  r11Frame = r11FrameWeight( dot( N, V ), vR11AxisDepth.w, diameter );
  // Transform validity is constant over a rigid draw; texture derivatives are
  // not evaluated inside a per-pixel light/visibility branch.
  if ( diameter <= 1e-8 || vR11AxisDepth.w <= 0.0 ) return;
  vec3 U = normalize( vR11AxisDepth.xyz ), W = normalize( vR11CrossDiameter.xyz );
  vec3 Z = normalize( cross( U, W ) ) * sign( vR11CrossDiameter.w );
  vec3 inwardView = refract( -V, N, 1.0 / max( ior, 1.0 ) );
  vec3 travel = inwardView * r11LayerTravel( vR11AxisDepth.w, -dot( inwardView, N ) );
  vec3 offset = clamp( vec3( dot( travel, U ), dot( travel, W ), dot( travel, Z ) ) / diameter,
    vec3( -0.18 ), vec3( 0.18 ) );
  vec3 nearPoint = vR11BodyCoord + offset * 0.32;
  vec3 farPoint = vR11BodyCoord + offset;
  // Four reads from ONE existing texture; two cross-sections at two depths.
  // Slow U / fine V masks make bundles parallel to the object crystal axis.
  // No UV pole, surface groove, camera-space spot or per-frame texture upload.
  r11Near = 0.65 * texture2D( uR11BodyMap, nearPoint.xy ).r +
    0.35 * texture2D( uR11BodyMap, nearPoint.xz + vec2( 0.17, 0.31 ) ).r;
  r11Far = 0.65 * texture2D( uR11BodyMap, farPoint.xy ).b +
    0.35 * texture2D( uR11BodyMap, farPoint.xz + vec2( 0.17, 0.31 ) ).b;
}

vec3 r11BodyTint() {
  #if R11_BODY_KIND == 0
    return vec3( 0.24, 0.56, 0.98 );
  #else
    return mix( vec3( 0.72, 0.30, 0.045 ), vec3( 0.98, 0.62, 0.18 ), r11Near );
  #endif
}
float r11BodyDensity() {
  #if R11_BODY_KIND == 0
    return 0.25 + 0.75 * smoothstep( 0.22, 0.78, mix( r11Near, r11Far, 0.58 ) );
  #else
    return 0.28 + 0.72 * smoothstep( 0.20, 0.80, 0.65 * r11Near + 0.35 * r11Far );
  #endif
}
`,bu=`
float r15AmethystOpacity( float clarity, float veil ) {
  return 0.30 + 0.70 * ( clamp( veil, 0.0, 1.0 ) - 0.25 ) +
    0.65 * ( 0.50 - clamp( clarity, 0.0, 1.0 ) );
}
float r15AmethystFilterChannel( float nativeChannel, float tintChannel, float clarity, float veil,
  float denseFilter, float clearFilter, float frame ) {
  float filterValue = denseFilter + ( clearFilter - denseFilter ) * clamp( clarity, 0.0, 1.0 );
  float transmitted = filterValue * ( 1.0 - 0.22 * clamp( veil, 0.0, 1.0 ) ) * clamp( tintChannel, 0.0, 1.0 );
  return nativeChannel + clamp( frame, 0.0, 1.0 ) * ( transmitted - nativeChannel );
}
vec3 r15AmethystRefractionColor( vec3 nativeColor ) {
  // Linear-light artistic filters, not measured quartz absorption coefficients.
  // User tint enters once. Invalid/grazing frames recover the native argument.
  return vec3(
    r15AmethystFilterChannel( nativeColor.r, diffuse.r, r11Near, r11Far, 0.30, 0.80, r11Frame ),
    r15AmethystFilterChannel( nativeColor.g, diffuse.g, r11Near, r11Far, 0.14, 0.68, r11Frame ),
    r15AmethystFilterChannel( nativeColor.b, diffuse.b, r11Near, r11Far, 0.48, 0.92, r11Frame ) );
}
`,xu=`
#if R11_BODY_KIND < 2
void RE_Direct_R11Body( const in IncidentLight directLight, const in vec3 geometryPosition,
  const in vec3 geometryNormal, const in vec3 geometryViewDir,
  const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material,
  inout ReflectedLight reflectedLight ) {
  vec3 beforeDiffuse = reflectedLight.directDiffuse;
  RE_Direct_Physical( directLight, geometryPosition, geometryNormal, geometryViewDir,
    geometryClearcoatNormal, material, reflectedLight );
  float nl = dot( geometryNormal, directLight.direction ), nv = dot( geometryNormal, geometryViewDir );
  if ( r11Frame <= 0.0 || nl <= 0.0 || nv <= 0.0 ) return;
  vec3 internalL = -refract( -directLight.direction, geometryNormal, 1.0 / material.ior );
  vec3 internalV = -refract( -geometryViewDir, geometryNormal, 1.0 / material.ior );
  vec3 sumInside = internalL + internalV;
  float halfSq = dot( sumInside, sumInside );
  vec3 insideHalf = sumInside * inversesqrt( max( halfSq, 1e-8 ) );
  // An OBJECT-locked crystal direction, not the tangent of the sphere/UV chart.
  vec3 axis = normalize( vR11AxisDepth.xyz );
  float lobe;
  #if R11_BODY_KIND == 0
    lobe = r11MoonLobe( dot( axis, insideHalf ), dot( geometryNormal, insideHalf ), halfSq, nl, nv );
  #else
    lobe = r11FibreLobe( dot( axis, insideHalf ), dot( geometryNormal, insideHalf ), halfSq, nl, nv );
  #endif
  float amount = r11BodyAmount( uR11BodyStrength, r11BodyDensity(), lobe, r11Frame );
  vec3 litDiffuse = max( reflectedLight.directDiffuse - beforeDiffuse, vec3( 0.0 ) );
  vec3 sumOutside = directLight.direction + geometryViewDir;
  vec3 outsideHalf = sumOutside * inversesqrt( max( dot( sumOutside, sumOutside ), 1e-8 ) );
  vec3 fresnel = F_Schlick( material.specularColor, material.specularF90, clamp( dot( geometryViewDir, outsideHalf ), 0.0, 1.0 ) );
  // directLight.color already includes Three's shadow visibility. White native
  // specular is untouched. This convex branch cannot create light in darkness.
  vec3 budget = max( nl, 0.0 ) * directLight.color * RECIPROCAL_PI * ( vec3( 1.0 ) - fresnel );
  vec3 targetBody = budget * r11BodyTint() * clamp( diffuse, vec3( 0.0 ), vec3( 1.0 ) );
  reflectedLight.directDiffuse += mix( litDiffuse, targetBody, amount ) - litDiffuse;
}
#undef RE_Direct
#define RE_Direct RE_Direct_R11Body

#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
vec4 r11InternalEnvironment( vec3 N, vec3 V, float refractiveIndex ) {
  vec3 axis = normalize( vR11AxisDepth.xyz );
  vec3 internalV = -refract( -V, N, 1.0 / refractiveIndex );
  vec3 layerNormal;
  float width, angular;
  #if R11_BODY_KIND == 0
    // Broad slightly tilted lamellar response; separate from the white GGX.
    // Projection is continuous across the lamellar plane; a hard sign flip
    // here would create an artificial boundary between two reflection lobes.
    vec3 facingAxis = axis * dot( axis, N );
    layerNormal = normalize( mix( N, facingAxis, 0.42 ) );
    width = 0.38;
    angular = pow( clamp( abs( dot( axis, layerNormal ) ), 0.0, 1.0 ), 2.0 );
  #else
    // A cylindrical bundle's reflecting normal is perpendicular to its fibres.
    // The field stays in the object when the camera, light or object rotates.
    vec3 transverse = N - axis * dot( N, axis );
    float transverseSq = dot( transverse, transverse );
    if ( transverseSq < 1e-6 ) return vec4( 0.0 );
    layerNormal = transverse * inversesqrt( transverseSq );
    width = 0.26;
    angular = smoothstep( 0.10, 0.55, dot( N, layerNormal ) );
  #endif
  vec3 internalL = reflect( -internalV, layerNormal );
  float normalInside = dot( N, internalL );
  float k = r11ExitDiscriminant( normalInside, refractiveIndex );
  if ( normalInside <= 0.0 || k <= 0.0 ) return vec4( 0.0 );
  // Snell exit direction; no invented light direction and no total-internal-
  // reflection leak. PMREM is the existing scene's map, rotation and intensity.
  vec3 outsideL = normalize( refractiveIndex * internalL + ( sqrt( k ) - refractiveIndex * normalInside ) * N );
  vec3 worldL = transformDirectionByInverseViewMatrix( outsideL, viewMatrix );
  vec3 light = textureCubeUV( envMap, envMapRotation * worldL, width ).rgb * envMapIntensity;
  return vec4( light, angular * smoothstep( 0.0, 0.16, k ) );
}
void RE_IndirectSpecular_R11Body( const in vec3 radiance, const in vec3 irradiance,
  const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal,
  const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal,
  const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
  vec3 beforeDiffuse = reflectedLight.indirectDiffuse;
  RE_IndirectSpecular_Physical( radiance, irradiance, clearcoatRadiance, geometryPosition,
    geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
  if ( r11Frame <= 0.0 ) return;
  vec4 interior = r11InternalEnvironment( geometryNormal, geometryViewDir, material.ior );
  vec3 singleScattering = vec3( 0.0 ), multiScattering = vec3( 0.0 );
  computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
  vec3 available = clamp( vec3( 1.0 ) - singleScattering - multiScattering, vec3( 0.0 ), vec3( 1.0 ) );
  vec3 bounded = vec3( r11EnvironmentChannel( interior.r, irradiance.r ),
    r11EnvironmentChannel( interior.g, irradiance.g ), r11EnvironmentChannel( interior.b, irradiance.b ) );
  vec3 litDiffuse = max( reflectedLight.indirectDiffuse - beforeDiffuse, vec3( 0.0 ) );
  vec3 targetBody = bounded * available * r11BodyTint() * clamp( diffuse, vec3( 0.0 ), vec3( 1.0 ) );
  float amount = r11BodyAmount( uR11BodyStrength, r11BodyDensity(), interior.a, r11Frame );
  // Replace part of the *environment body* contribution, not an additive glow.
  // Unit white IBL stays <= its non-Fresnel budget; directional PMREM highlights
  // may be brighter than Lambert. This is NOT a proven integrated volume BRDF.
  // Existing AO and later transmission still process the replacement. Native
  // direct/indirect specular and hemisphere irradiance are left intact.
  reflectedLight.indirectDiffuse += mix( litDiffuse, targetBody, amount ) - litDiffuse;
}
#undef RE_IndirectSpecular
#define RE_IndirectSpecular RE_IndirectSpecular_R11Body
#endif
#endif
`,Su=`
vec3 r11View = isOrthographic ? vec3( 0.0, 0.0, 1.0 ) : normalize( vViewPosition );
r11PrepareBody( normal, r11View );
// Linear-light body colours. No color/emission is added after lighting.
vec3 r11BodyColor;
float r11Cloud = smoothstep( 0.20, 0.80, 0.55 * r11Near + 0.45 * r11Far );
#if R11_BODY_KIND == 0
  float r13Milk = 0.55 * r11Near + 0.45 * r11Far;
  r11BodyColor = mix( vec3( 0.42, 0.46, 0.46 ), vec3( 0.70, 0.70, 0.65 ), r13Milk );
  r11Transmission = r11TransmissionFactor( 0.60 * r13Milk, 0.24, r11Frame );
#elif R11_BODY_KIND == 1
  // Underlying brown bundles remain quieter than their moving gold reflection.
  r11BodyColor = vec3( 0.095, 0.043, 0.010 ) * r11FibreBase( r11Cloud );
#elif R11_BODY_KIND == 2
  float r11Clear = clamp( r11Near, 0.0, 1.0 );
  float r11Veil = clamp( r11Far, 0.0, 1.0 );
  r11BodyColor = mix( vec3( 0.045, 0.011, 0.095 ), vec3( 0.25, 0.115, 0.38 ), r11Clear );
  r11BodyColor = mix( r11BodyColor, vec3( 0.41, 0.31, 0.50 ), 0.28 * r11Veil );
  r11Transmission = r11TransmissionFactor( r15AmethystOpacity( r11Clear, r11Veil ), 0.18, r11Frame );
#elif R11_BODY_KIND == 3
  float r13Jade = 0.62 * r11Near + 0.38 * r11Far;
  r11BodyColor = mix( vec3( 0.024, 0.080, 0.035 ), vec3( 0.22, 0.34, 0.15 ), r13Jade );
  r11Transmission = r11TransmissionFactor( 0.45 * r13Jade + 0.18 * r11Far, 0.25, r11Frame );
#else
  r11BodyColor = mix( vec3( 0.030, 0.0008, 0.004 ), vec3( 0.13, 0.011, 0.035 ), r11Cloud );
  r11BodyColor *= 0.82 + 0.18 * r11Far;
  r11Transmission = r11TransmissionFactor( 0.45 * ( 1.0 - r11Cloud ), 0.45, r11Frame );
#endif
diffuseColor.rgb = mix( diffuseColor.rgb, r11BodyColor * clamp( diffuse, vec3( 0.0 ), vec3( 1.0 ) ), r11Frame );
`;function Cu(e,t,r,i,a,o){let s=gu[t],c=i.localDiameter*s.depth;if(!su(c)||!su(1/i.localDiameter))return;let l={enabled:!0},u=new B(...(t===`fibre`?[[.12,.99,-.06],[-.08,.99,.08]]:[[.31,.33,.89],[-.38,.18,.91]])[r]).normalize(),d=new B(0,1,0).cross(u).normalize();o&&(u.set(o[0],o[3],o[6]),d.set(o[1],o[4],o[7]));let f={uR11CrystalAxis:{value:u},uR11CrossAxis:{value:d},uR11LayerDepth:{value:c},uR11LocalDiameter:{value:i.localDiameter},uR11BodyMap:{value:e.roughnessMap},uR11BodyStrength:{value:t===`fibre`?a:s.strength}};l.strengthUniform=f.uR11BodyStrength,l.baseStrength=l.strengthUniform.value,e.userData.studioDirectional=s.label+`-uncompiled`;let p=t===`amethyst`||t===`fibre`?`r15`:`r13`;return e.userData.studioBodyModel=`artistic-object-depth-pmrem-${p}`,e.customProgramCacheKey=()=>`jew-studio.${p}/${t}/three-0.186.1/${l.enabled?`on`:`off`}`,e.onBeforeCompile=r=>{if(!hu()||!mu(r.vertexShader,r.fragmentShader))return e.userData.studioDirectional=`base:shader-mismatch`,!1;if(Object.assign(r.uniforms,f),!l.enabled)return!0;let i=n.transmission_fragment.replace(`material.transmission = transmission;`,`material.transmission = transmission * r11Transmission;`);return t===`amethyst`&&(i=i.replace(`material.roughness, material.diffuseContribution,`,`material.roughness, r15AmethystRefractionColor( material.diffuseContribution ),`)),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
`+_u).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+vu),r.fragmentShader=r.fragmentShader.replace(`#include <lights_physical_pars_fragment>`,`#define R11_BODY_KIND ${s.kind}\n`+yu+(t===`amethyst`?bu:``)+`
#include <lights_physical_pars_fragment>
`+xu).replace(`#include <lights_physical_fragment>`,Su+`
#include <lights_physical_fragment>`).replace(`#include <transmission_fragment>`,i),e.userData.studioDirectional=s.label,!0},l}function wu(){return hu()&&[[`common`,2565,1508857522],[`roughnessmap_pars_fragment`,63,3878463423],[`iridescence_fragment`,2713,2857938845],[`iridescence_pars_fragment`,154,1398139716],[`normal_fragment_maps`,666,840116296],[`defaultnormal_vertex`,912,3127635910],[`batching_vertex`,101,576572759],[`clearcoat_normal_fragment_begin`,71,3849319329]].every(([e,t,r])=>pu(e,n[e],t,r))}var Tu=`
uniform float uR22PearlDiameter;
varying vec3 vR22PearlCoord;
varying float vR22PearlFrame;
float r22RigidFrame( float smallest, float largest, float shear, float determinant ) {
  if ( smallest > 1e-8 && largest <= smallest * 1.001 && shear <= 0.001 &&
    abs( determinant ) >= 0.999 && abs( determinant ) <= 1.004 ) return 1.0;
  return 0.0;
}
float r22BasisWeight( mat3 basis ) {
  vec3 lengths = vec3( length( basis[ 0 ] ), length( basis[ 1 ] ), length( basis[ 2 ] ) );
  float smallest = min( lengths.x, min( lengths.y, lengths.z ) );
  float largest = max( lengths.x, max( lengths.y, lengths.z ) );
  if ( !( smallest > 1e-8 && largest <= smallest * 1.001 ) ) return 0.0;
  // Normalize before dot/cross tests to avoid scale-squared/cubed thresholds.
  // Either handedness is valid for this isotropic return with native normals.
  mat3 unitBasis = basis / smallest;
  float shear = max( abs( dot( unitBasis[ 0 ], unitBasis[ 1 ] ) ),
    max( abs( dot( unitBasis[ 0 ], unitBasis[ 2 ] ) ), abs( dot( unitBasis[ 1 ], unitBasis[ 2 ] ) ) ) );
  float determinant = dot( cross( unitBasis[ 0 ], unitBasis[ 1 ] ), unitBasis[ 2 ] );
  return r22RigidFrame( smallest, largest, shear, determinant );
}
`,Eu=`
vR22PearlCoord = position / uR22PearlDiameter + vec3( 0.371, 0.217, 0.693 );
vR22PearlFrame = 0.0;
#if !defined( USE_SKINNING ) && !defined( USE_MORPHTARGETS ) && !defined( USE_MORPHNORMALS ) && !defined( USE_INSTANCING_MORPH ) && !defined( USE_DISPLACEMENTMAP )
  mat3 r22Basis = mat3( 1.0 );
  float r22Stages = 1.0;
  // Native instance/batch normals are transformed separately; two unsupported
  // stages cancelling in their product must not bypass the rigid-frame guard.
  #ifdef USE_BATCHING
    r22Stages *= r22BasisWeight( mat3( batchingMatrix ) );
    r22Basis = mat3( batchingMatrix ) * r22Basis;
  #endif
  #ifdef USE_INSTANCING
    r22Stages *= r22BasisWeight( mat3( instanceMatrix ) );
    r22Basis = mat3( instanceMatrix ) * r22Basis;
  #endif
  r22Stages *= r22BasisWeight( mat3( modelViewMatrix ) );
  r22Basis = mat3( modelViewMatrix ) * r22Basis;
  vR22PearlFrame = r22Stages * r22BasisWeight( r22Basis );
#endif
`,Du=`
uniform float uR22PearlStrength;
varying vec3 vR22PearlCoord;
varying float vR22PearlFrame;
float r22PearlWeight = 0.0;
vec3 r27PearlF0 = vec3( 0.0 ), r27PearlF90 = vec3( 0.0 );
vec3 r27PearlEnergyV = vec3( 0.0 ), r27PearlEnergyMean = vec3( 0.0 );
const float r22PearlRoughness = 0.38;
// Cosine-weighted mean of the pinned r186 bilinear DFG at roughness .38.
// Analytically integrated across its 16 rows; numerical model data, not optics.
const vec2 r27PearlFabMean = vec2( 0.9199937375, 0.0284994803 );
// Artistic RGB angular partition, not measured nacre/spectral parameters.
float r22PearlAmount( float strength, float coverage, float frame, float normalView ) {
  return clamp( strength, 0.0, 0.25 ) * clamp( coverage, 0.0, 1.0 ) *
    clamp( frame, 0.0, 1.0 ) * smoothstep( 0.025, 0.12, normalView );
}
float r22PearlKernel( float nl, float nv, float nh, float halfSq ) {
  if ( nl <= 0.0 || nv <= 0.0 || halfSq <= 1e-8 ) return 0.0;
  float alpha = r22PearlRoughness * r22PearlRoughness;
  return D_GGX( alpha, clamp( nh, 0.0, 1.0 ) ) *
    V_GGX_SmithCorrelated( alpha, clamp( nl, 0.0, 1.0 ), clamp( nv, 0.0, 1.0 ) );
}
float r27PearlChannel( float radiance, float response, float body, float available ) {
  return max( radiance, 0.0 ) * max( response, 0.0 ) * body *
    clamp( available, 0.0, 1.0 );
}
float r27PearlShare( float warm, float phase ) {
  return clamp( warm + ( 1.0 - 2.0 * warm ) * clamp( phase, 0.0, 1.0 ), 0.0, 1.0 );
}
float r27PearlPhase( float coverage ) {
  return 0.12 * clamp( coverage, 0.0, 1.0 );
}
vec3 r27PearlEnergy( float normalDirection ) {
  // Three's existing non-mipmapped DFG sampler. Explicit LOD0 is safe inside
  // direct-light visibility branches in this pinned WebGL2 physical shader.
  vec2 fab = textureLod( dfgLUT, vec2( r22PearlRoughness, clamp( normalDirection, 0.0, 1.0 ) ), 0.0 ).rg;
  return clamp( r27PearlF0 * fab.x + r27PearlF90 * fab.y, 0.0, 1.0 );
}
float r27PearlCompletion( float energyV, float energyL, float energyMean ) {
  // Symmetric diffuse completion: both directional deficits are needed.
  // A view-only (1-Ev) fill conserves a white furnace but can gain outgoing energy.
  return ( 1.0 - clamp( energyV, 0.0, 1.0 ) ) * ( 1.0 - clamp( energyL, 0.0, 1.0 ) ) /
    max( 1.0 - clamp( energyMean, 0.0, 1.0 ), 1e-4 );
}
float r27PearlDelta( float weight, float completion, float litDiffuse, float singleReturn ) {
  return weight * ( singleReturn + completion * litDiffuse - litDiffuse );
}
vec3 r27RedistributePearl( vec3 singleReturn, vec3 litDiffuse, vec3 completion ) {
  return vec3( r27PearlDelta( r22PearlWeight, completion.r, litDiffuse.r, singleReturn.r ),
    r27PearlDelta( r22PearlWeight, completion.g, litDiffuse.g, singleReturn.g ),
    r27PearlDelta( r22PearlWeight, completion.b, litDiffuse.b, singleReturn.b ) );
}
vec3 r27PearlTarget( vec3 radiance, vec3 response, vec3 body, vec3 available ) {
  // body is native diffuseContribution: albedo and user tint enter exactly once.
  return vec3( r27PearlChannel( radiance.r, response.r, body.r, available.r ),
    r27PearlChannel( radiance.g, response.g, body.g, available.g ),
    r27PearlChannel( radiance.b, response.b, body.b, available.b ) );
}
void r22PreparePearl( vec3 N, vec3 V ) {
  // These branches are constant per rigid draw/material, not light visibility.
  if ( vR22PearlFrame < 0.5 || uR22PearlStrength <= 0.0 ) return;
  #ifdef USE_ROUGHNESSMAP
    // Reuse the declared native sampler. R is coverage; pearl B is NOT depth.
    // Fixed object cross-sections avoid UV poles and view-locked painted spots.
    float coverage = 0.65 * texture2D( roughnessMap, vR22PearlCoord.xy ).r +
      0.35 * texture2D( roughnessMap, vR22PearlCoord.xz + vec2( 0.17, 0.31 ) ).r;
    float nv = dot( N, V );
    r22PearlWeight = r22PearlAmount( uR22PearlStrength, coverage, vR22PearlFrame, nv );
    float phase = r27PearlPhase( coverage );
    // R22's warm/cool ordering, remapped from [.88,1] to [0,1]. These are
    // complementary broad/diffuse shares, NOT an absorptive RGB filter or
    // native surface F0/F90. Keep them object-locked for reciprocal direct GGX;
    // native Schlick's half-angle basis now supplies the angular transition.
    r27PearlF0 = vec3( r27PearlShare( 1.0, phase ), r27PearlShare( 1.0 / 3.0, phase ), r27PearlShare( 0.0, phase ) );
    r27PearlF90 = vec3( 1.0 ) - r27PearlF0;
    r27PearlEnergyV = r27PearlEnergy( nv );
    r27PearlEnergyMean = r27PearlF0 * r27PearlFabMean.x + r27PearlF90 * r27PearlFabMean.y;
  #endif
}
`,Ou=`
void RE_Direct_R22Pearl( const in IncidentLight directLight, const in vec3 geometryPosition,
  const in vec3 geometryNormal, const in vec3 geometryViewDir,
  const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material,
  inout ReflectedLight reflectedLight ) {
  vec3 beforeDiffuse = reflectedLight.directDiffuse;
  RE_Direct_Physical( directLight, geometryPosition, geometryNormal, geometryViewDir,
    geometryClearcoatNormal, material, reflectedLight );
  if ( r22PearlWeight <= 0.0 ) return;
  float nl = dot( geometryNormal, directLight.direction ), nv = dot( geometryNormal, geometryViewDir );
  vec3 sum = directLight.direction + geometryViewDir;
  float halfSq = dot( sum, sum );
  if ( nl <= 0.0 || nv <= 0.0 || halfSq <= 1e-8 ) return;
  vec3 H = sum * inversesqrt( halfSq );
  float kernel = r22PearlKernel( nl, nv, dot( geometryNormal, H ), halfSq );
  vec3 available = vec3( 1.0 ) - F_Schlick( material.specularColor, material.specularF90,
    clamp( dot( geometryViewDir, H ), 0.0, 1.0 ) );
  // Colored broad single-scatter + symmetric diffuse completion. The native
  // shadowed incoming light, Fresnel budget, specular and coat stay intact.
  float halfPhase = F_Schlick( 0.0, 1.0, clamp( dot( geometryViewDir, H ), 0.0, 1.0 ) );
  vec3 angularShare = mix( r27PearlF0, r27PearlF90, halfPhase );
  vec3 energyL = r27PearlEnergy( nl );
  vec3 completion = vec3( r27PearlCompletion( r27PearlEnergyV.r, energyL.r, r27PearlEnergyMean.r ),
    r27PearlCompletion( r27PearlEnergyV.g, energyL.g, r27PearlEnergyMean.g ),
    r27PearlCompletion( r27PearlEnergyV.b, energyL.b, r27PearlEnergyMean.b ) );
  vec3 targetBody = r27PearlTarget( directLight.color, nl * kernel * angularShare, material.diffuseContribution, available );
  vec3 litDiffuse = reflectedLight.directDiffuse - beforeDiffuse;
  reflectedLight.directDiffuse += r27RedistributePearl( targetBody, litDiffuse, completion );
}
#undef RE_Direct
#define RE_Direct RE_Direct_R22Pearl

#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
void RE_IndirectSpecular_R22Pearl( const in vec3 radiance, const in vec3 irradiance,
  const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal,
  const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal,
  const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
  vec3 beforeDiffuse = reflectedLight.indirectDiffuse;
  RE_IndirectSpecular_Physical( radiance, irradiance, clearcoatRadiance, geometryPosition,
    geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
  if ( r22PearlWeight <= 0.0 ) return;
  vec3 singleScattering = vec3( 0.0 ), multiScattering = vec3( 0.0 );
  #ifdef USE_IRIDESCENCE
    computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90,
      material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
  #else
    computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
  #endif
  vec3 available = vec3( 1.0 ) - singleScattering - multiScattering;
  vec3 broadRadiance = getIBLRadiance( geometryViewDir, geometryNormal, r22PearlRoughness );
  vec3 targetBody = r27PearlTarget( broadRadiance, r27PearlEnergyV, material.diffuseContribution, available );
  vec3 litDiffuse = reflectedLight.indirectDiffuse - beforeDiffuse;
  // Split-sum approximation of the completed lobe. Uniform IBL cancels per
  // channel: U=Ev*D0 and completion=(1-Ev). No positive-only brightness clamp.
  reflectedLight.indirectDiffuse += r27RedistributePearl( targetBody, litDiffuse, vec3( 1.0 ) - r27PearlEnergyV );
}
#undef RE_IndirectSpecular
#define RE_IndirectSpecular RE_IndirectSpecular_R22Pearl
#endif
`;function ku(e,t){if(!su(1/t.localDiameter)||!wu()){e.userData.studioDirectional=`native-pearl-orient:body-unavailable`;return}let n={enabled:!0,baseStrength:.25,strengthUniform:{value:.25}},r=e.roughnessMap,i={uR22PearlDiameter:{value:t.localDiameter},uR22PearlStrength:n.strengthUniform};return e.userData.studioBodyModel=`artistic-pearl-redistribution-pmrem-r27`,e.userData.studioDirectional=`pearl-redistribution-uncompiled`,e.customProgramCacheKey=()=>`jew-studio.r27/pearl/three-0.186.1/${n.enabled?`on`:`off`}`,e.onBeforeCompile=t=>{let a=[[t.vertexShader,`#include <common>`],[t.vertexShader,`#include <begin_vertex>`],[t.fragmentShader,`#include <roughnessmap_pars_fragment>`],[t.fragmentShader,`#include <lights_physical_fragment>`]];return!wu()||!mu(t.vertexShader,t.fragmentShader)||e.roughnessMap!==r||!r?.isTexture||a.some(([e,t])=>typeof e!=`string`||e.split(t).length!==2)?(e.userData.studioDirectional=`native-pearl-orient:body-shader-mismatch`,!1):(Object.assign(t.uniforms,i),n.enabled&&(t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
`+Tu).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+Eu),t.fragmentShader=t.fragmentShader.replace(`#include <roughnessmap_pars_fragment>`,`#include <roughnessmap_pars_fragment>
`+Du+Ou).replace(`#include <lights_physical_fragment>`,`r22PreparePearl( normal, isOrthographic ? vec3( 0.0, 0.0, 1.0 ) : normalize( vViewPosition ) );
#include <lights_physical_fragment>`),e.userData.studioDirectional=`pearl-redistribution`),!0)},n}function Au(){return mu(e.physical.vertexShader,e.physical.fragmentShader)&&[[`uv_vertex`,2679,3735909351],[`uv_pars_vertex`,2417,3368962539],[`uv_pars_fragment`,1556,76414703],[`map_fragment`,215,1754959721],[`map_pars_fragment`,45,226020261],[`roughnessmap_fragment`,170,300469365],[`roughnessmap_pars_fragment`,63,3878463423],[`normal_fragment_begin`,1154,3923353030],[`normal_fragment_maps`,666,840116296],[`normalmap_pars_fragment`,815,959216579],[`lights_physical_fragment`,4104,23431202]].every(([e,t,r])=>pu(e,n[e],t,r))}var ju=`
uniform vec2 uR43UvPhase;
uniform vec3 uR43BodyPhase;
`,Mu=`
#ifdef USE_MAP
  vMapUv += uR43UvPhase;
#endif
#ifdef USE_ROUGHNESSMAP
  vRoughnessMapUv += uR43UvPhase;
#endif
#ifdef USE_NORMALMAP
  vNormalMapUv += uR43UvPhase;
#endif
#ifdef USE_IRIDESCENCEMAP
  vIridescenceMapUv += uR43UvPhase;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
  vIridescenceThicknessMapUv += uR43UvPhase;
#endif
`,Nu=`
uniform float uR43AlbedoGain;
uniform float uR43RoughnessOffset;
`,Pu=(e,t)=>typeof e==`string`&&e.split(t).length===2;function Fu(e,t,n,r,i,a){let o=e.onBeforeCompile,s=r?e.customProgramCacheKey:()=>`jew-studio.native/${t}/three-0.186.1`,c=[`map`,`roughnessMap`,`normalMap`,`iridescenceMap`,`iridescenceThicknessMap`].map(t=>[t,e[t]]),l={uR43UvPhase:{value:new R(...n.uvPhase)},uR43BodyPhase:{value:new B(...n.bodyPhase)},uR43AlbedoGain:{value:n.albedoGain},uR43RoughnessOffset:{value:n.roughnessOffset}},u=()=>Au()&&c.every(([t,n])=>e[t]===n&&(!n||n.isTexture===!0))&&(!i||r!==void 0&&(a?wu():hu()));e.userData.studioVariation=n,e.userData.studioVariationStatus=`uncompiled`,e.customProgramCacheKey=()=>`${s()}/appearance-r43/${u()?`active`:`native`}`,e.onBeforeCompile=t=>{let n=()=>{e.userData.studioVariationStatus=`native:shader-mismatch`,i&&(e.userData.studioDirectional=a?`native-pearl-orient:body-shader-mismatch`:`base:shader-mismatch`)},s=[[t.vertexShader,`#include <common>`],[t.vertexShader,`#include <uv_vertex>`],[t.fragmentShader,`#include <common>`],[t.fragmentShader,`#include <roughnessmap_fragment>`],[t.fragmentShader,`#include <lights_physical_fragment>`]];if(!u()||!mu(t.vertexShader,t.fragmentShader)||s.some(([e,t])=>!Pu(e,t)))return n();let c={...t,uniforms:{...t.uniforms}};if(r&&o(c)!==!0)return n();if(r?.enabled){let e=a?Eu:vu;if(!Pu(c.vertexShader,e))return n();c.vertexShader=c.vertexShader.replace(e,e+`\n${a?`vR22PearlCoord`:`vR11BodyCoord`} += uR43BodyPhase;\n`)}if([[c.vertexShader,`#include <common>`],[c.vertexShader,`#include <uv_vertex>`],[c.fragmentShader,`#include <common>`],[c.fragmentShader,`#include <roughnessmap_fragment>`],[c.fragmentShader,`#include <lights_physical_fragment>`]].some(([e,t])=>!Pu(e,t)))return n();c.vertexShader=c.vertexShader.replace(`#include <common>`,`#include <common>
`+ju).replace(`#include <uv_vertex>`,`#include <uv_vertex>
`+Mu),c.fragmentShader=c.fragmentShader.replace(`#include <common>`,`#include <common>
`+Nu).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = clamp( roughnessFactor + uR43RoughnessOffset, 0.0, 1.0 );`).replace(`#include <lights_physical_fragment>`,`diffuseColor.rgb *= uR43AlbedoGain;
#include <lights_physical_fragment>`),Object.assign(c.uniforms,l),t.vertexShader=c.vertexShader,t.fragmentShader=c.fragmentShader,Object.assign(t.uniforms,c.uniforms),e.userData.studioVariationStatus=`active`}}function Iu(){return Au()&&[[`common`,2565,1508857522],[`begin_vertex`,95,2274845183],[`batching_vertex`,101,576572759],[`defaultnormal_vertex`,912,3127635910]].every(([e,t,r])=>pu(e,n[e],t,r))}var Lu=`r11Near = 0.65 * texture2D( uR11BodyMap, nearPoint.xy ).r +
    0.35 * texture2D( uR11BodyMap, nearPoint.xz + vec2( 0.17, 0.31 ) ).r;
  r11Far = 0.65 * texture2D( uR11BodyMap, farPoint.xy ).b +
    0.35 * texture2D( uR11BodyMap, farPoint.xz + vec2( 0.17, 0.31 ) ).b;`;function Ru(e,t,n,r,i,a,o){let s=e.onBeforeCompile,c=r?e.customProgramCacheKey:()=>`jew-studio.native/${t}/three-0.186.1`,l=[`map`,`roughnessMap`,`normalMap`].map(t=>[t,e[t]]),u={uR52Field:{value:o},uR52Rotation:{value:new V().fromArray(n.rotation)},uR52Offset:{value:new B(...n.offset)},uR52Scale:{value:n.scale},uR52Diameter:{value:a.localDiameter},uR52Morph:{value:new F(...n.morphology)},uR52AlbedoGain:{value:n.albedoGain},uR52RoughnessOffset:{value:n.roughnessOffset}},d=()=>Iu()&&o?.isData3DTexture===!0&&l.every(([t,n])=>e[t]===n&&(!n||n.isTexture===!0))&&(!i||r!==void 0&&hu());e.userData.studioVariation=n,e.userData.studioVariationStatus=`uncompiled`,e.userData.studioNaturalStatus=`uncompiled`,e.customProgramCacheKey=()=>`${c()}/appearance-natural-v1/${d()?`active`:`native`}`,e.onBeforeCompile=n=>{let a=()=>{e.userData.studioVariationStatus=`native:shader-mismatch`,e.userData.studioNaturalStatus=`native:shader-mismatch`,i&&(e.userData.studioDirectional=`base:shader-mismatch`)},o=[[n.vertexShader,`#include <common>`],[n.vertexShader,`#include <begin_vertex>`],[n.fragmentShader,`#include <common>`],[n.fragmentShader,`#include <map_fragment>`],[n.fragmentShader,`#include <roughnessmap_fragment>`],[n.fragmentShader,`#include <normal_fragment_maps>`],[n.fragmentShader,`#include <lights_physical_fragment>`]];if(!d()||!mu(n.vertexShader,n.fragmentShader)||o.some(([e,t])=>!Pu(e,t)))return a();let c={...n,uniforms:{...n.uniforms}};if(r&&s(c)!==!0)return a();if(r?.enabled){let e=`vec3 nearPoint = vR11BodyCoord + offset * 0.32;`,n=`vec3 farPoint = vR11BodyCoord + offset;`,r=`return vec4( light, angular * smoothstep( 0.0, 0.16, k ) );`,i=t===`tiger-eye-banded`;if(!Pu(c.vertexShader,vu)||[e,n,Lu].some(e=>!Pu(c.fragmentShader,e))||i&&!Pu(c.fragmentShader,r))return a();c.vertexShader=c.vertexShader.replace(vu,vu+`
vR11BodyCoord = ( vR11BodyCoord - vec3( 0.371, 0.217, 0.693 ) ) * uR52Scale + uR52Offset;
vR11AxisDepth.w *= vR52Frame;
vR11CrossDiameter.w *= vR52Frame;
`),c.fragmentShader=c.fragmentShader.replace(e,`vec3 nearPoint = vR11BodyCoord + offset * uR52Scale * 0.32;`).replace(n,`vec3 farPoint = vR11BodyCoord + offset * uR52Scale;`).replace(Lu,`r11Near = r52Density( nearPoint ).x;
  r11Far = r52Density( farPoint ).y;`),i&&(c.fragmentShader=c.fragmentShader.replace(r,`return vec4( light, angular * r65FibreExitWeight( k, r11Near, r11Far ) );`))}if(o.some(([,e],t)=>!Pu(t<2?c.vertexShader:c.fragmentShader,e)))return a();c.vertexShader=c.vertexShader.replace(`#include <common>`,`#include <common>
`+Ns).replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+Ps),c.fragmentShader=c.fragmentShader.replace(`#include <common>`,`#include <common>
`+Rs(t)).replace(`#include <map_fragment>`,`
vec4 r52Paint = vec4( 1.0, 1.0, 1.0, roughness );
if ( vR52Frame > 0.5 ) {
  r52Paint = r52Surface( vR52Point );
  diffuseColor.rgb *= r52Paint.rgb;
} else {
  #include <map_fragment>
}`).replace(`#include <roughnessmap_fragment>`,`
float r52Roughness = roughness;
if ( vR52Frame > 0.5 ) {
  r52Roughness = clamp( r52Paint.a + uR52RoughnessOffset, 0.0, 1.0 );
} else {
  #include <roughnessmap_fragment>
  r52Roughness = roughnessFactor;
}
float roughnessFactor = r52Roughness;
`).replace(`#include <normal_fragment_maps>`,`if ( vR52Frame < 0.5 ) {
#include <normal_fragment_maps>
}`).replace(`#include <lights_physical_fragment>`,`if ( vR52Frame > 0.5 ) diffuseColor.rgb *= uR52AlbedoGain;
#include <lights_physical_fragment>`),Object.assign(c.uniforms,u),n.vertexShader=c.vertexShader,n.fragmentShader=c.fragmentShader,Object.assign(n.uniforms,c.uniforms),e.userData.studioVariationStatus=`active`,e.userData.studioNaturalStatus=`active`}}function zu({textureSize:e=256,directionalEffects:t=!0,fibreStrength:n=.38,inspection:r=!1,appearanceVariation:a=!0,tigerAtlasStudy:o=!1,renderer:s=null,onInvalidate:c=()=>{}}={}){if(![64,128,256].includes(e))throw RangeError(`textureSize must be 64, 128 or 256`);if(typeof t!=`boolean`)throw TypeError(`directionalEffects must be boolean`);if(typeof r!=`boolean`)throw TypeError(`inspection must be boolean`);if(typeof o!=`boolean`)throw TypeError(`tigerAtlasStudy must be boolean`);if(typeof a!=`boolean`)throw TypeError(`appearanceVariation must be boolean`);if(!Number.isFinite(n)||n<0||n>1)throw RangeError(`fibreStrength must be in [0, 1]`);let l=new Map,u=new Set,d=new Map,f=hu(),p=!1,m=!0,h=!1,g=1,_,v=1,y=new Map,x,S=new Map,C=new Map;function w(e){return C.has(e)||C.set(e,Gl[e]()),C.get(e)}let T=null,E=null,D=!1,O=!1,k=e=>e===`natural-v5`||e===`natural-v6`||e===`natural-v7`||e===`natural-v8`||e===`natural-v9`||e===`natural-v10`||at(e)||o&&e===`natural-v4`,A=null,j=`unused`,M=new Set;function N(){if(!s)return j=`unavailable:no-renderer`,null;try{A=aa(s),j=`ready`}catch{A=null,j=`unavailable:pmrem`}return A}let ne=!1;function re(e){ne?(e.envMap=null,e.envMapIntensity=1):(e.envMap=A?.texture??null,e.envMapIntensity=ra.envMapIntensity)}function ie(e){if(p||!!e===ne)return!1;ne=!!e;for(let e of M)re(e),e.needsUpdate=!0;return c(),!0}function ae(e){let t=A??(j===`unused`?N():null);if(e.userData.studioPearlStudio=t?ra.id:j,!t)return;e.envMap=t.texture,e.envMapIntensity=ra.envMapIntensity,ne&&re(e),M.add(e);let n=()=>{M.delete(e),e.removeEventListener(`dispose`,n)};e.addEventListener(`dispose`,n)}function oe(){if(p||!A)return;A.dispose(),A=null;let e=N();for(let t of M)t.envMap=ne?null:e?.texture??null,t.needsUpdate=!0,t.userData.studioPearlStudio=e?ra.id:j;c()}function se(e,t){if(O||!k(t.requestedAppearanceVersion)||!Za(t))return;T||=rt({fetchImpl:nt,decodeImage:et,onInvalidate(){p||O||(D=!0,c())}});let n=$a(e,{binding:Object.freeze({...t.tigerAtlasBinding,requestedAppearanceVersion:t.requestedAppearanceVersion,baseAppearanceVersion:`natural-v4`}),resource:T,onDispose(e){E?.delete(e),O&&!E?.size&&T?.dispose()}});n&&((E??=new Map).set(e,n),D=!0,T.ensure())}function ce(){if(T&&D&&!O){D=!1;for(let e of E?.values()??[])e.refresh()}}function le(){let e=T?.diagnostics()??null,t=[...E?.values()??[]].map(e=>e.diagnostics()),n=O?`disposed`:t.length?e?.state===`loading`?`loading`:e?.state===`unavailable`?`fallback`:e?.state===`ready`?t.every(e=>e.state===`active`)&&!D?`ready`:`preparing`:`loading`:`unused`;return{enabled:!0,state:n,targets:t.length,source:e,bindings:t,exportReady:n===`unused`||n===`ready`,proof:`loaded-source and factory composition only; driver/current-frame evidence is separate`}}let ue=null,de=!1,fe=!1,P=new Map,pe=new Map;function me(e,t,n){let r={occurrenceId:t?.occurrenceId??null,componentId:t?.componentId??`mine-material-r44-original-v1`,materialUuid:e.uuid,state:`rejected`,reason:n},i=()=>{pe.delete(e),e.removeEventListener(`dispose`,i)};pe.set(e,r),e.addEventListener(`dispose`,i)}function he(e,t,n,r,i,o){if(fe||p||r!==`main-stone`||!Ke(n))return;if(!a||e.userData.studioMineMatrixStatus!==`uncompiled`){me(e,t,`base-matrix-${e.userData.studioMineMatrixStatus??`unavailable`}`);return}let s={appearance:n,role:r,variantKey:i,geometryOptics:o,binding:t};if(!t||t.rejectionReason||!Pl(s)){me(e,t,t?.rejectionReason??(t?`strict-attestation-rejected`:`missing-scene-attestation`));return}ue||=Sl({onInvalidate(){p||fe||(de=!0,c())}});let l=Fl(e,{binding:t,geometryOptics:o,resource:ue,onDispose(e){P.delete(e)}});l?(P.set(e,l),de=!0,ue.ensure()):me(e,t,`material-hook-ineligible`)}function F(){if(ue&&de&&!fe){de=!1;for(let e of P.values())e.refresh()}}function ge(e=P.size+pe.size,t=null){let n=[...P.values()].map(e=>e.diagnostics()),r=[...pe.values()].map(e=>({...e})),i=ue?.diagnostics()??null,a=Number.isSafeInteger(e)&&e>=0?e:0,o=n.length+r.length,s=e=>JSON.stringify([e?.occurrenceId,e?.componentId]),c=Array.isArray(t)?t.map(s):null,l=t===null||c!==null&&c.length===a&&t.every(e=>typeof e?.occurrenceId==`string`&&e.occurrenceId.length>0&&typeof e?.componentId==`string`&&e.componentId.length>0)&&new Set(c).size===c.length,u=n.map(s),d=c&&[...c].sort(),f=l&&(c===null||u.length===c.length&&[...u].sort().every((e,t)=>e===d[t])),p=f&&n.length===a&&r.length===0&&n.every(e=>e.composed)&&!de&&i?.state===`ready`,m=fe?`disposed`:!a&&!o&&f?`unused`:o<a||!f&&!r.length?`unbound`:r.length?`rejected`:i?.state===`unavailable`?`unavailable`:n.some(e=>e.state===`fallback`||e.state===`unavailable`)?`fallback`:p?`composed`:i?.state===`loading`?`loading`:`preparing`,h=[...new Set([...n,...r].map(e=>e.componentId).filter(Boolean))],g=[...new Set(n.map(e=>e.materialModel).filter(Boolean))],_=!h.length||h.length===1&&h[0]===`mine-material-r44-original-v1`;return{hidden:!0,componentId:_?Je:h.length===1?h[0]:null,materialModel:_?Ge:g.length===1?g[0]:null,componentIds:h,materialModels:g,expectedTargets:a,identitiesMatch:f,targets:n.length,rejectedTargets:r.length,state:m,reason:m===`unbound`?f?`missing-or-unloaded-main-stone`:`target-identity-mismatch`:r[0]?.reason??i?.reason??n.find(e=>e.reason)?.reason??null,source:i,bindings:n,rejected:r,exportReady:m===`unused`||m===`composed`,acceptance:`CPU source/composition state only; current driver/frame is independently guarded`}}let I=null,L=null,_e=null,ve=!1,ye=0,R=0,xe=-1,Se=-1,Ce=null,we=null,B=null,V=!1,Te=null,H=!1,Ee=!1,Oe=0,ke=0,Ae=e=>e?.appearanceVersion===`natural-v4`&&e.appearance===`larvikite-matte`&&e.role===`main-stone`,je=()=>{!p&&!Ee&&c()};function Me(){if(!_e)return;let e=_e.stats();e.quarantined||e.lastReceipt?.requiresSceneReset?(V=!0,we=e.lastReceipt,B=e):e.rendererSlotHeld||e.sourcePending||e.pendingRetirement||(B=e,Oe+=e.sourceLoads,ke+=e.sourceDisposals,_e=null)}function Ne(e,t){if(we=t,!t?.terminal)return;ye++,Ce=null,L===e&&(L=null);let n=e.stats();B=n,n.rendererSlotHeld||n.sourcePending||n.pendingRetirement?_e=e:(Oe+=n.sourceLoads,ke+=n.sourceDisposals,_e===e&&(_e=null)),(t.requiresSceneReset||n.quarantined)&&(V=!0)}function Pe(){return Me(),L||ve||_e||V||Ee||!s||(ve=!0,L=ts({renderer:s})),L}function Fe(e={}){if(!Ae(e)||p||Ee||H)return null;let t=e.mesh;if(!t?.isMesh||Array.isArray(t.material))return null;if(I?.has(t))return I.get(t).handle;let n={...e,original:t.material,handle:null,owner:null,geometryOptics:e.geometryOptics?Object.freeze({...e.geometryOptics}):null,sourceBinding:e.sourceBinding?Object.freeze({...e.sourceBinding}):null,reason:s?a?`binding-ineligible`:`variation-disabled`:`renderer-unavailable`};if(s&&a&&bo(n)){let e=Pe();e?(n.handle=e.bind(n),n.owner=e,n.reason=n.handle?null:`binding-rejected`):n.reason=V?`scene-reset-required`:`owner-unavailable`}return(I??=new Map).set(t,n),R++,Se=-1,n.handle}function Ie(){Me();let e=L;if(p||Ee||V||H||!e||![...I?.values()??[]].some(t=>t.owner===e&&t.handle))return Promise.resolve(!1);let t=ye;return Ce||=e.ensureReady(),Ce.then(n=>{if(t!==ye||e!==L||p||Ee||V)return!1;let r=[...I?.values()??[]].some(t=>t.owner===e&&t.handle);if(e.failurePending&&!H&&Ne(e,e.afterRender({completedNormally:!0})),!r)return!1;if(!n.ready||e.failurePending)return je(),!1;let i=!H&&e.setEnabled(!0);return Se=-1,je(),i})}function Le(e){if(!e||!I?.size)return!1;for(let t of I.values())if(t.handle?.v4Material===e)return!0;return!1}function Re(e){let t=Array.isArray(e?.material)?e.material:[e?.material],n=I?.get(e);return n?[...new Set([...t,n.original,n.handle?.v4Material].filter(Boolean))]:t}function ze(e){let t=I?.get(e);if(!t)return!0;if(H||t.owner?.stats().frameOpen)return!1;if(t.handle){let n=t.handle.release();if(!n&&t.owner.failurePending&&!t.owner.stats().disposed&&Ne(t.owner,t.owner.afterRender({completedNormally:!0})),!n&&!t.owner.stats().disposed&&t.handle.status!==`released`||t.handle.v4Material&&e.material===t.handle.v4Material)return!1}return I.delete(e),R++,Se=-1,!I.size&&L&&!L.failurePending&&L.setEnabled(!1),Me(),!0}function U(){Me();let e=L?.stats()??null,t=_e?.stats()??null,n=[...I?.values()??[]],r=n.filter(e=>e.handle?.v4Material&&e.mesh.material===e.handle.v4Material).length,i=n.filter(e=>e.handle&&e.owner===L).length,a=`unused`,o=null;if(V)a=`blocked`,o=t?.failureReason??e?.failureReason??we?.reason??`scene-reset-required`;else if(n.length){if(e?.sourcePending)a=`loading`,o=`source-pending`;else if(e?.sourcePrepared&&r===n.length)a=we?.acceptFrame&&Se===R?`ready`:`preparing`,o=a===`ready`?null:`awaiting-frame`;else if(e&&e.sourceState===`unrequested`&&i)a=`loading`,o=`source-unrequested`;else{let t=n.map(e=>e.handle?.status).find(e=>/^(fallback|detached|retired):/.test(e??``));a=`fallback`,o=n.find(e=>e.reason)?.reason??t?.replace(/^(fallback|detached|retired):/,``)??e?.preparationReceipt?.reason??B?.failureReason??B?.preparationReceipt?.reason??we?.reason??`binding-fallback`}}let s=!V&&!H&&a===`fallback`&&!(!e||e.sourcePending||e.failurePending||e.preparationReceipt?.reason!==`source-load-failed`);return{appearanceVersion:`natural-v4`,delegatedVersion:`natural-v3`,state:a,reason:o,targets:n.length,bindings:i,selectedMaterials:r,compiledMaterials:e?.compiledMaterials??0,sourcePrepared:!!e?.sourcePrepared,sourcePending:!!(e?.sourcePending||t?.sourcePending),sourceLoads:Oe+(e?.sourceLoads??0)+(t?.sourceLoads??0),sourceDisposals:ke+(e?.sourceDisposals??0)+(t?.sourceDisposals??0),sourceTextureId:e?.sourceTextureId??t?.sourceTextureId??null,sourceContainerId:e?.sourceContainerId??t?.sourceContainerId??null,ownedTextures:(e?.ownedTextures??0)+(t?.ownedTextures??0),exportReady:a===`unused`||a===`ready`,retryable:s,requiresSceneReset:V,nativeFrameOpen:H,lastReceipt:we,owner:e,retiring:t,lastRetired:B,source:ro,programKey:to}}function Be(){return{...U(),occurrences:[...I?.values()??[]].map(e=>({occurrenceId:e.occurrenceId,componentId:e.componentId,meshUuid:e.mesh.uuid,geometryUuid:e.mesh.geometry?.uuid,geometryId:e.mesh.geometry?.id,matrixWorld:e.mesh.matrixWorld.toArray(),sourceBinding:e.sourceBinding,geometryOptics:e.geometryOptics,status:e.handle?.status??`fallback:${e.reason}`,descriptor:e.handle?.descriptor??null,originalMaterialUuid:e.original.uuid,currentMaterialUuid:e.mesh.material?.uuid,v4MaterialUuid:e.handle?.v4Material?.uuid??null,originalSelected:e.mesh.material===e.original,v4Selected:!!(e.handle?.v4Material&&e.mesh.material===e.handle.v4Material),currentMapId:e.mesh.material?.map?.id??null,currentMapUuid:e.mesh.material?.map?.uuid??null,currentSourceId:e.mesh.material?.map?.source?.id??null,originalMapId:e.original.map?.id??null,requestedAppearanceVersion:e.requestedAppearanceVersion??e.appearanceVersion,renderedAppearanceVersion:e.mesh.material?.userData.studioRenderedAppearanceVersion??null,currentPbr:{roughness:e.mesh.material?.roughness??null,ior:e.mesh.material?.ior??null,metalness:e.mesh.material?.metalness??null,color:e.mesh.material?.color?.toArray()??null,transmission:e.mesh.material?.transmission??null,clearcoat:e.mesh.material?.clearcoat??null}}))}}function Ve(){p||H||(T&&ce(),ue&&F())}function He(){if(Me(),H||V||Ee)return!1;T&&ce(),ue&&F();let e=L;return e&&(e.stats().sourcePrepared&&I?.size&&!e.stats().enabled&&e.setEnabled(!0),!e.beforeRender())?(e.stats().frameOpen||Ne(e,e.afterRender({completedNormally:!0})),!1):(H=!0,Te=e,xe=R,!0)}function Ue({completedNormally:e=!0}={}){let t=Te,n=H,r=null;try{t?(r=t.afterRender({completedNormally:e}),Ne(t,r)):r=Object.freeze({acceptFrame:n&&e===!0&&!V,terminal:V,requiresSceneReset:V,reason:n?`completed`:`no-render-window`})}finally{H=!1,Te=null}return r.acceptFrame&&(we=r,Se=xe),Me(),r}function We(){let e=L??_e;return e?(ye++,Ce=null,V=!0,e.contextLost(),!H&&!e.stats().frameOpen&&Ne(e,e.afterRender({completedNormally:!1})),!0):!1}function qe(){let e=L;return e?H||e.stats().frameOpen?!1:(e.failurePending?Ne(e,e.afterRender({completedNormally:!0})):(e.dispose(),Ne(e,e.stats().lastReceipt)),e.stats().disposed):(Me(),!H)}function Ye(){if(!U().retryable||p||Ee||!qe()||(Me(),V||_e))return Promise.resolve(!1);ve=!1,ye++,Ce=null,we=null,Se=-1;for(let e of I.values())if(e.handle=null,e.owner=null,a&&bo(e)){let t=Pe();t&&(e.handle=t.bind(e),e.owner=t,e.reason=e.handle?null:`binding-rejected`)}return je(),Ie()}function Xe(){return H||!qe()?!1:(ye++,Ce=null,Ee=!0,(T||o)&&(O=!0,E?.size||T?.dispose()),fe=!0,P.size||ue?.dispose(),!0)}function Ze(){return x||(x=new De(ti(),32,32,32),x.name=qr,x.format=i,x.type=b,x.colorSpace=``,x.wrapS=x.wrapT=x.wrapR=te,x.magFilter=x.minFilter=ee,x.generateMipmaps=!1,x.flipY=!1,x.unpackAlignment=1,x.needsUpdate=!0),x}let Qe;function $e(){return _||(_=new De(Ms(),32,32,32),_.name=Os,_.format=i,_.type=b,_.colorSpace=``,_.wrapS=_.wrapT=_.wrapR=te,_.magFilter=_.minFilter=ee,_.generateMipmaps=!1,_.flipY=!1,_.unpackAlignment=1,_.needsUpdate=!0),_}function tt(e,t,n){e.transmission=n&&!h?t.transmission*v:0,t.enabled!==n&&(t.enabled=n,e.thickness=n?t.thickness:0,e.attenuationDistance=n?t.distance:1/0,n?e.attenuationColor.copy(t.attenuationColor):e.attenuationColor.set(16777215),e.anisotropy=n?t.anisotropy:0,e.iridescence=n?t.iridescence:0,t.body&&(t.body.enabled=n),t.directional&&(e.userData.studioDirectional=n?t.directional:`disabled`),e.needsUpdate=!0)}function st(e,t){if(!(e.transmission>0||e.anisotropy>0||e.iridescence>0||t))return;t&&(t.strengthUniform.value=t.baseStrength*g);let n={enabled:!0,transmission:e.transmission,thickness:e.thickness,distance:e.attenuationDistance,attenuationColor:e.attenuationColor.clone(),anisotropy:e.anisotropy,iridescence:e.iridescence,body:t,directional:e.userData.studioDirectional};n.onDispose=()=>{d.delete(e),e.removeEventListener(`dispose`,n.onDispose)},d.set(e,n),e.addEventListener(`dispose`,n.onDispose),tt(e,n,m)}let W=e=>e===`natural-v10`||at(e);function lt(e,t,n){return xt(e,n)?(at(t)&&Kn(e,n),t===`natural-v12`&&ms(e,n),!0):!1}function ut({original:r,preset:i,role:o,appearance:s,displayScale:c,quality:m,geometryOptics:h,variantKey:g,appearanceVersion:_,tigerAtlasBinding:v,originalAlbedoTarget:y,embeddedVolumeScale:b,componentId:x}={}){if(p)throw Error(`Material library has been disposed`);let C=it(_),T=ot(C.baseVersion);if(!r?.isMaterial||typeof r.clone!=`function`)throw TypeError(`An original Three material is required`);let E=Object.hasOwn(Wl,s)?Wl[s]:void 0,D=Il.has(o),ee=Ll.has(o),O,A;if(D&&Object.hasOwn(Gl,E?.extension))O=w(E.extension).createMaterial({appearance:E.originalAlbedoDerivative?`mine-unakite-v1`:s,role:o,variantKey:g,geometry:h,requestedVersion:C.requestedVersion,variationEnabled:a,getField:Ze}),E.originalAlbedoDerivative&&(O.userData.studioAppearance=s,O.userData.studioMaterialModel=E.originalAlbedoDerivative,O.userData.studioMaterialDerivative=s,W(C.requestedVersion)&&lt(O,C.requestedVersion,{appearance:s,role:o,variantKey:g}),he(O,y,s,o,g,h));else if((T.id===`natural-v2`||T.id===`natural-v3`||T.id===`natural-v4`)&&E?.family===`stone`&&D){let e=S.get(s);e||(e=_i(s),S.set(s,e),u.add(s));let r=a?us({appearance:s,variantKey:g,role:o,appearanceVersion:T.id}):null,i=r&&gi(h)?Ze():void 0,c=(C.requestedVersion===`natural-v6`||C.requestedVersion===`natural-v7`||C.requestedVersion===`natural-v8`||C.requestedVersion===`natural-v9`||C.requestedVersion===`natural-v10`||at(C.requestedVersion))&&T.id===`natural-v4`&&s===`pearl-ivory`,l=c?na:T.id===`natural-v3`||T.id===`natural-v4`?Yi:Ai,d=(C.requestedVersion===`natural-v9`||W(C.requestedVersion))&&s===`garnet-wine`&&o===`main-stone`;({material:O,body:A}=l({appearance:s,variation:r,geometry:h,field:i,swatch:e,directionalEffects:t,fibreStrength:n,variationEnabled:a,garnetV9:d})),c&&!at(C.requestedVersion)&&ae(O),W(C.requestedVersion)&&D&&lt(O,C.requestedVersion,{appearance:s,role:o,variantKey:g}),a&&k(C.requestedVersion)&&se(O,{appearanceVersion:T.id,requestedAppearanceVersion:C.requestedVersion,appearance:s,role:o,geometryOptics:h,variantKey:g,tigerAtlasBinding:v}),st(O,A)}else if(E?.family===`stone`&&D){let r=T.id===`natural-v1`&&s!==`pearl-ivory`,i=uu(h)&&su(1/h.localDiameter),c=r&&!i?`id-r43`:T.id,d=a?us({appearance:s,variantKey:g,role:o,appearanceVersion:c}):null,p=!!(r&&i&&d?.rotation),m=d?.variant??(typeof g==`string`&&g.length>0?Kl(g)&1:0),_=s+`/`+m,v=l.get(_);v||(v=iu(s,e,m),l.set(_,v),u.add(s)),O=new z({color:`#ffffff`,metalness:E.metalness??0,roughness:1,...v}),v.normalMap&&O.normalScale.set(.35,.35);let y=du(O,E,h);O.userData.studioGeometryOpticsEligible=y,O.userData.studioAppearance=s,O.userData.studioVariant=m,O.userData.studioAppearanceVersion=T.id,r&&(O.userData.studioNaturalStatus=a?i?d?`uncompiled`:`fallback:identity`:`fallback:geometry`:`disabled`);let b=E.directional??E.body,x=y&&t&&(!!E.orient||!!b&&(b!==`fibre`||n>0));y&&t&&f&&(b&&(b!==`fibre`||n>0)&&(A=Cu(O,b,m,h,n,p?d.rotation:void 0)),E.orient&&(O.iridescence=E.orient,O.iridescenceIOR=1.35,O.iridescenceThicknessRange=[200,480],O.iridescenceMap=O.roughnessMap,O.iridescenceThicknessMap=O.map,O.clearcoat=.22,O.clearcoatRoughness=.16,O.userData.studioDirectional=`native-pearl-orient`,A=ku(O,h))),p?Ru(O,s,d,A,x,h,$e()):d&&Fu(O,s,d,A,x,!!E.orient),st(O,A)}else if(E?.family===`metal`&&ee){let e=at(C.requestedVersion)?sn(s):C.requestedVersion===`natural-v10`?Xt(s):null;O=new be({color:e?.color??E.color,metalness:1,roughness:e?.roughness??E.roughness}),O.userData.studioAppearance=s,e&&(O.userData.studioMetalFinish=at(C.requestedVersion)?$t:ct),e&&at(C.requestedVersion)&&vn(O)}else if(s===void 0&&au(i)&&(D||ee)){let e={color:i.color,metalness:i.metalness,roughness:i.roughness};if(D&&i.optics&&typeof i.optics==`object`)O=new z({...e,metalness:0}),ou(O,i.optics,c),st(O);else{let t=at(C.requestedVersion),n=t&&xn(x,o)?.body===`gold`;O=t&&D&&!n?new z(e):new be(e),t&&dn(O,{role:o,componentId:x,variantKey:g})}}else O=r.clone(),cu(O,b),at(C.requestedVersion)&&s===void 0&&(dn(O,{role:o})||Mn(O,x));if(y&&!Ke(s)&&o===`main-stone`&&me(O,y,y.rejectionReason??`strict-appearance-binding`),T.id===`natural-v4`&&!Object.hasOwn(Gl,E?.extension)&&(O.userData={...r.userData,...O.userData,studioAppearanceVersion:`natural-v4`,studioRenderedAppearanceVersion:O.userData.studioRenderedAppearanceVersion??`natural-v3`,studioNaturalDelegate:`natural-v3`},Ae({appearanceVersion:T.id,appearance:s,role:o})&&(O.userData.studioNaturalV4Status=`fallback:awaiting-binding`)),W(C.requestedVersion)&&D&&!O.userData.studioPolish&&lt(O,C.requestedVersion,{appearance:s,role:o,variantKey:g})){let e=d.get(O);e?(e.distance=O.attenuationDistance,e.attenuationColor.copy(O.attenuationColor),e.iridescence=O.iridescence):O.iridescence>0&&st(O)}return D&&_s>0&&Ds(O,{appearance:s,texture:Qe??=ws()}),(D||ee)&&(O.userData.studioMaterialRole=o),O.userData.studioOriginalColor=O.color?.getHex(),dt(O,D),O}function dt(e,t){t&&e.isMeshPhysicalMaterial&&e.transmission>0&&!d.has(e)&&!y.has(e)&&(y.set(e,e.transmission),e.addEventListener(`dispose`,()=>y.delete(e),{once:!0}),e.transmission=h?0:e.transmission*v)}return{createDisplayMaterial:ut,unakiteOriginalDiagnostics:ge,tigerAtlasDiagnostics:le,get hasTigerAtlas(){return!!E?.size},rebuildPearlStudio:oe,setPearlSceneLight:ie,pearlStudioDiagnostics(){return{id:ra.id,state:j,targets:M.size}},bindDisplayMesh:Fe,releaseDisplayMesh:ze,displayMaterialReferences:Re,requiresRenderWindow:Le,flushPendingSources:Ve,prepareNaturalV4:Ie,getNaturalV4State:U,naturalV4Diagnostics:Be,beforeRender:He,afterRender:Ue,contextLost:We,retryNaturalV4:Ye,disposeAppearance:Xe,get nativeRenderOpen(){return H},get hasNaturalV4(){return!!(I?.size||L||_e||V)},get failurePending(){return V||!!(Te?.failurePending||L?.failurePending)},...r?{setBodyStrengthMultiplier(e){if(p)throw Error(`Material library has been disposed`);if(!Number.isFinite(e)||e<0||e>1)throw RangeError(`bodyStrengthMultiplier must be in [0, 1]`);g=e;for(let t of d.values())t.body&&(t.body.strengthUniform.value=t.body.baseStrength*e)}}:{},setOpticsEnabled(e){if(p)throw Error(`Material library has been disposed`);if(typeof e!=`boolean`)throw TypeError(`opticsEnabled must be boolean`);if(m!==e){m=e;for(let[t,n]of d)tt(t,n,e)}},setTransmissionPreview(e){if(p)throw Error(`Material library has been disposed`);if(h!==e){h=e;for(let[t,n]of d)n.enabled&&n.transmission>0&&(t.transmission=e?0:n.transmission*v);for(let[t,n]of y)t.transmission=e?0:n*v}},setBackdropLuminance(e){if(p)throw Error(`Material library has been disposed`);let t=Vl(e);if(t!==v&&(v=t,!h)){for(let[e,t]of d)t.enabled&&t.transmission>0&&(e.transmission=t.transmission*v);for(let[e,t]of y)e.transmission=t*v}},stats(){let t=0,n=0;for(let e of l.values())for(let r of Object.values(e))t++,n+=r.image.data.byteLength;let i=_?.image.data.byteLength??0,a=(x?.image.data.byteLength??0)+S.size*4,o=+!!x+S.size,s=Object.fromEntries([...C].map(([e,t])=>[e,t.stats()])),c=Object.values(s).reduce((e,t)=>e+t.ownedTextures,0),h=Object.values(s).reduce((e,t)=>e+t.cpuTextureBytes,0);return{presets:u.size+c,variants:l.size+S.size+c,textures:t+ +!!_+o+c,textureSize:e,cpuTextureBytes:n+i+a+h,gpuTextureBytesWithMipmaps:t*4*(4*e**2-1)/3+i+a+h,liveOpticalMaterials:d.size,opticsEnabled:m,directionalCompatible:f,disposed:p,mineReader:{owners:C.size,ownedSwatches:c,ownedCpuTextureBytes:h,borrowedNaturalV2Fields:+!!x,families:s},...ue?{unakiteOriginal:ge()}:{},...S.size?{naturalV2:{species:S.size,fieldTextures:+!!x,fallbackSwatches:S.size,cpuTextureBytes:a,gpuTextureBytes:a}}:{},...r?{bodyStrengthMultiplier:g,bodyModels:[...new Set([...d.keys()].map(e=>e.userData.studioBodyModel).filter(Boolean))]}:{}}},disposeTextures(){if(!p){if(!Xe())throw Error(`Material drawing must finish before disposal`);p=!0;for(let[e,t]of d)e.removeEventListener(`dispose`,t.onDispose);d.clear();for(let e of l.values())for(let t of Object.values(e))t.dispose();for(let e of C.values())e.dispose();C.clear(),_?.dispose(),_=void 0,Qe?.dispose(),Qe=void 0,x?.dispose(),x=void 0,A?.dispose(),A=null,M.clear(),j=`disposed`;for(let e of S.values())e.dispose();if(S.clear(),T||o){for(let e of[...E?.values()??[]])e.release();E?.clear(),T?.dispose()}for(let e of[...P.values()])e.release();P.clear();for(let e of[...pe.keys()])pe.delete(e);ue?.dispose(),l.clear(),u.clear()}}}}async function Bu(e,t,n,r){if(!(t instanceof ArrayBuffer)||!/^[a-f0-9]{64}$/.test(r?.sha256||``)||!Number.isSafeInteger(r?.bytes)||r.bytes!==t.byteLength)throw Error(`Model dosyası kaynak boyutuyla eşleşmiyor.`);if(!globalThis.crypto?.subtle)throw Error(`Model doğrulaması için güvenli bağlantı gerekli.`);let i=await crypto.subtle.digest(`SHA-256`,t),a=Array.from(new Uint8Array(i),e=>e.toString(16).padStart(2,`0`)).join(``);if(a!==r.sha256)throw Error(`Model dosyası kaynak kimliğiyle eşleşmiyor.`);return{gltf:await e.parseAsync(t,Ce.extractUrlBase(n)),verifiedSha256:a,verifiedBytes:t.byteLength}}function Vu(e,t,{timeoutMs:n=45e3,verify:r=!1,onLateResult:i=()=>{}}={}){let a=new AbortController;return new Promise((o,s)=>{let c=!1,l=setTimeout(()=>{c=!0,a.abort(),s(Error(`Model yükleme zaman aşımına uğradı. Yeniden deneyebilirsin.`))},n),u=()=>fetch(e.manager.resolveURL(t.assetUrl),{signal:a.signal,headers:e.requestHeader,credentials:e.withCredentials?`include`:`same-origin`}).then(e=>{if(!e.ok)throw Error(`Model dosyası alınamadı (HTTP ${e.status}).`);return e.arrayBuffer()}),d=$e(t.assetUrl);(d?d.then(e=>e??u()):u()).then(async n=>r?Bu(e,n,t.assetUrl,t.source):{gltf:await e.parseAsync(n,Ce.extractUrlBase(t.assetUrl))}).then(e=>{if(c)try{i(e)}catch{}else c=!0,clearTimeout(l),o(e)},e=>{c||(c=!0,clearTimeout(l),s(e))})})}function Hu(e,t,n={}){return Vu(e,t,{...n,verify:!0})}export{wt as _,lu as a,Cl as c,Yn as d,qn as f,un as g,sn as h,Wl as i,Dl as l,vn as m,Hu as n,zu as o,cn as p,Bu as r,cu as s,Vu as t,pa as u};