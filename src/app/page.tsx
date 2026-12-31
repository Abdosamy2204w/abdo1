import Link from "next/link";
import "./home-redesign.css";

const subjects=[
 {icon:"⚗️",name:"الكيمياء",desc:"التفاعلات والعناصر والمعادلات",href:"/labs/chemistry",tone:"mint"},
 {icon:"⚡",name:"الفيزياء",desc:"الحركة والطاقة والكهرباء",href:"/labs/physics",tone:"blue"},
 {icon:"🧬",name:"الأحياء",desc:"الخلايا والوراثة وأجهزة الجسم",href:"/labs/biology",tone:"green"},
 {icon:"🫀",name:"التشريح",desc:"استكشف جسم الإنسان",href:"/labs/anatomy",tone:"rose"},
 {icon:"🌍",name:"العلوم العامة",desc:"الطبيعة والفضاء والبيئة",href:"/labs/general-science",tone:"sand"},
 {icon:"📐",name:"النماذج ثلاثية الأبعاد",desc:"شاهد المفاهيم من كل زاوية",href:"/labs/models-3d",tone:"violet"}
];
const tools=[
 {icon:"🧪",title:"المعامل الافتراضية",desc:"ادخل التجربة وغيّر المتغيرات وشاهد النتيجة بنفسك.",href:"/labs",cta:"ادخل المعمل",tone:"mint"},
 {icon:"🎓",title:"الكورسات التعليمية",desc:"تابع الدروس والواجبات والاختبارات في مكان واحد.",href:"/courses",cta:"تصفح الكورسات",tone:"blue"},
 {icon:"📝",title:"مركز الاختبارات",desc:"تدرّب على الأسئلة وتابع نتائج محاولاتك.",href:"/practice",cta:"ابدأ التدريب",tone:"orange"},
 {icon:"🤖",title:"المساعد الذكي",desc:"اسأل عن أي فكرة واطلب شرحًا أو اختبارًا للتدريب.",href:"/assistant",cta:"اسأل المساعد",tone:"purple"}
];
const steps=[["01","اختار مرحلتك","ابدأ بتحديد المرحلة والمادة اللي بتذاكرها."],["02","اتعلم وجرّب","شاهد الدرس أو ادخل المعمل وجرّب بنفسك."],["03","اختبر فهمك","حل التدريبات وراجع تقدمك باستمرار."]];
export default function HomePage(){return <main className="bt-home" dir="rtl">
<div className="bt-topline"><div className="bt-container bt-topline-inner"><span>منصة واحدة تجمع الشرح والتطبيق والتدريب</span><Link href="/teachers">هل أنت مدرس؟ انضم إلى المنصة <b>←</b></Link></div></div>
<header className="bt-header"><div className="bt-container bt-nav">
<Link href="/" className="bt-brand"><img className="bt-brand-logo" src="/edulab-mark.svg" alt="" width="44" height="44" /><span className="bt-brand-name"><b>EduLab</b><small>تعلّم .. جرّب .. تفوّق</small></span></Link>
<nav className="bt-nav-links"><Link href="/labs">المعامل</Link><Link href="/courses">الكورسات</Link><Link href="/practice">الاختبارات</Link><Link href="/assistant">المساعد الذكي</Link></nav>
<div className="bt-nav-actions"><Link href="/login" className="bt-login">تسجيل الدخول</Link><Link href="/signup" className="bt-primary bt-nav-join">ابدأ مجانًا <span>←</span></Link></div>
</div></header>
<section className="bt-hero"><div className="bt-container bt-hero-grid"><div className="bt-hero-copy">
<div className="bt-kicker"><i/> تجربة تعليمية مختلفة من أول درس</div><h1>مش بس هتذاكر…<br/><em>هتفهم وتجرّب</em></h1>
<p>منصة تعليمية بتجمع الكورسات، والمعامل الافتراضية، والاختبارات، والمساعد الذكي. اختار اللي محتاجه وابدأ رحلتك.</p>
<div className="bt-hero-actions"><Link href="/labs" className="bt-primary bt-large">اكتشف المعامل <span>←</span></Link><Link href="/courses" className="bt-secondary bt-large">شوف الكورسات</Link></div>
<div className="bt-hero-notes"><span>✓ تعلّم تفاعلي</span><span>✓ تطبيق عملي</span><span>✓ تدريب مستمر</span></div>
</div>
<div className="bt-hero-art" aria-label="تصميم توضيحي لمعمل افتراضي"><div className="bt-art-orbit bt-orbit-one"/><div className="bt-art-orbit bt-orbit-two"/>
<div className="bt-lab-window"><div className="bt-window-bar"><span><i/> LIVE LAB</span><b>VIRTUAL EXPERIENCE</b></div><div className="bt-beaker-scene"><div className="bt-beaker-glow"/><div className="bt-beaker"><span>H₂O</span><i/></div><b className="bt-bubble bubble-a"/><b className="bt-bubble bubble-b"/><b className="bt-bubble bubble-c"/></div><div className="bt-window-caption"><b>جرّب بنفسك</b><span>غيّر المتغيرات وشاهد التأثير</span></div><div className="bt-window-controls"><span>درجة الحرارة</span><b>25°C</b><i><u/></i></div></div>
<div className="bt-float-card bt-float-top"><span>⚛️</span><div><b>محاكاة تفاعلية</b><small>التجربة في إيدك</small></div></div><div className="bt-float-card bt-float-bottom"><span>✦</span><div><b>افهم المعلومة</b><small>خطوة بخطوة</small></div></div>
</div></div></section>
<section className="bt-quick-start"><div className="bt-container bt-quick-inner"><div><b>ابدأ من هنا</b><span>اختار مرحلتك التعليمية</span></div><div className="bt-stage-options"><Link href="/labs">المرحلة الابتدائية <span>←</span></Link><Link href="/labs">المرحلة الإعدادية <span>←</span></Link><Link href="/labs">المرحلة الثانوية <span>←</span></Link></div></div></section>
<section className="bt-section"><div className="bt-container"><div className="bt-section-heading"><div><span className="bt-overline">EXPLORE SUBJECTS</span><h2>اختار المادة وابدأ الاستكشاف</h2><p>كل مادة ليها مساحة تجمع التجارب والنماذج التعليمية المرتبطة بيها.</p></div><Link href="/labs" className="bt-view-all">كل المعامل <span>←</span></Link></div>
<div className="bt-subject-grid">{subjects.map(s=><Link href={s.href} className="bt-subject-card" key={s.name}><span className={"bt-subject-icon "+s.tone}>{s.icon}</span><span className="bt-subject-text"><b>{s.name}</b><small>{s.desc}</small></span><span className="bt-card-arrow">←</span></Link>)}</div></div></section>
<section className="bt-tools-section"><div className="bt-container"><div className="bt-section-heading"><div><span className="bt-overline">YOUR LEARNING TOOLS</span><h2>كل أدوات مذاكرتك في مكان واحد</h2><p>اختار الأداة المناسبة للخطوة اللي محتاج تعملها دلوقتي.</p></div></div>
<div className="bt-tools-grid">{tools.map(t=><article className={"bt-tool-card "+t.tone} key={t.title}><span className="bt-tool-icon">{t.icon}</span><h3>{t.title}</h3><p>{t.desc}</p><Link href={t.href}>{t.cta}<b>←</b></Link></article>)}</div></div></section>
<section className="bt-how-section"><div className="bt-container bt-how-grid"><div className="bt-how-copy"><span className="bt-overline bt-overline-light">LEARN BY DOING</span><h2>من أول معلومة<br/><em>لحد ما تتقنها</em></h2><p>مش هدفنا إنك تشوف الدرس وخلاص. هدفنا إنك تفهم، وتطبّق، وتتأكد إنك استوعبت.</p><Link href="/labs" className="bt-primary bt-large">ابدأ رحلتك <span>←</span></Link></div>
<div className="bt-steps">{steps.map(([n,t,d])=><article key={n}><b>{n}</b><div><h3>{t}</h3><p>{d}</p></div><span>↙</span></article>)}</div></div></section>
<section className="bt-teacher-section"><div className="bt-container bt-teacher-inner"><div><span className="bt-overline">FOR TEACHERS</span><h2>مدرس؟ خلي محتواك يوصل لطلاب أكتر</h2><p>قدّم طلب الانضمام، وأنشئ كورساتك واربط الدروس بالواجبات والاختبارات.</p></div><Link href="/teachers" className="bt-primary">انضم كمدرس <span>←</span></Link></div></section>
<footer className="bt-footer"><div className="bt-container bt-footer-inner"><Link href="/" className="bt-brand bt-footer-brand"><img className="bt-brand-logo" src="/edulab-mark.svg" alt="" width="44" height="44" /><span className="bt-brand-name"><b>EduLab</b><small>تعلّم .. جرّب .. تفوّق</small></span></Link><p>افهم. جرّب. اكتشف.</p><div className="bt-footer-links"><Link href="/labs">المعامل</Link><Link href="/courses">الكورسات</Link><Link href="/login">تسجيل الدخول</Link></div><small>© {new Date().getFullYear()} EduLab</small></div></footer>
</main>}
