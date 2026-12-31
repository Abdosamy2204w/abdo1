"use client";

import { useState } from "react";

export default function EnergySimulation() {
  const [force, setForce] = useState(20);
  const [distance, setDistance] = useState(5);
  const [time, setTime] = useState(2);

  // نفترض أن القوة في اتجاه الحركة
  const work = force * distance;
  const power = time > 0 ? work / time : 0;

  const resetSimulation = () => {
    setForce(20);
    setDistance(5);
    setTime(2);
  };

  return (
    <section className="card" style={{ marginTop: "24px" }}>
      <h2>⚡ محاكاة الشغل والقدرة</h2>

      <p>
        غيّر القوة والمسافة والزمن وشاهد النتائج العلمية مباشرة.
      </p>

      <div style={{ marginTop: "24px" }}>
        <label>القوة: {force} نيوتن</label>
        <input
          type="range"
          min="0"
          max="100"
          value={force}
          onChange={(e) => setForce(Number(e.target.value))}
          style={{ width: "100%" }}
        />
      </div>

      <div style={{ marginTop: "24px" }}>
        <label>المسافة: {distance} متر</label>
        <input
          type="range"
          min="0"
          max="50"
          value={distance}
          onChange={(e) => setDistance(Number(e.target.value))}
          style={{ width: "100%" }}
        />
      </div>

      <div style={{ marginTop: "24px" }}>
        <label>الزمن: {time} ثانية</label>
        <input
          type="range"
          min="1"
          max="20"
          value={time}
          onChange={(e) => setTime(Number(e.target.value))}
          style={{ width: "100%" }}
        />
      </div>

      <div className="card" style={{ marginTop: "24px" }}>
        <h3>نتائج المحاكاة</h3>

        <p>الشغل: {work.toFixed(2)} جول</p>

        <h2 style={{ color: "#16A34A" }}>
          القدرة: {power.toFixed(2)} وات
        </h2>

        <p>الشغل = القوة × المسافة</p>
        <p>القدرة = الشغل ÷ الزمن</p>
      </div>

      <button
        className="primary-button"
        onClick={resetSimulation}
      >
        إعادة ضبط التجربة
      </button>
    </section>
  );
}