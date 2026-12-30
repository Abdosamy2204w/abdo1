import Link from "next/link";

const experiments = [
      {
              id: "chemistry-1",
                  title: "التفاعلات الكيميائية",
                      subject: "الكيمياء",
                          icon: "🧪",
                              description: "استكشف كيفية حدوث التفاعلات الكيميائية.",
      },
        {
                id: "chemistry-2",
                    title: "الأحماض والقواعد",
                        subject: "الكيمياء",
                            icon: "⚗️",
                                description: "تعرف على خصائص الأحماض والقواعد.",
        },
          {
                  id: "physics-1",
                      title: "الحركة والسرعة",
                          subject: "الفيزياء",
                              icon: "🚀",
                                  description: "استكشف الحركة والسرعة والتسارع.",
          },
            {
                    id: "physics-2",
                        title: "القوى والاحتكاك",
                            subject: "الفيزياء",
                                icon: "⚙️",
                                    description: "تعرف على تأثير القوى والاحتكاك.",
            },
              {
                      id: "biology-1",
                          title: "الخلية وأجزاؤها",
                              subject: "الأحياء",
                                  icon: "🧬",
                                      description: "اكتشف مكونات الخلية ووظائفها.",
              },
                {
                        id: "biology-2",
                            title: "الانقسام الخلوي",
                                subject: "الأحياء",
                                    icon: "🔬",
                                        description: "تعرف على مراحل انقسام الخلايا.",
                },
];

export default function ExperimentsPage() {
      return (
              <main className="container section">
                    <h1 className="section-title">
                            مكتبة التجارب الافتراضية 🔬
                                  </h1>

                                        <p className="section-description">
                                                اختر التجربة التي تريد استكشافها من مختلف التخصصات العلمية.
                                                      </p>

                                                            <div className="grid-labs">
                                                                    {experiments.map((experiment) => (
                                                                                  <article className="card" key={experiment.id}>
                                                                                              <div style={{ fontSize: "40px" }}>
                                                                                                            {experiment.icon}
                                                                                                                        </div>

                                                                                                                                    <p>{experiment.subject}</p>

                                                                                                                                                <h2>{experiment.title}</h2>

                                                                                                                                                            <p>{experiment.description}</p>

                                                                                                                                                                        <Link
                                                                                                                                                                                      href={`/experiments/${experiment.id}`}
                                                                                                                                                                                                    className="primary-button"
                                                                                                                                                                                                                >
                                                                                                                                                                                                                              استكشف التجربة
                                                                                                                                                                                                                                          </Link>
                                                                                                                                                                                                                                                    </article>
                                                                    ))}
                                                                          </div>
                                                                              </main>
      );
}
                                                                    ))}
      )
}
                }
              }
            }
          }
        }
      }
]