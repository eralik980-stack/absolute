/**
 * The passport stage: a dark room, an endless pale floor that dissolves into the dark,
 * one spotlight from above on the animal. three.js, loaded only on the passport page.
 *
 * The model lives in /models/cow.glb (one illustration for every animal).
 * Optional /models/cow.json fine-tunes it: { "tag": [x, y, z], "yaw": 0, "dist": 0.9 }
 * where "tag" is the ear-tag point as fractions of the model's bounding box.
 * Open any passport with ?calib=1 and click the ear: the point is printed and kept locally.
 *
 * If the model is missing, the stage shows a 3D ear tag carrying the animal's real numbers.
 */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { createEarTag, type EarTag } from "./earTag";

export type StageOptions = {
  modelUrl: string;
  configUrl?: string;
  tagLines: { inv: string; inzh: string };
  reducedMotion: boolean;
  calibrate?: boolean;
  onState?: (s: StageState) => void;
  onTag?: (focused: boolean) => void;
  onCalib?: (at: number[]) => void;
};
export type StageState = "loading" | "model" | "tag-only" | "no-webgl";
export type Stage = { focusTag: () => void; reset: () => void; destroy: () => void; hotspot: HTMLButtonElement };

const BG = 0x070708;
const ANCHOR_KEY = "boviid.tagAnchor";

export function createStage(el: HTMLElement, o: StageOptions): Stage | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  } catch {
    o.onState?.("no-webgl");
    return null;
  }
  o.onState?.("loading");
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.setAttribute("aria-label", "3D-модель. Перетащите, чтобы повернуть; колесо или щипок — приблизить.");
  renderer.domElement.tabIndex = 0;
  el.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.Fog(BG, 4.4, 11);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.03, 60);
  camera.position.set(4.6, 1.9, 5.2);

  // the endless floor: pale under the light, fogged into darkness at the edges
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(40, 96),
    new THREE.MeshStandardMaterial({ color: 0xcfcac1, roughness: 0.96, metalness: 0 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const spot = new THREE.SpotLight(0xfff2de, 150, 20, 0.36, 0.9, 2);
  spot.position.set(0.4, 7.2, 1.4);
  spot.castShadow = true;
  spot.shadow.mapSize.set(2048, 2048);
  spot.shadow.bias = -0.0004;
  spot.shadow.radius = 6;
  scene.add(spot, spot.target);
  scene.add(new THREE.HemisphereLight(0xfff8ee, 0x070708, 0.22));
  const rim = new THREE.DirectionalLight(0xc9d6ff, 0.6);
  rim.position.set(-4, 3, -5);
  scene.add(rim);


  // a soft light from the viewer's side, raised for the close-up so the dark ear reads
  const key = new THREE.PointLight(0xfff4e6, 0, 3, 2);
  camera.add(key);
  scene.add(camera);
  let keyTarget = 0;

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = !o.reducedMotion;
  controls.dampingFactor = 0.07;
  controls.enablePan = false;
  controls.minDistance = 0.35;
  controls.maxDistance = 9;
  controls.maxPolarAngle = Math.PI / 2 - 0.04;
  controls.autoRotate = false;
  controls.autoRotateSpeed = 0.5;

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

  let subject: THREE.Object3D | null = null;
  const box = new THREE.Box3();
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  const tagPoint = new THREE.Vector3();
  let tagDist = 0.9;
  let mixer: THREE.AnimationMixer | null = null;
  let spin: THREE.Object3D | null = null; // the fallback tag turns slowly
  let tagMesh: THREE.Mesh | null = null;
  const home = { pos: new THREE.Vector3(), target: new THREE.Vector3() };
  const anim: { from?: { pos: THREE.Vector3; target: THREE.Vector3 }; to?: { pos: THREE.Vector3; target: THREE.Vector3 }; t: number } = { t: 1 };
  let focused = false;

  function frame() {
    // fit the whole animal whatever the panel's shape: bounding sphere vs the narrower field of view
    const r = size.length() / 2;
    const vfov = THREE.MathUtils.degToRad(camera.fov);
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    const dist = (r / Math.sin(Math.min(vfov, hfov) / 2)) * 1.08;
    home.target.set(center.x, size.y * 0.48, center.z);
    const dir = new THREE.Vector3(0.62, 0.22, 0.78).normalize();
    home.pos.copy(home.target).addScaledVector(dir, dist);
    camera.position.copy(home.pos);
    controls.target.copy(home.target);
    spot.target.position.set(center.x, 0, center.z);
    spot.position.set(center.x + 0.4, 7.2, center.z + 1.4);
    controls.update();
  }

  function fly(pos: THREE.Vector3, target: THREE.Vector3) {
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

  function focusTag() {
    if (!subject) return;
    if (spin) tagPoint.copy(spinTagPoint(true));
    // the fallback tag is shown face-on; the cow is approached from where the viewer already is
    const dir = spin
      ? new THREE.Vector3(0.16, 0.06, 1).normalize()
      : earTag
        ? tagFacing.clone().add(new THREE.Vector3(0, 0.22, 0)).normalize()
        : new THREE.Vector3().subVectors(camera.position, controls.target).normalize();
    // narrow screens (phones) need a step back to keep the whole tag in frame
    const d = tagDist / Math.min(1, Math.max(0.45, camera.aspect));
    const pos = tagPoint.clone().add(dir.multiplyScalar(d));
    pos.y = Math.max(0.15, tagPoint.y + d * 0.12);
    // on phones the details card sits over the lower half: keep the tag in the upper half
    const target = tagPoint.clone();
    if (window.matchMedia("(max-width: 900px)").matches) {
      target.y -= d * 0.12;
      pos.y -= d * 0.12;
    }
    fly(pos, target);
    focused = true;
    keyTarget = spin ? 0 : 0.35;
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

  function place(obj: THREE.Object3D, longest: number) {
    box.setFromObject(obj);
    const s0 = box.getSize(new THREE.Vector3());
    obj.scale.multiplyScalar(longest / Math.max(s0.x, s0.z, 1e-6));
    box.setFromObject(obj);
    const c0 = box.getCenter(new THREE.Vector3());
    obj.position.x -= c0.x;
    obj.position.z -= c0.z;
    obj.position.y -= box.min.y;
    scene.add(obj);
    box.setFromObject(obj);
    box.getSize(size);
    box.getCenter(center);
  }
  const fromFractions = (f: number[]) =>
    new THREE.Vector3(box.min.x + f[0] * size.x, box.min.y + f[1] * size.y, box.min.z + f[2] * size.z);

  // ---------- load the cow, or fall back to the ear tag ----------
  type Cfg = { tag?: number[]; out?: number[]; yaw?: number; dist?: number; tagScale?: number };
  const cfgP: Promise<Cfg> = o.configUrl
    ? fetch(o.configUrl).then((r) => (r.ok ? r.json() : {})).catch(() => ({}))
    : Promise.resolve({});

  const draco = new DRACOLoader();
  draco.setDecoderPath(`${import.meta.env.BASE_URL}draco/`); // served locally: the farm network may be offline
  const loader = new GLTFLoader();
  loader.setDRACOLoader(draco);

  let alive = true;
  cfgP.then((cfg) => {
    loader.load(
      o.modelUrl,
      (g) => {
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
        place(model, 2.4);
        subject = model;
        let stored: number[] | null = null;
        try {
          stored = JSON.parse(localStorage.getItem(ANCHOR_KEY) ?? "null");
        } catch {
          /* ignore */
        }
        const f = stored ?? cfg.tag ?? guessTag();
        const out = new THREE.Vector3(...((cfg.out as [number, number, number]) ?? [0, 0, 1])).normalize();
        tagScale = cfg.tagScale ?? 1;
        mountTag(fromFractions(f), out, false);
        tagDist = cfg.dist ?? 0.3;
        if (g.animations.length && !o.reducedMotion) {
          mixer = new THREE.AnimationMixer(model);
          const clip = g.animations.find((a) => /idle|breath|stand|eat/i.test(a.name)) ?? g.animations[0];
          mixer.clipAction(clip).play();
        }
        frame();
        hotspot.classList.add("on");
        o.onState?.("model");
      },
      undefined,
      () => {
        if (!alive) return;
        buildTag();
        o.onState?.("tag-only");
      },
    );
  });

  // ---------- the ear tag on the cow ----------
  let earTag: EarTag | null = null;
  let tagScale = 1;
  const tagFacing = new THREE.Vector3(0, 0, 1);
  const hotPoint = new THREE.Vector3(); // the hotspot sits on the stud, not over the printed number
  const up = new THREE.Vector3(0, 1, 0);
  /** Pierce the ear at `point`. `out` points away from the ear surface; with `exact` the point is already on it. */
  function mountTag(point: THREE.Vector3, out: THREE.Vector3, exact: boolean, surfaceNormal?: THREE.Vector3) {
    if (!subject) return;
    let p = point.clone();
    let n = (surfaceNormal ?? out).clone();
    if (!exact) {
      ray.set(point.clone().addScaledVector(out, 0.25), out.clone().negate());
      const hit = ray.intersectObject(subject, true)[0];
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
    g.matrix.identity();
    g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, up, nh));
    g.rotateX(-0.18); // the flag hangs a little away from the ear
    g.rotateZ(0.06);
    g.position.copy(p).addScaledVector(n.normalize(), 0.009); // clear of the ear surface
    g.scale.setScalar(tagScale);
    g.updateMatrixWorld(true);
    tagPoint.copy(earTag.center).applyMatrix4(g.matrixWorld);
    hotPoint.set(0, 0.004, 0.006).applyMatrix4(g.matrixWorld);
  }

  // a sensible first guess: ear near the top of the head at the far end of the long axis
  function guessTag(): number[] {
    return size.x >= size.z ? [0.93, 0.86, 0.62] : [0.62, 0.86, 0.93];
  }

  function tagTexture() {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 1150;
    const x = c.getContext("2d")!;
    x.fillStyle = "#e9c246";
    x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = "#1b1707";
    x.textAlign = "center";
    x.font = "700 300px 'Golos Text', system-ui, sans-serif";
    x.fillText(o.tagLines.inv, 512, 760);
    x.font = "600 84px ui-monospace, Consolas, monospace";
    x.fillText(o.tagLines.inzh, 512, 900);
    x.font = "600 54px 'Golos Text', system-ui, sans-serif";
    x.globalAlpha = 0.6;
    x.fillText("KZ · ИНЖ", 512, 1010);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }

  function buildTag() {
    // the outline of a cattle ear tag, 1 × 1.12, with the hole near the top
    const w = 1, h = 1.12;
    const s = new THREE.Shape();
    s.moveTo(-w / 2 + 0.12, 0);
    s.lineTo(w / 2 - 0.12, 0);
    s.quadraticCurveTo(w / 2, 0, w / 2, 0.12);
    s.lineTo(w / 2, h * 0.62);
    s.bezierCurveTo(w / 2, h * 0.98, 0.18, h, 0, h);
    s.bezierCurveTo(-0.18, h, -w / 2, h * 0.98, -w / 2, h * 0.62);
    s.lineTo(-w / 2, 0.12);
    s.quadraticCurveTo(-w / 2, 0, -w / 2 + 0.12, 0);
    const hole = new THREE.Path();
    hole.absarc(0, h * 0.86, 0.075, 0, Math.PI * 2, true);
    s.holes.push(hole);
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 6, curveSegments: 48 });
    // map the face texture across the front
    const pos = geo.attributes.position, uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const u = (pos.getX(i) + w / 2) / w;
      uv.setXY(i, pos.getZ(i) < 0.03 ? 1 - u : u, pos.getY(i) / h); // both faces read correctly
    }
    const face = new THREE.MeshPhysicalMaterial({ map: tagTexture(), roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.4 });
    const edge = new THREE.MeshPhysicalMaterial({ color: 0xd9ae2c, roughness: 0.5 });
    const mesh = new THREE.Mesh(geo, [face, edge]);
    mesh.castShadow = true;
    mesh.position.set(0, 0, -0.04);
    tagMesh = mesh;
    const pivot = new THREE.Group();
    pivot.add(mesh);
    pivot.position.y = 0.32;
    const holder = new THREE.Group();
    holder.add(pivot);
    place(holder, 1.0);
    box.setFromObject(holder);
    box.getSize(size);
    box.getCenter(center);
    subject = holder;
    spin = pivot;
    tagPoint.set(center.x, box.min.y + size.y * 0.45, center.z);
    tagDist = 2.3;
    const dist = 4.8;
    home.target.set(0, size.y * 0.5 + 0.1, 0);
    home.pos.set(dist * 0.55, size.y * 0.6 + 0.5, dist * 0.85);
    camera.position.copy(home.pos);
    controls.target.copy(home.target);
    spot.target.position.set(0, 0, 0);
    spot.position.set(0.3, 6.5, 1.2);
    hotspot.classList.add("on");
  }

  // ---------- calibration: click the ear, keep the point ----------
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  renderer.domElement.addEventListener("click", (e) => {
    if (!o.calibrate && earTag) {
      const r = renderer.domElement.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      if (ray.intersectObject(earTag.group, true).length) {
        if (focused) reset();
        else focusTag();
      }
      return;
    }
    if (!o.calibrate || !subject || spin) return;
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObject(subject, true)[0];
    if (!hit || !subject) return;
    const f = [(hit.point.x - box.min.x) / size.x, (hit.point.y - box.min.y) / size.y, (hit.point.z - box.min.z) / size.z].map((v) => +v.toFixed(3));
    const n = hit.face ? hit.face.normal.clone().transformDirection(hit.object.matrixWorld) : new THREE.Vector3(0, 0, 1);
    mountTag(hit.point, n, true, n);
    try {
      localStorage.setItem(ANCHOR_KEY, JSON.stringify(f));
    } catch {
      /* ignore */
    }
    o.onCalib?.(f);
  });

  let touched = false;
  controls.addEventListener("start", () => (touched = true));
  const resize = () => {
    const w = el.clientWidth || 1, h = el.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (subject && !spin && !touched && !focused) frame();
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
      anim.t = Math.min(1, anim.t + dt * 1.25);
      const k = ease(anim.t);
      camera.position.lerpVectors(anim.from.pos, anim.to.pos, k);
      controls.target.lerpVectors(anim.from.target, anim.to.target, k);
    }
    mixer?.update(dt);
    key.intensity += (keyTarget - key.intensity) * Math.min(1, dt * (o.reducedMotion ? 60 : 3));
    if (spin && !o.reducedMotion && !focused) spin.rotation.y += dt * 0.25;
    if (spin && focused) {
      // turn the face to the viewer
      const goal = Math.round(spin.rotation.y / (Math.PI * 2)) * Math.PI * 2;
      spin.rotation.y += (goal - spin.rotation.y) * Math.min(1, dt * 5);
    }
    controls.update();
    renderer.render(scene, camera);

    if (subject) {
      const w = el.clientWidth, h = el.clientHeight;
      const p = spin ? spinTagPoint() : earTag ? hotPoint : tagPoint;
      v.copy(p).project(camera);
      hotspot.style.transform = `translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * h}px)`;
      // hide the hotspot when the body itself is in front of the ear
      if (!spin && ++n % 8 === 0) {
        toCam.subVectors(camera.position, p).normalize();
        ray.set(p.clone().addScaledVector(toCam, 0.03), toCam);
        const hit = ray.intersectObject(subject, true)[0];
        hotspot.classList.toggle("on", !(hit && hit.distance < camera.position.distanceTo(p) - 0.05));
      }
    }
  });
  // on the fallback tag the hotspot sits on the face, which turns with it
  const face = new THREE.Vector3();
  function spinTagPoint(front = false) {
    // a point on the face below the printed number, in world space
    face.set(0, front ? 1.12 * 0.5 : 1.12 * 0.86, front ? 0.11 : 0.09); // the dot sits on the tag's hole
    if (front) {
      const r = spin!.rotation.y;
      spin!.rotation.y = 0;
      spin!.updateMatrixWorld(true);
      tagMesh!.localToWorld(face);
      spin!.rotation.y = r;
      spin!.updateMatrixWorld(true);
      return face;
    }
    return tagMesh!.localToWorld(face);
  }

  if (o.calibrate) (window as unknown as { __stage: unknown }).__stage = { THREE, camera, controls, scene, mountTag: (p: number[], n: number[]) => mountTag(new THREE.Vector3(...(p as [number, number, number])), new THREE.Vector3(...(n as [number, number, number])).normalize(), false) };

  return {
    hotspot,
    focusTag,
    reset,
    destroy() {
      alive = false;
      renderer.setAnimationLoop(null);
      timer.dispose();
      ro.disconnect();
      controls.dispose();
      draco.dispose();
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
