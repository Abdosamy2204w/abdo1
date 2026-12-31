"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "@/lib/supabaseClient";

export default function StaffLoginPage() {
  const router = useRouter();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  const [showPassword,setShowPassword] = useState(false);

  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    const supabase = getSupabaseBrowserClient();
    if (!supabase) { setError("إعداد Supabase غير مكتمل. راجع إعدادات Vercel."); return; }
    setBusy(true);
    try {
      const {error:authError} = await supabase.auth.signInWithPassword({email:email.trim(),password});
      if (authError) throw authError;
      const {data:{user}} = await supabase.auth.getUser();
      const {data:profile,error:profileError} = user
        ? await supabase.from("profiles").select("role").eq("id",user.id).single()
        : {data:null,error:null};
      if (profileError || !profile || !["owner","admin"].includes(profile.role)) {
        await supabase.auth.signOut();
        throw new Error("هذا الحساب ليس حساب مالك أو إدارة. استخدم بوابة الطالب أو المدرس.");
      }
      router.replace(profile.role === "owner" ? "/owner" : "/admin/users");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "تعذر تسجيل الدخول.");
    } finally { setBusy(false); }
  }

  return <main dir="rtl" className="relative grid min-h-screen overflow-hidden bg-[#0b1f3a] px-4 py-10 md:grid-cols-2 md:p-0">
    <div className="pointer-events-none absolute inset-0 opacity-30" style={{backgroundImage:"radial-gradient(circle at 20% 20%,#14b8a6,transparent 32%),radial-gradient(circle at 85% 85%,#2563eb,transparent 35%)"}} />
    <section className="relative z-10 flex flex-col justify-center px-2 py-8 text-white md:px-14 lg:px-24">
      <Link href="/" className="mb-14 flex items-center gap-3 text-xl font-black"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-400 text-2xl text-slate-950">⚗</span>EduLab</Link>
      <span className="text-sm font-black text-teal-300">بوابة المالك والإدارة</span>
      <h1 className="mt-4 text-4xl font-black leading-tight md:text-5xl">إدارة المنصة من مكان واحد</h1>
      <p className="mt-5 max-w-lg leading-9 text-slate-300">دخول منفصل وآمن لحسابات المالك والإدارة. الصلاحيات تُقرأ من حساب Supabase ولا يمكن اختيارها من نموذج الدخول.</p>
    </section>
    <section className="relative z-10 flex items-center justify-center py-8 md:bg-white md:px-8">
      <div className="w-full max-w-md rounded-[2rem] bg-white p-7 shadow-2xl md:p-10">
        <Link href="/" className="text-sm font-bold text-slate-400 hover:text-teal-700">← العودة للرئيسية</Link>
        <div className="mt-8"><span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-black text-teal-800">دخول محمي</span><h2 className="mt-4 text-3xl font-black text-slate-950">تسجيل دخول الإدارة</h2><p className="mt-2 leading-7 text-slate-500">استخدم البريد وكلمة المرور المعتمدين لحسابك.</p></div>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <div><label htmlFor="staff-email" className="mb-2 block text-sm font-extrabold text-slate-700">البريد الإلكتروني</label><input id="staff-email" type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-left outline-none focus:border-teal-500 focus:bg-white" dir="ltr" /></div>
          <div><label htmlFor="staff-password" className="mb-2 block text-sm font-extrabold text-slate-700">كلمة المرور</label><div className="relative"><input id="staff-password" type={showPassword?"text":"password"} autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 pl-20 outline-none focus:border-teal-500 focus:bg-white" /><button type="button" onClick={()=>setShowPassword(v=>!v)} className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-teal-700">{showPassword?"إخفاء":"إظهار"}</button></div></div>
          {error&&<p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm leading-7 text-rose-800">{error}</p>}
          <button disabled={busy} className="w-full rounded-xl bg-gradient-to-l from-teal-600 to-cyan-600 px-5 py-4 font-black text-white shadow-lg disabled:opacity-60">{busy?"جارٍ التحقق...":"دخول لوحة التحكم ←"}</button>
        </form>
        <p className="mt-7 text-center text-xs leading-6 text-slate-400">هذه البوابة لا تنشئ حسابات ولا تمنح صلاحيات تلقائيًا.</p>
      </div>
    </section>
  </main>;
}
