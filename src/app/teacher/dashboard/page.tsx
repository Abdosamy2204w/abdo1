"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSupabaseBrowserClient, GRADE_OPTIONS, gradeLabel } from "@/lib/supabaseClient";

type Course = { id: string; title: string; subject: string; grade_level: string; is_published: boolean; price: number; cover_url: string | null };
type Section = { id: string; course_id: string; title: string; position: number };
type Quiz = { id: string; course_id: string; title: string; pass_mark: number };
type BankQuestion = { id: string; quiz_id: string; prompt: string; quizzes?: { title: string } | null };
type QuizAttemptSummary = { quiz_id: string; score: number; passed: boolean };
type CourseLesson = { id: string; section_id: string; title: string; video_url: string | null };
type ExperimentVideoAssignment = { experiment_key: string; lesson_id: string };
const EXPERIMENT_VIDEO_OPTIONS = [
  ...Array.from({ length: 6 }, (_, i) => ({ value: `physics-${i + 1}`, label: `الفيزياء — تجربة ${i + 1}` })),
  ...Array.from({ length: 9 }, (_, i) => ({ value: `chemistry-${i + 1}`, label: `الكيمياء — تجربة ${i + 1}` })),
  ...Array.from({ length: 7 }, (_, i) => ({ value: `biology-${i + 1}`, label: `الأحياء — تجربة ${i + 1}` })),
  ...Array.from({ length: 6 }, (_, i) => ({ value: `anatomy-${i + 1}`, label: `التشريح — تجربة ${i + 1}` })),
];

export default function TeacherDashboardPage() {
  const supabase = getSupabaseBrowserClient();
  const router = useRouter();
  const [userId, setUserId] = useState("");
  const [courses, setCourses] = useState<Course[]>([]);
  const [sections, setSections] = useState<Section[]>([]);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [questionBank, setQuestionBank] = useState<BankQuestion[]>([]);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttemptSummary[]>([]);
  const [courseLessons, setCourseLessons] = useState<CourseLesson[]>([]);
  const [experimentVideoAssignments, setExperimentVideoAssignments] = useState<ExperimentVideoAssignment[]>([]);
  const [selectedExperimentKey, setSelectedExperimentKey] = useState("physics-1");
  const [selectedExperimentLesson, setSelectedExperimentLesson] = useState("");
  const [questionSearch, setQuestionSearch] = useState("");
  const [editingQuestionId, setEditingQuestionId] = useState("");
  const [editingPrompt, setEditingPrompt] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [courseForm, setCourseForm] = useState({ title: "", description: "", subject: "", grade_level: "grade_4_primary", price: "0" });
  const [courseCoverFile, setCourseCoverFile] = useState<File | null>(null);
  const [teacherAvatarFile, setTeacherAvatarFile] = useState<File | null>(null);
  const [sectionTitle, setSectionTitle] = useState("");
  const [lessonForm, setLessonForm] = useState({ section_id: "", title: "", description: "", video_url: "", unlock_quiz_id: "" });
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [quizTitle, setQuizTitle] = useState("");
  const [passMark, setPassMark] = useState("70");
  const [questionForm, setQuestionForm] = useState({ quiz_id: "", prompt: "", options: ["", "", "", ""], correct: "0" });
  const [profile, setProfile] = useState({ headline: "", bio: "", subjects: "", avatar_url: "", page_access_fee: "0" });
  const [questionsCount, setQuestionsCount] = useState(0);

  async function load() {
    if (!supabase) return;
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.replace("/login"); return; }
    setUserId(user.id);
    const { data: profileRow, error: profileError } = await supabase.from("profiles").select("role").eq("id", user.id).single();
    if (profileError || !profileRow || !["teacher", "admin"].includes(profileRow.role)) {
      setError("هذه الصفحة مخصصة لحسابات المدرسين المعتمدة فقط.");
      return;
    }
    const [courseResult, teacherResult] = await Promise.all([
      supabase.from("courses").select("id,title,subject,grade_level,is_published,price,cover_url").eq("teacher_id", user.id).order("created_at", { ascending: false }),
      supabase.from("teacher_profiles").select("headline,bio,subjects,avatar_url,page_access_fee").eq("user_id", user.id).maybeSingle(),
    ]);
    if (courseResult.error) setError(courseResult.error.message);
    setCourses(courseResult.data ?? []);
    if (teacherResult.data) setProfile({ headline: teacherResult.data.headline ?? "", bio: teacherResult.data.bio ?? "", subjects: (teacherResult.data.subjects ?? []).join(", "), avatar_url: teacherResult.data.avatar_url ?? "", page_access_fee: String(teacherResult.data.page_access_fee ?? 0) });
    if (courseResult.data?.[0]) setSelectedCourse((current) => current || courseResult.data[0].id);
  }

  async function loadCourseItems(courseId: string) {
    if (!supabase || !courseId) { setSections([]); setQuizzes([]); setQuestionBank([]); setQuizAttempts([]); setCourseLessons([]); setExperimentVideoAssignments([]); return; }
    const [sectionResult, quizResult, questionResult, videoAssignmentResult] = await Promise.all([
      supabase.from("course_sections").select("id,course_id,title,position").eq("course_id", courseId).order("position"),
      supabase.from("quizzes").select("id,course_id,title,pass_mark").eq("course_id", courseId).order("created_at", { ascending: false }),
      supabase.from("quiz_questions").select("id,quiz_id,prompt,quizzes!inner(title,course_id)").eq("quizzes.course_id", courseId).order("position"),
      supabase.from("experiment_video_assignments").select("experiment_key,lesson_id").eq("course_id", courseId),
    ]);
    setSections(sectionResult.data ?? []);
    setQuizzes(quizResult.data ?? []);
    setQuestionBank((questionResult.data ?? []) as unknown as BankQuestion[]);
    setExperimentVideoAssignments((videoAssignmentResult.data ?? []) as ExperimentVideoAssignment[]);
    const sectionIds = (sectionResult.data ?? []).map((section) => section.id);
    if (sectionIds.length) {
      const { data: lessons } = await supabase.from("lessons").select("id,section_id,title,video_url").in("section_id", sectionIds).order("position");
      setCourseLessons((lessons ?? []) as CourseLesson[]);
      setSelectedExperimentLesson(lessons?.[0]?.id || "");
    } else {
      setCourseLessons([]);
      setSelectedExperimentLesson("");
    }
    const quizIds = (quizResult.data ?? []).map((quiz) => quiz.id);
    if (quizIds.length) {
      const { data: attempts } = await supabase.from("quiz_attempts").select("quiz_id,score,passed").in("quiz_id", quizIds);
      setQuizAttempts((attempts ?? []) as QuizAttemptSummary[]);
    } else setQuizAttempts([]);
  }

  // eslint-disable-next-line react-hooks/set-state-in-effect -- asynchronous data loading or timer submission
  useEffect(() => { void load(); }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- asynchronous data loading or timer submission
  useEffect(() => { void loadCourseItems(selectedCourse); }, [selectedCourse]);

  async function runAction(event: FormEvent, action: () => Promise<{ error: { message: string } | null }>) {
    event.preventDefault(); setError(""); setMessage(""); setBusy(true);
    try { const result = await action(); if (result.error) throw new Error(result.error.message); setMessage("تم الحفظ بنجاح."); await load(); await loadCourseItems(selectedCourse); }
    catch (e) { setError(e instanceof Error ? e.message : "حدث خطأ غير متوقع."); }
    finally { setBusy(false); }
  }

  async function createCourse(event: FormEvent) {
    await runAction(event, async () => {
      if (!supabase) return { error: { message: "إعداد Supabase غير مكتمل." } };
      const result = await supabase.from("courses").insert({ ...courseForm, price: Number(courseForm.price), teacher_id: userId, is_published: false }).select("id").single();
      if (result.error || !result.data) return { error: result.error };
      if (courseCoverFile) {
        const ext = courseCoverFile.name.split(".").pop()?.toLowerCase() || "jpg";
        const path = `${userId}/${result.data.id}/cover.${ext}`;
        const uploaded = await supabase.storage.from("teacher-course-images").upload(path, courseCoverFile, { upsert: true, contentType: courseCoverFile.type });
        if (uploaded.error) return { error: uploaded.error };
        const cover = supabase.storage.from("teacher-course-images").getPublicUrl(path).data.publicUrl;
        const saved = await supabase.from("courses").update({ cover_url: cover }).eq("id", result.data.id);
        if (saved.error) return { error: saved.error };
      }
      setCourseCoverFile(null); setSelectedCourse(result.data.id);
      return { error: null };
    });
  }
  async function createSection(event: FormEvent) {
    await runAction(event, async () => !supabase ? { error: { message: "إعداد Supabase غير مكتمل." } } : await supabase.from("course_sections").insert({ course_id: selectedCourse, title: sectionTitle, position: sections.length }));
    setSectionTitle("");
  }
  async function createLesson(event: FormEvent) {
    await runAction(event, async () => {
      if (!supabase) return { error: { message: "إعداد Supabase غير مكتمل." } };
      if (!lessonForm.video_url.trim() && !videoFile) return { error: { message: "أضف رابط فيديو أو ارفع ملف فيديو." } };
      const inserted = await supabase.from("lessons").insert({
        section_id: lessonForm.section_id,
        title: lessonForm.title,
        description: lessonForm.description,
        video_url: videoFile ? null : lessonForm.video_url.trim(),
        unlock_quiz_id: lessonForm.unlock_quiz_id || null,
      }).select("id").single();
      if (inserted.error || !inserted.data) return { error: inserted.error };
      if (!videoFile) return { error: null };
      const safeName = videoFile.name.replace(/[^a-zA-Z0-9._-]/g, "_");
      const objectPath = `${selectedCourse}/${inserted.data.id}/${Date.now()}-${safeName}`;
      const upload = await supabase.storage.from("course-videos").upload(objectPath, videoFile, { contentType: videoFile.type, upsert: false });
      if (upload.error) {
        await supabase.from("lessons").delete().eq("id", inserted.data.id);
        return { error: upload.error };
      }
      return await supabase.from("lessons").update({ video_url: `storage://course-videos/${objectPath}` }).eq("id", inserted.data.id);
    });
    setLessonForm({ section_id: "", title: "", description: "", video_url: "", unlock_quiz_id: "" });
    setVideoFile(null);
  }
  async function saveExperimentVideoAssignment(event: FormEvent) {
    await runAction(event, async () => {
      if (!supabase) return { error: { message: "إعداد Supabase غير مكتمل." } };
      if (!selectedCourse || !selectedExperimentLesson) return { error: { message: "اختر درسًا يحتوي على فيديو أولًا." } };
      const lesson = courseLessons.find((item) => item.id === selectedExperimentLesson);
      if (!lesson?.video_url) return { error: { message: "الدرس المحدد لا يحتوي على فيديو. أضف الفيديو أولًا." } };
      return await supabase.from("experiment_video_assignments").upsert(
        { course_id: selectedCourse, experiment_key: selectedExperimentKey, lesson_id: selectedExperimentLesson },
        { onConflict: "course_id,experiment_key" },
      );
    });
  }

  async function createQuiz(event: FormEvent) {
    await runAction(event, async () => !supabase ? { error: { message: "إعداد Supabase غير مكتمل." } } : await supabase.from("quizzes").insert({ course_id: selectedCourse, title: quizTitle, pass_mark: Number(passMark) }));
    setQuizTitle("");
  }
  async function addQuestion(event: FormEvent) {
    await runAction(event, async () => {
      if (!supabase) return { error: { message: "إعداد Supabase غير مكتمل." } };
      const filledOptions = questionForm.options.map((option_text, originalIndex) => ({ option_text: option_text.trim(), originalIndex })).filter((option) => option.option_text);
      if (filledOptions.length < 2) return { error: { message: "أضف اختيارين على الأقل." } };
      if (!filledOptions.some((option) => option.originalIndex === Number(questionForm.correct))) return { error: { message: "حدد إجابة صحيحة من الاختيارات المكتوبة." } };
      const question = await supabase.from("quiz_questions").insert({ quiz_id: questionForm.quiz_id, prompt: questionForm.prompt }).select("id").single();
      if (question.error || !question.data) return { error: question.error };
      const options = filledOptions.map((option, position) => ({ question_id: question.data.id, option_text: option.option_text, position }));
      const inserted = await supabase.from("quiz_options").insert(options).select("id");
      if (inserted.error || !inserted.data) return { error: inserted.error };
      const selectedIndex = filledOptions.findIndex((option) => option.originalIndex === Number(questionForm.correct));
      const correctOption = inserted.data[selectedIndex];
      if (!correctOption) return { error: { message: "حدد الإجابة الصحيحة من الاختيارات المكتملة." } };
      return await supabase.from("quiz_answer_keys").insert({ question_id: question.data.id, correct_option_id: correctOption.id });
    });
    setQuestionForm({ quiz_id: "", prompt: "", options: ["", "", "", ""], correct: "0" });
  }
  async function saveBankQuestionEdit(question: BankQuestion) {
    if (!supabase || !editingPrompt.trim()) return;
    setError(""); setMessage(""); setBusy(true);
    const { error: updateError } = await supabase.from("quiz_questions").update({ prompt: editingPrompt.trim() }).eq("id", question.id);
    if (updateError) setError(updateError.message);
    else {
      setMessage("تم تحديث نص السؤال.");
      setEditingQuestionId("");
      setEditingPrompt("");
      await loadCourseItems(selectedCourse);
    }
    setBusy(false);
  }

  function exportQuestionBank() {
    const rows = [["الاختبار", "السؤال"], ...questionBank.map((question) => [question.quizzes?.title ?? "", question.prompt])];
    const csv = "\uFEFF" + rows.map((row) => row.map((value) => '"' + value.replace(/"/g, '""') + '"').join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "question-bank.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  function exportQuizAnalytics() {
    const rows = [["الاختبار", "عدد المحاولات", "متوسط الدرجات", "نسبة الاجتياز"]];
    quizPerformance.forEach((quiz) => rows.push([quiz.title, String(quiz.attempts), String(quiz.average) + "%", String(quiz.passRate) + "%"]));
    const csv = "\uFEFF" + rows.map((row) => row.map((value) => '"' + value.replace(/"/g, '""') + '"').join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "quiz-analytics.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  async function deleteBankQuestion(question: BankQuestion) {
    if (!supabase || !window.confirm("هل تريد حذف السؤال واختياراته وإجابته الصحيحة؟")) return;
    setError(""); setMessage(""); setBusy(true);
    const { error: deleteError } = await supabase.from("quiz_questions").delete().eq("id", question.id);
    if (deleteError) setError(deleteError.message);
    else { setMessage("تم حذف السؤال من بنك الأسئلة."); await loadCourseItems(selectedCourse); }
    setBusy(false);
  }

  async function saveTeacherProfile(event: FormEvent) {
    await runAction(event, async () => {
      if (!supabase) return { error: { message: "إعداد Supabase غير مكتمل." } };
      let avatarUrl = profile.avatar_url;
      if (teacherAvatarFile) {
        const ext = teacherAvatarFile.name.split(".").pop()?.toLowerCase() || "jpg";
        const path = `${userId}/avatar.${ext}`;
        const uploaded = await supabase.storage.from("teacher-course-images").upload(path, teacherAvatarFile, { upsert: true, contentType: teacherAvatarFile.type });
        if (uploaded.error) return { error: uploaded.error };
        avatarUrl = supabase.storage.from("teacher-course-images").getPublicUrl(path).data.publicUrl;
      }
      const saved = await supabase.from("teacher_profiles").upsert({ user_id: userId, headline: profile.headline, bio: profile.bio, subjects: profile.subjects.split(",").map((s) => s.trim()).filter(Boolean), avatar_url: avatarUrl || null, page_access_fee: Number(profile.page_access_fee) });
      if (!saved.error) { setTeacherAvatarFile(null); setProfile((current) => ({ ...current, avatar_url: avatarUrl })); }
      return { error: saved.error };
    });
  }
  async function togglePublish(course: Course) {
    if (!supabase) return;
    setError(""); setMessage("");
    const { error: updateError } = await supabase.from("courses").update({ is_published: !course.is_published }).eq("id", course.id);
    if (updateError) setError(updateError.message); else { setMessage(course.is_published ? "تم إخفاء الكورس." : "تم نشر الكورس."); await load(); }
  }

  const quizPerformance = quizzes.map((quiz) => {
    const rows = quizAttempts.filter((attempt) => attempt.quiz_id === quiz.id);
    return { ...quiz, attempts: rows.length, average: rows.length ? Math.round(rows.reduce((sum, row) => sum + Number(row.score || 0), 0) / rows.length) : 0, passRate: rows.length ? Math.round(rows.filter((row) => row.passed).length / rows.length * 100) : 0 };
  });

  if (!supabase) return <Notice text="إعداد Supabase غير مكتمل. أضف مفاتيح الاتصال في إعدادات Vercel." />;
  return <main dir="rtl" className="min-h-screen bg-slate-50 text-slate-900">
    <header className="border-b bg-white"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5"><Link href="/" className="text-xl font-black text-slate-900">⚗ Virtual Labs <span className="text-teal-600">/ لوحة المدرس</span></Link><Link href="/courses" className="font-bold text-teal-700">استعراض الكورسات ←</Link></div></header>
    <div className="mx-auto max-w-7xl space-y-8 px-5 py-10">
      <div><p className="font-black text-teal-700">مساحة إدارة المحتوى</p><h1 className="mt-2 text-3xl font-black">لوحة تحكم المدرس</h1><p className="mt-2 text-slate-500">أنشئ كورساتك، نظم الدروس، اربط الاختبارات بالفيديوهات، وتابع الأسئلة.</p></div>
      {error && <Alert text={error} kind="error" />}{message && <Alert text={message} kind="success" />}
      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"><Metric label="كورساتك" value={courses.length}/><Metric label="الوحدات في الكورس المحدد" value={sections.length}/><Metric label="الاختبارات" value={quizzes.length}/><Metric label="أسئلة بنك الكورس" value={questionBank.length}/></section>
      <div className="grid gap-7 lg:grid-cols-[1fr_1fr]">
        <Panel title="إنشاء كورس جديد">
          <form onSubmit={createCourse} className="space-y-3"><Field label="اسم الكورس"><input required value={courseForm.title} onChange={e=>setCourseForm({...courseForm,title:e.target.value})} className="input" placeholder="مثال: أساسيات العلوم"/></Field><Field label="المادة"><input required value={courseForm.subject} onChange={e=>setCourseForm({...courseForm,subject:e.target.value})} className="input" placeholder="علوم / فيزياء / كيمياء"/></Field><Field label="الصف الدراسي"><select className="input" value={courseForm.grade_level} onChange={e=>setCourseForm({...courseForm,grade_level:e.target.value})}>{GRADE_OPTIONS.map(g=><option key={g.value} value={g.value}>{g.label}</option>)}</select></Field><Field label="وصف الكورس"><textarea value={courseForm.description} onChange={e=>setCourseForm({...courseForm,description:e.target.value})} className="input min-h-24" /></Field><Field label="سعر الكورس بالجنيه (0 مجاني)"><input type="number" min="0" step="0.01" required className="input" value={courseForm.price} onChange={e=>setCourseForm({...courseForm,price:e.target.value})}/></Field><Field label="صورة غلاف الكورس"><input type="file" accept="image/png,image/jpeg,image/webp" className="input" onChange={e=>setCourseCoverFile(e.target.files?.[0]??null)}/><span className="mt-1 block text-xs text-slate-500">PNG أو JPG أو WebP، حتى 5 ميجابايت.</span></Field><button disabled={busy} className="primary-button w-full">إنشاء الكورس</button></form>
        </Panel>
        <Panel title="صفحة المدرس العامة">
          <form onSubmit={saveTeacherProfile} className="space-y-3"><Field label="صورة المدرس"><input type="file" accept="image/png,image/jpeg,image/webp" className="input" onChange={e=>setTeacherAvatarFile(e.target.files?.[0]??null)}/>{profile.avatar_url&&<img src={profile.avatar_url} alt="صورة المدرس" className="mt-2 h-20 w-20 rounded-full object-cover"/>}</Field><Field label="رسوم دخول صفحة المدرس بالجنيه (0 مجانية)"><input type="number" min="0" step="0.01" required className="input" value={profile.page_access_fee} onChange={e=>setProfile({...profile,page_access_fee:e.target.value})}/></Field><Field label="نبذة مختصرة"><input value={profile.headline} onChange={e=>setProfile({...profile,headline:e.target.value})} className="input" placeholder="مدرس العلوم والفيزياء"/></Field><Field label="المواد (افصل بينها بفاصلة)"><input value={profile.subjects} onChange={e=>setProfile({...profile,subjects:e.target.value})} className="input" placeholder="علوم، فيزياء"/></Field><Field label="التعريف بالمدرس"><textarea value={profile.bio} onChange={e=>setProfile({...profile,bio:e.target.value})} className="input min-h-24"/></Field><button className="secondary-button w-full">حفظ صفحة المدرس</button></form>
          {userId && <Link className="mt-3 inline-block font-bold text-teal-700" href={`/teachers/${userId}`}>عرض صفحتي العامة ←</Link>}
        </Panel>
      </div>
      <Panel title="إدارة كورساتك">
        {courses.length===0 ? <p className="text-slate-500">لم تنشئ كورسات بعد.</p> : <div className="grid gap-3 md:grid-cols-2">{courses.map(course=><div key={course.id} className="rounded-2xl border p-4"><div className="flex items-start justify-between gap-3"><div>{course.cover_url&&<img src={course.cover_url} alt="غلاف الكورس" className="mb-3 h-32 w-full rounded-xl object-cover"/>}<h3 className="font-black">{course.title}</h3><p className="mt-1 text-sm text-slate-500">{course.subject} · {gradeLabel(course.grade_level)} · {course.price>0?`${course.price} جنيه`:"مجاني"}</p></div><span className={course.is_published?"rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700":"rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700"}>{course.is_published?"منشور":"مسودة"}</span></div><div className="mt-4 flex flex-wrap gap-2"><button onClick={()=>setSelectedCourse(course.id)} className="secondary-button">إدارة المحتوى</button><button onClick={()=>void togglePublish(course)} className="primary-button">{course.is_published?"إخفاء":"نشر"}</button><Link href={`/courses/${course.id}`} className="secondary-button">عرض الكورس</Link></div></div>)}</div>}
      </Panel>
      {selectedCourse && <><div className="rounded-2xl bg-teal-50 p-4 text-teal-950"><b>الكورس المحدد:</b> {courses.find(c=>c.id===selectedCourse)?.title ?? "تحميل..."}</div><div className="grid gap-7 lg:grid-cols-2">
        <Panel title="إضافة وحدة"><form onSubmit={createSection} className="space-y-3"><Field label="اسم الوحدة"><input required className="input" value={sectionTitle} onChange={e=>setSectionTitle(e.target.value)}/></Field><button className="primary-button w-full">إضافة الوحدة</button></form><div className="mt-4 space-y-2">{sections.map(s=><div key={s.id} className="rounded-xl bg-slate-50 p-3 font-bold">{s.title}</div>)}</div></Panel>
        <Panel title="إضافة اختبار"><form onSubmit={createQuiz} className="space-y-3"><Field label="اسم الاختبار"><input required className="input" value={quizTitle} onChange={e=>setQuizTitle(e.target.value)}/></Field><Field label="درجة النجاح (%)"><input type="number" min="1" max="100" required className="input" value={passMark} onChange={e=>setPassMark(e.target.value)}/></Field><button className="primary-button w-full">إنشاء الاختبار</button></form><div className="mt-4 space-y-2">{quizzes.map(q=><div key={q.id} className="rounded-xl bg-slate-50 p-3"><b>{q.title}</b><span className="mr-2 text-xs text-slate-500">درجة النجاح {q.pass_mark}%</span><Link href={`/courses/${selectedCourse}/quizzes/${q.id}`} className="mr-3 text-sm font-bold text-teal-700">عرض</Link></div>)}</div></Panel>
        <Panel title="إضافة درس وفيديو"><form onSubmit={createLesson} className="space-y-3"><Field label="الوحدة"><select required className="input" value={lessonForm.section_id} onChange={e=>setLessonForm({...lessonForm,section_id:e.target.value})}><option value="">اختر وحدة</option>{sections.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</select></Field><Field label="اسم الدرس"><input required className="input" value={lessonForm.title} onChange={e=>setLessonForm({...lessonForm,title:e.target.value})}/></Field><Field label="رابط فيديو خارجي (اختياري)"><input type="url" className="input" dir="ltr" value={lessonForm.video_url} onChange={e=>setLessonForm({...lessonForm,video_url:e.target.value})} placeholder="https://..."/></Field><Field label="أو ارفع فيديو خاصًا للمنصة (MP4 / WebM)"><input type="file" accept="video/mp4,video/webm,video/quicktime" className="input" onChange={e=>setVideoFile(e.target.files?.[0] ?? null)}/><span className="mt-1 block text-xs text-slate-500">الحد الأقصى 500 ميجابايت. الفيديوهات المرفوعة تحفظ في مساحة خاصة وتخضع لقفل الاختبار.</span></Field><Field label="وصف الدرس"><textarea className="input" value={lessonForm.description} onChange={e=>setLessonForm({...lessonForm,description:e.target.value})}/></Field><Field label="اختبار مطلوب قبل فتح الفيديو (اختياري)"><select className="input" value={lessonForm.unlock_quiz_id} onChange={e=>setLessonForm({...lessonForm,unlock_quiz_id:e.target.value})}><option value="">بدون اختبار مسبق</option>{quizzes.map(q=><option key={q.id} value={q.id}>{q.title}</option>)}</select></Field><button className="primary-button w-full">إضافة الدرس</button></form></Panel>
        <Panel title="ربط شرح المدرس بتجربة داخل المعمل">
          <form onSubmit={saveExperimentVideoAssignment} className="space-y-3">
            <Field label="التجربة"><select className="input" value={selectedExperimentKey} onChange={e=>setSelectedExperimentKey(e.target.value)}>{EXPERIMENT_VIDEO_OPTIONS.map(option=><option key={option.value} value={option.value}>{option.label}</option>)}</select></Field>
            <Field label="درس الشرح الذي سيظهر على شاشة المعمل"><select required className="input" value={selectedExperimentLesson} onChange={e=>setSelectedExperimentLesson(e.target.value)}><option value="">اختر درسًا</option>{courseLessons.map(lesson=><option key={lesson.id} value={lesson.id}>{lesson.title}{lesson.video_url?" — فيديو مضاف":" — بدون فيديو"}</option>)}</select></Field>
            <button disabled={busy||!selectedExperimentLesson} className="primary-button w-full">حفظ ربط الشرح</button>
          </form>
          <div className="mt-4 space-y-2">{experimentVideoAssignments.map(item=><div key={item.experiment_key} className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3 text-sm"><span className="font-bold">{EXPERIMENT_VIDEO_OPTIONS.find(option=>option.value===item.experiment_key)?.label ?? item.experiment_key}</span><button type="button" disabled={busy} onClick={async()=>{if(!supabase)return;setBusy(true);const result=await supabase.from("experiment_video_assignments").delete().eq("course_id",selectedCourse).eq("experiment_key",item.experiment_key);if(result.error)setError(result.error.message);else{setMessage("تم إلغاء ربط الفيديو.");await loadCourseItems(selectedCourse);}setBusy(false);}} className="text-xs font-bold text-rose-700">إلغاء الربط</button></div>)}</div>
          <p className="mt-3 text-xs leading-6 text-slate-500">ارفع الفيديو داخل درس الكورس أولًا، ثم اربط الدرس بالتجربة. الوصول للفيديو يظل خاضعًا لصلاحيات الكورس.</p>
        </Panel>
        <Panel title="إضافة سؤال للاختبار"><form onSubmit={addQuestion} className="space-y-3"><Field label="الاختبار"><select required className="input" value={questionForm.quiz_id} onChange={e=>setQuestionForm({...questionForm,quiz_id:e.target.value})}><option value="">اختر اختبارًا</option>{quizzes.map(q=><option key={q.id} value={q.id}>{q.title}</option>)}</select></Field><Field label="نص السؤال"><textarea required className="input min-h-20" value={questionForm.prompt} onChange={e=>setQuestionForm({...questionForm,prompt:e.target.value})}/></Field>{questionForm.options.map((value,index)=><Field key={index} label={`الاختيار ${index+1}`}><input className="input" value={value} onChange={e=>setQuestionForm({...questionForm,options:questionForm.options.map((v,i)=>i===index?e.target.value:v)})}/></Field>)}<Field label="رقم الإجابة الصحيحة"><select className="input" value={questionForm.correct} onChange={e=>setQuestionForm({...questionForm,correct:e.target.value})}>{questionForm.options.map((_,i)=><option key={i} value={i}>الاختيار {i+1}</option>)}</select></Field><button className="primary-button w-full">حفظ السؤال والإجابة</button></form></Panel>
        <Panel title="تحليلات أداء الاختبارات">
          {quizPerformance.length > 0 && <button type="button" onClick={exportQuizAnalytics} className="mb-3 rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-teal-700">تصدير الإحصائيات CSV ↓</button>}
          {quizPerformance.length === 0 ? <p className="text-sm text-slate-500">أنشئ اختبارًا لعرض إحصائياته هنا.</p> : <div className="space-y-3">{quizPerformance.map((quiz)=><article key={quiz.id} className="rounded-xl border border-slate-100 p-4"><div className="flex flex-wrap items-center justify-between gap-2"><b>{quiz.title}</b><span className="text-xs text-slate-500">{quiz.attempts} محاولة</span></div><div className="mt-3 grid grid-cols-2 gap-3"><div className="rounded-lg bg-slate-50 p-3"><p className="text-xs text-slate-500">متوسط الدرجات</p><p className="mt-1 text-xl font-black">{quiz.average}%</p></div><div className="rounded-lg bg-slate-50 p-3"><p className="text-xs text-slate-500">نسبة الاجتياز</p><p className="mt-1 text-xl font-black">{quiz.passRate}%</p></div></div></article>)}</div>}
        </Panel>
        <Panel title="بنك أسئلة الكورس">
          {questionBank.length > 0 && <button type="button" onClick={exportQuestionBank} className="mb-3 rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-teal-700">تصدير بنك الأسئلة CSV ↓</button>}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><p className="text-sm text-slate-500">كل الأسئلة المضافة لاختبارات الكورس المحدد.</p><span className="rounded-lg bg-teal-50 px-3 py-1 text-sm font-black text-teal-800">{questionBank.length} سؤال</span></div>
          <input value={questionSearch} onChange={(event)=>setQuestionSearch(event.target.value)} placeholder="ابحث في أسئلة الكورس..." className="mb-3 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm"/>
          {questionBank.length === 0 ? <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">لم تتم إضافة أسئلة لهذا الكورس بعد.</p> : <div className="max-h-[460px] space-y-2 overflow-y-auto">{questionBank.filter((question)=>(question.prompt+" "+(question.quizzes?.title??"")).toLowerCase().includes(questionSearch.toLowerCase())).map((question,index)=><article key={question.id} className="rounded-xl border border-slate-100 p-3"><p className="text-xs font-bold text-teal-700">{question.quizzes?.title ?? "اختبار"}</p>{editingQuestionId===question.id ? <div className="mt-2 space-y-2"><textarea value={editingPrompt} onChange={(event)=>setEditingPrompt(event.target.value)} className="input min-h-20"/><div className="flex gap-2"><button type="button" disabled={busy||!editingPrompt.trim()} onClick={()=>void saveBankQuestionEdit(question)} className="primary-button">حفظ التعديل</button><button type="button" onClick={()=>setEditingQuestionId("")} className="secondary-button">إلغاء</button></div></div> : <><p className="mt-1 text-sm font-bold">{index+1}. {question.prompt}</p><div className="mt-3 flex gap-2"><button type="button" disabled={busy} onClick={()=>{setEditingQuestionId(question.id);setEditingPrompt(question.prompt);}} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold">تعديل السؤال</button><button type="button" disabled={busy} onClick={()=>void deleteBankQuestion(question)} className="rounded-lg border border-rose-200 px-3 py-2 text-xs font-bold text-rose-700 disabled:opacity-50">حذف</button></div></>}</article>)}</div>}
        </Panel>
      </div></>}
      <div className="flex flex-wrap gap-3"><Link href="/teacher/assignments" className="primary-button inline-flex">إدارة الواجبات وتصحيح تسليمات الطلاب ←</Link><Link href="/teacher/curriculum" className="secondary-button">توثيق تجارب المناهج</Link></div>
      <Panel title="منتدى الأسئلة"><p className="text-slate-600">يمكنك متابعة أسئلة الطلاب والرد عليها من صفحة الكورس العامة. الردود تظهر لجميع زوار الكورس المنشور.</p>{selectedCourse&&<Link href={`/courses/${selectedCourse}`} className="mt-3 inline-block font-black text-teal-700">فتح منتدى الكورس المحدد ←</Link>}</Panel>
    </div>
  </main>;
}

function Notice({text}:{text:string}) { return <main dir="rtl" className="grid min-h-screen place-items-center bg-slate-50 p-6"><div className="max-w-lg rounded-3xl bg-white p-8 text-center shadow"><h1 className="text-2xl font-black">لوحة المدرس</h1><p className="mt-3 leading-8 text-slate-600">{text}</p><Link href="/login" className="primary-button mt-5">تسجيل الدخول</Link></div></main>; }
function Panel({title,children}:{title:string;children:ReactNode}) { return <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"><h2 className="mb-5 text-xl font-black">{title}</h2>{children}</section>; }
function Field({label,children}:{label:string;children:React.ReactNode}) { return <label className="block"><span className="mb-2 block text-sm font-bold text-slate-700">{label}</span>{children}</label>; }
function Metric({label,value}:{label:string;value:number}) { return <div className="rounded-2xl bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">{label}</p><p className="mt-2 text-3xl font-black text-teal-700">{value}</p></div>; }
function Alert({text,kind}:{text:string;kind:"error"|"success"}) { return <p role="status" className={kind==="error"?"rounded-xl bg-rose-50 p-4 text-rose-800":"rounded-xl bg-emerald-50 p-4 text-emerald-800"}>{text}</p>; }
