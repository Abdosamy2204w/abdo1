const subjects = [
  { icon: "🧪", title: "الكيمياء", description: "الذرة والتفاعلات والروابط والاتزان", href: "/labs/chemistry", tone: "mint" },
  { icon: "⚡", title: "الفيزياء", description: "الحركة والقوى والكهرباء والضوء", href: "/labs/physics", tone: "blue" },
  { icon: "🧬", title: "الأحياء", description: "الخلية والوراثة وأجهزة الكائنات الحية", href: "/labs/biology", tone: "green" },
  { icon: "🫀", title: "التشريح", description: "استكشاف أجهزة جسم الإنسان ونماذجها", href: "/labs/anatomy", tone: "rose" },
  { icon: "🌍", title: "علوم الأرض والفضاء", description: "الكواكب والبيئة والظواهر الطبيعية", href: "/labs/general-science", tone: "violet" },
  { icon: "📐", title: "الرياضيات والهندسة", description: "الأشكال والعلاقات والنماذج الهندسية", href: "/labs/models-3d", tone: "amber" },
];

const grades = [
  "الرابع الابتدائي","الخامس الابتدائي","السادس الابتدائي",
  "الأول الإعدادي","الثاني الإعدادي","الثالث الإعدادي",
  "الأول الثانوي","الثاني الثانوي","الثالث الثانوي",
];

const features = [
  ["🎓","تعلم مع مدرسك","صفحات مدرسين وكورسات منظمة حسب المادة والصف."],
  ["🧫","معامل افتراضية","تجارب تفاعلية ونماذج ثلاثية الأبعاد قابلة للاستكشاف."],
  ["📝","اختبر فهمك","اختبارات تفاعلية وتصحيح تلقائي وسجل لنتائجك."],
  ["💬","اسأل وناقش","منتدى للأسئلة والإجابات داخل كل كورس."],
];

export default function HomePage() {
  return <main className="platform-home" dir="rtl">
    <header className="platform-header">
      <div className="container header-inner">
        <a href="/" className="brand"><span className="brand-mark">V</span><span><b>Virtual Labs</b><small>منصة التعلم الذكي</small></span></a>
        <nav className="main-nav"><a className="active" href="/">الرئيسية</a><a href="/labs">المعامل</a><a href="/courses">الكورسات</a><a href="/teachers">المدرسون</a><a href="/assistant">المساعد الذكي</a><a href="/practice">الاختبارات</a><a href="/labs/models-3d">نماذج 3D</a></nav>
        <div className="header-actions"><a className="login-link" href="/login">تسجيل الدخول</a><a className="join-button" href="/signup">ابدأ مجانًا</a></div>
      </div>
    </header>

    <section className="hero-section">
      <div className="container hero-layout">
        <div className="hero-copy">
          <span className="eyebrow"><i/> منصة تعليمية متكاملة من الابتدائي إلى الثانوي</span>
          <h1>اتعلم بطريقتك،<br/><em>واكتشف العالم بنفسك.</em></h1>
          <p>كورسات مع مدرسين، اختبارات وواجبات، ومعامل افتراضية تخليك تشوف المعلومة وتجرّبها بدل ما تكتفي بحفظها.</p>
          <div className="hero-actions"><a className="join-button large" href="/signup">أنشئ حسابك الآن <span>←</span></a><a className="outline-button" href="/labs">استكشف المعامل</a></div>
          <div className="hero-points"><span>✓ مسارات حسب صفك</span><span>✓ تعلم تفاعلي</span><span>✓ تابع تقدمك</span></div>
        </div>
        <div className="hero-art" aria-label="تصميم تعليمي تفاعلي">
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
          <div className="art-main-card"><div className="art-topline"><span>مختبر المعرفة</span><span className="live-dot">● متاح الآن</span></div><div className="art-atom">⚛</div><b>من الفكرة إلى التجربة</b><small>استكشف • جرّب • افهم</small></div>
          <div className="float-card float-top"><span>🧬</span><b>نماذج تفاعلية</b></div>
          <div className="float-card float-bottom"><span>📈</span><b>تقدمك الدراسي</b></div>
        </div>
      </div>
    </section>

    <section className="trust-strip"><div className="container trust-inner"><span>مساحة واحدة لكل رحلتك التعليمية</span><b>ابتدائي</b><b>إعدادي</b><b>ثانوي</b><b>تعلم تفاعلي</b></div></section>

    <section className="home-section" id="subjects"><div className="container">
      <div className="section-heading"><div><span className="section-kicker">اكتشف وتعلّم</span><h2>اختار المادة وادخل المعمل</h2><p>المعامل تجمع التجارب والمحاكاة حسب المادة والصف الدراسي.</p></div><a className="text-link" href="/labs">كل المعامل ←</a></div>
      <div className="subject-grid">{subjects.map((item)=><a href={item.href} className="subject-card" key={item.title}><span className={"subject-icon "+item.tone}>{item.icon}</span><span className="subject-content"><b>{item.title}</b><small>{item.description}</small></span><span className="subject-arrow">←</span></a>)}</div>
    </div></section>

    <section className="grade-section"><div className="container grade-layout"><div><span className="section-kicker">محتوى مناسب لمرحلتك</span><h2>ابدأ من صفك الدراسي</h2><p>اختر صفك للوصول إلى المحتوى التعليمي والتجارب المناسبة لمرحلتك.</p></div><div className="grade-pills">{grades.map((grade,i)=><a href={"/labs?grade="+(i+4)} key={grade}>{grade}</a>)}</div></div></section>

    <section className="home-section"><div className="container"><div className="section-heading"><div><span className="section-kicker">كل أدواتك في مكان واحد</span><h2>مش مجرد فيديوهات ودروس</h2><p>من أول شرح الدرس لحد حل الاختبار ومناقشة المدرس.</p></div></div><div className="feature-grid">{features.map(([icon,title,desc])=><article className="feature-card" key={title}><span>{icon}</span><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>

    <section className="teacher-cta"><div className="container teacher-cta-inner"><div><span className="section-kicker light">للمعلمين وصناع المحتوى التعليمي</span><h2>أنشئ مساحتك التعليمية</h2><p>قدّم طلب حساب مدرس، أنشئ كورساتك، واربط الفيديوهات بالاختبارات والواجبات.</p></div><a className="white-button" href="/signup?type=teacher">إنشاء حساب مدرس ←</a></div></section>

    <footer className="platform-footer"><div className="container footer-inner"><a href="/" className="brand footer-brand"><span className="brand-mark">V</span><span><b>Virtual Labs</b><small>منصة التعلم الذكي</small></span></a><p>تعلّم، جرّب، واكتشف.</p><div><a href="/labs">المعامل</a><a href="/courses">الكورسات</a><a href="/login">دخول</a></div><small>© {new Date().getFullYear()} Virtual Labs</small></div></footer>
  </main>;
}
