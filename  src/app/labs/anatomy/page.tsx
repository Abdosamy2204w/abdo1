import Link from "next/link";

const systems = [
  {
      title: "الجهاز الهيكلي",
          description: "استكشف عظام جسم الإنسان ووظائفها.",
              icon: "🦴",
                },
                  {
                      title: "الجهاز العضلي",
                          description: "تعرف على العضلات وحركتها.",
                              icon: "💪",
                                },
                                  {
                                      title: "الجهاز العصبي",
                                          description: "اكتشف الدماغ والأعصاب ووظائفها.",
                                              icon: "🧠",
                                                },
                                                  {
                                                      title: "الجهاز الدوري",
                                                          description: "تعرف على القلب والأوعية الدموية.",
                                                              icon: "❤️",
                                                                },
                                                                  {
                                                                      title: "الجهاز التنفسي",
                                                                          description: "استكشف الرئتين وعملية التنفس.",
                                                                              icon: "🫁",
                                                                                },
                                                                                  {
                                                                                      title: "الجهاز الهضمي",
                                                                                          description: "تعرف على أعضاء الجهاز الهضمي.",
                                                                                              icon: "🩺",
                                                                                                },
                                                                                                ];

                                                                                                export default function AnatomyPage() {
                                                                                                  return (
                                                                                                      <main className="container section">
                                                                                                            <Link href="/labs" className="secondary-button">
                                                                                                                    ← العودة إلى المعامل
                                                                                                                          </Link>

                                                                                                                                <h1 className="section-title">معمل التشريح الافتراضي 🧬</h1>

                                                                                                                                      <p className="section-description">
                                                                                                                                              استكشف جسم الإنسان وأجهزته المختلفة من خلال تجربة تعليمية تفاعلية.
                                                                                                                                                    </p>

                                                                                                                                                          <div className="grid-labs">
                                                                                                                                                                  {systems.map((system) => (
                                                                                                                                                                            <article className="card" key={system.title}>
                                                                                                                                                                                        <div style={{ fontSize: "40px" }}>{system.icon}</div>
                                                                                                                                                                                                    <h2>{system.title}</h2>
                                                                                                                                                                                                                <p>{system.description}</p>
                                                                                                                                                                                                                            <span className="secondary-button">
                                                                                                                                                                                                                                          قريبًا
                                                                                                                                                                                                                                                      </span>
                                                                                                                                                                                                                                                                </article>
                                                                                                                                                                                                                                                                        ))}
                                                                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                                                                  </main>
                                                                                                                                                                                                                                                                                    );
                                                                                                                                                                                                                                                                                    }