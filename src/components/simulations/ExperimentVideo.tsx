"use client";

type Video = { title: string; videoId?: string; playlistId?: string; note: string };

const videos: Record<string, Video> = {
  "physics-1": { title: "السرعة والحركة", videoId: "W6Ar0ls6tVA", note: "شرح السرعة والسرعة المتجهة وعلاقة المسافة بالزمن." },
  "physics-2": { title: "القوى والحركة", playlistId: "PLmdFyQYShrjcoTLhPodQGjtZKPKIWc3Vp", note: "مجموعة شروحات فيزياء تشمل الحركة والقوى." },
  "physics-3": { title: "الدوائر الكهربائية", playlistId: "PLSQl0a2vh4HDoMKF1cHmklv2iC8TN85U3", note: "شرح أساسيات الدوائر الكهربائية." },
  "physics-4": { title: "الشغل والطاقة", playlistId: "PLAD5B880806EBE0A4", note: "مجموعة فيديوهات فيزياء للمفاهيم الأساسية." },
  "physics-5": { title: "الموجات", playlistId: "PLybg94GvOJ9HjfcQeJcNzLUFxa4m3i7FW", note: "مجموعة دروس في الفيزياء الكلاسيكية تتضمن موضوعات الموجات." },
  "physics-6": { title: "الضوء والعدسات", playlistId: "PLybg94GvOJ9HjfcQeJcNzLUFxa4m3i7FW", note: "مجموعة دروس في الفيزياء تتضمن موضوعات الضوء والبصريات." },
  "chemistry-1": { title: "مقدمة في التفاعلات الكيميائية", playlistId: "PLyIIP3wOG_VBI9AGumk8D1uYUAuQuUgy0", note: "مجموعة شروحات كيمياء تأسيسية." },
  "chemistry-2": { title: "التفاعلات الكيميائية", playlistId: "PLyIIP3wOG_VD5XZC5q4v7FzB2W8T93Xvq", note: "مجموعة فيديوهات عن مفاهيم الكيمياء والتفاعلات." },
  "chemistry-3": { title: "الاتزان الكيميائي", videoId: "4kX8BcNjuxk", note: "شرح الاتزان الأيوني والعوامل المرتبطة بالاتزان." },
  "chemistry-4": { title: "تركيب الذرة", playlistId: "PLSQl0a2vh4HCEnYC_IshkFbFNSxmtk51y", note: "مجموعة دروس عن الذرات والمركبات والأيونات." },
  "chemistry-5": { title: "الروابط الكيميائية", playlistId: "PLSQl0a2vh4HCEnYC_IshkFbFNSxmtk51y", note: "مجموعة دروس عن تكوّن المركبات والروابط." },
  "chemistry-6": { title: "الأحماض والقواعد و pH", playlistId: "PLSQl0a2vh4HBQ1HYAv5xN6M2df-NMNI9B", note: "مجموعة دروس عن الماء والأحماض والقواعد." },
  "chemistry-7": { title: "وزن المعادلات الكيميائية", playlistId: "PLyIIP3wOG_VBI9AGumk8D1uYUAuQuUgy0", note: "مجموعة شروحات كيمياء تتضمن المعادلات." },
  "chemistry-8": { title: "سرعة التفاعلات الكيميائية", playlistId: "PLyIIP3wOG_VBI9AGumk8D1uYUAuQuUgy0", note: "مجموعة شروحات عن التفاعلات والعوامل المؤثرة فيها." },
  "chemistry-9": { title: "الجدول الدوري", playlistId: "PLSQl0a2vh4HCEnYC_IshkFbFNSxmtk51y", note: "مجموعة دروس عن العناصر والذرات والجدول الدوري." },
  "biology-1": { title: "الانتشار", videoId: "jhszFBtBPoI", note: "شرح الانتشار وتدرج التركيز والعوامل المؤثرة في سرعته." },
  "biology-2": { title: "الخاصية الأسموزية", videoId: "xu1D3ObqeG8", note: "شرح انتقال الماء عبر الغشاء شبه المنفذ." },
  "biology-3": { title: "الانقسام الخلوي", videoId: "5W7VD-_IW1U", note: "شرح الانقسام الميتوزي والميوزي ومراحل الانقسام." },
  "biology-4": { title: "البناء الضوئي", videoId: "wJDlxp17rY4", note: "عرض توضيحي لعملية البناء الضوئي ومراحلها." },
  "biology-5": { title: "التنفس الخلوي", videoId: "n3Mfrd6Uo6U", note: "شرح عملية التنفس الخلوي وإنتاج الطاقة." },
  "biology-6": { title: "تضاعف DNA", videoId: "8kK2zwjRV0M", note: "شرح تركيب DNA وآلية تضاعف المادة الوراثية." },
  "biology-7": { title: "الانقسام الميوزي", videoId: "5W7VD-_IW1U", note: "شرح مراحل الانقسام الاختزالي ومقارنته بالميتوزي." },
  "anatomy-1": { title: "الجهاز الدوري", playlistId: "PLSQl0a2vh4HCKeX3g-Mj5wXS0nfDeDSGS", note: "مواد تعليمية عن أجهزة الجسم ووظائفها." },
  "anatomy-2": { title: "الجهاز التنفسي", videoId: "fSOt_0AklJs", note: "فيديو يوضح تشريح الجهاز التنفسي وكيفية عمله." },
  "anatomy-3": { title: "الجهاز العصبي", playlistId: "PLSQl0a2vh4HDmOg7VVnL5kiEh7tKB-jJh", note: "مجموعة دروس في الأحياء وبنية الخلايا ووظائفها." },
  "anatomy-4": { title: "الجهاز الهضمي", playlistId: "PLSQl0a2vh4HCKeX3g-Mj5wXS0nfDeDSGS", note: "مواد تعليمية في الأحياء ووظائف الجسم." },
  "anatomy-5": { title: "الجهاز العضلي", playlistId: "PLmdFyQYShrjcoTLhPodQGjtZKPKIWc3Vp", note: "مجموعة دروس علمية تتناول الحركة والوظائف الحيوية." },
  "anatomy-6": { title: "الجهاز الهيكلي", playlistId: "PLmdFyQYShrjcoTLhPodQGjtZKPKIWc3Vp", note: "مجموعة دروس علمية تمهيدية مرتبطة ببنية الجسم والحركة." },
};

export default function ExperimentVideo({ id }: { id: string }) {
  const video = videos[id];
  if (!video) return null;
  const src = video.videoId
    ? `https://www.youtube-nocookie.com/embed/${video.videoId}`
    : `https://www.youtube-nocookie.com/embed/videoseries?list=${video.playlistId}`;

  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" dir="rtl">
      <div className="mb-4">
        <span className="text-sm font-bold text-teal-700">شرح مرئي</span>
        <h2 className="mt-1 text-xl font-extrabold text-slate-900">فيديو توضيحي: {video.title}</h2>
        <p className="mt-2 text-sm leading-7 text-slate-600">{video.note}</p>
      </div>
      <div className="aspect-video overflow-hidden rounded-xl bg-slate-950">
        <iframe
          className="h-full w-full"
          src={src}
          title={`فيديو توضيحي - ${video.title}`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <p className="mt-3 text-xs leading-6 text-slate-500">الفيديوهات مقدمة من قنوات تعليمية خارجية وتُعرض من YouTube داخل المنصة.</p>
    </section>
  );
}
