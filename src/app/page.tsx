
const laboratories = [
{
icon: "⚗️",
title: "معمل الكيمياء",
description: "اكتشف التفاعلات الكيميائية والجزيئات والمعادلات من خلال تجارب افتراضية تفاعلية.",
color: "#E8F5FF",
href: "/labs/chemistry",
},
{
icon: "⚙️",
title: "معمل الفيزياء",
description: "استكشف الحركة والقوى والطاقة والكهرباء والضوء باستخدام المحاكاة.",
color: "#FFF3E8",
href: "/labs/physics",
},
{
icon: "🧬",
title: "معمل الأحياء",
description: "تعرف على الخلايا والأنسجة والعمليات الحيوية بطريقة تفاعلية.",
color: "#E8FAF1",
href: "/labs/biology",
},
{
icon: "🫀",
title: "معمل التشريح",
description: "استكشف جسم الإنسان وأجهزته من خلال نماذج تشريحية ثلاثية الأبعاد.",
color: "#FCEEF3",
href: "/labs/anatomy",
},
{
icon: "🌍",
title: "العلوم العامة",
description: "اكتشف الفضاء والأرض والبيئة والظواهر الطبيعية.",
color: "#F1EEFF",
href: "/labs/general-science",
},
];

export default function HomePage() {
return (
<main>
<header
style={{
background: "white",
borderBottom: "1px solid var(--border)",
position: "sticky",
top: 0,
zIndex: 10,
}}
>
<div
className="container"
style={{
minHeight: 76,
display: "flex",
alignItems: "center",
justifyContent: "space-between",
gap: 20,
flexWrap: "wrap",
}}
>
<a href="/" style={{ fontSize: 21, fontWeight: 800, color: "var(--primary)" }}>
🔬 Virtual Labs
</a>

<nav style={{ display: "flex", gap: 20, flexWrap: "wrap", fontWeight: 600 }}>
<a href="/">الرئيسية</a>
<a href="#laboratories">المعامل</a>
<a href="#features">مميزاتنا</a>
</nav>

<a href="/login" className="primary-button">
دخول الطالب
</a>
</div>
</header>

<section
style={{
background: "linear-gradient(135deg, #102B50, #174B70)",
color: "white",
padding: "90px 0",
overflow: "hidden",
}}
>
<div className="container">
<div style={{ maxWidth: 760 }}>
<span
style={{
background: "rgba(72,214,187,0.15)",
color: "#48D6BB",
padding: "8px 16px",
borderRadius: 30,
fontWeight: 700,
}}
>
مستقبل التعليم العلمي يبدأ هنا
</span>

<h1
style={{
fontSize: "clamp(2.2rem, 6vw, 4rem)",
lineHeight: 1.4,
margin: "25px 0 15px",
fontWeight: 800,
}}
>
تعلّم العلوم من خلال
<span style={{ color: "#48D6BB" }}> التجربة والاكتشاف</span>
</h1>

<p style={{ fontSize: 18, lineHeight: 2, color: "#D6E4F0" }}>
ادخل عالم المعامل الافتراضية، ونفّذ التجارب العلمية،
واستكشف المفاهيم المعقدة، وتعلّم بمساعدة الذكاء الاصطناعي.
</p>

<div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 30 }}>
<a href="#laboratories" className="primary-button" style={{ background: "#48D6BB", color: "#102B50" }}>
استكشف المعامل ←
</a>
<a href="#features" className="secondary-button">
اكتشف المنصة
</a>
</div>
</div>
</div>
</section>

<section id="laboratories" className="section">
<div className="container">
<h2 className="section-title">استكشف معاملنا الافتراضية</h2>
<p className="section-description">
خمسة مجالات علمية تتيح لك التعلم والاستكشاف من مكان واحد.
</p>

<div className="grid-labs" style={{ marginTop: 30 }}>
{laboratories.map((lab) => (
<article className="card" key={lab.title}>
<div
style={{
width: 65,
height: 65,
borderRadius: 18,
background: lab.color,
display: "grid",
placeItems: "center",
fontSize: 34,
}}
>
{lab.icon}
</div>

<h3 style={{ color: "var(--primary)", marginTop: 20 }}>
{lab.title}
</h3>

<p style={{ color: "var(--muted)", lineHeight: 1.9 }}>
{lab.description}
</p>

<a
href={lab.href}
style={{
display: "inline-block",
color: "#087F72",
fontWeight: 800,
marginTop: 10,
}}
>
استكشف المعمل ←
</a>
</article>
))}
</div>
</div>
</section>

<section id="features" className="section" style={{ background: "white" }}>
<div className="container">
<h2 className="section-title">تجربة تعليمية مختلفة</h2>

<div className="grid-labs" style={{ marginTop: 30 }}>
{[
["🧪", "تجارب تفاعلية", "غيّر المتغيرات وشاهد النتائج داخل المحاكاة."],
["🤖", "مساعد ذكي", "احصل على شروحات وإجابات ومساعدة تعليمية."],
["📊", "تقييم مستمر", "اختبر فهمك وتابع تقدمك ونتائجك."],
].map(([icon, title, description]) => (
<article className="card" key={title}>
<div style={{ fontSize: 35 }}>{icon}</div>
<h3 style={{ color: "var(--primary)" }}>{title}</h3>
<p style={{ color: "var(--muted)", lineHeight: 1.9 }}>
{description}
</p>
</article>
))}
</div>
</div>
</section>

<section id="team" className="section" style={{ background: "#F1F7FA" }}>
<div className="container">
<h2 className="section-title">فريق إنشاء وتطوير المنصة</h2>
<p className="section-description">بجهود فريق العمل تم تطوير منصة المعامل الافتراضية لتقديم تجربة علمية تفاعلية.</p>
<div className="grid-labs" style={{ marginTop: 30 }}>
{[
["👨‍⚕️", "الدكتور عبدالرحمن سامي"],
["👨‍⚕️", "الدكتور أحمد مجدي"],
["👩‍💻", "الأستاذة منه سامي"],
].map(([icon, name]) => (
<article className="card" key={name} style={{ textAlign: "center" }}>
<div style={{ fontSize: 42 }}>{icon}</div>
<h3 style={{ color: "var(--primary)", marginTop: 12 }}>{name}</h3>
</article>
))}
</div>
</div>
</section>

<footer style={{ background: "#102B50", color: "white", padding: 30 }}>
<div className="container" style={{ textAlign: "center" }}>
<h3>🔬 Virtual Labs</h3>
<p style={{ color: "#CBD5E1" }}>
منصة المعامل الافتراضية — تعلّم، جرّب، اكتشف.
</p>
<p style={{ fontSize: 13, color: "#94A3B8" }}>
تم إنشاء هذا التطبيق من خلال الدكتور عبدالرحمن سامي والدكتور أحمد مجدي والأستاذة منه سامي
جميع الحقوق محفوظة © Virtual Labs
</p>
</div>
</footer>
</main>
);
}
