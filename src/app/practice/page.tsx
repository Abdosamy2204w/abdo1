"use client";

import Link from "next/link";

import { useCallback, useEffect, useState } from "react";
import { getSupabaseBrowserClient, gradeLabel } from "@/lib/supabaseClient";

type Quiz = { id: string; title: string; description: string; pass_mark: number; course_id: string; courses?: { title: string; subject: string; grade_level: string } | null };
type Question = { id: string; prompt: string; position: number; quiz_options: { id: string; option_text: string; position: number }[] };
type Attempt = { id: string; quiz_id: string; score: number; passed: boolean; submitted_at: string };

export default function PracticePage() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [selected, setSelected] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ score: number; passed: boolean; correct_count: number; question_count: number } | null>(null);
  const [grade, setGrade] = useState("");
  const [remainingSeconds, setRemainingSeconds] = useState(1200);
  const [search, setSearch] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [markedForReview, setMarkedForReview] = useState<string[]>([]);

  const loadData = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) { setError("إعدادات المنصة غير مكتملة. حاول لاحقًا."); setLoading(false); return; }
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setError("سجّل الدخول عشان تقدر تحل الاختبارات وتحفظ نتيجتك."); setLoading(false); return; }
    const { data: profile } = await supabase.from("profiles").select("grade_level").eq("id", user.id).maybeSingle();
    setGrade(profile?.grade_level ?? "");
    let query = supabase.from("quizzes").select("id,title,description,pass_mark,course_id,courses!inner(title,subject,grade_level)").eq("courses.is_published", true).order("created_at", { ascending: false });
    if (profile?.grade_level) query = query.eq("courses.grade_level", profile.grade_level);
    const [{ data: quizData, error: quizError }, { data: attemptData }] = await Promise.all([
      query,
      supabase.from("quiz_attempts").select("id,quiz_id,score,passed,submitted_at").eq("student_id", user.id).order("submitted_at", { ascending: false }).limit(30),
    ]);
    if (quizError) setError("تعذر تحميل الاختبارات. حاول تحديث الصفحة.");
    else setQuizzes((quizData ?? []) as unknown as Quiz[]);
    setAttempts((attemptData ?? []) as Attempt[]);
    setLoading(false);
  }, []);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- asynchronous data loading or timer submission
  useEffect(() => { void loadData(); }, [loadData]);

  useEffect(() => {
    if (!selected || questions.length === 0 || result || remainingSeconds <= 0) return;
    const timer = window.setInterval(() => setRemainingSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [selected, questions.length, result, remainingSeconds]);

  async function openQuiz(quiz: Quiz) {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    setError(""); setResult(null); setAnswers({}); setQuestions([]); setRemainingSeconds(1200); setCurrentQuestionIndex(0); setMarkedForReview([]); setSelected(quiz);
    const { data, error: questionError } = await supabase.from("quiz_questions").select("id,prompt,position,quiz_options(id,option_text,position)").eq("quiz_id", quiz.id).order("position", { ascending: true });
    if (questionError) { setError("تعذر تحميل أسئلة الاختبار."); return; }
    const ordered = ((data ?? []) as unknown as Question[]).map((question) => ({ ...question, quiz_options: [...(question.quiz_options ?? [])].sort(() => Math.random() - 0.5) })).sort(() => Math.random() - 0.5);
    setQuestions(ordered);
    setCurrentQuestionIndex(0);
  }

  async function submitQuiz(force = false) {
    const supabase = getSupabaseBrowserClient();
    if (!supabase || !selected || submitting) return;
    if (!force && questions.some((question) => !answers[question.id])) { setError("جاوب عن كل الأسئلة قبل تسليم الاختبار."); return; }
    setSubmitting(true); setError("");
    const payload = questions.map((question) => ({ question_id: question.id, option_id: answers[question.id] }));
    const { data, error: submitError } = await supabase.rpc("submit_quiz_attempt", { p_quiz_id: selected.id, p_answers: payload });
    if (submitError || !data?.[0]) setError(submitError?.message?.includes("الاختبار غير متاح") ? "الاختبار لم يعد متاحًا." : "لم نتمكن من تصحيح الاختبار. حاول مرة أخرى.");
    else {
      const row = data[0];
      setResult({ score: Number(row.score), passed: Boolean(row.passed), correct_count: Number(row.correct_count), question_count: Number(row.question_count) });
      await loadData();
    }
    setSubmitting(false);
  }

  // eslint-disable-next-line react-hooks/set-state-in-effect -- asynchronous data loading or timer submission
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- submit only after the countdown reaches zero
    if (selected && questions.length > 0 && remainingSeconds === 0 && !result && !submitting) void submitQuiz(true);
  }, [remainingSeconds, selected, questions.length, result, submitting]);

  const subjects = [...new Set(quizzes.map((quiz) => quiz.courses?.subject).filter(Boolean))] as string[];
  const visibleQuizzes = quizzes.filter((quiz) => (quiz.title + " " + quiz.description + " " + (quiz.courses?.title ?? "")).toLowerCase().includes(search.toLowerCase()) && (subjectFilter === "all" || quiz.courses?.subject === subjectFilter));
  const timerLabel = String(Math.floor(remainingSeconds / 60)).padStart(2, "0") + ":" + String(remainingSeconds % 60).padStart(2, "0");
  const averageScore = attempts.length ? Math.round(attempts.reduce((sum, attempt) => sum + Number(attempt.score || 0), 0) / attempts.length) : 0;
  const bestScore = attempts.length ? Math.max(...attempts.map((attempt) => Number(attempt.score || 0))) : 0;
  const passedAttempts = attempts.filter((attempt) => attempt.passed).length;
  const currentQuestion = questions[currentQuestionIndex];
  const answeredCount = Object.keys(answers).filter((id) => questions.some((question) => question.id === id)).length;

  return <main dir="rtl" className="min-h-screen bg-slate-50 px-4 py-8 text-slate-800">
    <div className="mx-auto max-w-5xl">
      <header className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <div><Link href="/" className="text-sm font-bold text-teal-700">← الرئيسية</Link><h1 className="mt-2 text-3xl font-black">التدريب والاختبارات</h1><p className="mt-2 text-sm text-slate-500">حل اختبارات كورساتك وشوف نتيجتك وتقدمك.</p></div>
        <Link href="/courses" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold">تصفح الكورسات</Link>
      </header>
      {grade && <p className="mb-4 text-sm text-slate-500">المحتوى المعروض لصفك: <b>{gradeLabel(grade)}</b></p>}
      {error && <p role="alert" className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">{error}</p>}
      {loading ? <div className="rounded-2xl bg-white p-8 text-center">جارٍ تحميل الاختبارات…</div> : selected ? <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <button onClick={() => { setSelected(null); setResult(null); setError(""); }} className="mb-5 text-sm font-bold text-teal-700">← رجوع للاختبارات</button>
        <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-xs font-bold text-teal-700">{selected.courses?.title} · {selected.courses?.subject}</p>{!result && questions.length > 0 && <span role="timer" aria-live="off" className={"rounded-xl px-4 py-2 text-sm font-black tabular-nums " + (remainingSeconds <= 60 ? "bg-rose-100 text-rose-700" : "bg-slate-100 text-slate-700")}>الوقت المتبقي: {timerLabel}</span>}</div><h2 className="mt-2 text-2xl font-black">{selected.title}</h2><p className="mt-2 text-sm text-slate-500">{selected.description}</p>
        {result ? <div className="mt-7 rounded-2xl bg-teal-50 p-6 text-center"><div className="text-sm font-bold text-teal-800">نتيجتك</div><div className="my-2 text-5xl font-black text-teal-900">{result.score}%</div><p className="font-bold">{result.correct_count} إجابة صحيحة من {result.question_count}</p><p className="mt-2 text-sm">{result.passed ? "اجتزت الاختبار بنجاح 🎉" : "راجع الدرس وحاول مرة أخرى."}</p><button onClick={() => { setSelected(null); setResult(null); }} className="mt-5 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white">العودة للاختبارات</button></div> : questions.length === 0 ? <p className="mt-6 rounded-xl bg-slate-50 p-5 text-sm text-slate-500">جارٍ تحميل الأسئلة أو لا توجد أسئلة متاحة في هذا الاختبار.</p> : <><div className="mt-6"><div className="mb-3 flex items-center justify-between text-xs font-bold text-slate-500"><span>تمت الإجابة عن {answeredCount} من {questions.length}</span><span>{Math.round((answeredCount / questions.length) * 100)}%</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-teal-600 transition-all" style={{ width: `${(answeredCount / questions.length) * 100}%` }} /></div><div className="my-4 flex flex-wrap gap-2">{questions.map((question,index)=><button key={question.id} type="button" onClick={()=>setCurrentQuestionIndex(index)} aria-label={`الانتقال إلى السؤال ${index+1}`} className={`h-9 w-9 rounded-lg border text-sm font-bold ${currentQuestionIndex===index ? "border-teal-700 bg-teal-700 text-white" : answers[question.id] ? "border-teal-200 bg-teal-50 text-teal-800" : "border-slate-200 bg-white text-slate-600"}`}>{index+1}{markedForReview.includes(question.id) ? "•" : ""}</button>)}</div>{currentQuestion && <fieldset className="rounded-xl border border-slate-200 p-4"><legend className="px-2 text-sm font-black">{currentQuestionIndex+1}. {currentQuestion.prompt}</legend><div className="mt-2 grid gap-2 sm:grid-cols-2">{currentQuestion.quiz_options.map((option)=><label key={option.id} className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm transition ${answers[currentQuestion.id]===option.id ? "border-teal-600 bg-teal-50" : "border-slate-200 hover:bg-slate-50"}`}><input type="radio" name={currentQuestion.id} value={option.id} checked={answers[currentQuestion.id]===option.id} onChange={()=>setAnswers((old)=>({...old,[currentQuestion.id]:option.id}))}/>{option.option_text}</label>)}</div></fieldset>}<div className="mt-4 flex flex-wrap items-center justify-between gap-2"><button type="button" onClick={()=>setMarkedForReview((old)=>old.includes(currentQuestion.id) ? old.filter((id)=>id!==currentQuestion.id) : [...old,currentQuestion.id])} className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-bold text-amber-800">{markedForReview.includes(currentQuestion.id) ? "إلغاء المراجعة" : "علّم السؤال للمراجعة"}</button><div className="flex gap-2"><button type="button" disabled={currentQuestionIndex===0} onClick={()=>setCurrentQuestionIndex((value)=>Math.max(0,value-1))} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold disabled:opacity-40">السابق</button><button type="button" disabled={currentQuestionIndex===questions.length-1} onClick={()=>setCurrentQuestionIndex((value)=>Math.min(questions.length-1,value+1))} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold disabled:opacity-40">التالي</button></div></div><p className="mt-3 text-xs text-slate-500">الأسئلة المعلّمة بنقطة تحتاج إلى مراجعة قبل التسليم.</p></div><button disabled={submitting} onClick={()=>void submitQuiz()} className="mt-6 w-full rounded-xl bg-teal-700 px-5 py-3 font-black text-white disabled:opacity-50">{submitting ? "جارٍ التصحيح…" : `تسليم الاختبار (${answeredCount}/${questions.length} تمت الإجابة)`}</button></>}
      </section> : <>
      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4"><div className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-xs text-slate-500">عدد المحاولات</p><p className="mt-1 text-2xl font-black">{attempts.length}</p></div><div className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-xs text-slate-500">متوسط الدرجات</p><p className="mt-1 text-2xl font-black">{averageScore}%</p></div><div className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-xs text-slate-500">أفضل نتيجة</p><p className="mt-1 text-2xl font-black">{bestScore}%</p></div><div className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-xs text-slate-500">اختبارات مجتازة</p><p className="mt-1 text-2xl font-black">{passedAttempts}</p></div></div>{attempts.length>0 && <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-4"><div className="mb-3 flex items-center justify-between"><h2 className="font-black">تطور نتائجك</h2><span className="text-xs text-slate-500">آخر {Math.min(attempts.length,8)} محاولات</span></div><div className="flex h-36 items-end gap-2">{attempts.slice(0,8).reverse().map((attempt,index)=><div key={attempt.id} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-2"><span className="text-xs font-bold text-slate-600">{Math.round(Number(attempt.score))}%</span><div title={`النتيجة ${attempt.score}%`} className={`w-full max-w-10 rounded-t-md ${attempt.passed ? "bg-teal-500" : "bg-amber-400"}`} style={{height:`${Math.max(4,Math.min(100,Number(attempt.score)))}%`}}/><span className="text-[10px] text-slate-400">{index+1}</span></div>)}</div><p className="mt-3 text-xs text-slate-500">كل عمود يمثل محاولة بالترتيب من الأقدم إلى الأحدث. الأخضر يعني اجتياز الاختبار.</p></section>}<div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]"><section><h2 className="mb-3 text-lg font-black">الاختبارات المتاحة</h2>{quizzes.length > 0 && <div className="mb-4 grid gap-2 sm:grid-cols-[1fr_200px]"><input value={search} onChange={(event)=>setSearch(event.target.value)} placeholder="ابحث عن اختبار أو كورس..." className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-teal-600"/><select value={subjectFilter} onChange={(event)=>setSubjectFilter(event.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"><option value="all">كل المواد</option>{subjects.map((subject)=><option key={subject} value={subject}>{subject}</option>)}</select></div>}{quizzes.length===0 ? <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center"><div className="text-3xl">📝</div><h3 className="mt-3 font-black">مفيش اختبارات منشورة حاليًا</h3><p className="mt-2 text-sm text-slate-500">لما المدرس ينشر اختبارًا في أحد كورسات صفك هيظهر هنا.</p></div> : <div className="space-y-3">{visibleQuizzes.length===0 ? <p className="rounded-xl bg-white p-5 text-sm text-slate-500">لا توجد اختبارات مطابقة للبحث.</p> : visibleQuizzes.map((quiz)=><article key={quiz.id} className="rounded-2xl border border-slate-200 bg-white p-4"><p className="text-xs font-bold text-teal-700">{quiz.courses?.title} · {quiz.courses?.subject}</p><h3 className="mt-2 font-black">{quiz.title}</h3><p className="mt-1 text-sm text-slate-500">{quiz.description || "اختبر فهمك للدرس."}</p><button onClick={()=>void openQuiz(quiz)} className="mt-4 rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white">ابدأ الاختبار ←</button></article>)}</div>}</section><aside><h2 className="mb-3 text-lg font-black">آخر محاولاتك</h2><div className="rounded-2xl border border-slate-200 bg-white p-4">{attempts.length===0 ? <p className="text-sm text-slate-500">نتائجك هتظهر هنا بعد أول اختبار.</p> : <div className="space-y-3">{attempts.map((attempt)=><div key={attempt.id} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0"><div><p className="text-sm font-bold">{quizzes.find((quiz)=>quiz.id===attempt.quiz_id)?.title ?? "اختبار سابق"}</p><p className="mt-1 text-xs text-slate-400">{new Date(attempt.submitted_at).toLocaleDateString("ar-EG")}</p></div><span className={`rounded-lg px-3 py-2 text-sm font-black ${attempt.passed ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{Number(attempt.score)}%</span></div>)}</div>}</div></aside></div>
      </>
    }
    </div>
  </main>;
}
