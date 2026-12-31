"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getSupabaseBrowserClient } from "@/lib/supabaseClient";

type PaymentTarget = { amount: number; title: string };
type ManualPaymentMethod = { id: string; label: string; instructions: string };

export default function ManualPaymentPage() {
  const { targetType, id } = useParams<{ targetType: string; id: string }>();
  const router = useRouter();
  const supabase = getSupabaseBrowserClient();
  const [userId, setUserId] = useState("");
  const [target, setTarget] = useState<PaymentTarget | null>(null);
  const [methods, setMethods] = useState<ManualPaymentMethod[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!supabase) return;
    void (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.replace("/login"); return; }
      setUserId(user.id);
      const result = targetType === "teacher_page"
        ? await supabase.rpc("get_teacher_page_access", { p_teacher_id: id })
        : await supabase.rpc("get_course_access", { p_course_id: id });
      if (result.error || !result.data?.[0]) { setError(result.error?.message || "تعذر تحميل بيانات الدفع."); return; }
      const row = result.data[0];
      const amount = targetType === "teacher_page" ? row.access_fee : row.course_price;
      const title = targetType === "teacher_page" ? "دخول صفحة المدرس" : row.course_title;
      if (row.has_access) { setMessage("لديك صلاحية الدخول بالفعل."); return; }
      setTarget({ amount, title });
      const { data: paymentMethods, error: methodsError } = await supabase.from("manual_payment_methods").select("id,label,instructions").eq("is_active", true);
      if (methodsError) setError(methodsError.message); else setMethods(paymentMethods ?? []);
    })();
  }, [id, targetType]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!supabase || !userId || !target || !file) { setError("اختر صورة أو PDF لإثبات الدفع."); return; }
    if (file.size > 10 * 1024 * 1024) { setError("الحد الأقصى لحجم الإثبات 10 ميجابايت."); return; }
    setBusy(true); setError(""); setMessage("");
    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = userId + "/" + Date.now() + "-proof." + ext;
    const upload = await supabase.storage.from("payment-proofs").upload(path, file, { contentType: file.type, upsert: false });
    if (upload.error) { setError(upload.error.message); setBusy(false); return; }
    const inserted = await supabase.from("manual_payment_requests").insert({
      student_id: userId, target_type: targetType, target_id: id,
      amount: Number(target.amount), receipt_path: path, note
    });
    if (inserted.error) setError(inserted.error.message);
    else { setMessage("تم إرسال إثبات الدفع. ستتم مراجعة الطلب من الإدارة، ولن تُفتح الصفحة قبل الموافقة."); setFile(null); setNote(""); }
    setBusy(false);
  }

  return <main dir="rtl" className="min-h-screen bg-slate-50">
    <header className="bg-[#0b1f3a] px-5 py-10 text-white"><div className="mx-auto max-w-3xl"><Link href="/courses" className="text-teal-200">العودة ←</Link><h1 className="mt-5 text-3xl font-black">الدفع اليدوي</h1><p className="mt-2 text-slate-300">أرسل إثبات التحويل، وستراجع الإدارة الطلب قبل تفعيل الوصول.</p></div></header>
    <div className="mx-auto max-w-3xl px-5 py-10">
      <section className="rounded-3xl border bg-white p-6 shadow-sm">
        {target && <><p className="text-sm font-bold text-teal-700">{target.title}</p><p className="mt-2 text-3xl font-black">{Number(target.amount).toFixed(2)} جنيه</p></>}
        {error && <p className="mt-4 rounded-xl bg-rose-50 p-3 text-rose-700">{error}</p>}
        {message && <p className="mt-4 rounded-xl bg-teal-50 p-3 text-teal-800">{message}</p>}
        {target && !message && <form onSubmit={submit} className="mt-6 space-y-4">
          <div><h2 className="font-black">طرق الدفع المتاحة</h2>{methods.length ? <div className="mt-3 space-y-3">{methods.map(method=><article key={method.id} className="rounded-2xl bg-slate-50 p-4"><h3 className="font-black">{method.label}</h3><p className="mt-2 whitespace-pre-wrap leading-7 text-slate-600">{method.instructions}</p></article>)}</div> : <p className="mt-2 text-sm text-slate-500">لم تضف الإدارة بيانات طرق الدفع اليدوي بعد.</p>}</div>
          <label className="block"><span className="mb-2 block font-bold">إثبات الدفع (صورة أو PDF)</span><input required type="file" accept="image/jpeg,image/png,image/webp,application/pdf" className="input" onChange={e=>setFile(e.target.files?.[0]??null)}/></label>
          <label className="block"><span className="mb-2 block font-bold">ملاحظة (اختياري)</span><textarea maxLength={500} className="input min-h-20" value={note} onChange={e=>setNote(e.target.value)} placeholder="مثلاً: اسم صاحب التحويل أو آخر أرقام المرجع"/></label>
          <button disabled={busy||!file||methods.length===0} className="primary-button w-full disabled:opacity-50">{busy?"جارٍ إرسال الطلب...":"إرسال إثبات الدفع"}</button>
        </form>}
      </section>
    </div>
  </main>;
}
