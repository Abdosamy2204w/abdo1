import Link from "next/link";

const experiments = [
  { id: "anatomy-1", icon: "❤️", title: "الجهاز الدوري", description: "تعرف على القلب والأوعية الدموية ومسار الدورة الدموية.", level: "متوسط", duration: "15 دقيقة" },
  { id: "anatomy-2", icon: "🫁", title: "الجهاز التنفسي", description: "استكشف أعضاء الجهاز التنفسي وآلية تبادل الغازات.", level: "متوسط", duration: "15 دقيقة" },
  { id: "anatomy-3", icon: "🧠", title: "الجهاز العصبي", description: "تعرف على الدماغ والحبل الشوكي والأعصاب ووظائفها.", level: "متقدم", duration: "18 دقيقة" },
  { id: "anatomy-4", icon: "🥗", title: "الجهاز الهضمي", description: "تابع مسار الغذاء وتعرف على أعضاء الجهاز الهضمي.", level: "متوسط", duration: "15 دقيقة" },
  { id: "anatomy-5", icon: "💪", title: "الجهاز العضلي", description: "استكشف مجموعات العضلات ودورها في حركة الجسم.", level: "متوسط", duration: "15 دقيقة" },
  { id: "anatomy-6", icon: "🦴", title: "الجهاز الهيكلي", description: "تعرف على العظام الرئيسية ووظائف الهيكل العظمي.", level: "مبتدئ", duration: "12 دقيقة" },
];

export default function AnatomyPage() {
  return (
    <main className="container" style={{ paddingTop: 45, paddingBottom: 80 }} dir="rtl">
      <Link href="/labs" className="secondary-button">← العودة إلى المعامل</Link>
      <section style={{ background: "linear-gradient(135deg, #40243F, #8D4265)", color: "white", padding: 35, borderRadius: 24, marginTop: 25 }}>
        <div style={{ fontSize: 48 }}>🫀</div>
        <h1 style={{ fontSize: 34 }}>معمل التشريح الافتراضي</h1>
        <p style={{ lineHeight: 2, color: "#F8E7F0" }}>استكشف أجهزة جسم الإنسان ووظائفها من خلال محاكاة تشريحية تعليمية.</p>
      </section>
      <section style={{ marginTop: 40 }}>
        <h2 className="section-title">محاكاة أجهزة الجسم</h2>
        <p className="section-description">اختر جهازًا لفتح المحاكاة والتعرف على أجزائه ووظائفه.</p>
        <div className="grid-labs" style={{ marginTop: 25 }}>
          {experiments.map((experiment) => (
            <article className="card" key={experiment.id}>
              <div style={{ fontSize: 38 }}>{experiment.icon}</div>
              <h2>{experiment.title}</h2>
              <p>{experiment.description}</p>
              <p>المستوى: {experiment.level} · المدة: {experiment.duration}</p>
              <Link href={`/experiments/${experiment.id}`} className="primary-button">استكشف الجهاز</Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
