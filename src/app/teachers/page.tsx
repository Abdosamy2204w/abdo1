"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabaseClient";
type Teacher={id:string;full_name:string;avatar_url:string|null};
export default function TeachersDirectory(){
 const supabase=getSupabaseBrowserClient();const [teachers,setTeachers]=useState<Teacher[]>([]);const [loading,setLoading]=useState(true);
 useEffect(()=>{void(async()=>{if(!supabase){setLoading(false);return;}const {data}=await supabase.from("profiles").select("id,full_name,avatar_url").eq("role","teacher").order("full_name");setTeachers(data??[]);setLoading(false);})();},[]);
 return <main dir="rtl" className="min-h-screen bg-[#f6f8fb]"><header className="bg-[#172b4d] px-5 py-9 text-white"><div className="container"><Link href="/" className="text-teal-200">الرئيسية ←</Link><h1 className="mt-5 text-3xl font-black">المدرسون</h1><p className="mt-2 text-sm text-slate-300">اكتشف صفحات المدرسين والكورسات المتاحة.</p></div></header><section className="container py-10">{loading?<p className="text-slate-500">جارٍ تحميل المدرسين...</p>:teachers.length?<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{teachers.map(t=><Link key={t.id} href={"/teachers/"+t.id} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-teal-300 hover:shadow-md"><div className="grid h-14 w-14 place-items-center overflow-hidden rounded-full bg-teal-50 text-2xl">{t.avatar_url?<img src={t.avatar_url} alt="" className="h-full w-full object-cover"/>:"👨‍🏫"}</div><div><b className="font-black text-slate-900">{t.full_name}</b><p className="mt-1 text-xs text-teal-700">عرض صفحة المدرس ←</p></div></Link>)}</div>:<div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">لا توجد صفحات مدرسين منشورة حتى الآن.</div>}</section></main>;
}
