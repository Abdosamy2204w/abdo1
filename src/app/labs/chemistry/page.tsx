import Link from "next/link";

const experiments = [
  { id: "chemistry-1", icon: "🧪", title: "التفاعلات الكيميائية", description: "شاهد اتحاد المواد المتفاعلة وتكوّن نواتج جديدة.", level: "مبتدئ", duration: "12 دقيقة" },
  { id: "chemistry-2", icon: "⚛️", title: "تركيز وسرعة التصادمات", description: "غيّر تركيز الجسيمات ولاحظ أثره في عدد التصادمات.", level: "متوسط", duration: "12 دقيقة" },
  { id: "chemistry-3", icon: "⚗️", title: "الاتزان الكيميائي", description: "استكشف تأثير التركيز ودرجة الحرارة على حالة الاتزان.", level: "متوسط", duration: "15 دقيقة" },
  { id: "chemistry-4", icon: "🧬", title: "تركيب الذرة", description: "استكشف البروتونات والنيوترونات والإلكترونات من خلال نموذج تفاعلي.", level: "مبتدئ", duration: "12 دقيقة" },
  { id: "chemistry-5", icon: "🔗", title: "الروابط الجزيئية", description: "تعرف على نماذج الروابط بين الذرات.", level: "متوسط", duration: "14 دقيقة" },
  { id: "chemistry-6", icon: "🧫", title: "الرقم الهيدروجيني pH", description: "استكشف الأحماض والقواعد والمواد المتعادلة.", level: "متوسط", duration: "12 دقيقة" },
  { id: "chemistry-7", icon: "⚖️", title: "موازنة المعادلات الكيميائية", description: "تعلم كيفية موازنة المعادلات وفهم قانون حفظ الكتلة.", level: "مبتدئ", duration: "10 دقائق" },
  { id: "chemistry-8", icon: "🌡️", title: "سرعة التفاعلات", description: "افهم تأثير المتغيرات المختلفة على سرعة التفاعل في نموذج تعليمي رقمي.", level: "متقدم", duration: "20 دقيقة" },
  { id: "chemistry-9", icon: "🔬", title: "الجدول الدوري", description: "استكشف العناصر وبعض خصائصها.", level: "مبتدئ", duration: "15 دقيقة" },
];

export default function ChemistryPage() {
  return (
    <main className="container py-12 md:py-16" dir="rtl">
      <Link href="/labs" className="font-bold text-emerald-700">← جميع المعامل</Link>
      <section className="mt-6 overflow-hidden rounded-3xl bg-gradient-to-br from-[#064e3b] via-[#047857] to-emerald-600 p-8 text-white shadow-xl md:p-10">
        <div className="text-5xl">⚗️</div>
        <h1 className="mt-4 text-3xl font-black md:text-4xl">معمل الكيمياء الافتراضي</h1>
        <p className="mt-3 max-w-3xl leading-8 text-emerald-100">استكشف الذرات والجزيئات والتفاعلات والاتزان من خلال محاكاة مستقلة لكل تجربة.</p>
        <div className="mt-5 inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-bold">{experiments.length} تجارب تفاعلية</div>
      </section>
      <section className="mt-12">
        <h2 className="section-title">اختر تجربتك</h2>
        <p className="section-description">كل تجربة لها نموذجها العلمي وأدوات التحكم الخاصة بها.</p>
        <div className="grid-labs mt-7">
          {experiments.map((experiment) => (
            <article className="card flex flex-col" key={experiment.id}>
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-emerald-50 text-3xl">{experiment.icon}</div>
              <h3 className="mt-4 text-lg font-black text-slate-900">{experiment.title}</h3>
              <p className="mt-2 flex-1 leading-8 text-slate-500">{experiment.description}</p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-slate-500"><span className="rounded-full bg-slate-100 px-3 py-1">{experiment.level}</span><span className="rounded-full bg-slate-100 px-3 py-1">{experiment.duration}</span></div>
              <Link href={`/experiments/${experiment.id}`} className="primary-button mt-5 w-full">ابدأ التجربة ←</Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
