"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl=process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export default function StudentLoginPage(){
  const router=useRouter();
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [showPassword,setShowPassword]=useState(false);
  async function handleSubmit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();setError("");
    if(!supabaseUrl||!supabaseKey){setError("تسجيل الدخول غير مُفعّل بعد. يجب إضافة NEXT_PUBLIC_SUPABASE_URL و NEXT_PUBLIC_SUPABASE_ANON_KEY في إعدادات Vercel.");return;}
    setBusy(true);
    try{
      const supabase=createClient(supabaseUrl,supabaseKey);
      const {error:authError}=await supabase.auth.signInWithPassword({email:email.trim(),password});
      if(authError)throw authError;
      const {data:{user}}=await supabase.auth.getUser();
      const {data:profile}=user?await supabase.from("profiles").select("role").eq("id",user.id).single():{data:null};
      router.push(profile?.role==="admin"?"/admin/users":profile?.role==="teacher"?"/teacher/dashboard":"/student/dashboard");router.refresh();
    }catch(err){setError(err instanceof Error?err.message:"تعذر تسجيل الدخول، حاول مرة أخرى.");}
    finally{setBusy(false);}
  }
  return <main className="relative grid min-h-screen overflow-hidden bg-[#0b1f3a] px-4 py-10 md:grid-cols-2 md:p-0" dir="rtl">
    <div className="pointer-events-none absolute inset-0 opacity-30" style={{backgroundImage:"radial-gradient(circle at 20% 20%,#14b8a6,transparent 32%),radial-gradient(circle at 85% 85%,#2563eb,transparent 35%)"}}/>
    <section className="relative z-10 flex flex-col justify-center px-2 py-8 text-white md:px-14 lg:px-24">
      <Link href="/" className="mb-14 flex items-center gap-3 text-xl font-black"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-400 text-2xl text-slate-950">⚗</span>Virtual Labs</Link>
      <span className="text-sm font-black text-teal-300">مساحة الطالب التعليمية</span>
      <h1 className="mt-4 text-4xl font-black leading-tight md:text-5xl">أهلاً بعودتك إلى عالم التجارب</h1>
      <p className="mt-5 max-w-lg leading-9 text-slate-300">سجّل دخولك وتابع رحلتك في المعامل الافتراضية، واستكشف التجارب وتعلّم بالتطبيق.</p>
      <div className="mt-10 grid max-w-md grid-cols-3 gap-3 text-center">{[["🧪","تجارب"],["📚","تعلم"],["📈","تقدم"]].map(([icon,label])=><div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className="text-2xl">{icon}</div><b className="mt-2 block text-sm">{label}</b></div>)}</div>
    </section>
    <section className="relative z-10 flex items-center justify-center py-8 md:bg-white md:px-8">
      <div className="w-full max-w-md rounded-[2rem] bg-white p-7 shadow-2xl md:p-10">
        <Link href="/" className="text-sm font-bold text-slate-400 hover:text-teal-700">← العودة للرئيسية</Link>
        <div className="mt-8"><span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-black text-teal-800">بوابة الطالب</span><h2 className="mt-4 text-3xl font-black text-slate-950">تسجيل الدخول</h2><p className="mt-2 leading-7 text-slate-500">أدخل بيانات حسابك للمتابعة.</p></div>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div><label htmlFor="student-email" className="mb-2 block text-sm font-extrabold text-slate-700">البريد الإلكتروني</label><input id="student-email" type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-left outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10" dir="ltr"/></div>
          <div><label htmlFor="student-password" className="mb-2 block text-sm font-extrabold text-slate-700">كلمة المرور</label><div className="relative"><input id="student-password" type={showPassword?"text":"password"} autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="أدخل كلمة المرور" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 pl-20 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-500/10"/><button type="button" onClick={()=>setShowPassword(v=>!v)} className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-teal-700">{showPassword?"إخفاء":"إظهار"}</button></div></div>
          {error&&<p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm leading-7 text-rose-800">{error}</p>}
          <button disabled={busy} className="w-full rounded-xl bg-gradient-to-l from-teal-600 to-cyan-600 px-5 py-4 font-black text-white shadow-lg shadow-teal-600/20 transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60">{busy?"جارٍ تسجيل الدخول...":"دخول إلى المنصة ←"}</button>
        </form>
        <p className="mt-7 text-center text-sm leading-7 text-slate-500">ليس لديك حساب؟ <Link href="/signup" className="font-black text-teal-700 hover:underline">أنشئ حساب طالب مجانًا</Link></p>
      </div>
    </section>
  </main>;
}
