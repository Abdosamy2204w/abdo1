"use client";

import { useMemo, useState } from "react";
type Mode="nephron"|"endocrine"|"synapse"|"reflex"|"joint"|"blood"|"vision"|"hearing"|"temperature"|"skin";
const defs:Record<Mode,{title:string;intro:string;a:string;b:string;formula:string}> = {
 nephron:{title:"ترشيح الكلية في النفرون",intro:"غيّر ضغط الترشيح ونفاذية المرشح لمقارنة معدل الترشيح الكبيبي الافتراضي.",a:"ضغط الترشيح mmHg",b:"معامل النفاذية %",formula:"معدل الترشيح النسبي ∝ الضغط × النفاذية"},
 endocrine:{title:"التغذية الراجعة الهرمونية",intro:"استكشف كيف تؤثر شدة الإشارة وكفاءة التغذية الراجعة السلبية في مستوى الهرمون.",a:"شدة الإشارة %",b:"كفاءة التغذية الراجعة %",formula:"المستوى المتبقي = الإشارة × (1 − كفاءة التثبيط)"},
 synapse:{title:"انتقال الإشارة عبر التشابك العصبي",intro:"غيّر كمية الناقل العصبي وحساسية المستقبلات لمقارنة قوة الإشارة بعد التشابك.",a:"كمية الناقل العصبي %",b:"حساسية المستقبلات %",formula:"قوة الإشارة النسبية ∝ الناقل × حساسية المستقبل"},
 reflex:{title:"قوس الفعل المنعكس",intro:"تابع مساهمة سرعة التوصيل العصبي وكفاءة المسار في زمن الاستجابة الانعكاسية.",a:"سرعة التوصيل m/s",b:"طول المسار m × 10",formula:"الزمن التقريبي = طول المسار ÷ سرعة التوصيل"},
 joint:{title:"ميكانيكا المفاصل",intro:"غيّر القوة العضلية وطول ذراع العزم لاستكشاف عزم الدوران حول مفصل افتراضي.",a:"القوة N",b:"ذراع العزم cm",formula:"عزم الدوران = القوة × ذراع العزم"},
 blood:{title:"مكونات الدم",intro:"غيّر نسبة خلايا الدم الحمراء ومؤشر حجم الدم لملاحظة تغير مؤشر الهيماتوكريت في نموذج مبسط.",a:"حجم كريات الدم الحمراء mL",b:"حجم الدم الكلي mL × 10",formula:"الهيماتوكريت = حجم الكريات ÷ حجم الدم × 100"},
 vision:{title:"تكيف عدسة العين",intro:"غيّر بعد الجسم عن العين لتقدير مقدار التكيف المطلوب في نموذج بصري مبسط.",a:"بعد الجسم cm",b:"البعد البؤري cm",formula:"1/f = 1/u + 1/v (نموذج عدسة رقيقة)"},
 hearing:{title:"خصائص الموجة الصوتية والسمع",intro:"غيّر التردد والسعة لمقارنة طبقة الصوت وشدة الموجة في نموذج تعليمي.",a:"التردد Hz",b:"السعة %",formula:"التردد يرتبط بحدة الصوت والسعة ترتبط بالشدة"},
 temperature:{title:"تنظيم درجة حرارة الجسم",intro:"استكشف أثر شدة تغير البيئة وكفاءة التنظيم الحراري في مقدار الانحراف المتبقي.",a:"تأثير البيئة °C",b:"كفاءة التنظيم %",formula:"الانحراف المتبقي = تأثير البيئة × (1 − الكفاءة)"},
 skin:{title:"مستقبلات الجلد الحسية",intro:"غيّر شدة المؤثر وحساسية المستقبلات لتقدير الاستجابة الحسية النسبية.",a:"شدة المؤثر %",b:"حساسية المستقبل %",formula:"الاستجابة الحسية النسبية ∝ شدة المؤثر × الحساسية"}
};
export default function AnatomyDiscoverySimulation({mode}:{mode:Mode}){
 const d=defs[mode];const [a,setA]=useState(mode==="reflex"?50:mode==="vision"?50:50);const [b,setB]=useState(50);
 const ranges=useMemo(()=>mode==="reflex"?{amin:1,amax:120,bmin:1,bmax:100}:mode==="vision"?{amin:10,amax:500,bmin:5,bmax:100}:mode==="joint"?{amin:10,amax:500,bmin:1,bmax:50}:mode==="nephron"?{amin:5,amax:80,bmin:10,bmax:100}:mode==="blood"?{amin:100,amax:250,bmin:30,bmax:80}:mode==="synapse"||mode==="endocrine"||mode==="temperature"||mode==="skin"?{amin:0,amax:100,bmin:0,bmax:100}:mode==="hearing"?{amin:20,amax:20000,bmin:0,bmax:100}:{amin:1,amax:100,bmin:1,bmax:100},[mode]);
 const result=useMemo(()=>{
  switch(mode){
   case "nephron":return [{label:"مؤشر الترشيح",value:(a*b/100).toFixed(1),unit:"وحدة نسبية"},{label:"النفاذية",value:String(b),unit:"%"}];
   case "endocrine":return [{label:"مستوى الهرمون المتبقي",value:(a*(1-b/100)).toFixed(1),unit:"وحدة نسبية"},{label:"الإشارة المثبطة",value:(a*b/100).toFixed(1),unit:"وحدة نسبية"}];
   case "synapse":return [{label:"قوة الإشارة بعد التشابك",value:(a*b/100).toFixed(1),unit:"%"},{label:"حساسية المستقبلات",value:String(b),unit:"%"}];
   case "reflex":return [{label:"زمن التوصيل التقريبي",value:((b/10)/a).toFixed(3),unit:"ثانية"},{label:"سرعة التوصيل",value:String(a),unit:"م/ث"}];
   case "joint":return [{label:"عزم الدوران",value:(a*b/100).toFixed(2),unit:"نيوتن·متر"},{label:"ذراع العزم",value:(b/100).toFixed(2),unit:"متر"}];
   case "blood":return [{label:"الهيماتوكريت التقريبي",value:(a/(b*10)*100).toFixed(1),unit:"%"},{label:"حجم الدم الكلي",value:String(b*10),unit:"mL"}];
   case "vision":{const u=a/100,v=1/(1/(b/100)-1/u);return [{label:"بعد الصورة المحسوب",value:Number.isFinite(v)?(v*100).toFixed(1):"غير محدد",unit:"سم"},{label:"البعد البؤري",value:String(b),unit:"سم"}];}
   case "hearing":return [{label:"تصنيف التردد",value:a<250?"منخفض":a<2000?"متوسط":"مرتفع",unit:""},{label:"مؤشر الشدة النسبي",value:String(b),unit:"%"}];
   case "temperature":return [{label:"الانحراف المتبقي",value:(a*(1-b/100)).toFixed(1),unit:"°C"},{label:"التصحيح التنظيمي",value:(a*b/100).toFixed(1),unit:"°C"}];
   case "skin":return [{label:"الاستجابة الحسية",value:(a*b/100).toFixed(1),unit:"وحدة نسبية"},{label:"حساسية المستقبل",value:String(b),unit:"%"}];
  }
 },[mode,a,b]);
 return <section className="space-y-6 rounded-2xl bg-emerald-50/60 p-4 md:p-6">
  <div><span className="text-sm font-bold text-emerald-700">محاكاة تشريح ووظائف أعضاء</span><h2 className="mt-1 text-2xl font-black text-slate-900">{d.title}</h2><p className="mt-2 leading-8 text-slate-600">{d.intro}</p></div>
  <div className="grid gap-5 md:grid-cols-2">
   <label className="block rounded-xl bg-white p-4 font-bold text-slate-800">{d.a}: <span className="text-emerald-700">{a}</span><input className="mt-4 w-full accent-emerald-600" type="range" min={ranges.amin} max={ranges.amax} value={Math.min(ranges.amax,Math.max(ranges.amin,a))} onChange={e=>setA(Number(e.target.value))}/><span className="mt-1 flex justify-between text-xs text-slate-500"><span>{ranges.amin}</span><span>{ranges.amax}</span></span></label>
   <label className="block rounded-xl bg-white p-4 font-bold text-slate-800">{d.b}: <span className="text-emerald-700">{b}</span><input className="mt-4 w-full accent-emerald-600" type="range" min={ranges.bmin} max={ranges.bmax} value={Math.min(ranges.bmax,Math.max(ranges.bmin,b))} onChange={e=>setB(Number(e.target.value))}/><span className="mt-1 flex justify-between text-xs text-slate-500"><span>{ranges.bmin}</span><span>{ranges.bmax}</span></span></label>
  </div>
  <div className="grid gap-3 sm:grid-cols-2">{result?.map(item=><div key={item.label} className="rounded-xl border border-emerald-100 bg-white p-5"><p className="text-sm font-bold text-slate-500">{item.label}</p><p className="mt-2 text-3xl font-black text-emerald-700">{item.value}</p><p className="mt-1 text-xs text-slate-500">{item.unit}</p></div>)}</div>
  <div className="rounded-xl bg-emerald-900 p-4 text-white"><p className="text-sm font-bold text-emerald-200">النموذج العلمي</p><p className="mt-2 text-lg font-black">{d.formula}</p></div>
  <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-slate-600">محاكاة تعليمية مبسطة وليست أداة تشخيص أو قياس طبي.</p><button type="button" className="primary-button" onClick={()=>{setA(Math.round((ranges.amin+ranges.amax)/2));setB(Math.round((ranges.bmin+ranges.bmax)/2));}}>إعادة ضبط التجربة</button></div>
 </section>;
}
