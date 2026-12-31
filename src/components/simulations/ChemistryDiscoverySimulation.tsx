"use client";

import { useMemo, useState } from "react";

type Mode = "boyle" | "charles" | "ideal-gas" | "solubility" | "titration" | "stoichiometry" | "activation" | "electrochemistry" | "molarity" | "yield";
const definitions: Record<Mode,{title:string;intro:string;a:string;aUnit:string;aMin:number;aMax:number;b:string;bUnit:string;bMin:number;bMax:number;formula:string}> = {
 boyle:{title:"قانون بويل للغازات",intro:"ثبّت درجة الحرارة وغيّر الضغط لتلاحظ كيف يتغير حجم كمية محددة من الغاز.",a:"الضغط الابتدائي",aUnit:"kPa",aMin:50,aMax:300,b:"الضغط النهائي",bUnit:"kPa",bMin:50,bMax:300,formula:"P₁V₁ = P₂V₂"},
 charles:{title:"قانون شارل",intro:"عند ثبوت الضغط، يتناسب حجم الغاز طردياً مع درجة حرارته المطلقة بالكلفن.",a:"الحجم الابتدائي",aUnit:"لتر",aMin:1,aMax:20,b:"درجة الحرارة النهائية",bUnit:"K",bMin:150,bMax:600,formula:"V₁ ÷ T₁ = V₂ ÷ T₂ (T₁ = 300 K)"},
 "ideal-gas":{title:"قانون الغاز المثالي",intro:"غيّر الضغط ودرجة الحرارة واحسب حجم مول واحد من الغاز المثالي.",a:"الضغط",aUnit:"atm",aMin:1,aMax:10,b:"درجة الحرارة",bUnit:"K",bMin:200,bMax:700,formula:"PV = nRT"},
 solubility:{title:"ذوبانية المواد",intro:"استكشف كمية المذاب التي يمكن أن تذوب في الماء عند درجات حرارة مختلفة وفق نموذج تعليمي مبسط.",a:"درجة الحرارة",aUnit:"°C",aMin:0,aMax:100,b:"كتلة الماء",bUnit:"جم",bMin:50,bMax:500,formula:"الذوبانية النموذجية = 20 + 0.8 × T (جم / 100 جم ماء)"},
 titration:{title:"المعايرة الحمضية القاعدية الافتراضية",intro:"غيّر حجم القاعدة المضافة وتركيزها لمتابعة عدد مولات OH⁻ مقارنة بمولات الحمض الابتدائية.",a:"حجم القاعدة المضافة",aUnit:"mL",aMin:0,aMax:100,b:"تركيز القاعدة",bUnit:"mol/L × 100",bMin:10,bMax:200,formula:"n = C × V ، ونقطة التكافؤ عندما تتساوى المولات"},
 stoichiometry:{title:"الحسابات الستوكيومترية",intro:"استكشف كمية الناتج وفق معادلة افتراضية بنسبة مولية 1:2 بين المتفاعل والناتج.",a:"مولات المتفاعل",aUnit:"mol",aMin:1,aMax:50,b:"النسبة المولية للناتج",bUnit:"× 10",bMin:5,bMax:30,formula:"مولات الناتج = مولات المتفاعل × النسبة المولية"},
 activation:{title:"طاقة التنشيط",intro:"قارن أثر طاقة التنشيط ودرجة الحرارة في ثابت سرعة تفاعل افتراضي باستخدام معادلة أرهينيوس.",a:"طاقة التنشيط",aUnit:"kJ/mol",aMin:10,aMax:100,b:"درجة الحرارة",bUnit:"K",bMin:250,bMax:600,formula:"k ∝ e^(−Ea / RT) ، R = 0.008314 kJ/mol·K"},
 electrochemistry:{title:"الخلية الجلفانية",intro:"غيّر جهدي الاختزال القياسيين لنصفي الخلية واحسب فرق الجهد القياسي.",a:"جهد الكاثود",aUnit:"V × 100",aMin:-200,aMax:150,b:"جهد الآنود",bUnit:"V × 100",bMin:-200,bMax:150,formula:"E°cell = E°cathode − E°anode"},
 molarity:{title:"تركيز المحاليل المولاري",intro:"غيّر كمية المذاب وحجم المحلول لملاحظة أثر كل منهما في التركيز المولاري.",a:"كمية المذاب",aUnit:"mol × 10",aMin:1,aMax:100,b:"حجم المحلول",bUnit:"L × 10",bMin:1,bMax:100,formula:"M = n ÷ V"},
 yield:{title:"النسبة المئوية للمردود",intro:"قارن الناتج الفعلي بالناتج النظري لتحديد كفاءة التفاعل.",a:"الناتج الفعلي",aUnit:"جم",aMin:1,aMax:100,b:"الناتج النظري",bUnit:"جم",bMin:1,bMax:100,formula:"% المردود = (الناتج الفعلي ÷ النظري) × 100"}
};

export default function ChemistryDiscoverySimulation({mode}:{mode:Mode}) {
 const d=definitions[mode]; const [a,setA]=useState(Math.round((d.aMin+d.aMax)/2)); const [b,setB]=useState(Math.round((d.bMin+d.bMax)/2));
 const results=useMemo(()=>{
  switch(mode){
   case "boyle":return [{label:"الحجم النهائي إذا كان الحجم الابتدائي 1 L",value:(a/b).toFixed(3),unit:"لتر"},{label:"نسبة تغير الحجم",value:((a/b-1)*100).toFixed(1),unit:"%"}];
   case "charles":return [{label:"الحجم النهائي",value:(a*b/300).toFixed(3),unit:"لتر"},{label:"نسبة تغير الحجم",value:((b/300-1)*100).toFixed(1),unit:"%"}];
   case "ideal-gas":return [{label:"حجم مول واحد",value:(0.082057*b/a).toFixed(3),unit:"لتر"},{label:"عدد المولات",value:"1.00",unit:"مول"}];
   case "solubility":{const s=20+0.8*a;return [{label:"الذوبانية المقدرة",value:s.toFixed(1),unit:"جم / 100 جم ماء"},{label:"أقصى كتلة مذاب",value:(s*b/100).toFixed(1),unit:"جم"}];}
   case "titration":{const n=b/100* a/1000;return [{label:"مولات OH⁻ المضافة",value:n.toFixed(4),unit:"مول"},{label:"حجم التكافؤ لحمض افتراضي 0.1 M (عند نفس التركيز)",value:(1000*n/0.1).toFixed(1),unit:"mL"}];}
   case "stoichiometry":return [{label:"كمية الناتج",value:(a*b/100).toFixed(2),unit:"مول"},{label:"المتفاعل المدخل",value:String(a),unit:"مول"}];
   case "activation":return [{label:"مؤشر سرعة نسبي",value:Math.exp(-(a)/(0.008314*b)).toExponential(3),unit:"نسبي"},{label:"درجة الحرارة",value:String(b),unit:"K"}];
   case "electrochemistry":return [{label:"فرق الجهد القياسي",value:((a-b)/100).toFixed(2),unit:"فولت"},{label:"اتجاه تلقائية التفاعل",value:a>b?"تلقائي قياسياً":"غير تلقائي قياسياً",unit:"وفق القيم المدخلة"}];
   case "molarity":return [{label:"التركيز المولاري",value:(a/b).toFixed(3),unit:"mol/L"},{label:"الحجم",value:(b/10).toFixed(1),unit:"لتر"}];
   case "yield":return [{label:"النسبة المئوية للمردود",value:(a/b*100).toFixed(1),unit:"%"},{label:"الفرق عن الناتج النظري",value:(b-a).toFixed(1),unit:"جم"}];
  }
 },[mode,a,b]);
 return <section className="space-y-6 rounded-2xl bg-emerald-50/60 p-4 md:p-6">
  <div><span className="text-sm font-bold text-emerald-700">محاكاة كيمياء تفاعلية</span><h2 className="mt-1 text-2xl font-black text-slate-900">{d.title}</h2><p className="mt-2 leading-8 text-slate-600">{d.intro}</p></div>
  <div className="grid gap-5 md:grid-cols-2">
   <label className="block rounded-xl bg-white p-4 font-bold text-slate-800">{d.a}: <span className="text-emerald-700">{a} {d.aUnit}</span><input className="mt-4 w-full accent-emerald-600" type="range" min={d.aMin} max={d.aMax} value={a} onChange={e=>setA(Number(e.target.value))}/><span className="mt-1 flex justify-between text-xs text-slate-500"><span>{d.aMin}</span><span>{d.aMax}</span></span></label>
   <label className="block rounded-xl bg-white p-4 font-bold text-slate-800">{d.b}: <span className="text-emerald-700">{b} {d.bUnit}</span><input className="mt-4 w-full accent-emerald-600" type="range" min={d.bMin} max={d.bMax} value={b} onChange={e=>setB(Number(e.target.value))}/><span className="mt-1 flex justify-between text-xs text-slate-500"><span>{d.bMin}</span><span>{d.bMax}</span></span></label>
  </div>
  <div className="grid gap-3 sm:grid-cols-2">{results?.map(item=><div key={item.label} className="rounded-xl border border-emerald-100 bg-white p-5"><p className="text-sm font-bold text-slate-500">{item.label}</p><p className="mt-2 text-3xl font-black text-emerald-700">{item.value}</p><p className="mt-1 text-xs text-slate-500">{item.unit}</p></div>)}</div>
  <div className="rounded-xl bg-emerald-900 p-4 text-white"><p className="text-sm font-bold text-emerald-200">القانون أو النموذج المستخدم</p><p className="mt-2 text-lg font-black" dir="ltr">{d.formula}</p></div>
  <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-slate-600">غيّر المتغيرات لمقارنة النتائج. المحاكاة تعليمية وافتراضية.</p><button type="button" className="primary-button" onClick={()=>{setA(Math.round((d.aMin+d.aMax)/2));setB(Math.round((d.bMin+d.bMax)/2));}}>إعادة ضبط التجربة</button></div>
 </section>;
}
