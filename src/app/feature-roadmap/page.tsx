const modules = [
  ["🤖", "الذكاء الاصطناعي والتعليم الذكي", "مدرس ذكي، شرح وتلخيص، خطط تعلم، تحليل أخطاء وإنشاء تدريبات."],
  ["🧪", "المعامل الافتراضية", "معامل الكيمياء والفيزياء والأحياء والعلوم والهندسة."],
  ["🔬", "التجارب العلمية", "تغيير المتغيرات، متابعة النتائج، تسجيل الملاحظات وتقارير التجارب."],
  ["🧬", "النماذج ثلاثية الأبعاد", "نماذج الذرة والخلية والجسم والأرض والفضاء والهندسة."],
  ["📝", "الامتحانات وبنوك الأسئلة", "اختبارات حسب الدرس والوحدة والمنهج وتحليل النتائج."],
  ["👩‍🏫", "نظام المدرسين", "ملفات المدرسين والتقييمات ولوحات التحكم وإدارة الطلاب."],
  ["🎥", "الكورسات وإدارتها", "وحدات ودروس وفيديوهات وملفات واختبارات وواجبات."],
  ["💬", "المجتمع الطلابي", "منتديات ومجموعات مذاكرة ونقاش ومسابقات بإشراف مناسب."],
  ["📅", "تنظيم المذاكرة", "جداول ومهام وتقويم ومؤقت تركيز وتقارير إنجاز."],
  ["📚", "المكتبة التعليمية", "كتب وملخصات وخرائط ذهنية ومراجع وملفات تعليمية مرخصة."],
  ["🧒", "الابتدائي والإعدادي", "أنشطة تفاعلية وقراءة وحساب ومحتوى مناسب للعمر."],
  ["🎓", "الثانوية العامة", "مسارات مصرية وامتحانات تدريبية ومراجعات ومتابعة المنهج."],
  ["👨‍👩‍👧", "أولياء الأمور", "متابعة تقدم الأبناء والواجبات والدرجات والتقارير."],
  ["🏫", "المدارس والمؤسسات", "فصول افتراضية وواجبات وتقارير وإدارة مدرسية."],
  ["🏛️", "الجامعات والتعليم العالي", "مقررات جامعية ومراجع ومشروعات وتوجيه أكاديمي."],
  ["🌐", "تعلم اللغات", "مستويات ومحادثة واستماع ونطق ومفردات وتقييم."],
  ["💻", "البرمجة والتكنولوجيا", "مسارات برمجة ومحرر آمن ومشروعات وتحديات."],
  ["🏆", "الألعاب والتحفيز", "نقاط وشارات وتحديات وبطولات ومكافآت تعليمية."],
  ["💳", "الاشتراكات والمدفوعات", "باقات وكوبونات ومدفوعات وسجل معاملات واسترداد."],
  ["📱", "التطبيقات والأجهزة", "تجربة متجاوبة ومزامنة ووصول مناسب للأجهزة المختلفة."],
  ["🛡️", "الإدارة والأمان", "صلاحيات وسجلات تدقيق ومراجعة محتوى وحماية حسابات."],
  ["📊", "التحليلات والبيانات", "تقارير تقدم وأداء واستخدام ومؤشرات جودة التعلم."],
  ["🌍", "التوسع العربي والدولي", "إعدادات دول ومناهج وتقويمات ومراحل تعليمية متعددة."],
  ["🧭", "التوجيه والابتكار", "ميول وتخصصات ومنح ومشروعات ومسابقات علمية."],
  ["🚀", "التقنيات المستقبلية", "فصول غامرة ومحاكاة متقدمة ومتاحف علمية رقمية."]
];

export default function FeatureRoadmapPage() {
  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900">
      <header className="bg-[#142b4b] px-5 py-12 text-white">
        <div className="mx-auto max-w-6xl">
          <a href="/" className="text-sm font-bold text-teal-200">← الرئيسية</a>
          <p className="mt-8 text-sm font-black text-teal-300">خارطة التوسع والتطوير</p>
          <h1 className="mt-3 text-3xl font-black md:text-5xl">500 فكرة لبناء منظومة تعليمية متكاملة</h1>
          <p className="mt-5 max-w-3xl text-sm leading-8 text-slate-200">
            تم تقسيم الرؤية إلى 25 مجموعة، تضم كل مجموعة 20 ميزة. هذه صفحة متابعة للخطة وليست ادعاءً بأن جميع الميزات أصبحت جاهزة؛ سيتم تفعيل كل مجموعة بعد تنفيذها واختبارها.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 text-sm font-bold">
            <span className="rounded-xl bg-white/10 px-4 py-3">25 مجموعة تطوير</span>
            <span className="rounded-xl bg-white/10 px-4 py-3">20 ميزة في كل مجموعة</span>
            <span className="rounded-xl bg-white/10 px-4 py-3">500 ميزة مستهدفة</span>
          </div>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-black">مجموعات المنصة</h2>
            <p className="mt-2 text-sm text-slate-500">كل مجموعة ستتحول إلى وظائف فعلية وواجهات وقاعدة بيانات واختبارات.</p>
          </div>
          <a href="/labs" className="rounded-xl bg-teal-700 px-4 py-3 text-sm font-black text-white">استكشف المعامل الحالية ←</a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map(([icon, title, description], index) => (
            <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-teal-50 text-2xl">{icon}</span>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-black text-amber-800">ضمن خطة التنفيذ</span>
              </div>
              <p className="mt-5 text-xs font-black text-teal-700">المجموعة {String(index + 1).padStart(2, "0")} · 20 ميزة</p>
              <h3 className="mt-2 text-lg font-black">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-500">{description}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <h2 className="font-black text-blue-950">مهم قبل إطلاق أي مجموعة</h2>
          <p className="mt-2 text-sm leading-7 text-blue-900">
            بعض المزايا تحتاج خدمات خارجية أو محتوى متخصص أو مراجعة بشرية. لن نعرض دفعًا إلكترونيًا أو ذكاءً اصطناعيًا أو اعتمادًا رسميًا أو دعمًا لآلاف المستخدمين على أنه جاهز قبل ربطه واختباره فعليًا.
          </p>
        </div>
      </section>
    </main>
  );
}
