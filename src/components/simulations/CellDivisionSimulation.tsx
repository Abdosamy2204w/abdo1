"use client";

import { useState } from "react";

const stages = [
  {
    name: "الطور البيني",
    title: "Interphase",
    description:
      "تنمو الخلية وتضاعف مادتها الوراثية DNA استعدادًا للانقسام.",
    symbol: "🟣",
  },
  {
    name: "الطور التمهيدي",
    title: "Prophase",
    description:
      "تتكثف الكروموسومات ويبدأ تكوّن خيوط المغزل ويختفي الغلاف النووي تدريجيًا.",
    symbol: "🧬",
  },
  {
    name: "الطور الاستوائي",
    title: "Metaphase",
    description:
      "تصطف الكروموسومات في منتصف الخلية وترتبط بخيوط المغزل.",
    symbol: "➕",
  },
  {
    name: "الطور الانفصالي",
    title: "Anaphase",
    description:
      "تنفصل الكروماتيدات الشقيقة وتتجه نحو قطبي الخلية.",
    symbol: "↔️",
  },
  {
    name: "الطور النهائي",
    title: "Telophase",
    description:
      "تتكون نواتان جديدتان حول مجموعتي الكروموسومات.",
    symbol: "🔵",
  },
  {
    name: "الانقسام السيتوبلازمي",
    title: "Cytokinesis",
    description:
      "ينقسم السيتوبلازم وتتكون خليتان بنتان تحملان العدد نفسه من الكروموسومات.",
    symbol: "🔬",
  },
];

export default function CellDivisionSimulation() {
  const [stage, setStage] = useState(0);

  const current = stages[stage];

  const resetSimulation = () => setStage(0);

  return (
    <section className="space-y-6 rounded-2xl border bg-white p-5">
      <div>
        <h2 className="text-xl font-bold text-slate-800">
          محاكاة الانقسام الميتوزي
        </h2>

        <p className="mt-2 leading-7 text-slate-500">
          انتقل بين المراحل لفهم كيفية انقسام الخلية
          وتكوين خليتين بنتين.
        </p>
      </div>

      <div className="rounded-2xl bg-slate-50 p-6 text-center">
        <div className="mb-4 text-6xl">
          {current.symbol}
        </div>

        <div className="mx-auto flex min-h-40 max-w-sm items-center justify-center">
          {stage < 3 && (
            <div className="flex h-40 w-40 items-center justify-center rounded-full border-4 border-teal-500 bg-teal-50">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-purple-400 bg-purple-100 text-3xl">
                {stage === 0 ? "●" : "X X"}
              </div>
            </div>
          )}

          {stage === 3 && (
            <div className="flex w-full items-center justify-between px-4">
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-teal-500 bg-teal-50 text-2xl">
                X X
              </div>

              <span className="text-2xl">↔</span>

              <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-teal-500 bg-teal-50 text-2xl">
                X X
              </div>
            </div>
          )}

          {stage === 4 && (
            <div className="flex h-40 w-40 items-center justify-center rounded-full border-4 border-teal-500 bg-teal-50">
              <div className="flex w-full justify-around">
                <span className="rounded-full bg-purple-200 p-3">●</span>
                <span className="rounded-full bg-purple-200 p-3">●</span>
              </div>
            </div>
          )}

          {stage === 5 && (
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-teal-500 bg-teal-50 text-3xl">
                ●
              </div>

              <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-teal-500 bg-teal-50 text-3xl">
                ●
              </div>
            </div>
          )}
        </div>

        <h3 className="mt-5 text-xl font-bold text-slate-800">
          {current.name}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          {current.title}
        </p>

        <p className="mt-4 leading-8 text-slate-600">
          {current.description}
        </p>
      </div>

      <div>
        <div className="mb-2 flex justify-between text-sm text-slate-500">
          <span>تقدم التجربة</span>
          <span>{stage + 1} من {stages.length}</span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-teal-500 transition-all"
            style={{
              width: `${((stage + 1) / stages.length) * 100}%`,
            }}
          />
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-3">
        <button
          className="rounded-xl bg-slate-200 px-5 py-3 text-slate-800 disabled:opacity-40"
          onClick={() => setStage((old) => Math.max(0, old - 1))}
          disabled={stage === 0}
        >
          المرحلة السابقة
        </button>

        <button
          className="rounded-xl bg-teal-600 px-5 py-3 text-white disabled:opacity-40"
          onClick={() =>
            setStage((old) => Math.min(stages.length - 1, old + 1))
          }
          disabled={stage === stages.length - 1}
        >
          المرحلة التالية
        </button>
      </div>

      <button
        className="w-full rounded-xl border border-slate-300 px-5 py-3"
        onClick={resetSimulation}
      >
        إعادة ضبط التجربة
      </button>
    </section>
  );
}