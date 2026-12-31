"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getSupabaseBrowserClient, gradeLabel } from "@/lib/supabaseClient";

type TeacherProfileRecord = { full_name: string | null; headline: string | null; bio: string | null; subjects: string[]; avatar_url: string | null };
type TeacherCourseRecord = { id: string; title: string; description: string | null; subject: string; grade_level: string; cover_url: string | null; price: number };
type TeacherAccessRecord = { has_access: boolean; access_fee: number; teacher_name: string | null; avatar_url: string | null; headline: string | null };

export default function PublicTeacherPage() {
  const { id } = useParams<{id:string}>();
  const supabase = getSupabaseBrowserClient();
  const [teacher,setTeacher] = useState<TeacherProfileRecord | null>(null);
  const [courses,setCourses] = useState<TeacherCourseRecord[]>([]);
  const [access,setAccess] = useState<TeacherAccessRecord | null>(null);
  const [error,setError] = useState("");
  useEffect(()=>{ if(!supabase||!id)return; void (async()=>{
    const {data:gate,error:gateError}=await supabase.rpc("get_teacher_page_access",{p_teacher_id:id});
    if(gateError||!gate?.[0]){setError(gateError?.message||"تعذر تحميل الصفحة");return;}
    setAccess(gate[0]);
    if(!gate[0].has_access){setTeacher({full_name:gate[0].teacher_name??null,headline:gate[0].headline??null,avatar_url:gate[0].avatar_url??null,bio:null,subjects:[]});return;}
    const [p,c] = await Promise.all([
      supabase.from("profiles").select("full_name").eq("id",id).maybeSingle(),
      supabase.from("teacher_profiles").select("headline,bio,subjects,avatar_url").eq("user_id",id).maybeSingle(),
    ]);
    if(p.error||c.error){setError(p.error?.message||c.error?.message||"تعذر تحميل الصفحة");return;}
    setTeacher({full_name:p.data?.full_name??null,headline:c.data?.headline??null,bio:c.data?.bio??null,subjects:c.data?.subjects??[],avatar_url:c.data?.avatar_url??null});
    const result=await supabase.from("courses").select("id,title,description,subject,grade_level,cover_url,price").eq("teacher_id",id).eq("is_published",true).order("created_at",{ascending:false});
    if(result.error)setError(result.error.message);else setCourses(result.data??[]);
  })();},[id]);
  return <main dir="rtl" className="min-h-screen bg-slate-50"><header className="bg-[#0b1f3a] px-5 py-16 text-white"><div className="mx-auto max-w-6xl"><Link href="/" className="text-sm text-teal-200">Virtual Labs ←</Link><div className="mt-8 flex items-center gap-5">{teacher?.avatar_url?<img src={teacher.avatar_url} alt="صورة المدرس" className="h-20 w-20 rounded-3xl object-cover"/>:<div className="grid h-20 w-20 place-items-center rounded-3xl bg-teal-400 text-4xl text-slate-950">👨‍🏫</div>}<div><p className="font-bold text-teal-200">صفحة المدرس</p><h1 className="mt-1 text-3xl font-black">{teacher?.full_name||"مدرس على المنصة"}</h1><p className="mt-2 text-slate-300">{teacher?.headline}</p></div></div>{access&&!access.has_access?<div className="mt-7 max-w-xl rounded-2xl border border-white/15 bg-white/10 p-5"><h2 className="text-xl font-black">صفحة المدرس مدفوعة</h2><p className="mt-2 leading-7 text-slate-200">للوصول إلى صفحة المدرس والكورسات التابعة له، يلزم سداد رسوم الدخول.</p><p className="mt-3 text-2xl font-black text-teal-200">{Number(access.access_fee).toFixed(2)} جنيه</p><Link href={`/payments/manual/teacher_page/${id}`} className="mt-4 inline-flex rounded-xl bg-teal-400 px-5 py-3 font-black text-slate-950">طلب الدفع اليدوي ←</Link></div>:<><p className="mt-6 max-w-3xl leading-8 text-slate-300">{teacher?.bio}</p><div className="mt-4 flex flex-wrap gap-2">{(teacher?.subjects??[]).map((s:string)=><span key={s} className="rounded-full bg-white/10 px-3 py-1 text-sm">{s}</span>)}</div></>}</div></header><section className="mx-auto max-w-6xl px-5 py-12"><h2 className="text-2xl font-black">كورسات المدرس</h2>{error&&<p className="mt-5 text-rose-700">{error}</p>}<div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{courses.map(c=><article key={c.id} className="overflow-hidden rounded-3xl border bg-white shadow-sm">{c.cover_url&&<img src={c.cover_url} alt="غلاف الكورس" className="h-40 w-full object-cover" />}<div className="p-6"><p className="text-sm font-bold text-teal-700">{c.subject} · {gradeLabel(c.grade_level)}</p><h3 className="mt-3 text-xl font-black">{c.title}</h3><p className="mt-3 line-clamp-3 leading-7 text-slate-500">{c.description}</p><p className="mt-3 font-black text-slate-800">{c.price>0?`${c.price} جنيه`:"مجاني"}</p><Link href={`/courses/${c.id}`} className="primary-button mt-5 w-full">دخول الكورس ←</Link></div></article>)}</div>{!courses.length&&!error&&<p className="mt-6 rounded-2xl bg-white p-6 text-slate-500">لا توجد كورسات منشورة حاليًا.</p>}</section></main>;
}
