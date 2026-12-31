"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient } from "@/lib/supabaseClient";

type PaymentRequest = { id: string; student_id: string; target_type: "teacher_page" | "course"; target_id: string; amount: number; receipt_path: string; note: string | null; status: "pending" | "approved" | "rejected"; created_at: string; proofUrl: string };
type PaymentMethod = { id: string; label: string; instructions: string; is_active: boolean };

export default function AdminPaymentsPage() {
  const supabase = getSupabaseBrowserClient();
  const router = useRouter();
  const [requests,setRequests] = useState<PaymentRequest[]>([]);
  const [methods,setMethods] = useState<PaymentMethod[]>([]);
  const [label,setLabel] = useState("");
  const [instructions,setInstructions] = useState("");
  const [error,setError] = useState("");
  const [message,setMessage] = useState("");

  async function load() {
    if (!supabase) return;
    const {data:{user}}=await supabase.auth.getUser();
    if(!user){router.replace("/staff/login");return;}
    const {data:profile}=await supabase.from("profiles").select("role").eq("id",user.id).single();
    if(profile?.role!=="admin" && profile?.role!=="owner"){setError("هذه الصفحة مخصصة للإدارة فقط.");return;}
    const [r,m]=await Promise.all([
      supabase.from("manual_payment_requests").select("id,student_id,target_type,target_id,amount,receipt_path,note,status,created_at").order("created_at",{ascending:false}),
      supabase.from("manual_payment_methods").select("id,label,instructions,is_active").order("created_at",{ascending:false})
    ]);
    if(r.error)setError(r.error.message);else{
      const enriched=await Promise.all((r.data??[]).map(async item=>{
        const proof=await supabase.storage.from("payment-proofs").createSignedUrl(item.receipt_path,3600);
        return {...item,proofUrl:proof.data?.signedUrl??""};
      }));
      setRequests(enriched);
    }
    if(m.error)setError(m.error.message);else setMethods(m.data??[]);
  }
  // eslint-disable-next-line react-hooks/set-state-in-effect -- asynchronous Supabase data loading
  useEffect(()=>{void load();},[]);

  async function addMethod(event:FormEvent){
    event.preventDefault();if(!supabase)return;setError("");setMessage("");
    const {error:e}=await supabase.from("manual_payment_methods").insert({label,instructions,is_active:true});
    if(e)setError(e.message);else{setLabel("");setInstructions("");setMessage("تمت إضافة طريقة الدفع.");await load();}
  }
  async function review(id:string,status:"approved"|"rejected"){
    if(!supabase)return;setError("");setMessage("");
    const {error:e}=await supabase.from("manual_payment_requests").update({status}).eq("id",id);
    if(e)setError(e.message);else{setMessage(status==="approved"?"تم قبول الطلب وتفعيل الصلاحية.":"تم رفض الطلب.");await load();}
  }
  async function toggleMethod(method: PaymentMethod){
    if(!supabase)return;
    const {error:e}=await supabase.from("manual_payment_methods").update({is_active:!method.is_active}).eq("id",method.id);
    if(e)setError(e.message);else await load();
  }

  return <main dir="rtl" className="min-h-screen bg-slate-50">
    <header className="bg-[#0b1f3a] px-5 py-8 text-white"><div className="mx-auto max-w-6xl"><Link href="/" className="text-teal-200">الرئيسية ←</Link><div className="mt-3 flex flex-wrap gap-3"><Link href="/admin/users" className="text-sm font-bold text-white">إدارة الحسابات</Link><Link href="/admin/teachers" className="text-sm font-bold text-white">طلبات المدرسين</Link></div><h1 className="mt-4 text-3xl font-black">إدارة المدفوعات اليدوية</h1></div></header>
    <div className="mx-auto max-w-6xl space-y-8 px-5 py-10">
      {error&&<p className="rounded-xl bg-rose-50 p-4 text-rose-700">{error}</p>}{message&&<p className="rounded-xl bg-teal-50 p-4 text-teal-800">{message}</p>}
      <section className="rounded-3xl border bg-white p-6"><h2 className="text-xl font-black">إضافة طريقة دفع يدوية</h2><form onSubmit={addMethod} className="mt-4 space-y-3"><input required maxLength={100} className="input" value={label} onChange={e=>setLabel(e.target.value)} placeholder="مثال: تحويل بنكي / محفظة إلكترونية"/><textarea required maxLength={2000} className="input min-h-24" value={instructions} onChange={e=>setInstructions(e.target.value)} placeholder="اكتب بيانات التحويل وتعليماته للطلاب"/><button className="primary-button">إضافة طريقة الدفع</button></form><div className="mt-5 space-y-2">{methods.map(m=><div key={m.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-4"><div><b>{m.label}</b><p className="mt-1 whitespace-pre-wrap text-sm text-slate-600">{m.instructions}</p></div><button onClick={()=>void toggleMethod(m)} className="secondary-button">{m.is_active?"تعطيل":"تفعيل"}</button></div>)}</div></section>
      <section><h2 className="text-xl font-black">طلبات إثبات الدفع</h2><div className="mt-4 space-y-4">{requests.map(r=><article key={r.id} className="rounded-2xl border bg-white p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-black">{r.target_type==="teacher_page"?"رسوم صفحة مدرس":"شراء كورس"}</p><p className="mt-1 text-sm text-slate-500">الطالب: {r.student_id}</p><p className="text-sm text-slate-500">المعرف المستهدف: {r.target_id}</p><p className="mt-2 font-black text-teal-700">{Number(r.amount).toFixed(2)} جنيه</p><p className="mt-1 text-xs text-slate-400">{new Date(r.created_at).toLocaleString("ar-EG")}</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-bold">{r.status==="pending"?"قيد المراجعة":r.status==="approved"?"مقبول":"مرفوض"}</span></div>{r.note&&<p className="mt-3 text-sm text-slate-600">ملاحظة: {r.note}</p>}{r.proofUrl&&<a href={r.proofUrl} target="_blank" rel="noreferrer" className="mt-4 inline-block font-bold text-teal-700">عرض إثبات الدفع ←</a>}{r.status==="pending"&&<div className="mt-4 flex gap-2"><button onClick={()=>void review(r.id,"approved")} className="primary-button">قبول وتفعيل الوصول</button><button onClick={()=>void review(r.id,"rejected")} className="secondary-button">رفض الطلب</button></div>}</article>)}{!requests.length&&<p className="rounded-2xl bg-white p-6 text-slate-500">لا توجد طلبات دفع حتى الآن.</p>}</div></section>
    </div>
  </main>;
}
