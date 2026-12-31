
"use client";

import { useState } from "react";

const elements: Record<number, { name: string; symbol: string }> = {
  1: { name: "الهيدروجين", symbol: "H" },
  2: { name: "الهيليوم", symbol: "He" },
  3: { name: "الليثيوم", symbol: "Li" },
  4: { name: "البيريليوم", symbol: "Be" },
  5: { name: "البورون", symbol: "B" },
  6: { name: "الكربون", symbol: "C" },
  7: { name: "النيتروجين", symbol: "N" },
  8: { name: "الأكسجين", symbol: "O" },
  9: { name: "الفلور", symbol: "F" },
  10: { name: "النيون", symbol: "Ne" },
};

export default function AtomSimulation() {
  const [protons, setProtons] = useState(6);
  const [neutrons, setNeutrons] = useState(6);
  const [electrons, setElectrons] = useState(6);

  const element = elements[protons];
  const massNumber = protons + neutrons;
  const charge = protons - electrons;

  const shells = [
    Math.min(electrons, 2),
    Math.min(Math.max(electrons - 2, 0), 8),
  ];

  return (
    <section className="card" style={{ marginTop: "24px" }}>
      <h2>⚛️ محاكاة تركيب الذرة</h2>

      <p>
        غيّر الجسيمات دون الذرية وشاهد كيف تتغير خصائص الذرة.
      </p>

      <div style={{ marginTop: "24px" }}>
        <label>عدد البروتونات: {protons}</label>
        <input
          type="range"
          min="1"
          max="10"
          value={protons}
          onChange={(e) => setProtons(Number(e.target.value))}
          style={{ width: "100%" }}
        />
      </div>

      <div style={{ marginTop: "24px" }}>
        <label>عدد النيوترونات: {neutrons}</label>
        <input
          type="range"
          min="0"
          max="15"
          value={neutrons}
          onChange={(e) => setNeutrons(Number(e.target.value))}
          style={{ width: "100%" }}
        />
      </div>

      <div style={{ marginTop: "24px" }}>
        <label>عدد الإلكترونات: {electrons}</label>
        <input
          type="range"
          min="0"
          max="18"
          value={electrons}
          onChange={(e) => setElectrons(Number(e.target.value))}
          style={{ width: "100%" }}
        />
      </div>

      <div className="card" style={{ marginTop: "24px" }}>
        <h3>العنصر الناتج</h3>

        <div style={{ fontSize: "48px", fontWeight: "bold" }}>
          {element?.symbol ?? "?"}
        </div>

        <h2>{element?.name ?? "عنصر غير متاح"}</h2>

        <p>العدد الذري: {protons}</p>
        <p>العدد الكتلي: {massNumber}</p>
        <p>الشحنة: {charge > 0 ? `+${charge}` : charge}</p>

        <p>التوزيع الإلكتروني: {shells.join(" ، ")}</p>

        <p>البروتونات: {protons}</p>
        <p>النيوترونات: {neutrons}</p>
        <p>الإلكترونات: {electrons}</p>

        <p>
          {charge === 0
            ? "الذرة متعادلة كهربائيًا."
            : charge > 0
              ? "الأيون موجب الشحنة."
              : "الأيون سالب الشحنة."}
        </p>
      </div>

      <button
        className="primary-button"
        onClick={() => {
          setProtons(6);
          setNeutrons(6);
          setElectrons(6);
        }}
      >
        إعادة ضبط التجربة
      </button>
    </section>
  );
}
