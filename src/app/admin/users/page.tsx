"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "@/lib/supabaseClient";

export default function AdminUsersPage() {
  const supabase=getSupabaseBrowserClient();
  const router=useRouter();
  const [role,setRole]=useState<"teacher"|"admin">("teacher");
  const [fullName,setFullName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [subject,setSubject]=useState("");
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const [message,setMessage]=useState("");
  const [isOwner,setIsOwner]=useState(false);

  useEffect(()=>{void(async()=>{
    if(!supabase)return;
    const {data:{user}}=await supabase.auth.getUser();
    if(!user){router.replace("/staff/login");return;}
    const {data}=await supabase.from("profiles").select("role").eq("id",user.id).single();
    if(data?.role!=="admin" && data?.role!=="owner")setError("هذه الصفحة مخصصة لحسابات الإدارة.");
    else setIsOwner(data.role==="owner");
  })();},[]);

  async function createAccount(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();setError("");setMessage("");
    if(!supabase){setError("إعداد Supabase غير مكتمل.");return;}
    setBusy(true);
    try{
      const {data:{session}}=await supabase.auth.getSession();
      if(!session?.access_token)throw new Error("انتهت جلسة الدخول. سجّل الدخول مرة أخرى.");
      const response=await fetch("/api/admin/users",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+session.access_token},body:JSON.stringify({fullName,email,password,role,subject})});
      const result=await response.json();
      if(!response.ok)throw new Error(result.error||"تعذر إنشاء الحساب.");
      setMessage("تم إنشاء الحساب بنجاح. يمكن للشخص تسجيل الدخول باستخدام البريد وكلمة المرور المحددين.");
      setFullName("");setEmail("");setPassword("");setSubject("");
    }catch(e){setError(e instanceof Error?e.message:"حدث خطأ غير متوقع.");}
    finally{setBusy(false);}
  }

  return <main dir="rtl" className="min-h-screen bg-slate-50">
    <header className="bg-[#172b4d] px-5 py-8 text-white"><div className="mx-auto max-w-5xl"><Link href="/" className="text-teal-200">الرئيسية ←</Link><h1 className="mt-4 text-3xl font-black">إدارة الحسابات والصلاحيات</h1><p className="mt-2 text-sm text-slate-300">إنشاء حسابات مدرسين، ويمكن للمالك وحده إنشاء حسابات إدارة.</p></div></header>
    <div className="mx-auto max-w-5xl px-5 py-9">
      <nav className="mb-6 flex flex-wrap gap-3"><Link className="secondary-button" href="/owner">لوحة المالك</Link><Link className="secondary-button" href="/admin/payments">إدارة المدفوعات</Link><Link className="secondary-button" href="/admin/teachers">طلبات انضمام المدرسين</Link></nav>
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
        <h2 className="text-xl font-black text-slate-900">إنشاء حساب جديد</h2>
        <p className="mt-2 text-sm leading-7 text-slate-500">الحسابات المنشأة هنا تحصل على الدور الذي تحدده الإدارة مباشرة. لا تشارك كلمة المرور إلا مع صاحب الحساب.</p>
        <form onSubmit={createAccount} className="mt-7 grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-extrabold text-slate-700">نوع الحساب<select value={role} onChange={e=>setRole(e.target.value as "teacher"|"admin")} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-500"><option value="teacher">مدرس</option>{isOwner&&<option value="admin">إدارة</option>}</select></label>
          <label className="text-sm font-extrabold text-slate-700">الاسم بالكامل<input required minLength={3} maxLength={80} value={fullName} onChange={e=>setFullName(e.target.value)} className="input mt-2 w-full" placeholder="اسم صاحب الحساب"/></label>
          <label className="text-sm font-extrabold text-slate-700">البريد الإلكتروني<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} dir="ltr" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left outline-none focus:border-teal-500" placeholder="name@example.com"/></label>
          <label className="text-sm font-extrabold text-slate-700">كلمة مرور مؤقتة<input required minLength={10} type="password" value={password} onChange={e=>setPassword(e.target.value)} dir="ltr" className="input mt-2 w-full text-left" placeholder="10 أحرف على الأقل"/></label>
          {role==="teacher"&&<label className="text-sm font-extrabold text-slate-700 sm:col-span-2">المادة<input required value={subject} onChange={e=>setSubject(e.target.value)} className="input mt-2 w-full" placeholder="مثال: الفيزياء"/></label>}
          {error&&<p role="alert" className="sm:col-span-2 rounded-xl bg-rose-50 p-4 text-sm text-rose-700">{error}</p>}
          {message&&<p role="status" className="sm:col-span-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">{message}</p>}
          <button disabled={busy} className="primary-button sm:col-span-2 disabled:opacity-60">{busy?"جارٍ إنشاء الحساب...":"إنشاء الحساب ←"}</button>
        </form>
      </section>
    </div>
  </main>;
}
