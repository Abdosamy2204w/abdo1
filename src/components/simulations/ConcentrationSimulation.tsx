"use client";
import { useState } from "react";

export default function ConcentrationSimulation() {
  const [concentration,setConcentration]=useState(35);
  const count=Math.round(4+concentration/4);
  const collisions=Math.round(count*concentration/12);
  return <div className="space-y-6">
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><span className="text-xs font-black text-indigo-600">محاكاة الجسيمات</span><h3 className="mt-1 text-xl font-black text-slate-900">كيف يؤثر التركيز في التصادمات؟</h3></div><span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800">تجربة تفاعلية</span></div>
      <div className="relative mt-5 h-64 overflow-hidden rounded-2xl border-2 border-indigo-200 bg-gradient-to-br from-indigo-950 to-slate-900">
        <div className="absolute inset-0 opacity-20" style={{backgroundImage:"linear-gradient(rgba(255,255,255,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.18) 1px,transparent 1px)",backgroundSize:"28px 28px"}}/>
        {Array.from({length:count},(_,i)=><span key={i} className="absolute h-4 w-4 rounded-full bg-cyan-300 shadow-[0_0_15px_#67e8f9]" style={{left:`${6+(i*47)%88}%`,top:`${8+(i*31)%78}%`,animation:`clash-float ${1.2+(i%5)*.22}s ease-in-out infinite alternate`,animationDelay:`${i*-.17}s`}}/>)}
        <div className="absolute bottom-3 right-3 rounded-lg bg-black/40 px-3 py-2 text-xs font-bold text-white">عدد الجسيمات: {count}</div>
        <style jsx>{`@keyframes clash-float{from{transform:translate(0,0)}to{transform:translate(24px,-18px)}}`}</style>
      </div>
      <div className="mt-6 rounded-xl bg-white p-4 shadow-sm"><div className="flex justify-between gap-3"><label htmlFor="concentration-level" className="font-bold text-slate-800">تركيز المواد المتفاعلة</label><b className="text-indigo-700">{concentration}%</b></div><input id="concentration-level" type="range" min="5" max="100" value={concentration} onChange={e=>setConcentration(Number(e.target.value))} className="mt-3 w-full accent-indigo-600"/><div className="mt-2 flex justify-between text-xs text-slate-400"><span>تركيز منخفض</span><span>تركيز مرتفع</span></div></div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2"><div className="rounded-xl bg-indigo-50 p-4"><p className="text-sm text-indigo-700">مؤشر التصادمات النسبي</p><strong className="mt-1 block text-3xl font-black text-indigo-950">{collisions}</strong></div><div className="rounded-xl bg-emerald-50 p-4"><p className="text-sm text-emerald-700">حالة النموذج</p><strong className="mt-1 block text-xl font-black text-emerald-950">{concentration<30?"تصادمات أقل":concentration<70?"تصادمات متوسطة":"تصادمات أكثر"}</strong></div></div>
    </div>
    <p className="rounded-xl bg-indigo-50 p-4 leading-8 text-indigo-950">كلما زاد التركيز زاد عدد الجسيمات في الحجم نفسه، فتزداد فرص التصادم بينها. النموذج يوضح العلاقة بصورة تعليمية مبسطة، وليس قياسًا تجريبيًا حقيقيًا.</p>
  </div>;
}
