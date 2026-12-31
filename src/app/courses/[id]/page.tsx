"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { getSupabaseBrowserClient, gradeLabel } from "@/lib/supabaseClient";

import type { User } from "@supabase/supabase-js";
type CourseRecord = { id: string; title: string; description: string | null; subject: string; grade_level: string; teacher_id: string; price: number; cover_url: string | null };
type CourseAccessRecord = { has_access: boolean; type?: "teacher_page" | "course"; amount?: number; teacherId?: string };
type CourseSectionRecord = { id: string; title: string; position: number };
type TeacherSummary = { id: string; full_name: string | null; headline: string | null };
type DiscussionReply = { id: string; body: string; author_id: string; created_at: string };
type DiscussionQuestion = { id: string; title: string; body: string; student_id: string; created_at: string; discussion_replies: DiscussionReply[] };
type SectionLesson = { lesson_id: string; lesson_title: string; description: string | null; quiz_id: string | null; quiz_title: string | null; is_unlocked: boolean; course_id: string };

export default function CoursePage(){
 const {id}=useParams<{id:string}>(); const router=useRouter(); const supabase=getSupabaseBrowserClient();
 const [course,setCourse]=useState<CourseRecord | null>(null);const [access,setAccess]=useState<CourseAccessRecord | null>(null);const [sections,setSections]=useState<CourseSectionRecord[]>([]);const [teacher,setTeacher]=useState<TeacherSummary | null>(null);const [questions,setQuestions]=useState<DiscussionQuestion[]>([]);const [user,setUser]=useState<User | null>(null);const [questionTitle,setQuestionTitle]=useState("");const [questionBody,setQuestionBody]=useState("");const [replyDrafts,setReplyDrafts]=useState<Record<string,string>>({});const [error,setError]=useState("");const [message,setMessage]=useState("");
 async function load(){
  if(!supabase||!id)return;
  const {data:{user:u}}=await supabase.auth.getUser();setUser(u);
  const {data:c,error:e}=await supabase.from("courses").select("id,title,description,subject,grade_level,teacher_id,price,cover_url").eq("id",id).single();
  if(e||!c){setError(e?.message||"الكورس غير متاح");return;}setCourse(c);
  const [teacherGate,courseGate]=await Promise.all([supabase.rpc("get_teacher_page_access",{p_teacher_id:c.teacher_id}),supabase.rpc("get_course_access",{p_course_id:id})]);
  const teacherAccess=teacherGate.data?.[0],courseAccess=courseGate.data?.[0];
  if(teacherGate.error||courseGate.error){setError(teacherGate.error?.message||courseGate.error?.message||"تعذر التحقق من صلاحية الدخول");return;}
  if(!teacherAccess?.has_access){setAccess({has_access:false,type:"teacher_page",amount:teacherAccess?.access_fee??0,teacherId:c.teacher_id});return;}
  if(!courseAccess?.has_access){setAccess({has_access:false,type:"course",amount:courseAccess?.course_price??0,teacherId:c.teacher_id});return;}
  setAccess({has_access:true});
  const [s,p,t,q]=await Promise.all([
   supabase.from("course_sections").select("id,title,position").eq("course_id",id).order("position"),
   supabase.from("profiles").select("full_name").eq("id",c.teacher_id).maybeSingle(),
   supabase.from("teacher_profiles").select("headline").eq("user_id",c.teacher_id).maybeSingle(),
   supabase.from("discussion_questions").select("id,title,body,student_id,created_at,discussion_replies(id,body,author_id,created_at)").eq("course_id",id).order("created_at",{ascending:false})
  ]);
  if(s.error)setError(s.error.message);else setSections(s.data??[]);
  setTeacher({id:c.teacher_id,full_name:p.data?.full_name??null,headline:t.data?.headline??null});
  if(q.error)setError(q.error.message);else setQuestions(q.data??[]);
 }
  // eslint-disable-next-line react-hooks/set-state-in-effect -- asynchronous Supabase data loading
 useEffect(()=>{void load();},[id]);
 if(access&&!access.has_access)return <main dir="rtl" className="grid min-h-screen place-items-center bg-slate-50 p-6"><section className="w-full max-w-xl rounded-3xl border bg-white p-8 text-center shadow-sm"><div className="text-5xl">🔒</div><h1 className="mt-4 text-2xl font-black">هذا المحتوى مدفوع</h1><p className="mt-3 leading-8 text-slate-600">{access.type==="teacher_page"?"يجب دفع رسوم دخول صفحة المدرس أولًا.":"يجب شراء هذا الكورس للوصول إلى الدروس والاختبارات والمنتدى."}</p><p className="mt-4 text-3xl font-black text-teal-700">{Number(access.amount).toFixed(2)} جنيه</p><Link href={`/payments/manual/${access.type}/${access.type==="teacher_page"?access.teacherId:id}`} className="primary-button mt-6 inline-flex">طلب الدفع اليدوي ←</Link><Link href="/courses" className="mt-4 block font-bold text-slate-500">العودة للكورسات</Link></section></main>;
 async function ask(e:FormEvent){e.preventDefault();if(!supabase||!user){router.push("/login");return;}setError("");const {error:e2}=await supabase.from("discussion_questions").insert({course_id:id,student_id:user.id,title:questionTitle,body:questionBody});if(e2)setError(e2.message);else{setQuestionTitle("");setQuestionBody("");setMessage("تم نشر سؤالك.");await load();}}
 async function reply(e:FormEvent,qid:string){e.preventDefault();if(!supabase||!user)return;const body=replyDrafts[qid]?.trim();if(!body)return;const {error:e2}=await supabase.from("discussion_replies").insert({question_id:qid,author_id:user.id,body});if(e2)setError(e2.message);else{setReplyDrafts({...replyDrafts,[qid]:""});setMessage("تم نشر الرد.");await load();}}
 return <main dir="rtl" className="min-h-screen bg-slate-50"><header className="bg-[#0b1f3a] px-5 py-12 text-white"><div className="mx-auto max-w-6xl"><Link href="/" className="text-sm text-teal-200">الرئيسية ←</Link>{course?.cover_url&&<img src={course.cover_url} alt="غلاف الكورس" className="mt-6 h-52 w-full max-w-2xl rounded-2xl object-cover"/>}<p className="mt-8 font-bold text-teal-200">{course?.subject} · {course?gradeLabel(course.grade_level):""} · {Number(course?.price??0)>0?`${Number(course?.price??0)} جنيه`:"مجاني"}</p><h1 className="mt-2 text-3xl font-black">{course?.title||"تحميل الكورس..."}</h1><p className="mt-4 max-w-3xl leading-8 text-slate-300">{course?.description}</p>{teacher?.id&&<Link href={`/teachers/${teacher.id}`} className="mt-5 inline-block font-bold text-teal-200">صفحة المدرس: {teacher.full_name||"المدرس"} ←</Link>}</div></header><div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 lg:grid-cols-[1.1fr_.9fr]"><section><h2 className="text-2xl font-black">محتوى الكورس</h2><div className="mt-5 space-y-4">{sections.map((section)=><article key={section.id} className="rounded-2xl border bg-white p-5"><h3 className="font-black">{section.title}</h3><SectionLessons sectionId={section.id}/></article>)}{!sections.length&&<p className="rounded-2xl bg-white p-5 text-slate-500">لم تتم إضافة وحدات بعد.</p>}</div></section><section><h2 className="text-2xl font-black">منتدى الأسئلة والنقاش</h2><form onSubmit={ask} className="mt-5 space-y-3 rounded-2xl border bg-white p-5"><h3 className="font-black">اسأل المدرس</h3><input required maxLength={140} className="input" value={questionTitle} onChange={e=>setQuestionTitle(e.target.value)} placeholder="عنوان السؤال"/><textarea required maxLength={4000} className="input min-h-28" value={questionBody} onChange={e=>setQuestionBody(e.target.value)} placeholder="اكتب سؤالك بالتفصيل"/><button className="primary-button w-full">نشر السؤال</button><p className="text-xs text-slate-400">الأسئلة والردود تظهر لجميع طلاب وزوار الكورس المنشور.</p></form>{message&&<p className="mt-3 text-sm text-emerald-700">{message}</p>}{error&&<p className="mt-3 text-sm text-rose-700">{error}</p>}<div className="mt-5 space-y-4">{questions.map(q=><article key={q.id} className="rounded-2xl border bg-white p-5"><h3 className="font-black">{q.title}</h3><p className="mt-2 whitespace-pre-wrap leading-7 text-slate-600">{q.body}</p><div className="mt-4 space-y-3 border-r-2 border-teal-100 pr-4">{(q.discussion_replies??[]).map((r: DiscussionReply)=><div key={r.id} className="rounded-xl bg-slate-50 p-3"><p className="text-xs font-black text-teal-700">{r.author_id===course?.teacher_id?"رد المدرس":"رد"}</p><p className="mt-1 leading-7">{r.body}</p></div>)}</div>{user?.id===course?.teacher_id&&<form onSubmit={e=>void reply(e,q.id)} className="mt-4 flex gap-2"><input className="input" value={replyDrafts[q.id]??""} onChange={e=>setReplyDrafts({...replyDrafts,[q.id]:e.target.value})} placeholder="اكتب رد المدرس"/><button className="primary-button">رد</button></form>}</article>)}{!questions.length&&<p className="rounded-2xl bg-white p-5 text-slate-500">لا توجد أسئلة بعد. ابدأ أول نقاش.</p>}</div></section></div></main>;
}

function SectionLessons({sectionId}:{sectionId:string}){
 const supabase=getSupabaseBrowserClient();const [lessons,setLessons]=useState<SectionLesson[]>([]);
 useEffect(()=>{if(!supabase)return;void(async()=>{const {data}=await supabase.rpc("get_section_lessons",{p_section_id:sectionId});setLessons(data??[]);})();},[sectionId]);
 return <div className="mt-3 space-y-2">{lessons.map(l=><div key={l.lesson_id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-3 text-sm"><span>{l.is_unlocked?"▶":"🔒"} {l.lesson_title}</span>{l.is_unlocked?<Link href={`/lessons/${l.lesson_id}`} className="font-bold text-teal-700">مشاهدة الدرس ←</Link>:<Link href={`/courses/${l.course_id}/quizzes/${l.quiz_id}`} className="font-bold text-amber-700">اجتز الاختبار لفتح الفيديو ←</Link>}</div>)}</div>;
}
