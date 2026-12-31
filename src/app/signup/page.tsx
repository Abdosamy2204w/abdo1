"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const grades = [
  ["grade_4_primary", "الصف الرابع الابتدائي"],
  ["grade_5_primary", "الصف الخامس الابتدائي"],
  ["grade_6_primary", "الصف السادس الابتدائي"],
  ["grade_1_preparatory", "الصف الأول الإعدادي"],
  ["grade_2_preparatory", "الصف الثاني الإعدادي"],
  ["grade_3_preparatory", "الصف الثالث الإعدادي"],
  ["grade_1_secondary", "الصف الأول الثانوي"],
  ["grade_2_secondary", "الصف الثاني الثانوي"],
  ["grade_3_secondary", "الصف الثالث الثانوي"],
] as const;

export default function StudentSignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [grade, setGrade] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (!supabaseUrl || !supabaseKey) {
      setError("إنشاء الحساب غير مُفعّل بعد. يجب إعداد مفاتيح Supabase في إعدادات Vercel.");
      return;
    }
    if (password.length < 8) {
      setError("كلمة المرور يجب ألا تقل عن 8 أحرف.");
      return;
    }
    if (password !== confirmPassword) {
      setError("كلمتا المرور غير متطابقتين.");
      return;
    }

    setBusy(true);
    try {
      const supabase = createClient(supabaseUrl, supabaseKey);
      const { data, error: signupError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { full_name: fullName.trim(), grade_level: grade },
        },
      });
      if (signupError) throw signupError;

      if (data.session) {
        router.push("/student/dashboard");
        router.refresh();
        return;
      }
      setSuccess("تم إرسال رسالة تأكيد إلى بريدك الإلكتروني. افتح الرسالة وأكّد الحساب، ثم سجّل الدخول.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "تعذر إنشاء الحساب. حاول مرة أخرى.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main dir="rtl" className="relative grid min-h-screen overflow-hidden bg-[#0b1f3a] px-4 py-10 md:grid-cols-2 md:p-0">
      <div className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 20% 20%,#14b8a6,transparent 32%),radial-gradient(circle at 85% 85%,#2563eb,transparent 35%)" }} />
      <section className="relative z-10 flex flex-col justify-center px-2 py-8 text-white md:px-14 lg:px-24">
        <a href="/" className="mb-12 flex items-center gap-3 text-xl font-black"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-400 text-2xl text-slate-950">⚗</span>Virtual Labs</a>
        <span className="text-sm font-black text-teal-300">ابدأ رحلتك العلمية</span>
        <h1 className="mt-4 text-4xl font-black leading-tight md:text-5xl">حسابك التعليمي في مكان واحد</h1>
        <p className="mt-5 max-w-lg leading-9 text-slate-300">أنشئ حسابك مجانًا، وحدد صفك الدراسي، وتابع تجاربك وكورساتك ونتائج اختباراتك.</p>
        <div className="mt-8 space-y-3 text-sm text-slate-200">
          <p>✓ متابعة تقدمك ونتائجك</p>
          <p>✓ أسئلة ومناقشات مع المدرسين</p>
          <p>✓ محتوى مرتب حسب صفك الدراسي</p>
        </div>
      </section>
      <section className="relative z-10 flex items-center justify-center py-8 md:bg-white md:px-8">
        <div className="w-full max-w-md rounded-[2rem] bg-white p-7 shadow-2xl md:p-10">
          <a href="/login" className="text-sm font-bold text-slate-400 hover:text-teal-700">لديك حساب؟ سجّل الدخول ←</a>
          <div className="mt-7">
            <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-black text-teal-800">حساب طالب جديد</span>
            <h2 className="mt-4 text-3xl font-black text-slate-950">إنشاء حساب</h2>
            <p className="mt-2 leading-7 text-slate-500">املأ البيانات التالية للانضمام إلى المنصة.</p>
          </div>
          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label htmlFor="full-name" className="mb-2 block text-sm font-extrabold text-slate-700">الاسم بالكامل</label>
              <input id="full-name" required minLength={3} maxLength={80} value={fullName} onChange={e => setFullName(e.target.value)} autoComplete="name" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-500 focus:bg-white" placeholder="اكتب اسمك" />
            </div>
            <div>
              <label htmlFor="signup-email" className="mb-2 block text-sm font-extrabold text-slate-700">البريد الإلكتروني</label>
              <input id="signup-email" type="email" required value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" dir="ltr" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left outline-none focus:border-teal-500 focus:bg-white" placeholder="name@example.com" />
            </div>
            <div>
              <label htmlFor="grade" className="mb-2 block text-sm font-extrabold text-slate-700">الصف الدراسي</label>
              <select id="grade" required value={grade} onChange={e => setGrade(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-teal-500 focus:bg-white">
                <option value="">اختر صفك الدراسي</option>
                {grades.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="signup-password" className="mb-2 block text-sm font-extrabold text-slate-700">كلمة المرور</label>
              <input id="signup-password" type="password" required minLength={8} value={password} onChange={e => setPassword(e.target.value)} autoComplete="new-password" dir="ltr" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left outline-none focus:border-teal-500 focus:bg-white" placeholder="8 أحرف على الأقل" />
            </div>
            <div>
              <label htmlFor="confirm-password" className="mb-2 block text-sm font-extrabold text-slate-700">تأكيد كلمة المرور</label>
              <input id="confirm-password" type="password" required minLength={8} value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} autoComplete="new-password" dir="ltr" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left outline-none focus:border-teal-500 focus:bg-white" placeholder="أعد كتابة كلمة المرور" />
            </div>
            {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm leading-7 text-rose-800">{error}</p>}
            {success && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm leading-7 text-emerald-800">{success}</p>}
            <button disabled={busy} className="w-full rounded-xl bg-gradient-to-l from-teal-600 to-cyan-600 px-5 py-4 font-black text-white shadow-lg shadow-teal-600/20 transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60">{busy ? "جارٍ إنشاء الحساب..." : "إنشاء حساب الطالب ←"}</button>
          </form>
          <p className="mt-5 text-center text-xs leading-6 text-slate-400">إنشاء الحساب متاح للطلاب فقط. حسابات المدرسين والإدارة تُفعّل من خلال إدارة المنصة.</p>
        </div>
      </section>
    </main>
  );
}
