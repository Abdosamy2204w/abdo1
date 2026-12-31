"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";

type Lab = { title: string; subtitle: string; href: string; experimentId?: string; experimentCount?: number; subjectKey?: string; color: string; position: [number, number, number] };

const labs: Lab[] = [
  { title: "معمل الكيمياء", subtitle: "التفاعلات والجزيئات", href: "/labs/chemistry", experimentId: "chemistry-1", experimentCount: 31, subjectKey: "chemistry", color: "#10b981", position: [-7, 0, -5] },
  { title: "معمل الفيزياء", subtitle: "الحركة والطاقة والضوء", href: "/labs/physics", experimentId: "physics-1", experimentCount: 31, subjectKey: "physics", color: "#86efac", position: [-2.5, 0, -10] },
  { title: "معمل الأحياء", subtitle: "الخلية والوراثة", href: "/labs/biology", experimentId: "biology-1", experimentCount: 32, subjectKey: "biology", color: "#10b981", position: [3, 0, -10] },
  { title: "معمل التشريح", subtitle: "أجهزة جسم الإنسان", href: "/labs/anatomy", experimentId: "anatomy-1", experimentCount: 31, subjectKey: "anatomy", color: "#a7f3d0", position: [7, 0, -5] },
  { title: "معمل العلوم", subtitle: "الأرض والفضاء", href: "/labs/general-science", color: "#6ee7b7", position: [7, 0, 3] },
  { title: "استوديو النماذج 3D", subtitle: "استكشاف المجسمات", href: "/labs/models-3d", color: "#059669", position: [-7, 0, 3] },
];


const experimentCatalog = [{"id":"physics-27","title":"الطاقة الحركية","subject":"الفيزياء"},{"id":"physics-28","title":"الضغط الهيدروستاتيكي","subject":"الفيزياء"},{"id":"physics-29","title":"القدرة الكهربائية","subject":"الفيزياء"},{"id":"physics-30","title":"محصلة متجهين متعامدين","subject":"الفيزياء"},{"id":"physics-31","title":"السعة الحرارية النوعية","subject":"الفيزياء"},{"id":"physics-1","title":"محاكاة الحركة","subject":"الفيزياء"},{"id":"physics-2","title":"القوى والاحتكاك","subject":"الفيزياء"},{"id":"physics-3","title":"الدوائر الكهربائية","subject":"الفيزياء"},{"id":"physics-4","title":"الشغل والقدرة والطاقة","subject":"الفيزياء"},{"id":"physics-5","title":"الموجات","subject":"الفيزياء"},{"id":"physics-6","title":"العدسات والبصريات","subject":"الفيزياء"},{"id":"physics-7","title":"حركة المقذوفات","subject":"الفيزياء"},{"id":"physics-8","title":"الكثافة والكتلة والحجم","subject":"الفيزياء"},{"id":"physics-9","title":"قوة الطفو ومبدأ أرخميدس","subject":"الفيزياء"},{"id":"physics-10","title":"البندول البسيط","subject":"الفيزياء"},{"id":"physics-11","title":"الضغط والقوة والمساحة","subject":"الفيزياء"},{"id":"physics-12","title":"كمية الحركة","subject":"الفيزياء"},{"id":"physics-13","title":"قانون هوك والنابض","subject":"الفيزياء"},{"id":"physics-14","title":"الحرارة والطاقة الحرارية","subject":"الفيزياء"},{"id":"physics-15","title":"الحركة الدائرية","subject":"الفيزياء"},{"id":"physics-16","title":"القدرة والشغل","subject":"الفيزياء"},{"id":"physics-17","title":"السقوط الحر","subject":"الفيزياء"},{"id":"physics-18","title":"قوة الاحتكاك","subject":"الفيزياء"},{"id":"physics-19","title":"الشغل المبذول بزاوية","subject":"الفيزياء"},{"id":"physics-20","title":"قانون أوم","subject":"الفيزياء"},{"id":"physics-21","title":"المقاومات على التوالي","subject":"الفيزياء"},{"id":"physics-22","title":"المقاومات على التوازي","subject":"الفيزياء"},{"id":"physics-23","title":"خصائص الموجة","subject":"الفيزياء"},{"id":"physics-24","title":"معادلة العدسة الرقيقة","subject":"الفيزياء"},{"id":"physics-25","title":"التمدد الحراري الخطي","subject":"الفيزياء"},{"id":"physics-26","title":"كفاءة تحويل الطاقة","subject":"الفيزياء"},{"id":"chemistry-27","title":"قانون جراهام للانتشار","subject":"الكيمياء"},{"id":"chemistry-28","title":"رتبة التفاعل وسرعته","subject":"الكيمياء"},{"id":"chemistry-29","title":"النقاوة المئوية","subject":"الكيمياء"},{"id":"chemistry-30","title":"حاصل الإذابة","subject":"الكيمياء"},{"id":"chemistry-31","title":"التحويل بين الكتلة والمول","subject":"الكيمياء"},{"id":"chemistry-1","title":"التفاعلات الكيميائية","subject":"الكيمياء"},{"id":"chemistry-2","title":"تركيز وسرعة التصادمات","subject":"الكيمياء"},{"id":"chemistry-3","title":"الاتزان الكيميائي","subject":"الكيمياء"},{"id":"chemistry-4","title":"تركيب الذرة","subject":"الكيمياء"},{"id":"chemistry-5","title":"الروابط الجزيئية","subject":"الكيمياء"},{"id":"chemistry-6","title":"الرقم الهيدروجيني pH","subject":"الكيمياء"},{"id":"chemistry-7","title":"وزن المعادلات الكيميائية","subject":"الكيمياء"},{"id":"chemistry-8","title":"سرعة التفاعلات","subject":"الكيمياء"},{"id":"chemistry-9","title":"الجدول الدوري","subject":"الكيمياء"},{"id":"chemistry-10","title":"قانون بويل للغازات","subject":"الكيمياء"},{"id":"chemistry-11","title":"قانون شارل","subject":"الكيمياء"},{"id":"chemistry-12","title":"قانون الغاز المثالي","subject":"الكيمياء"},{"id":"chemistry-13","title":"ذوبانية المواد","subject":"الكيمياء"},{"id":"chemistry-14","title":"المعايرة الحمضية القاعدية الافتراضية","subject":"الكيمياء"},{"id":"chemistry-15","title":"الحسابات الستوكيومترية","subject":"الكيمياء"},{"id":"chemistry-16","title":"طاقة التنشيط","subject":"الكيمياء"},{"id":"chemistry-17","title":"الخلية الجلفانية","subject":"الكيمياء"},{"id":"chemistry-18","title":"تركيز المحاليل المولاري","subject":"الكيمياء"},{"id":"chemistry-19","title":"النسبة المئوية للمردود","subject":"الكيمياء"},{"id":"chemistry-20","title":"الضغط الجزئي للغازات","subject":"الكيمياء"},{"id":"chemistry-21","title":"تخفيف المحاليل","subject":"الكيمياء"},{"id":"chemistry-22","title":"النسبة المئوية للتركيب","subject":"الكيمياء"},{"id":"chemistry-23","title":"متوسط الكتلة الذرية للنظائر","subject":"الكيمياء"},{"id":"chemistry-24","title":"حاصل التفاعل والاتزان","subject":"الكيمياء"},{"id":"chemistry-25","title":"المحاليل المنظمة","subject":"الكيمياء"},{"id":"chemistry-26","title":"التوزيع الإلكتروني المبسط","subject":"الكيمياء"},{"id":"biology-23","title":"هرم الطاقة البيئي","subject":"الأحياء"},{"id":"biology-24","title":"نمو جماعة بكتيرية","subject":"الأحياء"},{"id":"biology-25","title":"العوامل المحددة للبناء الضوئي","subject":"الأحياء"},{"id":"biology-26","title":"اتزان هاردي واينبرج","subject":"الأحياء"},{"id":"biology-27","title":"تكرار الطفرات الوراثية","subject":"الأحياء"},{"id":"biology-28","title":"دورة الماء في الطبيعة","subject":"الأحياء"},{"id":"biology-29","title":"نقل الماء في النبات","subject":"الأحياء"},{"id":"biology-30","title":"دورة الخلية ومراحلها","subject":"الأحياء"},{"id":"biology-31","title":"تحلل المواد العضوية","subject":"الأحياء"},{"id":"biology-32","title":"البصمة البيئية وتجدد الموارد","subject":"الأحياء"},{"id":"biology-1","title":"الانتشار","subject":"الأحياء"},{"id":"biology-2","title":"الخاصية الأسموزية","subject":"الأحياء"},{"id":"biology-3","title":"الانقسام الميتوزي","subject":"الأحياء"},{"id":"biology-4","title":"البناء الضوئي","subject":"الأحياء"},{"id":"biology-5","title":"التنفس الخلوي","subject":"الأحياء"},{"id":"biology-6","title":"تضاعف DNA","subject":"الأحياء"},{"id":"biology-7","title":"الانقسام الميوزي","subject":"الأحياء"},{"id":"biology-8","title":"نشاط الإنزيمات","subject":"الأحياء"},{"id":"biology-9","title":"الوراثة ومربع بانيت","subject":"الأحياء"},{"id":"biology-10","title":"الانتخاب الطبيعي","subject":"الأحياء"},{"id":"biology-11","title":"اتزان النظام البيئي","subject":"الأحياء"},{"id":"biology-12","title":"النتح في النبات","subject":"الأحياء"},{"id":"biology-13","title":"نمو الجماعات الحيوية","subject":"الأحياء"},{"id":"biology-14","title":"معدل التنفس الخلوي","subject":"الأحياء"},{"id":"biology-15","title":"الاستجابة المناعية","subject":"الأحياء"},{"id":"biology-16","title":"الشبكة الغذائية","subject":"الأحياء"},{"id":"biology-17","title":"الاتزان الداخلي","subject":"الأحياء"},{"id":"biology-18","title":"التعاقب البيئي","subject":"الأحياء"},{"id":"biology-19","title":"قياس التنوع الحيوي","subject":"الأحياء"},{"id":"biology-20","title":"دورة النيتروجين","subject":"الأحياء"},{"id":"biology-21","title":"الوراثة الثنائية","subject":"الأحياء"},{"id":"biology-22","title":"تثبيط نشاط الإنزيم","subject":"الأحياء"},{"id":"anatomy-22","title":"انقباض العضلة الهيكلية","subject":"التشريح"},{"id":"anatomy-23","title":"تبادل الغازات في الحويصلات","subject":"التشريح"},{"id":"anatomy-24","title":"الدورة الدموية الكبرى والصغرى","subject":"التشريح"},{"id":"anatomy-25","title":"التنظيم الأسموزي في الكلية","subject":"التشريح"},{"id":"anatomy-26","title":"إعادة تشكيل العظام","subject":"التشريح"},{"id":"anatomy-27","title":"الهضم الإنزيمي","subject":"التشريح"},{"id":"anatomy-28","title":"السعة الرئوية ومكونات الهواء","subject":"التشريح"},{"id":"anatomy-29","title":"الجمع الزمني والمكاني للإشارات العصبية","subject":"التشريح"},{"id":"anatomy-30","title":"الإجهاد العضلي والاستشفاء","subject":"التشريح"},{"id":"anatomy-31","title":"ضغط الدم ومقاومة الأوعية","subject":"التشريح"},{"id":"anatomy-17","title":"دورة القلب","subject":"التشريح"},{"id":"anatomy-18","title":"التهوية الرئوية","subject":"التشريح"},{"id":"anatomy-19","title":"الروافع العضلية","subject":"التشريح"},{"id":"anatomy-20","title":"امتصاص الغذاء في الأمعاء","subject":"التشريح"},{"id":"anatomy-21","title":"النتاج القلبي","subject":"التشريح"},{"id":"anatomy-1","title":"الجهاز الدوري","subject":"التشريح"},{"id":"anatomy-2","title":"الجهاز التنفسي","subject":"التشريح"},{"id":"anatomy-3","title":"الجهاز العصبي","subject":"التشريح"},{"id":"anatomy-4","title":"الجهاز الهضمي","subject":"التشريح"},{"id":"anatomy-5","title":"الجهاز العضلي","subject":"التشريح"},{"id":"anatomy-6","title":"الجهاز الهيكلي","subject":"التشريح"},{"id":"anatomy-7","title":"ترشيح الكلية في النفرون","subject":"التشريح"},{"id":"anatomy-8","title":"التغذية الراجعة الهرمونية","subject":"التشريح"},{"id":"anatomy-9","title":"انتقال الإشارة عبر التشابك العصبي","subject":"التشريح"},{"id":"anatomy-10","title":"قوس الفعل المنعكس","subject":"التشريح"},{"id":"anatomy-11","title":"ميكانيكا المفاصل","subject":"التشريح"},{"id":"anatomy-12","title":"مكونات الدم","subject":"التشريح"},{"id":"anatomy-13","title":"تكيف عدسة العين","subject":"التشريح"},{"id":"anatomy-14","title":"خصائص الموجة الصوتية والسمع","subject":"التشريح"},{"id":"anatomy-15","title":"تنظيم درجة حرارة الجسم","subject":"التشريح"},{"id":"anatomy-16","title":"مستقبلات الجلد الحسية","subject":"التشريح"}] as const;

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
    {/* Student avatar wearing a white lab coat and protective equipment */}
    <mesh position={[0, 1.15, 0]} castShadow><capsuleGeometry args={[0.34, 0.62, 6, 12]} /><meshStandardMaterial color="#edf5ef" roughness={0.82} /></mesh>
    <mesh position={[0, 1.16, 0.29]} castShadow><boxGeometry args={[0.16, 0.68, 0.035]} /><meshStandardMaterial color="#0f766e" roughness={0.6} /></mesh>
    <mesh position={[-0.12, 1.12, 0.25]}><boxGeometry args={[0.13, 0.42, 0.045]} /><meshStandardMaterial color="#ffffff" roughness={0.75} /></mesh>
    <mesh position={[0.12, 1.12, 0.25]}><boxGeometry args={[0.13, 0.42, 0.045]} /><meshStandardMaterial color="#ffffff" roughness={0.75} /></mesh>
    <mesh position={[0, 1.85, 0]} castShadow><sphereGeometry args={[0.28, 24, 24]} /><meshStandardMaterial color="#bd8764" roughness={0.78} /></mesh>
    <mesh position={[0, 2.03, -0.015]}><sphereGeometry args={[0.265, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.48]} /><meshStandardMaterial color="#24352d" roughness={0.95} /></mesh>
    <mesh position={[0, 1.89, 0.245]}><boxGeometry args={[0.34, 0.095, 0.07]} /><meshStandardMaterial color="#24352d" metalness={0.25} /></mesh>
    <mesh position={[-0.095, 1.89, 0.286]}><sphereGeometry args={[0.035, 12, 12]} /><meshStandardMaterial color="#172a22" /></mesh>
    <mesh position={[0.095, 1.89, 0.286]}><sphereGeometry args={[0.035, 12, 12]} /><meshStandardMaterial color="#172a22" /></mesh>
    <mesh position={[0, 1.62, 0.02]}><torusGeometry args={[0.12, 0.035, 8, 20]} /><meshStandardMaterial color="#d6e8de" metalness={0.5} /></mesh>
    <mesh ref={leftArm} position={[-0.4, 1.25, 0]} castShadow><capsuleGeometry args={[0.1, 0.48, 4, 8]} /><meshStandardMaterial color="#edf5ef" roughness={0.82} /></mesh>
    <mesh ref={rightArm} position={[0.4, 1.25, 0]} castShadow><capsuleGeometry args={[0.1, 0.48, 4, 8]} /><meshStandardMaterial color="#edf5ef" roughness={0.82} /></mesh>
    <mesh ref={leftLeg} position={[-0.17, 0.48, 0]} castShadow><boxGeometry args={[0.2, 0.75, 0.24]} /><meshStandardMaterial color="#355b4a" /></mesh>
    <mesh ref={rightLeg} position={[0.17, 0.48, 0]} castShadow><boxGeometry args={[0.2, 0.75, 0.24]} /><meshStandardMaterial color="#355b4a" /></mesh>
    <mesh position={[-0.17, 0.09, 0.09]} castShadow><boxGeometry args={[0.25, 0.16, 0.42]} /><meshStandardMaterial color="#172a22" roughness={0.7} /></mesh>
    <mesh position={[0.17, 0.09, 0.09]} castShadow><boxGeometry args={[0.25, 0.16, 0.42]} /><meshStandardMaterial color="#172a22" roughness={0.7} /></mesh>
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

function StationEquipment({ lab }: { lab: Lab }) {
  if (lab.title.includes("الكيمياء")) return <group>
    <mesh position={[-0.38, 1.22, 0]}><boxGeometry args={[0.82, 0.08, 0.48]} /><meshStandardMaterial color="#647b70" metalness={0.45} /></mesh>
    {[-0.62, -0.2, 0.22, 0.58].map((x, i) => <group key={i} position={[x, 1.3, 0]}>
      <mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.075, 0.11, 0.38, 18]} /><meshPhysicalMaterial color={["#a7f3d0", "#fcd34d", "#93c5fd", "#fda4af"][i]} transparent opacity={0.78} roughness={0.12} transmission={0.18} /></mesh>
      <mesh position={[0, 0.43, 0]}><cylinderGeometry args={[0.035, 0.045, 0.12, 12]} /><meshStandardMaterial color="#e5eee8" /></mesh>
      <mesh position={[0, 0.5, 0]}><cylinderGeometry args={[0.05, 0.05, 0.045, 12]} /><meshStandardMaterial color="#365b49" /></mesh>
    </group>)}
  </group>;
  if (lab.title.includes("الفيزياء")) return <group>
    <mesh position={[0, 1.72, 0]}><boxGeometry args={[0.08, 0.9, 0.08]} /><meshStandardMaterial color="#647b70" metalness={0.65} /></mesh>
    <mesh position={[0, 2.16, 0]}><boxGeometry args={[0.85, 0.08, 0.08]} /><meshStandardMaterial color="#647b70" metalness={0.65} /></mesh>
    <mesh position={[0.27, 1.82, 0]}><cylinderGeometry args={[0.018, 0.018, 0.68, 10]} /><meshStandardMaterial color="#dce9e1" metalness={0.8} /></mesh>
    <mesh position={[0.27, 1.46, 0]}><sphereGeometry args={[0.13, 20, 16]} /><meshStandardMaterial color="#d6a85f" metalness={0.75} roughness={0.25} /></mesh>
    <mesh position={[-0.48, 1.3, 0]}><cylinderGeometry args={[0.18, 0.18, 0.12, 24]} /><meshStandardMaterial color="#0f766e" metalness={0.65} /></mesh>
  </group>;
  if (lab.title.includes("الأحياء")) return <group>
    <mesh position={[0, 1.2, 0]}><cylinderGeometry args={[0.34, 0.34, 0.12, 32]} /><meshPhysicalMaterial color="#9cc9b0" transparent opacity={0.48} roughness={0.12} /></mesh>
    <mesh position={[0, 1.29, 0]}><sphereGeometry args={[0.2, 24, 18]} /><meshStandardMaterial color="#73b9a0" roughness={0.35} /></mesh>
    <mesh position={[0.05, 1.3, 0.03]}><sphereGeometry args={[0.075, 18, 14]} /><meshStandardMaterial color="#365e85" roughness={0.35} /></mesh>
    <group position={[-0.48, 1.18, 0]}>
      <mesh position={[0, 0.12, 0]}><cylinderGeometry args={[0.11, 0.14, 0.08, 20]} /><meshStandardMaterial color="#344b40" metalness={0.55} /></mesh>
      <mesh position={[0, 0.3, 0]}><boxGeometry args={[0.08, 0.32, 0.08]} /><meshStandardMaterial color="#dce9e1" metalness={0.65} /></mesh>
      <mesh position={[0.07, 0.48, 0]} rotation={[0, 0, -0.45]}><cylinderGeometry args={[0.05, 0.06, 0.28, 14]} /><meshStandardMaterial color="#526b5e" metalness={0.7} /></mesh>
    </group>
  </group>;
  if (lab.title.includes("التشريح")) return <group>
    <mesh position={[0, 1.48, 0]}><capsuleGeometry args={[0.22, 0.52, 6, 14]} /><meshStandardMaterial color="#d9b49a" roughness={0.8} /></mesh>
    <mesh position={[0, 1.95, 0]}><sphereGeometry args={[0.16, 18, 16]} /><meshStandardMaterial color="#d9b49a" /></mesh>
    <mesh position={[0, 1.5, 0.205]}><capsuleGeometry args={[0.075, 0.34, 5, 10]} /><meshStandardMaterial color="#b94c4c" roughness={0.65} /></mesh>
    <mesh position={[0, 1.5, 0.28]}><sphereGeometry args={[0.09, 16, 12]} /><meshStandardMaterial color="#b94c4c" /></mesh>
  </group>;
  if (lab.title.includes("3D")) return <group>
    <mesh position={[0, 1.35, 0]}><icosahedronGeometry args={[0.34, 2]} /><meshStandardMaterial color="#8bd3b0" metalness={0.2} roughness={0.3} wireframe /></mesh>
    <mesh position={[0, 1.35, 0]}><icosahedronGeometry args={[0.25, 1]} /><meshStandardMaterial color="#3b9b79" roughness={0.35} /></mesh>
    <mesh position={[0, 1.35, 0]}><torusGeometry args={[0.46, 0.018, 8, 48]} /><meshStandardMaterial color="#b7e5cd" metalness={0.8} /></mesh>
  </group>;
  return <group>
    <mesh position={[0, 1.35, 0]}><sphereGeometry args={[0.28, 24, 18]} /><meshStandardMaterial color="#6fae9a" roughness={0.35} /></mesh>
    <mesh position={[0, 1.35, 0]} rotation={[Math.PI / 2.8, 0, 0]}><torusGeometry args={[0.42, 0.025, 8, 40]} /><meshStandardMaterial color="#d2e5d9" metalness={0.65} /></mesh>
  </group>;
}

function LabWorkbench({ lab, position, near, onInteract }: { lab: Lab; position: [number, number, number]; near: boolean; onInteract: () => void }) {
  return <group position={position}>
    <mesh position={[0, 0.85, 0]} castShadow receiveShadow><boxGeometry args={[1.9, 0.16, 1.05]} /><meshStandardMaterial color="#dce7e0" metalness={0.22} roughness={0.38} /></mesh>
    <mesh position={[0, 0.74, 0]}><boxGeometry args={[1.72, 0.08, 0.9]} /><meshStandardMaterial color="#476657" roughness={0.62} /></mesh>
    {[-0.72, 0.72].flatMap(x => [-0.34, 0.34].map(z => <mesh key={`${x}-${z}`} position={[x, 0.38, z]} castShadow><boxGeometry args={[0.13, 0.72, 0.13]} /><meshStandardMaterial color="#aabbb1" metalness={0.35} /></mesh>))}
    <mesh position={[0.72, 0.53, 0.47]}><boxGeometry args={[0.28, 0.3, 0.035]} /><meshStandardMaterial color="#e9f0eb" /></mesh>
    <mesh position={[0.72, 0.54, 0.492]}><boxGeometry args={[0.035, 0.12, 0.012]} /><meshStandardMaterial color="#668c78" metalness={0.55} /></mesh>
    <StationEquipment lab={lab} />
    <pointLight position={[0, 2.15, 0]} color={lab.color} intensity={0.45} distance={3.5} />
    {near && <Html position={[0, 2.05, 0]} center distanceFactor={9}>
      <button onClick={onInteract} className="whitespace-nowrap rounded-xl border border-emerald-200 bg-emerald-950/95 px-3 py-2 text-xs font-black text-emerald-100 shadow-xl">تفاعل مع التجربة</button>
    </Html>}
  </group>;
}

function LabRoomDetails() {
  const benchXs = [-8.5, -3.2, 3.2, 8.5];
  return <>
    {/* Architectural shell: tiled floor, wall panels, windows and ceiling lights */}
    <mesh position={[0, 0.02, -1.5]} receiveShadow>
      <boxGeometry args={[25.5, 0.12, 21]} />
      <meshStandardMaterial color="#b8c9c1" roughness={0.82} />
    </mesh>
    {Array.from({ length: 12 }, (_, i) => (
      <mesh key={"floor-line-" + i} position={[-11.4 + i * 2.08, 0.09, -1.5]} receiveShadow>
        <boxGeometry args={[0.025, 0.012, 20.4]} />
        <meshStandardMaterial color="#91a79b" roughness={1} />
      </mesh>
    ))}
    {Array.from({ length: 10 }, (_, i) => (
      <mesh key={"floor-cross-" + i} position={[0, 0.09, -10.5 + i * 2.0]} receiveShadow>
        <boxGeometry args={[24.8, 0.012, 0.025]} />
        <meshStandardMaterial color="#91a79b" roughness={1} />
      </mesh>
    ))}
    <mesh position={[0, 2.25, -12.15]} castShadow>
      <boxGeometry args={[25.8, 4.5, 0.28]} />
      <meshStandardMaterial color="#dce8e1" roughness={0.9} />
    </mesh>
    <mesh position={[-12.85, 2.25, -1.5]} castShadow>
      <boxGeometry args={[0.28, 4.5, 21.5]} />
      <meshStandardMaterial color="#dce8e1" roughness={0.9} />
    </mesh>
    <mesh position={[12.85, 2.25, -1.5]} castShadow>
      <boxGeometry args={[0.28, 4.5, 21.5]} />
      <meshStandardMaterial color="#dce8e1" roughness={0.9} />
    </mesh>
    {[-8, -2.7, 2.7, 8].map((x) => (
      <group key={"window-" + x} position={[x, 2.65, -11.96]}>
        <mesh castShadow><boxGeometry args={[3.35, 1.75, 0.12]} /><meshStandardMaterial color="#647d70" metalness={0.65} roughness={0.3} /></mesh>
        <mesh position={[0, 0, 0.08]}><boxGeometry args={[3.12, 1.52, 0.035]} /><meshStandardMaterial color="#b7e0e9" emissive="#7fc9d8" emissiveIntensity={0.18} roughness={0.18} metalness={0.08} /></mesh>
        <mesh position={[0, 0, 0.12]}><boxGeometry args={[0.055, 1.55, 0.04]} /><meshStandardMaterial color="#526c60" metalness={0.5} /></mesh>
        <mesh position={[0, 0, 0.12]}><boxGeometry args={[3.15, 0.055, 0.04]} /><meshStandardMaterial color="#526c60" metalness={0.5} /></mesh>
      </group>
    ))}
    <mesh position={[0, 4.55, -1.5]}><boxGeometry args={[25.8, 0.22, 21.5]} /><meshStandardMaterial color="#edf3ef" roughness={0.95} /></mesh>
    {[-8, -3, 3, 8].map((x) => (
      <group key={"ceiling-light-" + x} position={[x, 4.36, -3]}>
        <mesh><boxGeometry args={[2.4, 0.08, 0.62]} /><meshStandardMaterial color="#f8fff9" emissive="#d8ffe3" emissiveIntensity={0.75} /></mesh>
        <pointLight position={[0, -0.25, 0]} color="#e5fff0" intensity={0.85} distance={9} />
      </group>
    ))}
    {/* Long laboratory benches with storage and recognizable instruments */}
    {benchXs.map((x, i) => (
      <group key={"bench-row-" + i} position={[x, 0, -1.8 + (i % 2) * 3.2]}>
        <mesh position={[0, 0.95, 0]} castShadow receiveShadow><boxGeometry args={[3.25, 0.16, 1.25]} /><meshStandardMaterial color="#d6e1da" roughness={0.42} metalness={0.12} /></mesh>
        <mesh position={[0, 0.84, 0]}><boxGeometry args={[3.1, 0.08, 1.12]} /><meshStandardMaterial color="#476657" roughness={0.65} /></mesh>
        {[-1.28, 1.28].map((leg) => (
          <group key={"cab-" + leg} position={[leg, 0.42, 0]}>
            <mesh castShadow><boxGeometry args={[0.58, 0.78, 1.05]} /><meshStandardMaterial color="#e7eee9" roughness={0.65} /></mesh>
            {[-0.2, 0.2].map((y) => <mesh key={y} position={[0, y, 0.535]}><boxGeometry args={[0.43, 0.025, 0.025]} /><meshStandardMaterial color="#8da498" metalness={0.65} /></mesh>)}
          </group>
        ))}
        {/* Microscope */}
        <group position={[-0.78, 1.05, -0.12]}>
          <mesh position={[0, 0.22, 0]}><cylinderGeometry args={[0.13, 0.18, 0.08, 20]} /><meshStandardMaterial color="#263b34" metalness={0.6} roughness={0.35} /></mesh>
          <mesh position={[0, 0.48, 0]}><boxGeometry args={[0.11, 0.48, 0.12]} /><meshStandardMaterial color="#d7e4dc" metalness={0.65} roughness={0.3} /></mesh>
          <mesh position={[0.08, 0.72, 0]} rotation={[0, 0, -0.42]}><cylinderGeometry args={[0.055, 0.07, 0.42, 16]} /><meshStandardMaterial color="#435d50" metalness={0.7} /></mesh>
          <mesh position={[0.18, 0.91, 0]} rotation={[0, 0, -0.42]}><cylinderGeometry args={[0.07, 0.07, 0.16, 16]} /><meshStandardMaterial color="#182c24" metalness={0.35} /></mesh>
          <mesh position={[0.06, 0.34, 0.1]}><boxGeometry args={[0.4, 0.045, 0.25]} /><meshStandardMaterial color="#344c40" metalness={0.5} /></mesh>
        </group>
        {/* Flask rack and sample bottles */}
        {[-0.15, 0.2, 0.55].map((z, j) => (
          <group key={"sample-" + j} position={[0.25 + j * 0.16, 1.05, z]}>
            <mesh position={[0, 0.19, 0]}><cylinderGeometry args={[0.105, 0.15, 0.34, 18]} /><meshStandardMaterial color={j === 1 ? "#a8d9bd" : "#d8eee1"} transparent opacity={0.78} roughness={0.15} /></mesh>
            <mesh position={[0, 0.42, 0]}><cylinderGeometry args={[0.045, 0.055, 0.16, 14]} /><meshStandardMaterial color="#d9e7df" roughness={0.25} /></mesh>
            <mesh position={[0, 0.51, 0]}><cylinderGeometry args={[0.06, 0.06, 0.055, 14]} /><meshStandardMaterial color="#476657" /></mesh>
          </group>
        ))}
        {/* Digital instrument screen */}
        <group position={[1.05, 1.05, -0.25]}>
          <mesh position={[0, 0.28, 0]} rotation={[-0.12, 0, 0]}><boxGeometry args={[0.62, 0.45, 0.08]} /><meshStandardMaterial color="#233b31" metalness={0.45} /></mesh>
          <mesh position={[0, 0.28, 0.047]} rotation={[-0.12, 0, 0]}><boxGeometry args={[0.52, 0.34, 0.015]} /><meshStandardMaterial color="#6fc6a0" emissive="#1c8c61" emissiveIntensity={0.55} /></mesh>
          <mesh position={[0, 0.035, 0]}><boxGeometry args={[0.12, 0.08, 0.12]} /><meshStandardMaterial color="#718b7c" metalness={0.55} /></mesh>
        </group>
      </group>
    ))}
    {/* Wall-mounted storage and safety equipment */}
    {[-10.5, -5.2, 5.2, 10.5].map((x) => (
      <group key={"wall-cabinet-" + x} position={[x, 1.55, -11.78]}>
        <mesh castShadow><boxGeometry args={[1.5, 1.35, 0.34]} /><meshStandardMaterial color="#b9cbc0" roughness={0.55} /></mesh>
        <mesh position={[0, 0, 0.19]}><boxGeometry args={[1.36, 1.2, 0.035]} /><meshStandardMaterial color="#e9f1ec" metalness={0.15} /></mesh>
        <mesh position={[0.62, 0, 0.23]}><sphereGeometry args={[0.045, 12, 12]} /><meshStandardMaterial color="#557866" metalness={0.65} /></mesh>
      </group>
    ))}
    <group position={[-11.8, 0, 5.5]}>
      <mesh position={[0, 1.1, 0]}><boxGeometry args={[0.28, 2.2, 0.28]} /><meshStandardMaterial color="#e0e9e3" /></mesh>
      <mesh position={[0.18, 2.18, 0]}><boxGeometry args={[0.65, 0.12, 0.65]} /><meshStandardMaterial color="#d4e4da" /></mesh>
      <mesh position={[0.18, 1.85, 0]}><boxGeometry args={[0.58, 0.06, 0.58]} /><meshStandardMaterial color="#d4e4da" /></mesh>
      <mesh position={[0.18, 1.52, 0]}><boxGeometry args={[0.58, 0.06, 0.58]} /><meshStandardMaterial color="#d4e4da" /></mesh>
      <mesh position={[0.18, 1.18, 0]}><boxGeometry args={[0.58, 0.06, 0.58]} /><meshStandardMaterial color="#d4e4da" /></mesh>
    </group>
  </>;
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
      playerPosition.current.z = THREE.MathUtils.clamp(playerPosition.current.z + direction.z * delta * 5, -10.5, 8.8);
    }
    const cameraBehind = new THREE.Vector3(
      playerPosition.current.x - Math.sin(facing.current) * 8.5,
      5.8,
      playerPosition.current.z - Math.cos(facing.current) * 8.5
    );
    state.camera.position.lerp(cameraBehind, Math.min(1, delta * 2.8));
    const lookAhead = new THREE.Vector3(
      playerPosition.current.x + Math.sin(facing.current) * 2.2,
      1.15,
      playerPosition.current.z + Math.cos(facing.current) * 2.2
    );
    state.camera.lookAt(lookAhead);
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
    <ambientLight intensity={0.72} />
    <hemisphereLight args={["#e5f4eb", "#647b6c", 1.1]} />
    <directionalLight position={[-6, 12, 8]} intensity={2} castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-16} shadow-camera-right={16} shadow-camera-top={16} shadow-camera-bottom={-16} />
    <fog attach="fog" args={["#cbded2", 19, 38]} />
    <LabRoomDetails />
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
  const [catalogSubject, setCatalogSubject] = useState("الكل");
  const [catalogQuery, setCatalogQuery] = useState("");
  const [activeExperiment, setActiveExperiment] = useState<(typeof experimentCatalog)[number] | null>(null);
  const visibleExperiments = experimentCatalog.filter(item => (catalogSubject === "الكل" || item.subject === catalogSubject) && (item.title.includes(catalogQuery.trim()) || item.id.includes(catalogQuery.trim())));
  const enter = useCallback((lab: Lab) => router.push(lab.href), [router]);
  const startExperiment = useCallback((lab: Lab, number: number) => { if (lab.subjectKey) setActiveExperiment(experimentCatalog.find(item => item.id === `${lab.subjectKey}-${number}`) ?? null); }, []);
  const move = (key: string, pressed: boolean) => {
    const eventName = pressed ? "keydown" : "keyup";
    window.dispatchEvent(new KeyboardEvent(eventName, { key }));
  };
  return <main dir="rtl" className="min-h-screen bg-emerald-950 text-white">
    <header className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-emerald-950 px-4 py-4 md:px-8">
      <div><div className="text-xs font-black text-emerald-300">EDULAB · GAME MODE</div><h1 className="mt-1 text-xl font-black md:text-2xl">عالم المعامل الافتراضية</h1></div>
      <div className="flex items-center gap-2"><button onClick={() => setHelp(v => !v)} className="rounded-xl border border-white/15 px-3 py-2 text-sm">طريقة اللعب</button><a href="/labs" className="rounded-xl bg-white/10 px-3 py-2 text-sm">قائمة المعامل</a></div>
    </header>
    <section className="relative h-[min(78vh,860px)] min-h-[520px] overflow-hidden bg-gradient-to-b from-emerald-900 to-green-950">
      <Canvas shadows camera={{ position: [0, 8.2, 15.5], fov: 43 }} dpr={[1, 1.5]}>
        <World onEnter={enter} setNearby={setNearby} />
      </Canvas>
      <aside className="absolute left-4 top-4 z-10 flex max-h-[calc(100%-2rem)] w-[min(350px,calc(100%-2rem))] flex-col overflow-hidden rounded-2xl border border-emerald-200/30 bg-emerald-950/95 p-3 shadow-2xl backdrop-blur-md">
        <div className="flex items-center justify-between gap-2">
          <div><div className="text-[11px] font-black tracking-wide text-emerald-300">WORLD EXPERIMENT DIRECTORY</div><h2 className="text-base font-black text-white">كل التجارب داخل العالم</h2></div>
          <span className="rounded-full bg-emerald-400/15 px-2 py-1 text-xs font-black text-emerald-200">{experimentCatalog.length} تجربة</span>
        </div>
        <input value={catalogQuery} onChange={event => setCatalogQuery(event.target.value)} placeholder="ابحث باسم التجربة..." className="mt-3 w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-sm text-white outline-none placeholder:text-emerald-100/50 focus:border-emerald-300" />
        <div className="mt-2 flex flex-wrap gap-1">
          {["الكل", "الفيزياء", "الكيمياء", "الأحياء", "التشريح"].map(subject => <button key={subject} onClick={() => setCatalogSubject(subject)} className={`rounded-lg px-2 py-1.5 text-[11px] font-bold ${catalogSubject === subject ? "bg-emerald-300 text-emerald-950" : "bg-white/10 text-emerald-100"}`}>{subject}</button>)}
        </div>
        <div className="mt-2 flex-1 space-y-1 overflow-y-auto pr-1">
          {visibleExperiments.map(item => <button key={item.id} onClick={() => setActiveExperiment(item)} className="flex w-full items-center justify-between gap-2 rounded-lg border border-white/5 bg-white/[0.06] px-3 py-2 text-right hover:border-emerald-300/40 hover:bg-emerald-700/50">
            <span className="min-w-0"><span className="block truncate text-xs font-bold text-white">{item.title}</span><span className="mt-0.5 block text-[10px] text-emerald-200/70">{item.subject}</span></span>
            <span className="shrink-0 text-[10px] font-black text-emerald-200">ابدأ ↗</span>
          </button>)}
          {visibleExperiments.length === 0 && <p className="p-3 text-center text-xs text-emerald-100/70">مفيش تجربة مطابقة للبحث.</p>}
        </div>
        <div className="mt-2 border-t border-white/10 pt-2 text-[10px] text-emerald-100/60">اختار تجربة من الدليل أو اقترب من محطة المعمل لبدء الاستكشاف.</div>
      </aside>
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
      {nearby && <div className="absolute bottom-4 right-4 max-h-[52%] w-[min(390px,calc(100%-1.5rem))] overflow-hidden rounded-2xl border border-emerald-300/40 bg-emerald-950/95 p-4 shadow-2xl"><div className="flex items-center justify-between gap-2"><div><div className="text-xs text-emerald-200">أنت بالقرب من محطة</div><div className="font-black">{nearby.title}</div></div><button onClick={() => enter(nearby)} className="rounded-lg border border-white/20 px-3 py-2 text-xs font-bold text-white">استكشف المعمل</button></div>{nearby.subjectKey && nearby.experimentCount ? <><p className="mt-3 text-xs leading-5 text-emerald-100/80">اختار أي تجربة من محطات هذا المعمل وابدأ المحاكاة مباشرة.</p><div className="mt-3 grid max-h-48 grid-cols-3 gap-2 overflow-y-auto pr-1 sm:grid-cols-4">{Array.from({ length: nearby.experimentCount }, (_, index) => index + 1).map(number => <button key={`${nearby.subjectKey}-${number}`} onClick={() => startExperiment(nearby, number)} className="rounded-lg border border-emerald-300/20 bg-emerald-800/70 px-2 py-2 text-xs font-bold text-emerald-50 hover:bg-emerald-600">تجربة {number}</button>)}</div></> : <p className="mt-3 text-xs text-emerald-100/80">المعمل للاستكشاف والنماذج التفاعلية.</p>}</div>}
    </section>
      {activeExperiment && <div className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/90 p-2 backdrop-blur-sm sm:p-5">
        <section className="flex h-[96vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-emerald-200/30 bg-white shadow-2xl">
          <header className="flex shrink-0 items-center justify-between gap-3 bg-emerald-950 px-4 py-3 text-white">
            <div className="min-w-0"><div className="text-[10px] font-bold text-emerald-300">تجربة داخل العالم الافتراضي · {activeExperiment.subject}</div><h2 className="truncate text-sm font-black sm:text-lg">{activeExperiment.title}</h2></div>
            <button onClick={() => setActiveExperiment(null)} className="shrink-0 rounded-lg border border-white/20 px-3 py-2 text-xs font-bold hover:bg-white/10">العودة للعالم ✕</button>
          </header>
          <iframe title={activeExperiment.title} src={`/experiments/${activeExperiment.id}`} className="min-h-0 w-full flex-1 border-0 bg-white" />
        </section>
      </div>}
    <footer className="mx-auto max-w-5xl px-4 py-6 text-center text-xs leading-6 text-slate-400">استكشف المعامل، اقترب من بوابة المادة، ثم ادخل لتبدأ التجربة. التجارب التفاعلية تُفتح داخل كل معمل.</footer>
  </main>;
}
