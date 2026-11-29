/**
 * Why every cow looked the same: one model for the whole herd. The coat is now drawn per animal:
 * black-and-white patches generated from the ИНЖ (same animal → same pattern, every time),
 * how much white depends on the breed, and calves and heifers are smaller. Coloured parts of the
 * texture (nose, eyes, hooves) are kept. It is an illustration built from passport data, not a photo.
 */
import * as THREE from "three";

export type Coat = { seed: number; white: number; legs: boolean; scale: number };

export function coatFor(a: { inzh: string | null; breed: string | null; birth_date: string | null; as_of?: string | null }): Coat {
  const digits = (a.inzh ?? "").replace(/\D/g, "") || "1261";
  let h = 2166136261;
  for (const c of digits) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const seed = (h >>> 0) / 4294967295;
  const b = (a.breed ?? "").toLowerCase();
  // share of white in the coat, by breed
  const white = b.includes("ангус") ? 0.08 : b.includes("чёрно") || b.includes("черно") ? 0.34 : b.includes("помесь") ? 0.28 : 0.48;
  const legs = !b.includes("ангус");
  // calves and heifers are smaller than cows
  let scale = 1;
  if (a.birth_date) {
    const now = a.as_of ? new Date(a.as_of) : new Date();
    const months = (now.getTime() - new Date(a.birth_date).getTime()) / (30.44 * 864e5);
    scale = months < 6 ? 0.55 : months < 12 ? 0.68 : months < 20 ? 0.82 : months < 26 ? 0.92 : 1;
  }
  return { seed, white, legs, scale };
}

const NOISE = /* glsl */ `
vec3 coatHash(vec3 p){ p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3)); p *= 17.0; return fract(vec3(p.x*p.y*p.z, p.x+p.y*p.z, p.y*p.x+p.z)); }
float coatNoise(vec3 x){
  vec3 i = floor(x); vec3 f = fract(x); f = f*f*(3.0-2.0*f);
  float n000 = coatHash(i).x, n100 = coatHash(i+vec3(1,0,0)).x, n010 = coatHash(i+vec3(0,1,0)).x, n110 = coatHash(i+vec3(1,1,0)).x;
  float n001 = coatHash(i+vec3(0,0,1)).x, n101 = coatHash(i+vec3(1,0,1)).x, n011 = coatHash(i+vec3(0,1,1)).x, n111 = coatHash(i+vec3(1,1,1)).x;
  return mix(mix(mix(n000,n100,f.x), mix(n010,n110,f.x), f.y), mix(mix(n001,n101,f.x), mix(n011,n111,f.x), f.y), f.z);
}
float coatFbm(vec3 p){ return 0.62*coatNoise(p) + 0.28*coatNoise(p*2.03+7.1) + 0.10*coatNoise(p*4.1+3.3); }
`;

/** Patch a model's materials so the coat follows `coat`. Call after the model is placed (box known). */
export function applyCoat(model: THREE.Object3D, box: THREE.Box3, coat: Coat) {
  const min = box.min.clone();
  const size = box.getSize(new THREE.Vector3());
  model.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    mats.forEach((m) => {
      const mat = m as THREE.MeshStandardMaterial;
      mat.onBeforeCompile = (sh) => {
        sh.uniforms.uCoatMin = { value: min };
        sh.uniforms.uCoatSize = { value: size };
        sh.uniforms.uCoatSeed = { value: coat.seed * 97.0 };
        sh.uniforms.uCoatWhite = { value: coat.white };
        sh.uniforms.uCoatLegs = { value: coat.legs ? 1 : 0 };
        sh.vertexShader = sh.vertexShader
          .replace("#include <common>", "#include <common>\nvarying vec3 vCoatPos;")
          .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvCoatPos = (modelMatrix * vec4(transformed, 1.0)).xyz;");
        sh.fragmentShader = sh.fragmentShader
          .replace("#include <common>", `#include <common>
varying vec3 vCoatPos;
uniform vec3 uCoatMin; uniform vec3 uCoatSize; uniform float uCoatSeed; uniform float uCoatWhite; uniform float uCoatLegs;
${NOISE}`)
          .replace("#include <map_fragment>", `#include <map_fragment>
{
  vec3 q = (vCoatPos - uCoatMin) / uCoatSize.x;          // body-relative position, 1 = body length
  float n = coatFbm(q * vec3(5.2, 5.6, 4.6) + uCoatSeed);
  float t = 1.0 - uCoatWhite;                              // higher threshold → more black
  float white = smoothstep(t - 0.03, t + 0.03, n);
  float yN = (vCoatPos.y - uCoatMin.y) / uCoatSize.y;
  white = max(white, uCoatLegs * (1.0 - smoothstep(0.16, 0.26, yN)));   // white lower legs
  vec3 tex = diffuseColor.rgb;
  float sat = max(max(tex.r, tex.g), tex.b) - min(min(tex.r, tex.g), tex.b);
  float coatMask = 1.0 - smoothstep(0.06, 0.16, sat);      // keep pink nose and coloured details
    float detail = 1.0; // shading comes from the light and the normal map; the old pattern must not show through
  vec3 coatCol = mix(vec3(0.022), vec3(0.74, 0.73, 0.70), white) * detail;
  diffuseColor.rgb = mix(tex, coatCol, coatMask);
}`);
      };
      mat.customProgramCacheKey = () => `coat-${coat.seed.toFixed(6)}-${coat.white}-${coat.legs}`;
      mat.needsUpdate = true;
    });
  });
}
