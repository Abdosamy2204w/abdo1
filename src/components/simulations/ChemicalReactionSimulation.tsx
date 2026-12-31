"use client";
import { useState } from "react";

export default function ChemicalReactionSimulation() {
  const [amount, setAmount] = useState(4);
  const [started, setStarted] = useState(false);
  const products = Math.floor(amount / 2);
  return <div className="space-y-6">
    <div className="rounded-2xl bg-gradient-to-br from-slate-950 to-indigo-950 p-5 text-white">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><span className="text-xs font-bold text-cyan-300">نموذج التفاعل</span><h3 className="mt-1 text-xl font-black">اتحاد المواد وتكوين النواتج</h3></div><span className="rounded-full bg-white/10 px-3 py-1 text-xs">A + B → AB</span></div>
      <div className="mt-6 grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-center">
        <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/5 p-4 text-center"><p className="font-bold text-cyan-200">المتفاعلات</p><div className="my-5 flex min-h-24 flex-wrap items-center justify-center gap-3">{Array.from({length:amount},(_,i)=><span key={i} className={`grid h-10 w-10 place-items-center rounded-full text-sm font-black shadow-lg ${i%2===0?"bg-cyan-300 text-slate-950":"bg-fuchsia-300 text-slate-950"}`}>{i%2===0?"A":"B"}</span>)}</div><p className="text-xs text-slate-300">عدد الجسيمات: {amount}</p></div>
        <div className="text-center text-3xl text-teal-300">→</div>
        <div className="rounded-2xl border border-emerald-300/20 bg-emerald-300/5 p-4 text-center"><p className="font-bold text-emerald-200">النواتج</p><div className="my-5 flex min-h-24 flex-wrap items-center justify-center gap-3">{Array.from({length:started?products:0},(_,i)=><span key={i} className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-emerald-300 to-teal-500 text-sm font-black text-slate-950 shadow-[0_0_22px_rgba(45,212,191,.3)] animate-pulse">AB</span>)}{!started&&<span className="text-sm text-slate-400">اضغط ابدأ التفاعل</span>}</div><p className="text-xs text-slate-300">جزيئات ناتجة: {started?products:0}</p></div>
      </div>
      <div className="mt-6 rounded-xl bg-white/5 p-4"><div className="flex justify-between gap-3"><label htmlFor="reactant-count" className="font-bold">كمية المتفاعلات</label><b className="text-cyan-200">{amount}</b></div><input id="reactant-count" type="range" min="2" max="12" step="2" value={amount} onChange={e=>{setAmount(Number(e.target.value));setStarted(false)}} className="mt-3 w-full accent-teal-300"/><div className="mt-4 flex flex-wrap gap-3"><button onClick={()=>setStarted(true)} className="rounded-xl bg-teal-300 px-5 py-3 font-black text-slate-950">ابدأ التفاعل</button><button onClick={()=>setStarted(false)} className="rounded-xl border border-white/20 px-5 py-3 font-bold text-white">إعادة التجربة</button></div></div>
    </div>
    <p className="rounded-xl bg-teal-50 p-4 leading-8 text-teal-950">عند بدء التفاعل تتحد جسيمات A وB لتكوين جزيئات AB. هذا نموذج مبسط يوضح فكرة تحول المتفاعلات إلى نواتج مع مراعاة أن عدد الجسيمات محفوظ في التمثيل.</p>
  </div>;
}
