"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getSupabaseBrowserClient, GRADE_OPTIONS, gradeLabel } from "@/lib/supabaseClient";
import "../reference-directory.css";

type Course = { id:string; title:string; description:string|null; subject:string; grade_level:string; teacher_id:string; cover_url:string|null; price:number };

export default function CoursesIndex(){
 const supabase=getSupabaseBrowserClient();
 const [courses,setCourses]=useState<Course[]>([]);
 const [grade,setGrade]=useState("");
 const [search,setSearch]=useState("");
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState("");

 useEffect(()=>{
  let active=true;
  async function load(){
   setLoading(true);setError("");
   if(!supabase){setLoading(false);setError("خدمة الكورسات غير متاحة حاليًا.");return;}
   let query=supabase.from("courses").select("id,title,description,subject,grade_level,teacher_id,cover_url,price").eq("is_published",true).order("created_at",{ascending:false}).limit(100);
   if(grade)query=query.eq("grade_level",grade);
   const {data,error:e}=await query;
   if(!active)return;
   if(e)setError("تعذر تحميل الكورسات حاليًا. حاول مرة تانية.");
   else setCourses((data??[]) as Course[]);
   setLoading(false);
  }
  void load();return()=>{active=false;};
 },[grade,supabase]);

 const filtered=useMemo(()=>courses.filter(c=>(c.title+" "+c.subject).toLocaleLowerCase("ar").includes(search.trim().toLocaleLowerCase("ar"))),[courses,search]);
 return <main dir="rtl" className="edu-directory">
  <header className="edu-dir-hero"><div className="edu-dir-wrap">
   <Link href="/" className="edu-dir-breadcrumb">الرئيسية ← الكورسات</Link>
   <h1>اكتشف الكورسات التعليمية</h1>
   <p>اختار المادة والمدرس والكورس المناسب لصفك، وابدأ رحلتك التعليمية.</p>
   <Link href="/teachers" className="edu-dir-back">تعرّف على المدرسين ←</Link>
  </div></header>
  <section className="edu-dir-wrap" style={{paddingTop:24,paddingBottom:55}}>
   <div className="edu-dir-tools">
    <input className="edu-dir-input" value={search} onChange={e=>setSearch(e.target.value)} placeholder="ابحث باسم الكورس أو المادة..." aria-label="البحث عن الكورسات"/>
    <select className="edu-dir-select" value={grade} onChange={e=>setGrade(e.target.value)} aria-label="تصفية حسب الصف"><option value="">كل الصفوف الدراسية</option>{GRADE_OPTIONS.map(g=><option key={g.value} value={g.value}>{g.label}</option>)}</select>
   </div>
   <div className="edu-section-head"><div><span className="edu-section-kicker">COURSE CATALOG</span><h2>الكورسات المتاحة</h2><p>النتائج المعروضة من الكورسات المنشورة على المنصة.</p></div><span className="edu-more">{filtered.length} كورس</span></div>
   {loading?<div className="edu-dir-empty">جاري تحميل الكورسات...</div>:error?<div className="edu-dir-empty">{error}</div>:filtered.length?
    <div className="edu-dir-grid">{filtered.map(c=><article className="edu-dir-card" key={c.id}>
     <div className="edu-dir-cover">{c.cover_url?<img src={c.cover_url} alt="غلاف الكورس"/>:"📚"}</div>
     <div className="edu-dir-card-body"><span className="edu-dir-tag">{c.subject} · {gradeLabel(c.grade_level)}</span><h2>{c.title}</h2><p>{c.description||"تفاصيل المحتوى الدراسي متاحة داخل صفحة الكورس."}</p>
      <div className="edu-dir-card-foot"><span className="edu-dir-price">{c.price>0?c.price+" جنيه":"كورس مجاني"}</span><Link className="edu-dir-link" href={"/courses/"+c.id}>تفاصيل الكورس ←</Link></div>
      <Link className="edu-dir-link" style={{display:"inline-block",marginTop:12}} href={"/teachers/"+c.teacher_id}>صفحة المدرس</Link>
     </div></article>)}</div>
    :<div className="edu-dir-empty">مفيش كورسات منشورة مطابقة للبحث أو الصف المختار حاليًا.</div>}
  </section>
 </main>;
}