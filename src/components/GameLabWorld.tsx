"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";

type Lab = { title: string; subtitle: string; href: string; color: string; position: [number, number, number] };

const labs: Lab[] = [
  { title: "معمل الكيمياء", subtitle: "التفاعلات والجزيئات", href: "/labs/chemistry", color: "#22d3ee", position: [-7, 0, -5] },
  { title: "معمل الفيزياء", subtitle: "الحركة والطاقة والضوء", href: "/labs/physics", color: "#f59e0b", position: [-2.5, 0, -10] },
  { title: "معمل الأحياء", subtitle: "الخلية والوراثة", href: "/labs/biology", color: "#34d399", position: [3, 0, -10] },
  { title: "معمل التشريح", subtitle: "أجهزة جسم الإنسان", href: "/labs/anatomy", color: "#fb7185", position: [7, 0, -5] },
  { title: "معمل العلوم", subtitle: "الأرض والفضاء", href: "/labs/general-science", color: "#a78bfa", position: [7, 0, 3] },
  { title: "استوديو النماذج 3D", subtitle: "استكشاف المجسمات", href: "/labs/models-3d", color: "#60a5fa", position: [-7, 0, 3] },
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
    <mesh position={[0, 1.15, 0]} castShadow><capsuleGeometry args={[0.34, 0.62, 6, 12]} /><meshStandardMaterial color="#38bdf8" roughness={0.65} /></mesh>
    <mesh position={[0, 1.85, 0]} castShadow><sphereGeometry args={[0.28, 20, 20]} /><meshStandardMaterial color="#f2c9a5" /></mesh>
    <mesh position={[0, 1.9, 0.23]}><boxGeometry args={[0.32, 0.09, 0.08]} /><meshStandardMaterial color="#0f172a" /></mesh>
    <mesh ref={leftArm} position={[-0.4, 1.25, 0]} castShadow><capsuleGeometry args={[0.1, 0.48, 4, 8]} /><meshStandardMaterial color="#0e7490" /></mesh>
    <mesh ref={rightArm} position={[0.4, 1.25, 0]} castShadow><capsuleGeometry args={[0.1, 0.48, 4, 8]} /><meshStandardMaterial color="#0e7490" /></mesh>
    <mesh ref={leftLeg} position={[-0.17, 0.48, 0]} castShadow><boxGeometry args={[0.2, 0.75, 0.24]} /><meshStandardMaterial color="#1e40af" /></mesh>
    <mesh ref={rightLeg} position={[0.17, 0.48, 0]} castShadow><boxGeometry args={[0.2, 0.75, 0.24]} /><meshStandardMaterial color="#1e40af" /></mesh>
  </group>;
}

function LabDoor({ lab, onEnter, near }: { lab: Lab; onEnter: () => void; near: boolean }) {
  return <group position={lab.position}>
    <mesh position={[0, 1.55, 0]} castShadow><boxGeometry args={[2.7, 3.1, 0.22]} /><meshStandardMaterial color="#172554" roughness={0.45} /></mesh>
    <mesh position={[0, 1.5, 0.14]}><boxGeometry args={[2.35, 2.75, 0.08]} /><meshStandardMaterial color={lab.color} emissive={lab.color} emissiveIntensity={0.45} transparent opacity={0.72} /></mesh>
    <mesh position={[0, 3.18, 0.1]}><boxGeometry args={[2.9, 0.12, 0.32]} /><meshStandardMaterial color={lab.color} emissive={lab.color} emissiveIntensity={1.1} /></mesh>
    <Html position={[0, 3.65, 0]} center distanceFactor={12} style={{ pointerEvents: "none", width: 180, textAlign: "center" }}>
      <div dir="rtl" className="rounded-xl border border-white/20 bg-slate-950/90 px-3 py-2 text-white shadow-xl">
        <div style={{ color: lab.color, fontWeight: 900, fontSize: 14 }}>{lab.title}</div>
        <div className="mt-1 text-[10px] text-slate-300">{lab.subtitle}</div>
      </div>
    </Html>
    {near && <Html position={[0, 0.2, 0.5]} center distanceFactor={10}>
      <button onClick={onEnter} className="whitespace-nowrap rounded-xl bg-cyan-300 px-4 py-2 text-xs font-black text-slate-950 shadow-lg">ادخل المعمل ↵</button>
    </Html>}
  </group>;
}

function World({ onEnter, setNearby }: { onEnter: (lab: Lab) => void; setNearby: (lab: Lab | null) => void }) {
  const playerPosition = useRef(new THREE.Vector3(0, 0, 5));
  const moving = useRef(false);
  const facing = useRef(0);
  const keys = useRef<Record<string, boolean>>({});
  const [nearId, setNearId] = useState<string | null>(null);

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) event.preventDefault();
      keys.current[event.key.toLowerCase()] = true;
    };
    const up = (event: KeyboardEvent) => { keys.current[event.key.toLowerCase()] = false; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); };
  }, []);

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
    const closest = labs.map(lab => ({ lab, distance: Math.hypot(playerPosition.current.x - lab.position[0], playerPosition.current.z - lab.position[2]) })).sort((a,b) => a.distance - b.distance)[0];
    const next = closest && closest.distance < 3.1 ? closest.lab : null;
    if ((next?.title ?? null) !== nearId) {
      setNearId(next?.title ?? null);
      setNearby(next);
    }
  });

  return <>
    <ambientLight intensity={1.35} />
    <directionalLight position={[4, 12, 6]} intensity={2.2} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} receiveShadow><planeGeometry args={[28, 25]} /><meshStandardMaterial color="#dbeafe" /></mesh>
    <gridHelper args={[26, 26, "#94a3b8", "#cbd5e1"]} position={[0, 0, 0]} />
    <mesh position={[0, 1.4, -12]}><boxGeometry args={[26, 2.8, 0.35]} /><meshStandardMaterial color="#0f172a" /></mesh>
    <mesh position={[-13, 1.4, 0]}><boxGeometry args={[0.35, 2.8, 25]} /><meshStandardMaterial color="#1e293b" /></mesh>
    <mesh position={[13, 1.4, 0]}><boxGeometry args={[0.35, 2.8, 25]} /><meshStandardMaterial color="#1e293b" /></mesh>
    {labs.map(lab => <LabDoor key={lab.title} lab={lab} near={nearId === lab.title} onEnter={() => onEnter(lab)} />)}
    {labs.map((lab, index) => <group key={lab.title + "-workbench"} position={[lab.position[0] + (index % 2 ? -2.1 : 2.1), 0, lab.position[2] + 1.7]}>
      <mesh position={[0, 0.85, 0]} castShadow><boxGeometry args={[1.7, 0.16, 0.85]} /><meshStandardMaterial color="#334155" metalness={0.25} roughness={0.5} /></mesh>
      <mesh position={[-0.65, 0.4, -0.28]}><boxGeometry args={[0.12, 0.8, 0.12]} /><meshStandardMaterial color="#64748b" /></mesh>
      <mesh position={[0.65, 0.4, -0.28]}><boxGeometry args={[0.12, 0.8, 0.12]} /><meshStandardMaterial color="#64748b" /></mesh>
      <mesh position={[-0.65, 0.4, 0.28]}><boxGeometry args={[0.12, 0.8, 0.12]} /><meshStandardMaterial color="#64748b" /></mesh>
      <mesh position={[0.65, 0.4, 0.28]}><boxGeometry args={[0.12, 0.8, 0.12]} /><meshStandardMaterial color="#64748b" /></mesh>
      <mesh position={[0.05, 1.12, 0]}><cylinderGeometry args={[0.16, 0.23, 0.42, 18]} /><meshStandardMaterial color={lab.color} emissive={lab.color} emissiveIntensity={0.3} transparent opacity={0.82} /></mesh>
      <mesh position={[0.05, 1.4, 0]}><cylinderGeometry args={[0.07, 0.1, 0.18, 16]} /><meshStandardMaterial color="#e2e8f0" metalness={0.5} /></mesh>
      <pointLight position={[0, 1.8, 0]} color={lab.color} intensity={0.6} distance={3} />
    </group>)}
    <Player position={playerPosition} moving={moving} facing={facing} />
    <mesh position={[0, 0.2, 6]}><cylinderGeometry args={[1.1, 1.1, 0.25, 32]} /><meshStandardMaterial color="#0e7490" emissive="#0891b2" emissiveIntensity={0.35} /></mesh>
    <Html position={[0, 2.7, 6]} center distanceFactor={12}><div className="rounded-xl bg-slate-950/85 px-3 py-2 text-xs font-bold text-cyan-100">ابدأ رحلتك من هنا</div></Html>
  </>;
}

export default function GameLabWorld() {
  const router = useRouter();
  const [nearby, setNearby] = useState<Lab | null>(null);
  const [help, setHelp] = useState(true);
  const enter = useCallback((lab: Lab) => router.push(lab.href), [router]);
  const move = (key: string, pressed: boolean) => {
    const eventName = pressed ? "keydown" : "keyup";
    window.dispatchEvent(new KeyboardEvent(eventName, { key }));
  };
  return <main dir="rtl" className="min-h-screen bg-slate-950 text-white">
    <header className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-900 px-4 py-4 md:px-8">
      <div><div className="text-xs font-black text-cyan-300">EDULAB · GAME MODE</div><h1 className="mt-1 text-xl font-black md:text-2xl">عالم المعامل الافتراضية</h1></div>
      <div className="flex items-center gap-2"><button onClick={() => setHelp(v => !v)} className="rounded-xl border border-white/15 px-3 py-2 text-sm">طريقة اللعب</button><a href="/labs" className="rounded-xl bg-white/10 px-3 py-2 text-sm">قائمة المعامل</a></div>
    </header>
    <section className="relative h-[min(72vh,720px)] min-h-[430px] overflow-hidden bg-gradient-to-b from-sky-900 to-slate-900">
      <Canvas shadows camera={{ position: [0, 7.5, 15], fov: 48 }} dpr={[1, 1.5]}>
        <World onEnter={enter} setNearby={setNearby} />
      </Canvas>
      {help && <div className="absolute right-4 top-4 max-w-[230px] rounded-2xl border border-white/15 bg-slate-950/85 p-4 text-sm shadow-xl">
        <div className="font-black text-cyan-200">تحكّم في شخصيتك</div>
        <p className="mt-2 leading-6 text-slate-200">استخدم W A S D أو الأسهم للحركة. اقترب من بوابة المعمل ثم اضغط «ادخل المعمل».</p>
        <p className="mt-2 text-xs text-slate-400">على الهاتف اضغط مطولًا على أزرار الاتجاهات للتحرك، واقترب من بوابة المعمل للدخول.</p>
      </div>}
      <div className="absolute bottom-4 left-4 grid grid-cols-3 gap-1 md:hidden">
        <span />
        <button onTouchStart={() => move("w", true)} onTouchEnd={() => move("w", false)} onClick={() => { move("w", true); setTimeout(() => move("w", false), 180); }} className="h-12 w-12 rounded-xl bg-slate-950/80 text-xl">↑</button>
        <span />
        <button onTouchStart={() => move("a", true)} onTouchEnd={() => move("a", false)} onClick={() => { move("a", true); setTimeout(() => move("a", false), 180); }} className="h-12 w-12 rounded-xl bg-slate-950/80 text-xl">←</button>
        <button onTouchStart={() => move("s", true)} onTouchEnd={() => move("s", false)} onClick={() => { move("s", true); setTimeout(() => move("s", false), 180); }} className="h-12 w-12 rounded-xl bg-slate-950/80 text-xl">↓</button>
        <button onTouchStart={() => move("d", true)} onTouchEnd={() => move("d", false)} onClick={() => { move("d", true); setTimeout(() => move("d", false), 180); }} className="h-12 w-12 rounded-xl bg-slate-950/80 text-xl">→</button>
      </div>
      {nearby && <div className="absolute bottom-4 right-4 rounded-2xl border border-cyan-300/40 bg-slate-950/90 px-4 py-3 shadow-xl"><div className="text-xs text-cyan-200">أنت بالقرب من</div><div className="font-black">{nearby.title}</div><button onClick={() => enter(nearby)} className="mt-2 rounded-lg bg-cyan-300 px-3 py-2 text-sm font-black text-slate-950">ادخل المعمل</button></div>}
    </section>
    <footer className="mx-auto max-w-5xl px-4 py-6 text-center text-xs leading-6 text-slate-400">استكشف المعامل، اقترب من بوابة المادة، ثم ادخل لتبدأ التجربة. التجارب التفاعلية تُفتح داخل كل معمل.</footer>
  </main>;
}
