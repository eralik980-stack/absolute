import{U as kt,c as mo,N as jt,S as nn,C as Ye,R as _o,e as lt,w as et,V as Lt,l as Xi,M as Ft,F as go,a as ha,W as Ki,b as zt,d as st,L as Yt,H as Zt,D as Wt,B as Dt,f as mn,g as ve,p as vo,h as Yi,i as So,j as Eo,k as Mn,O as Mo,m as xo,n as To,o as Ro,q as Ao,r as bo,t as Co,u as Lo,v as Po,x as wo,y as Do,z as No,E as yo,G as Io,Z as Uo,I as pa,J as Kn,K as Yn,P as Vn,Q as Pt,T as Rn,X as ma,Y as qt,$ as Oo,a0 as Fo,a1 as _a,a2 as Bo,a3 as ga,a4 as Go,a5 as va,a6 as Ho,a7 as Vo,a8 as ko,a9 as _n,aa as tt,ab as Qn,ac as kn,ad as It,ae as Ln,af as Wo,ag as un,ah as An,ai as gn,aj as Dn,ak as en,al as Nn,am as Sa,an as cn,ao as qi,ap as zo,aq as Ea,ar as ln,as as vn,at,au as Xo,av as Pn,aw as Ko,ax as ii,ay as tn,az as Yo,aA as qo,aB as jo,aC as fn,aD as ze,aE as Ma,aF as xa,aG as Ta,aH as Ra,aI as qn,aJ as Aa,aK as ba,aL as Zo,aM as $o,aN as Qo,aO as Jo,aP as es,aQ as ts,aR as ns,aS as is,aT as ji,aU as rs,aV as Wn,aW as as,aX as Zi,aY as $i,aZ as Qi,a_ as os,a$ as Ji,b0 as ss,b1 as Pi,b2 as vi,b3 as Ca,b4 as La,b5 as Pa,b6 as Si,b7 as wa,b8 as ls,b9 as cs,ba as fs,bb as ds,bc as Da,bd as us,be as hs,bf as ps,bg as ri,bh as ai,bi as oi,bj as si,bk as er,bl as tr,bm as nr,bn as ir,bo as rr,bp as ar,bq as or,br as sr,bs as lr,bt as Ei,bu as cr,bv as fr,bw as dr,bx as ur,by as hr,bz as pr,bA as mr,bB as _r,bC as gr,bD as vr,bE as Sr,bF as Er,bG as Mr,bH as xr,bI as Tr,bJ as Rr,bK as Ar,bL as br,bM as Cr,bN as Lr,bO as Mi,bP as Pr,bQ as Na,bR as wr,bS as ya,bT as ms,bU as _s,bV as Dr,bW as Ct,bX as gs,bY as Ia,bZ as Ua,b_ as Oa,b$ as wi,c0 as Fa,c1 as Ba,c2 as Ga,c3 as li,c4 as ci,c5 as Bt,c6 as jn,c7 as yn,c8 as vs,c9 as Ss,ca as Es,cb as Ms,cc as xs,cd as Ts,ce as xi,cf as Rs,cg as As,ch as bs,ci as Cs,cj as Ti,ck as Ha,cl as Ls,cm as wn,cn as Va,co as Ut,cp as ka,cq as Wa,cr as Ri,cs as Ps,ct as Zn,cu as Nr,cv as za,cw as ws,cx as Ds,cy as Ns,cz as ys,cA as Is,cB as fi,cC as Us,cD as In,cE as bn,cF as Os,cG as Fs,cH as Bs,cI as Gs,cJ as Hs,cK as Vs,cL as zn,cM as Di,cN as ks,cO as Ws,cP as zs,cQ as Xs,cR as Xa,cS as yr,cT as Ir,cU as Ur,cV as Ks,cW as Ka,cX as Ys,cY as qs,cZ as hn,c_ as dn,c$ as Ai,d0 as js,d1 as Zs,d2 as Or,d3 as $s,d4 as Qs,d5 as Ya,d6 as Js,d7 as el,d8 as tl,d9 as nl,da as il,db as rl,dc as al}from"./index-CMUH7OTA.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qa(){let e=null,n=!1,t=null,i=null;function r(a,o){i=e.requestAnimationFrame(r),t(a,o)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(r),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(a){t=a},setContext:function(a){e=a}}}function ol(e){const n=new WeakMap;function t(s,f){const h=s.array,S=s.usage,v=h.byteLength,_=e.createBuffer();e.bindBuffer(f,_),e.bufferData(f,h,S),s.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)s.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:s.version,size:v}}function i(s,f,h){const S=f.array,v=f.updateRanges;if(e.bindBuffer(h,s),v.length===0)e.bufferSubData(h,0,S);else{v.sort((m,A)=>m.start-A.start);let _=0;for(let m=1;m<v.length;m++){const A=v[_],D=v[m];D.start<=A.start+A.count+1?A.count=Math.max(A.count,D.start+D.count-A.start):(++_,v[_]=D)}v.length=_+1;for(let m=0,A=v.length;m<A;m++){const D=v[m];e.bufferSubData(h,D.start*S.BYTES_PER_ELEMENT,S,D.start,D.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(s){return s.isInterleavedBufferAttribute&&(s=s.data),n.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);const f=n.get(s);f&&(e.deleteBuffer(f.buffer),n.delete(s))}function o(s,f){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const S=n.get(s);(!S||S.version<s.version)&&n.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const h=n.get(s);if(h===void 0)n.set(s,t(s,f));else if(h.version<s.version){if(h.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,s,f),h.version=s.version}}return{get:r,remove:a,update:o}}var sl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ll=`#ifdef USE_ALPHAHASH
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
#endif`,cl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ul=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hl=`#ifdef USE_AOMAP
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
#endif`,pl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ml=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,_l=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,El=`#ifdef USE_IRIDESCENCE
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
#endif`,Ml=`#ifdef USE_BUMPMAP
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
#endif`,xl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Al=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ll=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,wl=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Dl=`vec3 transformedNormal = objectNormal;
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
#endif`,Nl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Il=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ul=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ol="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fl=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bl=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Gl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hl=`#ifdef USE_ENVMAP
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
#endif`,Vl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kl=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yl=`#ifdef USE_GRADIENTMAP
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
}`,ql=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$l=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Ql=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Jl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ec=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tc=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ic=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,rc=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ac=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,oc=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,sc=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lc=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,cc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fc=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uc=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hc=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pc=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mc=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_c=`#if defined( USE_POINTS_UV )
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
#endif`,gc=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vc=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sc=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ec=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mc=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xc=`#ifdef USE_MORPHTARGETS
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
#endif`,Tc=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rc=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ac=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cc=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lc=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pc=`#ifdef USE_NORMALMAP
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
#endif`,wc=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dc=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nc=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yc=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ic=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uc=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Oc=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fc=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bc=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gc=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hc=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vc=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kc=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Wc=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,zc=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Xc=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Kc=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yc=`#ifdef USE_SKINNING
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
#endif`,qc=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jc=`#ifdef USE_SKINNING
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
#endif`,Zc=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$c=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qc=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jc=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ef=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,tf=`#ifdef USE_TRANSMISSION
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
#endif`,nf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,rf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,of=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lf=`uniform sampler2D t2D;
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
}`,cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ff=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hf=`#include <common>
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
}`,pf=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mf=`#define DISTANCE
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
}`,_f=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sf=`uniform float scale;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,Mf=`#include <common>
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
}`,xf=`uniform vec3 diffuse;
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
}`,Tf=`#define LAMBERT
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
}`,Rf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Af=`#define MATCAP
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
}`,bf=`#define MATCAP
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
}`,Cf=`#define NORMAL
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
}`,Lf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Pf=`#define PHONG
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
}`,wf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Df=`#define STANDARD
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
}`,Nf=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,yf=`#define TOON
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
}`,If=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Uf=`uniform float size;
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
}`,Of=`uniform vec3 diffuse;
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
}`,Ff=`#include <common>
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
}`,Bf=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Gf=`uniform float rotation;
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
}`,Hf=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:sl,alphahash_pars_fragment:ll,alphamap_fragment:cl,alphamap_pars_fragment:fl,alphatest_fragment:dl,alphatest_pars_fragment:ul,aomap_fragment:hl,aomap_pars_fragment:pl,batching_pars_vertex:ml,batching_vertex:_l,begin_vertex:gl,beginnormal_vertex:vl,bsdfs:Sl,iridescence_fragment:El,bumpmap_pars_fragment:Ml,clipping_planes_fragment:xl,clipping_planes_pars_fragment:Tl,clipping_planes_pars_vertex:Rl,clipping_planes_vertex:Al,color_fragment:bl,color_pars_fragment:Cl,color_pars_vertex:Ll,color_vertex:Pl,common:wl,defaultnormal_vertex:Dl,displacementmap_pars_vertex:Nl,displacementmap_vertex:yl,emissivemap_fragment:Il,emissivemap_pars_fragment:Ul,colorspace_fragment:Ol,colorspace_pars_fragment:Fl,envmap_fragment:Bl,envmap_common_pars_fragment:Gl,envmap_pars_fragment:Hl,envmap_pars_vertex:Vl,envmap_physical_pars_fragment:Ql,envmap_vertex:kl,fog_vertex:Wl,fog_pars_vertex:zl,fog_fragment:Xl,fog_pars_fragment:Kl,gradientmap_pars_fragment:Yl,lightmap_pars_fragment:ql,lights_lambert_fragment:jl,lights_lambert_pars_fragment:Zl,lights_pars_begin:$l,lights_toon_fragment:Jl,lights_toon_pars_fragment:ec,lights_phong_fragment:tc,lights_phong_pars_fragment:nc,lights_physical_fragment:ic,lights_physical_pars_fragment:rc,lights_fragment_begin:ac,lights_fragment_maps:oc,lights_fragment_end:sc,lightprobes_pars_fragment:lc,logdepthbuf_fragment:cc,logdepthbuf_pars_fragment:fc,logdepthbuf_pars_vertex:dc,logdepthbuf_vertex:uc,map_fragment:hc,map_pars_fragment:pc,map_particle_fragment:mc,map_particle_pars_fragment:_c,metalnessmap_fragment:gc,metalnessmap_pars_fragment:vc,morphinstance_vertex:Sc,morphcolor_vertex:Ec,morphnormal_vertex:Mc,morphtarget_pars_vertex:xc,morphtarget_vertex:Tc,normal_fragment_begin:Rc,normal_fragment_maps:Ac,normal_pars_fragment:bc,normal_pars_vertex:Cc,normal_vertex:Lc,normalmap_pars_fragment:Pc,clearcoat_normal_fragment_begin:wc,clearcoat_normal_fragment_maps:Dc,clearcoat_pars_fragment:Nc,iridescence_pars_fragment:yc,opaque_fragment:Ic,packing:Uc,premultiplied_alpha_fragment:Oc,project_vertex:Fc,dithering_fragment:Bc,dithering_pars_fragment:Gc,roughnessmap_fragment:Hc,roughnessmap_pars_fragment:Vc,shadowmap_pars_fragment:kc,shadowmap_pars_vertex:Wc,shadowmap_vertex:zc,shadowmask_pars_fragment:Xc,skinbase_vertex:Kc,skinning_pars_vertex:Yc,skinning_vertex:qc,skinnormal_vertex:jc,specularmap_fragment:Zc,specularmap_pars_fragment:$c,tonemapping_fragment:Qc,tonemapping_pars_fragment:Jc,transmission_fragment:ef,transmission_pars_fragment:tf,uv_pars_fragment:nf,uv_pars_vertex:rf,uv_vertex:af,worldpos_vertex:of,background_vert:sf,background_frag:lf,backgroundCube_vert:cf,backgroundCube_frag:ff,cube_vert:df,cube_frag:uf,depth_vert:hf,depth_frag:pf,distance_vert:mf,distance_frag:_f,equirect_vert:gf,equirect_frag:vf,linedashed_vert:Sf,linedashed_frag:Ef,meshbasic_vert:Mf,meshbasic_frag:xf,meshlambert_vert:Tf,meshlambert_frag:Rf,meshmatcap_vert:Af,meshmatcap_frag:bf,meshnormal_vert:Cf,meshnormal_frag:Lf,meshphong_vert:Pf,meshphong_frag:wf,meshphysical_vert:Df,meshphysical_frag:Nf,meshtoon_vert:yf,meshtoon_frag:If,points_vert:Uf,points_frag:Of,shadow_vert:Ff,shadow_frag:Bf,sprite_vert:Gf,sprite_frag:Hf},ue={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Vt={basic:{uniforms:Ct([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Ct([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Ct([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Ct([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Ct([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Ct([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Ct([ue.points,ue.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Ct([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Ct([ue.common,ue.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Ct([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Ct([ue.sprite,ue.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:Ct([ue.common,ue.displacementmap,{referencePosition:{value:new ve},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:Ct([ue.lights,ue.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Vt.physical={uniforms:Ct([Vt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};const Bn={r:0,b:0,g:0},Vf=new Ft,ja=new ze;ja.set(-1,0,0,0,1,0,0,0,1);function kf(e,n,t,i,r,a){const o=new Ye(0);let s=r===!0?0:1,f,h,S=null,v=0,_=null;function m(M){let C=M.isScene===!0?M.background:null;if(C&&C.isTexture){const x=M.backgroundBlurriness>0;C=n.get(C,x)}return C}function A(M){let C=!1;const x=m(M);x===null?p(o,s):x&&x.isColor&&(p(x,1),C=!0);const P=e.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(e.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function D(M,C){const x=m(C);x&&x.isCubeTexture?(h===void 0&&(h=new It(new Pi(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:vi(Vt.backgroundCube.uniforms),vertexShader:Vt.backgroundCube.vertexShader,fragmentShader:Vt.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,R,l){this.matrixWorld.copyPosition(l.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vf.makeRotationFromEuler(C.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(ja),h.material.toneMapped=st.getTransfer(x.colorSpace)!==at,(S!==x||v!==x.version||_!==e.toneMapping)&&(h.material.needsUpdate=!0,S=x,v=x.version,_=e.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(f===void 0&&(f=new It(new Ca(2,2),new _n({name:"BackgroundMaterial",uniforms:vi(Vt.background.uniforms),vertexShader:Vt.background.vertexShader,fragmentShader:Vt.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(f)),f.material.uniforms.t2D.value=x,f.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,f.material.toneMapped=st.getTransfer(x.colorSpace)!==at,x.matrixAutoUpdate===!0&&x.updateMatrix(),f.material.uniforms.uvTransform.value.copy(x.matrix),(S!==x||v!==x.version||_!==e.toneMapping)&&(f.material.needsUpdate=!0,S=x,v=x.version,_=e.toneMapping),f.layers.enableAll(),M.unshift(f,f.geometry,f.material,0,0,null))}function p(M,C){M.getRGB(Bn,La(e)),t.buffers.color.setClear(Bn.r,Bn.g,Bn.b,C,a)}function u(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,C=1){o.set(M),s=C,p(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(M){s=M,p(o,s)},render:A,addToRenderList:D,dispose:u}}function Wf(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=_(null);let a=r,o=!1;function s(O,X,Y,w,Z){let j=!1;const G=v(O,w,Y,X);a!==G&&(a=G,h(a.object)),j=m(O,w,Y,Z),j&&A(O,w,Y,Z),Z!==null&&n.update(Z,e.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,x(O,X,Y,w),Z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Z).buffer))}function f(){return e.createVertexArray()}function h(O){return e.bindVertexArray(O)}function S(O){return e.deleteVertexArray(O)}function v(O,X,Y,w){const Z=w.wireframe===!0;let j=i[X.id];j===void 0&&(j={},i[X.id]=j);const G=O.isInstancedMesh===!0?O.id:0;let fe=j[G];fe===void 0&&(fe={},j[G]=fe);let q=fe[Y.id];q===void 0&&(q={},fe[Y.id]=q);let $=q[Z];return $===void 0&&($=_(f()),q[Z]=$),$}function _(O){const X=[],Y=[],w=[];for(let Z=0;Z<t;Z++)X[Z]=0,Y[Z]=0,w[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:Y,attributeDivisors:w,object:O,attributes:{},index:null}}function m(O,X,Y,w){const Z=a.attributes,j=X.attributes;let G=0;const fe=Y.getAttributes();for(const q in fe)if(fe[q].location>=0){const te=Z[q];let Ce=j[q];if(Ce===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(Ce=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(Ce=O.instanceColor)),te===void 0||te.attribute!==Ce||Ce&&te.data!==Ce.data)return!0;G++}return a.attributesNum!==G||a.index!==w}function A(O,X,Y,w){const Z={},j=X.attributes;let G=0;const fe=Y.getAttributes();for(const q in fe)if(fe[q].location>=0){let te=j[q];te===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(te=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(te=O.instanceColor));const Ce={};Ce.attribute=te,te&&te.data&&(Ce.data=te.data),Z[q]=Ce,G++}a.attributes=Z,a.attributesNum=G,a.index=w}function D(){const O=a.newAttributes;for(let X=0,Y=O.length;X<Y;X++)O[X]=0}function p(O){u(O,0)}function u(O,X){const Y=a.newAttributes,w=a.enabledAttributes,Z=a.attributeDivisors;Y[O]=1,w[O]===0&&(e.enableVertexAttribArray(O),w[O]=1),Z[O]!==X&&(e.vertexAttribDivisor(O,X),Z[O]=X)}function M(){const O=a.newAttributes,X=a.enabledAttributes;for(let Y=0,w=X.length;Y<w;Y++)X[Y]!==O[Y]&&(e.disableVertexAttribArray(Y),X[Y]=0)}function C(O,X,Y,w,Z,j,G){G===!0?e.vertexAttribIPointer(O,X,Y,Z,j):e.vertexAttribPointer(O,X,Y,w,Z,j)}function x(O,X,Y,w){D();const Z=w.attributes,j=Y.getAttributes(),G=X.defaultAttributeValues;for(const fe in j){const q=j[fe];if(q.location>=0){let $=Z[fe];if($===void 0&&(fe==="instanceMatrix"&&O.instanceMatrix&&($=O.instanceMatrix),fe==="instanceColor"&&O.instanceColor&&($=O.instanceColor)),$!==void 0){const te=$.normalized,Ce=$.itemSize,Ue=n.get($);if(Ue===void 0)continue;const k=Ue.buffer,_e=Ue.type,xe=Ue.bytesPerElement,Pe=_e===e.INT||_e===e.UNSIGNED_INT||$.gpuType===Da;if($.isInterleavedBufferAttribute){const ge=$.data,Oe=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,vt=$.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let De=0;De<q.locationSize;De++)u(q.location+De,ge.meshPerAttribute);O.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let De=0;De<q.locationSize;De++)p(q.location+De);e.bindBuffer(e.ARRAY_BUFFER,k);for(let De=0;De<q.locationSize;De++)C(q.location+De,Ce/q.locationSize,_e,te,Oe*xe,(vt+Ce/q.locationSize*De)*xe,Pe)}else{if($.isInstancedBufferAttribute){for(let ge=0;ge<q.locationSize;ge++)u(q.location+ge,$.meshPerAttribute);O.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ge=0;ge<q.locationSize;ge++)p(q.location+ge);e.bindBuffer(e.ARRAY_BUFFER,k);for(let ge=0;ge<q.locationSize;ge++)C(q.location+ge,Ce/q.locationSize,_e,te,Ce*xe,Ce/q.locationSize*ge*xe,Pe)}}else if(G!==void 0){const te=G[fe];if(te!==void 0)switch(te.length){case 2:e.vertexAttrib2fv(q.location,te);break;case 3:e.vertexAttrib3fv(q.location,te);break;case 4:e.vertexAttrib4fv(q.location,te);break;default:e.vertexAttrib1fv(q.location,te)}}}}M()}function P(){z();for(const O in i){const X=i[O];for(const Y in X){const w=X[Y];for(const Z in w){const j=w[Z];for(const G in j)S(j[G].object),delete j[G];delete w[Z]}}delete i[O]}}function R(O){if(i[O.id]===void 0)return;const X=i[O.id];for(const Y in X){const w=X[Y];for(const Z in w){const j=w[Z];for(const G in j)S(j[G].object),delete j[G];delete w[Z]}}delete i[O.id]}function l(O){for(const X in i){const Y=i[X];for(const w in Y){const Z=Y[w];if(Z[O.id]===void 0)continue;const j=Z[O.id];for(const G in j)S(j[G].object),delete j[G];delete Z[O.id]}}}function E(O){for(const X in i){const Y=i[X],w=O.isInstancedMesh===!0?O.id:0,Z=Y[w];if(Z!==void 0){for(const j in Z){const G=Z[j];for(const fe in G)S(G[fe].object),delete G[fe];delete Z[j]}delete Y[w],Object.keys(Y).length===0&&delete i[X]}}}function z(){I(),o=!0,a!==r&&(a=r,h(a.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:s,reset:z,resetDefaultState:I,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfObject:E,releaseStatesOfProgram:l,initAttributes:D,enableAttribute:p,disableUnusedAttributes:M}}function zf(e,n,t){let i;function r(f){i=f}function a(f,h){e.drawArrays(i,f,h),t.update(h,i,1)}function o(f,h,S){S!==0&&(e.drawArraysInstanced(i,f,h,S),t.update(h,i,S))}function s(f,h,S){if(S===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,f,0,h,0,S);let _=0;for(let m=0;m<S;m++)_+=h[m];t.update(_,i,1)}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Xf(e,n,t,i){let r;function a(){if(r!==void 0)return r;if(n.has("EXT_texture_filter_anisotropic")===!0){const l=n.get("EXT_texture_filter_anisotropic");r=e.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(l){return!(l!==tn&&i.convert(l)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(l){const E=l===Zt&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(l!==kt&&l!==en&&!E&&i.convert(l)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function f(l){if(l==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const S=f(h);S!==h&&(et("WebGLRenderer:",h,"not supported, using",S,"instead."),h=S);const v=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&v===!1;t.reversedDepthBuffer===!0&&v===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&v===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),A=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),C=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=e.getParameter(e.MAX_SAMPLES),R=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:s,precision:h,logarithmicDepthBuffer:_,reversedDepthBuffer:v,maxTextures:m,maxVertexTextures:A,maxTextureSize:D,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:x,maxSamples:P,samples:R}}function Kf(e){const n=this;let t=null,i=0,r=!1,a=!1;const o=new Ma,s=new ze,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){const m=v.length!==0||_||i!==0||r;return r=_,i=v.length,m},this.beginShadows=function(){a=!0,S(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(v,_){t=S(v,_,0)},this.setState=function(v,_,m){const A=v.clippingPlanes,D=v.clipIntersection,p=v.clipShadows,u=e.get(v);if(!r||A===null||A.length===0||a&&!p)a?S(null):h();else{const M=a?0:i,C=M*4;let x=u.clippingState||null;f.value=x,x=S(A,_,C,m);for(let P=0;P!==C;++P)x[P]=t[P];u.clippingState=x,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=M}};function h(){f.value!==t&&(f.value=t,f.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function S(v,_,m,A){const D=v!==null?v.length:0;let p=null;if(D!==0){if(p=f.value,A!==!0||p===null){const u=m+D*4,M=_.matrixWorldInverse;s.getNormalMatrix(M),(p===null||p.length<u)&&(p=new Float32Array(u));for(let C=0,x=m;C!==D;++C,x+=4)o.copy(v[C]).applyMatrix4(M,s),o.normal.toArray(p,x),p[x+3]=o.constant}f.value=p,f.needsUpdate=!0}return n.numPlanes=D,n.numIntersection=0,p}}class Ni extends zt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},r=[i,i,i,i,i,i];this.texture=new Pa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pi(5,5,5),a=new _n({name:"CubemapFromEquirect",uniforms:vi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dt,blending:un});a.uniforms.tEquirect.value=t;const o=new It(r,a),s=t.minFilter;return t.minFilter===Yt&&(t.minFilter=Pt),new Si(1,10,this).update(n,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(n,t=!0,i=!0,r=!0){const a=n.getRenderTarget();for(let o=0;o<6;o++)n.setRenderTarget(this,o),n.clear(t,i,r);n.setRenderTarget(a)}}const Fr=256,Yf=3,qf=20,Za=256,$a=16,jf=3,Zf=new ve,$f=new Ye;class $n{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Si(1,10,null),this._boxMesh=new It(new Pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,r=100,a={}){const{size:o=256,position:s=Zf}=a,f=this._renderer;this._setSize(o);const h=this._allocateTarget(),S=this._getSourceTarget(!0);t>0&&(S.texture.mipmapsAutoUpdate=!1);const v=f.autoClear,_=f.autoClearColor,m=f.autoClearDepth,A=f.autoClearStencil,D=n.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,D===null&&(n.background=f.getClearColor($f));const p=new Si(i,r,S);return p.position.copy(s),p.update(f,n),f.autoClear=v,f.autoClearColor=_,f.autoClearDepth=m,f.autoClearStencil=A,n.background=D,t>0&&(S.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Fr,vs(n))}_fromTexture(n,t){n.mapping===jn||n.mapping===yn?this._setSize(n.image.length===0?Fr:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=Br(n,!1,!1),i=Math.log2(n)-Yf;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:n>>r,height:n>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Br(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=n,a.activeMipmapLevel=t;const o=n.width>>t;n.viewport.set(0,0,o,o),a.update(this._renderer,r),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===jn||n.mapping===yn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hr()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gr()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Qf(),this._integrationMaterial=Jf());const t=this._cubeSize,i=n.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/$a);for(let o=0;o<=i;o++){const s=$n.lodToRoughness(o,i);if(o>i-jf)a.roughness.value=s,this._renderCube(n,o,this._integrationMaterial);else{const f=s>0?Math.log2(t)+.5*Math.log2(6/(Za*Math.pow(s,4)))+.5:0;r.roughness.value=s,r.lodBias.value=f,this._renderCube(n,o,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=ed());const i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(n,0,i),r.envMap.value=n.texture,this._renderCube(a,0,i)}}function Br(e,n,t){return new Ni(e,{minFilter:Yt,generateMipmaps:n,type:Zt,colorSpace:Bt,depthBuffer:t})}function Un(e,n,t){return new _n({name:e,uniforms:n,vertexShader:Be.cube_vert,fragmentShader:t,side:Dt,blending:un,depthTest:!1,depthWrite:!1})}function Qf(){return Un("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Za}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jf(){return Un("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$a}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ed(){return Un("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qf}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Gr(){return Un("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Hr(){return Un("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function td(e){let n=new WeakMap,t=new WeakMap,i=null;function r(_,m=!1){return _==null?null:m?o(_):a(_)}function a(_){if(_&&_.isTexture){const m=_.mapping;if(m===li||m===ci)if(n.has(_)){const A=n.get(_).texture;return s(A,_.mapping)}else{const A=_.image;if(A&&A.height>0){const D=new Ni(A.height);return D.fromEquirectangularTexture(e,_),n.set(_,D),_.addEventListener("dispose",h),s(D.texture,_.mapping)}else return null}}return _}function o(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const m=_.mapping,A=m===li||m===ci,D=m===jn||m===yn;if(A||D){let p=t.get(_);const u=p!==void 0?p.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==u)return i===null&&(i=new $n(e)),p=A?i.fromEquirectangular(_,p):i.fromCubemap(_,p),p.texture.pmremVersion=_.pmremVersion,t.set(_,p),p.texture;if(p!==void 0)return p.texture;{const M=_.image;return A&&M&&M.height>0||D&&M&&f(M)?(i===null&&(i=new $n(e)),p=A?i.fromEquirectangular(_):i.fromCubemap(_),p.texture.pmremVersion=_.pmremVersion,t.set(_,p),_.addEventListener("dispose",S),p.texture):null}}}return _}function s(_,m){return m===li?_.mapping=jn:m===ci&&(_.mapping=yn),_}function f(_){let m=0;const A=6;for(let D=0;D<A;D++)_[D]!==void 0&&m++;return m===A}function h(_){const m=_.target;m.removeEventListener("dispose",h);const A=n.get(m);A!==void 0&&(n.delete(m),A.dispose())}function S(_){const m=_.target;m.removeEventListener("dispose",S);const A=t.get(m);A!==void 0&&(t.delete(m),A.dispose())}function v(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:v}}function nd(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const r=e.getExtension(i);return n[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&jo("WebGLRenderer: "+i+" extension not supported."),r}}}function id(e,n,t,i){const r={},a=new WeakMap,o=new FinalizationRegistry(A=>delete r[A]);function s(A){f(A.target)}function f(A){A.index!==null&&n.remove(A.index);for(const p in A.attributes)n.remove(A.attributes[p]);A.removeEventListener("dispose",s),delete r[A.id],o.unregister(A);const D=a.get(A);D&&(n.remove(D),a.delete(A)),i.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,t.memory.geometries--}function h(A,D){return r[D.id]!==void 0||(D.addEventListener("dispose",s),r[D.id]=new WeakRef(D),o.register(D,D.id,D),t.memory.geometries++),D}function S(A){const D=A.attributes;for(const p in D)n.update(D[p],e.ARRAY_BUFFER)}function v(A){const D=A.index,p=A.attributes.position;let u=0;if(p===void 0)return;const M=D!==null?D.array.length:p.array.length/3-1,C=p.count>=65535?ms:_s,x=new C(Math.ceil(M/3)*6,1),P=x.array;if(D!==null){const l=D.array;u=D.version;for(let E=0,z=0;E<M;E+=3){const I=l[E+0],O=l[E+1],X=l[E+2];P[z++]=I,P[z++]=O,P[z++]=O,P[z++]=X,P[z++]=X,P[z++]=I}}else{u=p.version;for(let l=0,E=0;l<M;l+=3){const z=l+0,I=l+1,O=l+2;P[E++]=z,P[E++]=I,P[E++]=I,P[E++]=O,P[E++]=O,P[E++]=z}}x.version=u;const R=a.get(A);R&&n.remove(R),a.set(A,x)}function _(A){const D=a.get(A);if(D){const p=A.index;p!==null&&D.version<p.version&&v(A)}else v(A);return a.get(A)}function m(){for(const A in r){const D=r[A].deref();D!==void 0&&f(D)}}return{get:h,update:S,getWireframeAttribute:_,dispose:m}}function rd(e,n,t){let i;function r(v){i=v}let a,o;function s(v){a=v.type,o=v.bytesPerElement}function f(v,_){e.drawElements(i,_,a,v*o),t.update(_,i,1)}function h(v,_,m){m!==0&&(e.drawElementsInstanced(i,_,a,v*o,m),t.update(_,i,m))}function S(v,_,m){if(m===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,a,v,0,m);let D=0;for(let p=0;p<m;p++)D+=_[p];t.update(D,i,1)}this.setMode=r,this.setIndex=s,this.render=f,this.renderInstances=h,this.renderMultiDraw=S}function ad(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,o,s){switch(t.calls++,o){case e.TRIANGLES:t.triangles+=s*(a/3);break;case e.LINES:t.lines+=s*(a/2);break;case e.LINE_STRIP:t.lines+=s*(a-1);break;case e.LINE_LOOP:t.lines+=s*a;break;case e.POINTS:t.points+=s*a;break;default:lt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:r,update:i}}function od(e,n,t){const i=new WeakMap,r=new Lt;function a(o,s,f){const h=o.morphTargetInfluences,S=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,v=S!==void 0?S.length:0;let _=i.get(s);if(_===void 0||_.count!==v){let z=function(){l.dispose(),i.delete(s),s.removeEventListener("dispose",z)};_!==void 0&&_.texture.dispose();const m=s.morphAttributes.position!==void 0,A=s.morphAttributes.normal!==void 0,D=s.morphAttributes.color!==void 0,p=s.morphAttributes.position||[],u=s.morphAttributes.normal||[],M=s.morphAttributes.color||[];let C=0;m===!0&&(C=1),A===!0&&(C=2),D===!0&&(C=3);let x=s.attributes.position.count*C,P=1;x>n.maxTextureSize&&(P=Math.ceil(x/n.maxTextureSize),x=n.maxTextureSize);const R=new Float32Array(x*P*4*v),l=new Na(R,x,P,v);l.type=en,l.needsUpdate=!0;const E=C*4;for(let I=0;I<v;I++){const O=p[I],X=u[I],Y=M[I],w=x*P*4*I;for(let Z=0;Z<O.count;Z++){const j=Z*E;m===!0&&(r.fromBufferAttribute(O,Z),R[w+j+0]=r.x,R[w+j+1]=r.y,R[w+j+2]=r.z,R[w+j+3]=0),A===!0&&(r.fromBufferAttribute(X,Z),R[w+j+4]=r.x,R[w+j+5]=r.y,R[w+j+6]=r.z,R[w+j+7]=0),D===!0&&(r.fromBufferAttribute(Y,Z),R[w+j+8]=r.x,R[w+j+9]=r.y,R[w+j+10]=r.z,R[w+j+11]=Y.itemSize===4?r.w:1)}}_={count:v,texture:l,size:new tt(x,P)},i.set(s,_),s.addEventListener("dispose",z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(e,"morphTexture",o.morphTexture,t);else{let m=0;for(let D=0;D<h.length;D++)m+=h[D];const A=s.morphTargetsRelative?1:1-m;f.getUniforms().setValue(e,"morphTargetBaseInfluence",A),f.getUniforms().setValue(e,"morphTargetInfluences",h)}f.getUniforms().setValue(e,"morphTargetsTexture",_.texture,t),f.getUniforms().setValue(e,"morphTargetsTextureSize",_.size)}return{update:a}}function sd(e,n,t,i,r){let a=new WeakMap;function o(h){const S=r.render.frame,v=h.geometry,_=n.get(h,v);if(a.get(_)!==S&&(n.update(_),a.set(_,S)),h.isInstancedMesh&&(h.hasEventListener("dispose",f)===!1&&h.addEventListener("dispose",f),a.get(h)!==S&&(t.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,e.ARRAY_BUFFER),a.set(h,S))),h.isSkinnedMesh){const m=h.skeleton;a.get(m)!==S&&(m.update(),a.set(m,S))}return _}function s(){a=new WeakMap}function f(h){const S=h.target;S.removeEventListener("dispose",f),i.releaseStatesOfObject(S),t.remove(S.instanceMatrix),S.instanceColor!==null&&t.remove(S.instanceColor)}return{update:o,dispose:s}}const ld={[Ga]:"LINEAR_TONE_MAPPING",[Ba]:"REINHARD_TONE_MAPPING",[Fa]:"CINEON_TONE_MAPPING",[wi]:"ACES_FILMIC_TONE_MAPPING",[Oa]:"AGX_TONE_MAPPING",[Ua]:"NEUTRAL_TONE_MAPPING",[Ia]:"CUSTOM_TONE_MAPPING"};function cd(e,n,t,i,r,a){const o=new zt(n,t,{type:e,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let s=null,f=null,h=null;const S=new Qn;S.setAttribute("position",new qi([-1,3,0,-1,-1,0,3,-1,0],3)),S.setAttribute("uv",new qi([0,2,0,0,2,0],2));const v=new zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new It(S,v),m=new Ea(-1,1,1,-1,0,1);let A=null,D=null,p=!1,u,M=null,C=[],x=!1;this.setSize=function(P,R){o.setSize(P,R),s!==null&&s.setSize(P,R),f!==null&&f.setSize(P,R);for(let l=0;l<C.length;l++){const E=C[l];E.setSize&&E.setSize(P,R)}},this.setEffects=function(P){C=P,x=C.length>0&&C[0].isRenderPass===!0;const R=o.width,l=o.height;C.length>0&&s===null&&(s=new zt(R,l,{type:Zt,depthBuffer:!1,stencilBuffer:!1}),f=new zt(R,l,{type:Zt,depthBuffer:!1,stencilBuffer:!1}));const E=r===!0&&C.some(z=>z.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&h===null&&(h=new Dn(R,l),a===!0&&(h.format=ln,h.type=vn)),o.dispose(),o.depthTexture=E?h:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let z=0;z<C.length;z++){const I=C[z];I.setSize&&I.setSize(R,l),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(h)}},this.begin=function(P,R){if(p||P.toneMapping===jt&&C.length===0)return!1;if(M=R,R!==null){const l=R.width,E=R.height;(o.width!==l||o.height!==E)&&this.setSize(l,E)}return x===!1&&P.setRenderTarget(o),u=P.toneMapping,P.toneMapping=jt,!0},this.hasRenderPass=function(){return x},this.end=function(P,R){P.toneMapping=u,p=!0;let l=o,E=s;for(let z=0;z<C.length;z++){const I=C[z];I.enabled!==!1&&(I.render(P,E,l,R),I.needsSwap!==!1&&(l=E,E=E===s?f:s))}if(A!==P.outputColorSpace||D!==P.toneMapping){A=P.outputColorSpace,D=P.toneMapping,v.defines={},st.getTransfer(A)===at&&(v.defines.SRGB_TRANSFER="");const z=ld[D];z&&(v.defines[z]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=l.texture,P.setRenderTarget(M),P.render(_,m),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),f!==null&&f.dispose(),S.dispose(),v.dispose()}}const Qa=new xi,Ja=new Dn(1,1),eo=new Sa(1),to=new Na,no=new Ts,io=new Pa,Vr=[],kr=[],Wr=new Float32Array(16),zr=new Float32Array(9),Xr=new Float32Array(4);function Sn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const r=n*t;let a=Vr[r];if(a===void 0&&(a=new Float32Array(r),Vr[r]=a),n!==0){i.toArray(a,0);for(let o=1,s=0;o!==n;++o)s+=t,e[o].toArray(a,s)}return a}function _t(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function gt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Jn(e,n){let t=kr[n];t===void 0&&(t=new Int32Array(n),kr[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function fd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function dd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(_t(t,n))return;e.uniform2fv(this.addr,n),gt(t,n)}}function ud(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(_t(t,n))return;e.uniform3fv(this.addr,n),gt(t,n)}}function hd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(_t(t,n))return;e.uniform4fv(this.addr,n),gt(t,n)}}function pd(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(_t(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),gt(t,n)}else{if(_t(t,i))return;Xr.set(i),e.uniformMatrix2fv(this.addr,!1,Xr),gt(t,i)}}function md(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(_t(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),gt(t,n)}else{if(_t(t,i))return;zr.set(i),e.uniformMatrix3fv(this.addr,!1,zr),gt(t,i)}}function _d(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(_t(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),gt(t,n)}else{if(_t(t,i))return;Wr.set(i),e.uniformMatrix4fv(this.addr,!1,Wr),gt(t,i)}}function gd(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function vd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(_t(t,n))return;e.uniform2iv(this.addr,n),gt(t,n)}}function Sd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(_t(t,n))return;e.uniform3iv(this.addr,n),gt(t,n)}}function Ed(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(_t(t,n))return;e.uniform4iv(this.addr,n),gt(t,n)}}function Md(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function xd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(_t(t,n))return;e.uniform2uiv(this.addr,n),gt(t,n)}}function Td(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(_t(t,n))return;e.uniform3uiv(this.addr,n),gt(t,n)}}function Rd(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(_t(t,n))return;e.uniform4uiv(this.addr,n),gt(t,n)}}function ei(e){return e.version===0&&(e.compareFunction=va,e.needsUpdate=!0),e}function Ad(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_2D_SHADOW?a=ei(Ja):a=Qa,t.setTexture2D(n||a,r)}function bd(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(n||no,r)}function Cd(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=ei(eo):a=io,t.setTextureCube(n||a,r)}function Ld(e,n,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(n||to,r)}function Pd(e){switch(e){case 5126:return fd;case 35664:return dd;case 35665:return ud;case 35666:return hd;case 35674:return pd;case 35675:return md;case 35676:return _d;case 5124:case 35670:return gd;case 35667:case 35671:return vd;case 35668:case 35672:return Sd;case 35669:case 35673:return Ed;case 5125:return Md;case 36294:return xd;case 36295:return Td;case 36296:return Rd;case 35678:case 36198:case 36298:case 36306:case 35682:return Ad;case 35679:case 36299:case 36307:return bd;case 35680:case 36300:case 36308:case 36293:return Cd;case 36289:case 36303:case 36311:case 36292:return Ld}}function wd(e,n){e.uniform1fv(this.addr,n)}function Dd(e,n){const t=Sn(n,this.size,2);e.uniform2fv(this.addr,t)}function Nd(e,n){const t=Sn(n,this.size,3);e.uniform3fv(this.addr,t)}function yd(e,n){const t=Sn(n,this.size,4);e.uniform4fv(this.addr,t)}function Id(e,n){const t=Sn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function Ud(e,n){const t=Sn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function Od(e,n){const t=Sn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function Fd(e,n){e.uniform1iv(this.addr,n)}function Bd(e,n){e.uniform2iv(this.addr,n)}function Gd(e,n){e.uniform3iv(this.addr,n)}function Hd(e,n){e.uniform4iv(this.addr,n)}function Vd(e,n){e.uniform1uiv(this.addr,n)}function kd(e,n){e.uniform2uiv(this.addr,n)}function Wd(e,n){e.uniform3uiv(this.addr,n)}function zd(e,n){e.uniform4uiv(this.addr,n)}function Xd(e,n,t){const i=this.cache,r=n.length,a=Jn(t,r);_t(i,a)||(e.uniform1iv(this.addr,a),gt(i,a));let o;this.type===e.SAMPLER_2D_SHADOW?o=ei(Ja):o=Qa;for(let s=0;s!==r;++s)t.setTexture2D(n[s]||o,a[s])}function Kd(e,n,t){const i=this.cache,r=n.length,a=Jn(t,r);_t(i,a)||(e.uniform1iv(this.addr,a),gt(i,a));for(let o=0;o!==r;++o)t.setTexture3D(n[o]||no,a[o])}function Yd(e,n,t){const i=this.cache,r=n.length,a=Jn(t,r);_t(i,a)||(e.uniform1iv(this.addr,a),gt(i,a));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=ei(eo):o=io;for(let s=0;s!==r;++s)t.setTextureCube(n[s]||o,a[s])}function qd(e,n,t){const i=this.cache,r=n.length,a=Jn(t,r);_t(i,a)||(e.uniform1iv(this.addr,a),gt(i,a));for(let o=0;o!==r;++o)t.setTexture2DArray(n[o]||to,a[o])}function jd(e){switch(e){case 5126:return wd;case 35664:return Dd;case 35665:return Nd;case 35666:return yd;case 35674:return Id;case 35675:return Ud;case 35676:return Od;case 5124:case 35670:return Fd;case 35667:case 35671:return Bd;case 35668:case 35672:return Gd;case 35669:case 35673:return Hd;case 5125:return Vd;case 36294:return kd;case 36295:return Wd;case 36296:return zd;case 35678:case 36198:case 36298:case 36306:case 35682:return Xd;case 35679:case 36299:case 36307:return Kd;case 35680:case 36300:case 36308:case 36293:return Yd;case 36289:case 36303:case 36311:case 36292:return qd}}class Zd{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Pd(t.type)}}class $d{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jd(t.type)}}class Qd{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const r=this.seq;for(let a=0,o=r.length;a!==o;++a){const s=r[a];s.setValue(n,t[s.id],i)}}}const di=/(\w+)(\])?(\[|\.)?/g;function Kr(e,n){e.seq.push(n),e.map[n.id]=n}function Jd(e,n,t){const i=e.name,r=i.length;for(di.lastIndex=0;;){const a=di.exec(i),o=di.lastIndex;let s=a[1];const f=a[2]==="]",h=a[3];if(f&&(s=s|0),h===void 0||h==="["&&o+2===r){Kr(t,h===void 0?new Zd(s,e,n):new $d(s,e,n));break}else{let v=t.map[s];v===void 0&&(v=new Qd(s),Kr(t,v)),t=v}}}class Xn{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=n.getActiveUniform(t,o),f=n.getUniformLocation(t,s.name);Jd(s,f,this)}const r=[],a=[];for(const o of this.seq)o.type===n.SAMPLER_2D_SHADOW||o.type===n.SAMPLER_CUBE_SHADOW||o.type===n.SAMPLER_2D_ARRAY_SHADOW?r.push(o):a.push(o);r.length>0&&(this.seq=r.concat(a))}setValue(n,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(n,i,r)}setOptional(n,t,i){const r=t[i];r!==void 0&&this.setValue(n,i,r)}static upload(n,t,i,r){for(let a=0,o=t.length;a!==o;++a){const s=t[a],f=i[s.id];f.needsUpdate!==!1&&s.setValue(n,f.value,r)}}static seqWithValue(n,t){const i=[];for(let r=0,a=n.length;r!==a;++r){const o=n[r];o.id in t&&i.push(o)}return i}}function Yr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const eu=37297;let tu=0;function nu(e,n){const t=e.split(`
`),i=[],r=Math.max(n-6,0),a=Math.min(n+6,t.length);for(let o=r;o<a;o++){const s=o+1;i.push(`${s===n?">":" "} ${s}: ${t[o]}`)}return i.join(`
`)}const qr=new ze;function iu(e){st._getMatrix(qr,st.workingColorSpace,e);const n=`mat3( ${qr.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(e)){case ya:return[n,"LinearTransferOETF"];case at:return[n,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function jr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),a=(e.getShaderInfoLog(n)||"").trim();if(i&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const s=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+nu(e.getShaderSource(n),s)}else return a}function ru(e,n){const t=iu(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const au={[Ga]:"Linear",[Ba]:"Reinhard",[Fa]:"Cineon",[wi]:"ACESFilmic",[Oa]:"AgX",[Ua]:"Neutral",[Ia]:"Custom"};function ou(e,n){const t=au[n];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Gn=new ve;function su(){st.getLuminanceCoefficients(Gn);const e=Gn.x.toFixed(4),n=Gn.y.toFixed(4),t=Gn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cn).join(`
`)}function cu(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function fu(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=e.getActiveAttrib(n,r),o=a.name;let s=1;a.type===e.FLOAT_MAT2&&(s=2),a.type===e.FLOAT_MAT3&&(s=3),a.type===e.FLOAT_MAT4&&(s=4),t[o]={type:a.type,location:e.getAttribLocation(n,o),locationSize:s}}return t}function Cn(e){return e!==""}function Zr(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function $r(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const du=/^[ \t]*#include +<([\w\d./]+)>/gm;function bi(e){return e.replace(du,uu)}function uu(e,n){const t=Be[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return bi(t)}const hu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qr(e){return e.replace(hu,pu)}function pu(e,n,t,i){let r="";for(let a=parseInt(n);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Jr(e){let n=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const mu={[Ln]:"SHADOWMAP_TYPE_PCF",[An]:"SHADOWMAP_TYPE_VSM"};function _u(e){return mu[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const gu={[yn]:"ENVMAP_MODE_REFRACTION"};function vu(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":gu[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Su={[xs]:"ENVMAP_BLENDING_MULTIPLY",[Ms]:"ENVMAP_BLENDING_MIX",[Es]:"ENVMAP_BLENDING_ADD"};function Eu(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Su[e.combine]||"ENVMAP_BLENDING_NONE"}function Mu(e,n,t,i){const r=e.getContext(),a=t.defines;let o=t.vertexShader,s=t.fragmentShader;const f=_u(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",S=vu(t),v=Eu(t),_=lu(t),m=cu(a),A=r.createProgram();let D,p,u=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(D=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Cn).join(`
`),D.length>0&&(D+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Cn).join(`
`),p.length>0&&(p+=`
`)):(D=[Jr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+S:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cn).join(`
`),p=[Jr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+S:"",t.envMap?"#define "+v:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jt?"#define TONE_MAPPING":"",t.toneMapping!==jt?Be.tonemapping_pars_fragment:"",t.toneMapping!==jt?ou("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,ru("linearToOutputTexel",t.outputColorSpace),su(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cn).join(`
`)),o=bi(o),o=Zr(o,t),o=$r(o,t),s=bi(s),s=Zr(s,t),s=$r(s,t),o=Qr(o),s=Qr(s),t.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,D=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,p=["#define varying in",t.glslVersion===Dr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=u+D+o,C=u+p+s,x=Yr(r,r.VERTEX_SHADER,M),P=Yr(r,r.FRAGMENT_SHADER,C);r.attachShader(A,x),r.attachShader(A,P),t.index0AttributeName!==void 0?r.bindAttribLocation(A,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(A,0,"position"),r.linkProgram(A);function R(I){if(e.debug.checkShaderErrors){const O=r.getProgramInfoLog(A)||"",X=r.getShaderInfoLog(x)||"",Y=r.getShaderInfoLog(P)||"",w=O.trim(),Z=X.trim(),j=Y.trim();let G=!0,fe=!0;if(r.getProgramParameter(A,r.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,A,x,P);else{const q=jr(r,x,"vertex"),$=jr(r,P,"fragment");lt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(A,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+w+`
`+q+`
`+$)}else w!==""?et("WebGLProgram: Program Info Log:",w):(Z===""||j==="")&&(fe=!1);fe&&(I.diagnostics={runnable:G,programLog:w,vertexShader:{log:Z,prefix:D},fragmentShader:{log:j,prefix:p}})}r.deleteShader(x),r.deleteShader(P),l=new Xn(r,A),E=fu(r,A)}let l;this.getUniforms=function(){return l===void 0&&R(this),l};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(A,eu)),z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(A),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tu++,this.cacheKey=n,this.usedTimes=1,this.program=A,this.vertexShader=x,this.fragmentShader=P,this}let xu=0;class Tu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const r=this._getShaderCacheForMaterial(n);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new Ru(n),t.set(n,i)),i}}class Ru{constructor(n){this.id=xu++,this.code=n,this.usedTimes=0}}function Au(e){return e===gn||e===Ei||e===Mi}function bu(e,n,t,i,r,a){const o=new gs,s=new Tu,f=new Set,h=[],S=new Map,v=i.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(l){return f.add(l),l===0?"uv":`uv${l}`}function A(l,E,z,I,O,X){const Y=I.fog,w=O.geometry,Z=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?I.environment:null,j=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap,G=n.get(l.envMap||Z,j),fe=_[l.type];let q=i.precision;l.precision!==null&&(q=i.getMaxPrecision(l.precision),q!==l.precision&&et("WebGLProgram.getParameters:",l.precision,"not supported, using",q,"instead."));const $=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,te=$!==void 0?$.length:0;let Ce=0;w.morphAttributes.position!==void 0&&(Ce=1),w.morphAttributes.normal!==void 0&&(Ce=2),w.morphAttributes.color!==void 0&&(Ce=3);let Ue,k,_e,xe;if(fe){const de=Vt[fe];Ue=de.vertexShader,k=de.fragmentShader}else{Ue=l.vertexShader,k=l.fragmentShader;const de=s.getVertexShaderStage(l),Je=s.getFragmentShaderStage(l);s.update(l,de,Je),_e=de.id,xe=Je.id}const Pe=e.getRenderTarget(),ge=e.state.buffers.depth.getReversed(),Oe=O.isInstancedMesh===!0,vt=O.isBatchedMesh===!0,De=!!l.map,$e=!!l.matcap,Qe=!!G,He=Qe&&G.isPMREMTexture===!0,ht=!!l.aoMap,ut=!!l.lightMap,Te=!!l.bumpMap&&l.wireframe===!1,he=!!l.normalMap,me=!!l.displacementMap,be=!!l.emissiveMap,Ze=!!l.metalnessMap,it=!!l.roughnessMap,ot=l.anisotropy>0,L=l.clearcoat>0,Mt=l.diffuseRoughness>0,Xe=l.dispersion>0,Ve=l.retroreflectivity>0,ne=l.iridescence>0,ct=l.sheen>0,we=l.transmission>0,Ne=ot&&!!l.anisotropyMap,g=L&&!!l.clearcoatMap,c=L&&!!l.clearcoatNormalMap,y=L&&!!l.clearcoatRoughnessMap,Q=Mt&&!!l.diffuseRoughnessMap,K=ne&&!!l.iridescenceMap,ie=ne&&!!l.iridescenceThicknessMap,le=ct&&!!l.sheenColorMap,H=ct&&!!l.sheenRoughnessMap,V=!!l.specularMap,ae=!!l.specularColorMap,T=!!l.specularIntensityMap,W=we&&!!l.transmissionMap,B=we&&!!l.thicknessMap,oe=!!l.gradientMap,ee=!!l.alphaMap,re=l.alphaTest>0,Ae=!!l.alphaHash,Fe=!!l.extensions;let J=jt;l.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(J=e.toneMapping);const Le=He?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ie={shaderID:fe,shaderType:l.type,shaderName:l.name,vertexShader:Ue,fragmentShader:k,defines:l.defines,customVertexShaderID:_e,customFragmentShaderID:xe,isRawShaderMaterial:l.isRawShaderMaterial===!0,glslVersion:l.glslVersion,precision:q,batching:vt,batchingColor:vt&&O._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&O.instanceColor!==null,instancingMorph:Oe&&O.morphTexture!==null,outputColorSpace:Pe===null?e.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!l.alphaToCoverage,map:De,matcap:$e,envMap:Qe,envMapMode:Qe&&G.mapping,envMapPMREM:He,envMapMaxLod:He?Le.length-1:null,envMapSize:He?Le[0].width:null,aoMap:ht,lightMap:ut,bumpMap:Te,normalMap:he,displacementMap:me,emissiveMap:be,normalMapObjectSpace:he&&l.normalMapType===ss,normalMapTangentSpace:he&&l.normalMapType===Ji,packedNormalMap:he&&l.normalMapType===Ji&&Au(l.normalMap.format),metalnessMap:Ze,roughnessMap:it,anisotropy:ot,anisotropyMap:Ne,clearcoat:L,clearcoatMap:g,clearcoatNormalMap:c,clearcoatRoughnessMap:y,diffuseRoughness:Mt,diffuseRoughnessMap:Q,dispersion:Xe,retroreflection:Ve,iridescence:ne,iridescenceMap:K,iridescenceThicknessMap:ie,sheen:ct,sheenColorMap:le,sheenRoughnessMap:H,specularMap:V,specularColorMap:ae,specularIntensityMap:T,transmission:we,transmissionMap:W,thicknessMap:B,gradientMap:oe,opaque:l.transparent===!1&&l.blending===Wn&&l.alphaToCoverage===!1,alphaMap:ee,alphaTest:re,alphaHash:Ae,combine:l.combine,mapUv:De&&m(l.map.channel),aoMapUv:ht&&m(l.aoMap.channel),lightMapUv:ut&&m(l.lightMap.channel),bumpMapUv:Te&&m(l.bumpMap.channel),normalMapUv:he&&m(l.normalMap.channel),displacementMapUv:me&&m(l.displacementMap.channel),emissiveMapUv:be&&m(l.emissiveMap.channel),metalnessMapUv:Ze&&m(l.metalnessMap.channel),roughnessMapUv:it&&m(l.roughnessMap.channel),anisotropyMapUv:Ne&&m(l.anisotropyMap.channel),clearcoatMapUv:g&&m(l.clearcoatMap.channel),clearcoatNormalMapUv:c&&m(l.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:y&&m(l.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&m(l.diffuseRoughnessMap.channel),iridescenceMapUv:K&&m(l.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&m(l.iridescenceThicknessMap.channel),sheenColorMapUv:le&&m(l.sheenColorMap.channel),sheenRoughnessMapUv:H&&m(l.sheenRoughnessMap.channel),specularMapUv:V&&m(l.specularMap.channel),specularColorMapUv:ae&&m(l.specularColorMap.channel),specularIntensityMapUv:T&&m(l.specularIntensityMap.channel),transmissionMapUv:W&&m(l.transmissionMap.channel),thicknessMapUv:B&&m(l.thicknessMap.channel),alphaMapUv:ee&&m(l.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(he||ot),vertexNormals:!!w.attributes.normal,vertexColors:l.vertexColors,vertexAlphas:l.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!w.attributes.uv&&(De||ee),fog:!!Y,useFog:l.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:l.wireframe===!1&&(l.flatShading===!0||w.attributes.normal===void 0&&he===!1&&(l.isMeshLambertMaterial||l.isMeshPhongMaterial||l.isMeshStandardMaterial||l.isMeshPhysicalMaterial)),sizeAttenuation:l.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:ge,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Ce,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:X.filter(de=>de.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:l.dithering,shadowMapEnabled:e.shadowMap.enabled&&z.length>0,shadowMapType:e.shadowMap.type,toneMapping:J,decodeVideoTexture:De&&l.map.isVideoTexture===!0&&st.getTransfer(l.map.colorSpace)===at,decodeVideoTextureEmissive:be&&l.emissiveMap.isVideoTexture===!0&&st.getTransfer(l.emissiveMap.colorSpace)===at,premultipliedAlpha:l.premultipliedAlpha,doubleSided:l.side===Wt,flipSided:l.side===Dt,useDepthPacking:l.depthPacking>=0,depthPacking:l.depthPacking||0,index0AttributeName:l.index0AttributeName,extensionClipCullDistance:Fe&&l.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&l.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:l.customProgramCacheKey()};return Ie.vertexUv1s=f.has(1),Ie.vertexUv2s=f.has(2),Ie.vertexUv3s=f.has(3),f.clear(),Ie}function D(l){const E=[];if(l.shaderID?E.push(l.shaderID):(E.push(l.customVertexShaderID),E.push(l.customFragmentShaderID)),l.defines!==void 0)for(const z in l.defines)E.push(z),E.push(l.defines[z]);return l.isRawShaderMaterial===!1&&(p(E,l),u(E,l),E.push(e.outputColorSpace)),E.push(l.customProgramCacheKey),E.join()}function p(l,E){l.push(E.precision),l.push(E.outputColorSpace),l.push(E.envMapMode),l.push(E.envMapPMREM),l.push(E.envMapMaxLod),l.push(E.envMapSize),l.push(E.mapUv),l.push(E.alphaMapUv),l.push(E.lightMapUv),l.push(E.aoMapUv),l.push(E.bumpMapUv),l.push(E.normalMapUv),l.push(E.displacementMapUv),l.push(E.emissiveMapUv),l.push(E.metalnessMapUv),l.push(E.roughnessMapUv),l.push(E.anisotropyMapUv),l.push(E.clearcoatMapUv),l.push(E.clearcoatNormalMapUv),l.push(E.clearcoatRoughnessMapUv),l.push(E.diffuseRoughnessMapUv),l.push(E.iridescenceMapUv),l.push(E.iridescenceThicknessMapUv),l.push(E.sheenColorMapUv),l.push(E.sheenRoughnessMapUv),l.push(E.specularMapUv),l.push(E.specularColorMapUv),l.push(E.specularIntensityMapUv),l.push(E.transmissionMapUv),l.push(E.thicknessMapUv),l.push(E.combine),l.push(E.fogExp2),l.push(E.sizeAttenuation),l.push(E.morphTargetsCount),l.push(E.numSunLights),l.push(E.numDirLights),l.push(E.numPointLights),l.push(E.numSpotLights),l.push(E.numSpotLightMaps),l.push(E.numHemiLights),l.push(E.numRectAreaLights),l.push(E.numSunLightShadows),l.push(E.numDirLightShadows),l.push(E.numPointLightShadows),l.push(E.numSpotLightShadows),l.push(E.numSpotLightShadowsWithMaps),l.push(E.numLightProbes),l.push(E.numLightProbeGrids),l.push(E.shadowMapType),l.push(E.toneMapping),l.push(E.numClippingPlanes),l.push(E.numClipIntersection),l.push(E.depthPacking)}function u(l,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),l.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),l.push(o.mask)}function M(l){const E=_[l.type];let z;if(E){const I=Vt[E];z=os.clone(I.uniforms)}else z=l.uniforms;return z}function C(l,E){let z=S.get(E);return z!==void 0?++z.usedTimes:(z=new Mu(e,E,l,r),h.push(z),S.set(E,z)),z}function x(l){if(--l.usedTimes===0){const E=h.indexOf(l);h[E]=h[h.length-1],h.pop(),S.delete(l.cacheKey),l.destroy()}}function P(l){s.remove(l)}function R(){s.dispose()}return{getParameters:A,getProgramCacheKey:D,getUniforms:M,acquireProgram:C,releaseProgram:x,releaseShaderCache:P,programs:h,dispose:R}}function Cu(){let e=new WeakMap;function n(o){return e.has(o)}function t(o){let s=e.get(o);return s===void 0&&(s={},e.set(o,s)),s}function i(o){e.delete(o)}function r(o,s,f){e.get(o)[s]=f}function a(){e=new WeakMap}return{has:n,get:t,remove:i,update:r,dispose:a}}function Lu(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function ea(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function ta(){const e=[];let n=0;const t=[],i=[],r=[];function a(){n=0,t.length=0,i.length=0,r.length=0}function o(_){let m=0;return _.isInstancedMesh&&(m+=2),_.isSkinnedMesh&&(m+=1),m}function s(_,m,A,D,p,u){let M=e[n];return M===void 0?(M={id:_.id,object:_,geometry:m,material:A,materialVariant:o(_),groupOrder:D,renderOrder:_.renderOrder,z:p,group:u},e[n]=M):(M.id=_.id,M.object=_,M.geometry=m,M.material=A,M.materialVariant=o(_),M.groupOrder=D,M.renderOrder=_.renderOrder,M.z=p,M.group=u),n++,M}function f(_,m,A,D,p,u,M){M.reversedDepth===!0&&(p=-p);const C=s(_,m,A,D,p,u);A.transmission>0?i.push(C):A.transparent===!0?r.push(C):t.push(C)}function h(_,m,A,D,p,u){const M=s(_,m,A,D,p,u);A.transmission>0?i.unshift(M):A.transparent===!0?r.unshift(M):t.unshift(M)}function S(_,m){t.length>1&&t.sort(_||Lu),i.length>1&&i.sort(m||ea),r.length>1&&r.sort(m||ea)}function v(){for(let _=n,m=e.length;_<m;_++){const A=e[_];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:f,unshift:h,finish:v,sort:S}}function Pu(){let e=new WeakMap;function n(i,r){const a=e.get(i);let o;return a===void 0?(o=new ta,e.set(i,[o])):r>=a.length?(o=new ta,a.push(o)):o=a[r],o}function t(){e=new WeakMap}return{get:n,dispose:t}}function wu(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new ve,color:new Ye};break;case"SpotLight":t={position:new ve,direction:new ve,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ve,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ve,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new ve,halfWidth:new ve,halfHeight:new ve};break}return e[n.id]=t,t}}}function Du(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Nu=0;function yu(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function Iu(e){const n=new wu,t=Du(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new ve);const r=new ve,a=new Ft,o=new Ft;function s(h){let S=0,v=0,_=0;for(let X=0;X<9;X++)i.probe[X].set(0,0,0);let m=0,A=0,D=0,p=0,u=0,M=0,C=0,x=0,P=0,R=0,l=0,E=0,z=0,I=0;h.sort(yu);for(let X=0,Y=h.length;X<Y;X++){const w=h[X],Z=w.color,j=w.intensity,G=w.distance;let fe=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===gn?fe=w.shadow.map.texture:fe=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)S+=Z.r*j,v+=Z.g*j,_+=Z.b*j;else if(w.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(w.sh.coefficients[q],j);I++}else if(w.isSunLight){const q=n.get(w);if(q.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const $=w.shadow,te=t.get(w);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[A]=te,i.sunShadowMap[A]=fe;const Ce=$.getViewportCount();for(let Ue=0;Ue<Ce;Ue++)i.sunShadowMatrix[D+Ue]=$.getMatrix(Ue),i.sunShadowCascade[D+Ue]=$._cascadeData[Ue];D+=Ce,A++}i.sun[m]=q,m++}else if(w.isDirectionalLight){const q=n.get(w);if(q.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const $=w.shadow,te=t.get(w);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,i.directionalShadow[p]=te,i.directionalShadowMap[p]=fe,i.directionalShadowMatrix[p]=w.shadow.matrix,P++}i.directional[p]=q,p++}else if(w.isSpotLight){const q=n.get(w);q.position.setFromMatrixPosition(w.matrixWorld),q.color.copy(Z).multiplyScalar(j),q.distance=G,q.coneCos=Math.cos(w.angle),q.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),q.decay=w.decay,i.spot[M]=q;const $=w.shadow;if(w.map&&(i.spotLightMap[E]=w.map,E++,$.updateMatrices(w),w.castShadow&&z++),i.spotLightMatrix[M]=$.matrix,w.castShadow){const te=t.get(w);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,i.spotShadow[M]=te,i.spotShadowMap[M]=fe,l++}M++}else if(w.isRectAreaLight){const q=n.get(w);q.color.copy(Z).multiplyScalar(j),q.halfWidth.set(w.width*.5,0,0),q.halfHeight.set(0,w.height*.5,0),i.rectArea[C]=q,C++}else if(w.isPointLight){const q=n.get(w);if(q.color.copy(w.color).multiplyScalar(w.intensity),q.distance=w.distance,q.decay=w.decay,w.castShadow){const $=w.shadow,te=t.get(w);te.shadowIntensity=$.intensity,te.shadowBias=$.bias,te.shadowNormalBias=$.normalBias,te.shadowRadius=$.radius,te.shadowMapSize=$.mapSize,te.shadowCameraNear=$.camera.near,te.shadowCameraFar=$.camera.far,i.pointShadow[u]=te,i.pointShadowMap[u]=fe,i.pointShadowMatrix[u]=w.shadow.matrix,R++}i.point[u]=q,u++}else if(w.isHemisphereLight){const q=n.get(w);q.skyColor.copy(w.color).multiplyScalar(j),q.groundColor.copy(w.groundColor).multiplyScalar(j),i.hemi[x]=q,x++}}C>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=S,i.ambient[1]=v,i.ambient[2]=_;const O=i.hash;(O.sunLength!==m||O.directionalLength!==p||O.pointLength!==u||O.spotLength!==M||O.rectAreaLength!==C||O.hemiLength!==x||O.numSunShadows!==A||O.numDirectionalShadows!==P||O.numPointShadows!==R||O.numSpotShadows!==l||O.numSpotMaps!==E||O.numLightProbes!==I)&&(i.sun.length=m,i.directional.length=p,i.spot.length=M,i.rectArea.length=C,i.point.length=u,i.hemi.length=x,i.sunShadow.length=A,i.sunShadowMap.length=A,i.sunShadowMatrix.length=D,i.sunShadowCascade.length=D,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=l,i.spotShadowMap.length=l,i.spotLightMatrix.length=l+E-z,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=I,O.sunLength=m,O.directionalLength=p,O.pointLength=u,O.spotLength=M,O.rectAreaLength=C,O.hemiLength=x,O.numSunShadows=A,O.numDirectionalShadows=P,O.numPointShadows=R,O.numSpotShadows=l,O.numSpotMaps=E,O.numLightProbes=I,i.version=Nu++)}function f(h,S){let v=0,_=0,m=0,A=0,D=0,p=0;const u=S.matrixWorldInverse;for(let M=0,C=h.length;M<C;M++){const x=h[M];if(x.isSunLight){const P=i.sun[v];P.direction.setFromMatrixPosition(x.matrixWorld),P.direction.transformDirection(u),v++}else if(x.isDirectionalLight){const P=i.directional[_];P.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(u),_++}else if(x.isSpotLight){const P=i.spot[A];P.position.setFromMatrixPosition(x.matrixWorld),P.position.applyMatrix4(u),P.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(u),A++}else if(x.isRectAreaLight){const P=i.rectArea[D];P.position.setFromMatrixPosition(x.matrixWorld),P.position.applyMatrix4(u),o.identity(),a.copy(x.matrixWorld),a.premultiply(u),o.extractRotation(a),P.halfWidth.set(x.width*.5,0,0),P.halfHeight.set(0,x.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),D++}else if(x.isPointLight){const P=i.point[m];P.position.setFromMatrixPosition(x.matrixWorld),P.position.applyMatrix4(u),m++}else if(x.isHemisphereLight){const P=i.hemi[p];P.direction.setFromMatrixPosition(x.matrixWorld),P.direction.transformDirection(u),p++}}}return{setup:s,setupView:f,state:i}}function na(e){const n=new Iu(e),t=[],i=[],r=[];function a(v){S.camera=v,t.length=0,i.length=0,r.length=0}function o(v){v.isLightProbeGrid?r.push(v):t.push(v)}function s(v){i.push(v)}function f(){n.setup(t),r.sort((v,_)=>v.priority-_.priority||v.id-_.id)}function h(v){n.setupView(t,v)}const S={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:S,setupLights:f,setupLightsView:h,pushLight:o,pushShadow:s}}function Uu(e){let n=new WeakMap;function t(r,a=0){const o=n.get(r);let s;return o===void 0?(s=new na(e),n.set(r,[s])):a>=o.length?(s=new na(e),o.push(s)):s=o[a],s}function i(){n=new WeakMap}return{get:t,dispose:i}}const Ou=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fu=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Bu=[new ve(1,0,0),new ve(-1,0,0),new ve(0,1,0),new ve(0,-1,0),new ve(0,0,1),new ve(0,0,-1)],Gu=[new ve(0,-1,0),new ve(0,-1,0),new ve(0,0,1),new ve(0,0,-1),new ve(0,-1,0),new ve(0,-1,0)],ia=new Ft,xn=new ve,ui=new ve;function Hu(e,n,t){let i=new ha;const r=new tt,a=new tt,o=new Lt,s=new Vo,f=new ko,h={},S=t.maxTextureSize,v={[mn]:Dt,[Dt]:mn,[Wt]:Wt},_=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Ou,fragmentShader:Fu}),m=_.clone();m.defines.HORIZONTAL_PASS=1;const A=new Qn;A.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new It(A,_),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ln;let u=this.type;this.render=function(R,l,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;this.type===Wo&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ln);const z=e.getRenderTarget(),I=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),X=e.state;X.setBlending(un),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const Y=u!==this.type;Y&&l.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(Z=>Z.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,Z=R.length;w<Z;w++){const j=R[w],G=j.shadow;if(G===void 0){et("WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const fe=G.getFrameExtents();r.multiply(fe),a.copy(G.mapSize),(r.x>S||r.y>S)&&(r.x>S&&(a.x=Math.floor(S/fe.x),r.x=a.x*fe.x,G.mapSize.x=a.x),r.y>S&&(a.y=Math.floor(S/fe.y),r.y=a.y*fe.y,G.mapSize.y=a.y));const q=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||Y===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===An){if(j.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new zt(r.x,r.y,{format:gn,type:Zt,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),G.map.texture.name=j.name+".shadowMap",G.map.depthTexture=new Dn(r.x,r.y,en),G.map.depthTexture.name=j.name+".shadowMapDepth",G.map.depthTexture.format=Nn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=qt,G.map.depthTexture.magFilter=qt}else j.isPointLight?(G.map=new Ni(r.x),G.map.depthTexture=new Sa(r.x,cn)):(G.map=new zt(r.x,r.y),G.map.depthTexture=new Dn(r.x,r.y,cn)),G.map.depthTexture.name=j.name+".shadowMap",G.map.depthTexture.format=Nn,this.type===Ln?(G.map.depthTexture.compareFunction=q?_a:ga,G.map.depthTexture.minFilter=Pt,G.map.depthTexture.magFilter=Pt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=qt,G.map.depthTexture.magFilter=qt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);const $=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();j.isPointLight!==!0&&G.updateMatrices(j,E);const te=G.camera.layers.mask&4294967294?G.camera.layers:E.layers;for(let Ce=0;Ce<$;Ce++){const Ue=G.getCamera(Ce);if(j.isPointLight){const k=G.camera,_e=G.matrix,xe=j.distance||k.far;xe!==k.far&&(k.far=xe,k.updateProjectionMatrix()),xn.setFromMatrixPosition(j.matrixWorld),k.position.copy(xn),ui.copy(k.position),ui.add(Bu[Ce]),k.up.copy(Gu[Ce]),k.lookAt(ui),k.updateMatrixWorld(),_e.makeTranslation(-xn.x,-xn.y,-xn.z),ia.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),G._frustum.setFromProjectionMatrix(ia,k.coordinateSystem,k.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,Ce),e.clear();else{Ce===0&&(e.setRenderTarget(G.map),e.clear());const k=G.getViewport(Ce);o.set(a.x*k.x,a.y*k.y,a.x*k.z,a.y*k.w),X.viewport(o)}i=G.getFrustum(Ce),x(l,E,Ue,j,te,this.type)}G.isPointLightShadow!==!0&&this.type===An&&M(G,E),G.needsUpdate=!1}u=this.type,p.needsUpdate=!1,e.setRenderTarget(z,I,O)};function M(R,l){const E=n.update(D);_.defines.VSM_SAMPLES!==R.blurSamples&&(_.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,_.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null?R.mapPass=new zt(r.x,r.y,{format:gn,type:Zt}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),_.uniforms.shadow_pass.value=R.map.depthTexture,_.uniforms.resolution.value.set(R.map.width,R.map.height),_.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(l,null,E,_,D,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value.set(R.map.width,R.map.height),m.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(l,null,E,m,D,null)}function C(R,l,E,z){let I=null;const O=E.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(O!==void 0)I=O;else if(I=E.isPointLight===!0?f:s,e.localClippingEnabled&&l.clipShadows===!0&&Array.isArray(l.clippingPlanes)&&l.clippingPlanes.length!==0||l.displacementMap&&l.displacementScale!==0||l.alphaMap&&l.alphaTest>0||l.map&&l.alphaTest>0||l.alphaToCoverage===!0){const X=I.uuid,Y=l.uuid;let w=h[X];w===void 0&&(w={},h[X]=w);let Z=w[Y];Z===void 0&&(Z=I.clone(),w[Y]=Z,l.addEventListener("dispose",P)),I=Z}if(I.visible=l.visible,I.wireframe=l.wireframe,z===An?I.side=l.shadowSide!==null?l.shadowSide:l.side:I.side=l.shadowSide!==null?l.shadowSide:v[l.side],I.alphaMap=l.alphaMap,I.alphaTest=l.alphaToCoverage===!0?.5:l.alphaTest,I.map=l.map,I.clipShadows=l.clipShadows,I.clippingPlanes=l.clippingPlanes,I.clipIntersection=l.clipIntersection,I.displacementMap=l.displacementMap,I.displacementScale=l.displacementScale,I.displacementBias=l.displacementBias,I.wireframeLinewidth=l.wireframeLinewidth,I.linewidth=l.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const X=e.properties.get(I);X.light=E}return I}function x(R,l,E,z,I,O){if(R.visible===!1)return;if(R.layers.test(I)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&O===An)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,R.matrixWorld);const w=n.update(R),Z=R.material;if(Array.isArray(Z)){const j=w.groups;for(let G=0,fe=j.length;G<fe;G++){const q=j[G],$=Z[q.materialIndex];if($&&$.visible){const te=C(R,$,z,O);R.onBeforeShadow(e,R,l,E,w,te,q),e.renderBufferDirect(E,null,w,te,R,q),R.onAfterShadow(e,R,l,E,w,te,q)}}}else if(Z.visible){const j=C(R,Z,z,O);R.onBeforeShadow(e,R,l,E,w,j,null),e.renderBufferDirect(E,null,w,j,R,null),R.onAfterShadow(e,R,l,E,w,j,null)}}const Y=R.children;for(let w=0,Z=Y.length;w<Z;w++)x(Y[w],l,E,z,I,O)}function P(R){R.target.removeEventListener("dispose",P);for(const E in h){const z=h[E],I=R.target.uuid;I in z&&(z[I].dispose(),delete z[I])}}}function Vu(e,n){function t(){let T=!1;const W=new Lt;let B=null;const oe=new Lt(0,0,0,0);return{setMask:function(ee){B!==ee&&!T&&(e.colorMask(ee,ee,ee,ee),B=ee)},setLocked:function(ee){T=ee},setClear:function(ee,re,Ae,Fe,J){J===!0&&(ee*=Fe,re*=Fe,Ae*=Fe),W.set(ee,re,Ae,Fe),oe.equals(W)===!1&&(e.clearColor(ee,re,Ae,Fe),oe.copy(W))},reset:function(){T=!1,B=null,oe.set(-1,0,0,0)}}}function i(){let T=!1,W=!1,B=null,oe=null,ee=null;return{setReversed:function(re){if(W!==re){const Ae=n.get("EXT_clip_control");re?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),W=re;const Fe=ee;ee=null,this.setClear(Fe)}},getReversed:function(){return W},setTest:function(re){re?ge(e.DEPTH_TEST):Oe(e.DEPTH_TEST)},setMask:function(re){B!==re&&!T&&(e.depthMask(re),B=re)},setFunc:function(re){if(W&&(re=Rs[re]),oe!==re){switch(re){case ns:e.depthFunc(e.NEVER);break;case ts:e.depthFunc(e.ALWAYS);break;case es:e.depthFunc(e.LESS);break;case Yi:e.depthFunc(e.LEQUAL);break;case Jo:e.depthFunc(e.EQUAL);break;case Qo:e.depthFunc(e.GEQUAL);break;case $o:e.depthFunc(e.GREATER);break;case Zo:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}oe=re}},setLocked:function(re){T=re},setClear:function(re){ee!==re&&(ee=re,W&&(re=1-re),e.clearDepth(re))},reset:function(){T=!1,B=null,oe=null,ee=null,W=!1}}}function r(){let T=!1,W=null,B=null,oe=null,ee=null,re=null,Ae=null,Fe=null,J=null;return{setTest:function(Le){T||(Le?ge(e.STENCIL_TEST):Oe(e.STENCIL_TEST))},setMask:function(Le){W!==Le&&!T&&(e.stencilMask(Le),W=Le)},setFunc:function(Le,Ie,de){(B!==Le||oe!==Ie||ee!==de)&&(e.stencilFunc(Le,Ie,de),B=Le,oe=Ie,ee=de)},setOp:function(Le,Ie,de){(re!==Le||Ae!==Ie||Fe!==de)&&(e.stencilOp(Le,Ie,de),re=Le,Ae=Ie,Fe=de)},setLocked:function(Le){T=Le},setClear:function(Le){J!==Le&&(e.clearStencil(Le),J=Le)},reset:function(){T=!1,W=null,B=null,oe=null,ee=null,re=null,Ae=null,Fe=null,J=null}}}const a=new t,o=new i,s=new r;let f={};const h=new WeakMap;let S={},v={},_={},m=new WeakMap,A=[],D=null,p=!1,u=null,M=null,C=null,x=null,P=null,R=null,l=null,E=new Ye(0,0,0),z=0,I=!1,O=null,X=null,Y=null,w=null,Z=null;const j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,fe=0;const q=e.getParameter(e.VERSION);q.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=fe>=1):q.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=fe>=2);let $=null,te={};const Ce=e.getParameter(e.SCISSOR_BOX),Ue=e.getParameter(e.VIEWPORT),k=new Lt().fromArray(Ce),_e=new Lt().fromArray(Ue);function xe(T,W,B,oe){const ee=new Uint8Array(4),re=e.createTexture();e.bindTexture(T,re),e.texParameteri(T,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(T,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<B;Ae++)T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY?e.texImage3D(W,0,e.RGBA,1,1,oe,0,e.RGBA,e.UNSIGNED_BYTE,ee):e.texImage2D(W+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ee);return re}const Pe={};Pe[e.TEXTURE_2D]=xe(e.TEXTURE_2D,e.TEXTURE_2D,1),Pe[e.TEXTURE_CUBE_MAP]=xe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[e.TEXTURE_2D_ARRAY]=xe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Pe[e.TEXTURE_3D]=xe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ge(e.DEPTH_TEST),o.setFunc(Yi),Te(!1),he(ji),ge(e.CULL_FACE),ht(un);function ge(T){S[T]!==!0&&(e.enable(T),S[T]=!0)}function Oe(T){S[T]!==!1&&(e.disable(T),S[T]=!1)}function vt(T,W){return _[T]!==W?(e.bindFramebuffer(T,W),_[T]=W,T===e.DRAW_FRAMEBUFFER&&(_[e.FRAMEBUFFER]=W),T===e.FRAMEBUFFER&&(_[e.DRAW_FRAMEBUFFER]=W),!0):!1}function De(T,W){let B=A,oe=!1;if(T){B=m.get(W),B===void 0&&(B=[],m.set(W,B));const ee=T.textures;if(B.length!==ee.length||B[0]!==e.COLOR_ATTACHMENT0){for(let re=0,Ae=ee.length;re<Ae;re++)B[re]=e.COLOR_ATTACHMENT0+re;B.length=ee.length,oe=!0}}else B[0]!==e.BACK&&(B[0]=e.BACK,oe=!0);oe&&e.drawBuffers(B)}function $e(T){return D!==T?(e.useProgram(T),D=T,!0):!1}const Qe={[Mn]:e.FUNC_ADD,[Eo]:e.FUNC_SUBTRACT,[So]:e.FUNC_REVERSE_SUBTRACT};Qe[As]=e.MIN,Qe[bs]=e.MAX;const He={[Uo]:e.ZERO,[Io]:e.ONE,[yo]:e.SRC_COLOR,[No]:e.SRC_ALPHA,[Do]:e.SRC_ALPHA_SATURATE,[wo]:e.DST_COLOR,[Po]:e.DST_ALPHA,[Lo]:e.ONE_MINUS_SRC_COLOR,[Co]:e.ONE_MINUS_SRC_ALPHA,[bo]:e.ONE_MINUS_DST_COLOR,[Ao]:e.ONE_MINUS_DST_ALPHA,[Ro]:e.CONSTANT_COLOR,[To]:e.ONE_MINUS_CONSTANT_COLOR,[xo]:e.CONSTANT_ALPHA,[Mo]:e.ONE_MINUS_CONSTANT_ALPHA};function ht(T,W,B,oe,ee,re,Ae,Fe,J,Le){if(T===un){p===!0&&(Oe(e.BLEND),p=!1);return}if(p===!1&&(ge(e.BLEND),p=!0),T!==as){if(T!==u||Le!==I){if((M!==Mn||P!==Mn)&&(e.blendEquation(e.FUNC_ADD),M=Mn,P=Mn),Le)switch(T){case Wn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Qi:e.blendFunc(e.ONE,e.ONE);break;case $i:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Zi:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:lt("WebGLState: Invalid blending: ",T);break}else switch(T){case Wn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Qi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case $i:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zi:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",T);break}C=null,x=null,R=null,l=null,E.set(0,0,0),z=0,u=T,I=Le}return}ee=ee||W,re=re||B,Ae=Ae||oe,(W!==M||ee!==P)&&(e.blendEquationSeparate(Qe[W],Qe[ee]),M=W,P=ee),(B!==C||oe!==x||re!==R||Ae!==l)&&(e.blendFuncSeparate(He[B],He[oe],He[re],He[Ae]),C=B,x=oe,R=re,l=Ae),(Fe.equals(E)===!1||J!==z)&&(e.blendColor(Fe.r,Fe.g,Fe.b,J),E.copy(Fe),z=J),u=T,I=!1}function ut(T,W){T.side===Wt?Oe(e.CULL_FACE):ge(e.CULL_FACE);let B=T.side===Dt;W&&(B=!B),Te(B),T.blending===Wn&&T.transparent===!1?ht(un):ht(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),a.setMask(T.colorWrite);const oe=T.stencilWrite;s.setTest(oe),oe&&(s.setMask(T.stencilWriteMask),s.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),s.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),be(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?ge(e.SAMPLE_ALPHA_TO_COVERAGE):Oe(e.SAMPLE_ALPHA_TO_COVERAGE)}function Te(T){O!==T&&(T?e.frontFace(e.CW):e.frontFace(e.CCW),O=T)}function he(T){T!==is?(ge(e.CULL_FACE),T!==X&&(T===ji?e.cullFace(e.BACK):T===rs?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Oe(e.CULL_FACE),X=T}function me(T){T!==Y&&(G&&e.lineWidth(T),Y=T)}function be(T,W,B){T?(ge(e.POLYGON_OFFSET_FILL),(w!==W||Z!==B)&&(w=W,Z=B,o.getReversed()&&(W=-W,B=-B),e.polygonOffset(W,B))):Oe(e.POLYGON_OFFSET_FILL)}function Ze(T){T?ge(e.SCISSOR_TEST):Oe(e.SCISSOR_TEST)}function it(T){T===void 0&&(T=e.TEXTURE0+j-1),$!==T&&(e.activeTexture(T),$=T)}function ot(T,W,B){B===void 0&&($===null?B=e.TEXTURE0+j-1:B=$);let oe=te[B];oe===void 0&&(oe={type:void 0,texture:void 0},te[B]=oe),(oe.type!==T||oe.texture!==W)&&($!==B&&(e.activeTexture(B),$=B),e.bindTexture(T,W||Pe[T]),oe.type=T,oe.texture=W)}function L(){const T=te[$];T!==void 0&&T.type!==void 0&&(e.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function Mt(){try{e.compressedTexImage2D(...arguments)}catch(T){lt("WebGLState:",T)}}function Xe(){try{e.compressedTexImage3D(...arguments)}catch(T){lt("WebGLState:",T)}}function Ve(){try{e.texSubImage2D(...arguments)}catch(T){lt("WebGLState:",T)}}function ne(){try{e.texSubImage3D(...arguments)}catch(T){lt("WebGLState:",T)}}function ct(){try{e.compressedTexSubImage2D(...arguments)}catch(T){lt("WebGLState:",T)}}function we(){try{e.compressedTexSubImage3D(...arguments)}catch(T){lt("WebGLState:",T)}}function Ne(){try{e.texStorage2D(...arguments)}catch(T){lt("WebGLState:",T)}}function g(){try{e.texStorage3D(...arguments)}catch(T){lt("WebGLState:",T)}}function c(){try{e.texImage2D(...arguments)}catch(T){lt("WebGLState:",T)}}function y(){try{e.texImage3D(...arguments)}catch(T){lt("WebGLState:",T)}}function Q(T){return v[T]!==void 0?v[T]:e.getParameter(T)}function K(T,W){v[T]!==W&&(e.pixelStorei(T,W),v[T]=W)}function ie(T){k.equals(T)===!1&&(e.scissor(T.x,T.y,T.z,T.w),k.copy(T))}function le(T){_e.equals(T)===!1&&(e.viewport(T.x,T.y,T.z,T.w),_e.copy(T))}function H(T,W){let B=h.get(W);B===void 0&&(B=new WeakMap,h.set(W,B));let oe=B.get(T);oe===void 0&&(oe=e.getUniformBlockIndex(W,T.name),e.uniformBlockBinding(W,oe,oe),B.set(T,oe))}function V(T,W,B){const ee=h.get(W).get(T);f[ee]!==B&&(e.bindBufferBase(e.UNIFORM_BUFFER,ee,B),f[ee]=B)}function ae(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),S={},v={},$=null,te={},_={},f={},m=new WeakMap,A=[],D=null,p=!1,u=null,M=null,C=null,x=null,P=null,R=null,l=null,E=new Ye(0,0,0),z=0,I=!1,O=null,X=null,Y=null,w=null,Z=null,k.set(0,0,e.canvas.width,e.canvas.height),_e.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ge,disable:Oe,bindFramebuffer:vt,drawBuffers:De,useProgram:$e,setBlending:ht,setMaterial:ut,setFlipSided:Te,setCullFace:he,setLineWidth:me,setPolygonOffset:be,setScissorTest:Ze,activeTexture:it,bindTexture:ot,unbindTexture:L,compressedTexImage2D:Mt,compressedTexImage3D:Xe,texImage2D:c,texImage3D:y,pixelStorei:K,getParameter:Q,updateUBOMapping:H,uniformBlockBinding:V,texStorage2D:Ne,texStorage3D:g,texSubImage2D:Ve,texSubImage3D:ne,compressedTexSubImage2D:ct,compressedTexSubImage3D:we,scissor:ie,viewport:le,reset:ae}}function ku(e,n,t,i,r,a,o){const s=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new tt,S=new WeakMap,v=new Set;let _;const m=new WeakMap,A=new Set,D=new FinalizationRegistry(g=>A.delete(g));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(g,c){return p?new OffscreenCanvas(g,c):Ss("canvas")}function M(g,c,y){let Q=1;const K=Ne(g);if((K.width>y||K.height>y)&&(Q=y/Math.max(K.width,K.height)),Q<1)if(typeof HTMLImageElement<"u"&&g instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&g instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&g instanceof ImageBitmap||typeof VideoFrame<"u"&&g instanceof VideoFrame){const ie=Math.floor(Q*K.width),le=Math.floor(Q*K.height);_===void 0&&(_=u(ie,le));const H=c?u(ie,le):_;return H.width=ie,H.height=le,H.getContext("2d").drawImage(g,0,0,ie,le),et("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ie+"x"+le+")."),H}else return"data"in g&&et("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),g;return g}function C(g){return g.generateMipmaps}function x(g){e.generateMipmap(g)}function P(g){return g.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:g.isWebGL3DRenderTarget?e.TEXTURE_3D:g.isWebGLArrayRenderTarget||g.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function R(g,c,y,Q,K,ie=!1){if(g!==null){if(e[g]!==void 0)return e[g];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+g+"'")}let le;Q&&(le=n.get("EXT_texture_norm16"),le||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=c;if(c===e.RED&&(y===e.FLOAT&&(H=e.R32F),y===e.HALF_FLOAT&&(H=e.R16F),y===e.UNSIGNED_BYTE&&(H=e.R8),y===e.UNSIGNED_SHORT&&le&&(H=le.R16_EXT),y===e.SHORT&&le&&(H=le.R16_SNORM_EXT)),c===e.RED_INTEGER&&(y===e.UNSIGNED_BYTE&&(H=e.R8UI),y===e.UNSIGNED_SHORT&&(H=e.R16UI),y===e.UNSIGNED_INT&&(H=e.R32UI),y===e.BYTE&&(H=e.R8I),y===e.SHORT&&(H=e.R16I),y===e.INT&&(H=e.R32I)),c===e.RG&&(y===e.FLOAT&&(H=e.RG32F),y===e.HALF_FLOAT&&(H=e.RG16F),y===e.UNSIGNED_BYTE&&(H=e.RG8),y===e.UNSIGNED_SHORT&&le&&(H=le.RG16_EXT),y===e.SHORT&&le&&(H=le.RG16_SNORM_EXT)),c===e.RG_INTEGER&&(y===e.UNSIGNED_BYTE&&(H=e.RG8UI),y===e.UNSIGNED_SHORT&&(H=e.RG16UI),y===e.UNSIGNED_INT&&(H=e.RG32UI),y===e.BYTE&&(H=e.RG8I),y===e.SHORT&&(H=e.RG16I),y===e.INT&&(H=e.RG32I)),c===e.RGB_INTEGER&&(y===e.UNSIGNED_BYTE&&(H=e.RGB8UI),y===e.UNSIGNED_SHORT&&(H=e.RGB16UI),y===e.UNSIGNED_INT&&(H=e.RGB32UI),y===e.BYTE&&(H=e.RGB8I),y===e.SHORT&&(H=e.RGB16I),y===e.INT&&(H=e.RGB32I)),c===e.RGBA_INTEGER&&(y===e.UNSIGNED_BYTE&&(H=e.RGBA8UI),y===e.UNSIGNED_SHORT&&(H=e.RGBA16UI),y===e.UNSIGNED_INT&&(H=e.RGBA32UI),y===e.BYTE&&(H=e.RGBA8I),y===e.SHORT&&(H=e.RGBA16I),y===e.INT&&(H=e.RGBA32I)),c===e.RGB&&(y===e.UNSIGNED_SHORT&&le&&(H=le.RGB16_EXT),y===e.SHORT&&le&&(H=le.RGB16_SNORM_EXT),y===e.UNSIGNED_INT_5_9_9_9_REV&&(H=e.RGB9_E5),y===e.UNSIGNED_INT_10F_11F_11F_REV&&(H=e.R11F_G11F_B10F)),c===e.RGBA){const V=ie?ya:st.getTransfer(K);y===e.FLOAT&&(H=e.RGBA32F),y===e.HALF_FLOAT&&(H=e.RGBA16F),y===e.UNSIGNED_BYTE&&(H=V===at?e.SRGB8_ALPHA8:e.RGBA8),y===e.UNSIGNED_SHORT&&le&&(H=le.RGBA16_EXT),y===e.SHORT&&le&&(H=le.RGBA16_SNORM_EXT),y===e.UNSIGNED_SHORT_4_4_4_4&&(H=e.RGBA4),y===e.UNSIGNED_SHORT_5_5_5_1&&(H=e.RGB5_A1)}return(H===e.R16F||H===e.R32F||H===e.RG16F||H===e.RG32F||H===e.RGBA16F||H===e.RGBA32F)&&n.get("EXT_color_buffer_float"),H}function l(g,c){let y;return g?c===null||c===cn||c===vn?y=e.DEPTH24_STENCIL8:c===en?y=e.DEPTH32F_STENCIL8:c===qn&&(y=e.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):c===null||c===cn||c===vn?y=e.DEPTH_COMPONENT24:c===en?y=e.DEPTH_COMPONENT32F:c===qn&&(y=e.DEPTH_COMPONENT16),y}function E(g,c){return C(g)===!0||g.isFramebufferTexture&&g.minFilter!==qt&&g.minFilter!==Pt?Math.log2(Math.max(c.width,c.height))+1:g.mipmaps.length>0?g.mipmaps.length:g.isCompressedTexture&&Array.isArray(g.image)?c.mipmaps.length:1}function z(g){const c=new WeakRef(g);i.get(g).__ref=c,A.add(c),D.register(g,c,c)}function I(g){const c=i.get(g).__ref;c!==void 0&&(A.delete(c),D.unregister(c))}function O(g){Y(g.target)}function X(g){w(g.target)}function Y(g){g.removeEventListener("dispose",O),I(g),j(g),g.isVideoTexture&&S.delete(g),g.isHTMLTexture&&v.delete(g)}function w(g){g.removeEventListener("dispose",X),I(g),fe(g)}function Z(){for(const g of A){const c=g.deref();c!==void 0&&(c.isRenderTarget===!0?w(c):Y(c))}A.clear(),v.clear()}function j(g){const c=i.get(g);if(c.__webglInit===void 0)return;const y=g.source,Q=m.get(y);if(Q){const K=Q[c.__cacheKey];K.usedTimes--,K.usedTimes===0&&G(g),Object.keys(Q).length===0&&m.delete(y)}i.remove(g)}function G(g){const c=i.get(g);e.deleteTexture(c.__webglTexture);const y=g.source,Q=m.get(y);delete Q[c.__cacheKey],o.memory.textures--}function fe(g){const c=i.get(g);c.__depthDisposeCallback&&c.__depthDisposeCallback();const y=g.depthTexture;if(y&&y.renderTarget===g&&Y(y),g.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(c.__webglFramebuffer[K]))for(let ie=0;ie<c.__webglFramebuffer[K].length;ie++)e.deleteFramebuffer(c.__webglFramebuffer[K][ie]);else e.deleteFramebuffer(c.__webglFramebuffer[K]);c.__webglDepthbuffer&&e.deleteRenderbuffer(c.__webglDepthbuffer[K])}else{if(Array.isArray(c.__webglFramebuffer))for(let K=0;K<c.__webglFramebuffer.length;K++)e.deleteFramebuffer(c.__webglFramebuffer[K]);else e.deleteFramebuffer(c.__webglFramebuffer);if(c.__webglDepthbuffer&&e.deleteRenderbuffer(c.__webglDepthbuffer),c.__webglMultisampledFramebuffer&&e.deleteFramebuffer(c.__webglMultisampledFramebuffer),c.__webglColorRenderbuffer)for(let K=0;K<c.__webglColorRenderbuffer.length;K++)c.__webglColorRenderbuffer[K]&&e.deleteRenderbuffer(c.__webglColorRenderbuffer[K]);c.__webglDepthRenderbuffer&&e.deleteRenderbuffer(c.__webglDepthRenderbuffer)}const Q=g.textures;for(let K=0,ie=Q.length;K<ie;K++){const le=i.get(Q[K]);le.__webglTexture&&(e.deleteTexture(le.__webglTexture),o.memory.textures--),i.remove(Q[K])}i.remove(g)}let q=0;function $(){q=0}function te(){return q}function Ce(g){q=g}function Ue(){const g=q;return g>=r.maxTextures&&et("WebGLTextures: Trying to use "+(g+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,g}function k(g){const c=[];return c.push(g.wrapS),c.push(g.wrapT),c.push(g.wrapR||0),c.push(g.magFilter),c.push(g.minFilter),c.push(g.anisotropy),c.push(g.internalFormat),c.push(g.format),c.push(g.type),c.push(g.generateMipmaps),c.push(g.mipmapsAutoUpdate),c.push(g.premultiplyAlpha),c.push(g.flipY),c.push(g.unpackAlignment),c.push(g.colorSpace),c.join()}function _e(g,c){const y=i.get(g);if(g.isVideoTexture&&ct(g),g.isRenderTargetTexture===!1&&g.isExternalTexture!==!0&&g.version>0&&y.__version!==g.version){const Q=g.image;if(Q===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(y,g,c);return}}else g.isExternalTexture&&(y.__webglTexture=g.sourceTexture?g.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,y.__webglTexture,e.TEXTURE0+c)}function xe(g,c){const y=i.get(g);if(g.isRenderTargetTexture===!1&&g.version>0&&y.__version!==g.version){ut(y,g,c);return}else g.isExternalTexture&&(y.__webglTexture=g.sourceTexture?g.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,y.__webglTexture,e.TEXTURE0+c)}function Pe(g,c){const y=i.get(g);if(g.isRenderTargetTexture===!1&&g.version>0&&y.__version!==g.version){ut(y,g,c);return}t.bindTexture(e.TEXTURE_3D,y.__webglTexture,e.TEXTURE0+c)}function ge(g,c){const y=i.get(g);if(g.version>0&&y.__version!==g.version){Te(y,g,c);return}t.bindTexture(e.TEXTURE_CUBE_MAP,y.__webglTexture,e.TEXTURE0+c)}const Oe={[Yn]:e.REPEAT,[Kn]:e.CLAMP_TO_EDGE,[pa]:e.MIRRORED_REPEAT},vt={[qt]:e.NEAREST,[ma]:e.NEAREST_MIPMAP_NEAREST,[Rn]:e.NEAREST_MIPMAP_LINEAR,[Pt]:e.LINEAR,[Vn]:e.LINEAR_MIPMAP_NEAREST,[Yt]:e.LINEAR_MIPMAP_LINEAR},De={[Ho]:e.NEVER,[va]:e.ALWAYS,[Go]:e.LESS,[ga]:e.LEQUAL,[Bo]:e.EQUAL,[_a]:e.GEQUAL,[Fo]:e.GREATER,[Oo]:e.NOTEQUAL};function $e(g,c){if(c.type===en&&n.has("OES_texture_float_linear")===!1&&(c.magFilter===Pt||c.magFilter===Vn||c.magFilter===Rn||c.magFilter===Yt||c.minFilter===Pt||c.minFilter===Vn||c.minFilter===Rn||c.minFilter===Yt)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(g,e.TEXTURE_WRAP_S,Oe[c.wrapS]),e.texParameteri(g,e.TEXTURE_WRAP_T,Oe[c.wrapT]),(g===e.TEXTURE_3D||g===e.TEXTURE_2D_ARRAY)&&e.texParameteri(g,e.TEXTURE_WRAP_R,Oe[c.wrapR]),e.texParameteri(g,e.TEXTURE_MAG_FILTER,vt[c.magFilter]),e.texParameteri(g,e.TEXTURE_MIN_FILTER,vt[c.minFilter]),c.compareFunction&&(e.texParameteri(g,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(g,e.TEXTURE_COMPARE_FUNC,De[c.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(c.magFilter===qt||c.minFilter!==Rn&&c.minFilter!==Yt||c.type===en&&n.has("OES_texture_float_linear")===!1)return;if(c.anisotropy>1||i.get(c).__currentAnisotropy){const y=n.get("EXT_texture_filter_anisotropic");e.texParameterf(g,y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(c.anisotropy,r.getMaxAnisotropy())),i.get(c).__currentAnisotropy=c.anisotropy}}}function Qe(g,c){let y=!1;g.__webglInit===void 0&&(g.__webglInit=!0,c.addEventListener("dispose",O),z(c));const Q=c.source;let K=m.get(Q);K===void 0&&(K={},m.set(Q,K));const ie=k(c);if(ie!==g.__cacheKey){K[ie]===void 0&&(K[ie]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,y=!0),K[ie].usedTimes++;const le=K[g.__cacheKey];le!==void 0&&(K[g.__cacheKey].usedTimes--,le.usedTimes===0&&G(c)),g.__cacheKey=ie,g.__webglTexture=K[ie].texture}return y}function He(g,c,y){return Math.floor(Math.floor(g/y)/c)}function ht(g,c,y,Q){const ie=g.updateRanges;if(ie.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,c.width,c.height,y,Q,c.data);else{ie.sort((T,W)=>T.start-W.start);let le=0;for(let T=1;T<ie.length;T++){const W=ie[le],B=ie[T],oe=W.start+W.count,ee=He(B.start,c.width,4),re=He(W.start,c.width,4);B.start<=oe+1&&ee===re&&He(B.start+B.count-1,c.width,4)===ee?W.count=Math.max(W.count,B.start+B.count-W.start):(++le,ie[le]=B)}ie.length=le+1;const H=t.getParameter(e.UNPACK_ROW_LENGTH),V=t.getParameter(e.UNPACK_SKIP_PIXELS),ae=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,c.width);for(let T=0,W=ie.length;T<W;T++){const B=ie[T],oe=Math.floor(B.start/4),ee=Math.ceil(B.count/4),re=oe%c.width,Ae=Math.floor(oe/c.width),Fe=ee,J=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,re),t.pixelStorei(e.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(e.TEXTURE_2D,0,re,Ae,Fe,J,y,Q,c.data)}g.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,H),t.pixelStorei(e.UNPACK_SKIP_PIXELS,V),t.pixelStorei(e.UNPACK_SKIP_ROWS,ae)}}function ut(g,c,y){let Q=e.TEXTURE_2D;(c.isDataArrayTexture||c.isCompressedArrayTexture)&&(Q=e.TEXTURE_2D_ARRAY),c.isData3DTexture&&(Q=e.TEXTURE_3D);const K=Qe(g,c),ie=c.source;t.bindTexture(Q,g.__webglTexture,e.TEXTURE0+y);const le=i.get(ie);if(ie.version!==le.__version||K===!0){if(t.activeTexture(e.TEXTURE0+y),(typeof ImageBitmap<"u"&&c.image instanceof ImageBitmap)===!1){const J=st.getPrimaries(st.workingColorSpace),Le=c.colorSpace===fn?null:st.getPrimaries(c.colorSpace),Ie=c.colorSpace===fn||J===Le?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,c.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(e.UNPACK_ALIGNMENT,c.unpackAlignment);let V=M(c.image,!1,r.maxTextureSize);V=we(c,V);const ae=a.convert(c.format,c.colorSpace),T=a.convert(c.type);let W=R(c.internalFormat,ae,T,c.normalized,c.colorSpace,c.isVideoTexture);$e(Q,c);let B;const oe=c.mipmaps,ee=c.isVideoTexture!==!0,re=le.__version===void 0||K===!0,Ae=ie.dataReady,Fe=E(c,V);if(c.isDepthTexture)W=l(c.format===ln,c.type),re&&(ee?t.texStorage2D(e.TEXTURE_2D,1,W,V.width,V.height):t.texImage2D(e.TEXTURE_2D,0,W,V.width,V.height,0,ae,T,null));else if(c.isDataTexture)if(oe.length>0){ee&&re&&t.texStorage2D(e.TEXTURE_2D,Fe,W,oe[0].width,oe[0].height);for(let J=0,Le=oe.length;J<Le;J++)B=oe[J],ee?Ae&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,B.width,B.height,ae,T,B.data):t.texImage2D(e.TEXTURE_2D,J,W,B.width,B.height,0,ae,T,B.data);c.generateMipmaps=!1}else ee?(re&&t.texStorage2D(e.TEXTURE_2D,Fe,W,V.width,V.height),Ae&&ht(c,V,ae,T)):t.texImage2D(e.TEXTURE_2D,0,W,V.width,V.height,0,ae,T,V.data);else if(c.isCompressedTexture)if(c.isCompressedArrayTexture){ee&&re&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Fe,W,oe[0].width,oe[0].height,V.depth);for(let J=0,Le=oe.length;J<Le;J++)if(B=oe[J],c.format!==tn)if(ae!==null)if(ee){if(Ae)if(c.layerUpdates.size>0){const Ie=wr(B.width,B.height,c.format,c.type);for(const de of c.layerUpdates){const Je=B.data.subarray(de*Ie/B.data.BYTES_PER_ELEMENT,(de+1)*Ie/B.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,de,B.width,B.height,1,ae,Je)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,B.width,B.height,V.depth,ae,B.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,J,W,B.width,B.height,V.depth,0,B.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Ae&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,J,0,0,0,B.width,B.height,V.depth,ae,T,B.data):t.texImage3D(e.TEXTURE_2D_ARRAY,J,W,B.width,B.height,V.depth,0,ae,T,B.data);c.layerUpdates.size>0&&c.clearLayerUpdates()}else{ee&&re&&t.texStorage2D(e.TEXTURE_2D,Fe,W,oe[0].width,oe[0].height);for(let J=0,Le=oe.length;J<Le;J++)B=oe[J],c.format!==tn?ae!==null?ee?Ae&&t.compressedTexSubImage2D(e.TEXTURE_2D,J,0,0,B.width,B.height,ae,B.data):t.compressedTexImage2D(e.TEXTURE_2D,J,W,B.width,B.height,0,B.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Ae&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,B.width,B.height,ae,T,B.data):t.texImage2D(e.TEXTURE_2D,J,W,B.width,B.height,0,ae,T,B.data)}else if(c.isDataArrayTexture)if(ee){if(re&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Fe,W,V.width,V.height,V.depth),Ae)if(c.layerUpdates.size>0){const J=wr(V.width,V.height,c.format,c.type);for(const Le of c.layerUpdates){const Ie=V.data.subarray(Le*J/V.data.BYTES_PER_ELEMENT,(Le+1)*J/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Le,V.width,V.height,1,ae,T,Ie)}c.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ae,T,V.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,W,V.width,V.height,V.depth,0,ae,T,V.data);else if(c.isData3DTexture)ee?(re&&t.texStorage3D(e.TEXTURE_3D,Fe,W,V.width,V.height,V.depth),Ae&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ae,T,V.data)):t.texImage3D(e.TEXTURE_3D,0,W,V.width,V.height,V.depth,0,ae,T,V.data);else if(c.isFramebufferTexture){if(re)if(ee)t.texStorage2D(e.TEXTURE_2D,Fe,W,V.width,V.height);else{let J=V.width,Le=V.height;for(let Ie=0;Ie<Fe;Ie++)t.texImage2D(e.TEXTURE_2D,Ie,W,J,Le,0,ae,T,null),J>>=1,Le>>=1}}else if(c.isHTMLTexture){if("texElementImage2D"in e){const J=e.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),V.parentNode!==J){J.appendChild(V),v.add(c),J.onpaint=Le=>{const Ie=Le.changedElements;for(const de of v)Ie.includes(de.image)&&(de.needsUpdate=!0)},J.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,V);else{const Ie=e.RGBA,de=e.RGBA,Je=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Ie,de,Je,V)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ee&&re){const J=Ne(oe[0]);t.texStorage2D(e.TEXTURE_2D,Fe,W,J.width,J.height)}for(let J=0,Le=oe.length;J<Le;J++)B=oe[J],ee?Ae&&t.texSubImage2D(e.TEXTURE_2D,J,0,0,ae,T,B):t.texImage2D(e.TEXTURE_2D,J,W,ae,T,B);c.generateMipmaps=!1}else if(ee){if(re){const J=Ne(V);t.texStorage2D(e.TEXTURE_2D,Fe,W,J.width,J.height)}Ae&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ae,T,V)}else t.texImage2D(e.TEXTURE_2D,0,W,ae,T,V);C(c)&&c.mipmapsAutoUpdate===!0&&x(Q),le.__version=ie.version,c.onUpdate&&c.onUpdate(c)}g.__version=c.version}function Te(g,c,y){if(c.image.length!==6)return;const Q=Qe(g,c),K=c.source;t.bindTexture(e.TEXTURE_CUBE_MAP,g.__webglTexture,e.TEXTURE0+y);const ie=i.get(K);if(K.version!==ie.__version||Q===!0){t.activeTexture(e.TEXTURE0+y);const le=st.getPrimaries(st.workingColorSpace),H=c.colorSpace===fn?null:st.getPrimaries(c.colorSpace),V=c.colorSpace===fn||le===H?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,c.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,c.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,c.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);const ae=c.isCompressedTexture||c.image[0].isCompressedTexture,T=c.image[0]&&c.image[0].isDataTexture,W=[];for(let de=0;de<6;de++)!ae&&!T?W[de]=M(c.image[de],!0,r.maxCubemapSize):W[de]=T?c.image[de].image:c.image[de],W[de]=we(c,W[de]);const B=W[0],oe=a.convert(c.format,c.colorSpace),ee=a.convert(c.type);let re=R(c.internalFormat,oe,ee,c.normalized,c.colorSpace);const Ae=c.isVideoTexture!==!0,Fe=ie.__version===void 0||Q===!0,J=K.dataReady;let Le=E(c,B);$e(e.TEXTURE_CUBE_MAP,c);let Ie;if(c.isDepthTexture){if(re=l(c.format===ln,c.type),Fe)if(Ae)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,re,B.width,B.height);else for(let de=0;de<6;de++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,re,B.width,B.height,0,oe,ee,null)}else if(ae){Ae&&Fe&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Le,re,B.width,B.height);for(let de=0;de<6;de++){Ie=W[de].mipmaps;for(let Je=0;Je<Ie.length;Je++){const St=Ie[Je];c.format!==tn?oe!==null?Ae?J&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je,0,0,St.width,St.height,oe,St.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je,re,St.width,St.height,0,St.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je,0,0,St.width,St.height,oe,ee,St.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je,re,St.width,St.height,0,oe,ee,St.data)}}}else{if(Ie=c.mipmaps,Ae&&Fe){Ie.length>0&&Le++;const de=Ne(W[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Le,re,de.width,de.height)}for(let de=0;de<6;de++)if(T){Ae?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,W[de].width,W[de].height,oe,ee,W[de].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,re,W[de].width,W[de].height,0,oe,ee,W[de].data);for(let Je=0;Je<Ie.length;Je++){const $t=Ie[Je].image[de].image;Ae?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je+1,0,0,$t.width,$t.height,oe,ee,$t.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je+1,re,$t.width,$t.height,0,oe,ee,$t.data)}}else{Ae?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,oe,ee,W[de]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,re,oe,ee,W[de]);for(let Je=0;Je<Ie.length;Je++){const St=Ie[Je];Ae?J&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je+1,0,0,oe,ee,St.image[de]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Je+1,re,oe,ee,St.image[de])}}}C(c)&&c.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),ie.__version=K.version,c.onUpdate&&c.onUpdate(c)}g.__version=c.version}function he(g,c,y,Q,K,ie){const le=a.convert(y.format,y.colorSpace),H=a.convert(y.type),V=R(y.internalFormat,le,H,y.normalized,y.colorSpace),ae=i.get(c),T=i.get(y);if(T.__renderTarget=c,!ae.__hasExternalTextures){const W=Math.max(1,c.width>>ie),B=Math.max(1,c.height>>ie);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?t.texImage3D(K,ie,V,W,B,c.depth,0,le,H,null):t.texImage2D(K,ie,V,W,B,0,le,H,null)}t.bindFramebuffer(e.FRAMEBUFFER,g),ne(c)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,K,T.__webglTexture,0,Ve(c)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Q,K,T.__webglTexture,ie),t.bindFramebuffer(e.FRAMEBUFFER,null)}function me(g,c,y){if(e.bindRenderbuffer(e.RENDERBUFFER,g),c.depthBuffer){const Q=c.depthTexture,K=Q&&Q.isDepthTexture?Q.type:null,ie=l(c.stencilBuffer,K),le=c.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ne(c)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ve(c),ie,c.width,c.height):y?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ve(c),ie,c.width,c.height):e.renderbufferStorage(e.RENDERBUFFER,ie,c.width,c.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,g)}else{const Q=c.textures;for(let K=0;K<Q.length;K++){const ie=Q[K],le=a.convert(ie.format,ie.colorSpace),H=a.convert(ie.type),V=R(ie.internalFormat,le,H,ie.normalized,ie.colorSpace);ne(c)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ve(c),V,c.width,c.height):y?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ve(c),V,c.width,c.height):e.renderbufferStorage(e.RENDERBUFFER,V,c.width,c.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(g,c,y){const Q=c.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,g),!(c.depthTexture&&c.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const K=i.get(c.depthTexture);K.__renderTarget=c;const ie=Q?c.depthTexture.image[0]:c.depthTexture.image;(!K.__webglTexture||ie.width!==c.width||ie.height!==c.height)&&(ie.width=c.width,ie.height=c.height,c.depthTexture.needsUpdate=!0),Q?ge(c.depthTexture,0):_e(c.depthTexture,0);const le=K.__webglTexture,H=Ve(c),V=Q?e.TEXTURE_CUBE_MAP_POSITIVE_X+y:e.TEXTURE_2D,ae=c.depthTexture.format===ln?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(c.depthTexture.format===Nn)ne(c)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ae,V,le,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,ae,V,le,0);else if(c.depthTexture.format===ln)ne(c)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ae,V,le,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,ae,V,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(g){const c=i.get(g),y=g.isWebGLCubeRenderTarget===!0;if(c.__boundDepthTexture!==g.depthTexture){const Q=g.depthTexture;if(c.__depthDisposeCallback&&c.__depthDisposeCallback(),Q){const K=()=>{delete c.__boundDepthTexture,delete c.__depthDisposeCallback,Q.removeEventListener("dispose",K)};Q.addEventListener("dispose",K),c.__depthDisposeCallback=K}c.__boundDepthTexture=Q}if(g.depthTexture&&!c.__autoAllocateDepthBuffer)if(y)for(let Q=0;Q<6;Q++)be(c.__webglFramebuffer[Q],g,Q);else g.texture.mipmaps.length>0?be(c.__webglFramebuffer[0],g,0):be(c.__webglFramebuffer,g,0);else if(y){c.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer[Q]),c.__webglDepthbuffer[Q]===void 0)c.__webglDepthbuffer[Q]=e.createRenderbuffer(),me(c.__webglDepthbuffer[Q],g,!1);else{const K=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=c.__webglDepthbuffer[Q];e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,ie)}}else if(g.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),c.__webglDepthbuffer===void 0)c.__webglDepthbuffer=e.createRenderbuffer(),me(c.__webglDepthbuffer,g,!1);else{const K=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=c.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,ie)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function it(g,c,y){const Q=i.get(g);c!==void 0&&he(Q.__webglFramebuffer,g,g.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),y!==void 0&&Ze(g)}function ot(g){const c=g.texture,y=i.get(g),Q=i.get(c);g.addEventListener("dispose",X),z(g);const K=g.textures,ie=g.isWebGLCubeRenderTarget===!0,le=K.length>1;if(le||(Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture()),Q.__version=c.version,o.memory.textures++),ie){y.__webglFramebuffer=[];for(let H=0;H<6;H++)if(c.mipmaps.length>0){y.__webglFramebuffer[H]=[];for(let V=0;V<c.mipmaps.length;V++)y.__webglFramebuffer[H][V]=e.createFramebuffer()}else y.__webglFramebuffer[H]=e.createFramebuffer()}else{if(c.mipmaps.length>0){y.__webglFramebuffer=[];for(let H=0;H<c.mipmaps.length;H++)y.__webglFramebuffer[H]=e.createFramebuffer()}else y.__webglFramebuffer=e.createFramebuffer();if(le)for(let H=0,V=K.length;H<V;H++){const ae=i.get(K[H]);ae.__webglTexture===void 0&&(ae.__webglTexture=e.createTexture(),o.memory.textures++)}if(g.samples>0&&ne(g)===!1){y.__webglMultisampledFramebuffer=e.createFramebuffer(),y.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,y.__webglMultisampledFramebuffer);for(let H=0;H<K.length;H++){const V=K[H];y.__webglColorRenderbuffer[H]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,y.__webglColorRenderbuffer[H]);const ae=a.convert(V.format,V.colorSpace),T=a.convert(V.type),W=R(V.internalFormat,ae,T,V.normalized,V.colorSpace,g.isXRRenderTarget===!0),B=Ve(g);e.renderbufferStorageMultisample(e.RENDERBUFFER,B,W,g.width,g.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+H,e.RENDERBUFFER,y.__webglColorRenderbuffer[H])}e.bindRenderbuffer(e.RENDERBUFFER,null),g.depthBuffer&&(y.__webglDepthRenderbuffer=e.createRenderbuffer(),me(y.__webglDepthRenderbuffer,g,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ie){t.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),$e(e.TEXTURE_CUBE_MAP,c);for(let H=0;H<6;H++)if(c.mipmaps.length>0)for(let V=0;V<c.mipmaps.length;V++)he(y.__webglFramebuffer[H][V],g,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+H,V);else he(y.__webglFramebuffer[H],g,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);C(c)?x(e.TEXTURE_CUBE_MAP):c.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,c.mipmaps.length-1),t.unbindTexture()}else if(le){for(let H=0,V=K.length;H<V;H++){const ae=K[H],T=i.get(ae);let W=e.TEXTURE_2D;(g.isWebGL3DRenderTarget||g.isWebGLArrayRenderTarget)&&(W=g.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(W,T.__webglTexture),$e(W,ae),he(y.__webglFramebuffer,g,ae,e.COLOR_ATTACHMENT0+H,W,0),C(ae)&&x(W)}t.unbindTexture()}else{let H=e.TEXTURE_2D;if((g.isWebGL3DRenderTarget||g.isWebGLArrayRenderTarget)&&(H=g.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(H,Q.__webglTexture),$e(H,c),c.mipmaps.length>0)for(let V=0;V<c.mipmaps.length;V++)he(y.__webglFramebuffer[V],g,c,e.COLOR_ATTACHMENT0,H,V);else he(y.__webglFramebuffer,g,c,e.COLOR_ATTACHMENT0,H,0);C(c)?x(H):c.mipmaps.length>0&&e.texParameteri(H,e.TEXTURE_MAX_LEVEL,c.mipmaps.length-1),t.unbindTexture()}g.depthBuffer&&Ze(g)}function L(g){const c=g.textures;for(let y=0,Q=c.length;y<Q;y++){const K=c[y];if(C(K)&&K.mipmapsAutoUpdate===!0){const ie=P(g),le=i.get(K).__webglTexture;t.bindTexture(ie,le),x(ie),t.unbindTexture()}}}const Mt=[];function Xe(g){if(g.samples>0){if(ne(g)===!1){const c=g.textures,y=g.width,Q=g.height;let K=e.COLOR_BUFFER_BIT;const ie=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=i.get(g),H=c.length>1;if(H)for(let ae=0;ae<c.length;ae++)t.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),g.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ae=0;ae<c.length;ae++){if(g.resolveDepthBuffer&&(g.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),g.stencilBuffer&&g.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),H){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,le.__webglColorRenderbuffer[ae]);const T=i.get(c[ae]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,T,0)}e.blitFramebuffer(0,0,y,Q,0,0,y,Q,K,e.NEAREST),f===!0&&(Mt.length=0,Mt.push(e.COLOR_ATTACHMENT0+ae),g.depthBuffer&&g.storeMultisampledDepthBuffer===!1&&Mt.push(ie),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),H)for(let ae=0;ae<c.length;ae++){t.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,le.__webglColorRenderbuffer[ae]);const T=i.get(c[ae]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.TEXTURE_2D,T,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(g.depthBuffer&&g.storeMultisampledDepthBuffer===!1&&f){const c=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[c])}}}function Ve(g){return Math.min(r.maxSamples,g.samples)}function ne(g){const c=i.get(g);return g.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&c.__useRenderToTexture!==!1}function ct(g){const c=o.render.frame;S.get(g)!==c&&(S.set(g,c),g.update())}function we(g,c){const y=g.colorSpace,Q=g.format,K=g.type;return g.isCompressedTexture===!0||g.isVideoTexture===!0||y!==Bt&&y!==fn&&(st.getTransfer(y)===at?(Q!==tn||K!==kt)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",y)),c}function Ne(g){return typeof HTMLImageElement<"u"&&g instanceof HTMLImageElement?(h.width=g.naturalWidth||g.width,h.height=g.naturalHeight||g.height):typeof VideoFrame<"u"&&g instanceof VideoFrame?(h.width=g.displayWidth,h.height=g.displayHeight):(h.width=g.width,h.height=g.height),h}this.allocateTextureUnit=Ue,this.resetTextureUnits=$,this.getTextureUnits=te,this.setTextureUnits=Ce,this.setTexture2D=_e,this.setTexture2DArray=xe,this.setTexture3D=Pe,this.setTextureCube=ge,this.rebindTextures=it,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ne,this.dispose=Z}function Wu(e,n){function t(i,r=fn){let a;const o=st.getTransfer(r);if(i===kt)return e.UNSIGNED_BYTE;if(i===Aa)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ba)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ls)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===cs)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===fs)return e.BYTE;if(i===ds)return e.SHORT;if(i===qn)return e.UNSIGNED_SHORT;if(i===Da)return e.INT;if(i===cn)return e.UNSIGNED_INT;if(i===en)return e.FLOAT;if(i===Zt)return e.HALF_FLOAT;if(i===us)return e.ALPHA;if(i===hs)return e.RGB;if(i===tn)return e.RGBA;if(i===Nn)return e.DEPTH_COMPONENT;if(i===ln)return e.DEPTH_STENCIL;if(i===ps)return e.RED;if(i===Ra)return e.RED_INTEGER;if(i===gn)return e.RG;if(i===Ta)return e.RG_INTEGER;if(i===xa)return e.RGBA_INTEGER;if(i===ri||i===ai||i===oi||i===si)if(o===at)if(a=n.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ri)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ai)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oi)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===si)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=n.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ri)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ai)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oi)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===si)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===er||i===tr||i===nr||i===ir)if(a=n.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===er)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ir)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rr||i===ar||i===or||i===sr||i===lr||i===Ei||i===cr)if(a=n.get("WEBGL_compressed_texture_etc"),a!==null){if(i===rr||i===ar)return o===at?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===or)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===sr)return a.COMPRESSED_R11_EAC;if(i===lr)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Ei)return a.COMPRESSED_RG11_EAC;if(i===cr)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fr||i===dr||i===ur||i===hr||i===pr||i===mr||i===_r||i===gr||i===vr||i===Sr||i===Er||i===Mr||i===xr||i===Tr)if(a=n.get("WEBGL_compressed_texture_astc"),a!==null){if(i===fr)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dr)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ur)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hr)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pr)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mr)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_r)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gr)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vr)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sr)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Er)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mr)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xr)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tr)return o===at?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rr||i===Ar||i===br)if(a=n.get("EXT_texture_compression_bptc"),a!==null){if(i===Rr)return o===at?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ar)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===br)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cr||i===Lr||i===Mi||i===Pr)if(a=n.get("EXT_texture_compression_rgtc"),a!==null){if(i===Cr)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Lr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mi)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vn?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const zu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xu=`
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

}`;class Ku{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new wa(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new _n({vertexShader:zu,fragmentShader:Xu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new Ca(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yu extends Xo{constructor(n,t){super();const i=this;let r=null,a=1,o=null,s="local-floor",f=1,h=null,S=null,v=null,_=null,m=null,A=null;const D=typeof XRWebGLBinding<"u",p=new Ku,u={},M=t.getContextAttributes();let C=null,x=null;const P=[],R=[],l=new tt;let E=null,z=null;const I=new Pn;I.viewport=new Lt;const O=new Pn;O.viewport=new Lt;const X=[I,O],Y=new Ko;let w=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let _e=P[k];return _e===void 0&&(_e=new ii,P[k]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(k){let _e=P[k];return _e===void 0&&(_e=new ii,P[k]=_e),_e.getGripSpace()},this.getHand=function(k){let _e=P[k];return _e===void 0&&(_e=new ii,P[k]=_e),_e.getHandSpace()};function j(k){const _e=R.indexOf(k.inputSource);if(_e===-1)return;const xe=P[_e];xe!==void 0&&(xe.update(k.inputSource,k.frame,h||o),xe.dispatchEvent({type:k.type,data:k.inputSource}))}function G(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",fe);for(let k=0;k<P.length;k++){const _e=R[k];_e!==null&&(R[k]=null,P[k].disconnect(_e))}w=null,Z=null,p.reset();for(const k in u)delete u[k];if(n.setRenderTarget(C),m=null,_=null,v=null,r=null,x=null,Ue.stop(),i.isPresenting=!1,n.setPixelRatio(E),n.setSize(l.width,l.height,!1),z!==null){const k=z.camera;k.fov=z.fov,k.zoom=z.zoom,k.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){a=k,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){s=k,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(k){h=k},this.getBaseLayer=function(){return _!==null?_:m},this.getBinding=function(){return v===null&&D&&(v=new XRWebGLBinding(r,t)),v},this.getFrame=function(){return A},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(C=n.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",G),r.addEventListener("inputsourceschange",fe),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=n.getPixelRatio(),n.getSize(l),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Pe=null,ge=null;M.depth&&(ge=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=M.stencil?ln:Nn,Pe=M.stencil?vn:cn);const Oe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:a};v=this.getBinding(),_=v.createProjectionLayer(Oe),r.updateRenderState({layers:[_]}),n.setPixelRatio(1),n.setSize(_.textureWidth,_.textureHeight,!1),x=new zt(_.textureWidth,_.textureHeight,{format:tn,type:kt,depthTexture:new Dn(_.textureWidth,_.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:M.stencil,colorSpace:n.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const xe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:m}),n.setPixelRatio(1),n.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new zt(m.framebufferWidth,m.framebufferHeight,{format:tn,type:kt,colorSpace:n.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(f),h=null,o=await r.requestReferenceSpace(s),Ue.setContext(r),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function fe(k){for(let _e=0;_e<k.removed.length;_e++){const xe=k.removed[_e],Pe=R.indexOf(xe);Pe>=0&&(R[Pe]=null,P[Pe].disconnect(xe))}for(let _e=0;_e<k.added.length;_e++){const xe=k.added[_e];let Pe=R.indexOf(xe);if(Pe===-1){for(let Oe=0;Oe<P.length;Oe++)if(Oe>=R.length){R.push(xe),Pe=Oe;break}else if(R[Oe]===null){R[Oe]=xe,Pe=Oe;break}if(Pe===-1)break}const ge=P[Pe];ge&&ge.connect(xe)}}function q(k,_e){_e===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(_e.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let _e=k.near,xe=k.far;p.texture!==null&&(p.depthNear>0&&(_e=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),Y.near=O.near=I.near=_e,Y.far=O.far=I.far=xe,(w!==Y.near||Z!==Y.far)&&(r.updateRenderState({depthNear:Y.near,depthFar:Y.far}),w=Y.near,Z=Y.far),Y.layers.mask=k.layers.mask|6,I.layers.mask=Y.layers.mask&-5,O.layers.mask=Y.layers.mask&-3;const Pe=k.parent,ge=Y.cameras;q(Y,Pe);for(let Oe=0;Oe<ge.length;Oe++)q(ge[Oe],Pe);Y.projectionMatrix.copy(I.projectionMatrix),Y.projectionMatrixInverse.copy(I.projectionMatrixInverse),z===null&&k.isPerspectiveCamera&&(z={camera:k,fov:k.fov,zoom:k.zoom}),$(k,Y,Pe)};function $(k,_e,xe){xe===null?k.matrix.copy(_e.matrixWorld):(k.matrix.copy(xe.matrixWorld),k.matrix.invert(),k.matrix.multiply(_e.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(_e.projectionMatrix),k.projectionMatrixInverse.copy(_e.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Yo*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(_===null&&m===null))return f},this.setFoveation=function(k){f=k,_!==null&&(_.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Y)},this.getCameraTexture=function(k){return u[k]};let te=null;function Ce(k,_e){if(S=_e.getViewerPose(h||o),A=_e,S!==null){const xe=S.views;m!==null&&(n.setRenderTargetFramebuffer(x,m.framebuffer),n.setRenderTarget(x));let Pe=!1;xe.length!==Y.cameras.length&&(Y.cameras.length=0,Pe=!0);for(let De=0;De<xe.length;De++){const $e=xe[De];let Qe=null;if(m!==null)Qe=m.getViewport($e);else{const ht=v.getViewSubImage(_,$e);Qe=ht.viewport,De===0&&(n.setRenderTargetTextures(x,ht.colorTexture,ht.depthStencilTexture),n.setRenderTarget(x))}let He=X[De];He===void 0&&(He=new Pn,He.layers.enable(De),He.viewport=new Lt,X[De]=He),He.matrix.fromArray($e.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray($e.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),De===0&&(Y.matrix.copy(He.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Pe===!0&&Y.cameras.push(He)}const ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&D){v=i.getBinding();const De=v.getDepthInformation(xe[0]);De&&De.isValid&&De.texture&&p.init(De,r.renderState)}if(ge&&ge.includes("camera-access")&&D){n.state.unbindTexture(),v=i.getBinding();for(let De=0;De<xe.length;De++){const $e=xe[De].camera;if($e){let Qe=u[$e];Qe||(Qe=new wa,u[$e]=Qe);const He=v.getCameraImage($e);Qe.sourceTexture=He}}}}for(let xe=0;xe<P.length;xe++){const Pe=R[xe],ge=P[xe];Pe!==null&&ge!==void 0&&ge.update(Pe,_e,h||o)}te&&te(k,_e),_e.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_e}),A=null}const Ue=new qa;Ue.setAnimationLoop(Ce),this.setAnimationLoop=function(k){te=k},this.dispose=function(){}}}const qu=new Ft,ro=new ze;ro.set(-1,0,0,0,1,0,0,0,1);function ju(e,n){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function i(p,u){u.color.getRGB(p.fogColor.value,La(e)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function r(p,u,M,C,x){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?a(p,u):u.isMeshLambertMaterial?(a(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(a(p,u),v(p,u)):u.isMeshPhongMaterial?(a(p,u),S(p,u),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(a(p,u),_(p,u),u.isMeshPhysicalMaterial&&m(p,u,x)):u.isMeshMatcapMaterial?(a(p,u),A(p,u)):u.isMeshDepthMaterial?a(p,u):u.isMeshDistanceMaterial?(a(p,u),D(p,u)):u.isMeshNormalMaterial?a(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&s(p,u)):u.isPointsMaterial?f(p,u,M,C):u.isSpriteMaterial?h(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===Dt&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===Dt&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);const M=n.get(u),C=M.envMap,x=M.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(qu.makeRotationFromEuler(x)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ro),p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function s(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function f(p,u,M,C){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*M,p.scale.value=C*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function S(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function v(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function _(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,M){p.ior.value=u.ior,u.diffuseRoughness>0&&(p.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=u.diffuseRoughnessMap,t(u.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Dt&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.retroreflectivity>0&&(p.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function A(p,u){u.matcap&&(p.matcap.value=u.matcap)}function D(p,u){const M=n.get(u).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Zu(e,n,t,i){let r={},a={};function o(M,C){const x=C.program;i.uniformBlockBinding(M,x,r[M.id])}function s(M,C){let x=r[M.id];x===void 0&&(A(M),x=f(M),r[M.id]=x,M.addEventListener("dispose",p));const P=C.program;i.updateUBOMapping(M,P);const R=n.render.frame;a[M.id]!==R&&(h(M),a[M.id]=R)}function f(M){const C=e.createBuffer(),x=M.__size,P=M.usage;return e.bindBuffer(e.UNIFORM_BUFFER,C),e.bufferData(e.UNIFORM_BUFFER,x,P),e.bindBuffer(e.UNIFORM_BUFFER,null),C}function h(M){const C=r[M.id],x=M.uniforms,P=M.__cache;e.bindBuffer(e.UNIFORM_BUFFER,C);for(let R=0,l=x.length;R<l;R++){const E=x[R];if(Array.isArray(E))for(let z=0,I=E.length;z<I;z++)S(E[z],R,z,P);else S(E,R,0,P)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function S(M,C,x,P){if(_(M,C,x,P)===!0){const R=M.__offset,l=M.value;if(Array.isArray(l)){let E=0;for(let z=0;z<l.length;z++){const I=l[z],O=D(I,!0);v(I,M.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else v(l,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,R,M.__data)}}function v(M,C,x){typeof M=="number"||typeof M=="boolean"?C[x]=M:M.isMatrix3?(C[x]=M.elements[0],C[x+1]=M.elements[1],C[x+2]=M.elements[2],C[x+3]=0,C[x+4]=M.elements[3],C[x+5]=M.elements[4],C[x+6]=M.elements[5],C[x+7]=0,C[x+8]=M.elements[6],C[x+9]=M.elements[7],C[x+10]=M.elements[8],C[x+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-x),x):M.toArray(C,x)}function _(M,C,x,P){const R=M.value,l=C+"_"+x;if(Array.isArray(R)){P[l]===void 0&&(P[l]=[]);const E=P[l];let z=!1;for(let I=0;I<R.length;I++)m(R[I],E,I)===!0&&(z=!0);return z}return m(R,P,l)}function m(M,C,x){if(C[x]===void 0)return typeof M=="number"||typeof M=="boolean"?C[x]=M:ArrayBuffer.isView(M)?C[x]=M.slice():C[x]=M.clone(),!0;{const P=C[x];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return C[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function A(M){const C=M.uniforms;let x=0;const P=16;for(let l=0,E=C.length;l<E;l++){const z=Array.isArray(C[l])?C[l]:[C[l]];for(let I=0,O=z.length;I<O;I++){const X=z[I],Y=Array.isArray(X.value)?X.value:[X.value],w=Array.isArray(C[l])||Array.isArray(X.value);let Z=x;for(let G=0,fe=Y.length;G<fe;G++){const q=Y[G],$=D(q,w),te=x%P,Ce=te%$.boundary,Ue=te+Ce;x+=Ce,Ue!==0&&P-Ue<$.storage&&(x+=P-Ue),G===0&&(Z=x),x+=$.storage}const j=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new j((x-Z)/Float32Array.BYTES_PER_ELEMENT),X.__offset=Z}}const R=x%P;return R>0&&(x+=P-R),M.__size=x,M.__cache={},this}function D(M,C){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):et("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(M){const C=M.target;C.removeEventListener("dispose",p),e.deleteBuffer(r[C.id]),delete r[C.id],delete a[C.id]}function u(){for(const M in r)e.deleteBuffer(r[M]);r={},a={}}return{bind:o,update:s,dispose:u}}const $u=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Gt=null;function Qu(){return Gt===null&&(Gt=new qo($u,16,16,gn,Zt),Gt.name="DFG_LUT",Gt.minFilter=Pt,Gt.magFilter=Pt,Gt.wrapS=Kn,Gt.wrapT=Kn,Gt.generateMipmaps=!1,Gt.needsUpdate=!0),Gt}class Ju{constructor(n={}){const{canvas:t=mo(),context:i=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:h=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:_=!1,outputBufferType:m=kt}=n;this.isWebGLRenderer=!0;let A;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=i.getContextAttributes().alpha}else A=o;const D=m,p=new Set([xa,Ta,Ra]),u=new Set([kt,cn,qn,vn,Aa,ba]),M=new Uint32Array(4),C=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let P=null,R=null;const l=[],E=[];let z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let O=!1,X=null,Y=null,w=null,Z=null;this._outputColorSpace=nn;let j=0,G=0,fe=null,q=-1,$=null;const te=new Lt,Ce=new Lt;let Ue=null;const k=new Ye(0);let _e=0,xe=t.width,Pe=t.height,ge=1,Oe=null,vt=null;const De=new Lt(0,0,xe,Pe),$e=new Lt(0,0,xe,Pe);let Qe=!1;const He=new ha,ht=new go;let ut=!1,Te=!1;const he=new Ft,me=new ve,be=new Lt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function ot(){return fe===null?ge:1}let L=i;function Mt(d,b){return t.getContext(d,b)}let Xe,Ve,ne,ct,we,Ne,g,c,y,Q,K,ie,le,H,V,ae,T,W,B,oe,ee,re,Ae;try{const d={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:f,preserveDrawingBuffer:h,powerPreference:S,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_o}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",de,!1),L===null){const b="webgl2";if(L=Mt(b,d),L===null)throw Mt(b)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Fe()}catch(d){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",de,!1),lt("WebGLRenderer: "+d.message),d}function Fe(){Xe=new nd(L),Xe.init(),ee=new Wu(L,Xe),Ve=new Xf(L,Xe,n,ee),ne=new Vu(L,Xe),Ve.reversedDepthBuffer&&_&&ne.buffers.depth.setReversed(!0),Y=L.createFramebuffer(),w=L.createFramebuffer(),Z=L.createFramebuffer(),ct=new ad(L),we=new Cu,Ne=new ku(L,Xe,ne,we,Ve,ee,ct),g=new td(I),c=new ol(L),re=new Wf(L,c),y=new id(L,c,ct,re),Q=new sd(L,y,c,re,ct),W=new od(L,Ve,Ne),V=new Kf(we),K=new bu(I,g,Xe,Ve,re,V),ie=new ju(I,we),le=new Pu,H=new Uu(Xe),T=new kf(I,g,ne,Q,A,f),ae=new Hu(I,Q,Ve),Ae=new Zu(L,ct,Ve,ne),B=new zf(L,Xe,ct),oe=new rd(L,Xe,ct),ct.programs=K.programs,I.capabilities=Ve,I.extensions=Xe,I.properties=we,I.renderLists=le,I.shadowMap=ae,I.state=ne,I.info=ct}D!==kt&&(z=new cd(D,t.width,t.height,s,r,a));const J=new Yu(I,L);this.xr=J,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const d=Xe.get("WEBGL_lose_context");d&&d.loseContext()},this.forceContextRestore=function(){const d=Xe.get("WEBGL_lose_context");d&&d.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(d){d!==void 0&&(ge=d,this.setSize(xe,Pe,!1))},this.getSize=function(d){return d.set(xe,Pe)},this.setSize=function(d,b,F=!0){if(J.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=d,Pe=b,t.width=Math.floor(d*ge),t.height=Math.floor(b*ge),F===!0&&(t.style.width=d+"px",t.style.height=b+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,d,b)},this.getDrawingBufferSize=function(d){return d.set(xe*ge,Pe*ge).floor()},this.setDrawingBufferSize=function(d,b,F){xe=d,Pe=b,ge=F,t.width=Math.floor(d*F),t.height=Math.floor(b*F),this.setViewport(0,0,d,b)},this.setEffects=function(d){if(D===kt){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(d){for(let b=0;b<d.length;b++)if(d[b].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(d||[])},this.getCurrentViewport=function(d){return d.copy(te)},this.getViewport=function(d){return d.copy(De)},this.setViewport=function(d,b,F,N){d.isVector4?De.set(d.x,d.y,d.z,d.w):De.set(d,b,F,N),ne.viewport(te.copy(De).multiplyScalar(ot()).round())},this.getScissor=function(d){return d.copy($e)},this.setScissor=function(d,b,F,N){d.isVector4?$e.set(d.x,d.y,d.z,d.w):$e.set(d,b,F,N),ne.scissor(Ce.copy($e).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(d){ne.setScissorTest(Qe=d)},this.setOpaqueSort=function(d){Oe=d},this.setTransparentSort=function(d){vt=d},this.getClearColor=function(d){return d.copy(T.getClearColor())},this.setClearColor=function(){T.setClearColor(...arguments)},this.getClearAlpha=function(){return T.getClearAlpha()},this.setClearAlpha=function(){T.setClearAlpha(...arguments)},this.clear=function(d=!0,b=!0,F=!0){let N=0;if(d){let U=!1;if(fe!==null){const ce=fe.texture.format;U=p.has(ce)}if(U){const ce=fe.texture.type,Se=u.has(ce),se=T.getClearColor(),pe=T.getClearAlpha(),Re=se.r,ye=se.g,ke=se.b;Se?(M[0]=Re,M[1]=ye,M[2]=ke,M[3]=pe,L.clearBufferuiv(L.COLOR,0,M)):(C[0]=Re,C[1]=ye,C[2]=ke,C[3]=pe,L.clearBufferiv(L.COLOR,0,C))}else N|=L.COLOR_BUFFER_BIT}b&&(N|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),F&&(N|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&L.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(d){d.setRenderer(this),X=d},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",de,!1),T.dispose(),le.dispose(),H.dispose(),Ne.dispose(),we.dispose(),g.dispose(),Q.dispose(),y.dispose(),re.dispose(),Ae.dispose(),K.dispose(),J.dispose(),J.removeEventListener("sessionstart",Ui),J.removeEventListener("sessionend",Oi),rn.stop()};function Le(d){d.preventDefault(),Xi("WebGLRenderer: Context Lost."),O=!0}function Ie(){Xi("WebGLRenderer: Context Restored."),O=!1;const d=ct.autoReset,b=ae.enabled,F=ae.autoUpdate,N=ae.needsUpdate,U=ae.type;Fe(),ct.autoReset=d,ae.enabled=b,ae.autoUpdate=F,ae.needsUpdate=N,ae.type=U}function de(d){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",d.statusMessage)}function Je(d){const b=d.target;b.removeEventListener("dispose",Je),St(b)}function St(d){$t(d),we.remove(d)}function $t(d){const b=we.get(d).programs;b!==void 0&&(b.forEach(function(F){K.releaseProgram(F)}),d.isShaderMaterial&&K.releaseShaderCache(d))}this.renderBufferDirect=function(d,b,F,N,U,ce){b===null&&(b=Ze);const Se=U.isMesh&&U.matrixWorld.determinantAffine()<0,se=uo(d,b,F,N,U);ne.setMaterial(N,Se);let pe=F.index,Re=1;if(N.wireframe===!0){if(pe=y.getWireframeAttribute(F),pe===void 0)return;Re=2}const ye=F.drawRange,ke=F.attributes.position;let Ee=ye.start*Re,We=(ye.start+ye.count)*Re;ce!==null&&(Ee=Math.max(Ee,ce.start*Re),We=Math.min(We,(ce.start+ce.count)*Re)),pe!==null?(Ee=Math.max(Ee,0),We=Math.min(We,pe.count)):ke!=null&&(Ee=Math.max(Ee,0),We=Math.min(We,ke.count));const pt=We-Ee;if(pt<0||pt===1/0)return;re.setup(U,N,se,F,pe);let rt,nt=B;if(pe!==null&&(rt=c.get(pe),nt=oe,nt.setIndex(rt)),U.isMesh)N.wireframe===!0?(ne.setLineWidth(N.wireframeLinewidth*ot()),nt.setMode(L.LINES)):nt.setMode(L.TRIANGLES);else if(U.isLine){let Tt=N.linewidth;Tt===void 0&&(Tt=1),ne.setLineWidth(Tt*ot()),U.isLineSegments?nt.setMode(L.LINES):U.isLineLoop?nt.setMode(L.LINE_LOOP):nt.setMode(L.LINE_STRIP)}else U.isPoints?nt.setMode(L.POINTS):U.isSprite&&nt.setMode(L.TRIANGLES);if(U.isBatchedMesh)if(Xe.get("WEBGL_multi_draw"))nt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Tt=U._multiDrawStarts,Me=U._multiDrawCounts,At=U._multiDrawCount,qe=pe?c.get(pe).bytesPerElement:1,an=we.get(N).currentProgram.getUniforms();for(let Rt=0;Rt<At;Rt++)an.setValue(L,"_gl_DrawID",Rt),nt.render(Tt[Rt]/qe,Me[Rt])}else if(U.isInstancedMesh)nt.renderInstances(Ee,pt,U.count);else if(F.isInstancedBufferGeometry){const Tt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Me=Math.min(F.instanceCount,Tt);nt.renderInstances(Ee,pt,Me)}else nt.render(Ee,pt)};function Ii(d,b,F,N){X!==null&&d.isNodeMaterial&&X.setObject(N,d),ut===!0&&V.setState(d,F,!1),d.transparent===!0&&d.side===Wt&&d.forceSinglePass===!1?(d.side=Dt,d.needsUpdate=!0,En(d,b,N),d.side=mn,d.needsUpdate=!0,En(d,b,N),d.side=Wt):En(d,b,N)}this.compile=function(d,b,F=null){F===null&&(F=d),X!==null&&X.renderStart(d,b,F),R=H.get(F),R.init(b),E.push(R),F.traverseVisible(function(U){U.isLight&&U.layers.test(b.layers)&&(R.pushLight(U),U.castShadow&&R.pushShadow(U))}),d!==F&&d.traverseVisible(function(U){U.isLight&&U.layers.test(b.layers)&&(R.pushLight(U),U.castShadow&&R.pushShadow(U))}),R.setupLights(),X!==null&&X.updateLights(R.state.lightsArray),Te=this.localClippingEnabled,ut=V.init(this.clippingPlanes,Te),ut===!0&&V.setGlobalState(this.clippingPlanes,b),X!==null&&ae.render(R.state.shadowsArray,F,b);const N=new Set;return d.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ce=U.material;if(ce)if(Array.isArray(ce))for(let Se=0;Se<ce.length;Se++){const se=ce[Se];Ii(se,F,b,U),N.add(se)}else Ii(ce,F,b,U),N.add(ce)}),R=E.pop(),X!==null&&X.renderEnd(),N},this.compileAsync=function(d,b,F=null){const N=this.compile(d,b,F);return new Promise(U=>{function ce(){if(N.forEach(function(Se){const pe=we.get(Se).currentProgram;(pe===void 0||pe.isReady())&&N.delete(Se)}),N.size===0){U(d);return}setTimeout(ce,10)}Xe.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let ti=null;function co(d){ti&&ti(d)}function Ui(){rn.stop()}function Oi(){rn.start()}const rn=new qa;rn.setAnimationLoop(co),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(d){ti=d,J.setAnimationLoop(d),d===null?rn.stop():rn.start()},J.addEventListener("sessionstart",Ui),J.addEventListener("sessionend",Oi),this.render=function(d,b){if(b!==void 0&&b.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;X!==null&&X.renderStart(d,b);const F=J.enabled===!0&&J.isPresenting===!0,N=z!==null&&(fe===null||F)&&z.begin(I,fe);if(d.matrixWorldAutoUpdate===!0&&d.updateMatrixWorld(),b.parent===null&&b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(b),b=J.getCamera()),d.isScene===!0&&d.onBeforeRender(I,d,b,fe),R=H.get(d,E.length),R.init(b),R.state.textureUnits=Ne.getTextureUnits(),E.push(R),he.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),b.isArrayCamera?ht.setFromArrayCamera(b):He.setFromProjectionMatrix(he,Ki,b.reversedDepth),Te=this.localClippingEnabled,ut=V.init(this.clippingPlanes,Te),P=le.get(d,l.length),P.init(),l.push(P),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){const Se=I.xr.getDepthSensingMesh();Se!==null&&ni(Se,b,-1/0,I.sortObjects)}ni(d,b,0,I.sortObjects),P.finish(),X!==null&&X.updateLights(R.state.lightsArray),I.sortObjects===!0&&P.sort(Oe,vt),it=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,it&&T.addToRenderList(P,d),this.info.autoReset===!0&&this.info.reset(),ut===!0&&V.beginShadows();const U=R.state.shadowsArray;if(ae.render(U,d,b),ut===!0&&V.endShadows(),(N&&z.hasRenderPass())===!1){const Se=P.opaque,se=P.transmissive;if(R.setupLights(),b.isArrayCamera){const pe=b.cameras;if(se.length>0)for(let Re=0,ye=pe.length;Re<ye;Re++){const ke=pe[Re];Bi(Se,se,d,ke)}it&&T.render(d);for(let Re=0,ye=pe.length;Re<ye;Re++){const ke=pe[Re];Fi(P,d,ke,ke.viewport)}}else se.length>0&&Bi(Se,se,d,b),it&&T.render(d),Fi(P,d,b)}fe!==null&&G===0&&(Ne.updateMultisampleRenderTarget(fe),Ne.updateRenderTargetMipmap(fe)),N&&z.end(I),d.isScene===!0&&d.onAfterRender(I,d,b),re.resetDefaultState(),q=-1,$=null,E.pop(),E.length>0?(R=E[E.length-1],Ne.setTextureUnits(R.state.textureUnits),ut===!0&&V.setGlobalState(I.clippingPlanes,R.state.camera)):R=null,l.pop(),l.length>0?P=l[l.length-1]:P=null,X!==null&&X.renderEnd()};function ni(d,b,F,N){if(d.visible===!1)return;if(d.layers.test(b.layers)){if(d.isGroup)F=d.renderOrder;else if(d.isLOD)d.autoUpdate===!0&&d.update(b);else if(d.isLight)R.pushLight(d),d.castShadow&&R.pushShadow(d);else if(d.isSprite){const Se=b.isArrayCamera?ht:He;if(!d.frustumCulled||d.intersectsFrustum(Se)){N&&be.setFromMatrixPosition(d.matrixWorld).applyMatrix4(he);const se=Q.update(d),pe=d.material;pe.visible&&P.push(d,se,pe,F,be.z,null,b)}}else if(d.isMesh||d.isLine||d.isPoints){const Se=b.isArrayCamera?ht:He;if(!d.frustumCulled||d.intersectsFrustum(Se)){const se=Q.update(d),pe=d.material;if(N&&(d.boundingSphere!==void 0?(d.boundingSphere===null&&d.computeBoundingSphere(),be.copy(d.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),be.copy(se.boundingSphere.center)),be.applyMatrix4(d.matrixWorld).applyMatrix4(he)),Array.isArray(pe)){const Re=se.groups;for(let ye=0,ke=Re.length;ye<ke;ye++){const Ee=Re[ye],We=pe[Ee.materialIndex];We&&We.visible&&P.push(d,se,We,F,be.z,Ee,b)}}else pe.visible&&P.push(d,se,pe,F,be.z,null,b)}}}const ce=d.children;for(let Se=0,se=ce.length;Se<se;Se++)ni(ce[Se],b,F,N)}function Fi(d,b,F,N){const{opaque:U,transmissive:ce,transparent:Se}=d;R.setupLightsView(F),ut===!0&&V.setGlobalState(I.clippingPlanes,F),N&&ne.viewport(te.copy(N)),U.length>0&&On(U,b,F),ce.length>0&&On(ce,b,F),Se.length>0&&On(Se,b,F),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Bi(d,b,F,N){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[N.id]===void 0){const Ee=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[N.id]=new zt(1,1,{generateMipmaps:!0,type:Ee?Zt:kt,minFilter:Yt,samples:Math.max(4,Ve.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const ce=R.state.transmissionRenderTarget[N.id],Se=N.viewport||te;ce.setSize(Se.z*I.transmissionResolutionScale,Se.w*I.transmissionResolutionScale);const se=I.getRenderTarget(),pe=I.getActiveCubeFace(),Re=I.getActiveMipmapLevel();I.setRenderTarget(ce),I.getClearColor(k),_e=I.getClearAlpha(),_e<1&&I.setClearColor(16777215,.5),I.clear(),it&&T.render(F);const ye=I.toneMapping;I.toneMapping=jt;const ke=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),R.setupLightsView(N),ut===!0&&V.setGlobalState(I.clippingPlanes,N),On(d,F,N),Ne.updateMultisampleRenderTarget(ce),Ne.updateRenderTargetMipmap(ce),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let We=0,pt=b.length;We<pt;We++){const rt=b[We],{object:nt,geometry:Tt,material:Me,group:At}=rt;if(Me.side===Wt&&nt.layers.test(N.layers)){const qe=Me.side;Me.side=Dt,Me.needsUpdate=!0,Gi(nt,F,N,Tt,Me,At),Me.side=qe,Me.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ne.updateMultisampleRenderTarget(ce),Ne.updateRenderTargetMipmap(ce))}I.setRenderTarget(se,pe,Re),I.setClearColor(k,_e),ke!==void 0&&(N.viewport=ke),I.toneMapping=ye}function On(d,b,F){const N=b.isScene===!0?b.overrideMaterial:null;for(let U=0,ce=d.length;U<ce;U++){const Se=d[U],{object:se,geometry:pe,group:Re}=Se;let ye=Se.material;ye.allowOverride===!0&&N!==null&&(ye=N),se.layers.test(F.layers)&&Gi(se,b,F,pe,ye,Re)}}function Gi(d,b,F,N,U,ce){X!==null&&U.isNodeMaterial&&X.setObject(d,U),d.onBeforeRender(I,b,F,N,U,ce),d.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,d.matrixWorld),d.normalMatrix.getNormalMatrix(d.modelViewMatrix),U.onBeforeRender(I,b,F,N,d,ce),U.transparent===!0&&U.side===Wt&&U.forceSinglePass===!1?(U.side=Dt,U.needsUpdate=!0,I.renderBufferDirect(F,b,N,U,d,ce),U.side=mn,U.needsUpdate=!0,I.renderBufferDirect(F,b,N,U,d,ce),U.side=Wt):I.renderBufferDirect(F,b,N,U,d,ce),d.onAfterRender(I,b,F,N,U,ce)}function Hi(d){let b=0;for(const F of d)F.texture!==null&&b++;return b}function En(d,b,F){b.isScene!==!0&&(b=Ze);const N=we.get(d),U=R.state.lights,ce=R.state.shadowsArray,Se=U.state.version,se=K.getParameters(d,U.state,ce,b,F,R.state.lightProbeGridArray),pe=K.getProgramCacheKey(se);let Re=N.programs;N.environment=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?b.environment:null,N.fog=b.fog;const ye=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap;N.envMap=g.get(d.envMap||N.environment,ye),N.envMapRotation=N.environment!==null&&d.envMap===null?b.environmentRotation:d.envMapRotation,Re===void 0&&(d.addEventListener("dispose",Je),Re=new Map,N.programs=Re,N.programVariants=new Map);let ke=Re.get(pe);if(ke!==void 0){if(N.currentProgram===ke&&N.lightsStateVersion===Se)return ki(d,se),ke}else se.uniforms=K.getUniforms(d),X!==null&&d.isNodeMaterial&&X.build(d,F,se),d.onBeforeCompile(se,I),ke=K.acquireProgram(se,pe),Re.set(pe,ke),N.uniforms=se.uniforms;const Ee=N.uniforms;return(!d.isShaderMaterial&&!d.isRawShaderMaterial||d.clipping===!0)&&(Ee.clippingPlanes=V.uniform),ki(d,se),N.needsLights=po(d),N.lightsStateVersion=Se,N.needsLights&&(Ee.ambientLightColor.value=U.state.ambient,Ee.lightProbe.value=U.state.probe,Ee.sunLights.value=U.state.sun,Ee.sunLightShadows.value=U.state.sunShadow,Ee.directionalLights.value=U.state.directional,Ee.directionalLightShadows.value=U.state.directionalShadow,Ee.spotLights.value=U.state.spot,Ee.spotLightShadows.value=U.state.spotShadow,Ee.rectAreaLights.value=U.state.rectArea,Ee.ltc_1.value=U.state.rectAreaLTC1,Ee.ltc_2.value=U.state.rectAreaLTC2,Ee.pointLights.value=U.state.point,Ee.pointLightShadows.value=U.state.pointShadow,Ee.hemisphereLights.value=U.state.hemi,Ee.sunShadowMatrix.value=U.state.sunShadowMatrix,Ee.sunShadowCascade.value=U.state.sunShadowCascade,Ee.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Ee.spotLightMatrix.value=U.state.spotLightMatrix,Ee.spotLightMap.value=U.state.spotLightMap,Ee.pointShadowMatrix.value=U.state.pointShadowMatrix),N.numLightProbeGrids=Hi(R.state.lightProbeGridArray),N.currentProgram=ke,N.uniformsList=null,ke}function fo(d,b,F,N,U){const ce=we.get(d),Se=ce.currentProgram.id+","+N+","+U;let se=ce.programVariants.get(Se);return se===void 0?(se=En(d,b,F),ce.programVariants.set(Se,se)):(ce.currentProgram=se,ce.uniformsList=null,ce.outputColorSpace=N,ce.toneMapping=U),se}function Vi(d){if(d.uniformsList===null){const b=d.currentProgram.getUniforms();d.uniformsList=Xn.seqWithValue(b.seq,d.uniforms)}return d.uniformsList}function ki(d,b){const F=we.get(d);F.outputColorSpace=b.outputColorSpace,F.batching=b.batching,F.batchingColor=b.batchingColor,F.instancing=b.instancing,F.instancingColor=b.instancingColor,F.instancingMorph=b.instancingMorph,F.skinning=b.skinning,F.morphTargets=b.morphTargets,F.morphNormals=b.morphNormals,F.morphColors=b.morphColors,F.morphTargetsCount=b.morphTargetsCount,F.numClippingPlanes=b.numClippingPlanes,F.numIntersection=b.numClipIntersection,F.vertexAlphas=b.vertexAlphas,F.vertexTangents=b.vertexTangents,F.toneMapping=b.toneMapping}function uo(d,b,F,N,U){b.isScene!==!0&&(b=Ze),Ne.resetTextureUnits();const ce=b.fog,Se=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?b.environment:null,se=fe===null?I.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:st.workingColorSpace,pe=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,Re=g.get(N.envMap||Se,pe),ye=N.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,ke=!!F.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Ee=!!F.morphAttributes.position,We=!!F.morphAttributes.normal,pt=!!F.morphAttributes.color;let rt=jt;N.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(rt=I.toneMapping);const nt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Tt=nt!==void 0?nt.length:0,Me=we.get(N),At=R.state.lights;if(ut===!0&&(Te===!0||d!==$)){const ft=d===$&&N.id===q;V.setState(N,d,ft)}let qe=!1,an=!1;N.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==At.state.version||U.isBatchedMesh&&Me.batching===!1||!U.isBatchedMesh&&Me.batching===!0||U.isBatchedMesh&&Me.batchingColor===!0&&U._colorsTexture===null||U.isBatchedMesh&&Me.batchingColor===!1&&U._colorsTexture!==null||U.isInstancedMesh&&Me.instancing===!1||!U.isInstancedMesh&&Me.instancing===!0||U.isSkinnedMesh&&Me.skinning===!1||!U.isSkinnedMesh&&Me.skinning===!0||U.isInstancedMesh&&Me.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Me.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Me.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Me.instancingMorph===!1&&U.morphTexture!==null||Me.envMap!==Re||N.fog===!0&&Me.fog!==ce||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==V.numPlanes||Me.numIntersection!==V.numIntersection)||Me.vertexAlphas!==ye||Me.vertexTangents!==ke||Me.morphTargets!==Ee||Me.morphNormals!==We||Me.morphColors!==pt||Me.morphTargetsCount!==Tt||Me.numLightProbeGrids!==Hi(R.state.lightProbeGridArray)?qe=!0:(Me.outputColorSpace!==se||Me.toneMapping!==rt)&&(an=!0):(qe=!0,Me.__version=N.version);let Rt=Me.currentProgram;(qe===!0||an===!0)&&(Rt=an===!0?fo(N,b,U,se,rt):En(N,b,U),X&&N.isNodeMaterial&&X.onUpdateProgram(N,Rt,Me));let Fn=!1,Qt=!1,on=!1;const Ke=Rt.getUniforms(),xt=Me.uniforms;if(ne.useProgram(Rt.program)&&(Fn=!0,Qt=!0,on=!0),N.id!==q&&(q=N.id,Qt=!0),Fn||$!==d){ne.buffers.depth.getReversed()&&d.reversedDepth!==!0&&(d._reversedDepth=!0,d.updateProjectionMatrix()),Ke.setValue(L,"projectionMatrix",d.projectionMatrix),Ke.setValue(L,"viewMatrix",d.matrixWorldInverse);const Et=Ke.map.cameraPosition;Et!==void 0&&Et.setValue(L,me.setFromMatrixPosition(d.matrixWorld)),Ve.logarithmicDepthBuffer&&Ke.setValue(L,"logDepthBufFC",2/(Math.log(d.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&Ke.setValue(L,"isOrthographic",d.isOrthographicCamera===!0),$!==d&&($=d,Qt=!0,on=!0)}if(Me.needsLights&&(At.state.sunShadowMap.length>0&&Ke.setValue(L,"sunShadowMap",At.state.sunShadowMap,Ne),At.state.directionalShadowMap.length>0&&Ke.setValue(L,"directionalShadowMap",At.state.directionalShadowMap,Ne),At.state.spotShadowMap.length>0&&Ke.setValue(L,"spotShadowMap",At.state.spotShadowMap,Ne),At.state.pointShadowMap.length>0&&Ke.setValue(L,"pointShadowMap",At.state.pointShadowMap,Ne)),U.isSkinnedMesh){Ke.setOptional(L,U,"bindMatrix"),Ke.setOptional(L,U,"bindMatrixInverse");const ft=U.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),Ke.setValue(L,"boneTexture",ft.boneTexture,Ne))}U.isBatchedMesh&&(Ke.setOptional(L,U,"batchingTexture"),Ke.setValue(L,"batchingTexture",U._matricesTexture,Ne),Ke.setOptional(L,U,"batchingIdTexture"),Ke.setValue(L,"batchingIdTexture",U._indirectTexture,Ne),Ke.setOptional(L,U,"batchingColorTexture"),U._colorsTexture!==null&&Ke.setValue(L,"batchingColorTexture",U._colorsTexture,Ne));const Ot=F.morphAttributes;if((Ot.position!==void 0||Ot.normal!==void 0||Ot.color!==void 0)&&W.update(U,F,Rt),(Qt||Me.receiveShadow!==U.receiveShadow)&&(Me.receiveShadow=U.receiveShadow,Ke.setValue(L,"receiveShadow",U.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&b.environment!==null&&(xt.envMapIntensity.value=b.environmentIntensity),xt.dfgLUT!==void 0&&(xt.dfgLUT.value=Qu()),Qt){if(Ke.setValue(L,"toneMappingExposure",I.toneMappingExposure),Me.needsLights&&ho(xt,on),ce&&N.fog===!0&&ie.refreshFogUniforms(xt,ce),ie.refreshMaterialUniforms(xt,N,ge,Pe,R.state.transmissionRenderTarget[d.id]),Me.needsLights&&Me.numLightProbeGrids>0){const ft=x;let Et=0;for(const Xt of R.state.lightProbeGridArray)Xt.texture!==null&&(ft.textures[Et]=Xt.texture,ft.min[Et]=Xt.boundingBox.min,ft.max[Et]=Xt.boundingBox.max,ft.resolution[Et]=Xt.resolution,Et++);for(const Xt in ft)ft[Xt].length=Et;xt.probesSH.value=ft.textures,xt.probesMin.value=ft.min,xt.probesMax.value=ft.max,xt.probesResolution.value=ft.resolution}Xn.upload(L,Vi(Me),xt,Ne)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(Xn.upload(L,Vi(Me),xt,Ne),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&Ke.setValue(L,"center",U.center),Ke.setValue(L,"modelViewMatrix",U.modelViewMatrix),Ke.setValue(L,"normalMatrix",U.normalMatrix),Ke.setValue(L,"modelMatrix",U.matrixWorld),N.uniformsGroups!==void 0){const ft=N.uniformsGroups;for(let Et=0,Xt=ft.length;Et<Xt;Et++){const zi=ft[Et];Ae.update(zi,Rt),Ae.bind(zi,Rt)}}return Rt}function ho(d,b){d.ambientLightColor.needsUpdate=b,d.lightProbe.needsUpdate=b,d.sunLights.needsUpdate=b,d.sunLightShadows.needsUpdate=b,d.directionalLights.needsUpdate=b,d.directionalLightShadows.needsUpdate=b,d.pointLights.needsUpdate=b,d.pointLightShadows.needsUpdate=b,d.spotLights.needsUpdate=b,d.spotLightShadows.needsUpdate=b,d.rectAreaLights.needsUpdate=b,d.hemisphereLights.needsUpdate=b}function po(d){return d.isMeshLambertMaterial||d.isMeshToonMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isShadowMaterial||d.isShaderMaterial&&d.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(d,b,F){const N=we.get(d);N.__autoAllocateDepthBuffer=d.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),we.get(d.texture).__webglTexture=b,we.get(d.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:F,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(d,b){const F=we.get(d);F.__webglFramebuffer=b,F.__useDefaultFramebuffer=b===void 0},this.setRenderTarget=function(d,b=0,F=0){fe=d,j=b,G=F;let N=null,U=!1,ce=!1;if(d){const se=we.get(d);if(se.__useDefaultFramebuffer!==void 0){ne.bindFramebuffer(L.FRAMEBUFFER,se.__webglFramebuffer),te.copy(d.viewport),Ce.copy(d.scissor),Ue=d.scissorTest,ne.viewport(te),ne.scissor(Ce),ne.setScissorTest(Ue),q=-1;return}else if(se.__webglFramebuffer===void 0)Ne.setupRenderTarget(d);else if(se.__hasExternalTextures)Ne.rebindTextures(d,we.get(d.texture).__webglTexture,we.get(d.depthTexture).__webglTexture);else if(d.depthBuffer){const ye=d.depthTexture;if(se.__boundDepthTexture!==ye){if(ye!==null&&we.has(ye)&&(d.width!==ye.image.width||d.height!==ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(d)}}const pe=d.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(ce=!0);const Re=we.get(d).__webglFramebuffer;d.isWebGLCubeRenderTarget?(Array.isArray(Re[b])?N=Re[b][F]:N=Re[b],U=!0):d.samples>0&&Ne.useMultisampledRTT(d)===!1?N=we.get(d).__webglMultisampledFramebuffer:Array.isArray(Re)?N=Re[F]:N=Re,te.copy(d.viewport),Ce.copy(d.scissor),Ue=d.scissorTest}else te.copy(De).multiplyScalar(ge).floor(),Ce.copy($e).multiplyScalar(ge).floor(),Ue=Qe;if(F!==0&&(N=Y),ne.bindFramebuffer(L.FRAMEBUFFER,N)&&ne.drawBuffers(d,N),ne.viewport(te),ne.scissor(Ce),ne.setScissorTest(Ue),U){const se=we.get(d.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+b,se.__webglTexture,F)}else if(ce){const se=b;for(let pe=0;pe<d.textures.length;pe++){const Re=we.get(d.textures[pe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+pe,Re.__webglTexture,F,se)}}else if(d!==null&&F!==0){const se=we.get(d.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,se.__webglTexture,F)}q=-1};function Wi(d){const b=we.get(d);return(b.__readFormat!==d.format||b.__readType!==d.type)&&(b.__readFormat=d.format,b.__readType=d.type,b.__formatReadable=Ve.textureFormatReadable(d.format),b.__typeReadable=Ve.textureTypeReadable(d.type)),b}this.readRenderTargetPixels=function(d,b,F,N,U,ce,Se,se=0){if(!(d&&d.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=we.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&Se!==void 0&&(pe=pe[Se],Array.isArray(pe)&&(pe=pe[0])),pe){ne.bindFramebuffer(L.FRAMEBUFFER,pe);try{const Re=d.textures[se],ye=Re.format,ke=Re.type;d.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+se);const Ee=Wi(Re);if(Ee.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}b>=0&&b<=d.width-N&&F>=0&&F<=d.height-U&&L.readPixels(b,F,N,U,ee.convert(ye),ee.convert(ke),ce)}finally{const Re=fe!==null?we.get(fe).__webglFramebuffer:null;ne.bindFramebuffer(L.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(d,b,F,N,U,ce,Se,se=0){if(!(d&&d.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=we.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&Se!==void 0&&(pe=pe[Se],Array.isArray(pe)&&(pe=pe[0])),pe)if(b>=0&&b<=d.width-N&&F>=0&&F<=d.height-U){ne.bindFramebuffer(L.FRAMEBUFFER,pe);const Re=d.textures[se],ye=Re.format,ke=Re.type;d.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+se);const Ee=Wi(Re);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const We=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,We),L.bufferData(L.PIXEL_PACK_BUFFER,ce.byteLength,L.STREAM_READ),L.readPixels(b,F,N,U,ee.convert(ye),ee.convert(ke),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);const pt=fe!==null?we.get(fe).__webglFramebuffer:null;ne.bindFramebuffer(L.FRAMEBUFFER,pt);const rt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await vo(L,rt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,We),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ce),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(We),L.deleteSync(rt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(d,b=null,F=0){const N=Math.pow(2,-F),U=Math.floor(d.image.width*N),ce=Math.floor(d.image.height*N),Se=b!==null?b.x:0,se=b!==null?b.y:0;Ne.setTexture2D(d,0),L.copyTexSubImage2D(L.TEXTURE_2D,F,0,0,Se,se,U,ce),ne.unbindTexture()},this.copyTextureToTexture=function(d,b,F=null,N=null,U=0,ce=0){let Se,se,pe,Re,ye,ke,Ee,We,pt;const rt=d.isCompressedTexture?d.mipmaps[ce]:d.image;if(F!==null)Se=F.max.x-F.min.x,se=F.max.y-F.min.y,pe=F.isBox3?F.max.z-F.min.z:1,Re=F.min.x,ye=F.min.y,ke=F.isBox3?F.min.z:0;else{const Ke=Math.pow(2,-U);Se=Math.floor(rt.width*Ke),se=Math.floor(rt.height*Ke),d.isDataArrayTexture?pe=rt.depth:d.isData3DTexture?pe=Math.floor(rt.depth*Ke):pe=1,Re=0,ye=0,ke=0}N!==null?(Ee=N.x,We=N.y,pt=N.z):(Ee=0,We=0,pt=0);const nt=ee.convert(b.format),Tt=ee.convert(b.type);let Me;b.isData3DTexture?(Ne.setTexture3D(b,0),Me=L.TEXTURE_3D):b.isDataArrayTexture||b.isCompressedArrayTexture?(Ne.setTexture2DArray(b,0),Me=L.TEXTURE_2D_ARRAY):(Ne.setTexture2D(b,0),Me=L.TEXTURE_2D),ne.activeTexture(L.TEXTURE0),ne.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,b.flipY),ne.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),ne.pixelStorei(L.UNPACK_ALIGNMENT,b.unpackAlignment);const At=ne.getParameter(L.UNPACK_ROW_LENGTH),qe=ne.getParameter(L.UNPACK_IMAGE_HEIGHT),an=ne.getParameter(L.UNPACK_SKIP_PIXELS),Rt=ne.getParameter(L.UNPACK_SKIP_ROWS),Fn=ne.getParameter(L.UNPACK_SKIP_IMAGES);ne.pixelStorei(L.UNPACK_ROW_LENGTH,rt.width),ne.pixelStorei(L.UNPACK_IMAGE_HEIGHT,rt.height),ne.pixelStorei(L.UNPACK_SKIP_PIXELS,Re),ne.pixelStorei(L.UNPACK_SKIP_ROWS,ye),ne.pixelStorei(L.UNPACK_SKIP_IMAGES,ke);const Qt=d.isDataArrayTexture||d.isData3DTexture,on=b.isDataArrayTexture||b.isData3DTexture;if(d.isDepthTexture){const Ke=we.get(d),xt=we.get(b),Ot=we.get(Ke.__renderTarget),ft=we.get(xt.__renderTarget);ne.bindFramebuffer(L.READ_FRAMEBUFFER,Ot.__webglFramebuffer),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Et=0;Et<pe;Et++)Qt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(d).__webglTexture,U,ke+Et),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(b).__webglTexture,ce,pt+Et)),L.blitFramebuffer(Re,ye,Re+Se,ye+se,Ee,We,Ee+Se,We+se,L.DEPTH_BUFFER_BIT,L.NEAREST);ne.bindFramebuffer(L.READ_FRAMEBUFFER,null),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(U!==0||d.isRenderTargetTexture||we.has(d)){const Ke=we.get(d),xt=we.get(b);ne.bindFramebuffer(L.READ_FRAMEBUFFER,w),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,Z);for(let Ot=0;Ot<pe;Ot++)Qt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ke.__webglTexture,U,ke+Ot):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ke.__webglTexture,U),on?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xt.__webglTexture,ce,pt+Ot):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xt.__webglTexture,ce),U!==0?L.blitFramebuffer(Re,ye,Re+Se,ye+se,Ee,We,Ee+Se,We+se,L.COLOR_BUFFER_BIT,L.NEAREST):on?L.copyTexSubImage3D(Me,ce,Ee,We,pt+Ot,Re,ye,Se,se):L.copyTexSubImage2D(Me,ce,Ee,We,Re,ye,Se,se);ne.bindFramebuffer(L.READ_FRAMEBUFFER,null),ne.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else on?d.isDataTexture||d.isData3DTexture?L.texSubImage3D(Me,ce,Ee,We,pt,Se,se,pe,nt,Tt,rt.data):b.isCompressedArrayTexture?L.compressedTexSubImage3D(Me,ce,Ee,We,pt,Se,se,pe,nt,rt.data):L.texSubImage3D(Me,ce,Ee,We,pt,Se,se,pe,nt,Tt,rt):d.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ce,Ee,We,Se,se,nt,Tt,rt.data):d.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ce,Ee,We,rt.width,rt.height,nt,rt.data):L.texSubImage2D(L.TEXTURE_2D,ce,Ee,We,Se,se,nt,Tt,rt);ne.pixelStorei(L.UNPACK_ROW_LENGTH,At),ne.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qe),ne.pixelStorei(L.UNPACK_SKIP_PIXELS,an),ne.pixelStorei(L.UNPACK_SKIP_ROWS,Rt),ne.pixelStorei(L.UNPACK_SKIP_IMAGES,Fn),ce===0&&b.generateMipmaps===!0&&b.mipmapsAutoUpdate===!0&&L.generateMipmap(Me),ne.unbindTexture()},this.initRenderTarget=function(d){we.get(d).__webglFramebuffer===void 0&&Ne.setupRenderTarget(d)},this.initTexture=function(d){d.isCubeTexture?Ne.setTextureCube(d,0):d.isData3DTexture?Ne.setTexture3D(d,0):d.isDataArrayTexture||d.isCompressedArrayTexture?Ne.setTexture2DArray(d,0):Ne.setTexture2D(d,0),ne.unbindTexture()},this.resetState=function(){j=0,G=0,fe=null,ne.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(n),t.unpackColorSpace=st._getUnpackColorSpace()}}function ra(e,n){if(n===Cs)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(n===Ti||n===Ha){let t=e.getIndex();if(t===null){const a=[],o=e.getAttribute("position");if(o!==void 0){for(let s=0;s<o.count;s++)a.push(s);e.setIndex(a),t=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}const i=t.count-2,r=[];if(n===Ti)for(let a=1;a<=i;a++)r.push(t.getX(0)),r.push(t.getX(a)),r.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(r.push(t.getX(a)),r.push(t.getX(a+1)),r.push(t.getX(a+2))):(r.push(t.getX(a+2)),r.push(t.getX(a+1)),r.push(t.getX(a)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),e.setIndex(r),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",n),e}function eh(e){const n=new Map,t=new Map,i=e.clone();return ao(e,i,function(r,a){n.set(a,r),t.set(r,a)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;const a=r,o=n.get(r),s=o.skeleton.bones;a.skeleton=o.skeleton.clone(),a.bindMatrix.copy(o.bindMatrix),a.skeleton.bones=s.map(function(f){return t.get(f)}),a.bind(a.skeleton,a.bindMatrix)}),i}function ao(e,n,t){t(e,n);for(let i=0;i<e.children.length;i++)ao(e.children[i],n.children[i],t)}class th extends Ls{constructor(n){super(n),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new oh(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new ah(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new ih(t)}),this.register(function(t){return new aa(t,Ge.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new aa(t,Ge.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Eh(t)})}load(n,t,i,r){const a=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const h=wn.extractUrlBase(n);o=wn.resolveURL(h,this.path)}else o=wn.extractUrlBase(n);this.manager.itemStart(n);const s=function(h){r?r(h):console.error(h),a.manager.itemError(n),a.manager.itemEnd(n)},f=new Va(this.manager);f.setPriority(this.priority),f.setCache(this.cache),f.setPath(this.path),f.setResponseType("arraybuffer"),f.setRequestHeader(this.requestHeader),f.setWithCredentials(this.withCredentials),f.load(n,function(h){try{a.parse(h,o,function(S){t(S),a.manager.itemEnd(n)},s)}catch(S){s(S)}},i,s)}setDRACOLoader(n){return this.dracoLoader=n,this}setKTX2Loader(n){return this.ktx2Loader=n,this}setMeshoptDecoder(n){return this.meshoptDecoder=n,this}register(n){return this.pluginCallbacks.indexOf(n)===-1&&this.pluginCallbacks.push(n),this}unregister(n){return this.pluginCallbacks.indexOf(n)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(n),1),this}parse(n,t,i,r){let a;const o={},s={},f=new TextDecoder;if(typeof n=="string")a=JSON.parse(n);else if(n instanceof ArrayBuffer)if(f.decode(new Uint8Array(n,0,4))===oo){try{o[Ge.KHR_BINARY_GLTF]=new Mh(n)}catch(v){r&&r(v);return}a=JSON.parse(o[Ge.KHR_BINARY_GLTF].content)}else a=JSON.parse(f.decode(n));else a=n;if(a.asset===void 0||a.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const h=new Ih(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});h.fileLoader.setRequestHeader(this.requestHeader);for(let S=0;S<this.pluginCallbacks.length;S++){const v=this.pluginCallbacks[S](h);v.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[v.name]=v,o[v.name]=!0}if(a.extensionsUsed)for(let S=0;S<a.extensionsUsed.length;++S){const v=a.extensionsUsed[S],_=a.extensionsRequired||[];switch(v){case Ge.KHR_MATERIALS_UNLIT:o[v]=new rh;break;case Ge.KHR_DRACO_MESH_COMPRESSION:o[v]=new xh(a,this.dracoLoader);break;case Ge.KHR_TEXTURE_TRANSFORM:o[v]=new Th;break;case Ge.KHR_MESH_QUANTIZATION:o[v]=new Rh;break;default:_.indexOf(v)>=0&&s[v]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+v+'".')}}h.setExtensions(o),h.setPlugins(s),h.parse(i,r)}parseAsync(n,t){const i=this;return new Promise(function(r,a){i.parse(n,t,r,a)})}}function nh(){let e={};return{get:function(n){return e[n]},add:function(n,t){e[n]=t},remove:function(n){delete e[n]},removeAll:function(){e={}}}}function dt(e,n,t){const i=e.json.materials[n];return i.extensions&&i.extensions[t]?i.extensions[t]:null}const Ge={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class ih{constructor(n){this.parser=n,this.name=Ge.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const n=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&n._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(n){const t=this.parser,i="light:"+n;let r=t.cache.get(i);if(r)return r;const a=t.json,f=((a.extensions&&a.extensions[this.name]||{}).lights||[])[n];let h;const S=new Ye(16777215);f.color!==void 0&&S.setRGB(f.color[0],f.color[1],f.color[2],Bt);const v=f.range!==void 0?f.range:0;switch(f.type){case"directional":h=new Ri(S),h.target.position.set(0,0,-1),h.add(h.target);break;case"point":h=new Wa(S),h.distance=v;break;case"spot":h=new ka(S),h.distance=v,f.spot=f.spot||{},f.spot.innerConeAngle=f.spot.innerConeAngle!==void 0?f.spot.innerConeAngle:0,f.spot.outerConeAngle=f.spot.outerConeAngle!==void 0?f.spot.outerConeAngle:Math.PI/4,h.angle=f.spot.outerConeAngle,h.penumbra=1-f.spot.innerConeAngle/f.spot.outerConeAngle,h.target.position.set(0,0,-1),h.add(h.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+f.type)}return h.position.set(0,0,0),Ht(h,f),f.intensity!==void 0&&(h.intensity=f.intensity),h.name=t.createUniqueName(f.name||"light_"+n),r=Promise.resolve(h),t.cache.add(i,r),r}getDependency(n,t){if(n==="light")return this._loadLight(t)}createNodeAttachment(n){const t=this,i=this.parser,a=i.json.nodes[n],s=(a.extensions&&a.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(f){return i._getNodeRef(t.cache,s,f)})}}class rh{constructor(){this.name=Ge.KHR_MATERIALS_UNLIT}getMaterialType(){return bn}extendParams(n,t,i){const r=[];n.color=new Ye(1,1,1),n.opacity=1;const a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const o=a.baseColorFactor;n.color.setRGB(o[0],o[1],o[2],Bt),n.opacity=o[3]}a.baseColorTexture!==void 0&&r.push(i.assignTexture(n,"map",a.baseColorTexture,nn))}return Promise.all(r)}}class ah{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(n,t){const i=dt(this.parser,n,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}}class oh{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_CLEARCOAT}getMaterialType(n){return dt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=dt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){const a=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(a,a)}return Promise.all(r)}}class sh{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(n){return dt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=dt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}}class lh{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_DISPERSION}getMaterialType(n){return dt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=dt(this.parser,n,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}}class ch{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_IRIDESCENCE}getMaterialType(n){return dt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=dt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}}class fh{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_SHEEN}getMaterialType(n){return dt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=dt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];if(t.sheenColor=new Ye(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){const a=i.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Bt)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,nn)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}}class dh{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_TRANSMISSION}getMaterialType(n){return dt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=dt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}}class uh{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_VOLUME}getMaterialType(n){return dt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=dt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;const a=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ye().setRGB(a[0],a[1],a[2],Bt),Promise.all(r)}}class hh{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_IOR}getMaterialType(n){return dt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=dt(this.parser,n,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class ph{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_SPECULAR}getMaterialType(n){return dt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=dt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));const a=i.specularColorFactor||[1,1,1];return t.specularColor=new Ye().setRGB(a[0],a[1],a[2],Bt),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,nn)),Promise.all(r)}}class mh{constructor(n){this.parser=n,this.name=Ge.EXT_MATERIALS_BUMP}getMaterialType(n){return dt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=dt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}}class _h{constructor(n){this.parser=n,this.name=Ge.KHR_MATERIALS_ANISOTROPY}getMaterialType(n){return dt(this.parser,n,this.name)!==null?Ut:null}extendMaterialParams(n,t){const i=dt(this.parser,n,this.name);if(i===null)return Promise.resolve();const r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}}class gh{constructor(n){this.parser=n,this.name=Ge.KHR_TEXTURE_BASISU}loadTexture(n){const t=this.parser,i=t.json,r=i.textures[n];if(!r.extensions||!r.extensions[this.name])return null;const a=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(n,a.source,o)}}class vh{constructor(n){this.parser=n,this.name=Ge.EXT_TEXTURE_WEBP}loadTexture(n){const t=this.name,i=this.parser,r=i.json,a=r.textures[n];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],s=r.images[o.source];let f=i.textureLoader;if(s.uri){const h=i.options.manager.getHandler(s.uri);h!==null&&(f=h)}return i.loadTextureImage(n,o.source,f)}}class Sh{constructor(n){this.parser=n,this.name=Ge.EXT_TEXTURE_AVIF}loadTexture(n){const t=this.name,i=this.parser,r=i.json,a=r.textures[n];if(!a.extensions||!a.extensions[t])return null;const o=a.extensions[t],s=r.images[o.source];let f=i.textureLoader;if(s.uri){const h=i.options.manager.getHandler(s.uri);h!==null&&(f=h)}return i.loadTextureImage(n,o.source,f)}}class aa{constructor(n,t){this.name=t,this.parser=n}loadBufferView(n){const t=this.parser.json,i=t.bufferViews[n];if(i.extensions&&i.extensions[this.name]){const r=i.extensions[this.name],a=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(s){const f=r.byteOffset||0,h=r.byteLength||0,S=r.count,v=r.byteStride,_=new Uint8Array(s,f,h);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(S,v,_,r.mode,r.filter).then(function(m){return m.buffer}):o.ready.then(function(){const m=new ArrayBuffer(S*v);return o.decodeGltfBuffer(new Uint8Array(m),S,v,_,r.mode,r.filter),m})})}else return null}}class Eh{constructor(n){this.name=Ge.EXT_MESH_GPU_INSTANCING,this.parser=n}createNodeMesh(n){const t=this.parser.json,i=t.nodes[n];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const r=t.meshes[i.mesh];for(const h of r.primitives)if(h.mode!==yt.TRIANGLES&&h.mode!==yt.TRIANGLE_STRIP&&h.mode!==yt.TRIANGLE_FAN&&h.mode!==void 0)return null;const o=i.extensions[this.name].attributes,s=[],f={};for(const h in o)s.push(this.parser.getDependency("accessor",o[h]).then(S=>(f[h]=S,f[h])));return s.length<1?null:(s.push(this.parser.createNodeMesh(n)),Promise.all(s).then(h=>{const S=h.pop(),v=S.isGroup?S.children:[S],_=h[0].count,m=[];for(const A of v){const D=new Ft,p=new ve,u=new Zn,M=new ve(1,1,1),C=new Ps(A.geometry,A.material,_);for(let P=0;P<_;P++)f.TRANSLATION&&p.fromBufferAttribute(f.TRANSLATION,P),f.ROTATION&&u.fromBufferAttribute(f.ROTATION,P),f.SCALE&&M.fromBufferAttribute(f.SCALE,P),C.setMatrixAt(P,D.compose(p,u,M));let x=null;for(const P in f)if(P==="_COLOR_0"){const R=f[P];C.instanceColor=new Nr(R.array,R.itemSize,R.normalized)}else if(P!=="TRANSLATION"&&P!=="ROTATION"&&P!=="SCALE"){if(x===null){const l=C.geometry;x=new Qn,x.name=l.name;for(const E in l.attributes)x.setAttribute(E,l.attributes[E]);for(const E in l.morphAttributes)x.morphAttributes[E]=l.morphAttributes[E];l.index!==null&&x.setIndex(l.index),x.morphTargetsRelative=l.morphTargetsRelative;for(const E of l.groups)x.addGroup(E.start,E.count,E.materialIndex);l.boundingBox!==null&&(x.boundingBox=l.boundingBox.clone()),l.boundingSphere!==null&&(x.boundingSphere=l.boundingSphere.clone()),x.drawRange.start=l.drawRange.start,x.drawRange.count=l.drawRange.count,x.userData=Object.assign({},l.userData),C.geometry=x}const R=f[P];x.setAttribute(P,new Nr(R.array,R.itemSize,R.normalized))}za.prototype.copy.call(C,A),this.parser.assignFinalMaterial(C),m.push(C)}return S.isGroup?(S.clear(),S.add(...m),S):m[0]}))}}const oo="glTF",Tn=12,oa={JSON:1313821514,BIN:5130562};class Mh{constructor(n){this.name=Ge.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(n,0,Tn),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(n.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==oo)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-Tn,a=new DataView(n,Tn);let o=0;for(;o<r;){const s=a.getUint32(o,!0);o+=4;const f=a.getUint32(o,!0);if(o+=4,f===oa.JSON){const h=new Uint8Array(n,Tn+o,s);this.content=i.decode(h)}else if(f===oa.BIN){const h=Tn+o;this.body=n.slice(h,h+s)}o+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class xh{constructor(n,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ge.KHR_DRACO_MESH_COMPRESSION,this.json=n,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(n,t){const i=this.json,r=this.dracoLoader,a=n.extensions[this.name].bufferView,o=n.extensions[this.name].attributes,s={},f={},h={};for(const S in o){const v=Ci[S]||S.toLowerCase();s[v]=o[S]}for(const S in n.attributes){const v=Ci[S]||S.toLowerCase();if(o[S]!==void 0){const _=i.accessors[n.attributes[S]],m=pn[_.componentType];h[v]=m.name,f[v]=_.normalized===!0}}return t.getDependency("bufferView",a).then(function(S){return new Promise(function(v,_){r.decodeDracoFile(S,function(m){for(const A in m.attributes){const D=m.attributes[A],p=f[A];p!==void 0&&(D.normalized=p)}v(m)},s,h,Bt,_)})})}}class Th{constructor(){this.name=Ge.KHR_TEXTURE_TRANSFORM}extendTexture(n,t){if((t.texCoord===void 0||t.texCoord===n.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return n;if(n=n.clone(),t.texCoord!==void 0&&(n.channel=t.texCoord),t.offset!==void 0&&n.offset.fromArray(t.offset),t.rotation!==void 0&&(n.rotation=t.rotation),t.scale!==void 0&&n.repeat.fromArray(t.scale),t.rotation!==void 0){const i=Math.cos(n.rotation),r=Math.sin(n.rotation);n.matrix.set(n.repeat.x*i,n.repeat.y*r,n.offset.x,-n.repeat.x*r,n.repeat.y*i,n.offset.y,0,0,1),n.matrixAutoUpdate=!1}return n.needsUpdate=!0,n}}class Rh{constructor(){this.name=Ge.KHR_MESH_QUANTIZATION}}class so extends Ks{constructor(n,t,i,r){super(n,t,i,r)}copySampleValue_(n){const t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=n*r*3+r;for(let o=0;o!==r;o++)t[o]=i[a+o];return t}interpolate_(n,t,i,r){const a=this.resultBuffer,o=this.sampleValues,s=this.valueSize,f=s*2,h=s*3,S=r-t,v=(i-t)/S,_=v*v,m=_*v,A=n*h,D=A-h,p=-2*m+3*_,u=m-_,M=1-p,C=u-_+v;for(let x=0;x!==s;x++){const P=o[D+x+s],R=o[D+x+f]*S,l=o[A+x+s],E=o[A+x]*S;a[x]=M*P+C*R+p*l+u*E}return a}}const Ah=new Zn;class bh extends so{interpolate_(n,t,i,r){const a=super.interpolate_(n,t,i,r);return Ah.fromArray(a).normalize().toArray(a),a}}const yt={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},pn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},sa={9728:qt,9729:Pt,9984:ma,9985:Vn,9986:Rn,9987:Yt},la={33071:Kn,33648:pa,10497:Yn},hi={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ci={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Jt={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ch={CUBICSPLINE:void 0,LINEAR:Xa,STEP:Xs},pi={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Lh(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new In({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:mn})),e.DefaultMaterial}function sn(e,n,t){for(const i in t.extensions)e[i]===void 0&&(n.userData.gltfExtensions=n.userData.gltfExtensions||{},n.userData.gltfExtensions[i]=t.extensions[i])}function Ht(e,n){n.extras!==void 0&&(typeof n.extras=="object"?Object.assign(e.userData,n.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+n.extras))}function Ph(e,n,t){let i=!1,r=!1,a=!1;for(let h=0,S=n.length;h<S;h++){const v=n[h];if(v.POSITION!==void 0&&(i=!0),v.NORMAL!==void 0&&(r=!0),v.COLOR_0!==void 0&&(a=!0),i&&r&&a)break}if(!i&&!r&&!a)return Promise.resolve(e);const o=[],s=[],f=[];for(let h=0,S=n.length;h<S;h++){const v=n[h];if(i){const _=v.POSITION!==void 0?t.getDependency("accessor",v.POSITION):e.attributes.position;o.push(_)}if(r){const _=v.NORMAL!==void 0?t.getDependency("accessor",v.NORMAL):e.attributes.normal;s.push(_)}if(a){const _=v.COLOR_0!==void 0?t.getDependency("accessor",v.COLOR_0):e.attributes.color;f.push(_)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(f)]).then(function(h){const S=h[0],v=h[1],_=h[2];return i&&(e.morphAttributes.position=S),r&&(e.morphAttributes.normal=v),a&&(e.morphAttributes.color=_),e.morphTargetsRelative=!0,e})}function wh(e,n){if(e.updateMorphTargets(),n.weights!==void 0)for(let t=0,i=n.weights.length;t<i;t++)e.morphTargetInfluences[t]=n.weights[t];if(n.extras&&Array.isArray(n.extras.targetNames)){const t=n.extras.targetNames;if(e.morphTargetInfluences.length===t.length){e.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)e.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Dh(e){let n;const t=e.extensions&&e.extensions[Ge.KHR_DRACO_MESH_COMPRESSION];if(t?n="draco:"+t.bufferView+":"+t.indices+":"+mi(t.attributes):n=e.indices+":"+mi(e.attributes)+":"+e.mode,e.targets!==void 0)for(let i=0,r=e.targets.length;i<r;i++)n+=":"+mi(e.targets[i]);return n}function mi(e){let n="";const t=Object.keys(e).sort();for(let i=0,r=t.length;i<r;i++)n+=t[i]+":"+e[t[i]]+";";return n}function Li(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Nh(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const yh=new Ft;class Ih{constructor(n={},t={}){this.json=n,this.extensions={},this.plugins={},this.options=t,this.cache=new nh,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,r=-1,a=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const s=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(s)===!0;const f=s.match(/Version\/(\d+)/);r=i&&f?parseInt(f[1],10):-1,a=s.indexOf("Firefox")>-1,o=a?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||a&&o<98?(this.textureLoader=new ws(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ds(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Va(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(n){this.extensions=n}setPlugins(n){this.plugins=n}parse(n,t){const i=this,r=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){const s={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return sn(a,s,r),Ht(s,r),Promise.all(i._invokeAll(function(f){return f.afterRoot&&f.afterRoot(s)})).then(function(){for(const f of s.scenes)f.updateMatrixWorld();n(s)})}).catch(t)}_markDefs(){const n=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,a=t.length;r<a;r++){const o=t[r].joints;for(let s=0,f=o.length;s<f;s++)n[o[s]].isBone=!0}for(let r=0,a=n.length;r<a;r++){const o=n[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(n,t){t!==void 0&&(n.refs[t]===void 0&&(n.refs[t]=n.uses[t]=0),n.refs[t]++)}_getNodeRef(n,t,i){if(n.refs[t]<=1)return i;const r=i.clone(),a=(o,s)=>{const f=this.associations.get(o);f!=null&&this.associations.set(s,f);for(const[h,S]of o.children.entries())a(S,s.children[h])};return a(i,r),r.name+="_instance_"+n.uses[t]++,r}_invokeOne(n){const t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){const r=n(t[i]);if(r)return r}return null}_invokeAll(n){const t=Object.values(this.plugins);t.unshift(this);const i=[];for(let r=0;r<t.length;r++){const a=n(t[r]);a&&i.push(a)}return i}getDependency(n,t){const i=n+":"+t;let r=this.cache.get(i);if(!r){switch(n){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":r=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(n,t)}),!r)throw new Error("Unknown type: "+n);break}this.cache.add(i,r)}return r}getDependencies(n){let t=this.cache.get(n);if(!t){const i=this,r=this.json[n+(n==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(a,o){return i.getDependency(n,o)})),this.cache.add(n,t)}return t}loadBuffer(n){const t=this.json.buffers[n],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&n===0)return Promise.resolve(this.extensions[Ge.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(a,o){i.load(wn.resolveURL(t.uri,r.path),a,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(n){const t=this.json.bufferViews[n];return this.getDependency("buffer",t.buffer).then(function(i){const r=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+r)})}loadAccessor(n){const t=this,i=this.json,r=this.json.accessors[n];if(r.bufferView===void 0&&r.sparse===void 0){const o=hi[r.type],s=pn[r.componentType],f=r.normalized===!0,h=new s(r.count*o);return Promise.resolve(new kn(h,o,f))}const a=[];return r.bufferView!==void 0?a.push(this.getDependency("bufferView",r.bufferView)):a.push(null),r.sparse!==void 0&&(a.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(a).then(function(o){const s=o[0],f=hi[r.type],h=pn[r.componentType],S=h.BYTES_PER_ELEMENT,v=S*f,_=r.byteOffset||0,m=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,A=r.normalized===!0;let D,p;if(m&&m!==v){const u=Math.floor(_/m),M="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+u+":"+r.count;let C=t.cache.get(M);C||(D=new h(s,u*m,r.count*m/S),C=new Ns(D,m/S),t.cache.add(M,C)),p=new ys(C,f,_%m/S,A)}else s===null?D=new h(r.count*f):D=new h(s,_,r.count*f),p=new kn(D,f,A);if(r.sparse!==void 0){const u=hi.SCALAR,M=pn[r.sparse.indices.componentType],C=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,P=new M(o[1],C,r.sparse.count*u),R=new h(o[2],x,r.sparse.count*f);s!==null&&(p=new kn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let l=0,E=P.length;l<E;l++){const z=P[l];if(p.setX(z,R[l*f]),f>=2&&p.setY(z,R[l*f+1]),f>=3&&p.setZ(z,R[l*f+2]),f>=4&&p.setW(z,R[l*f+3]),f>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=A}return p})}loadTexture(n){const t=this.json,i=this.options,a=t.textures[n].source,o=t.images[a];let s=this.textureLoader;if(o.uri){const f=i.manager.getHandler(o.uri);f!==null&&(s=f)}return this.loadTextureImage(n,a,s)}loadTextureImage(n,t,i){const r=this,a=this.json,o=a.textures[n],s=a.images[t],f=(s.uri||s.bufferView)+":"+o.sampler;if(this.textureCache[f])return this.textureCache[f];const h=this.loadImageSource(t,i).then(function(S){S.flipY=!1,S.name=o.name||s.name||"",S.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(S.name=s.uri);const _=(a.samplers||{})[o.sampler]||{};return S.magFilter=sa[_.magFilter]||Pt,S.minFilter=sa[_.minFilter]||Yt,S.wrapS=la[_.wrapS]||Yn,S.wrapT=la[_.wrapT]||Yn,S.generateMipmaps=!S.isCompressedTexture&&S.minFilter!==qt&&S.minFilter!==Pt,r.associations.set(S,{textures:n}),S}).catch(function(){return null});return this.textureCache[f]=h,h}loadImageSource(n,t){const i=this,r=this.json,a=this.options;if(this.sourceCache[n]!==void 0)return this.sourceCache[n].then(_=>_.clone());const o=r.images[n],s=self.URL||self.webkitURL;let f=o.uri||"",h=!1,S;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)S=i.getDependency("bufferView",o.bufferView).then(function(_){return new Promise(function(m,A){t.parse(_,m,A)})});else{if(o.bufferView!==void 0)f=i.getDependency("bufferView",o.bufferView).then(function(_){h=!0;const m=new Blob([_],{type:o.mimeType});return f=s.createObjectURL(m),f});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+n+" is missing URI and bufferView");S=Promise.resolve(f).then(function(_){return new Promise(function(m,A){let D=m;t.isImageBitmapLoader===!0&&(D=function(p){const u=new xi(p);u.needsUpdate=!0,m(u)}),t.load(wn.resolveURL(_,a.path),D,void 0,A)})})}const v=S.then(function(_){return h===!0&&s.revokeObjectURL(f),Ht(_,o),_.userData.mimeType=o.mimeType||Nh(o.uri),_}).catch(function(_){throw console.error("THREE.GLTFLoader: Couldn't load texture",f),_});return this.sourceCache[n]=v,v}assignTexture(n,t,i,r){const a=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),a.extensions[Ge.KHR_TEXTURE_TRANSFORM]){const s=i.extensions!==void 0?i.extensions[Ge.KHR_TEXTURE_TRANSFORM]:void 0;if(s){const f=a.associations.get(o);o=a.extensions[Ge.KHR_TEXTURE_TRANSFORM].extendTexture(o,s),a.associations.set(o,f)}}return r!==void 0&&(o.colorSpace=r),n[t]=o,o})}assignFinalMaterial(n){const t=n.geometry;let i=n.material;const r=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(n.isPoints){const s="PointsMaterial:"+i.uuid;let f=this.cache.get(s);f||(f=new Is,fi.prototype.copy.call(f,i),f.color.copy(i.color),f.map=i.map,f.sizeAttenuation=!1,this.cache.add(s,f)),i=f}else if(n.isLine){const s="LineBasicMaterial:"+i.uuid;let f=this.cache.get(s);f||(f=new Us,fi.prototype.copy.call(f,i),f.color.copy(i.color),f.map=i.map,this.cache.add(s,f)),i=f}if(r||a||o){let s="ClonedMaterial:"+i.uuid+":";r&&(s+="derivative-tangents:"),a&&(s+="vertex-colors:"),o&&(s+="flat-shading:");let f=this.cache.get(s);f||(f=i.clone(),a&&(f.vertexColors=!0),o&&(f.flatShading=!0),r&&(f.normalScale&&(f.normalScale.y*=-1),f.clearcoatNormalScale&&(f.clearcoatNormalScale.y*=-1)),this.cache.add(s,f),this.associations.set(f,this.associations.get(i))),i=f}n.material=i}getMaterialType(){return In}loadMaterial(n){const t=this,i=this.json,r=this.extensions,a=i.materials[n];let o;const s={},f=a.extensions||{},h=[];if(f[Ge.KHR_MATERIALS_UNLIT]){const v=r[Ge.KHR_MATERIALS_UNLIT];o=v.getMaterialType(),h.push(v.extendParams(s,a,t))}else{const v=a.pbrMetallicRoughness||{};if(s.color=new Ye(1,1,1),s.opacity=1,Array.isArray(v.baseColorFactor)){const _=v.baseColorFactor;s.color.setRGB(_[0],_[1],_[2],Bt),s.opacity=_[3]}v.baseColorTexture!==void 0&&h.push(t.assignTexture(s,"map",v.baseColorTexture,nn)),s.metalness=v.metallicFactor!==void 0?v.metallicFactor:1,s.roughness=v.roughnessFactor!==void 0?v.roughnessFactor:1,v.metallicRoughnessTexture!==void 0&&(h.push(t.assignTexture(s,"metalnessMap",v.metallicRoughnessTexture)),h.push(t.assignTexture(s,"roughnessMap",v.metallicRoughnessTexture))),o=this._invokeOne(function(_){return _.getMaterialType&&_.getMaterialType(n)}),h.push(Promise.all(this._invokeAll(function(_){return _.extendMaterialParams&&_.extendMaterialParams(n,s)})))}a.doubleSided===!0&&(s.side=Wt);const S=a.alphaMode||pi.OPAQUE;if(S===pi.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,S===pi.MASK&&(s.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&o!==bn&&(h.push(t.assignTexture(s,"normalMap",a.normalTexture)),s.normalScale=new tt(1,1),a.normalTexture.scale!==void 0)){const v=a.normalTexture.scale;s.normalScale.set(v,v)}if(a.occlusionTexture!==void 0&&o!==bn&&(h.push(t.assignTexture(s,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&o!==bn){const v=a.emissiveFactor;s.emissive=new Ye().setRGB(v[0],v[1],v[2],Bt)}return a.emissiveTexture!==void 0&&o!==bn&&h.push(t.assignTexture(s,"emissiveMap",a.emissiveTexture,nn)),Promise.all(h).then(function(){const v=new o(s);return a.name&&(v.name=a.name),Ht(v,a),t.associations.set(v,{materials:n}),a.extensions&&sn(r,v,a),v})}createUniqueName(n){const t=Os.sanitizeNodeName(n||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(n){const t=this,i=this.extensions,r=this.primitiveCache;function a(s){return i[Ge.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,t).then(function(f){return ca(f,s,t)})}const o=[];for(let s=0,f=n.length;s<f;s++){const h=n[s],S=Dh(h),v=r[S];if(v)o.push(v.promise);else{let _;h.extensions&&h.extensions[Ge.KHR_DRACO_MESH_COMPRESSION]?_=a(h):_=ca(new Qn,h,t),h.mode===yt.TRIANGLE_STRIP?_=_.then(m=>ra(m,Ha)):h.mode===yt.TRIANGLE_FAN&&(_=_.then(m=>ra(m,Ti))),r[S]={primitive:h,promise:_},o.push(_)}}return Promise.all(o)}loadMesh(n){const t=this,i=this.json,r=this.extensions,a=i.meshes[n],o=a.primitives,s=[];for(let f=0,h=o.length;f<h;f++){const S=o[f].material===void 0?Lh(this.cache):this.getDependency("material",o[f].material);s.push(S)}return s.push(t.loadGeometries(o)),Promise.all(s).then(async function(f){const h=f.slice(0,f.length-1),S=f[f.length-1],v=[];for(let m=0,A=S.length;m<A;m++){const D=S[m],p=o[m];let u;const M=h[m];if(p.mode===yt.TRIANGLES||p.mode===yt.TRIANGLE_STRIP||p.mode===yt.TRIANGLE_FAN||p.mode===void 0){const C=a.isSkinnedMesh===!0,x=D.hasAttribute("skinIndex")&&D.hasAttribute("skinWeight");C&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),u=C&&x?new Fs(D,M):new It(D,M),u.isSkinnedMesh===!0&&u.normalizeSkinWeights()}else if(p.mode===yt.LINES)u=new Bs(D,M);else if(p.mode===yt.LINE_STRIP)u=new Gs(D,M);else if(p.mode===yt.LINE_LOOP)u=new Hs(D,M);else if(p.mode===yt.POINTS)u=new Vs(D,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(u.geometry.morphAttributes).length>0&&wh(u,a),u.name=t.createUniqueName(a.name||"mesh_"+n),Ht(u,a),p.extensions&&sn(r,u,p),t.assignFinalMaterial(u),v.push(u)}for(let m=0,A=v.length;m<A;m++)t.associations.set(v[m],{meshes:n,primitives:m});if(v.length===1)return a.extensions&&sn(r,v[0],a),v[0];const _=new zn;a.extensions&&sn(r,_,a),t.associations.set(_,{meshes:n});for(let m=0,A=v.length;m<A;m++)_.add(v[m]);return _})}loadCamera(n){let t;const i=this.json.cameras[n],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Pn(Di.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Ea(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ht(t,i),Promise.resolve(t)}loadSkin(n){const t=this.json.skins[n],i=[];for(let r=0,a=t.joints.length;r<a;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){const a=r.pop(),o=r,s=[],f=[];for(let h=0,S=o.length;h<S;h++){const v=o[h];if(v){s.push(v);const _=new Ft;a!==null&&_.fromArray(a.array,h*16),f.push(_)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[h])}return new ks(s,f)})}loadAnimation(n){const t=this.json,i=this,r=t.animations[n],a=r.name?r.name:"animation_"+n,o=[],s=[],f=[],h=[],S=[];for(let v=0,_=r.channels.length;v<_;v++){const m=r.channels[v],A=r.samplers[m.sampler],D=m.target,p=D.node,u=r.parameters!==void 0?r.parameters[A.input]:A.input,M=r.parameters!==void 0?r.parameters[A.output]:A.output;D.node!==void 0&&(o.push(this.getDependency("node",p)),s.push(this.getDependency("accessor",u)),f.push(this.getDependency("accessor",M)),h.push(A),S.push(D))}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(f),Promise.all(h),Promise.all(S)]).then(function(v){const _=v[0],m=v[1],A=v[2],D=v[3],p=v[4],u=[];for(let C=0,x=_.length;C<x;C++){const P=_[C],R=m[C],l=A[C],E=D[C],z=p[C];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();const I=i._createAnimationTracks(P,R,l,E,z);if(I)for(let O=0;O<I.length;O++)u.push(I[O])}const M=new Ws(a,void 0,u);return Ht(M,r),M})}createNodeMesh(n){const t=this.json,i=this,r=t.nodes[n];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(a){const o=i._getNodeRef(i.meshCache,r.mesh,a);return r.weights!==void 0&&o.traverse(function(s){if(s.isMesh)for(let f=0,h=r.weights.length;f<h;f++)s.morphTargetInfluences[f]=r.weights[f]}),o})}loadNode(n){const t=this.json,i=this,r=t.nodes[n],a=i._loadNodeShallow(n),o=[],s=r.children||[];for(let h=0,S=s.length;h<S;h++)o.push(i.getDependency("node",s[h]));const f=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([a,Promise.all(o),f]).then(function(h){const S=h[0],v=h[1],_=h[2];_!==null&&S.traverse(function(m){m.isSkinnedMesh&&m.bind(_,yh)});for(let m=0,A=v.length;m<A;m++)S.add(v[m]);if(S.userData.pivot!==void 0&&v.length>0){const m=S.userData.pivot,A=v[0];S.pivot=new ve().fromArray(m),S.position.x-=m[0],S.position.y-=m[1],S.position.z-=m[2],A.position.set(0,0,0),delete S.userData.pivot}return S})}_loadNodeShallow(n){const t=this.json,i=this.extensions,r=this;if(this.nodeCache[n]!==void 0)return this.nodeCache[n];const a=t.nodes[n],o=a.name?r.createUniqueName(a.name):"",s=[],f=r._invokeOne(function(h){return h.createNodeMesh&&h.createNodeMesh(n)});return f&&s.push(f),a.camera!==void 0&&s.push(r.getDependency("camera",a.camera).then(function(h){return r._getNodeRef(r.cameraCache,a.camera,h)})),r._invokeAll(function(h){return h.createNodeAttachment&&h.createNodeAttachment(n)}).forEach(function(h){s.push(h)}),this.nodeCache[n]=Promise.all(s).then(function(h){let S;if(a.isBone===!0?S=new zs:h.length>1?S=new zn:h.length===1?S=h[0]:S=new za,S!==h[0])for(let v=0,_=h.length;v<_;v++)S.add(h[v]);if(a.name&&(S.userData.name=a.name,S.name=o),Ht(S,a),a.extensions&&sn(i,S,a),a.matrix!==void 0){const v=new Ft;v.fromArray(a.matrix),S.applyMatrix4(v)}else a.translation!==void 0&&S.position.fromArray(a.translation),a.rotation!==void 0&&S.quaternion.fromArray(a.rotation),a.scale!==void 0&&S.scale.fromArray(a.scale);if(!r.associations.has(S))r.associations.set(S,{});else if(a.mesh!==void 0&&r.meshCache.refs[a.mesh]>1){const v=r.associations.get(S);r.associations.set(S,{...v})}return r.associations.get(S).nodes=n,S}),this.nodeCache[n]}loadScene(n){const t=this.extensions,i=this.json.scenes[n],r=this,a=new zn;i.name&&(a.name=r.createUniqueName(i.name)),Ht(a,i),i.extensions&&sn(t,a,i);const o=i.nodes||[],s=[];for(let f=0,h=o.length;f<h;f++)s.push(r.getDependency("node",o[f]));return Promise.all(s).then(function(f){for(let S=0,v=f.length;S<v;S++){const _=f[S];_.parent!==null?a.add(eh(_)):a.add(_)}const h=S=>{const v=new Map;for(const[_,m]of r.associations)(_ instanceof fi||_ instanceof xi)&&v.set(_,m);return S.traverse(_=>{const m=r.associations.get(_);m!=null&&v.set(_,m)}),v};return r.associations=h(a),a})}_createAnimationTracks(n,t,i,r,a){const o=[],s=n.name?n.name:n.uuid,f=[];function h(m){m.morphTargetInfluences&&f.push(m.name?m.name:m.uuid)}Jt[a.path]===Jt.weights?(h(n),n.isGroup&&n.children.forEach(h)):f.push(s);let S;switch(Jt[a.path]){case Jt.weights:S=Ir;break;case Jt.rotation:S=Ur;break;case Jt.translation:case Jt.scale:S=yr;break;default:switch(i.itemSize){case 1:S=Ir;break;case 2:case 3:default:S=yr;break}break}const v=r.interpolation!==void 0?Ch[r.interpolation]:Xa,_=this._getArrayFromAccessor(i);for(let m=0,A=f.length;m<A;m++){const D=new S(f[m]+"."+Jt[a.path],t.array,_,v);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(D),o.push(D)}return o}_getArrayFromAccessor(n){let t=n.array;if(n.normalized){const i=Li(t.constructor),r=new Float32Array(t.length);for(let a=0,o=t.length;a<o;a++)r[a]=t[a]*i;t=r}return t}_createCubicSplineTrackInterpolant(n){n.createInterpolant=function(i){const r=this instanceof Ur?bh:so;return new r(this.times,this.values,this.getValueSize()/3,i)},n.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Uh(e,n,t){const i=n.attributes,r=new Ka;if(i.POSITION!==void 0){const s=t.json.accessors[i.POSITION],f=s.min,h=s.max;if(f!==void 0&&h!==void 0){if(r.set(new ve(f[0],f[1],f[2]),new ve(h[0],h[1],h[2])),s.normalized){const S=Li(pn[s.componentType]);r.min.multiplyScalar(S),r.max.multiplyScalar(S)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=n.targets;if(a!==void 0){const s=new ve,f=new ve;for(let h=0,S=a.length;h<S;h++){const v=a[h];if(v.POSITION!==void 0){const _=t.json.accessors[v.POSITION],m=_.min,A=_.max;if(m!==void 0&&A!==void 0){if(f.setX(Math.max(Math.abs(m[0]),Math.abs(A[0]))),f.setY(Math.max(Math.abs(m[1]),Math.abs(A[1]))),f.setZ(Math.max(Math.abs(m[2]),Math.abs(A[2]))),_.normalized){const D=Li(pn[_.componentType]);f.multiplyScalar(D)}s.max(f)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(s)}e.boundingBox=r;const o=new Ys;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,e.boundingSphere=o}function ca(e,n,t){const i=n.attributes,r=[];function a(o,s){return t.getDependency("accessor",o).then(function(f){e.setAttribute(s,f)})}for(const o in i){const s=Ci[o]||o.toLowerCase();s in e.attributes||r.push(a(i[o],s))}if(n.indices!==void 0&&!e.index){const o=t.getDependency("accessor",n.indices).then(function(s){e.setIndex(s)});r.push(o)}return st.workingColorSpace!==Bt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Ht(e,n),Uh(e,n,t),Promise.all(r).then(function(){return n.targets!==void 0?Ph(e,n.targets,t):e})}const fa={type:"change"},yi={type:"start"},lo={type:"end"},Hn=new js,da=new Ma,Oh=Math.cos(70*Di.DEG2RAD),mt=new ve,bt=2*Math.PI,je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_i=1e-6;class Fh extends qs{constructor(n,t=null){super(n,t),this.state=je.NONE,this.target=new ve,this.cursor=new ve,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:hn.ROTATE,MIDDLE:hn.DOLLY,RIGHT:hn.PAN},this.touches={ONE:dn.ROTATE,TWO:dn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new ve,this._lastQuaternion=new Zn,this._lastTargetPosition=new ve,this._quat=new Zn().setFromUnitVectors(n.up,new ve(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ai,this._sphericalDelta=new Ai,this._scale=1,this._panOffset=new ve,this._rotateStart=new tt,this._rotateEnd=new tt,this._rotateDelta=new tt,this._panStart=new tt,this._panEnd=new tt,this._panDelta=new tt,this._dollyStart=new tt,this._dollyEnd=new tt,this._dollyDelta=new tt,this._dollyDirection=new ve,this._mouse=new tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Gh.bind(this),this._onPointerDown=Bh.bind(this),this._onPointerUp=Hh.bind(this),this._onContextMenu=Yh.bind(this),this._onMouseWheel=Wh.bind(this),this._onKeyDown=zh.bind(this),this._onTouchStart=Xh.bind(this),this._onTouchMove=Kh.bind(this),this._onMouseDown=Vh.bind(this),this._onMouseMove=kh.bind(this),this._interceptControlDown=qh.bind(this),this._interceptControlUp=jh.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(n){this._cursorStyle=n,n==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(n){super.connect(n),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=je.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(n){n.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=n}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fa),this.update(),this.state=je.NONE}pan(n,t){this._pan(n,t),this.update()}dollyIn(n){this._dollyIn(n),this.update()}dollyOut(n){this._dollyOut(n),this.update()}rotateLeft(n){this._rotateLeft(n),this.update()}rotateUp(n){this._rotateUp(n),this.update()}update(n=null){const t=this.object.position;mt.copy(t).sub(this.target),mt.applyQuaternion(this._quat),this._spherical.setFromVector3(mt),this.autoRotate&&this.state===je.NONE&&this._rotateLeft(this._getAutoRotationAngle(n)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=bt:i>Math.PI&&(i-=bt),r<-Math.PI?r+=bt:r>Math.PI&&(r-=bt),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(mt.setFromSpherical(this._spherical),mt.applyQuaternion(this._quatInverse),t.copy(this.target).add(mt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const s=mt.length();o=this._clampDistance(s*this._scale);const f=s-o;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),a=!!f}else if(this.object.isOrthographicCamera){const s=new ve(this._mouse.x,this._mouse.y,0);s.unproject(this.object);const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=f!==this.object.zoom;const h=new ve(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(s),this.object.updateMatrixWorld(),o=mt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Hn.origin.copy(this.object.position),Hn.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hn.direction))<Oh?this.object.lookAt(this.target):(da.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hn.intersectPlane(da,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>_i||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_i||this._lastTargetPosition.distanceToSquared(this.target)>_i?(this.dispatchEvent(fa),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(n){return n!==null?bt/60*this.autoRotateSpeed*n:bt/60/60*this.autoRotateSpeed}_getZoomScale(n){const t=Math.abs(n*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(n){this._sphericalDelta.theta-=n}_rotateUp(n){this._sphericalDelta.phi-=n}_panLeft(n,t){mt.setFromMatrixColumn(t,0),mt.multiplyScalar(-n),this._panOffset.add(mt)}_panUp(n,t){this.screenSpacePanning===!0?mt.setFromMatrixColumn(t,1):(mt.setFromMatrixColumn(t,0),mt.crossVectors(this.object.up,mt)),mt.multiplyScalar(n),this._panOffset.add(mt)}_pan(n,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;mt.copy(r).sub(this.target);let a=mt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*n*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(n*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(n){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(n,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=n-i.left,a=t-i.top,o=i.width,s=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(a/s)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(n){return Math.max(this.minDistance,Math.min(this.maxDistance,n))}_handleMouseDownRotate(n){this._rotateStart.set(n.clientX,n.clientY)}_handleMouseDownDolly(n){this._updateZoomParameters(n.clientX,n.clientY),this._dollyStart.set(n.clientX,n.clientY)}_handleMouseDownPan(n){this._panStart.set(n.clientX,n.clientY)}_handleMouseMoveRotate(n){this._rotateEnd.set(n.clientX,n.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(bt*this._rotateDelta.x/t.clientHeight),this._rotateUp(bt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(n){this._dollyEnd.set(n.clientX,n.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(n){this._panEnd.set(n.clientX,n.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(n){this._updateZoomParameters(n.clientX,n.clientY),n.deltaY<0?this._dollyIn(this._getZoomScale(n.deltaY)):n.deltaY>0&&this._dollyOut(this._getZoomScale(n.deltaY)),this.update()}_handleKeyDown(n){let t=!1;switch(n.code){case this.keys.UP:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(bt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateUp(-bt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(bt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:n.ctrlKey||n.metaKey||n.shiftKey?this.enableRotate&&this._rotateLeft(-bt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(n.preventDefault(),this.update())}_handleTouchStartRotate(n){if(this._pointers.length===1)this._rotateStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),r=.5*(n.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(n){if(this._pointers.length===1)this._panStart.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),r=.5*(n.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,r=n.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enablePan&&this._handleTouchStartPan(n)}_handleTouchStartDollyRotate(n){this.enableZoom&&this._handleTouchStartDolly(n),this.enableRotate&&this._handleTouchStartRotate(n)}_handleTouchMoveRotate(n){if(this._pointers.length==1)this._rotateEnd.set(n.pageX,n.pageY);else{const i=this._getSecondPointerPosition(n),r=.5*(n.pageX+i.x),a=.5*(n.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(bt*this._rotateDelta.x/t.clientHeight),this._rotateUp(bt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(n){if(this._pointers.length===1)this._panEnd.set(n.pageX,n.pageY);else{const t=this._getSecondPointerPosition(n),i=.5*(n.pageX+t.x),r=.5*(n.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(n){const t=this._getSecondPointerPosition(n),i=n.pageX-t.x,r=n.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(n.pageX+t.x)*.5,s=(n.pageY+t.y)*.5;this._updateZoomParameters(o,s)}_handleTouchMoveDollyPan(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enablePan&&this._handleTouchMovePan(n)}_handleTouchMoveDollyRotate(n){this.enableZoom&&this._handleTouchMoveDolly(n),this.enableRotate&&this._handleTouchMoveRotate(n)}_addPointer(n){this._pointers.push(n.pointerId)}_removePointer(n){delete this._pointerPositions[n.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(n){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==n.pointerId)return!0;return!1}_trackPointer(n){let t=this._pointerPositions[n.pointerId];t===void 0&&(t=new tt,this._pointerPositions[n.pointerId]=t),t.set(n.pageX,n.pageY)}_getSecondPointerPosition(n){const t=n.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(n){const t=n.deltaMode,i={clientX:n.clientX,clientY:n.clientY,deltaY:n.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return n.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Bh(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Gh(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function Hh(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(lo),this.state=je.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const n=this._pointers[0],t=this._pointerPositions[n];this._onTouchStart({pointerId:n,pageX:t.x,pageY:t.y});break}}function Vh(e){let n;switch(e.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case hn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=je.DOLLY;break;case hn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=je.ROTATE}break;case hn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=je.PAN}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(yi)}function kh(e){switch(this.state){case je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function Wh(e){this.enabled===!1||this.enableZoom===!1||this.state!==je.NONE||(e.preventDefault(),this.dispatchEvent(yi),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(lo))}function zh(e){this.enabled!==!1&&this._handleKeyDown(e)}function Xh(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case dn.ROTATE:if(this.enableRotate===!1){this.state=je.NONE;break}this._handleTouchStartRotate(e),this.state=je.TOUCH_ROTATE;break;case dn.PAN:if(this.enablePan===!1){this.state=je.NONE;break}this._handleTouchStartPan(e),this.state=je.TOUCH_PAN;break;default:this.state=je.NONE}break;case 2:switch(this.touches.TWO){case dn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=je.TOUCH_DOLLY_PAN;break;case dn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=je.TOUCH_DOLLY_ROTATE;break;default:this.state=je.NONE}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(yi)}function Kh(e){switch(this._trackPointer(e),this.state){case je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=je.NONE}}function Yh(e){this.enabled!==!1&&e.preventDefault()}function qh(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function jh(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Kt=.086,Nt=.068,wt=.024,gi=.0028;function Zh(){const e=new $s,n=.012,t=0,i=-.02;e.moveTo(-wt/2,i),e.lineTo(-wt/2,t-wt/2),e.absarc(0,t-wt/2,wt/2,Math.PI,0,!0),e.lineTo(wt/2,i),e.bezierCurveTo(wt/2+.004,i-.004,Nt/2,i-.006,Nt/2,i-.016),e.lineTo(Nt/2-.002,-Kt+n),e.quadraticCurveTo(Nt/2-.002,-Kt,Nt/2-.002-n,-Kt),e.lineTo(-Nt/2+.002+n,-Kt),e.quadraticCurveTo(-Nt/2+.002,-Kt,-Nt/2+.002,-Kt+n),e.lineTo(-Nt/2,i-.016),e.bezierCurveTo(-Nt/2,i-.006,-wt/2-.004,i-.004,-wt/2,i);const r=new Qs;return r.absarc(0,t-wt/2,.0042,0,Math.PI*2,!1),e.holes.push(r),e}function $h(e){var r;const n=document.createElement("canvas");n.width=680,n.height=860;const t=()=>{const a=n.getContext("2d"),o=a.createLinearGradient(0,0,n.width,n.height);o.addColorStop(0,"#f2cb3b"),o.addColorStop(1,"#e6b92a"),a.fillStyle=o,a.fillRect(0,0,n.width,n.height),a.fillStyle="#121008",a.textAlign="center";const s="'Inter Variable', system-ui, sans-serif",h=e.replace(/\D/g,"").slice(-5)||"—";a.font=`600 46px ${s}`,a.fillText("KZ",n.width/2,400),a.font=`700 150px ${s}`,a.fillText(h,n.width/2,590,n.width-70),a.font=`600 50px ${s}`,a.fillText(e,n.width/2,690,n.width-70),i.needsUpdate=!0},i=new Ya(n);return i.colorSpace=nn,i.anisotropy=8,t(),(r=document.fonts)==null||r.load("700 150px 'Inter Variable'").then(t).catch(()=>{}),i}function Qh(e){const n=new Zs(Zh(),{depth:gi,bevelEnabled:!0,bevelThickness:6e-4,bevelSize:6e-4,bevelSegments:3,curveSegments:40});n.translate(0,wt/2,-gi/2);const t=n.attributes.position,i=n.attributes.uv;for(let _=0;_<t.count;_++){const m=(t.getX(_)+Nt/2)/Nt;i.setXY(_,t.getZ(_)<0?1-m:m,(t.getY(_)-wt/2+Kt)/Kt)}const r=$h(e),a=new Ut({map:r,roughness:.48,clearcoat:.25,clearcoatRoughness:.55,sheen:.2}),o=new In({color:14265378,roughness:.55}),s=new It(n,[a,o]);s.castShadow=!0;const f=new In({color:15318316,roughness:.5}),h=new It(new Or(.0034,.0034,.016,20),f);h.rotation.x=Math.PI/2,h.position.set(0,0,-.007);const S=new It(new Or(.0085,.0085,.003,28),f);S.rotation.x=Math.PI/2,S.position.set(0,0,-.0145),h.castShadow=S.castShadow=!0;const v=new zn;return v.add(s,h,S),{group:v,center:new ve(0,wt/2-Kt*.6,gi),dispose(){n.dispose(),r.dispose(),a.dispose(),o.dispose(),f.dispose()}}}const Jh=460552,ua="boviid.tagAnchor";function ep(e,n,t,i){if(!n.endsWith(".model.json")){e.load(n,t,void 0,i);return}fetch(n).then(r=>r.ok?r.json():Promise.reject(new Error(`HTTP ${r.status}`))).then(r=>{const a=atob(r.glb),o=new Uint8Array(a.length);for(let s=0;s<a.length;s++)o[s]=a.charCodeAt(s);e.parse(o.buffer,n.slice(0,n.lastIndexOf("/")+1),t,i)}).catch(i)}function np(e,n){var ht,ut;let t;try{t=new Ju({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return(ht=n.onState)==null||ht.call(n,"no-webgl"),null}(ut=n.onState)==null||ut.call(n,"loading"),t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.outputColorSpace=nn,t.toneMapping=wi,t.toneMappingExposure=1.22,t.shadowMap.enabled=!0,t.shadowMap.type=Ln,t.domElement.setAttribute("aria-label","3D-модель. Перетащите, чтобы повернуть; колесо или щипок — приблизить."),t.domElement.tabIndex=0,e.appendChild(t.domElement);const i=new Js;t.setClearColor(0,0);const r=new Ye(n.bg||Jh);i.fog=new el(r,4.2,10.5);const a=new Pn(30,1,.03,60);a.position.set(4.6,1.9,5.2),i.add(a);const o=document.createElement("canvas");o.width=o.height=256;{const Te=o.getContext("2d"),he=Te.createRadialGradient(128,128,0,128,128,128);he.addColorStop(0,"#fff"),he.addColorStop(.3,"#fff"),he.addColorStop(.62,"rgb(110,110,110)"),he.addColorStop(.85,"rgb(22,22,22)"),he.addColorStop(1,"#000"),Te.fillStyle=he,Te.fillRect(0,0,256,256)}const s=new It(new tl(4.6,128),new In({color:14210252,roughness:.96,transparent:!0,alphaMap:new Ya(o)}));s.rotation.x=-Math.PI/2,s.receiveShadow=!0,s.renderOrder=-1,i.add(s);const f=new ka(16774374,190,22,.5,1,2);f.position.set(.4,7.2,1.4),f.castShadow=!0,f.shadow.mapSize.set(2048,2048),f.shadow.bias=-4e-4,f.shadow.radius=6,i.add(f,f.target),i.add(new nl(16775406,r,.55));const h=new Ri(16774892,1.5);h.position.set(.6,.9,0),h.target.position.set(0,-.2,-1),a.add(h,h.target);const S=new Ri(13227775,.6);S.position.set(-4,3,-5),i.add(S);const v=new Wa(16774374,0,3,2);a.add(v);let _=0;const m=new Fh(a,t.domElement);m.enableDamping=!n.reducedMotion,m.dampingFactor=.07,m.enablePan=!1,m.minDistance=.3,m.maxDistance=9,m.maxPolarAngle=Math.PI/2-.04;const A=document.createElement("button");A.className="hs",A.type="button",A.setAttribute("aria-label",`Ушная бирка: ИНЖ ${n.tagLines.inzh}. Приблизить`);const D=document.createElement("span");D.className="hs-tip",D.textContent=`Ушная бирка · ${n.tagLines.inzh}`,A.appendChild(D),e.appendChild(A);let p=[];function u(Te,he){p.forEach(me=>me.el.remove()),p=(Te??[]).map(me=>{const be=document.createElement("button");return be.type="button",be.className=`mk${me.count?" has":""}${me.on?" on":""}${me.warn?" warn":""}`,be.setAttribute("aria-label",`${me.label}: ${me.count}`),be.innerHTML=`<span>${me.count||""}</span><em>${me.label}</em>`,be.onclick=Ze=>{Ze.stopPropagation(),he==null||he(me.code)},e.appendChild(be),{m:me,el:be,p:new ve}})}let M=null;const C=new Ka,x=new ve,P=new ve,R={pos:new ve,target:new ve},l={t:1,speed:1.25};let E=!1,z=!1,I=null;m.addEventListener("start",()=>z=!0);function O(){var it;const Te=((it=n.coat)==null?void 0:it.scale)??1,he=x.length()/2/Te,me=Di.degToRad(a.fov),be=2*Math.atan(Math.tan(me/2)*a.aspect),Ze=he/Math.sin(Math.min(me,be)/2)*.98;R.target.set(P.x,x.y/Te*.44,P.z),R.pos.copy(R.target).addScaledVector(new ve(.62,.22,.78).normalize(),Ze),a.position.copy(R.pos),m.target.copy(R.target),f.target.position.set(P.x,0,P.z),f.position.set(P.x+.4,7.2,P.z+1.4),m.update()}function X(Te,he,me=1.25){if(l.speed=me,n.reducedMotion){a.position.copy(Te),m.target.copy(he),l.t=1;return}l.from={pos:a.position.clone(),target:m.target.clone()},l.to={pos:Te,target:he},l.t=0}let Y=null,w=1,Z=.42;const j=new ve,G=new ve,fe=new ve(0,0,1),q=new ve(0,1,0),$=new al;function te(Te,he,me,be){if(!M)return;let Ze=Te.clone(),it=(be??he).clone();if(!me){$.set(Te.clone().addScaledVector(he,.25),he.clone().negate());const Xe=$.intersectObject(M,!0)[0];Xe&&Xe.distance<.5&&(Ze=Xe.point.clone(),Xe.face&&(it=Xe.face.normal.clone().transformDirection(Xe.object.matrixWorld)))}const ot=new ve(it.x,0,it.z);ot.lengthSq()<1e-4&&ot.set(he.x,0,he.z),ot.normalize(),fe.copy(ot),Y||(Y=Qh(n.tagLines.inzh),i.add(Y.group));const L=Y.group,Mt=new ve().crossVectors(q,ot).normalize();L.quaternion.setFromRotationMatrix(new Ft().makeBasis(Mt,q,ot)),L.rotateX(-.18),L.rotateZ(.06),L.position.copy(Ze).addScaledVector(it.normalize(),.009),L.scale.setScalar(w),L.updateMatrixWorld(!0),j.copy(Y.center).applyMatrix4(L.matrixWorld),G.set(0,.004,.006).applyMatrix4(L.matrixWorld)}function Ce(){var Ze;if(!Y)return;const Te=fe.clone().add(new ve(0,.22,0)).normalize(),he=Z/Math.min(1,Math.max(.45,a.aspect)),me=j.clone().addScaledVector(Te,he),be=j.clone();window.matchMedia("(max-width: 900px)").matches&&(be.y-=he*.12,me.y-=he*.12),X(me,be),E=!0,_=.18,A.classList.add("focused"),(Ze=n.onTag)==null||Ze.call(n,!0)}function Ue(){var Te;X(R.pos.clone(),R.target.clone()),E=!1,_=0,A.classList.remove("focused"),(Te=n.onTag)==null||Te.call(n,!1)}A.addEventListener("click",Te=>{Te.stopPropagation(),E?Ue():Ce()});let k=!0;const _e=new th;(n.configUrl?fetch(n.configUrl).then(Te=>Te.ok?Te.json():{}).catch(()=>({})):Promise.resolve({})).then(Te=>{ep(_e,n.modelUrl,he=>{var Mt,Xe;if(!k)return;const me=he.scene;me.traverse(Ve=>{const ne=Ve;ne.isMesh&&(ne.castShadow=!0,ne.receiveShadow=!0)}),Te.yaw&&(me.rotation.y=Te.yaw),C.setFromObject(me);const be=C.getSize(new ve);me.scale.multiplyScalar(2.4/Math.max(be.x,be.z,1e-6)),C.setFromObject(me);const Ze=C.getCenter(new ve);if(me.position.x-=Ze.x,me.position.z-=Ze.z,me.position.y-=C.min.y,i.add(me),C.setFromObject(me),n.coat&&n.coat.scale!==1){me.scale.multiplyScalar(n.coat.scale),C.setFromObject(me);const Ve=C.getCenter(new ve);me.position.x-=Ve.x,me.position.z-=Ve.z,me.position.y-=C.min.y,C.setFromObject(me)}C.getSize(x),C.getCenter(P),n.coat&&rl(me,C,n.coat),M=me;let it=null;try{it=JSON.parse(localStorage.getItem(ua)??"null")}catch{}const ot=it??Te.tag??[.888,.912,.8125],L=new ve(...Te.out??[.53,0,.85]).normalize();if(w=Te.tagScale??1,Z=Te.dist??.42,te(new ve(C.min.x+ot[0]*x.x,C.min.y+ot[1]*x.y,C.min.z+ot[2]*x.z),L,!1),O(),n.hero){const Ve=m.getAzimuthalAngle(),ne=m.getPolarAngle(),ct=a.position.distanceTo(m.target);m.minAzimuthAngle=Ve-.7,m.maxAzimuthAngle=Ve+.7,m.minPolarAngle=Math.max(.7,ne-.3),m.maxPolarAngle=Math.min(Math.PI/2-.05,ne+.15),m.minDistance=ct*.7,m.maxDistance=ct*1.3,I={az:Ve,target:m.target.clone(),d:ct},A.style.display="none",(Mt=n.onState)==null||Mt.call(n,"model");return}if(!n.reducedMotion){const Ve=R.pos.clone().sub(R.target).applyAxisAngle(q,-.45).multiplyScalar(1.35).add(R.target);Ve.y+=.4,a.position.copy(Ve),m.update(),X(R.pos.clone(),R.target.clone(),.55)}A.classList.add("on"),(Xe=n.onState)==null||Xe.call(n,"model")},()=>{var he;return k&&((he=n.onState)==null?void 0:he.call(n,"error"))})});const Pe=new tt;t.domElement.addEventListener("click",Te=>{var it;if(!M)return;const he=t.domElement.getBoundingClientRect();if(Pe.set((Te.clientX-he.left)/he.width*2-1,-((Te.clientY-he.top)/he.height)*2+1),$.setFromCamera(Pe,a),!n.calibrate){Y&&!n.hero&&$.intersectObject(Y.group,!0).length&&(E?Ue():Ce());return}const me=$.intersectObject(M,!0)[0];if(!me)return;const be=me.face?me.face.normal.clone().transformDirection(me.object.matrixWorld):new ve(0,0,1);te(me.point,be,!0,be);const Ze=[(me.point.x-C.min.x)/x.x,(me.point.y-C.min.y)/x.y,(me.point.z-C.min.z)/x.z].map(ot=>+ot.toFixed(3));try{localStorage.setItem(ua,JSON.stringify(Ze))}catch{}(it=n.onCalib)==null||it.call(n,Ze)});const ge=()=>{const Te=e.clientWidth||1,he=e.clientHeight||1;t.setSize(Te,he,!1),a.aspect=Te/he,a.updateProjectionMatrix(),M&&!z&&!E&&O()},Oe=new ResizeObserver(ge);Oe.observe(e),ge();const vt=new il,De=new ve,$e=new ve;let Qe=0;const He=Te=>1-Math.pow(1-Te,3);return t.setAnimationLoop(()=>{if(!k)return;vt.update();const Te=Math.min(vt.getDelta(),.1);if(l.t<1&&l.to&&l.from){l.t=Math.min(1,l.t+Te*l.speed);const he=He(l.t);a.position.lerpVectors(l.from.pos,l.to.pos,he),m.target.lerpVectors(l.from.target,l.to.target,he)}if(v.intensity+=(_-v.intensity)*Math.min(1,Te*(n.reducedMotion?60:3)),I&&!z&&!n.reducedMotion){const he=performance.now()/1e3,me=new ve().subVectors(a.position,m.target),be=new Ai().setFromVector3(me);be.theta=I.az+Math.sin(he*.22)*.35,a.position.copy(m.target).add(new ve().setFromSpherical(be))}if(m.update(),t.render(i,a),p.length&&M){const he=e.clientWidth,me=e.clientHeight;for(const be of p)be.p.set(C.min.x+be.m.f[0]*x.x,C.min.y+be.m.f[1]*x.y,C.min.z+be.m.f[2]*x.z).project(a),be.el.style.transform=`translate(${(be.p.x+1)/2*he}px, ${(1-be.p.y)/2*me}px)`}if(Y){const he=e.clientWidth,me=e.clientHeight;if(De.copy(G).project(a),A.style.transform=`translate(${(De.x+1)/2*he}px, ${(1-De.y)/2*me}px)`,M&&++Qe%8===0){$e.subVectors(a.position,G).normalize(),$.set(G.clone().addScaledVector($e,.03),$e);const be=$.intersectObject(M,!0)[0];A.classList.toggle("on",!(be&&be.distance<a.position.distanceTo(G)-.05))}}}),n.calibrate&&(window.__stage={camera:a,controls:m,scene:i}),{focusTag:Ce,reset:Ue,setMarks:u,destroy(){p.forEach(Te=>Te.el.remove()),k=!1,t.setAnimationLoop(null),vt.dispose(),Oe.disconnect(),m.dispose(),Y==null||Y.dispose(),t.dispose(),i.traverse(Te=>{var be;const he=Te;(be=he.geometry)==null||be.dispose();const me=he.material;(Array.isArray(me)?me:me?[me]:[]).forEach(Ze=>Ze.dispose())}),e.innerHTML=""}}}export{np as createStage};
