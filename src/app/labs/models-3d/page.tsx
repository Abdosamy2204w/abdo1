"use client";

import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import { Mesh, Vector3 } from "three";

type ModelKey="atom"|"cell"|"solar"|"molecule"|"geometry"|"earth";
const models:{key:ModelKey,title:string,subject:string,description:string,icon:string}[]=[
 {key:"atom",title:"النموذج الذري",subject:"الكيمياء والفيزياء",description:"استكشف النواة والإلكترونات والمدارات حولها.",icon:"⚛️"},
 {key:"cell",title:"الخلية الحيوانية",subject:"الأحياء",description:"تعرف على الغشاء الخلوي والنواة ومكونات الخلية.",icon:"🧬"},
 {key:"solar",title:"المجموعة الشمسية",subject:"العلوم والجغرافيا",description:"شاهد الشمس والكواكب في نموذج ثلاثي الأبعاد.",icon:"🪐"},
 {key:"molecule",title:"الجزيء الكيميائي",subject:"الكيمياء",description:"لاحظ ارتباط الذرات لتكوين جزيء ثلاثي الأبعاد.",icon:"🧪"},
 {key:"geometry",title:"المجسمات الهندسية",subject:"الرياضيات",description:"قارن بين المكعب والكرة والمخروط والأسطوانة.",icon:"📐"},
 {key:"earth",title:"طبقات الأرض",subject:"الجغرافيا وعلوم الأرض",description:"استكشف الكرة الأرضية وطبقاتها الداخلية.",icon:"🌍"},
];

function Atom(){return <group><mesh><sphereGeometry args={[.48,32,32]}/><meshStandardMaterial color="#e78a46" roughness={.35}/></mesh>{[0,1,2].map((i)=><group key={i} rotation={[i*.9,i*1.2,i*.55]}><mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[1.35,.018,8,100]}/><meshStandardMaterial color="#5bd4c0"/></mesh><mesh position={[Math.cos(i*2.1)*1.35,Math.sin(i*2.1)*.2,Math.sin(i*2.1)*1.35]}><sphereGeometry args={[.12,20,20]}/><meshStandardMaterial color="#75a9ff" emissive="#244b91"/></mesh></group>)}</group>}
function Cell(){return <group><mesh><sphereGeometry args={[1.45,48,48]}/><meshPhysicalMaterial color="#e9a9b6" transparent opacity={.25} roughness={.25} side={2}/></mesh><mesh><sphereGeometry args={[.52,32,32]}/><meshStandardMaterial color="#8056bd"/></mesh>{Array.from({length:8},(_,i)=><mesh key={i} position={[Math.cos(i*Math.PI/4)*.9,Math.sin(i*Math.PI/4)*.55,Math.sin(i*1.8)*.55]} rotation={[0,0,i*.3]}><capsuleGeometry args={[.12,.34,5,12]}/><meshStandardMaterial color={i%2?"#e6a64d":"#5bbd9b"}/></mesh>)}</group>}
function Solar(){return <group><mesh><sphereGeometry args={[.5,32,32]}/><meshStandardMaterial color="#ffb84d" emissive="#d66b12" emissiveIntensity={.8}/></mesh>{[1,2,3,4].map((r,i)=><group key={r}><mesh rotation={[Math.PI/2,0,0]}><torusGeometry args={[r*.55,.012,8,100]}/><meshStandardMaterial color="#8195ae"/></mesh><mesh position={[Math.cos(i*1.5)*r*.55,0,Math.sin(i*1.5)*r*.55]}><sphereGeometry args={[.12+i*.025,24,24]}/><meshStandardMaterial color={["#5c9dd8","#d8a56c","#c76d53","#8e83c7"][i]}/></mesh></group>)}</group>}
function Molecule(){return <group><mesh><sphereGeometry args={[.48,32,32]}/><meshStandardMaterial color="#e76f51"/></mesh>{[0,1,2,3].map(i=><group key={i} rotation={[0,0,i*Math.PI/2]}><mesh position={[.85,0,0]}><sphereGeometry args={[.3,24,24]}/><meshStandardMaterial color="#6d9ed5"/></mesh><mesh position={[.48,0,0]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.07,.07,.75,12]}/><meshStandardMaterial color="#c7d3df"/></mesh></group>)}</group>}
function Geometry(){return <group><mesh position={[-1,0,0]}><boxGeometry args={[1.25,1.25,1.25]}/><meshStandardMaterial color="#38bda4" metalness={.15} roughness={.35}/></mesh><mesh position={[.65,0,0]}><sphereGeometry args={[.68,32,32]}/><meshStandardMaterial color="#6e9fe4" metalness={.1}/></mesh><mesh position={[1.75,0,0]}><coneGeometry args={[.62,1.35,32]}/><meshStandardMaterial color="#e6a04f"/></mesh></group>}
function Earth(){return <group><mesh><sphereGeometry args={[1.25,48,48]}/><meshStandardMaterial color="#3689c9" roughness={.85}/></mesh>{Array.from({length:7},(_,i)=><mesh key={i} rotation={[0,i*.83,0]}><torusGeometry args={[1.28,.025,8,80]}/><meshStandardMaterial color="#76c49b"/></mesh>)}</group>}
function Scene({model}:{model:ModelKey}){return <><ambientLight intensity={1.35}/><directionalLight position={[4,5,4]} intensity={2.2}/><pointLight position={[-4,-2,-4]} intensity={.7} color="#5ccfbb"/><Float speed={1.2} rotationIntensity={.12} floatIntensity={.18}>{model==="atom"?<Atom/>:model==="cell"?<Cell/>:model==="solar"?<Solar/>:model==="molecule"?<Molecule/>:model==="geometry"?<Geometry/>:<Earth/>}</Float><OrbitControls enablePan={false} minDistance={3} maxDistance={8}/></>}

export default function Models3DPage(){
 const [active,setActive]=useState<ModelKey>("atom");
 const selected=models.find(m=>m.key===active)!;
 return <main dir="rtl" className="min-h-screen bg-[#f5f8fb]">
  <header className="bg-[#172b4d] px-5 py-8 text-white"><div className="mx-auto max-w-6xl"><a href="/labs" className="text-teal-200">← العودة إلى المعامل</a><span className="mt-5 block text-sm font-black text-teal-300">استوديو النماذج التفاعلية</span><h1 className="mt-2 text-3xl font-black md:text-4xl">استكشف المفاهيم في 3D</h1><p className="mt-3 max-w-2xl text-sm leading-8 text-slate-300">اختر نموذجًا، ودوّره واسحب لتغيير زاوية الرؤية، واستخدم عجلة الفأرة للتقريب والإبعاد.</p></div></header>
  <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 lg:grid-cols-[.8fr_1.2fr]">
   <section className="grid content-start gap-3 sm:grid-cols-2 lg:grid-cols-1">{models.map(m=><button key={m.key} onClick={()=>setActive(m.key)} className={"flex items-center gap-4 rounded-2xl border p-4 text-right transition "+(active===m.key?"border-teal-500 bg-teal-50 shadow-sm":"border-slate-200 bg-white hover:border-teal-300")}><span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-2xl shadow-sm">{m.icon}</span><span><b className="block text-sm font-black text-slate-800">{m.title}</b><small className="mt-1 block text-xs text-slate-500">{m.subject}</small></span></button>)}</section>
   <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"><div className="flex items-center justify-between gap-3 border-b border-slate-100 p-5"><div><h2 className="font-black text-slate-900">{selected.title}</h2><p className="mt-1 text-xs text-slate-500">{selected.subject}</p></div><span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">نموذج تفاعلي</span></div><div className="h-[390px] bg-gradient-to-br from-[#f4f8fb] to-[#eaf2f6]"><Canvas camera={{position:[3.5,2.7,4.5],fov:45}}><Scene model={active}/></Canvas></div><div className="p-5"><p className="text-sm leading-8 text-slate-600">{selected.description}</p><p className="mt-3 text-xs leading-6 text-slate-400">النماذج توضيحية تعليمية وليست قياسات علمية أو تشريحية دقيقة. اسحب داخل المشهد لتدوير النموذج.</p></div></section>
  </div>
 </main>;
}
