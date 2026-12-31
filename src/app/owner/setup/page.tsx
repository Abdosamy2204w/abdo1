"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

export default function OwnerSetupPage() {
  const [secret,setSecret] = useState("");
  const [fullName,setFullName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  const [message,setMessage] = useState("");

  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setMessage(""); setBusy(true);
    try {
      const response = await fetch("/api/owner/bootstrap",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({secret,fullName,email,password})});
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "تعذر إنشاء حساب المالك.");
      setMessage("تم إنشاء حساب المالك. يمكنك الآن تسجيل الدخول من بوابة المالك والإدارة.");
      setSecret(""); setPassword("");
    } catch(e) { setError(e instanceof Error ? e.message : "حدث خطأ غير متوقع."); }
    finally { setBusy(false); }
  }

  return <main dir="rtl" className="min-h-screen bg-slate-50 px-4 py-10"><div className="mx-auto max-w-xl rounded-3xl border bg-white p-6 shadow-sm sm:p-9">
    <Link href="/staff/login" className="text-sm font-bold text-teal-700">← بوابة المالك والإدارة</Link>
    <span className="mt-8 inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-black text-amber-800">تهيئة أول مرة فقط</span>
    <h1 className="mt-4 text-3xl font-black text-slate-900">إنشاء حساب المالك الأساسي</h1>
    <p className="mt-3 text-sm leading-7 text-slate-600">قبل الاستخدام، أضف المتغير OWNER_SETUP_SECRET في إعدادات Vercel بقيمة عشوائية طويلة (32 حرفًا على الأقل)، وتأكد من وجود SUPABASE_SERVICE_ROLE_KEY على الخادم. لا تضع أي مفتاح سري داخل كود الواجهة.</p>
    <form onSubmit={submit} className="mt-7 space-y-4">
      <label className="block text-sm font-extrabold text-slate-700">مفتاح التهيئة السري<input required type="password" autoComplete="off" value={secret} onChange={e=>setSecret(e.target.value)} className="input mt-2 w-full text-left" dir="ltr" /></label>
      <label className="block text-sm font-extrabold text-slate-700">اسم المالك<input required minLength={3} maxLength={80} value={fullName} onChange={e=>setFullName(e.target.value)} className="input mt-2 w-full" /></label>
      <label className="block text-sm font-extrabold text-slate-700">البريد الإلكتروني<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="input mt-2 w-full text-left" dir="ltr" /></label>
      <label className="block text-sm font-extrabold text-slate-700">كلمة مرور قوية<input required minLength={12} type="password" autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} className="input mt-2 w-full text-left" dir="ltr" /></label>
      {error&&<p role="alert" className="rounded-xl bg-rose-50 p-4 text-sm text-rose-700">{error}</p>}
      {message&&<p role="status" className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">{message}</p>}
      <button disabled={busy} className="primary-button w-full disabled:opacity-60">{busy?"جارٍ إنشاء الحساب...":"إنشاء حساب المالك ←"}</button>
    </form>
    <p className="mt-5 text-xs leading-6 text-slate-400">المسار ينشئ مالكًا واحدًا فقط. بعد نجاح الإنشاء، تُرفض محاولات إنشاء مالك آخر تلقائيًا.</p>
  </div></main>;
}
