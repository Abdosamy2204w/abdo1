"use client";

import { useMemo, useState } from "react";
type Mode="nephron"|"endocrine"|"synapse"|"reflex"|"joint"|"blood"|"vision"|"hearing"|"temperature"|"skin"|"cardiac"|"ventilation"|"lever"|"absorption"|"cardiac-output"|"muscle"|"gas-exchange"|"circulation"|"osmoregulation"|"bone"|"digestion"|"pulmonary-capacity"|"synaptic-summation"|"muscle-fatigue"|"blood-pressure";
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
 skin:{title:"مستقبلات الجلد الحسية",intro:"غيّر شدة المؤثر وحساسية المستقبلات لتقدير الاستجابة الحسية النسبية.",a:"شدة المؤثر %",b:"حساسية المستقبل %",formula:"الاستجابة الحسية النسبية ∝ شدة المؤثر × الحساسية"},
 cardiac:{title:"دورة القلب",intro:"غيّر معدل النبض ومدة الدورة القلبية لمقارنة زمن الانقباض والانبساط في نموذج تعليمي.",a:"معدل النبض نبضة/دقيقة",b:"نسبة زمن الانقباض %",formula:"مدة الدورة بالثواني = 60 ÷ معدل النبض"},
 ventilation:{title:"التهوية الرئوية",intro:"غيّر حجم الهواء في النفس ومعدل التنفس لحساب التهوية الدقيقة الافتراضية.",a:"حجم النفس mL",b:"معدل التنفس نفس/دقيقة",formula:"التهوية الدقيقة = حجم النفس × عدد الأنفاس في الدقيقة"},
 lever:{title:"الروافع العضلية",intro:"استكشف كيف تؤثر القوة وطول ذراعها في عزم الدوران حول مفصل افتراضي.",a:"قوة العضلة N",b:"طول ذراع القوة cm",formula:"عزم القوة = القوة × طول ذراعها"},
 absorption:{title:"امتصاص الغذاء في الأمعاء",intro:"غيّر مساحة السطح وكفاءة الامتصاص لمقارنة مؤشر انتقال المغذيات في نموذج مبسط.",a:"مساحة السطح النسبية %",b:"كفاءة الامتصاص %",formula:"مؤشر الامتصاص = مساحة السطح × الكفاءة"},
 "cardiac-output":{title:"النتاج القلبي",intro:"غيّر معدل ضربات القلب وحجم الدم المدفوع في الضربة لحساب النتاج القلبي الافتراضي.",a:"معدل القلب نبضة/دقيقة",b:"حجم الضربة mL",formula:"النتاج القلبي = معدل القلب × حجم الضربة"},
 muscle:{title:"انقباض العضلة الهيكلية",intro:"غيّر عدد الوحدات الحركية النشطة ومتوسط قوة الوحدة لمقارنة القوة العضلية الكلية في نموذج مبسط.",a:"الوحدات الحركية النشطة %",b:"قوة الوحدة النسبية",formula:"القوة الكلية النسبية = عدد الوحدات النشطة × قوة الوحدة"},
 "gas-exchange":{title:"تبادل الغازات في الحويصلات",intro:"استكشف أثر فرق الضغط الجزئي ومساحة التبادل في مؤشر انتقال الغاز عبر الغشاء.",a:"فرق الضغط الجزئي mmHg",b:"مساحة التبادل النسبية %",formula:"مؤشر الانتشار ∝ فرق الضغط × مساحة التبادل"},
 circulation:{title:"الدورة الدموية الكبرى والصغرى",intro:"قارن حجم التدفق في المسارين الرئوي والجهازي مع تغيير معدل الضخ ومقاومة المسار.",a:"معدل الضخ L/min",b:"مقاومة المسار النسبية %",formula:"فرق الضغط التقريبي = التدفق × المقاومة"},
 osmoregulation:{title:"التنظيم الأسموزي في الكلية",intro:"غيّر كمية الماء المرشحة وكفاءة إعادة الامتصاص لتقدير حجم الماء المتبقي في نموذج تعليمي.",a:"الماء المرشح mL",b:"كفاءة إعادة الامتصاص %",formula:"الماء المتبقي = الماء المرشح × (1 − كفاءة إعادة الامتصاص)"},
 bone:{title:"إعادة تشكيل العظام",intro:"وازن بين مؤشر نشاط الخلايا البانية والناقضة للعظم لمتابعة صافي التغير في كتلة العظم الافتراضية.",a:"نشاط الخلايا البانية %",b:"نشاط الخلايا الناقضة %",formula:"صافي التغير = البناء − الهدم"},
 digestion:{title:"الهضم الإنزيمي",intro:"غيّر نشاط الإنزيم وتوفر المادة الغذائية لمقارنة معدل الهضم النسبي في نموذج تعليمي.",a:"نشاط الإنزيم %",b:"توفر المادة الغذائية %",formula:"مؤشر الهضم = نشاط الإنزيم × توفر المادة"},
 "pulmonary-capacity":{title:"السعة الرئوية ومكونات الهواء",intro:"قارن حجم النفس وحجم الهواء الاحتياطي لتقدير حجم هواء افتراضي يتحرك في دورة تنفسية.",a:"حجم النفس النسبي %",b:"الهواء الاحتياطي النسبي %",formula:"الحجم المجموع النسبي = حجم النفس + الهواء الاحتياطي"},
 "synaptic-summation":{title:"الجمع الزمني والمكاني للإشارات العصبية",intro:"غيّر عدد الإشارات الواردة وقوة كل إشارة لمقارنة محصلة التنبيه في نموذج مبسط.",a:"عدد الإشارات %",b:"قوة الإشارة الواحدة %",formula:"مؤشر المحصلة = عدد الإشارات × قوة الإشارة"},
 "muscle-fatigue":{title:"الإجهاد العضلي والاستشفاء",intro:"استكشف أثر مدة النشاط وكفاءة الاستشفاء في مؤشر التعب العضلي الافتراضي.",a:"مدة النشاط %",b:"كفاءة الاستشفاء %",formula:"مؤشر التعب المتبقي = مدة النشاط × (1 − كفاءة الاستشفاء)"},
 "blood-pressure":{title:"ضغط الدم ومقاومة الأوعية",intro:"قارن أثر التدفق ومقاومة الأوعية في فرق الضغط ضمن نموذج تعليمي مبسط.",a:"مؤشر التدفق %",b:"مقاومة الأوعية %",formula:"فرق الضغط النسبي = التدفق × المقاومة"}
};
export default function AnatomyDiscoverySimulation({mode}:{mode:Mode}){
 const d=defs[mode];const [a,setA]=useState(mode==="reflex"?50:mode==="vision"?50:50);const [b,setB]=useState(50);
 const ranges=useMemo(()=>mode==="reflex"?{amin:1,amax:120,bmin:1,bmax:100}:mode==="vision"?{amin:10,amax:500,bmin:5,bmax:100}:mode==="joint"?{amin:10,amax:500,bmin:1,bmax:50}:mode==="nephron"?{amin:5,amax:80,bmin:10,bmax:100}:mode==="blood"?{amin:100,amax:250,bmin:30,bmax:80}:mode==="synapse"||mode==="endocrine"||mode==="temperature"||mode==="skin"?{amin:0,amax:100,bmin:0,bmax:100}:mode==="hearing"?{amin:20,amax:20000,bmin:0,bmax:100}:mode==="cardiac"?{amin:40,amax:180,bmin:20,bmax:60}:mode==="ventilation"?{amin:200,amax:1000,bmin:6,bmax:40}:mode==="lever"?{amin:10,amax:500,bmin:1,bmax:50}:mode==="absorption"?{amin:0,amax:100,bmin:0,bmax:100}:mode==="cardiac-output"?{amin:40,amax:180,bmin:30,bmax:120}:{amin:1,amax:100,bmin:1,bmax:100},[mode]);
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
   case "cardiac":return [{label:"مدة الدورة القلبية",value:(60/a).toFixed(3),unit:"ثانية"},{label:"زمن الانقباض",value:((60/a)*b/100).toFixed(3),unit:"ثانية"}];
   case "ventilation":return [{label:"التهوية الدقيقة",value:(a*b/1000).toFixed(2),unit:"لتر/دقيقة"},{label:"حجم النفس",value:String(a),unit:"mL"}];
   case "lever":return [{label:"عزم القوة",value:(a*b/100).toFixed(2),unit:"نيوتن·متر"},{label:"ذراع القوة",value:(b/100).toFixed(2),unit:"متر"}];
   case "absorption":return [{label:"مؤشر الامتصاص",value:(a*b/100).toFixed(1),unit:"وحدة نسبية"},{label:"المساحة غير المستغلة",value:(100-a).toFixed(1),unit:"%"}];
   case "cardiac-output":return [{label:"النتاج القلبي",value:(a*b/1000).toFixed(2),unit:"لتر/دقيقة"},{label:"حجم الضربة",value:String(b),unit:"mL"}];
   case "muscle":return [{label:"القوة العضلية النسبية",value:(a*b/100).toFixed(1),unit:"وحدة نسبية"},{label:"الوحدات الحركية النشطة",value:String(a),unit:"%"}];
   case "gas-exchange":return [{label:"مؤشر انتقال الغاز",value:(a*b/100).toFixed(1),unit:"وحدة نسبية"},{label:"فرق الضغط الجزئي",value:String(a),unit:"mmHg"}];
   case "circulation":return [{label:"فرق الضغط المحسوب",value:(a*b/100).toFixed(2),unit:"وحدة نسبية"},{label:"معدل التدفق",value:String(a),unit:"L/min"}];
   case "osmoregulation":return [{label:"الماء المعاد امتصاصه",value:(a*b/100).toFixed(1),unit:"mL"},{label:"الماء المتبقي",value:(a*(1-b/100)).toFixed(1),unit:"mL"}];
   case "bone":return [{label:"صافي تغير كتلة العظم",value:(a-b).toFixed(1),unit:"وحدة نسبية"},{label:"حالة النموذج",value:a>b?"بناء صافٍ":a<b?"هدم صافٍ":"اتزان",unit:""}];
   case "digestion":return [{label:"مؤشر الهضم",value:(a*b/100).toFixed(1),unit:"وحدة نسبية"},{label:"العامل الأقل توافراً",value:a<b?"نشاط الإنزيم":"المادة الغذائية",unit:""}];
   case "pulmonary-capacity":return [{label:"الحجم المجموع في النموذج",value:String(a+b),unit:"وحدة نسبية"},{label:"نسبة الهواء الاحتياطي من المجموع",value:(100*b/(a+b)).toFixed(1),unit:"%"}];
   case "synaptic-summation":return [{label:"محصلة التنبيه النسبية",value:(a*b/100).toFixed(1),unit:"وحدة نسبية"},{label:"عدد الإشارات المدخلة",value:String(a),unit:"مؤشر نسبي"}];
   case "muscle-fatigue":return [{label:"مؤشر التعب المتبقي",value:(a*(1-b/100)).toFixed(1),unit:"وحدة نسبية"},{label:"مؤشر الاستشفاء",value:(a*b/100).toFixed(1),unit:"وحدة نسبية"}];
   case "blood-pressure":return [{label:"فرق الضغط النسبي",value:(a*b/100).toFixed(1),unit:"وحدة نسبية"},{label:"مقاومة الأوعية",value:String(b),unit:"%"}];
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
