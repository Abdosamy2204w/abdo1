import Link from "next/link";

const topics = [
  { title: "الطاقة وتحولاتها", description: "استكشف أشكال الطاقة وكيف تتحول من شكل إلى آخر.", icon: "⚡", href: "/experiments/physics-4" },
  { title: "الضوء والبصريات", description: "تعرف على انعكاس الضوء وانكساره والعدسات.", icon: "🔦", href: "/experiments/physics-6" },
  { title: "الصوت والموجات", description: "اكتشف خصائص الموجات وانتقال الصوت.", icon: "🌊", href: "/experiments/physics-5" },
  { title: "المادة وخصائصها", description: "تعرف على حالات المادة وخصائصها الفيزيائية.", icon: "🧊" },
  { title: "البيئة والنظام البيئي", description: "استكشف العلاقات بين الكائنات الحية والبيئة.", icon: "🌱" },
  { title: "الفضاء والفلك", description: "اكتشف الكواكب والنجوم والمجرات.", icon: "🪐" },
];

export default function GeneralSciencePage() {
  return (
    <main className="container section" dir="rtl">
      <Link href="/labs" className="secondary-button">← العودة إلى المعامل</Link>
      <h1 className="section-title">معمل العلوم العامة 🔬</h1>
      <p className="section-description">اكتشف الظواهر العلمية من خلال موضوعات وتجارب تعليمية تفاعلية.</p>
      <div className="grid-labs">
        {topics.map((topic) => (
          <article className="card" key={topic.title}>
            <div style={{ fontSize: 40 }}>{topic.icon}</div>
            <h2>{topic.title}</h2>
            <p>{topic.description}</p>
            {topic.href ? (
              <Link href={topic.href} className="primary-button">ابدأ الاستكشاف</Link>
            ) : (
              <span className="secondary-button">قريبًا</span>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}
