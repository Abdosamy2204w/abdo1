"use client";

import Link from "next/link";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const grades = [
  ["grade_4_primary","الرابع الابتدائي"],["grade_5_primary","الخامس الابتدائي"],["grade_6_primary","السادس الابتدائي"],
  ["grade_1_preparatory","الأول الإعدادي"],["grade_2_preparatory","الثاني الإعدادي"],["grade_3_preparatory","الثالث الإعدادي"],
  ["grade_1_secondary","الأول الثانوي"],["grade_2_secondary","الثاني الثانوي"],["grade_3_secondary","الثالث الثانوي"],
] as const;
const subjects = ["اللغة العربية","اللغة الإنجليزية","الرياضيات","العلوم","الفيزياء","الكيمياء","الأحياء","التاريخ","الجغرافيا","اللغة الفرنسية","الفلسفة والمنطق","التربية الدينية"];

export default function SignupPage() {
  const router = useRouter();
  const [accountType,setAccountType] = useState<"student"|"teacher">("student");
  const [fullName,setFullName] = useState("");
  const [email,setEmail] = useState("");
  const [grade,setGrade] = useState("");
  const [subject,setSubject] = useState("");
  const [gradeLevels,setGradeLevels] = useState<string[]>([]);
  const [bio,setBio] = useState("");
  const [password,setPassword] = useState("");
  const [confirmPassword,setConfirmPassword] = useState("");
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  const [success,setSuccess] = useState("");

  function toggleGrade(value:string) {
    setGradeLevels(current=>current.includes(value)?current.filter(x=>x!==value):[...current,value]);
  }

  async function handleSubmit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();setError("");setSuccess("");
    if(!supabaseUrl||!supabaseKey){setError("إنشاء الحساب غير مفعّل بعد. أضف إعدادات Supabase إلى Vercel.");return;}
    if(password.length<8){setError("كلمة المرور يجب ألا تقل عن 8 أحرف.");return;}
    if(password!==confirmPassword){setError("كلمتا المرور غير متطابقتين.");return;}
    if(accountType==="student"&&!grade){setError("اختر صفك الدراسي.");return;}
    if(accountType==="teacher"&&(!subject||gradeLevels.length===0)){setError("اختر المادة والصفوف التي تدرسها.");return;}
    setBusy(true);
    try {
      const supabase=createClient(supabaseUrl,supabaseKey);
      const {data,error:signupError}=await supabase.auth.signUp({
        email:email.trim(),password,
        options:{data:{
          full_name:fullName.trim(),
          account_type:accountType,
          grade_level:accountType==="student"?grade:null,
          subject:accountType==="teacher"?subject:null,
          grade_levels:accountType==="teacher"?gradeLevels:[],
          bio:accountType==="teacher"?bio.trim():"",
        }},
      });
      if(signupError)throw signupError;
      if(data.session&&accountType==="student"){router.push("/student/dashboard");router.refresh();return;}
      if(data.session&&accountType==="teacher"){await supabase.auth.signOut();setSuccess("تم إنشاء حسابك واستلام طلب انضمامك كمدرس. سيظل الحساب بصلاحيات طالب حتى تراجع الإدارة الطلب وتعتمده.");return;}
      setSuccess(accountType==="teacher"
        ?"تم إرسال رسالة تأكيد إلى بريدك. بعد تأكيد الحساب سيصل طلب انضمامك كمدرس إلى الإدارة للمراجعة."
        :"تم إرسال رسالة تأكيد إلى بريدك الإلكتروني. افتح الرسالة لتفعيل حسابك ثم سجّل الدخول.");
    } catch(err) {
      setError(err instanceof Error?err.message:"تعذر إنشاء الحساب. حاول مرة أخرى.");
    } finally {setBusy(false);}
  }

  return <main dir="rtl" className="min-h-screen bg-[#f4f7fb] px-4 py-8">
    <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-[30px] bg-white shadow-xl lg:grid-cols-[.8fr_1.2fr]">
      <aside className="relative flex flex-col justify-between overflow-hidden bg-[#172b4d] p-8 text-white lg:p-12">
        <div className="absolute -left-24 -top-20 h-72 w-72 rounded-full border-[35px] border-teal-300/10"/>
        <Link href="/" className="relative flex items-center gap-3 text-xl font-black"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-400 text-2xl text-[#10213e]">V</span>Virtual Labs</Link>
        <div className="relative py-12"><span className="text-sm font-black text-teal-300">منصة التعلم الذكي</span><h1 className="mt-4 text-4xl font-black leading-[1.5]">رحلتك التعليمية<br/><span className="text-teal-300">تبدأ من هنا.</span></h1><p className="mt-5 max-w-sm leading-9 text-slate-300">تعلم مع مدرسين، اختبر فهمك، واستكشف المواد داخل معامل افتراضية تفاعلية.</p></div>
        <p className="relative text-xs text-slate-400">حسابات الطلاب والمدرسين — إدارة الحسابات من خلال لوحة الإدارة.</p>
      </aside>
      <section className="p-6 sm:p-10 lg:p-14">
        <Link href="/login" className="text-sm font-bold text-slate-500">لديك حساب بالفعل؟ <span className="text-teal-700">تسجيل الدخول</span></Link>
        <div className="mt-7"><span className="text-xs font-black text-teal-700">انضم إلى Virtual Labs</span><h2 className="mt-2 text-3xl font-black text-slate-900">إنشاء حساب جديد</h2><p className="mt-2 text-sm leading-7 text-slate-500">اختر نوع الحساب وأكمل بياناتك.</p></div>
        <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-slate-100 p-1.5">
          <button type="button" onClick={()=>setAccountType("student")} className={"rounded-xl px-3 py-3 text-sm font-black transition "+(accountType==="student"?"bg-white text-teal-800 shadow":"text-slate-500")}>🎓 حساب طالب</button>
          <button type="button" onClick={()=>setAccountType("teacher")} className={"rounded-xl px-3 py-3 text-sm font-black transition "+(accountType==="teacher"?"bg-white text-teal-800 shadow":"text-slate-500")}>👨‍🏫 حساب مدرس</button>
        </div>
        {accountType==="teacher"&&<div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-6 text-amber-900">طلبات المدرسين تخضع لمراجعة الإدارة. التسجيل لا يمنح صلاحيات مدرس تلقائيًا.</div>}
        <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-extrabold text-slate-700 sm:col-span-2">الاسم بالكامل<input required minLength={3} maxLength={80} value={fullName} onChange={e=>setFullName(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-500" placeholder="اكتب الاسم بالكامل"/></label>
          <label className="text-sm font-extrabold text-slate-700 sm:col-span-2">البريد الإلكتروني<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} dir="ltr" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left outline-none focus:border-teal-500" placeholder="name@example.com"/></label>
          {accountType==="student"?<label className="text-sm font-extrabold text-slate-700 sm:col-span-2">الصف الدراسي<select required value={grade} onChange={e=>setGrade(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-500"><option value="">اختر الصف الدراسي</option>{grades.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>:<>
            <label className="text-sm font-extrabold text-slate-700 sm:col-span-2">المادة التي تدرسها<select required value={subject} onChange={e=>setSubject(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-500"><option value="">اختر المادة</option>{subjects.map(s=><option key={s}>{s}</option>)}</select></label>
            <fieldset className="sm:col-span-2"><legend className="mb-2 text-sm font-extrabold text-slate-700">الصفوف التي تدرسها</legend><div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{grades.map(([v,l])=><label key={v} className="flex items-center gap-2 rounded-lg bg-slate-50 p-2 text-xs font-bold text-slate-600"><input type="checkbox" checked={gradeLevels.includes(v)} onChange={()=>toggleGrade(v)} className="accent-teal-600"/>{l}</label>)}</div></fieldset>
            <label className="text-sm font-extrabold text-slate-700 sm:col-span-2">نبذة مختصرة عنك (اختياري)<textarea maxLength={2000} value={bio} onChange={e=>setBio(e.target.value)} className="mt-2 min-h-20 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-500" placeholder="خبرتك وطريقة شرحك..."/></label>
          </>}
          <label className="text-sm font-extrabold text-slate-700">كلمة المرور<input required type="password" minLength={8} value={password} onChange={e=>setPassword(e.target.value)} dir="ltr" autoComplete="new-password" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left outline-none focus:border-teal-500" placeholder="8 أحرف على الأقل"/></label>
          <label className="text-sm font-extrabold text-slate-700">تأكيد كلمة المرور<input required type="password" minLength={8} value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} dir="ltr" autoComplete="new-password" className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left outline-none focus:border-teal-500" placeholder="أعد كتابة كلمة المرور"/></label>
          {error&&<p role="alert" className="sm:col-span-2 rounded-xl bg-rose-50 p-3 text-sm leading-6 text-rose-700">{error}</p>}
          {success&&<p role="status" className="sm:col-span-2 rounded-xl bg-emerald-50 p-3 text-sm leading-7 text-emerald-800">{success}</p>}
          <button disabled={busy} className="sm:col-span-2 rounded-xl bg-[#0e9e86] px-5 py-4 font-black text-white shadow-lg shadow-teal-600/20 transition hover:bg-teal-700 disabled:opacity-60">{busy?"جارٍ إنشاء الحساب...":accountType==="teacher"?"إرسال طلب حساب مدرس ←":"إنشاء حساب الطالب ←"}</button>
        </form>
      </section>
    </div>
  </main>;
}
