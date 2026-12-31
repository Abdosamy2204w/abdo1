"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabaseClient";
import "../reference-directory.css";

type Teacher={id:string;full_name:string;avatar_url:string|null};

export default function TeachersDirectory(){
 const supabase=getSupabaseBrowserClient();
 const [teachers,setTeachers]=useState<Teacher[]>([]);
 const [search,setSearch]=useState("");
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState("");
 useEffect(()=>{
  let active=true;
  async function load(){
   if(!supabase){setLoading(false);setError("خدمة المدرسين غير متاحة حاليًا.");return;}
   const {data,error:e}=await supabase.from("profiles").select("id,full_name,avatar_url").eq("role","teacher").order("full_name").limit(100);
   if(!active)return;
   if(e)setError("تعذر تحميل قائمة المدرسين حاليًا.");
   else setTeachers((data??[]) as Teacher[]);
   setLoading(false);
  }
  void load();return()=>{active=false;};
 },[supabase]);
 const filtered=useMemo(()=>teachers.filter(t=>t.full_name.toLocaleLowerCase("ar").includes(search.trim().toLocaleLowerCase("ar"))),[teachers,search]);
 return <main dir="rtl" className="edu-directory">
  <header className="edu-dir-hero"><div className="edu-dir-wrap">
   <Link href="/" className="edu-dir-breadcrumb">الرئيسية ← المدرسون</Link>
   <h1>اختار المدرس اللي يناسبك</h1>
   <p>تعرّف على المدرسين وصفحاتهم والكورسات المنشورة على EduLab.</p>
   <Link href="/courses" className="edu-dir-back">تصفّح الكورسات ←</Link>
  </div></header>
  <section className="edu-dir-wrap" style={{paddingTop:24,paddingBottom:55}}>
   <div className="edu-dir-tools" style={{gridTemplateColumns:"1fr"}}>
    <input className="edu-dir-input" value={search} onChange={e=>setSearch(e.target.value)} placeholder="ابحث باسم المدرس..." aria-label="البحث عن مدرس"/>
   </div>
   <div className="edu-section-head"><div><span className="edu-section-kicker">OUR TEACHERS</span><h2>مدرسو EduLab</h2><p>الملفات المعروضة تخص حسابات المدرسين المسجلة على المنصة.</p></div><span className="edu-more">{filtered.length} مدرس</span></div>
   {loading?<div className="edu-dir-empty">جاري تحميل المدرسين...</div>:error?<div className="edu-dir-empty">{error}</div>:filtered.length?
    <div className="edu-dir-grid">{filtered.map(t=><Link className="edu-dir-card" href={"/teachers/"+t.id} key={t.id}>
     <div className="edu-teacher-line"><span className="edu-teacher-avatar">{t.avatar_url?<img src={t.avatar_url} alt=""/>:"👨‍🏫"}</span><span><b>{t.full_name}</b><small>عرض صفحة المدرس والكورسات ←</small></span></div>
    </Link>)}</div>
    :<div className="edu-dir-empty">لا توجد صفحات مدرسين منشورة مطابقة للبحث حاليًا.</div>}
  </section>
 </main>;
}