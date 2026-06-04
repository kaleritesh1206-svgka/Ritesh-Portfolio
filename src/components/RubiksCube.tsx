"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

// ─── Constants ──────────────────────────────────────────────────────────────
const CUBELET_SIZE   = 0.9;
const GAP            = 1.02;
const ANIM_DURATION  = 250; // ms per turn

// Face colours (R+X, L-X, U+Y, D-Y, F+Z, B-Z)
const FACE_COLORS = [0xff3b30, 0xff9500, 0xffd60a, 0xffffff, 0x30d158, 0x0a84ff];
const BLACK       = 0x111111;

// ─── Helpers ────────────────────────────────────────────────────────────────
function mod(n: number, m: number) { return ((n % m) + m) % m; }
function round(v: number)          { return Math.round(v);       }

type Axis = "x" | "y" | "z";

function rotateLayer(
  cubelets: THREE.Mesh[],
  axis: Axis,
  layer: -1 | 0 | 1,
  clockwise: boolean,
  scene: THREE.Scene,
  onDone: () => void
) {
  // Pick cubelets in this layer
  const members = cubelets.filter(c => round(c.userData.pos[axis]) === layer);
  if (members.length === 0) { onDone(); return; }

  // Pivot group
  const pivot = new THREE.Group();
  scene.add(pivot);
  members.forEach(m => {
    scene.remove(m);
    pivot.add(m);
  });

  const sign     = clockwise ? -1 : 1;
  const angleEnd = sign * Math.PI / 2;
  const start    = performance.now();

  function tick() {
    const t     = Math.min((performance.now() - start) / ANIM_DURATION, 1);
    const ease  = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const angle = angleEnd * ease;

    if (axis === "x") pivot.rotation.x = angle;
    if (axis === "y") pivot.rotation.y = angle;
    if (axis === "z") pivot.rotation.z = angle;

    if (t < 1) {
      requestAnimationFrame(tick);
      return;
    }

    // Finalise: move cubelets back to scene, update logical positions
    members.forEach(m => {
      pivot.remove(m);
      pivot.updateMatrixWorld();
      m.applyMatrix4(pivot.matrixWorld);
      scene.add(m);

      const p  = m.userData.pos as { x: number; y: number; z: number };
      const ox = p.x, oy = p.y, oz = p.z;
      if (axis === "x") {
        const d = clockwise ? 1 : -1;
        p.y =  d * oz; // Wait: CW around +X: y→ +z, z→ -y
        p.z = -d * oy;
      } else if (axis === "y") {
        const d = clockwise ? 1 : -1;
        p.x = -d * oz;
        p.z =  d * ox;
      } else {
        const d = clockwise ? 1 : -1;
        p.x =  d * oy;
        p.y = -d * ox;
      }
      // Snap position
      m.position.set(p.x * GAP, p.y * GAP, p.z * GAP);
      m.rotation.set(0, 0, 0); // reset local rotation; world rotation baked via applyMatrix4
    });
    scene.remove(pivot);
    onDone();
  }
  requestAnimationFrame(tick);
}

// ─── Component ──────────────────────────────────────────────────────────────
export default function RubiksCube() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // ── Renderer / Camera / Scene
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(5, 4, 7);
    camera.lookAt(0, 0, 0);

    // ── Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const dir = new THREE.DirectionalLight(0xffffff, 1);
    dir.position.set(8, 12, 10);
    scene.add(dir);
    const rim = new THREE.DirectionalLight(0x00ccff, 0.5);
    rim.position.set(-6, -6, -6);
    scene.add(rim);

    // ── Build cubelets
    const cubelets: THREE.Mesh[] = [];

    function makeCubelet(lx: number, ly: number, lz: number) {
      const mats = FACE_COLORS.map((color, i) => {
        const exposed =
          (i === 0 && lx ===  1) || (i === 1 && lx === -1) ||
          (i === 2 && ly ===  1) || (i === 3 && ly === -1) ||
          (i === 4 && lz ===  1) || (i === 5 && lz === -1);
        return new THREE.MeshPhongMaterial({
          color: exposed ? color : BLACK,
          shininess: exposed ? 80 : 0,
        });
      });
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(CUBELET_SIZE, CUBELET_SIZE, CUBELET_SIZE),
        mats
      );
      mesh.position.set(lx * GAP, ly * GAP, lz * GAP);
      mesh.userData.pos = { x: lx, y: ly, z: lz };
      scene.add(mesh);
      cubelets.push(mesh);
    }

    for (let x = -1; x <= 1; x++)
      for (let y = -1; y <= 1; y++)
        for (let z = -1; z <= 1; z++)
          makeCubelet(x, y, z);

    // ── Input state
    let isAnimating = false;
    let isDragging  = false;
    let pointerMoved = false;
    let lastX = 0, lastY = 0;
    let velX  = 0, velY  = 0;

    // Outer group for drag-rotate
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);
    // move all cubelets under root
    cubelets.forEach(c => {
      scene.remove(c);
      rootGroup.add(c);
    });

    // ── Raycaster
    const raycaster = new THREE.Raycaster();

    function screenToNDC(e: PointerEvent) {
      if (!mount) return new THREE.Vector2(0, 0);
      const rect = mount.getBoundingClientRect();
      return new THREE.Vector2(
         ((e.clientX - rect.left) / rect.width)  * 2 - 1,
        -((e.clientY - rect.top)  / rect.height) * 2 + 1
      );
    }

    function detectTurn(mesh: THREE.Mesh, faceIndex: number) {
      if (isAnimating) return;
      // faceIndex from BoxGeometry = materialIndex (0=+x,1=-x,2=+y,3=-y,4=+z,5=-z)
      const fi = Math.floor(faceIndex / 2); // Three groups 2 triangles per face
      const pos = mesh.userData.pos as { x: number; y: number; z: number };

      // Decide axis & layer based on face normal in local space
      // For simplicity: alternate axes on repeated clicks (or use face normal)
      let axis: Axis;
      let layer: -1 | 0 | 1;
      let cw: boolean;

      // Map materialIndex → axis options
      // face 0(+x)/1(-x) → rotate Y layer, face 2(+y)/3(-y) → rotate Z, face 4(+z)/5(-z) → rotate X
      if (fi === 0 || fi === 1) { axis = "y"; layer = pos.y as -1|0|1; cw = fi === 0; }
      else if (fi === 2 || fi === 3) { axis = "z"; layer = pos.z as -1|0|1; cw = fi === 2; }
      else { axis = "x"; layer = pos.x as -1|0|1; cw = fi === 4; }

      isAnimating = true;
      // Temporarily detach cubelets from rootGroup to scene for layer rotation
      const snapshotMeshes = [...cubelets];
      snapshotMeshes.forEach(c => {
        rootGroup.remove(c);
        rootGroup.updateMatrixWorld();
        c.applyMatrix4(rootGroup.matrixWorld);
        scene.add(c);
        // Update pos to world-aligned grid
        c.userData.pos.x = round(c.position.x / GAP);
        c.userData.pos.y = round(c.position.y / GAP);
        c.userData.pos.z = round(c.position.z / GAP);
      });

      rotateLayer(snapshotMeshes, axis, layer, cw, scene, () => {
        // Re-attach to rootGroup
        snapshotMeshes.forEach(c => {
          scene.remove(c);
          rootGroup.add(c);
          c.position.set(
            c.userData.pos.x * GAP,
            c.userData.pos.y * GAP,
            c.userData.pos.z * GAP,
          );
        });
        isAnimating = false;
      });
    }

    // ── Pointer Events
    const onDown = (e: PointerEvent) => {
      isDragging   = true;
      pointerMoved = false;
      lastX = e.clientX;
      lastY = e.clientY;
      velX = velY = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) + Math.abs(dy) > 2) pointerMoved = true;
      velY = dx * 0.012;
      velX = dy * 0.012;
      rootGroup.rotation.y += velY;
      rootGroup.rotation.x += velX;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = (e: PointerEvent) => {
      isDragging = false;
      if (!pointerMoved) {
        // Tap → raycast
        raycaster.setFromCamera(screenToNDC(e), camera);
        const hits = raycaster.intersectObjects(cubelets.length ? cubelets : rootGroup.children as THREE.Mesh[]);
        if (hits.length > 0) {
          const hit  = hits[0];
          const mesh = hit.object as THREE.Mesh;
          const fi   = hit.face ? hit.face.materialIndex : 0;
          detectTurn(mesh, fi);
        }
      }
    };

    mount.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove",  onMove);
    window.addEventListener("pointerup",    onUp);

    // ── Resize
    function resize() {
      if (!mount) return;
      const w = mount.clientWidth, h = mount.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // ── Render Loop
    let raf: number;
    function animate() {
      raf = requestAnimationFrame(animate);
      if (!isDragging && !isAnimating) {
        velX *= 0.94; velY *= 0.94;
        rootGroup.rotation.x += velX;
        rootGroup.rotation.y += velY + 0.003;
      }
      renderer.render(scene, camera);
    }
    animate();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mount.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove",  onMove);
      window.removeEventListener("pointerup",    onUp);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="relative w-full h-full group cursor-grab active:cursor-grabbing select-none">
      <div ref={mountRef} className="w-full h-full" />
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4 pointer-events-none">
        <p className="font-mono text-[9px] uppercase tracking-widest text-neutral-600 group-hover:text-cyan-400 transition-colors">
          drag to orbit • tap a face to turn
        </p>
      </div>
    </div>
  );
}
