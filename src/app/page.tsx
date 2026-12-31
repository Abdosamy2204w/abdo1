"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  getSupabaseBrowserClient,
  GRADE_OPTIONS,
  gradeLabel,
} from "@/lib/supabaseClient";
import "./reference-home.css";

type Course = {
  id: string;
  title: string;
  description: string | null;
  subject: string;
  grade_level: string;
  teacher_id: string;
  cover_url: string | null;
  price: number;
};

type Teacher = {
  id: string;
  full_name: string;
  avatar_url: string | null;
};

const steps = [
  ["01", "اختار صفك ومادتك", "حدد مرحلتك الدراسية عشان تشوف المحتوى المناسب ليك."],
  ["02", "اكتشف المدرسين والكورسات", "قارن بين الكورسات المتاحة واختار اللي يناسب طريقة مذاكرتك."],
  ["03", "ذاكر واتمرّن", "تابع الدروس، حل الاختبارات، وارجع للمحتوى وقت ما تحتاج."],
  ["04", "اسأل وشارك", "تابع تقدمك واستفد من أدوات التعلم والمعامل الافتراضية."],
];

export default function HomePage() {
  const supabase = getSupabaseBrowserClient();
  const [grade, setGrade] = useState("");
  const [search, setSearch] = useState("");
  const [courses, setCourses] = useState<Course[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loadingCourses, setLoadingCourses] = useState(true);
  const [loadingTeachers, setLoadingTeachers] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadCourses() {
      setLoadingCourses(true);
      if (!supabase) {
        if (active) setLoadingCourses(false);
        return;
      }

      let query = supabase
        .from("courses")
        .select("id,title,description,subject,grade_level,teacher_id,cover_url,price")
        .eq("is_published", true)
        .order("created_at", { ascending: false })
        .limit(18);

      if (grade) query = query.eq("grade_level", grade);
      const { data, error } = await query;

      if (!active) return;
      if (error) setLoadError("تعذر تحميل الكورسات حاليًا. حاول مرة تانية.");
      else setCourses((data ?? []) as Course[]);
      setLoadingCourses(false);
    }

    void loadCourses();
    return () => {
      active = false;
    };
  }, [grade, supabase]);

  useEffect(() => {
    let active = true;

    async function loadTeachers() {
      if (!supabase) {
        setLoadingTeachers(false);
        return;
      }
      const { data } = await supabase
        .from("profiles")
        .select("id,full_name,avatar_url")
        .eq("role", "teacher")
        .order("full_name")
        .limit(8);

      if (!active) return;
      setTeachers((data ?? []) as Teacher[]);
      setLoadingTeachers(false);
    }

    void loadTeachers();
    return () => {
      active = false;
    };
  }, [supabase]);

  const visibleCourses = useMemo(
    () =>
      courses.filter((course) =>
        `${course.title} ${course.subject}`
          .toLocaleLowerCase("ar")
          .includes(search.trim().toLocaleLowerCase("ar")),
      ),
    [courses, search],
  );

  const subjects = useMemo(
    () => Array.from(new Set(courses.map((course) => course.subject).filter(Boolean))).slice(0, 9),
    [courses],
  );

  return (
    <main className="edu-home">
      <div className="edu-top">
        <div className="edu-container edu-top-inner">
          <span>رحلتك التعليمية تبدأ من اختيارك الصح</span>
          <Link href="/teachers">مدرس؟ انضم لفريق EduLab ←</Link>
        </div>
      </div>

      <header className="edu-header">
        <div className="edu-container edu-nav">
          <Link href="/" className="edu-brand" aria-label="EduLab الصفحة الرئيسية">
            <img src="/edulab-mark.svg" alt="" />
            <span><b>EduLab</b><small>تعلّم .. جرّب .. تفوّق</small></span>
          </Link>
          <nav className="edu-links" aria-label="القائمة الرئيسية">
            <Link href="/teachers">المدرسون</Link>
            <Link href="/courses">الكورسات</Link>
            <Link href="/practice">الاختبارات</Link>
            <Link href="/labs">المعامل</Link>
            <Link href="/labs/world" aria-label="الدخول إلى العالم الافتراضي">العالم الافتراضي 3D</Link>
          </nav>
          <div className="edu-actions">
            <Link href="/login" className="edu-login">تسجيل الدخول</Link>
            <Link href="/signup" className="edu-btn">ابدأ مجانًا ←</Link>
          </div>
        </div>
      </header>

      <section className="edu-hero">
        <div className="edu-container edu-hero-grid">
          <div>
            <span className="edu-eyebrow"><i /> منصة تعليمية متكاملة لرحلتك الدراسية</span>
            <h1>كل اللي محتاجه<br /><em>عشان تتفوّق</em></h1>
            <p>
              اختار صفك، اكتشف المدرسين والكورسات، ذاكر على راحتك، ودرّب نفسك
              بالاختبارات والمعامل الافتراضية التفاعلية.
            </p>
            <div className="edu-hero-actions">
              <Link href="/courses" className="edu-btn">اكتشف الكورسات ←</Link>
              <Link href="/labs/world" className="edu-btn edu-btn-world">🎮 ادخل العالم الافتراضي</Link>
              <Link href="/teachers" className="edu-btn edu-btn-outline">شوف المدرسين</Link>
            </div>
            <div className="edu-proof">
              <span>✓ كورسات منظمة</span>
              <span>✓ اختبارات إلكترونية</span>
              <span>✓ معامل تفاعلية</span>
            </div>
          </div>

          <div className="edu-visual" aria-label="رسم توضيحي لمعمل تعليمي">
            <div className="edu-visual-ring" />
            <div className="edu-visual-panel">
              <div className="edu-panel-top"><span>EDULAB EXPERIENCE</span><span>● LIVE</span></div>
              <div className="edu-flask-area">
                <div className="edu-flask-glow" />
                <div className="edu-flask"><b>H₂O</b></div>
              </div>
              <div className="edu-panel-caption"><b>اتعلم بالتجربة</b><small>افهم الفكرة وشوف تطبيقها</small></div>
              <div className="edu-panel-footer"><span>معامل افتراضية</span><span>3D · INTERACTIVE</span></div>
            </div>
            <div className="edu-float edu-float-one">🧪 تجارب تفاعلية</div>
            <div className="edu-float edu-float-two">🎓 تعلّم خطوة بخطوة</div>
          </div>
        </div>
      </section>

      <section className="edu-picker">
        <div className="edu-container edu-picker-inner">
          <div className="edu-picker-title">
            <b>اختار مرحلتك الدراسية</b>
            <small>هنعرض لك الكورسات المناسبة لصفك</small>
          </div>
          <select
            className="edu-grade-select"
            value={grade}
            onChange={(event) => setGrade(event.target.value)}
            aria-label="اختيار الصف الدراسي"
          >
            <option value="">كل الصفوف الدراسية</option>
            {GRADE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>
      </section>

      <section className="edu-section">
        <div className="edu-container">
          <div className="edu-section-head">
            <div><span className="edu-section-kicker">OUR TEACHERS</span><h2>اختار المدرس اللي يناسبك</h2><p>تعرّف على المدرسين وصفحاتهم والكورسات المتاحة.</p></div>
            <Link className="edu-more" href="/teachers">عرض كل المدرسين ←</Link>
          </div>
          {loadingTeachers ? (
            <div className="edu-empty">جاري تحميل المدرسين...</div>
          ) : teachers.length ? (
            <div className="edu-teacher-grid">
              {teachers.map((teacher) => (
                <Link className="edu-teacher-card" href={`/teachers/${teacher.id}`} key={teacher.id}>
                  <span className="edu-avatar">
                    {teacher.avatar_url ? <img src={teacher.avatar_url} alt="" /> : "👨‍🏫"}
                  </span>
                  <span><b>{teacher.full_name}</b><small>عرض صفحة المدرس ←</small></span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="edu-empty">لسه مفيش صفحات مدرسين منشورة. هتظهر هنا بمجرد إضافتها.</div>
          )}
        </div>
      </section>

      <section className="edu-section edu-section-muted">
        <div className="edu-container">
          <div className="edu-section-head">
            <div><span className="edu-section-kicker">RECOMMENDED COURSES</span><h2>كورساتنا المقترحة</h2><p>اختار كورس مناسب لصفك وابدأ التعلم في أي وقت.</p></div>
            <Link className="edu-more" href="/courses">عرض كل الكورسات ←</Link>
          </div>
          <div className="edu-course-tools">
            <input
              className="edu-search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="ابحث باسم الكورس أو المادة"
              aria-label="البحث عن كورس"
            />
            <select className="edu-filter" value={grade} onChange={(event) => setGrade(event.target.value)} aria-label="تصفية الكورسات حسب الصف">
              <option value="">كل الصفوف</option>
              {GRADE_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </div>
          {loadError && <div className="edu-empty">{loadError}</div>}
          {loadingCourses ? (
            <div className="edu-empty">جاري تحميل الكورسات...</div>
          ) : visibleCourses.length ? (
            <div className="edu-course-grid">
              {visibleCourses.slice(0, 6).map((course) => (
                <article className="edu-course-card" key={course.id}>
                  <div className="edu-course-cover">
                    {course.cover_url ? <img src={course.cover_url} alt="" /> : "📚"}
                  </div>
                  <div className="edu-course-body">
                    <span className="edu-course-meta">{course.subject} · {gradeLabel(course.grade_level)}</span>
                    <h3>{course.title}</h3>
                    <p>{course.description || "تفاصيل الكورس ومحتواه متاحة داخل صفحة الكورس."}</p>
                    <div className="edu-course-foot">
                      <span className="edu-price">{course.price > 0 ? `${course.price} جنيه` : "كورس مجاني"}</span>
                      <Link className="edu-course-link" href={`/courses/${course.id}`}>تفاصيل الكورس ←</Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="edu-empty">لا توجد كورسات منشورة مطابقة للاختيار الحالي.</div>
          )}
        </div>
      </section>

      {subjects.length > 0 && (
        <section className="edu-section">
          <div className="edu-container">
            <div className="edu-section-head">
              <div><span className="edu-section-kicker">SUBJECTS</span><h2>مواد EduLab</h2><p>المواد المتاحة حاليًا في الكورسات المنشورة.</p></div>
            </div>
            <div className="edu-subject-grid">
              {subjects.map((subject) => (
                <Link className="edu-subject-card" href={`/courses?subject=${encodeURIComponent(subject)}`} key={subject}>
                  <span className="edu-subject-icon">✦</span><b>{subject}</b>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="edu-how">
        <div className="edu-container edu-how-grid">
          <div>
            <span className="edu-section-kicker" style={{ color: "#b7ebc5" }}>HOW EDULAB WORKS</span>
            <h2>طريقك للتفوّق<br />خطوة بخطوة</h2>
            <p>كل حاجة منظمة عشان تركز في مذاكرتك وتوصل للمعلومة بسهولة.</p>
            <Link href="/courses" className="edu-btn">ابدأ رحلتك ←</Link>
          </div>
          <div className="edu-steps">
            {steps.map(([number, title, description]) => (
              <div className="edu-step" key={number}>
                <strong>{number}</strong>
                <span><b>{title}</b><small>{description}</small></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="edu-lab-banner">
        <div className="edu-container edu-lab-inner">
          <div><h2>جرّب بنفسك داخل المعامل الافتراضية</h2><p>ادخل العالم الافتراضي واستكشف التجارب العلمية بطريقة تفاعلية.</p></div>
          <Link href="/labs/world" className="edu-btn">ادخل عالم المعامل ←</Link>
        </div>
      </section>

      <footer className="edu-footer">
        <div className="edu-container edu-footer-inner">
          <Link href="/" className="edu-brand"><img src="/edulab-mark.svg" alt="" /><span><b style={{ color: "#fff" }}>EduLab</b><small>تعلّم .. جرّب .. تفوّق</small></span></Link>
          <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
            <Link href="/courses">الكورسات</Link><Link href="/teachers">المدرسون</Link><Link href="/practice">الاختبارات</Link><Link href="/labs">المعامل</Link><Link href="/staff/login">دخول المالك والإدارة</Link>
          </div>
          <small>© {new Date().getFullYear()} EduLab</small>
        </div>
      </footer>
    </main>
  );
}
