const laboratories = [
  { icon: "⚗️", title: "معمل الكيمياء", description: "اكتشف التفاعلات الكيميائية والجزيئات والمعادلات من خلال تجارب افتراضية تفاعلية.", color: "#E8F5FF", href: "/labs/chemistry", tag: "9 تجارب" },
  { icon: "⚙️", title: "معمل الفيزياء", description: "استكشف الحركة والقوى والطاقة والكهرباء والضوء باستخدام المحاكاة.", color: "#FFF3E8", href: "/labs/physics", tag: "6 تجارب" },
  { icon: "🧬", title: "معمل الأحياء", description: "تعرف على الخلايا والعمليات الحيوية والوراثة بطريقة تفاعلية.", color: "#E8FAF1", href: "/labs/biology", tag: "7 تجارب" },
  { icon: "🫀", title: "معمل التشريح", description: "استكشف أجهزة جسم الإنسان ووظائفها من خلال نماذج تعليمية.", color: "#FCEEF3", href: "/labs/anatomy", tag: "6 تجارب" },
  { icon: "🌍", title: "العلوم العامة", description: "اكتشف الفضاء والأرض والبيئة والظواهر الطبيعية.", color: "#F1EEFF", href: "/labs/general-science", tag: "استكشف" },
];

export default function HomePage() {
  return <main>
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="container flex min-h-[78px] flex-wrap items-center justify-between gap-4 py-3">
        <a href="/" className="flex items-center gap-3 text-xl font-black text-slate-900"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 text-2xl text-white shadow-lg">⚗</span><span>Virtual <span className="text-teal-600">Labs</span><small className="block text-[10px] font-bold tracking-widest text-slate-400">LEARN · EXPLORE · DISCOVER</small></span></a>
        <nav className="flex flex-wrap items-center gap-5 text-sm font-bold text-slate-600"><a href="/">الرئيسية</a><a href="#laboratories">المعامل</a><a href="#features">مميزاتنا</a><a href="#team">فريق العمل</a></nav>
        <div className="flex flex-wrap items-center gap-2"><a href="/signup" className="rounded-xl bg-teal-50 px-4 py-3 text-sm font-black text-teal-800 transition hover:bg-teal-100">إنشاء حساب</a><a href="/login" className="primary-button">دخول الطالب <span>←</span></a></div>
      </div>
    </header>
    <section className="relative isolate overflow-hidden bg-[#0b1f3a] py-20 text-white md:py-28">
      <div className="absolute inset-0 -z-10 opacity-40" style={{backgroundImage:"radial-gradient(circle at 80% 20%,#14b8a6 0,transparent 30%),radial-gradient(circle at 15% 85%,#2563eb 0,transparent 32%)"}} />
      <div className="container grid items-center gap-12 md:grid-cols-[1.15fr_.85fr]">
        <div className="max-w-3xl"><span className="inline-flex rounded-full border border-teal-300/30 bg-teal-300/10 px-4 py-2 text-sm font-extrabold text-teal-200">منصة تعليمية علمية تفاعلية</span>
          <h1 className="mt-7 text-4xl font-black leading-[1.35] tracking-tight md:text-6xl">العلم مش مجرد درس…<span className="block text-teal-300">العلم تجربة تقدر تعيشها</span></h1>
          <p className="mt-6 max-w-2xl text-base leading-9 text-slate-300 md:text-lg">ادخل معامل افتراضية، نفّذ التجارب بنفسك، غيّر المتغيرات، وشاهد النتائج لحظة بلحظة — كل ده من مكان واحد.</p>
          <div className="mt-9 flex flex-wrap gap-3"><a href="#laboratories" className="rounded-2xl bg-teal-400 px-7 py-4 font-black text-slate-950 shadow-xl shadow-teal-950/30 transition hover:-translate-y-1">ابدأ الاستكشاف ←</a><a href="/signup" className="rounded-2xl border border-white/20 bg-white/5 px-7 py-4 font-extrabold text-white backdrop-blur hover:bg-white/10">إنشاء حساب طالب</a><a href="/login" className="rounded-2xl border border-white/20 bg-white/5 px-7 py-4 font-extrabold text-white backdrop-blur hover:bg-white/10">دخول الطالب</a></div>
          <div className="mt-12 flex flex-wrap gap-8 text-sm text-slate-300"><div><b className="block text-2xl font-black text-white">28+</b>تجربة علمية</div><div><b className="block text-2xl font-black text-white">5</b>معامل تعليمية</div><div><b className="block text-2xl font-black text-white">24/7</b>تعلم في أي وقت</div></div>
        </div>
        <div className="relative mx-auto grid aspect-square w-full max-w-[420px] place-items-center rounded-[3rem] border border-white/10 bg-white/[.04] shadow-2xl backdrop-blur">
          <div className="absolute inset-8 rounded-full border border-dashed border-teal-300/30" /><div className="absolute inset-16 rounded-full border border-teal-300/20" />
          <div className="grid h-36 w-36 place-items-center rounded-[2.5rem] bg-gradient-to-br from-teal-300 to-cyan-600 text-7xl shadow-[0_20px_80px_rgba(20,184,166,.35)]">🔬</div>
          <span className="absolute right-8 top-12 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-2xl shadow-xl">⚛️</span><span className="absolute bottom-12 left-8 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-2xl shadow-xl">🧬</span><span className="absolute bottom-20 right-4 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-2xl shadow-xl">🫀</span>
        </div>
      </div>
    </section>
    <section id="laboratories" className="section"><div className="container"><div className="mb-9 flex flex-wrap items-end justify-between gap-4"><div><span className="text-sm font-black text-teal-700">مساحتك للاكتشاف</span><h2 className="section-title mt-2">اختار معملك وابدأ التجربة</h2><p className="section-description">كل معمل فيه تجارب ومحاكاة مصممة للموضوع العلمي نفسه.</p></div><a href="/labs" className="secondary-button">عرض كل المعامل ←</a></div>
      <div className="grid-labs">{laboratories.map(lab=><article className="card group" key={lab.href}><div className="flex items-start justify-between"><div className="grid h-16 w-16 place-items-center rounded-2xl text-4xl" style={{background:lab.color}}>{lab.icon}</div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-500">{lab.tag}</span></div><h3 className="mt-6 text-xl font-black text-slate-900">{lab.title}</h3><p className="mt-3 min-h-20 leading-8 text-slate-500">{lab.description}</p><a href={lab.href} className="mt-5 inline-flex font-black text-teal-700 group-hover:gap-3">افتح المعمل <span>←</span></a></article>)}</div>
    </div></section>
    <section id="features" className="bg-white py-20"><div className="container"><div className="mx-auto mb-12 max-w-2xl text-center"><span className="font-black text-teal-700">ليه Virtual Labs؟</span><h2 className="section-title mt-2">اتعلم بطريقة مختلفة</h2><p className="section-description">من المشاهدة إلى التجربة، ومن الفهم إلى التطبيق.</p></div><div className="grid-labs">{[["🧪","محاكاة تفاعلية","غيّر المتغيرات وشاهد أثرها داخل تجربة مخصصة لكل موضوع."],["🎬","فيديوهات توضيحية","شروحات مرئية تساعدك على فهم خطوات التجارب."],["🤖","مساعد ذكي","مساعدة تعليمية لتبسيط المفاهيم والإجابة عن أسئلتك."]].map(([icon,title,description])=><article className="card text-center" key={title}><div className="text-4xl">{icon}</div><h3 className="mt-4 text-lg font-black text-slate-900">{title}</h3><p className="mt-2 leading-8 text-slate-500">{description}</p></article>)}</div></div></section>
    <section id="team" className="section"><div className="container text-center"><span className="font-black text-teal-700">صناعة فريق</span><h2 className="section-title mt-2">فريق إنشاء وتطوير المنصة</h2><p className="section-description">بجهود فريق العمل تم تطوير منصة المعامل الافتراضية لتقديم تجربة علمية تفاعلية.</p><div className="mx-auto mt-9 grid max-w-4xl gap-5 md:grid-cols-3">{[["👨‍⚕️","الدكتور عبدالرحمن سامي"],["👨‍⚕️","الدكتور أحمد مجدي"],["👩‍💻","منه سامي"]].map(([icon,name])=><article className="card" key={name}><div className="text-4xl">{icon}</div><h3 className="mt-3 font-black text-slate-900">{name}</h3></article>)}</div></div></section>
    <footer className="bg-[#0b1f3a] px-4 py-10 text-center text-white"><div className="text-2xl font-black">🔬 Virtual Labs</div><p className="mt-2 text-sm text-slate-300">منصة المعامل الافتراضية — تعلّم، جرّب، اكتشف.</p><p className="mt-5 text-xs leading-7 text-slate-400">تم إنشاء هذا التطبيق من خلال الدكتور عبدالرحمن سامي والدكتور أحمد مجدي والأستاذة منه سامي<br/>جميع الحقوق محفوظة © Virtual Labs</p></footer>
  </main>;
}
