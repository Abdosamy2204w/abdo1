"use client";

import { useState } from "react";

export default function MotionSimulation() {
      const [speed, setSpeed] = useState(10);
        const [time, setTime] = useState(5);

          const distance = speed * time;

            return (
                    <section className="card" style={{ marginTop: "24px" }}>
                          <h2>🚀 محاكاة الحركة والسرعة</h2>

                                <p>
                                        غيّر السرعة والزمن وشاهد تأثيرهما على المسافة.
                                              </p>

                                                    <div style={{ marginTop: "24px" }}>
                                                            <label>
                                                                      السرعة: {speed} متر/ثانية
                                                                              </label>

                                                                                      <input
                                                                                                type="range"
                                                                                                          min="0"
                                                                                                                    max="50"
                                                                                                                              value={speed}
                                                                                                                                        onChange={(event) =>
                                                                                                                                                    setSpeed(Number(event.target.value))
                                                                                                                                                              }
                                                                                                                                                                        style={{ width: "100%" }}
                                                                                                                                                                                />
                                                                                                                                                                                      </div>

                                                                                                                                                                                            <div style={{ marginTop: "24px" }}>
                                                                                                                                                                                                    <label>
                                                                                                                                                                                                              الزمن: {time} ثانية
                                                                                                                                                                                                                      </label>

                                                                                                                                                                                                                              <input
                                                                                                                                                                                                                                        type="range"
                                                                                                                                                                                                                                                  min="0"
                                                                                                                                                                                                                                                            max="20"
                                                                                                                                                                                                                                                                      value={time}
                                                                                                                                                                                                                                                                                onChange={(event) =>
                                                                                                                                                                                                                                                                                            setTime(Number(event.target.value))
                                                                                                                                                                                                                                                                                                      }
                                                                                                                                                                                                                                                                                                                style={{ width: "100%" }}
                                                                                                                                                                                                                                                                                                                        />
                                                                                                                                                                                                                                                                                                                              </div>

                                                                                                                                                                                                                                                                                                                                    <div className="card" style={{ marginTop: "24px" }}>
                                                                                                                                                                                                                                                                                                                                            <h3>نتائج المحاكاة</h3>

                                                                                                                                                                                                                                                                                                                                                    <p>السرعة: {speed} م/ث</p>
                                                                                                                                                                                                                                                                                                                                                            <p>الزمن: {time} ثانية</p>

                                                                                                                                                                                                                                                                                                                                                                    <h2 style={{ color: "#16A34A" }}>
                                                                                                                                                                                                                                                                                                                                                                              المسافة = {distance} متر
                                                                                                                                                                                                                                                                                                                                                                                      </h2>

                                                                                                                                                                                                                                                                                                                                                                                              <p>
                                                                                                                                                                                                                                                                                                                                                                                                        القانون المستخدم: المسافة = السرعة × الزمن
                                                                                                                                                                                                                                                                                                                                                                                                                </p>
                                                                                                                                                                                                                                                                                                                                                                                                                      </div>

                                                                                                                                                                                                                                                                                                                                                                                                                            <button
                                                                                                                                                                                                                                                                                                                                                                                                                                    className="primary-button"
                                                                                                                                                                                                                                                                                                                                                                                                                                            onClick={() => {
                                                                                                                                                                                                                                                                                                                                                                                                                                                          setSpeed(10);
                                                                                                                                                                                                                                                                                                                                                                                                                                                                    setTime(5);
                                                                                                                                                                                                                                                                                                                                                                                                                                            }}
                                                                                                                                                                                                                                                                                                                                                                                                                                                  >
                                                                                                                                                                                                                                                                                                                                                                                                                                                          إعادة ضبط التجربة
                                                                                                                                                                                                                                                                                                                                                                                                                                                                </button>
                                                                                                                                                                                                                                                                                                                                                                                                                                                                    </section>
            );
}
                                                                                                                                                                                                                                                                                                                                                                                                                                            }}
            )
}