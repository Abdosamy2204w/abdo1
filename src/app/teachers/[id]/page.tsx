"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getSupabaseBrowserClient, gradeLabel } from "@/lib/supabaseClient";

export default function PublicTeacherPage() {
  const { id } = useParams<{id:string}>();
  const supabase = getSupabaseBrowserClient();
  const [teacher,setTeacher] = useState<any>(null);
  const [courses,setCourses] = useState<any[]>([]);
  const [error,setError] = useState("");
  useEffect(()=>{ if(!supabase||!id)return; void (async()=>{
    const [p,c] = await Promise.all([
      supabase.from("profiles").select("full_name").eq("id",id).maybeSingle(),
      supabase.from("teacher_profiles").select("headline,bio,subjects").eq("user_id",id).maybeSingle(),
    ]);
    if(p.error||c.error){setError(p.error?.message||c.error?.message||"تعذر تحميل الصفحة");return;}
    setTeacher({...p.data,...c.data});
    const result=await supabase.from("courses").select("id,title,description,subject,grade_level,cover_url").eq("teacher_id",id).eq("is_published",true).order("created_at",{ascending:false});
    if(result.error)setError(result.error.message);else setCourses(result.data??[]);
  })();},[id]);
  return <main dir="rtl" className="min-h-screen bg-slate-50"><header className="bg-[#0b1f3a] px-5 py-16 text-white"><div className="mx-auto max-w-6xl"><Link href="/" className="text-sm text-teal-200">Virtual Labs ←</Link><div className="mt-8 flex items-center gap-5"><div className="grid h-20 w-20 place-items-center rounded-3xl bg-teal-400 text-4xl text-slate-950">👨‍🏫</div><div><p className="font-bold text-teal-200">صفحة المدرس</p><h1 className="mt-1 text-3xl font-black">{teacher?.full_name||"مدرس على المنصة"}</h1><p className="mt-2 text-slate-300">{teacher?.headline}</p></div></div><p className="mt-6 max-w-3xl leading-8 text-slate-300">{teacher?.bio}</p><div className="mt-4 flex flex-wrap gap-2">{(teacher?.subjects??[]).map((s:string)=><span key={s} className="rounded-full bg-white/10 px-3 py-1 text-sm">{s}</span>)}</div></div></header><section className="mx-auto max-w-6xl px-5 py-12"><h2 className="text-2xl font-black">كورسات المدرس</h2>{error&&<p className="mt-5 text-rose-700">{error}</p>}<div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{courses.map(c=><article key={c.id} className="rounded-3xl border bg-white p-6 shadow-sm"><p className="text-sm font-bold text-teal-700">{c.subject} · {gradeLabel(c.grade_level)}</p><h3 className="mt-3 text-xl font-black">{c.title}</h3><p className="mt-3 line-clamp-3 leading-7 text-slate-500">{c.description}</p><Link href={`/courses/${c.id}`} className="primary-button mt-5 w-full">دخول الكورس ←</Link></article>)}</div>{!courses.length&&!error&&<p className="mt-6 rounded-2xl bg-white p-6 text-slate-500">لا توجد كورسات منشورة حاليًا.</p>}</section></main>;
}
