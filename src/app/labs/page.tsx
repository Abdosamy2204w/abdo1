import Link from "next/link";
import "../reference-home.css";
import "../reference-directory.css";

const laboratories=[
 {icon:"⚗️",title:"معمل الكيمياء",description:"استكشف الذرات والجزيئات والتفاعلات والاتزان الكيميائي.",href:"/labs/chemistry",label:"CHEMISTRY"},
 {icon:"⚡",title:"معمل الفيزياء",description:"جرّب الحركة والقوى والطاقة والكهرباء والضوء والموجات.",href:"/labs/physics",label:"PHYSICS"},
 {icon:"🧬",title:"معمل الأحياء",description:"اكتشف الخلية والوراثة والأنسجة والعمليات الحيوية.",href:"/labs/biology",label:"BIOLOGY"},
 {icon:"🫀",title:"معمل التشريح",description:"استكشف أجهزة جسم الإنسان والنماذج التعليمية ثلاثية الأبعاد.",href:"/labs/anatomy",label:"ANATOMY"},
 {icon:"🌍",title:"معمل العلوم العامة",description:"الأرض والبيئة والطقس والكواكب والفضاء.",href:"/labs/general-science",label:"GENERAL SCIENCE"},
 {icon:"📐",title:"النماذج ثلاثية الأبعاد",description:"شاهد المجسمات التعليمية وتفاعل معها في مساحة عرض مخصصة.",href:"/labs/models-3d",label:"3D MODELS"},
];

export default function LaboratoriesPage(){
 return <main className="edu-directory" dir="rtl">
  <header className="edu-dir-hero"><div className="edu-dir-wrap">
   <Link href="/" className="edu-dir-breadcrumb">الرئيسية ← المعامل الافتراضية</Link>
   <h1>اتعلّم بالتجربة والاكتشاف</h1>
   <p>اختار المعمل وابدأ استكشاف المفاهيم العلمية من خلال المحاكاة والنماذج التفاعلية.</p>
   <Link href="/labs/world" className="edu-dir-back">🎮 ادخل العالم الافتراضي للمعامل ←</Link>
   <Link href="/labs/experiments" className="edu-dir-back" style={{marginRight:12}}>🧪 مكتبة كل التجارب التفاعلية ←</Link>
  </div></header>
  <section className="edu-dir-wrap" style={{paddingTop:36,paddingBottom:60}}>
   <div className="edu-section-head"><div><span className="edu-section-kicker">VIRTUAL LABORATORIES</span><h2>اختار المعمل حسب المادة</h2><p>كل مادة في مساحة مستقلة للوصول السريع للتجارب والنماذج.</p></div></div>
   <div className="edu-dir-grid">{laboratories.map(l=><Link key={l.href} href={l.href} className="edu-dir-card">
    <div className="edu-dir-cover"><span>{l.icon}</span></div>
    <div className="edu-dir-card-body"><span className="edu-dir-tag">{l.label}</span><h2>{l.title}</h2><p>{l.description}</p><div className="edu-dir-card-foot"><span className="edu-dir-price">استكشف المعمل</span><span className="edu-dir-link">دخول ←</span></div></div>
   </Link>)}</div>
  </section>
  <section className="edu-how"><div className="edu-container edu-how-grid"><div><span className="edu-section-kicker" style={{color:"#b7ebc5"}}>IMMERSIVE LEARNING</span><h2>مشاهدة التجربة<br/>مش زي ما تعيشها</h2><p>ادخل العالم الافتراضي وتحرك بين مساحات المعامل. تطوير التفاعل الكامل للأجهزة والمحاكاة مستمر على مراحل.</p><Link href="/labs/world" className="edu-btn">ادخل العالم الافتراضي ←</Link></div><div className="edu-visual" style={{minHeight:260}}><div className="edu-visual-ring"/><div className="edu-visual-panel"><div className="edu-panel-top"><span>EDULAB · VIRTUAL LABS</span><span>3D</span></div><div className="edu-flask-area"><div className="edu-flask-glow"/><div className="edu-flask"><b>LAB</b></div></div><div className="edu-panel-caption"><b>استكشف وجرب</b><small>التعلم بالتفاعل والمحاكاة</small></div></div></div></div></section>
 </main>;
}