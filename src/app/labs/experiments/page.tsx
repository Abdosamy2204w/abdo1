import Link from "next/link";
import "../../reference-home.css";
import "../../reference-directory.css";

const groups = [
 {title:"الفيزياء",description:"الحركة والقوى والطاقة والكهرباء والضوء والموجات",items:[
  ["physics-1","محاكاة الحركة","تغيير السرعة والزمن وملاحظة المسافة"],
  ["physics-2","القوى والاحتكاك","تجربة تأثير القوة والكتلة والاحتكاك"],
  ["physics-3","الدوائر الكهربائية","استكشاف الجهد والمقاومة والتيار"],
  ["physics-4","الشغل والقدرة والطاقة","تغيير المتغيرات ومقارنة النتائج"],
  ["physics-5","الموجات","التحكم في التردد والسعة"],
  ["physics-6","العدسات والبصريات","استكشاف تكون الصور"],
  ["physics-7","حركة المقذوفات","تغيير سرعة الإطلاق وزاوية القذف وملاحظة المدى والارتفاع"],
  ["physics-8","الكثافة والكتلة والحجم","تغيير الكتلة والحجم وحساب كثافة المادة"],
  ["physics-9","قوة الطفو ومبدأ أرخميدس","حساب قوة الطفو من خصائص السائل المزاح"],
  ["physics-10","البندول البسيط","استكشاف أثر طول الخيط والجاذبية في الزمن الدوري"],
  ["physics-11","الضغط والقوة والمساحة","تغيير القوة والمساحة وملاحظة الضغط"],
  ["physics-12","كمية الحركة","حساب كمية الحركة والطاقة الحركية"],
  ["physics-13","قانون هوك والنابض","تغيير ثابت النابض والاستطالة وحساب القوة المرنة"],
  ["physics-14","الحرارة والطاقة الحرارية","حساب كمية الحرارة مع تغير الكتلة ودرجة الحرارة"],
  ["physics-15","الحركة الدائرية","استكشاف التسارع المركزي وعلاقته بالسرعة ونصف القطر"],
  ["physics-16","القدرة والشغل","تغيير الشغل والزمن وحساب القدرة المتوسطة"],
 ]},
 {title:"الكيمياء",description:"الذرة والروابط والتفاعلات والاتزان والأحماض والقواعد",items:[
  ["chemistry-1","التفاعلات الكيميائية","استكشاف المواد المتفاعلة والنواتج"],
  ["chemistry-2","التركيز والتصادمات","تغيير التركيز وملاحظة التصادمات"],
  ["chemistry-3","الاتزان الكيميائي","تأثير التركيز ودرجة الحرارة"],
  ["chemistry-4","تركيب الذرة","استكشاف مكونات الذرة"],
  ["chemistry-5","الروابط الجزيئية","بناء نماذج الروابط بين الذرات"],
  ["chemistry-6","الرقم الهيدروجيني pH","مقارنة الأحماض والقواعد والمتعادل"],
  ["chemistry-7","وزن المعادلات الكيميائية","موازنة المعادلات"],
  ["chemistry-8","سرعة التفاعلات","العوامل المؤثرة في سرعة التفاعل"],
  ["chemistry-9","الجدول الدوري","استكشاف العناصر وخصائصها"],
  ["chemistry-10","قانون بويل للغازات","العلاقة بين ضغط الغاز وحجمه عند ثبوت الحرارة"],
  ["chemistry-11","قانون شارل","تغير حجم الغاز مع درجة الحرارة المطلقة"],
  ["chemistry-12","قانون الغاز المثالي","تغيير الضغط والحرارة وحساب حجم الغاز"],
  ["chemistry-13","ذوبانية المواد","أثر درجة الحرارة وكتلة الماء في الذوبانية"],
  ["chemistry-14","المعايرة الحمضية القاعدية الافتراضية","متابعة المولات المضافة ونقطة التكافؤ"],
  ["chemistry-15","الحسابات الستوكيومترية","حساب كمية الناتج من النسبة المولية"],
  ["chemistry-16","طاقة التنشيط","أثر طاقة التنشيط والحرارة في سرعة التفاعل"],
  ["chemistry-17","الخلية الجلفانية","حساب فرق الجهد القياسي لنصفي الخلية"],
  ["chemistry-18","تركيز المحاليل المولاري","حساب المولارية بتغيير المذاب والحجم"],
  ["chemistry-19","النسبة المئوية للمردود","مقارنة الناتج الفعلي بالنظري"],
 ]},
 {title:"الأحياء",description:"الخلية والوراثة والعمليات الحيوية",items:[
  ["biology-1","الانتشار","حركة الجزيئات وفق تدرج التركيز"],
  ["biology-2","الخاصية الأسموزية","حركة الماء عبر غشاء شبه منفذ"],
  ["biology-3","الانقسام الميتوزي","مراحل انقسام الخلية"],
  ["biology-4","البناء الضوئي","دور الضوء والماء وثاني أكسيد الكربون"],
  ["biology-5","التنفس الخلوي","إنتاج الطاقة داخل الخلية"],
  ["biology-6","تضاعف DNA","استكشاف تضاعف المادة الوراثية"],
  ["biology-7","الانقسام الميوزي","مراحل الانقسام الاختزالي"],
  ["biology-8","نشاط الإنزيمات","أثر درجة الحرارة والرقم الهيدروجيني في النشاط الإنزيمي"],
  ["biology-9","الوراثة ومربع بانيت","احتمالات انتقال الأليلات والأنماط الجينية"],
  ["biology-10","الانتخاب الطبيعي","تغير شيوع صفة وراثية عبر الأجيال"],
  ["biology-11","اتزان النظام البيئي","أثر الموارد والضغط البيئي في القدرة الاستيعابية"],
  ["biology-12","النتح في النبات","أثر الضوء والرطوبة في معدل النتح"],
  ["biology-13","نمو الجماعات الحيوية","تغير حجم الجماعة مع النمو والموارد"],
  ["biology-14","معدل التنفس الخلوي","مؤشر إنتاج الطاقة مع توفر الجلوكوز والأكسجين"],
  ["biology-15","الاستجابة المناعية","أثر التعرف المناعي والذاكرة في الاستجابة"],
  ["biology-16","الشبكة الغذائية","انتقال الطاقة بين المستويات الغذائية"],
  ["biology-17","الاتزان الداخلي","أثر كفاءة التنظيم في تقليل الانحراف"],
 ]},
 {title:"التشريح ووظائف الأعضاء",description:"أجهزة جسم الإنسان ونماذجها التعليمية",items:[
  ["anatomy-1","الجهاز الدوري","مسار الدم بين القلب والرئتين والجسم"],
  ["anatomy-2","الجهاز التنفسي","الشهيق والزفير"],
  ["anatomy-3","الجهاز العصبي","استكشاف مسار الفعل المنعكس"],
  ["anatomy-4","الجهاز الهضمي","رحلة الطعام داخل الجهاز الهضمي"],
  ["anatomy-5","الجهاز العضلي","حركة العضلات أثناء ثني ومد الذراع"],
  ["anatomy-6","الجهاز الهيكلي","العظام ووظائفها"],
 ]},
];

export default function ExperimentsCatalogPage(){
 const total=groups.reduce((sum,g)=>sum+g.items.length,0);
 return <main className="edu-directory" dir="rtl">
  <header className="edu-dir-hero"><div className="edu-dir-wrap">
   <Link href="/labs" className="edu-dir-breadcrumb">المعامل الافتراضية ←</Link>
   <h1>مكتبة التجارب التفاعلية</h1>
   <p>اختار التجربة، افتح المحاكاة، وغيّر المتغيرات بنفسك لاستكشاف النتيجة.</p>
   <div className="mt-5 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-extrabold text-white">{total} تجربة تفاعلية متاحة حالياً</div>
  </div></header>
  <section className="edu-dir-wrap py-10 md:py-14">
   <div className="mb-8 flex flex-wrap items-end justify-between gap-3"><div><span className="edu-section-kicker">INTERACTIVE EXPERIMENT LIBRARY</span><h2 className="mt-2 text-3xl font-black text-emerald-950">كل التجارب حسب التخصص</h2></div><Link href="/labs/world" className="edu-dir-back">🎮 افتح العالم الافتراضي ←</Link></div>
   <div className="space-y-10">{groups.map(group=><section key={group.title}>
    <div className="mb-4"><h3 className="text-2xl font-black text-emerald-950">{group.title}</h3><p className="mt-1 text-sm text-emerald-800">{group.description}</p></div>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{group.items.map(([id,title,description],index)=><Link key={id} href={`/experiments/${id}`} className="group rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg">
     <div className="mb-4 flex items-center justify-between"><span className="grid size-10 place-items-center rounded-xl bg-emerald-50 font-black text-emerald-800">{String(index+1).padStart(2,"0")}</span><span className="text-xs font-bold text-emerald-700">تجربة تفاعلية ↗</span></div>
     <h4 className="text-lg font-black text-slate-900 group-hover:text-emerald-800">{title}</h4><p className="mt-2 text-sm leading-7 text-slate-600">{description}</p>
    </Link>)}</div>
   </section>)}</div>
   <p className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-950">المكتبة دي بتعرض التجارب الموجودة والمنفذة حالياً في المشروع، ومش معناها إن كل تجارب المناهج المصرية أو كل التجارب العلمية اتضافت بالفعل. هنضيف تجارب جديدة على دفعات بعد تجهيز محاكاة تفاعلية واختبارها.</p>
  </section>
 </main>;
}
