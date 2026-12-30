
const experiments = [
      {
              icon: "🧪",
                  title: "التفاعلات الكيميائية",
                      description: "تعرف على كيفية حدوث التفاعلات الكيميائية وملاحظة تغيرات المواد داخل محاكاة رقمية.",
                          level: "متوسط",
                              duration: "15 دقيقة",
      },
        {
                icon: "⚖️",
                    title: "موازنة المعادلات الكيميائية",
                        description: "تعلم كيفية موازنة المعادلات وفهم قانون حفظ الكتلة.",
                            level: "مبتدئ",
                                duration: "10 دقائق",
        },
          {
                  icon: "🧬",
                      title: "تركيب الذرة",
                          description: "استكشف البروتونات والنيوترونات والإلكترونات من خلال نموذج تفاعلي.",
                              level: "مبتدئ",
                                  duration: "12 دقيقة",
          },
            {
                    icon: "🌡️",
                        title: "سرعة التفاعل",
                            description: "افهم تأثير المتغيرات المختلفة على سرعة التفاعل في نموذج تعليمي رقمي.",
                                level: "متقدم",
                                    duration: "20 دقيقة",
            },
];

export default function ChemistryPage() {
      return (
              <main className="container" style={{ paddingTop: 45, paddingBottom: 80 }}>
                    <a href="/labs" style={{ color: "#087F72", fontWeight: 700 }}>
                            ← جميع المعامل
                                  </a>

                                        <section
                                                style={{
                                                              background: "linear-gradient(135deg, #102B50, #17617A)",
                                                                        color: "white",
                                                                                  padding: 35,
                                                                                            borderRadius: 24,
                                                                                                      marginTop: 25,
                                                }}
                                                      >
                                                              <div style={{ fontSize: 48 }}>⚗️</div>
                                                                      <h1 style={{ fontSize: 34 }}>معمل الكيمياء الافتراضي</h1>
                                                                              <p style={{ lineHeight: 2, color: "#D6E4F0" }}>
                                                                                        استكشف عالم الذرات والجزيئات والتفاعلات الكيميائية من خلال
                                                                                                  تجارب رقمية تفاعلية تساعدك على فهم العلوم بطريقة عملية.
                                                                                                          </p>
                                                                                                                </section>

                                                                                                                      <section style={{ marginTop: 45 }}>
                                                                                                                              <h2 className="section-title">التجارب المتاحة</h2>
                                                                                                                                      <p className="section-description">
                                                                                                                                                اختر تجربة لتتعرف على أهدافها ومحتواها العلمي.
                                                                                                                                                        </p>

                                                                                                                                                                <div className="grid-labs" style={{ marginTop: 25 }}>
                                                                                                                                                                          {experiments.map((experiment, index) => (
                                                                                                                                                                                          <article className="card" key={experiment.title}>
                                                                                                                                                                                                        <div style={{ fontSize: 38 }}>{experiment.icon}</div>

                                                                                                                                                                                                                      <h3 style={{ color: "#102B50" }}>{experiment.title}</h3>

                                                                                                                                                                                                                                    <p style={{ color: "#64748B", lineHeight: 1.9 }}>
                                                                                                                                                                                                                                                    {experiment.description}
                                                                                                                                                                                                                                                                  </p>

                                                                                                                                                                                                                                                                                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                                                                                                                                                                                                                                                                                                <span>المستوى: {experiment.level}</span>
                                                                                                                                                                                                                                                                                                                <span>المدة: {experiment.duration}</span>
                                                                                                                                                                                                                                                                                                                              </div>

                                                                                                                                                                                                                                                                                                                                            <a
                                                                                                                                                                                                                                                                                                                                                            href={`/experiments/chemistry-${index + 1}`}
                                                                                                                                                                                                                                                                                                                                                                            className="primary-button"
                                                                                                                                                                                                                                                                                                                                                                                            style={{ marginTop: 18 }}
                                                                                                                                                                                                                                                                                                                                                                                                          >
                                                                                                                                                                                                                                                                                                                                                                                                                          تفاصيل التجربة
                                                                                                                                                                                                                                                                                                                                                                                                                                        </a>
                                                                                                                                                                                                                                                                                                                                                                                                                                                    </article>
                                                                                                                                                                          ))}
                                                                                                                                                                                  </div>
                                                                                                                                                                                        </section>
                                                                                                                                                                                            </main>
      );
}

                                                                                                                                                                          ))}
                                                }}
      )
}
            }
          }
        }
      }
]