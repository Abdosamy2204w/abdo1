"use client";

import { useState } from "react";

export default function ElectricitySimulation() {
  const [voltage, setVoltage] = useState(12);
    const [resistance, setResistance] = useState(6);
      const [isOn, setIsOn] = useState(true);

        const current = isOn && resistance > 0
            ? voltage / resistance
                : 0;

                  return (
                      <section className="card" style={{ marginTop: "24px" }}>
                            <h2>⚡ محاكاة الدائرة الكهربائية</h2>

                                  <p>
                                          غيّر الجهد والمقاومة ولاحظ تأثيرهما على شدة التيار.
                                                </p>

                                                      <div style={{ margin: "24px 0" }}>
                                                              <h3>مصدر الجهد: {voltage} فولت</h3>

                                                                      <input
                                                                                type="range"
                                                                                          min="1"
                                                                                                    max="24"
                                                                                                              value={voltage}
                                                                                                                        onChange={(e) => setVoltage(Number(e.target.value))}
                                                                                                                                  style={{ width: "100%" }}
                                                                                                                                          />
                                                                                                                                                </div>

                                                                                                                                                      <div style={{ margin: "24px 0" }}>
                                                                                                                                                              <h3>المقاومة: {resistance} أوم</h3>

                                                                                                                                                                      <input
                                                                                                                                                                                type="range"
                                                                                                                                                                                          min="1"
                                                                                                                                                                                                    max="20"
                                                                                                                                                                                                              value={resistance}
                                                                                                                                                                                                                        onChange={(e) => setResistance(Number(e.target.value))}
                                                                                                                                                                                                                                  style={{ width: "100%" }}
                                                                                                                                                                                                                                          />
                                                                                                                                                                                                                                                </div>

                                                                                                                                                                                                                                                      <div className="card" style={{ marginTop: "20px" }}>
                                                                                                                                                                                                                                                              <h3>نتائج التجربة</h3>

                                                                                                                                                                                                                                                                      <p>الجهد: {voltage} فولت</p>
                                                                                                                                                                                                                                                                              <p>المقاومة: {resistance} أوم</p>

                                                                                                                                                                                                                                                                                      <h2 style={{ color: "#16A34A" }}>
                                                                                                                                                                                                                                                                                                شدة التيار: {current.toFixed(2)} أمبير
                                                                                                                                                                                                                                                                                                        </h2>

                                                                                                                                                                                                                                                                                                                <p>القانون: شدة التيار = الجهد ÷ المقاومة</p>
                                                                                                                                                                                                                                                                                                                      </div>

                                                                                                                                                                                                                                                                                                                            <button
                                                                                                                                                                                                                                                                                                                                    className="primary-button"
                                                                                                                                                                                                                                                                                                                                            onClick={() => setIsOn(!isOn)}
                                                                                                                                                                                                                                                                                                                                                  >
                                                                                                                                                                                                                                                                                                                                                          {isOn ? "إيقاف الدائرة" : "تشغيل الدائرة"}
                                                                                                                                                                                                                                                                                                                                                                </button>

                                                                                                                                                                                                                                                                                                                                                                      <button
                                                                                                                                                                                                                                                                                                                                                                              className="secondary-button"
                                                                                                                                                                                                                                                                                                                                                                                      style={{ marginRight: "10px" }}
                                                                                                                                                                                                                                                                                                                                                                                              onClick={() => {
                                                                                                                                                                                                                                                                                                                                                                                                        setVoltage(12);
                                                                                                                                                                                                                                                                                                                                                                                                                  setResistance(6);
                                                                                                                                                                                                                                                                                                                                                                                                                            setIsOn(true);
                                                                                                                                                                                                                                                                                                                                                                                                                                    }}
                                                                                                                                                                                                                                                                                                                                                                                                                                          >
                                                                                                                                                                                                                                                                                                                                                                                                                                                  إعادة ضبط
                                                                                                                                                                                                                                                                                                                                                                                                                                                        </button>
                                                                                                                                                                                                                                                                                                                                                                                                                                                            </section>
                                                                                                                                                                                                                                                                                                                                                                                                                                                              );
                                                                                                                                                                                                                                                                                                                                                                                                                                                              }