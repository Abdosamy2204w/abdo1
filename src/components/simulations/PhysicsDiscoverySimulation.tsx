"use client";

import { useMemo, useState } from "react";

type Mode = "projectile" | "density" | "buoyancy" | "pendulum" | "pressure" | "momentum" | "spring" | "heat" | "circular" | "power";
const definitions: Record<Mode, {title:string;intro:string;a:string;aUnit:string;aMin:number;aMax:number;b:string;bUnit:string;bMin:number;bMax:number;formula:string}> = {
 projectile:{title:"حركة المقذوفات",intro:"غيّر سرعة الإطلاق وزاوية القذف، وقارن المدى الأفقي والارتفاع الأقصى في نموذج مثالي دون مقاومة هواء.",a:"سرعة الإطلاق",aUnit:"م/ث",aMin:5,aMax:50,b:"زاوية القذف",bUnit:"درجة",bMin:10,bMax:80,formula:"المدى = v² sin(2θ) ÷ g"},
 density:{title:"الكثافة والكتلة والحجم",intro:"استكشف كيف تتغير كثافة مادة عند تغيير كتلتها أو حجمها.",a:"الكتلة",aUnit:"جم",aMin:10,aMax:500,b:"الحجم",bUnit:"سم³",bMin:10,bMax:250,formula:"الكثافة = الكتلة ÷ الحجم"},
 buoyancy:{title:"قوة الطفو",intro:"قارن وزن السائل المزاح بقوة الطفو في نموذج مبسط لمبدأ أرخميدس.",a:"حجم السائل المزاح",aUnit:"لتر",aMin:1,aMax:20,b:"كثافة السائل",bUnit:"كجم/م³",bMin:500,bMax:1400,formula:"قوة الطفو = كثافة السائل × g × الحجم"},
 pendulum:{title:"البندول البسيط",intro:"لاحظ أثر طول الخيط وتسارع الجاذبية في الزمن الدوري للبندول.",a:"طول الخيط",aUnit:"متر",aMin:10,aMax:200,b:"الجاذبية",bUnit:"م/ث² × 10",bMin:5,bMax:15,formula:"T = 2π √(L ÷ g)"},
 pressure:{title:"الضغط والقوة والمساحة",intro:"غيّر القوة والمساحة ولاحظ كيف تتغير قيمة الضغط المؤثر.",a:"القوة",aUnit:"نيوتن",aMin:10,aMax:1000,b:"المساحة",bUnit:"سم²",bMin:1,bMax:100,formula:"الضغط = القوة ÷ المساحة"},
 momentum:{title:"كمية الحركة",intro:"استكشف اعتماد كمية حركة جسم على كتلته وسرعته.",a:"الكتلة",aUnit:"كجم",aMin:1,aMax:100,b:"السرعة",bUnit:"م/ث",bMin:1,bMax:40,formula:"كمية الحركة = الكتلة × السرعة"},
 spring:{title:"قانون هوك والنابض",intro:"غيّر ثابت النابض والاستطالة لتقدير القوة المرنة في المجال المرن.",a:"ثابت النابض",aUnit:"نيوتن/م",aMin:5,aMax:200,b:"الاستطالة",bUnit:"سم",bMin:1,bMax:50,formula:"القوة = ثابت النابض × الاستطالة"},
 heat:{title:"الحرارة والطاقة الحرارية",intro:"احسب كمية الحرارة اللازمة لتغيير درجة حرارة مادة باستخدام حرارتها النوعية.",a:"الكتلة",aUnit:"كجم",aMin:1,aMax:50,b:"التغير في الحرارة",bUnit:"°C",bMin:1,bMax:100,formula:"Q = m × c × ΔT (c افتراضية = 4200)"},
 circular:{title:"الحركة الدائرية",intro:"لاحظ العلاقة بين السرعة الخطية ونصف قطر المسار والتسارع المركزي.",a:"السرعة",aUnit:"م/ث",aMin:1,aMax:50,b:"نصف القطر",bUnit:"متر",bMin:1,bMax:30,formula:"التسارع المركزي = v² ÷ r"},
 power:{title:"القدرة والشغل",intro:"غيّر الشغل والزمن لملاحظة القدرة المتوسطة المطلوبة لإنجاز المهمة.",a:"الشغل",aUnit:"جول",aMin:10,aMax:5000,b:"الزمن",bUnit:"ثانية",bMin:1,bMax:120,formula:"القدرة = الشغل ÷ الزمن"}
};

export default function PhysicsDiscoverySimulation({mode}:{mode:Mode}) {
 const d=definitions[mode]; const [a,setA]=useState(Math.round((d.aMin+d.aMax)/2)); const [b,setB]=useState(Math.round((d.bMin+d.bMax)/2));
 const result=useMemo(()=>{
  switch(mode){
   case "projectile": {const theta=b*Math.PI/180;return [{label:"المدى الأفقي",value:(a*a*Math.sin(2*theta)/9.81).toFixed(2),unit:"متر"},{label:"أقصى ارتفاع",value:(a*a*Math.sin(theta)**2/(2*9.81)).toFixed(2),unit:"متر"}];}
   case "density":return [{label:"الكثافة",value:(a/b).toFixed(3),unit:"جم/سم³"},{label:"الحجم",value:String(b),unit:"سم³"}];
   case "buoyancy":return [{label:"قوة الطفو",value:(b*9.81*a/1000).toFixed(2),unit:"نيوتن"},{label:"كتلة السائل المزاح",value:(b*a/1000).toFixed(2),unit:"كجم"}];
   case "pendulum":return [{label:"الزمن الدوري",value:(2*Math.PI*Math.sqrt((a/100)/(b/10))).toFixed(2),unit:"ثانية"},{label:"عدد الذبذبات في 10 ثوانٍ",value:(10/(2*Math.PI*Math.sqrt((a/100)/(b/10)))).toFixed(2),unit:"ذبذبة"}];
   case "pressure":return [{label:"الضغط",value:(a/(b/10000)).toFixed(2),unit:"باسكال"},{label:"المساحة",value:String(b),unit:"سم²"}];
   case "momentum":return [{label:"كمية الحركة",value:String(a*b),unit:"كجم·م/ث"},{label:"الطاقة الحركية",value:(0.5*a*b*b).toFixed(2),unit:"جول"}];
   case "spring":return [{label:"قوة النابض",value:(a*b/100).toFixed(2),unit:"نيوتن"},{label:"طاقة الوضع المرونية",value:(0.5*a*(b/100)**2).toFixed(3),unit:"جول"}];
   case "heat":return [{label:"كمية الحرارة",value:(a*4200*b).toLocaleString("en-US"),unit:"جول"},{label:"الحرارة النوعية المستخدمة",value:"4200",unit:"جول/كجم·°C"}];
   case "circular":return [{label:"التسارع المركزي",value:(b*b/a).toFixed(2),unit:"م/ث²"},{label:"القوة المركزية لكل كجم",value:(b*b/a).toFixed(2),unit:"نيوتن/كجم"}];
   case "power":return [{label:"القدرة المتوسطة",value:(a/b).toFixed(2),unit:"وات"},{label:"الشغل",value:String(a),unit:"جول"}];
  }
 },[mode,a,b]);
 return <section className="space-y-6 rounded-2xl bg-emerald-50/60 p-4 md:p-6">
  <div><span className="text-sm font-bold text-emerald-700">محاكاة فيزياء تفاعلية</span><h2 className="mt-1 text-2xl font-black text-slate-900">{d.title}</h2><p className="mt-2 leading-8 text-slate-600">{d.intro}</p></div>
  <div className="grid gap-5 md:grid-cols-2">
   <label className="block rounded-xl bg-white p-4 font-bold text-slate-800">{d.a}: <span className="text-emerald-700">{a} {d.aUnit}</span><input className="mt-4 w-full accent-emerald-600" type="range" min={d.aMin} max={d.aMax} value={a} onChange={e=>setA(Number(e.target.value))}/><span className="mt-1 flex justify-between text-xs text-slate-500"><span>{d.aMin}</span><span>{d.aMax}</span></span></label>
   <label className="block rounded-xl bg-white p-4 font-bold text-slate-800">{d.b}: <span className="text-emerald-700">{b} {d.bUnit}</span><input className="mt-4 w-full accent-emerald-600" type="range" min={d.bMin} max={d.bMax} value={b} onChange={e=>setB(Number(e.target.value))}/><span className="mt-1 flex justify-between text-xs text-slate-500"><span>{d.bMin}</span><span>{d.bMax}</span></span></label>
  </div>
  <div className="grid gap-3 sm:grid-cols-2">{result?.map(item=><div key={item.label} className="rounded-xl border border-emerald-100 bg-white p-5"><p className="text-sm font-bold text-slate-500">{item.label}</p><p className="mt-2 text-3xl font-black text-emerald-700">{item.value}</p><p className="mt-1 text-xs text-slate-500">{item.unit}</p></div>)}</div>
  <div className="rounded-xl bg-emerald-900 p-4 text-white"><p className="text-sm font-bold text-emerald-200">القانون العلمي</p><p className="mt-2 text-lg font-black" dir="ltr">{d.formula}</p></div>
  <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-slate-600">حرّك المؤشرات ولاحظ تغيّر النتائج لحظيًا.</p><button type="button" className="primary-button" onClick={()=>{setA(Math.round((d.aMin+d.aMax)/2));setB(Math.round((d.bMin+d.bMax)/2));}}>إعادة ضبط التجربة</button></div>
 </section>;
}
