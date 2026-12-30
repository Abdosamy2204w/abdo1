
type LaboratoryCardProps = {
  icon: string;
    title: string;
      description: string;
        href: string;
          color: string;
          };

          export default function LaboratoryCard({
            icon,
              title,
                description,
                  href,
                    color,
                    }: LaboratoryCardProps) {
                      return (
                          <article
                                style={{
                                        background: "white",
                                                border: "1px solid #E2E8F0",
                                                        borderRadius: 20,
                                                                padding: 24,
                                                                        transition: "transform 0.2s ease",
                                                                              }}
                                                                                  >
                                                                                        <div
                                                                                                style={{
                                                                                                          width: 65,
                                                                                                                    height: 65,
                                                                                                                              borderRadius: 18,
                                                                                                                                        background: color,
                                                                                                                                                  display: "grid",
                                                                                                                                                            placeItems: "center",
                                                                                                                                                                      fontSize: 34,
                                                                                                                                                                              }}
                                                                                                                                                                                    >
                                                                                                                                                                                            {icon}
                                                                                                                                                                                                  </div>

                                                                                                                                                                                                        <h2 style={{ color: "#102B50", marginTop: 20 }}>{title}</h2>

                                                                                                                                                                                                              <p style={{ color: "#64748B", lineHeight: 1.9 }}>
                                                                                                                                                                                                                      {description}
                                                                                                                                                                                                                            </p>

                                                                                                                                                                                                                                  <a
                                                                                                                                                                                                                                          href={href}
                                                                                                                                                                                                                                                  style={{
                                                                                                                                                                                                                                                            display: "inline-block",
                                                                                                                                                                                                                                                                      marginTop: 12,
                                                                                                                                                                                                                                                                                color: "#087F72",
                                                                                                                                                                                                                                                                                          fontWeight: 700,
                                                                                                                                                                                                                                                                                                  }}
                                                                                                                                                                                                                                                                                                        >
                                                                                                                                                                                                                                                                                                                دخول المعمل ←
                                                                                                                                                                                                                                                                                                                      </a>
                                                                                                                                                                                                                                                                                                                          </article>
                                                                                                                                                                                                                                                                                                                            );
                                                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                                                            