import Link from "next/link";

const experiments = [
  { id: "biology-1", icon: "🫧", title: "الانتشار", description: "شاهد انتقال الجزيئات من منطقة ذات تركيز أعلى إلى منطقة ذات تركيز أقل.", level: "مبتدئ", duration: "10 دقائق" },
  { id: "biology-2", icon: "💧", title: "الخاصية الأسموزية", description: "استكشف حركة الماء عبر الغشاء شبه المنفذ وتأثير اختلاف التركيز.", level: "متوسط", duration: "12 دقيقة" },
  { id: "biology-3", icon: "🔬", title: "الانقسام الميتوزي", description: "تعرف على مراحل انقسام الخلية وتتابع التغيرات داخلها.", level: "متوسط", duration: "15 دقيقة" },
  { id: "biology-4", icon: "🌱", title: "البناء الضوئي", description: "اكتشف كيف تؤثر العوامل المختلفة في عملية البناء الضوئي.", level: "متوسط", duration: "15 دقيقة" },
  { id: "biology-5", icon: "⚡", title: "التنفس الخلوي", description: "تعرف على كيفية حصول الخلية على الطاقة.", level: "متوسط", duration: "15 دقيقة" },
  { id: "biology-6", icon: "🧬", title: "تضاعف DNA", description: "تابع نموذجًا تعليميًا لمراحل تضاعف المادة الوراثية.", level: "متقدم", duration: "18 دقيقة" },
  { id: "biology-7", icon: "🧫", title: "الانقسام الميوزي", description: "استكشف مراحل الانقسام الاختزالي وأهميته.", level: "متقدم", duration: "18 دقيقة" },
];

export default function BiologyPage() {
  return (
    <main className="container" style={{ paddingTop: 45, paddingBottom: 80 }} dir="rtl">
      <Link href="/labs" className="secondary-button">← العودة إلى المعامل</Link>
      <section style={{ background: "linear-gradient(135deg, #123B32, #18845D)", color: "white", padding: 35, borderRadius: 24, marginTop: 25 }}>
        <div style={{ fontSize: 48 }}>🧬</div>
        <h1 style={{ fontSize: 34 }}>معمل الأحياء الافتراضي</h1>
        <p style={{ lineHeight: 2, color: "#DDF7E9" }}>اكتشف الخلايا والعمليات الحيوية والوراثة من خلال محاكاة علمية تفاعلية.</p>
      </section>
      <section style={{ marginTop: 40 }}>
        <h2 className="section-title">تجارب الأحياء</h2>
        <p className="section-description">اختر تجربة لفتح المحاكاة واستكشاف المفاهيم العلمية.</p>
        <div className="grid-labs" style={{ marginTop: 25 }}>
          {experiments.map((experiment) => (
            <article className="card" key={experiment.id}>
              <div style={{ fontSize: 38 }}>{experiment.icon}</div>
              <h2>{experiment.title}</h2>
              <p>{experiment.description}</p>
              <p>المستوى: {experiment.level} · المدة: {experiment.duration}</p>
              <Link href={`/experiments/${experiment.id}`} className="primary-button">ابدأ التجربة</Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
