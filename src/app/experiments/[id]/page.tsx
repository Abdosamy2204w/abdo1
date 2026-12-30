import Link from "next/link";
import { notFound } from "next/navigation";
import MotionSimulation from "@/components/simulations/MotionSimulation";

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
                                                        description: "استكشف خصائص الأحماض والقواعد.",
                                                            icon: "⚗️",
                                                              },
                                                                "physics-1": {
                                                                    title: "الحركة والسرعة",
                                                                        subject: "الفيزياء",
                                                                            description: "استكشف الحركة والسرعة والتسارع.",
                                                                                icon: "🚀",
                                                                                  },
                                                                                    "physics-2": {
                                                                                        title: "القوى والاحتكاك",
                                                                                            subject: "الفيزياء",
                                                                                                description: "تعرف على تأثير القوى والاحتكاك.",
                                                                                                    icon: "⚙️",
                                                                                                      },
                                                                                                        "biology-1": {
                                                                                                            title: "الخلية وأجزاؤها",
                                                                                                                subject: "الأحياء",
                                                                                                                    description: "اكتشف مكونات الخلية ووظائفها.",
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

                                                                                                                                                                                              <header className="card" style={{ marginTop: "24px" }}>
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
                                                                                                                                                                                                                                                                                          </header>

                                                                                                                                                                                                                                                                                                {id === "physics-1" ? (
                                                                                                                                                                                                                                                                                                        <MotionSimulation />
                                                                                                                                                                                                                                                                                                              ) : (
                                                                                                                                                                                                                                                                                                                      <section className="card" style={{ marginTop: "24px" }}>
                                                                                                                                                                                                                                                                                                                                <h2>منطقة المحاكاة الافتراضية</h2>
                                                                                                                                                                                                                                                                                                                                          <p>
                                                                                                                                                                                                                                                                                                                                                      المحاكاة التفاعلية لهذه التجربة قيد التطوير.
                                                                                                                                                                                                                                                                                                                                                                </p>
                                                                                                                                                                                                                                                                                                                                                                        </section>
                                                                                                                                                                                                                                                                                                                                                                              )}

                                                                                                                                                                                                                                                                                                                                                                                    <section className="card" style={{ marginTop: "24px" }}>
                                                                                                                                                                                                                                                                                                                                                                                            <h2>أهداف التجربة</h2>

                                                                                                                                                                                                                                                                                                                                                                                                    <ul>
                                                                                                                                                                                                                                                                                                                                                                                                              <li>فهم المفاهيم العلمية الأساسية.</li>
                                                                                                                                                                                                                                                                                                                                                                                                                        <li>التعرف على المتغيرات المؤثرة.</li>
                                                                                                                                                                                                                                                                                                                                                                                                                                  <li>تحليل النتائج والملاحظات.</li>
                                                                                                                                                                                                                                                                                                                                                                                                                                            <li>اختبار المعلومات بعد انتهاء التجربة.</li>
                                                                                                                                                                                                                                                                                                                                                                                                                                                    </ul>
                                                                                                                                                                                                                                                                                                                                                                                                                                                          </section>
                                                                                                                                                                                                                                                                                                                                                                                                                                                              </main>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                );
                                                                                                                                                                                                                                                                                                                                                                                                                                                                }