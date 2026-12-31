"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";

type Lab = { title: string; subtitle: string; href: string; experimentId?: string; color: string; position: [number, number, number] };

const labs: Lab[] = [
  { title: "معمل الكيمياء", subtitle: "التفاعلات والجزيئات", href: "/labs/chemistry", experimentId: "chemistry-1", color: "#10b981", position: [-7, 0, -5] },
  { title: "معمل الفيزياء", subtitle: "الحركة والطاقة والضوء", href: "/labs/physics", experimentId: "physics-1", color: "#86efac", position: [-2.5, 0, -10] },
  { title: "معمل الأحياء", subtitle: "الخلية والوراثة", href: "/labs/biology", experimentId: "biology-1", color: "#10b981", position: [3, 0, -10] },
  { title: "معمل التشريح", subtitle: "أجهزة جسم الإنسان", href: "/labs/anatomy", experimentId: "anatomy-1", color: "#a7f3d0", position: [7, 0, -5] },
  { title: "معمل العلوم", subtitle: "الأرض والفضاء", href: "/labs/general-science", color: "#6ee7b7", position: [7, 0, 3] },
  { title: "استوديو النماذج 3D", subtitle: "استكشاف المجسمات", href: "/labs/models-3d", color: "#059669", position: [-7, 0, 3] },
];

function Player({ position, moving, facing }: { position: React.MutableRefObject<THREE.Vector3>; moving: React.MutableRefObject<boolean>; facing: React.MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const leftLeg = useRef<THREE.Mesh>(null);
  const rightLeg = useRef<THREE.Mesh>(null);
  const leftArm = useRef<THREE.Mesh>(null);
  const rightArm = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.position.lerp(position.current, Math.min(1, delta * 12));
    group.current.position.y = moving.current ? Math.abs(Math.sin(state.clock.elapsedTime * 11)) * 0.1 : 0;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, facing.current, 10, delta);
    const swing = moving.current ? Math.sin(state.clock.elapsedTime * 11) * 0.55 : 0;
    if (leftLeg.current) leftLeg.current.rotation.x = swing;
    if (rightLeg.current) rightLeg.current.rotation.x = -swing;
    if (leftArm.current) leftArm.current.rotation.x = -swing * 0.7;
    if (rightArm.current) rightArm.current.rotation.x = swing * 0.7;
  });
  return <group ref={group}>
    <mesh position={[0, 1.15, 0]} castShadow><capsuleGeometry args={[0.34, 0.62, 6, 12]} /><meshStandardMaterial color="#10b981" roughness={0.65} /></mesh>
    <mesh position={[0, 1.85, 0]} castShadow><sphereGeometry args={[0.28, 20, 20]} /><meshStandardMaterial color="#f2c9a5" /></mesh>
    <mesh position={[0, 1.9, 0.23]}><boxGeometry args={[0.32, 0.09, 0.08]} /><meshStandardMaterial color="#022c22" /></mesh>
    <mesh ref={leftArm} position={[-0.4, 1.25, 0]} castShadow><capsuleGeometry args={[0.1, 0.48, 4, 8]} /><meshStandardMaterial color="#047857" /></mesh>
    <mesh ref={rightArm} position={[0.4, 1.25, 0]} castShadow><capsuleGeometry args={[0.1, 0.48, 4, 8]} /><meshStandardMaterial color="#047857" /></mesh>
    <mesh ref={leftLeg} position={[-0.17, 0.48, 0]} castShadow><boxGeometry args={[0.2, 0.75, 0.24]} /><meshStandardMaterial color="#065f46" /></mesh>
    <mesh ref={rightLeg} position={[0.17, 0.48, 0]} castShadow><boxGeometry args={[0.2, 0.75, 0.24]} /><meshStandardMaterial color="#065f46" /></mesh>
  </group>;
}

function LabDoor({ lab, onEnter, near }: { lab: Lab; onEnter: () => void; near: boolean }) {
  return <group position={lab.position}>
    <mesh position={[0, 1.55, 0]} castShadow><boxGeometry args={[2.7, 3.1, 0.22]} /><meshStandardMaterial color="#064e3b" roughness={0.45} /></mesh>
    <mesh position={[-1.42, 1.55, 0.08]} castShadow><boxGeometry args={[0.22, 3.35, 0.42]} /><meshStandardMaterial color="#022c22" metalness={0.35} roughness={0.3} /></mesh>
    <mesh position={[1.42, 1.55, 0.08]} castShadow><boxGeometry args={[0.22, 3.35, 0.42]} /><meshStandardMaterial color="#022c22" metalness={0.35} roughness={0.3} /></mesh>
    <mesh position={[0, 3.22, 0.08]} castShadow><boxGeometry args={[3.05, 0.24, 0.42]} /><meshStandardMaterial color="#022c22" metalness={0.35} roughness={0.3} /></mesh>
    <mesh position={[0, 1.5, 0.14]}><boxGeometry args={[2.35, 2.75, 0.08]} /><meshStandardMaterial color={lab.color} emissive={lab.color} emissiveIntensity={0.45} transparent opacity={0.72} /></mesh>
    <mesh position={[0, 3.18, 0.1]}><boxGeometry args={[2.9, 0.12, 0.32]} /><meshStandardMaterial color={lab.color} emissive={lab.color} emissiveIntensity={1.1} /></mesh>
    <mesh position={[-1.42, 1.55, 0.31]}><boxGeometry args={[0.055, 2.9, 0.035]} /><meshStandardMaterial color={lab.color} emissive={lab.color} emissiveIntensity={1.8} /></mesh>
    <mesh position={[1.42, 1.55, 0.31]}><boxGeometry args={[0.055, 2.9, 0.035]} /><meshStandardMaterial color={lab.color} emissive={lab.color} emissiveIntensity={1.8} /></mesh>
    <mesh position={[0, 0.08, 0.85]} receiveShadow><cylinderGeometry args={[1.85, 1.85, 0.08, 48]} /><meshStandardMaterial color="#064e3b" roughness={0.8} /></mesh>
    <mesh position={[0, 0.13, 0.85]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[1.45, 1.68, 48]} /><meshBasicMaterial color={lab.color} /></mesh>
    <Html position={[0, 3.65, 0]} center distanceFactor={12} style={{ pointerEvents: "none", width: 180, textAlign: "center" }}>
      <div dir="rtl" className="rounded-xl border border-white/20 bg-emerald-950/90 px-3 py-2 text-white shadow-xl">
        <div style={{ color: lab.color, fontWeight: 900, fontSize: 14 }}>{lab.title}</div>
        <div className="mt-1 text-[10px] text-slate-300">{lab.subtitle}</div>
      </div>
    </Html>
    {near && <Html position={[0, 0.2, 0.5]} center distanceFactor={10}>
      <button onClick={onEnter} className="whitespace-nowrap rounded-xl bg-emerald-300 px-4 py-2 text-xs font-black text-emerald-950 shadow-lg">ادخل المعمل ↵</button>
    </Html>}
  </group>;
}

function LabWorkbench({ lab, position, near, onInteract }: { lab: Lab; position: [number, number, number]; near: boolean; onInteract: () => void }) {
  return <group position={position}>
    <mesh position={[0, 0.85, 0]} castShadow><boxGeometry args={[1.7, 0.16, 0.85]} /><meshStandardMaterial color="#14532d" metalness={0.25} roughness={0.5} /></mesh>
    {[-0.65, 0.65].flatMap(x => [-0.28, 0.28].map(z => <mesh key={`${x}-${z}`} position={[x, 0.4, z]}><boxGeometry args={[0.12, 0.8, 0.12]} /><meshStandardMaterial color="#166534" /></mesh>))}
    <mesh position={[0.05, 1.12, 0]}><cylinderGeometry args={[0.16, 0.23, 0.42, 18]} /><meshStandardMaterial color={lab.color} emissive={lab.color} emissiveIntensity={0.5} transparent opacity={0.82} /></mesh>
    <mesh position={[0.05, 1.4, 0]}><cylinderGeometry args={[0.07, 0.1, 0.18, 16]} /><meshStandardMaterial color="#d1fae5" metalness={0.5} /></mesh>
    <pointLight position={[0, 1.8, 0]} color={lab.color} intensity={0.7} distance={3} />
    {near && <Html position={[0, 1.85, 0]} center distanceFactor={9}>
      <button onClick={onInteract} className="whitespace-nowrap rounded-xl border border-emerald-200 bg-emerald-950/95 px-3 py-2 text-xs font-black text-emerald-100 shadow-xl">تفاعل مع التجربة</button>
    </Html>}
  </group>;
}

function World({ onEnter, setNearby }: { onEnter: (lab: Lab) => void; setNearby: (lab: Lab | null) => void }) {
  const playerPosition = useRef(new THREE.Vector3(0, 0, 5));
  const moving = useRef(false);
  const facing = useRef(0);
  const keys = useRef<Record<string, boolean>>({});
  const nearbyLab = useRef<Lab | null>(null);
  const nearbyWorkbench = useRef<Lab | null>(null);
  const [nearId, setNearId] = useState<string | null>(null);
  const [workbenchId, setWorkbenchId] = useState<string | null>(null);

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) event.preventDefault();
      const key = event.key.toLowerCase();
      if ((key === "e" || key === "enter") && !event.repeat && nearbyLab.current) {
        event.preventDefault();
        const bench = nearbyWorkbench.current;
        const lab = nearbyLab.current;
        onEnter(bench?.experimentId ? { ...bench, href: `/experiments/${bench.experimentId}` } : lab);
        return;
      }
      keys.current[key] = true;
    };
    const up = (event: KeyboardEvent) => { keys.current[event.key.toLowerCase()] = false; };
    const clear = () => { keys.current = {}; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", clear);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); window.removeEventListener("blur", clear); };
  }, [onEnter]);

  useFrame((state, delta) => {
    const k = keys.current;
    const x = Number(k.d || k.arrowright) - Number(k.a || k.arrowleft);
    const z = Number(k.s || k.arrowdown) - Number(k.w || k.arrowup);
    moving.current = Boolean(x || z);
    if (x || z) {
      const direction = new THREE.Vector3(x, 0, z).normalize();
      facing.current = Math.atan2(direction.x, direction.z);
      playerPosition.current.x = THREE.MathUtils.clamp(playerPosition.current.x + direction.x * delta * 5, -10, 10);
      playerPosition.current.z = THREE.MathUtils.clamp(playerPosition.current.z + direction.z * delta * 5, -1, 9);
    }
    state.camera.position.lerp(new THREE.Vector3(playerPosition.current.x, 7.5, playerPosition.current.z + 10), Math.min(1, delta * 3));
    state.camera.lookAt(playerPosition.current.x, 0.8, playerPosition.current.z - 2);
    const targets = labs.map((lab, index) => {
      const portalDistance = Math.hypot(playerPosition.current.x - lab.position[0], playerPosition.current.z - lab.position[2]);
      const benchX = lab.position[0] + (index % 2 ? -2.1 : 2.1);
      const benchZ = lab.position[2] + 1.7;
      const benchDistance = Math.hypot(playerPosition.current.x - benchX, playerPosition.current.z - benchZ);
      return { lab, portalDistance, benchDistance };
    });
    const closest = [...targets].sort((a, b) => Math.min(a.portalDistance, a.benchDistance) - Math.min(b.portalDistance, b.benchDistance))[0];
    const next = closest && Math.min(closest.portalDistance, closest.benchDistance) < 3.1 ? closest.lab : null;
    const activeWorkbench = closest && closest.benchDistance < 2.3 && closest.benchDistance <= closest.portalDistance ? closest.lab : null;
    nearbyLab.current = next;
    nearbyWorkbench.current = activeWorkbench;
    if ((next?.title ?? null) !== nearId) {
      setNearId(next?.title ?? null);
      setNearby(next);
    }
    if ((activeWorkbench?.title ?? null) !== workbenchId) setWorkbenchId(activeWorkbench?.title ?? null);
  });

  return <>
    <ambientLight intensity={1.35} />
    <directionalLight position={[4, 12, 6]} intensity={2.2} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} receiveShadow><planeGeometry args={[28, 25]} /><meshStandardMaterial color="#d1fae5" /></mesh>
    <gridHelper args={[26, 26, "#94a3b8", "#cbd5e1"]} position={[0, 0, 0]} />
    <mesh position={[0, 1.4, -12]}><boxGeometry args={[26, 2.8, 0.35]} /><meshStandardMaterial color="#022c22" /></mesh>
    <mesh position={[-13, 1.4, 0]}><boxGeometry args={[0.35, 2.8, 25]} /><meshStandardMaterial color="#1e293b" /></mesh>
    <mesh position={[13, 1.4, 0]}><boxGeometry args={[0.35, 2.8, 25]} /><meshStandardMaterial color="#1e293b" /></mesh>
    {labs.map(lab => <LabDoor key={lab.title} lab={lab} near={nearId === lab.title} onEnter={() => onEnter(lab)} />)}
    {labs.map((lab, index) => <LabWorkbench key={lab.title + "-workbench"} lab={lab} position={[lab.position[0] + (index % 2 ? -2.1 : 2.1), 0, lab.position[2] + 1.7]} near={workbenchId === lab.title} onInteract={() => onEnter(lab.experimentId ? { ...lab, href: `/experiments/${lab.experimentId}` } : lab)} />)}
    <Player position={playerPosition} moving={moving} facing={facing} />
    <mesh position={[0, 0.2, 6]}><cylinderGeometry args={[1.1, 1.1, 0.25, 32]} /><meshStandardMaterial color="#047857" emissive="#0891b2" emissiveIntensity={0.35} /></mesh>
    <Html position={[0, 2.7, 6]} center distanceFactor={12}><div className="rounded-xl bg-emerald-950/85 px-3 py-2 text-xs font-bold text-emerald-100">ابدأ رحلتك من هنا</div></Html>
  </>;
}

export default function GameLabWorld() {
  const router = useRouter();
  const [nearby, setNearby] = useState<Lab | null>(null);
  const [help, setHelp] = useState(true);
  const enter = useCallback((lab: Lab) => router.push(lab.href), [router]);
  const startExperiment = useCallback((lab: Lab) => router.push(`/experiments/${lab.experimentId}`), [router]);
  const move = (key: string, pressed: boolean) => {
    const eventName = pressed ? "keydown" : "keyup";
    window.dispatchEvent(new KeyboardEvent(eventName, { key }));
  };
  return <main dir="rtl" className="min-h-screen bg-emerald-950 text-white">
    <header className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-emerald-950 px-4 py-4 md:px-8">
      <div><div className="text-xs font-black text-emerald-300">EDULAB · GAME MODE</div><h1 className="mt-1 text-xl font-black md:text-2xl">عالم المعامل الافتراضية</h1></div>
      <div className="flex items-center gap-2"><button onClick={() => setHelp(v => !v)} className="rounded-xl border border-white/15 px-3 py-2 text-sm">طريقة اللعب</button><a href="/labs" className="rounded-xl bg-white/10 px-3 py-2 text-sm">قائمة المعامل</a></div>
    </header>
    <section className="relative h-[min(72vh,720px)] min-h-[430px] overflow-hidden bg-gradient-to-b from-emerald-900 to-green-950">
      <Canvas shadows camera={{ position: [0, 7.5, 15], fov: 48 }} dpr={[1, 1.5]}>
        <World onEnter={enter} setNearby={setNearby} />
      </Canvas>
      {help && <div className="absolute right-4 top-4 max-w-[230px] rounded-2xl border border-white/15 bg-emerald-950/85 p-4 text-sm shadow-xl">
        <div className="font-black text-emerald-200">تحكّم في شخصيتك</div>
        <p className="mt-2 leading-6 text-slate-200">استخدم W A S D أو الأسهم للحركة. اقترب من بوابة المعمل للدخول، أو من طاولة التجربة لبدء المحاكاة مباشرة. استخدم E أو Enter.</p>
        <p className="mt-2 text-xs text-slate-400">على الهاتف اضغط مطولًا على أزرار الاتجاهات للتحرك، ثم اضغط زر التفاعل الذي يظهر بجوار طاولة التجربة.</p>
      </div>}
      <div className="absolute bottom-4 left-4 grid grid-cols-3 gap-1 md:hidden">
        <span />
        <button onPointerDown={() => move("w", true)} onPointerUp={() => move("w", false)} onPointerCancel={() => move("w", false)} onPointerLeave={() => move("w", false)} className="h-12 w-12 rounded-xl bg-emerald-950/80 text-xl">↑</button>
        <span />
        <button onPointerDown={() => move("a", true)} onPointerUp={() => move("a", false)} onPointerCancel={() => move("a", false)} onPointerLeave={() => move("a", false)} className="h-12 w-12 rounded-xl bg-emerald-950/80 text-xl">←</button>
        <button onPointerDown={() => move("s", true)} onPointerUp={() => move("s", false)} onPointerCancel={() => move("s", false)} onPointerLeave={() => move("s", false)} className="h-12 w-12 rounded-xl bg-emerald-950/80 text-xl">↓</button>
        <button onPointerDown={() => move("d", true)} onPointerUp={() => move("d", false)} onPointerCancel={() => move("d", false)} onPointerLeave={() => move("d", false)} className="h-12 w-12 rounded-xl bg-emerald-950/80 text-xl">→</button>
      </div>
      {nearby && <div className="absolute bottom-4 right-4 rounded-2xl border border-emerald-300/40 bg-emerald-950/90 px-4 py-3 shadow-xl"><div className="text-xs text-emerald-200">أنت بالقرب من</div><div className="font-black">{nearby.title}</div><div className="mt-2 flex flex-wrap gap-2">{nearby.experimentId && <button onClick={() => startExperiment(nearby)} className="rounded-lg bg-emerald-300 px-3 py-2 text-sm font-black text-emerald-950">ابدأ تجربة مباشرة</button>}<button onClick={() => enter(nearby)} className="rounded-lg border border-white/20 px-3 py-2 text-sm font-bold text-white">استكشف المعمل</button></div></div>}
    </section>
    <footer className="mx-auto max-w-5xl px-4 py-6 text-center text-xs leading-6 text-slate-400">استكشف المعامل، اقترب من بوابة المادة، ثم ادخل لتبدأ التجربة. التجارب التفاعلية تُفتح داخل كل معمل.</footer>
  </main>;
}
