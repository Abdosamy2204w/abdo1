"use client";

import { useState } from "react";

type Config = { label: string; unit: string; min: number; max: number; initial: number; explanation: (v: number) => string; mode: "particles" | "wave" | "pulse" | "progress" };

const configs: Record<string, Config> = {
  "physics-1": { label: "السرعة", unit: "م/ث", min: 1, max: 30, initial: 10, explanation: v => `كلما زادت السرعة تحرك الجسم مسافة أكبر في نفس الزمن. السرعة الحالية ${v} م/ث.`, mode: "progress" },
  "physics-2": { label: "القوة المؤثرة", unit: "نيوتن", min: 1, max: 100, initial: 30, explanation: v => `زيادة القوة المحصلة تزيد العجلة إذا ظلت الكتلة ثابتة. القوة الحالية ${v} نيوتن.`, mode: "progress" },
  "physics-3": { label: "فرق الجهد", unit: "فولت", min: 1, max: 24, initial: 12, explanation: v => `مع ثبات المقاومة، زيادة فرق الجهد تزيد شدة التيار وفق قانون أوم. الجهد الحالي ${v} فولت.`, mode: "progress" },
  "physics-4": { label: "الارتفاع", unit: "متر", min: 1, max: 30, initial: 10, explanation: v => `زيادة الارتفاع تزيد طاقة الوضع للجسم عند ثبات كتلته. الارتفاع الحالي ${v} متر.`, mode: "progress" },
  "physics-5": { label: "التردد", unit: "هرتز", min: 1, max: 20, initial: 5, explanation: () => `زيادة التردد تعني عدد اهتزازات أكبر في الثانية، فتتقارب قمم الموجة.`, mode: "wave" },
  "physics-6": { label: "البعد البؤري", unit: "سم", min: 5, max: 30, initial: 15, explanation: () => `تغيير البعد البؤري يغيّر موضع الصورة المتكوّنة وحجمها.`, mode: "progress" },
  "chemistry-1": { label: "درجة الحرارة", unit: "°C", min: 10, max: 90, initial: 25, explanation: () => `رفع درجة الحرارة يزيد متوسط الطاقة الحركية للجسيمات، فتتحرك أسرع.`, mode: "particles" },
  "chemistry-2": { label: "تركيز المواد المتفاعلة", unit: "%", min: 10, max: 100, initial: 40, explanation: () => `زيادة التركيز تعني جسيمات أكثر في الحجم نفسه وفرص تصادم أكبر.`, mode: "particles" },
  "chemistry-3": { label: "درجة الحرارة", unit: "°C", min: 10, max: 90, initial: 25, explanation: () => `تغيير درجة الحرارة قد يغيّر موضع الاتزان حسب طبيعة التفاعل.`, mode: "particles" },
  "chemistry-4": { label: "مستوى الطاقة", unit: "", min: 1, max: 7, initial: 3, explanation: () => `تنتقل الإلكترونات بين مستويات طاقة محددة حول النواة.`, mode: "pulse" },
  "chemistry-5": { label: "المسافة بين الذرات", unit: "وحدة", min: 1, max: 10, initial: 4, explanation: () => `تغيير المسافة بين الذرات يغيّر تمثيل الرابطة وقوتها.`, mode: "progress" },
  "chemistry-6": { label: "قيمة pH", unit: "", min: 0, max: 14, initial: 7, explanation: v => v < 7 ? "المحلول حمضي." : v > 7 ? "المحلول قاعدي." : "المحلول متعادل.", mode: "progress" },
  "chemistry-7": { label: "عدد وحدات المتفاعل", unit: "وحدة", min: 1, max: 10, initial: 5, explanation: () => `غيّر عدد وحدات المتفاعل ولاحظ كيف يجب أن تتوازن أعداد الذرات في طرفي المعادلة.`, mode: "particles" },
  "chemistry-8": { label: "درجة الحرارة", unit: "°C", min: 10, max: 90, initial: 25, explanation: () => `عند رفع درجة الحرارة تزداد سرعة حركة الجسيمات ويزداد معدل التصادمات الفعّالة غالبًا.`, mode: "particles" },
  "chemistry-9": { label: "العدد الذري", unit: "", min: 1, max: 20, initial: 6, explanation: () => `العدد الذري يحدد عدد البروتونات وهو ما يميز العنصر.`, mode: "progress" },
  "biology-1": { label: "فرق التركيز", unit: "%", min: 1, max: 100, initial: 50, explanation: () => `كلما زاد فرق التركيز زاد معدل الانتشار الصافي عادةً.`, mode: "particles" },
  "biology-2": { label: "تركيز المذاب خارج الخلية", unit: "%", min: 1, max: 100, initial: 50, explanation: () => `يتحرك الماء عبر الغشاء شبه المنفذ نحو الجهة الأعلى في تركيز المذاب.`, mode: "particles" },
  "biology-3": { label: "تقدم الانقسام", unit: "%", min: 0, max: 100, initial: 25, explanation: () => `حرّك المؤشر لمتابعة التغيرات المتتابعة خلال مراحل الانقسام الميتوزي.`, mode: "progress" },
  "biology-4": { label: "شدة الضوء", unit: "%", min: 0, max: 100, initial: 60, explanation: () => `زيادة شدة الضوء ترفع معدل البناء الضوئي حتى تصل العوامل الأخرى إلى حدودها.`, mode: "progress" },
  "biology-5": { label: "توفر الأكسجين", unit: "%", min: 0, max: 100, initial: 70, explanation: () => `الأكسجين ضروري للتنفس الهوائي ويساعد الخلية على إنتاج ATP.`, mode: "progress" },
  "biology-6": { label: "تقدم تضاعف DNA", unit: "%", min: 0, max: 100, initial: 35, explanation: () => `تابع تقدم فصل شريطي DNA وبناء الشريطين المكملين.`, mode: "progress" },
  "biology-7": { label: "تقدم الانقسام الميوزي", unit: "%", min: 0, max: 100, initial: 25, explanation: () => `تابع مراحل الانقسام الاختزالي وصولًا إلى تكوين أربع خلايا أحادية المجموعة الكروموسومية.`, mode: "progress" },
  "anatomy-1": { label: "معدل ضربات القلب", unit: "نبضة/دقيقة", min: 40, max: 160, initial: 75, explanation: () => `يتغير إيقاع النبض في النموذج مع تغيير معدل ضربات القلب.`, mode: "pulse" },
  "anatomy-2": { label: "معدل التنفس", unit: "نفس/دقيقة", min: 6, max: 35, initial: 16, explanation: () => `يتغير إيقاع تمدد الرئتين في النموذج مع معدل التنفس.`, mode: "pulse" },
  "anatomy-3": { label: "سرعة الإشارة العصبية", unit: "م/ث", min: 1, max: 120, initial: 60, explanation: () => `تتحرك الإشارة على المسار العصبي بصورة أسرع كلما زادت السرعة المحددة.`, mode: "progress" },
  "anatomy-4": { label: "معدل حركة الطعام", unit: "%", min: 1, max: 100, initial: 50, explanation: () => `يتغير تقدم حركة الطعام في النموذج مع تغيير المعدل.`, mode: "progress" },
  "anatomy-5": { label: "قوة انقباض العضلة", unit: "%", min: 1, max: 100, initial: 50, explanation: () => `زيادة قوة الانقباض تظهر في ارتفاع مؤشر القوة.`, mode: "pulse" },
  "anatomy-6": { label: "الحمل على العظام", unit: "%", min: 1, max: 100, initial: 40, explanation: () => `يزداد مؤشر الحمل الميكانيكي على النموذج كلما زادت القوة المؤثرة.`, mode: "progress" },
};

export default function LiveExperimentLab({ id }: { id: string }) {
  const config = configs[id] ?? configs["physics-1"];
  const [value, setValue] = useState(config.initial);
  const normalized = (value - config.min) / (config.max - config.min || 1);
  const duration = Math.max(0.35, 2.8 - normalized * 2.35);

  return (
    <section className="mt-6 rounded-2xl border border-cyan-200 bg-gradient-to-br from-slate-950 to-slate-800 p-5 text-white shadow-lg" dir="rtl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold text-cyan-300">مختبر بصري تفاعلي</span>
          <h2 className="mt-1 text-xl font-extrabold">غيّر المتغير وشاهد التأثير مباشرة</h2>
        </div>
        <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-cyan-100">محاكاة مباشرة</span>
      </div>

      <div className="rounded-xl bg-slate-900/80 p-4">
        <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-slate-950">
          {config.mode === "particles" && (
            <div className="relative h-full w-full">
              {Array.from({ length: 18 }, (_, i) => (
                <span key={i} className="absolute h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_14px_#67e8f9]" style={{ left: `${8 + (i * 37) % 84}%`, top: `${12 + (i * 23) % 72}%`, animation: `vl-drift ${duration + (i % 4) * 0.12}s linear infinite alternate`, animationDelay: `${i * -0.13}s` }} />
              ))}
              <div className="absolute bottom-3 right-3 text-xs text-cyan-100/70">حركة الجسيمات</div>
            </div>
          )}
          {config.mode === "wave" && (
            <svg viewBox="0 0 600 150" className="h-full w-full" role="img" aria-label="رسم موجة يتغير مع التردد">
              <path d={Array.from({ length: 241 }, (_, i) => { const x = i * 2.5; const y = 75 - Math.sin((i / 240) * Math.PI * 2 * (1 + normalized * 5)) * (18 + normalized * 34); return `${i ? "L" : "M"} ${x} ${y}`; }).join(" ")} fill="none" stroke="#67e8f9" strokeWidth="4" />
              <path d="M0 75 H600" stroke="#64748b" strokeDasharray="5 8" />
            </svg>
          )}
          {config.mode === "pulse" && (
            <div className="flex h-full w-full items-center justify-center gap-5">
              <div className="h-20 w-20 rounded-full border-4 border-rose-300 bg-rose-500/30 shadow-[0_0_40px_#fb7185]" style={{ animation: `vl-pulse ${duration}s ease-in-out infinite` }} />
              <div className="text-5xl font-black text-rose-200">♥</div>
            </div>
          )}
          {config.mode === "progress" && (
            <div className="w-full max-w-md px-8">
              <div className="mb-3 flex justify-between text-sm text-cyan-100"><span>التأثير المرئي</span><span>{Math.round(normalized * 100)}%</span></div>
              <div className="h-5 overflow-hidden rounded-full bg-slate-700">
                <div className="h-full rounded-full bg-gradient-to-l from-cyan-300 to-teal-400 transition-all duration-300" style={{ width: `${Math.max(3, normalized * 100)}%` }} />
              </div>
              <div className="mt-5 flex justify-around text-3xl text-cyan-200"><span>●</span><span>●</span><span>●</span></div>
            </div>
          )}
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between gap-3">
            <label htmlFor={`lab-control-${id}`} className="font-bold">{config.label}</label>
            <strong className="rounded-lg bg-cyan-300/15 px-3 py-1 text-cyan-200">{value} {config.unit}</strong>
          </div>
          <input id={`lab-control-${id}`} type="range" min={config.min} max={config.max} value={value} onChange={e => setValue(Number(e.target.value))} className="w-full accent-cyan-300" />
          <div className="mt-2 flex justify-between text-xs text-slate-400"><span>{config.min}</span><span>{config.max} {config.unit}</span></div>
        </div>
      </div>

      <p className="mt-4 leading-7 text-cyan-50">{config.explanation(value)}</p>
      <style jsx>{`
        @keyframes vl-drift { from { transform: translate(0, 0) scale(.8); } to { transform: translate(${12 + normalized * 45}px, ${-8 - normalized * 30}px) scale(1.15); } }
        @keyframes vl-pulse { 0%, 100% { transform: scale(.82); opacity: .7; } 50% { transform: scale(1.18); opacity: 1; } }
      `}</style>
    </section>
  );
}
