"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "@/lib/supabaseClient";

export default function OwnerDashboard() {
  const router = useRouter();
  const [name,setName] = useState("");
  const [error,setError] = useState("");
  useEffect(() => { void (async () => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) { setError("إعداد Supabase غير مكتمل."); return; }
    const {data:{user}} = await supabase.auth.getUser();
    if (!user) { router.replace("/staff/login"); return; }
    const {data:profile,error:profileError} = await supabase.from("profiles").select("role,full_name").eq("id",user.id).single();
    if (profileError || profile?.role !== "owner") { router.replace(profile?.role === "admin" ? "/admin/users" : "/staff/login"); return; }
    setName(profile.full_name || "المالك");
  })(); },[router]);

  async function signOut() {
    const supabase = getSupabaseBrowserClient();
    await supabase?.auth.signOut();
    router.replace("/staff/login");
  }

  return <main dir="rtl" className="min-h-screen bg-slate-50">
    <header className="bg-gradient-to-l from-[#0b1f3a] to-[#087f78] px-5 py-10 text-white"><div className="mx-auto max-w-6xl"><Link href="/" className="text-teal-100">EduLab ←</Link><div className="mt-6 flex flex-wrap items-end justify-between gap-4"><div><span className="text-sm font-bold text-teal-200">لوحة المالك</span><h1 className="mt-2 text-3xl font-black">أهلًا، {name || "المالك"}</h1><p className="mt-2 text-sm text-slate-200">إدارة صلاحيات المنصة وأدوات التشغيل.</p></div><button onClick={()=>void signOut()} className="rounded-xl border border-white/30 px-4 py-2 text-sm font-bold">تسجيل الخروج</button></div></div></header>
    <div className="mx-auto max-w-6xl px-5 py-9">
      {error&&<p role="alert" className="mb-5 rounded-xl bg-rose-50 p-4 text-rose-700">{error}</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link href="/admin/users" className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><span className="text-3xl">👥</span><h2 className="mt-4 text-xl font-black">الحسابات والصلاحيات</h2><p className="mt-2 text-sm leading-7 text-slate-500">إنشاء حسابات المدرسين والإداريين وإدارة الأدوار.</p></Link>
        <Link href="/admin/teachers" className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><span className="text-3xl">🎓</span><h2 className="mt-4 text-xl font-black">طلبات المدرسين</h2><p className="mt-2 text-sm leading-7 text-slate-500">مراجعة طلبات الانضمام واعتمادها.</p></Link>
        <Link href="/admin/payments" className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><span className="text-3xl">💳</span><h2 className="mt-4 text-xl font-black">المدفوعات</h2><p className="mt-2 text-sm leading-7 text-slate-500">مراجعة طلبات الدفع وإعداد طرق الدفع.</p></Link>
      </div>
    </div>
  </main>;
}
