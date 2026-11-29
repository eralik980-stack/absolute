/**
 * A cattle ear tag in real-world size (metres), modelled after the yellow two-piece
 * flag tags used in Kazakhstan: a narrow neck pierced by the stud, a wide flag below
 * with the number laser-printed in black. Local axes: +y up, +z out of the printed face;
 * the pierce point is the origin and the flag hangs below it.
 */
import * as THREE from "three";

const H = 0.086; // total height
const W = 0.068; // flag width
const NECK_W = 0.024;
const NECK_H = 0.02;
const T = 0.0028; // plastic thickness

export type EarTag = { group: THREE.Group; center: THREE.Vector3; dispose: () => void };

function outline() {
  const s = new THREE.Shape();
  const r = 0.012; // flag corner radius
  const top = 0;
  const neckBottom = -NECK_H;
  // neck: rounded top around the stud hole
  s.moveTo(-NECK_W / 2, neckBottom);
  s.lineTo(-NECK_W / 2, top - NECK_W / 2);
  s.absarc(0, top - NECK_W / 2, NECK_W / 2, Math.PI, 0, true);
  s.lineTo(NECK_W / 2, neckBottom);
  // shoulders flare into the flag
  s.bezierCurveTo(NECK_W / 2 + 0.004, neckBottom - 0.004, W / 2, neckBottom - 0.006, W / 2, neckBottom - 0.016);
  s.lineTo(W / 2 - 0.002, -H + r);
  s.quadraticCurveTo(W / 2 - 0.002, -H, W / 2 - 0.002 - r, -H);
  s.lineTo(-W / 2 + 0.002 + r, -H);
  s.quadraticCurveTo(-W / 2 + 0.002, -H, -W / 2 + 0.002, -H + r);
  s.lineTo(-W / 2, neckBottom - 0.016);
  s.bezierCurveTo(-W / 2, neckBottom - 0.006, -NECK_W / 2 - 0.004, neckBottom - 0.004, -NECK_W / 2, neckBottom);
  const hole = new THREE.Path();
  hole.absarc(0, top - NECK_W / 2, 0.0042, 0, Math.PI * 2, false);
  s.holes.push(hole);
  return s;
}

function printTexture(inzh: string) {
  const c = document.createElement("canvas");
  c.width = 680;
  c.height = 860; // same proportions as W × H
  const draw = () => {
    const x = c.getContext("2d")!;
    // slightly uneven yellow plastic
    const g = x.createLinearGradient(0, 0, c.width, c.height);
    g.addColorStop(0, "#f2cb3b");
    g.addColorStop(1, "#e6b92a");
    x.fillStyle = g;
    x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = "#121008";
    x.textAlign = "center";
    const mono = "'Wix Madefor Display Variable', system-ui, sans-serif"; // the site's heading face
    const digits = inzh.replace(/\D/g, "");
    const big = digits.slice(-5) || "—";
    x.font = `600 46px ${mono}`;
    x.fillText("KZ", c.width / 2, 400);
    x.font = `700 150px ${mono}`;
    x.fillText(big, c.width / 2, 590, c.width - 70);
    x.font = `600 50px ${mono}`;
    x.fillText(inzh, c.width / 2, 690, c.width - 70);
    tex.needsUpdate = true;
  };
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  draw();
  // redraw once the stamped mono face is loaded
  document.fonts?.load("700 150px 'Wix Madefor Display Variable'").then(draw).catch(() => {});
  return tex;
}

export function createEarTag(inzh: string): EarTag {
  const geo = new THREE.ExtrudeGeometry(outline(), {
    depth: T, bevelEnabled: true, bevelThickness: 0.0006, bevelSize: 0.0006, bevelSegments: 3, curveSegments: 40,
  });
  geo.translate(0, NECK_W / 2, -T / 2); // origin = the stud hole, where the tag pierces the ear
  // map the print over the face; the back face reads the right way round too
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const u = (pos.getX(i) + W / 2) / W;
    uv.setXY(i, pos.getZ(i) < 0 ? 1 - u : u, (pos.getY(i) - NECK_W / 2 + H) / H);
  }
  const tex = printTexture(inzh);
  const face = new THREE.MeshPhysicalMaterial({ map: tex, roughness: 0.48, clearcoat: 0.25, clearcoatRoughness: 0.55, sheen: 0.2 });
  const edge = new THREE.MeshStandardMaterial({ color: 0xd9ac22, roughness: 0.55 });
  const flag = new THREE.Mesh(geo, [face, edge]);
  flag.castShadow = true;

  // the stud that goes through the ear, and its cap on the back side
  const plastic = new THREE.MeshStandardMaterial({ color: 0xe9bd2c, roughness: 0.5 });
  const stud = new THREE.Mesh(new THREE.CylinderGeometry(0.0034, 0.0034, 0.016, 20), plastic);
  stud.rotation.x = Math.PI / 2;
  stud.position.set(0, 0, -0.007);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.003, 28), plastic);
  cap.rotation.x = Math.PI / 2;
  cap.position.set(0, 0, -0.0145);
  stud.castShadow = cap.castShadow = true;

  const group = new THREE.Group();
  group.add(flag, stud, cap);
  return {
    group,
    center: new THREE.Vector3(0, NECK_W / 2 - H * 0.6, T),
    dispose() {
      geo.dispose();
      tex.dispose();
      face.dispose();
      edge.dispose();
      plastic.dispose();
    },
  };
}
