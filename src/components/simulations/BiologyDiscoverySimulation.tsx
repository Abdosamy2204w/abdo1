"use client";

import { useMemo, useState } from "react";

type Mode = "enzyme" | "inheritance" | "selection" | "ecosystem" | "transpiration" | "population" | "respiration" | "immunity" | "foodweb" | "homeostasis" | "succession" | "biodiversity" | "nitrogen" | "dihybrid" | "inhibition" | "pyramid" | "bacterial" | "photosynthesis" | "hardy-weinberg" | "mutation"|"water-cycle"|"plant-transport"|"cell-cycle"|"decomposition"|"ecosystem-footprint";
const definitions:Record<Mode,{title:string;intro:string;a:string;amin:number;amax:number;b:string;bmin:number;bmax:number;formula:string}> = {
 enzyme:{title:"نشاط الإنزيمات",intro:"استكشف أثر درجة الحرارة ودرجة الحموضة في النشاط النسبي لإنزيم افتراضي، مع وجود قيمة مثلى لكل عامل.",a:"درجة الحرارة °C",amin:0,amax:80,b:"الرقم الهيدروجيني",bmin:1,bmax:14,formula:"النشاط النسبي يتناقص كلما ابتعدت الظروف عن القيم المثلى"},
 inheritance:{title:"الوراثة ومربع بانيت",intro:"غيّر احتمال انتقال الأليل السائد من كل والد، وشاهد النسب المتوقعة للأنماط الجينية في نموذج مبسط.",a:"احتمال الأليل السائد من الوالد الأول %",amin:0,amax:100,b:"احتمال الأليل السائد من الوالد الثاني %",bmin:0,bmax:100,formula:"احتمالات النسل تُحسب بضرب احتمالات انتقال الأليلات"},
 selection:{title:"الانتخاب الطبيعي",intro:"غيّر ميزة البقاء ومعدل التكاثر وشاهد تغير نسبة صفة وراثية عبر أجيال افتراضية.",a:"ميزة البقاء للصفة %",amin:0,amax:100,b:"معدل انتقال الصفة %",bmin:0,bmax:100,formula:"تزداد شيوع الصفة عندما تمنح أصحابها نجاحاً تكاثرياً أعلى"},
 ecosystem:{title:"اتزان النظام البيئي",intro:"غيّر الموارد المتاحة والضغط البيئي لمقارنة القدرة الاستيعابية التقريبية لمجتمع حيوي.",a:"الموارد المتاحة %",amin:10,amax:100,b:"الضغط البيئي %",bmin:0,bmax:100,formula:"القدرة الاستيعابية تتناسب مع الموارد وتقل مع الضغط"},
 transpiration:{title:"النتح في النبات",intro:"استكشف أثر شدة الضوء ورطوبة الهواء في معدل النتح النسبي في نموذج تعليمي.",a:"شدة الضوء %",amin:0,amax:100,b:"رطوبة الهواء %",bmin:0,bmax:100,formula:"يزداد النتح غالباً مع الضوء ويقل مع ارتفاع رطوبة الهواء"},
 population:{title:"نمو الجماعات الحيوية",intro:"غيّر معدل النمو والموارد المتاحة لتقدير حجم جماعة حيوية بعد عدد من الفترات.",a:"معدل النمو لكل فترة %",amin:0,amax:30,b:"الموارد المتاحة %",bmin:10,bmax:100,formula:"N(t) = N₀ × (1 + r)^t مع حد تقريبي للموارد"},
 respiration:{title:"معدل التنفس الخلوي",intro:"قارن مؤشر إنتاج الطاقة عند تغيير توفر الجلوكوز والأكسجين في نموذج مبسط.",a:"توفر الجلوكوز %",amin:0,amax:100,b:"توفر الأكسجين %",bmin:0,bmax:100,formula:"مؤشر إنتاج الطاقة يعتمد على توفر الركائز والظروف"},
 immunity:{title:"الاستجابة المناعية",intro:"استكشف كيف يؤثر مستوى التعرف المناعي وذاكرة المناعة في سرعة الاستجابة الافتراضية.",a:"كفاءة التعرف %",amin:0,amax:100,b:"ذاكرة مناعية %",bmin:0,bmax:100,formula:"مؤشر الاستجابة يجمع التعرف المناعي والذاكرة"},
 foodweb:{title:"الشبكة الغذائية",intro:"غيّر وفرة المنتجين والضغط على المستهلكين لملاحظة أثرهما في الطاقة المتاحة للمستويات الغذائية.",a:"وفرة المنتجين %",amin:0,amax:100,b:"انتقال الطاقة %",bmin:1,bmax:30,formula:"الطاقة المتاحة للمستوى التالي ≈ الطاقة × كفاءة الانتقال"},
 homeostasis:{title:"الاتزان الداخلي",intro:"غيّر شدة المؤثر وكفاءة آلية التنظيم لملاحظة مقدار الانحراف المتبقي عن القيمة المرجعية.",a:"شدة المؤثر %",amin:0,amax:100,b:"كفاءة التنظيم %",bmin:0,bmax:100,formula:"الانحراف المتبقي = المؤثر × (1 − كفاءة التنظيم)"},
 succession:{title:"التعاقب البيئي",intro:"غيّر معدل استعمار الأنواع ومعدل الاضطراب لمتابعة مؤشر تعافي مجتمع بيئي عبر مراحل افتراضية.",a:"معدل الاستعمار %",amin:0,amax:100,b:"شدة الاضطراب %",bmin:0,bmax:100,formula:"مؤشر التعافي = الاستعمار × (1 − الاضطراب)"},
 biodiversity:{title:"قياس التنوع الحيوي",intro:"قارن وفرة الأنواع وتوازن توزيع الأفراد بينها باستخدام مؤشر تنوع مبسط.",a:"عدد الأنواع",amin:1,amax:30,b:"انتظام التوزيع %",bmin:1,bmax:100,formula:"مؤشر التنوع التعليمي يرتفع بزيادة عدد الأنواع وانتظام التوزيع"},
 nitrogen:{title:"دورة النيتروجين",intro:"استكشف أثر نشاط البكتيريا المثبتة ومعدل امتصاص النبات في مخزون النيتروجين المتاح.",a:"نشاط التثبيت البكتيري %",amin:0,amax:100,b:"امتصاص النبات %",bmin:0,bmax:100,formula:"صافي الإضافة النسبية = التثبيت × (1 − الامتصاص)"},
 dihybrid:{title:"الوراثة الثنائية",intro:"غيّر احتمال انتقال الأليل السائد في موضعين وراثيين مستقلين، واحسب احتمال ظهور الصفتين السائدتين معاً.",a:"احتمال الأليل السائد للصفة الأولى %",amin:0,amax:100,b:"احتمال الأليل السائد للصفة الثانية %",bmin:0,bmax:100,formula:"احتمال اجتماع الصفتين السائدتين = p × q"},
 inhibition:{title:"تثبيط نشاط الإنزيم",intro:"قارن أثر تركيز الركيزة وتركيز المثبط في سرعة تفاعل إنزيمي افتراضي وفق نموذج مبسط للتثبيط التنافسي.",a:"تركيز الركيزة النسبي %",amin:1,amax:100,b:"تركيز المثبط النسبي %",bmin:0,bmax:100,formula:"السرعة النسبية تقل مع المثبط وتزداد بزيادة الركيزة"},
 pyramid:{title:"هرم الطاقة البيئي",intro:"غيّر الطاقة عند قاعدة الهرم وكفاءة انتقال الطاقة لمقارنة الطاقة المتاحة في مستويات غذائية متتابعة.",a:"طاقة المنتجين",amin:100,amax:10000,b:"كفاءة الانتقال %",bmin:1,bmax:30,formula:"طاقة المستوى التالي = طاقة المستوى السابق × كفاءة الانتقال"},
 bacterial:{title:"نمو جماعة بكتيرية",intro:"استخدم نموذج نمو أسي مبسط لمقارنة أثر معدل الانقسام والزمن في حجم جماعة افتراضية.",a:"معدل النمو لكل ساعة %",amin:1,amax:100,b:"الزمن بالساعات",bmin:1,bmax:24,formula:"N(t) = N₀ × (1 + r)^t"},
 photosynthesis:{title:"العوامل المحددة للبناء الضوئي",intro:"غيّر شدة الضوء وتركيز ثاني أكسيد الكربون لمقارنة معدل البناء الضوئي النسبي وفق نموذج العامل المحدد.",a:"شدة الضوء %",amin:0,amax:100,b:"ثاني أكسيد الكربون %",bmin:0,bmax:100,formula:"المعدل النسبي يتحدد بالعامل الأقل توافراً في النموذج"},
 "hardy-weinberg":{title:"اتزان هاردي واينبرج",intro:"غيّر تكرار الأليل السائد p واحسب تكرارات الأنماط الجينية المتوقعة في مجتمع مثالي.",a:"تكرار الأليل p %",amin:0,amax:100,b:"حجم العينة الافتراضي",bmin:100, bmax:10000,formula:"p² + 2pq + q² = 1"},
 mutation:{title:"تكرار الطفرات الوراثية",intro:"استكشف أثر معدل حدوث طفرة وعدد الأجيال في تغير تكرار أليل افتراضي بنموذج مبسط.",a:"معدل الطفرة لكل جيل %",amin:0,amax:10,b:"عدد الأجيال",bmin:1,bmax:100,formula:"التغير التراكمي التقريبي يعتمد على معدل الطفرة وعدد الأجيال"},
 "water-cycle":{title:"دورة الماء في الطبيعة",intro:"قارن أثر التبخر والتكاثف في حركة الماء بين سطح الأرض والغلاف الجوي وفق نموذج تعليمي مبسط.",a:"مؤشر التبخر %",amin:1,amax:100,b:"مؤشر التكاثف %",bmin:1,bmax:100,formula:"صافي انتقال الماء للغلاف الجوي = التبخر − التكاثف"},
 "plant-transport":{title:"نقل الماء في النبات",intro:"غيّر قوة السحب الناتجة عن النتح وتوفر الماء في التربة لمقارنة مؤشر انتقال الماء داخل النبات.",a:"قوة السحب بالنتح %",amin:1,amax:100,b:"توفر الماء %",bmin:1,bmax:100,formula:"مؤشر النقل = قوة السحب × توفر الماء"},
 "cell-cycle":{title:"دورة الخلية ومراحلها",intro:"قارن نسبة زمن الطور البيني وزمن الانقسام في دورة خلية افتراضية.",a:"نسبة الطور البيني %",amin:1,amax:99,b:"زمن الدورة الكلي ساعة",bmin:1,bmax:100,formula:"زمن الطور البيني = زمن الدورة × نسبة الطور البيني"},
 decomposition:{title:"تحلل المواد العضوية",intro:"استكشف أثر نشاط المحللات والظروف البيئية في معدل تحلل مادة عضوية افتراضية.",a:"نشاط المحللات %",amin:1,amax:100,b:"ملاءمة الظروف البيئية %",bmin:1,bmax:100,formula:"مؤشر التحلل = نشاط المحللات × ملاءمة الظروف"},
 "ecosystem-footprint":{title:"البصمة البيئية وتجدد الموارد",intro:"قارن معدل استهلاك الموارد بمعدل تجددها لتقدير الضغط النسبي على النظام البيئي.",a:"استهلاك الموارد %",amin:1,amax:100,b:"معدل تجدد الموارد %",bmin:1,bmax:100,formula:"الضغط الصافي = الاستهلاك − التجدد"}
};
export default function BiologyDiscoverySimulation({mode}:{mode:Mode}) {
 const d=definitions[mode];const [a,setA]=useState(Math.round((d.amin+d.amax)/2));const [b,setB]=useState(Math.round((d.bmin+d.bmax)/2));
 const results=useMemo(()=>{
  switch(mode){
   case "enzyme":{const temp=Math.max(0,1-Math.abs(a-37)/43);const ph=Math.max(0,1-Math.abs(b-7)/7);return [{label:"النشاط الإنزيمي النسبي",value:(temp*ph*100).toFixed(1),unit:"%"},{label:"الظروف المثلى التقريبية",value:"37°C و pH 7",unit:"للنموذج"}];}
   case "inheritance":{const p=a/100,q=b/100;return [{label:"احتمال AA",value:(p*q*100).toFixed(1),unit:"%"},{label:"احتمال Aa",value:((p*(1-q)+(1-p)*q)*100).toFixed(1),unit:"%"},{label:"احتمال aa",value:((1-p)*(1-q)*100).toFixed(1),unit:"%"}];}
   case "selection":return [{label:"مؤشر شيوع الصفة بعد جيل",value:(a+(100-a)*b/100).toFixed(1),unit:"من 100"},{label:"ميزة البقاء المدخلة",value:String(a),unit:"%"}];
   case "ecosystem":return [{label:"القدرة الاستيعابية النسبية",value:(a*(1-b/100)).toFixed(1),unit:"وحدة نسبية"},{label:"الضغط البيئي",value:String(b),unit:"%"}];
   case "transpiration":return [{label:"معدل النتح النسبي",value:(a*(1-b/100)).toFixed(1),unit:"%"},{label:"فرق الرطوبة المؤثر",value:String(100-b),unit:"%"}];
   case "population":return [{label:"حجم الجماعة بعد 5 فترات",value:(100*Math.pow(1+a/100,5)*(b/100)).toFixed(0),unit:"فرد افتراضي"},{label:"معدل النمو",value:String(a),unit:"% لكل فترة"}];
   case "respiration":return [{label:"مؤشر إنتاج الطاقة",value:(a*(0.35+0.65*b/100)).toFixed(1),unit:"وحدة نسبية"},{label:"توفر الأكسجين",value:String(b),unit:"%"}];
   case "immunity":return [{label:"مؤشر الاستجابة المناعية",value:(a*(0.5+0.5*b/100)).toFixed(1),unit:"وحدة نسبية"},{label:"مساهمة الذاكرة",value:String(b),unit:"%"}];
   case "foodweb":return [{label:"الطاقة المنتقلة للمستوى التالي",value:(a*b/100).toFixed(2),unit:"وحدة طاقة"},{label:"الطاقة غير المنتقلة",value:(a*(1-b/100)).toFixed(2),unit:"وحدة طاقة"}];
   case "homeostasis":return [{label:"الانحراف المتبقي",value:(a*(1-b/100)).toFixed(1),unit:"وحدة نسبية"},{label:"التصحيح بواسطة التنظيم",value:(a*b/100).toFixed(1),unit:"وحدة نسبية"}];
   case "succession":return [{label:"مؤشر التعافي البيئي",value:(a*(1-b/100)).toFixed(1),unit:"من 100"},{label:"الضغط المتبقي",value:String(b),unit:"%"}];
   case "biodiversity":return [{label:"مؤشر التنوع المبسط",value:(a*(b/100)).toFixed(2),unit:"قيمة نسبية"},{label:"عدد الأنواع",value:String(a),unit:"نوع"}];
   case "nitrogen":return [{label:"صافي الإضافة النسبية",value:(a*(1-b/100)).toFixed(1),unit:"وحدة نسبية"},{label:"النيتروجين الممتص",value:(a*b/100).toFixed(1),unit:"وحدة نسبية"}];
   case "dihybrid":return [{label:"احتمال اجتماع الصفتين السائدتين",value:(a*b/100).toFixed(1),unit:"%"},{label:"احتمال ظهور صفة سائدة واحدة على الأقل",value:(100-(100-a)*(100-b)/100).toFixed(1),unit:"%"}];
   case "inhibition":return [{label:"سرعة التفاعل النسبية",value:(100*a/(a+25)/(1+b/100)).toFixed(1),unit:"وحدة نسبية"},{label:"أثر المثبط",value:String(b),unit:"%"}];
   case "pyramid":return [{label:"طاقة المستهلك الأول",value:(a*b/100).toFixed(1),unit:"وحدة طاقة"},{label:"طاقة المستهلك الثالث",value:(a*Math.pow(b/100,3)).toFixed(2),unit:"وحدة طاقة"}];
   case "bacterial":return [{label:"حجم الجماعة بعد الزمن المحدد",value:(100*Math.pow(1+a/100,b)).toExponential(2),unit:"خلية افتراضية"},{label:"عدد مرات التضاعف التقريبي",value:(b*Math.log2(1+a/100)).toFixed(2),unit:"تضاعف"}];
   case "photosynthesis":return [{label:"معدل البناء الضوئي النسبي",value:Math.min(a,b).toFixed(1),unit:"% من الحد الأعلى"},{label:"العامل المحدد",value:a===b?"كلاهما متساوي":a<b?"شدة الضوء":"ثاني أكسيد الكربون",unit:""}];
   case "hardy-weinberg":{const p=a/100,q=1-p;return [{label:"النمط السائد متماثل الزيجوت p²",value:(p*p*100).toFixed(2),unit:"%"},{label:"النمط غير متماثل الزيجوت 2pq",value:(2*p*q*100).toFixed(2),unit:"%"},{label:"النمط المتنحي متماثل الزيجوت q²",value:(q*q*100).toFixed(2),unit:"%"}];}
   case "mutation":return [{label:"التغير التراكمي التقريبي",value:(100*(1-Math.pow(1-a/100,b))).toFixed(2),unit:"%"},{label:"عدد الأجيال",value:String(b),unit:"جيل"}];
   case "water-cycle":return [{label:"صافي انتقال الماء للغلاف الجوي",value:(a-b).toFixed(1),unit:"وحدة نسبية"},{label:"حالة النموذج",value:a>b?"تبخر صافٍ":a<b?"تكاثف صافٍ":"اتزان",unit:""}];
   case "plant-transport":return [{label:"مؤشر نقل الماء",value:(a*b/100).toFixed(1),unit:"وحدة نسبية"},{label:"العامل الأقل",value:a<b?"قوة السحب":"توفر الماء",unit:""}];
   case "cell-cycle":return [{label:"زمن الطور البيني",value:(a*b/100).toFixed(2),unit:"ساعة"},{label:"زمن الانقسام",value:(b*(1-a/100)).toFixed(2),unit:"ساعة"}];
   case "decomposition":return [{label:"مؤشر التحلل",value:(a*b/100).toFixed(1),unit:"وحدة نسبية"},{label:"العامل البيئي",value:String(b),unit:"% ملاءمة"}];
   case "ecosystem-footprint":return [{label:"الضغط الصافي على الموارد",value:(a-b).toFixed(1),unit:"نقطة نسبية"},{label:"حالة الموارد",value:a>b?"استهلاك أعلى من التجدد":a<b?"التجدد أعلى من الاستهلاك":"توازن",unit:""}];
  }
 },[mode,a,b]);
 return <section className="space-y-6 rounded-2xl bg-emerald-50/60 p-4 md:p-6">
  <div><span className="text-sm font-bold text-emerald-700">محاكاة أحياء تفاعلية</span><h2 className="mt-1 text-2xl font-black text-slate-900">{d.title}</h2><p className="mt-2 leading-8 text-slate-600">{d.intro}</p></div>
  <div className="grid gap-5 md:grid-cols-2">
   <label className="block rounded-xl bg-white p-4 font-bold text-slate-800">{d.a}: <span className="text-emerald-700">{a}</span><input className="mt-4 w-full accent-emerald-600" type="range" min={d.amin} max={d.amax} value={a} onChange={e=>setA(Number(e.target.value))}/><span className="mt-1 flex justify-between text-xs text-slate-500"><span>{d.amin}</span><span>{d.amax}</span></span></label>
   <label className="block rounded-xl bg-white p-4 font-bold text-slate-800">{d.b}: <span className="text-emerald-700">{b}</span><input className="mt-4 w-full accent-emerald-600" type="range" min={d.bmin} max={d.bmax} value={b} onChange={e=>setB(Number(e.target.value))}/><span className="mt-1 flex justify-between text-xs text-slate-500"><span>{d.bmin}</span><span>{d.bmax}</span></span></label>
  </div>
  <div className="grid gap-3 sm:grid-cols-2">{results?.map(item=><div key={item.label} className="rounded-xl border border-emerald-100 bg-white p-5"><p className="text-sm font-bold text-slate-500">{item.label}</p><p className="mt-2 text-3xl font-black text-emerald-700">{item.value}</p><p className="mt-1 text-xs text-slate-500">{item.unit}</p></div>)}</div>
  <div className="rounded-xl bg-emerald-900 p-4 text-white"><p className="text-sm font-bold text-emerald-200">الفكرة العلمية</p><p className="mt-2 text-lg font-black">{d.formula}</p></div>
  <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-slate-600">النماذج هنا مبسطة للتعلم وليست قياسات حيوية حقيقية.</p><button type="button" className="primary-button" onClick={()=>{setA(Math.round((d.amin+d.amax)/2));setB(Math.round((d.bmin+d.bmax)/2));}}>إعادة ضبط التجربة</button></div>
 </section>;
}
