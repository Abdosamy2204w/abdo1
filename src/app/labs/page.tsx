
import LaboratoryCard from "@/components/LaboratoryCard";

const laboratories = [
      {
              icon: "⚗️",
                  title: "معمل الكيمياء",
                      description: "استكشف التفاعلات الكيميائية والجزيئات والمعادلات من خلال محاكاة تفاعلية.",
                          href: "/labs/chemistry",
                              color: "#E8F5FF",
      },
        {
                icon: "⚙️",
                    title: "معمل الفيزياء",
                        description: "اكتشف الحركة والقوى والطاقة والكهرباء والضوء والتجارب الفيزيائية.",
                            href: "/labs/physics",
                                color: "#FFF3E8",
        },
          {
                  icon: "🧬",
                      title: "معمل الأحياء",
                          description: "تعرف على الخلايا والأنسجة والعمليات الحيوية بطريقة تفاعلية.",
                              href: "/labs/biology",
                                  color: "#E8FAF1",
          },
            {
                    icon: "🫀",
                        title: "معمل التشريح",
                            description: "استكشف جسم الإنسان وأجهزته من خلال النماذج التشريحية ثلاثية الأبعاد.",
                                href: "/labs/anatomy",
                                    color: "#FCEEF3",
            },
              {
                      icon: "🌍",
                          title: "معمل العلوم العامة",
                              description: "اكتشف الفضاء والأرض والبيئة والظواهر الطبيعية.",
                                  href: "/labs/general-science",
                                      color: "#F1EEFF",
              },
];

export default function LaboratoriesPage() {
      return (
              <main className="container" style={{ paddingTop: 55, paddingBottom: 80 }}>
                    <a href="/" style={{ color: "#087F72", fontWeight: 700 }}>
                            ← العودة للرئيسية
                                  </a>

                                        <header style={{ marginTop: 30, marginBottom: 35 }}>
                                                <h1 className="section-title">المعامل الافتراضية</h1>
                                                        <p className="section-description">
                                                                  اختر المعمل الذي تريد استكشافه وابدأ رحلتك العلمية.
                                                                          </p>
                                                                                </header>

                                                                                      <div className="grid-labs">
                                                                                              {laboratories.map((lab) => (
                                                                                                            <LaboratoryCard key={lab.href} {...lab} />
                                                                                              ))}
                                                                                                    </div>

                                                                                                          <section
                                                                                                                  className="card"
                                                                                                                          style={{
                                                                                                                                        marginTop: 40,
                                                                                                                                                  background: "#102B50",
                                                                                                                                                            color: "white",
                                                                                                                                                                      textAlign: "center",
                                                                                                                          }}
                                                                                                                                >
                                                                                                                                        <h2>العلم يبدأ بالتجربة!</h2>
                                                                                                                                                <p style={{ color: "#D6E4F0", lineHeight: 1.9 }}>
                                                                                                                                                          استكشف، جرّب، حلّل النتائج، وطوّر مهاراتك العلمية.
                                                                                                                                                                  </p>
                                                                                                                                                                        </section>
                                                                                                                                                                            </main>
      );
}

                                                                                                                          }}
                                                                                              ))}
      )
}
              }
            }
          }
        }
      }
]