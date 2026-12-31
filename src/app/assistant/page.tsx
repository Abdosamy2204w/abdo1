"use client";

import Link from "next/link";

import { useState, type FormEvent } from "react";
import { createClient } from "@supabase/supabase-js";

type Message = { role: "user" | "assistant"; content: string };
type LearningMode = "explain" | "quiz" | "summary";
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const modes: { id: LearningMode; title: string; description: string }[] = [
  { id: "explain", title: "شرح مبسط", description: "شرح خطوة بخطوة مع أمثلة" },
  { id: "quiz", title: "اختبرني", description: "سؤال وانتظر إجابتي" },
  { id: "summary", title: "ملخص", description: "أهم النقاط والمصطلحات" },
];

export default function LearningAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [mode, setMode] = useState<LearningMode>("explain");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(event?: FormEvent<HTMLFormElement>, suggestion?: string) {
    event?.preventDefault();
    const content = (suggestion ?? draft).trim();
    if (!content || busy) return;
    setError("");
    if (!supabaseUrl || !supabaseKey) {
      setError("تسجيل الدخول غير مفعّل. راجع إعدادات Supabase في Vercel.");
      return;
    }
    setDraft("");
    const nextMessages: Message[] = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setBusy(true);
    try {
      const supabase = createClient(supabaseUrl, supabaseKey);
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) throw new Error("سجّل الدخول أولًا، ثم ارجع إلى المساعد الذكي.");
      const response = await fetch("/api/learning-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
        body: JSON.stringify({ messages: nextMessages.slice(-12), mode }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "تعذر الحصول على إجابة.");
      setMessages((current) => [...current, { role: "assistant", content: data.answer }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "حدث خطأ غير متوقع.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main dir="rtl" className="min-h-screen bg-[#f4f7fb] px-4 py-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-4xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <header className="flex items-center justify-between gap-3 border-b border-slate-100 bg-[#172b4d] px-5 py-5 text-white sm:px-8">
          <div><Link href="/" className="text-xs font-bold text-teal-200">الرئيسية ←</Link><h1 className="mt-2 text-2xl font-black">المساعد التعليمي الذكي</h1><p className="mt-1 text-xs text-slate-300">اسأل، افهم، وتدرّب خطوة بخطوة</p></div>
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-400 text-2xl text-[#10213e]">✦</span>
        </header>

        <section className="border-b border-slate-100 bg-white px-4 py-4 sm:px-8">
          <p className="mb-3 text-sm font-black text-slate-700">اختار طريقة المذاكرة</p>
          <div className="grid gap-2 sm:grid-cols-3">
            {modes.map((item) => (
              <button key={item.id} type="button" aria-pressed={mode === item.id} onClick={() => setMode(item.id)} className={`rounded-xl border p-3 text-right transition ${mode === item.id ? "border-teal-600 bg-teal-50 text-teal-900 ring-1 ring-teal-600" : "border-slate-200 bg-white text-slate-700 hover:border-teal-300"}`}>
                <span className="block text-sm font-black">{item.title}</span><span className="mt-1 block text-xs text-slate-500">{item.description}</span>
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-slate-500">الوضع المختار: {modes.find((item) => item.id === mode)?.title}. يتطبق على الرسالة الجديدة.</p>
        </section>

        <section aria-live="polite" className="flex-1 space-y-4 overflow-y-auto bg-[#fbfcfe] p-4 sm:p-8">
          {messages.length === 0 ? (
            <div className="mx-auto max-w-xl py-10 text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-teal-50 text-3xl">🎓</span>
              <h2 className="mt-5 text-xl font-black text-slate-900">خلّينا نفهمها مع بعض</h2>
              <p className="mt-2 text-sm leading-7 text-slate-500">اكتب سؤالك في أي مادة، واطلب شرحًا مبسطًا أو اختبارًا تدريبيًا أو ملخصًا.</p>
              <div className="mt-6 grid gap-2 text-right sm:grid-cols-2">
                {["اشرح لي قانون نيوتن الثاني بمثال","اختبرني في تركيب الخلية","لخّص لي الاتزان الكيميائي","اشرح الفرق بين الرابطة الأيونية والتساهمية"].map((item) => (
                  <button key={item} type="button" onClick={() => sendMessage(undefined, item)} className="rounded-xl border border-slate-200 bg-white p-3 text-sm font-bold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50">{item}</button>
                ))}
              </div>
            </div>
          ) : messages.map((message, index) => (
            <article key={index} className={message.role === "user" ? "mr-auto max-w-[88%] rounded-2xl rounded-bl-sm bg-[#e8f7f3] px-4 py-3 text-slate-800" : "ml-auto max-w-[92%] rounded-2xl rounded-br-sm border border-slate-200 bg-white px-4 py-3 text-slate-800 shadow-sm"}>
              <p className="mb-1 text-xs font-black text-teal-800">{message.role === "user" ? "أنت" : "المساعد التعليمي"}</p>
              <p className="whitespace-pre-wrap text-sm leading-8">{message.content}</p>
            </article>
          ))}
          {busy && <div className="ml-auto max-w-[90%] rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">المساعد يجهّز شرحًا مناسبًا…</div>}
          {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm leading-7 text-rose-800">{error}</p>}
        </section>

        <form onSubmit={sendMessage} className="border-t border-slate-100 bg-white p-4 sm:p-5">
          <label htmlFor="assistant-question" className="mb-2 block text-xs font-black text-slate-600">اكتب سؤالك</label>
          <div className="flex items-end gap-2">
            <textarea id="assistant-question" rows={2} maxLength={4000} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="مثلاً: اشرح لي الفكرة دي بطريقة سهلة..." className="min-h-14 flex-1 resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-500 focus:bg-white" />
            <button type="submit" disabled={busy || !draft.trim()} className="rounded-xl bg-teal-700 px-5 py-4 text-sm font-black text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50">{busy ? "..." : "إرسال"}</button>
          </div>
          <p className="mt-2 text-[11px] leading-5 text-slate-400">راجع المعلومات المهمة مع كتابك أو مدرسك؛ قد يخطئ المساعد أحيانًا.</p>
        </form>
      </div>
    </main>
  );
}
