import Link from "next/link";
const areas = [
  { icon: "⚗️", title: "الكيمياء", detail: "تفاعلات ومحاكاة وتجارب", href: "/labs/chemistry", color: "violet" },
  { icon: "⚡", title: "الفيزياء", detail: "قوانين وحركة ودوائر", href: "/labs/physics", color: "blue" },
  { icon: "🧬", title: "الأحياء", detail: "خلايا ووراثة وأجهزة", href: "/labs/biology", color: "green" },
  { icon: "🫀", title: "التشريح", detail: "نماذج تفاعلية لجسم الإنسان", href: "/labs/anatomy", color: "rose" },
  { icon: "🌌", title: "علوم الأرض والفضاء", detail: "الكون والطبيعة والبيئة", href: "/labs/general-science", color: "amber" },
  { icon: "📐", title: "الرياضيات والهندسة", detail: "أشكال وعلاقات ونماذج 3D", href: "/labs/models-3d", color: "cyan" },
];
const pathways = [
  { icon: "🎓", title: "الكورسات", text: "تعلّم مع مدرسين متخصصين", href: "/courses", tag: "تعلم منظم" },
  { icon: "🧪", title: "المعامل الافتراضية", text: "جرّب المفاهيم العلمية بنفسك", href: "/labs", tag: "تعلّم بالتجربة" },
  { icon: "📝", title: "مركز الاختبارات", text: "تدرّب وتابع تطور مستواك", href: "/practice", tag: "قيّم تقدمك" },
  { icon: "🤖", title: "المساعد الذكي", text: "اسأل واحصل على شرح مبسط", href: "/assistant", tag: "مساعدة فورية" },
];
const stages = ["ابتدائي", "إعدادي", "ثانوي"];
const highlights = [
  ["01", "افهم", "شرح واضح ومحتوى مرتب حسب المادة والمرحلة."],
  ["02", "جرّب", "حوّل المفاهيم إلى تجارب ومحاكاة تفاعلية."],
  ["03", "تقدّم", "اختبارات وسجل أداء يساعدك تعرف مستواك."],
];
export default function HomePage() {
  return <main className="nova-home" dir="rtl">
    <header className="nova-header"><div className="nova-wrap nova-nav">
      <Link className="nova-brand" href="/"><span className="nova-logo">V<span>✦</span></span><span><b>VIRTUAL LABS</b><small>منصة التعلم الذكي</small></span></Link>
      <nav className="nova-links"><Link href="/labs">المعامل</Link><Link href="/courses">الكورسات</Link><Link href="/practice">الاختبارات</Link><Link href="/assistant">المساعد الذكي</Link></nav>
      <div className="nova-actions"><Link className="nova-signin" href="/login">تسجيل الدخول</Link><Link className="nova-cta" href="/login">ابدأ رحلتك <span>↗</span></Link></div>
    </div></header>
    <section className="nova-hero"><div className="nova-wrap nova-hero-grid">
      <div className="nova-hero-copy"><div className="nova-pill"><i/> مساحة واحدة لكل تجربة تعلم</div>
        <h1>التعليم مش مجرد<br/><em>معلومة بتسمعها.</em></h1>
        <p>افهم الفكرة، جرّبها في المعمل، اختبر نفسك، وخلّي كل خطوة تقرّبك من هدفك. رحلة تعليمية متكاملة تبدأ من هنا.</p>
        <div className="nova-hero-buttons"><Link className="nova-cta nova-cta-xl" href="/labs">اكتشف المعامل <span>↗</span></Link><Link className="nova-ghost" href="/courses">استكشف الكورسات</Link></div>
        <div className="nova-proof"><span><b>01</b> تعلّم تفاعلي</span><span><b>02</b> أدوات ذكية</span><span><b>03</b> متابعة مستمرة</span></div>
      </div>
      <div className="nova-visual"><div className="nova-visual-glow"/><div className="nova-orbit nova-orbit-a"/><div className="nova-orbit nova-orbit-b"/>
        <div className="nova-panel"><div className="nova-panel-head"><span>VIRTUAL LAB / 001</span><i>● LIVE EXPERIENCE</i></div><div className="nova-molecule"><span>✦</span><b>V</b></div><div className="nova-panel-title">من السؤال إلى الاكتشاف</div><div className="nova-panel-sub">LEARN · EXPLORE · CREATE</div><div className="nova-panel-foot"><span>تجربة تعليمية تفاعلية</span><span>↗</span></div></div>
        <div className="nova-float nova-float-top"><b>⚛</b><span>محاكاة علمية<small>تعلّم بالتجربة</small></span></div><div className="nova-float nova-float-bottom"><b>⌁</b><span>تقدمك الدراسي<small>خطوة بخطوة</small></span></div>
      </div>
    </div><div className="nova-wrap nova-stagebar"><span>مسارات تعليمية تناسبك</span><div>{stages.map((s)=><Link href="/labs" key={s}>{s}<span>↗</span></Link>)}</div></div></section>
    <section className="nova-section"><div className="nova-wrap"><div className="nova-section-head"><div><span className="nova-eyebrow">EXPLORE THE LABS</span><h2>كل مادة… عالم تقدر تستكشفه</h2><p>ادخل إلى مساحة المادة واكتشف التجارب والمحاكاة المرتبطة بها.</p></div><Link className="nova-text-link" href="/labs">عرض كل المعامل ↗</Link></div>
      <div className="nova-subjects">{areas.map((a,i)=><Link className="nova-subject" href={a.href} key={a.title}><span className={"nova-subject-icon "+a.color}>{a.icon}</span><span className="nova-subject-copy"><small>LAB / 0{i+1}</small><b>{a.title}</b><em>{a.detail}</em></span><span className="nova-subject-arrow">↗</span></Link>)}</div>
    </div></section>
    <section className="nova-path-section"><div className="nova-wrap"><div className="nova-section-head"><div><span className="nova-eyebrow">YOUR LEARNING SPACE</span><h2>أدوات رحلتك التعليمية</h2><p>ابدأ من المكان المناسب لاحتياجك، وكل الأدوات متصلة في تجربة واحدة.</p></div></div>
      <div className="nova-pathways">{pathways.map((p,i)=><Link className="nova-path" href={p.href} key={p.title}><div className="nova-path-top"><span>{p.icon}</span><small>{p.tag}</small></div><h3>{p.title}</h3><p>{p.text}</p><b>استكشف القسم <span>↗</span></b><i>0{i+1}</i></Link>)}</div>
    </div></section>
    <section className="nova-method"><div className="nova-wrap nova-method-grid"><div><span className="nova-eyebrow">A BETTER WAY TO LEARN</span><h2>مشاهدة، تجربة،<br/><em>ثم إتقان.</em></h2><p>التعلم الحقيقي بيبدأ لما تربط المعلومة بالتطبيق. المنصة بتجمع الشرح والتجربة والتقييم في مسار واحد.</p><Link className="nova-cta" href="/practice">ابدأ التدريب <span>↗</span></Link></div><div className="nova-steps">{highlights.map(([n,t,d])=><article key={n}><b>{n}</b><div><h3>{t}</h3><p>{d}</p></div><span>↗</span></article>)}</div></div></section>
    <section className="nova-teacher"><div className="nova-wrap nova-teacher-inner"><div><span className="nova-eyebrow">FOR EDUCATORS</span><h2>للمدرسين… اصنع تجربة تعليمية مختلفة.</h2><p>قدّم طلبك كمدرس، وأنشئ كورساتك واربط الدروس بالواجبات والاختبارات.</p></div><Link href="/login" className="nova-cta">مساحة المدرسين <span>↗</span></Link></div></section>
    <footer className="nova-footer"><div className="nova-wrap nova-footer-inner"><Link className="nova-brand" href="/"><span className="nova-logo">V<span>✦</span></span><span><b>VIRTUAL LABS</b><small>منصة التعلم الذكي</small></span></Link><p>افهم. جرّب. اكتشف.</p><div><Link href="/labs">المعامل</Link><Link href="/courses">الكورسات</Link><Link href="/login">تسجيل الدخول</Link></div><small>© {new Date().getFullYear()} Virtual Labs</small></div></footer>
  </main>;
}
