import Link from "next/link";
import { notFound } from "next/navigation";

const experiments: Record<
  string,
    {
        title: string;
            subject: string;
                description: string;
                    icon: string;
                      }
                      > = {
                        "chemistry-1": {
                            title: "التفاعلات الكيميائية",
                                subject: "الكيمياء",
                                    description: "تعرف على كيفية حدوث التفاعلات الكيميائية ومراحلها.",
                                        icon: "🧪",
                                          },
                                            "chemistry-2": {
                                                title: "الأحماض والقواعد",
                                                    subject: "الكيمياء",
                                                        description: "استكشف خصائص الأحماض والقواعد ومقياس الرقم الهيدروجيني.",
                                                            icon: "⚗️",
                                                              },
                                                                "physics-1": {
                                                                    title: "الحركة والسرعة",
                                                                        subject: "الفيزياء",
                                                                            description: "تعرف على الحركة والسرعة والتسارع من خلال المحاكاة.",
                                                                                icon: "🚀",
                                                                                  },
                                                                                    "physics-2": {
                                                                                        title: "القوى والاحتكاك",
                                                                                            subject: "الفيزياء",
                                                                                                description: "استكشف تأثير القوى والاحتكاك على حركة الأجسام.",
                                                                                                    icon: "⚙️",
                                                                                                      },
                                                                                                        "biology-1": {
                                                                                                            title: "الخلية وأجزاؤها",
                                                                                                                subject: "الأحياء",
                                                                                                                    description: "اكتشف مكونات الخلية ووظائف العضيات.",
                                                                                                                        icon: "🧬",
                                                                                                                          },
                                                                                                                            "biology-2": {
                                                                                                                                title: "الانقسام الخلوي",
                                                                                                                                    subject: "الأحياء",
                                                                                                                                        description: "تعرف على مراحل الانقسام الخلوي.",
                                                                                                                                            icon: "🔬",
                                                                                                                                              },
                                                                                                                                              };

                                                                                                                                              export default async function ExperimentPage({
                                                                                                                                                params,
                                                                                                                                                }: {
                                                                                                                                                  params: Promise<{ id: string }>;
                                                                                                                                                  }) {
                                                                                                                                                    const { id } = await params;
                                                                                                                                                      const experiment = experiments[id];

                                                                                                                                                        if (!experiment) {
                                                                                                                                                            notFound();
                                                                                                                                                              }

                                                                                                                                                                return (
                                                                                                                                                                    <main className="container section">
                                                                                                                                                                          <Link href="/experiments" className="secondary-button">
                                                                                                                                                                                  ← العودة إلى التجارب
                                                                                                                                                                                        </Link>

                                                                                                                                                                                              <div className="card" style={{ marginTop: "24px" }}>
                                                                                                                                                                                                      <div style={{ fontSize: "56px" }}>
                                                                                                                                                                                                                {experiment.icon}
                                                                                                                                                                                                                        </div>

                                                                                                                                                                                                                                <p>{experiment.subject}</p>

                                                                                                                                                                                                                                        <h1 className="section-title">
                                                                                                                                                                                                                                                  {experiment.title}
                                                                                                                                                                                                                                                          </h1>

                                                                                                                                                                                                                                                                  <p className="section-description">
                                                                                                                                                                                                                                                                            {experiment.description}
                                                                                                                                                                                                                                                                                    </p>

                                                                                                                                                                                                                                                                                            <div className="card">
                                                                                                                                                                                                                                                                                                      <h2>منطقة المحاكاة الافتراضية</h2>

                                                                                                                                                                                                                                                                                                                <p>
                                                                                                                                                                                                                                                                                                                            سيتم تشغيل المحاكاة التفاعلية هنا في المراحل القادمة.
                                                                                                                                                                                                                                                                                                                                      </p>

                                                                                                                                                                                                                                                                                                                                                <p>
                                                                                                                                                                                                                                                                                                                                                            ستتمكن من تغيير المتغيرات ومشاهدة النتائج وقياسها
                                                                                                                                                                                                                                                                                                                                                                        وإعادة التجربة أكثر من مرة.
                                                                                                                                                                                                                                                                                                                                                                                  </p>

                                                                                                                                                                                                                                                                                                                                                                                            <span className="secondary-button">
                                                                                                                                                                                                                                                                                                                                                                                                        المحاكاة قيد التطوير
                                                                                                                                                                                                                                                                                                                                                                                                                  </span>
                                                                                                                                                                                                                                                                                                                                                                                                                          </div>

                                                                                                                                                                                                                                                                                                                                                                                                                                  <h2>أهداف التجربة</h2>

                                                                                                                                                                                                                                                                                                                                                                                                                                          <ul>
                                                                                                                                                                                                                                                                                                                                                                                                                                                    <li>فهم المفاهيم العلمية الأساسية.</li>
                                                                                                                                                                                                                                                                                                                                                                                                                                                              <li>التعرف على المتغيرات المؤثرة.</li>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                        <li>تحليل النتائج والملاحظات.</li>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  <li>اختبار المعلومات بعد انتهاء التجربة.</li>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          </ul>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    </main>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      );
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      }