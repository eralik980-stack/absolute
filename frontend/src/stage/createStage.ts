/**
 * The passport stage: a dark room, an endless pale floor dissolving into the dark,
 * one spotlight on the cow. three.js, loaded only on the passport page.
 *
 * Model: /models/cow.glb (one illustration for all animals). The serverless demo ships
 * it as /models/cow.model.json ({ glb: base64 }) because its host serves neither .glb
 * nor data: URLs to fetch(); textures sit beside it as plain image files.
 * /models/cow.json places the ear tag: { "tag": [x, y, z] as bounding-box fractions,
 * "out": direction away from the ear, "dist": close-up distance }.
 * Open a passport with ?calib=1 (or #calib) and click the ear to place the tag by hand.
 */
import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { createEarTag, type EarTag } from "./earTag";
import { applyCoat, type Coat } from "./coat";

export type StageOptions = {
  modelUrl: string;
  configUrl?: string;
  tagLines: { inv: string; inzh: string };
  reducedMotion: boolean;
  calibrate?: boolean;
  /** landing: open straight on the head and the tag, drag within a small range, slow idle drift */
  hero?: boolean;
  /** per-animal coat and size; omitted → the model as it is */
  coat?: Coat;
  /** the room colour behind the canvas (CSS), used for the fog */
  bg?: string;
  onState?: (s: StageState) => void;
  onTag?: (focused: boolean) => void;
  onCalib?: (at: number[]) => void;
};
export type StageState = "loading" | "model" | "error" | "no-webgl";
export type Mark = { code: string; f: number[]; label: string; count: number; on?: boolean; warn?: boolean };
export type Stage = {
  focusTag: () => void;
  reset: () => void;
  destroy: () => void;
  /** health record on the body: buttons pinned to points given as bounding-box fractions */
  setMarks: (marks: Mark[] | null, onPick?: (code: string) => void) => void;
};

const BG = 0x070708;
const ANCHOR_KEY = "boviid.tagAnchor";
type Cfg = { tag?: number[]; out?: number[]; dist?: number; yaw?: number; tagScale?: number };

/** Fetch the model. `.model.json` wraps a GLB in base64 so it can be served as JSON. */
function loadModel(loader: GLTFLoader, url: string, done: (g: GLTF) => void, fail: (e: unknown) => void) {
  if (!url.endsWith(".model.json")) {
    loader.load(url, done, undefined, fail);
    return;
  }
  fetch(url)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
    .then((j: { glb: string }) => {
      const s = atob(j.glb);
      const bytes = new Uint8Array(s.length);
      for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i);
      loader.parse(bytes.buffer, url.slice(0, url.lastIndexOf("/") + 1), done, fail);
    })
    .catch(fail);
}

export function createStage(el: HTMLElement, o: StageOptions): Stage | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    o.onState?.("no-webgl");
    return null;
  }
  o.onState?.("loading");
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.setAttribute("aria-label", "3D-модель. Перетащите, чтобы повернуть; колесо или щипок — приблизить.");
  renderer.domElement.tabIndex = 0;
  el.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  // transparent canvas: the room colour and the big word behind the cow are drawn by the page
  renderer.setClearColor(0x000000, 0);
  const room = new THREE.Color(o.bg || BG);
  scene.fog = new THREE.Fog(room, 4.2, 10.5);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.03, 60);
  camera.position.set(4.6, 1.9, 5.2);
  scene.add(camera);

  // the endless floor: pale under the light, fogged into darkness at the edges
  // a pool of pale floor under the light; it fades to nothing at the rim, so beyond it is the room
  // itself (and the word behind the cow), with no horizon line and no visible edge of the light
  const fade = document.createElement("canvas");
  fade.width = fade.height = 256;
  {
    const g = fade.getContext("2d")!;
    const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, "#fff");
    gr.addColorStop(0.3, "#fff");
    gr.addColorStop(0.62, "rgb(110,110,110)");
    gr.addColorStop(0.85, "rgb(22,22,22)");
    gr.addColorStop(1, "#000");
    g.fillStyle = gr;
    g.fillRect(0, 0, 256, 256);
  }
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(4.6, 128),
    new THREE.MeshStandardMaterial({ color: 0xd8d4cc, roughness: 0.96, transparent: true, alphaMap: new THREE.CanvasTexture(fade) }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  floor.renderOrder = -1;
  scene.add(floor);

  const spot = new THREE.SpotLight(0xfff4e6, 190, 22, 0.5, 1, 2); // full penumbra: the light has no edge, it just fades
  spot.position.set(0.4, 7.2, 1.4);
  spot.castShadow = true;
  spot.shadow.mapSize.set(2048, 2048);
  spot.shadow.bias = -0.0004;
  spot.shadow.radius = 6;
  scene.add(spot, spot.target);
  scene.add(new THREE.HemisphereLight(0xfff8ee, room, 0.55));
  // a soft light from the viewer's side: the animal reads clearly from any angle, not only up close
  const fill = new THREE.DirectionalLight(0xfff6ec, 1.5);
  fill.position.set(0.6, 0.9, 0);
  fill.target.position.set(0, -0.2, -1);
  camera.add(fill, fill.target);
  const rim = new THREE.DirectionalLight(0xc9d6ff, 0.6);
  rim.position.set(-4, 3, -5);
  scene.add(rim);
  // a soft light from the viewer's side, raised for the close-up so the dark ear reads
  const key = new THREE.PointLight(0xfff4e6, 0, 3, 2);
  camera.add(key);
  let keyTarget = 0;

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = !o.reducedMotion;
  controls.dampingFactor = 0.07;
  controls.enablePan = false;
  controls.minDistance = 0.3;
  controls.maxDistance = 9;
  controls.maxPolarAngle = Math.PI / 2 - 0.04;

  // the hotspot is a real button so it can be reached with the keyboard
  const hotspot = document.createElement("button");
  hotspot.className = "hs";
  hotspot.type = "button";
  hotspot.setAttribute("aria-label", `Ушная бирка: ИНЖ ${o.tagLines.inzh}. Приблизить`);
  const tip = document.createElement("span");
  tip.className = "hs-tip";
  tip.textContent = `Ушная бирка · ${o.tagLines.inzh}`;
  hotspot.appendChild(tip);
  el.appendChild(hotspot);

  let marks: { m: Mark; el: HTMLButtonElement; p: THREE.Vector3 }[] = [];
  function setMarks(list: Mark[] | null, onPick?: (code: string) => void) {
    marks.forEach((x) => x.el.remove());
    marks = (list ?? []).map((m) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `mk${m.count ? " has" : ""}${m.on ? " on" : ""}${m.warn ? " warn" : ""}`;
      b.setAttribute("aria-label", `${m.label}: ${m.count}`);
      b.innerHTML = `<span>${m.count || ""}</span><em>${m.label}</em>`;
      b.onclick = (e) => { e.stopPropagation(); onPick?.(m.code); };
      el.appendChild(b);
      return { m, el: b, p: new THREE.Vector3() };
    });
  }

  let cow: THREE.Object3D | null = null;
  const box = new THREE.Box3();
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  const home = { pos: new THREE.Vector3(), target: new THREE.Vector3() };
  const anim: { from?: { pos: THREE.Vector3; target: THREE.Vector3 }; to?: { pos: THREE.Vector3; target: THREE.Vector3 }; t: number; speed: number } = { t: 1, speed: 1.25 };
  let focused = false;
  let touched = false;
  let heroBase: { az: number; target: THREE.Vector3; d: number } | null = null;
  controls.addEventListener("start", () => (touched = true));

  function frame() {
    // fit the whole animal whatever the panel's shape: bounding sphere vs the narrower field of view
    // framed for a grown cow, so a calf or heifer really looks smaller in the same room
    const k = o.coat?.scale ?? 1;
    const r = size.length() / 2 / k;
    const vfov = THREE.MathUtils.degToRad(camera.fov);
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    const dist = (r / Math.sin(Math.min(vfov, hfov) / 2)) * 0.98;
    home.target.set(center.x, (size.y / k) * 0.44, center.z);
    home.pos.copy(home.target).addScaledVector(new THREE.Vector3(0.62, 0.22, 0.78).normalize(), dist);
    camera.position.copy(home.pos);
    controls.target.copy(home.target);
    spot.target.position.set(center.x, 0, center.z);
    spot.position.set(center.x + 0.4, 7.2, center.z + 1.4);
    controls.update();
  }

  function fly(pos: THREE.Vector3, target: THREE.Vector3, speed = 1.25) {
    anim.speed = speed;
    if (o.reducedMotion) {
      camera.position.copy(pos);
      controls.target.copy(target);
      anim.t = 1;
      return;
    }
    anim.from = { pos: camera.position.clone(), target: controls.target.clone() };
    anim.to = { pos, target };
    anim.t = 0;
  }

  // ---------- the ear tag ----------
  let earTag: EarTag | null = null;
  let tagScale = 1;
  let tagDist = 0.42;
  const tagPoint = new THREE.Vector3();
  const hotPoint = new THREE.Vector3(); // the hotspot rings the stud, not the printed number
  const tagFacing = new THREE.Vector3(0, 0, 1);
  const up = new THREE.Vector3(0, 1, 0);
  const ray = new THREE.Raycaster();

  /** Pierce the ear at `point`; `out` points away from the ear. With `exact` the point is already on the surface. */
  function mountTag(point: THREE.Vector3, out: THREE.Vector3, exact: boolean, surfaceNormal?: THREE.Vector3) {
    if (!cow) return;
    let p = point.clone();
    let n = (surfaceNormal ?? out).clone();
    if (!exact) {
      ray.set(point.clone().addScaledVector(out, 0.25), out.clone().negate());
      const hit = ray.intersectObject(cow, true)[0];
      if (hit && hit.distance < 0.5) {
        p = hit.point.clone();
        if (hit.face) n = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
      }
    }
    const nh = new THREE.Vector3(n.x, 0, n.z);
    if (nh.lengthSq() < 1e-4) nh.set(out.x, 0, out.z);
    nh.normalize();
    tagFacing.copy(nh);
    if (!earTag) {
      earTag = createEarTag(o.tagLines.inzh);
      scene.add(earTag.group);
    }
    const g = earTag.group;
    const x = new THREE.Vector3().crossVectors(up, nh).normalize();
    g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, up, nh));
    g.rotateX(-0.18); // the flag hangs a little away from the ear
    g.rotateZ(0.06);
    g.position.copy(p).addScaledVector(n.normalize(), 0.009); // clear of the ear surface
    g.scale.setScalar(tagScale);
    g.updateMatrixWorld(true);
    tagPoint.copy(earTag.center).applyMatrix4(g.matrixWorld);
    hotPoint.set(0, 0.004, 0.006).applyMatrix4(g.matrixWorld);
  }

  function focusTag() {
    if (!earTag) return;
    const dir = tagFacing.clone().add(new THREE.Vector3(0, 0.22, 0)).normalize();
    // narrow screens (phones) need a step back to keep the whole tag in frame
    const d = tagDist / Math.min(1, Math.max(0.45, camera.aspect));
    const pos = tagPoint.clone().addScaledVector(dir, d);
    const target = tagPoint.clone();
    // on phones the details card sits over the lower half: keep the tag in the upper half
    if (window.matchMedia("(max-width: 900px)").matches) {
      target.y -= d * 0.12;
      pos.y -= d * 0.12;
    }
    fly(pos, target);
    focused = true;
    keyTarget = 0.18;
    hotspot.classList.add("focused");
    o.onTag?.(true);
  }
  function reset() {
    fly(home.pos.clone(), home.target.clone());
    focused = false;
    keyTarget = 0;
    hotspot.classList.remove("focused");
    o.onTag?.(false);
  }
  hotspot.addEventListener("click", (e) => {
    e.stopPropagation();
    if (focused) reset();
    else focusTag();
  });

  // ---------- load ----------
  let alive = true;
  const loader = new GLTFLoader();
  const cfgP: Promise<Cfg> = o.configUrl
    ? fetch(o.configUrl).then((r) => (r.ok ? r.json() : {})).catch(() => ({}))
    : Promise.resolve({});
  cfgP.then((cfg) => {
    loadModel(loader, o.modelUrl, (g) => {
      if (!alive) return;
      const model = g.scene;
      model.traverse((m) => {
        const mesh = m as THREE.Mesh;
        if (mesh.isMesh) {
          mesh.castShadow = true;
          mesh.receiveShadow = true;
        }
      });
      if (cfg.yaw) model.rotation.y = cfg.yaw;
      box.setFromObject(model);
      const s0 = box.getSize(new THREE.Vector3());
      model.scale.multiplyScalar(2.4 / Math.max(s0.x, s0.z, 1e-6)); // a cow about 2.4 m long
      box.setFromObject(model);
      const c0 = box.getCenter(new THREE.Vector3());
      model.position.x -= c0.x;
      model.position.z -= c0.z;
      model.position.y -= box.min.y;
      scene.add(model);
      box.setFromObject(model);
      if (o.coat && o.coat.scale !== 1) {
        // calves and heifers are smaller: scale about the hooves
        model.scale.multiplyScalar(o.coat.scale);
        box.setFromObject(model);
        const c1 = box.getCenter(new THREE.Vector3());
        model.position.x -= c1.x;
        model.position.z -= c1.z;
        model.position.y -= box.min.y;
        box.setFromObject(model);
      }
      box.getSize(size);
      box.getCenter(center);
      if (o.coat) applyCoat(model, box, o.coat);
      cow = model;

      let stored: number[] | null = null;
      try {
        stored = JSON.parse(localStorage.getItem(ANCHOR_KEY) ?? "null");
      } catch {
        /* storage may be unavailable */
      }
      const f = stored ?? cfg.tag ?? [0.888, 0.912, 0.8125];
      const out = new THREE.Vector3(...((cfg.out as [number, number, number]) ?? [0.53, 0, 0.85])).normalize();
      tagScale = cfg.tagScale ?? 1;
      tagDist = cfg.dist ?? 0.42;
      mountTag(new THREE.Vector3(box.min.x + f[0] * size.x, box.min.y + f[1] * size.y, box.min.z + f[2] * size.z), out, false);

      frame();
      if (o.hero) {
        // landing: the whole cow, a slow sway, a little freedom to turn it
        const az = controls.getAzimuthalAngle(), pol = controls.getPolarAngle();
        const d = camera.position.distanceTo(controls.target);
        controls.minAzimuthAngle = az - 0.7;
        controls.maxAzimuthAngle = az + 0.7;
        controls.minPolarAngle = Math.max(0.7, pol - 0.3);
        controls.maxPolarAngle = Math.min(Math.PI / 2 - 0.05, pol + 0.15);
        controls.minDistance = d * 0.7;
        controls.maxDistance = d * 1.3;
        heroBase = { az, target: controls.target.clone(), d };
        hotspot.style.display = "none";
        o.onState?.("model");
        return;
      }
      // arrival: the camera settles into the start view from a wider, turned position
      if (!o.reducedMotion) {
        const start = home.pos.clone().sub(home.target).applyAxisAngle(up, -0.45).multiplyScalar(1.35).add(home.target);
        start.y += 0.4;
        camera.position.copy(start);
        controls.update();
        fly(home.pos.clone(), home.target.clone(), 0.55);
      }
      hotspot.classList.add("on");
      o.onState?.("model");
    }, () => alive && o.onState?.("error"));
  });

  // ---------- clicks: the tag toggles the close-up; in calibration the ear places the tag ----------
  const ndc = new THREE.Vector2();
  renderer.domElement.addEventListener("click", (e) => {
    if (!cow) return;
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    if (!o.calibrate) {
      if (earTag && !o.hero && ray.intersectObject(earTag.group, true).length) {
        if (focused) reset();
        else focusTag();
      }
      return;
    }
    const hit = ray.intersectObject(cow, true)[0];
    if (!hit) return;
    const n = hit.face ? hit.face.normal.clone().transformDirection(hit.object.matrixWorld) : new THREE.Vector3(0, 0, 1);
    mountTag(hit.point, n, true, n);
    const f = [(hit.point.x - box.min.x) / size.x, (hit.point.y - box.min.y) / size.y, (hit.point.z - box.min.z) / size.z].map((v) => +v.toFixed(3));
    try {
      localStorage.setItem(ANCHOR_KEY, JSON.stringify(f));
    } catch {
      /* storage may be unavailable */
    }
    o.onCalib?.(f);
  });

  const resize = () => {
    const w = el.clientWidth || 1, h = el.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (cow && !touched && !focused) frame();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(el);
  resize();

  const timer = new THREE.Timer();
  const v = new THREE.Vector3();
  const toCam = new THREE.Vector3();
  let n = 0;
  const ease = (x: number) => 1 - Math.pow(1 - x, 3);
  renderer.setAnimationLoop(() => {
    if (!alive) return;
    timer.update();
    const dt = Math.min(timer.getDelta(), 0.1);
    if (anim.t < 1 && anim.to && anim.from) {
      anim.t = Math.min(1, anim.t + dt * anim.speed);
      const k = ease(anim.t);
      camera.position.lerpVectors(anim.from.pos, anim.to.pos, k);
      controls.target.lerpVectors(anim.from.target, anim.to.target, k);
    }
    key.intensity += (keyTarget - key.intensity) * Math.min(1, dt * (o.reducedMotion ? 60 : 3));
    // landing: a slow sway until the visitor takes over
    if (heroBase && !touched && !o.reducedMotion) {
      const t = performance.now() / 1000;
      const off = new THREE.Vector3().subVectors(camera.position, controls.target);
      const sph = new THREE.Spherical().setFromVector3(off);
      sph.theta = heroBase.az + Math.sin(t * 0.22) * 0.35;
      camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(sph));
    }
    controls.update();
    renderer.render(scene, camera);

    if (marks.length && cow) {
      const w = el.clientWidth, h = el.clientHeight;
      for (const x of marks) {
        x.p.set(box.min.x + x.m.f[0] * size.x, box.min.y + x.m.f[1] * size.y, box.min.z + x.m.f[2] * size.z).project(camera);
        x.el.style.transform = `translate(${((x.p.x + 1) / 2) * w}px, ${((1 - x.p.y) / 2) * h}px)`;
      }
    }
    if (earTag) {
      const w = el.clientWidth, h = el.clientHeight;
      v.copy(hotPoint).project(camera);
      hotspot.style.transform = `translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * h}px)`;
      // hide the ring when the head itself is in front of the tag
      if (cow && ++n % 8 === 0) {
        toCam.subVectors(camera.position, hotPoint).normalize();
        ray.set(hotPoint.clone().addScaledVector(toCam, 0.03), toCam);
        const hit = ray.intersectObject(cow, true)[0];
        hotspot.classList.toggle("on", !(hit && hit.distance < camera.position.distanceTo(hotPoint) - 0.05));
      }
    }
  });

  if (o.calibrate) (window as unknown as { __stage: unknown }).__stage = { camera, controls, scene };

  return {
    focusTag,
    reset,
    setMarks,
    destroy() {
      marks.forEach((x) => x.el.remove());
      alive = false;
      renderer.setAnimationLoop(null);
      timer.dispose();
      ro.disconnect();
      controls.dispose();
      earTag?.dispose();
      renderer.dispose();
      scene.traverse((m) => {
        const mesh = m as THREE.Mesh;
        mesh.geometry?.dispose();
        const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
      });
      el.innerHTML = "";
    },
  };
}
