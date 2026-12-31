"use client";

import { useMemo, useState } from "react";

type Mode = "projectile" | "density" | "buoyancy" | "pendulum" | "pressure" | "momentum" | "spring" | "heat" | "circular" | "power" | "freefall" | "friction" | "work" | "ohm" | "series" | "parallel" | "wave" | "lens" | "expansion" | "efficiency" | "kinetic" | "hydrostatic" | "electric-power" | "vectors" | "specific-heat";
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
 power:{title:"القدرة والشغل",intro:"غيّر الشغل والزمن لملاحظة القدرة المتوسطة المطلوبة لإنجاز المهمة.",a:"الشغل",aUnit:"جول",aMin:10,aMax:5000,b:"الزمن",bUnit:"ثانية",bMin:1,bMax:120,formula:"القدرة = الشغل ÷ الزمن"},
 freefall:{title:"السقوط الحر",intro:"غيّر زمن السقوط وارتفاع البداية لمقارنة المسافة والسرعة في نموذج مثالي دون مقاومة هواء.",a:"زمن السقوط",aUnit:"ثانية",aMin:1,aMax:10,b:"الارتفاع الابتدائي",bUnit:"متر",bMin:10,bMax:500,formula:"s = ½gt² ، v = gt"},
 friction:{title:"قوة الاحتكاك",intro:"غيّر معامل الاحتكاك والقوة العمودية لحساب مقدار قوة الاحتكاك الحركي.",a:"معامل الاحتكاك × 100",aUnit:"",aMin:1,aMax:100,b:"القوة العمودية",bUnit:"نيوتن",bMin:10,bMax:1000,formula:"قوة الاحتكاك = μN"},
 work:{title:"الشغل المبذول بزاوية",intro:"غيّر القوة والإزاحة والزاوية بينهما لحساب الشغل الميكانيكي.",a:"القوة",aUnit:"نيوتن",aMin:10,aMax:500,b:"الإزاحة",bUnit:"متر × 10",bMin:1,bMax:100,formula:"W = F × d × cos(θ) (θ افتراضية 30°)"},
 ohm:{title:"قانون أوم",intro:"غيّر فرق الجهد والمقاومة لملاحظة تغير شدة التيار في دائرة افتراضية.",a:"فرق الجهد",aUnit:"فولت",aMin:1,aMax:24,b:"المقاومة",bUnit:"أوم",bMin:1,bMax:120,formula:"I = V ÷ R"},
 series:{title:"المقاومات على التوالي",intro:"غيّر قيمتي مقاومتين واحسب المقاومة المكافئة والتيار في دائرة توالي.",a:"المقاومة الأولى",aUnit:"أوم",aMin:1,aMax:100,b:"المقاومة الثانية",bUnit:"أوم",bMin:1,bMax:100,formula:"Rₑq = R₁ + R₂"},
 parallel:{title:"المقاومات على التوازي",intro:"غيّر قيمتي مقاومتين واحسب المقاومة المكافئة في دائرة توازي.",a:"المقاومة الأولى",aUnit:"أوم",aMin:1,aMax:100,b:"المقاومة الثانية",bUnit:"أوم",bMin:1,bMax:100,formula:"1/Rₑq = 1/R₁ + 1/R₂"},
 wave:{title:"خصائص الموجة",intro:"غيّر التردد والطول الموجي واحسب سرعة انتشار الموجة.",a:"التردد",aUnit:"Hz",aMin:1,aMax:100,b:"الطول الموجي",bUnit:"متر × 10",bMin:1,bMax:100,formula:"v = f × λ"},
 lens:{title:"معادلة العدسة الرقيقة",intro:"غيّر البعد البؤري وبعد الجسم لحساب بعد الصورة وتحديد طبيعتها في نموذج عدسة مجمعة.",a:"البعد البؤري",aUnit:"سم",aMin:5,aMax:50,b:"بعد الجسم",bUnit:"سم",bMin:10,bMax:200,formula:"1/f = 1/u + 1/v"},
 expansion:{title:"التمدد الحراري الخطي",intro:"غيّر معامل التمدد وطول الجسم والتغير في درجة الحرارة لحساب التغير في الطول.",a:"معامل التمدد × 10⁶",aUnit:"/°C",aMin:5,aMax:30,b:"التغير في درجة الحرارة",bUnit:"°C",bMin:1,bMax:100,formula:"ΔL = α × L × ΔT (طول ابتدائي 1 m)"},
 efficiency:{title:"كفاءة تحويل الطاقة",intro:"قارن الطاقة النافعة بالطاقة الداخلة لحساب كفاءة جهاز افتراضي.",a:"الطاقة النافعة",aUnit:"J",aMin:1,aMax:1000,b:"الطاقة الداخلة",bUnit:"J",bMin:1,bMax:1000,formula:"الكفاءة = الطاقة النافعة ÷ الطاقة الداخلة × 100%"},
 kinetic:{title:"الطاقة الحركية",intro:"غيّر كتلة جسم وسرعته لمقارنة أثر كل منهما في طاقته الحركية.",a:"الكتلة",aUnit:"kg",aMin:1,aMax:100,b:"السرعة",bUnit:"m/s",bMin:1,bMax:60,formula:"Eₖ = ½mv²"},
 hydrostatic:{title:"الضغط الهيدروستاتيكي",intro:"استكشف أثر عمق النقطة وكثافة السائل في ضغط السائل الساكن.",a:"عمق النقطة",aUnit:"m × 10",aMin:1,aMax:100,b:"كثافة السائل",bUnit:"kg/m³",bMin:700,bMax:1400,formula:"P = ρgh"},
 "electric-power":{title:"القدرة الكهربائية",intro:"غيّر شدة التيار والمقاومة لحساب القدرة المستهلكة في مقاومة افتراضية.",a:"شدة التيار",aUnit:"A × 10",aMin:1,aMax:100,b:"المقاومة",bUnit:"Ω",bMin:1,bMax:200,formula:"P = I²R"},
 vectors:{title:"محصلة متجهين متعامدين",intro:"غيّر مركبتي متجهين متعامدين واحسب مقدار المحصلة واتجاهها.",a:"المركبة الأفقية",aUnit:"N",aMin:1,aMax:100,b:"المركبة الرأسية",bUnit:"N",bMin:1,bMax:100,formula:"R = √(A² + B²)"},
 "specific-heat":{title:"السعة الحرارية النوعية",intro:"قارن كمية الحرارة اللازمة لتسخين مواد مختلفة عند ثبات الكتلة والتغير الحراري.",a:"الكتلة",aUnit:"kg",aMin:1,aMax:50,b:"التغير الحراري",bUnit:"°C",bMin:1,bMax:100,formula:"Q = mcΔT (c افتراضية = 900 J/kg·°C)"}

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
   case "freefall":{const distance=Math.min(b,0.5*9.81*a*a);return [{label:"مسافة السقوط",value:distance.toFixed(2),unit:"متر"},{label:"السرعة عند نهاية السقوط أو ملامسة الأرض",value:Math.sqrt(2*9.81*distance).toFixed(2),unit:"م/ث"}];}
   case "friction":return [{label:"قوة الاحتكاك",value:(a/100*b).toFixed(2),unit:"نيوتن"},{label:"معامل الاحتكاك",value:(a/100).toFixed(2),unit:""}];
   case "work":return [{label:"الشغل المبذول",value:(a*(b/10)*Math.cos(Math.PI/6)).toFixed(2),unit:"جول"},{label:"الزاوية",value:"30",unit:"درجة"}];
   case "ohm":return [{label:"شدة التيار",value:(a/b).toFixed(3),unit:"أمبير"},{label:"القدرة الكهربائية",value:(a*a/b).toFixed(2),unit:"وات"}];
   case "series":return [{label:"المقاومة المكافئة",value:String(a+b),unit:"أوم"},{label:"التيار عند جهد 12 V",value:(12/(a+b)).toFixed(3),unit:"أمبير"}];
   case "parallel":return [{label:"المقاومة المكافئة",value:(a*b/(a+b)).toFixed(3),unit:"أوم"},{label:"التيار عند جهد 12 V",value:(12*(a+b)/(a*b)).toFixed(3),unit:"أمبير"}];
   case "wave":return [{label:"سرعة انتشار الموجة",value:(a*b/10).toFixed(2),unit:"م/ث"},{label:"الطول الموجي",value:(b/10).toFixed(2),unit:"متر"}];
   case "lens":{const f=a,u=b;const v=1/(1/f-1/u);return [{label:"بعد الصورة",value:Number.isFinite(v)?v.toFixed(2):"عند اللانهاية",unit:"سم"},{label:"طبيعة الصورة",value:u>a?"حقيقية":"افتراضية",unit:"في النموذج"}];}
   case "expansion":return [{label:"التغير في الطول",value:(a/1e6*b).toFixed(6),unit:"متر"},{label:"الطول النهائي",value:(1+a/1e6*b).toFixed(6),unit:"متر"}];
   case "efficiency":return [{label:"الكفاءة",value:(a/b*100).toFixed(2),unit:"%"},{label:"الطاقة المفقودة",value:String(Math.max(0,b-a)),unit:"جول"}];
   case "kinetic":return [{label:"الطاقة الحركية",value:(0.5*a*b*b).toFixed(2),unit:"جول"},{label:"كمية الحركة",value:String(a*b),unit:"kg·m/s"}];
   case "hydrostatic":return [{label:"الضغط الهيدروستاتيكي",value:(b*9.81*a/10).toFixed(2),unit:"Pa"},{label:"العمق",value:(a/10).toFixed(1),unit:"m"}];
   case "electric-power":return [{label:"القدرة الكهربائية",value:((a/10)**2*b).toFixed(2),unit:"W"},{label:"فرق الجهد",value:(a/10*b).toFixed(2),unit:"V"}];
   case "vectors":return [{label:"مقدار المحصلة",value:Math.sqrt(a*a+b*b).toFixed(2),unit:"N"},{label:"زاوية المحصلة",value:(Math.atan2(b,a)*180/Math.PI).toFixed(2),unit:"درجة"}];
   case "specific-heat":return [{label:"كمية الحرارة",value:(a*900*b).toLocaleString("en-US"),unit:"J"},{label:"السعة الحرارية للعينة",value:(a*900).toFixed(0),unit:"J/°C"}];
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
