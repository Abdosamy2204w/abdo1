"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabaseClient";

type Assignment = {
  course_id: string;
  lesson_id: string;
  lessons: { title: string; description: string | null; video_url: string | null } | null;
  courses: { title: string } | null;
};

type PlayerSource =
  | { kind: "storage" | "file"; url: string }
  | { kind: "embed"; url: string }
  | { kind: "link"; url: string };

function resolveSource(value: string): PlayerSource | null {
  if (value.startsWith("storage://")) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return null;
    const host = url.hostname.toLowerCase();
    if (host === "youtu.be" || host === "youtube.com" || host.endsWith(".youtube.com")) {
      const id = host === "youtu.be"
        ? url.pathname.slice(1)
        : url.pathname === "/watch" ? url.searchParams.get("v") : url.pathname.split("/").filter(Boolean).pop();
      if (!id || !/^[a-zA-Z0-9_-]{6,20}$/.test(id)) return null;
      return { kind: "embed", url: `https://www.youtube-nocookie.com/embed/${id}` };
    }
    if (host === "vimeo.com" || host === "player.vimeo.com") {
      const id = url.pathname.split("/").filter(Boolean).pop();
      if (!id || !/^\d+$/.test(id)) return null;
      return { kind: "embed", url: `https://player.vimeo.com/video/${id}` };
    }
    if (/\.(mp4|webm|mov)(\?.*)?$/i.test(url.pathname + url.search)) return { kind: "file", url: url.toString() };
    return { kind: "link", url: url.toString() };
  } catch {
    return null;
  }
}

export default function ExperimentVideo({ id }: { id: string }) {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [selected, setSelected] = useState("");
  const [source, setSource] = useState<PlayerSource | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError("");
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        setAssignments([]);
        setLoading(false);
        return;
      }
      const { data, error: queryError } = await supabase
        .from("experiment_video_assignments")
        .select("course_id,lesson_id,lessons(title,description,video_url),courses(title)")
        .eq("experiment_key", id);
      if (!active) return;
      if (queryError) setError("تعذر تحميل شرح المدرس حاليًا.");
      setAssignments((data ?? []) as unknown as Assignment[]);
      setSelected((data ?? [])[0]?.course_id ?? "");
      setLoading(false);
    }
    void load();
    return () => { active = false; };
  }, [id]);

  const current = assignments.find((item) => item.course_id === selected) ?? assignments[0];

  async function openTeacherScreen() {
    if (!current?.lessons?.video_url) return;
    const value = current.lessons.video_url;
    if (value.startsWith("storage://")) {
      const match = value.match(/^storage:\/\/([a-z0-9-]+)\/(.+)$/i);
      if (!match) {
        setError("مسار فيديو المدرس غير صالح.");
        return;
      }
      const supabase = getSupabaseBrowserClient();
      if (!supabase) return;
      const { data, error: signedError } = await supabase.storage.from(match[1]).createSignedUrl(match[2], 60 * 30);
      if (signedError || !data?.signedUrl) {
        setError("لا يمكن فتح الفيديو. تأكد من صلاحية الوصول للكورس والفيديو.");
        return;
      }
      setSource({ kind: "storage", url: data.signedUrl });
    } else {
      const resolved = resolveSource(value);
      if (!resolved) {
        setError("رابط الفيديو غير مدعوم. استخدم رابط YouTube أو Vimeo أو ملف MP4/WebM آمنًا.");
        return;
      }
      setSource(resolved);
    }
    setError("");
    setOpen(true);
  }

  return (
    <section dir="rtl" className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 text-white shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-gradient-to-l from-slate-900 to-slate-800 p-5 md:p-7">
        <div>
          <span className="text-xs font-black tracking-wider text-cyan-300">IN-LAB TEACHER DISPLAY</span>
          <h2 className="mt-2 text-xl font-black md:text-2xl">شاشة شرح المدرس</h2>
          <p className="mt-2 text-sm text-slate-300">اقترب من الشاشة وافتح شرح المدرس، ثم ارجع للتجربة وطبّق بنفسك.</p>
        </div>
        <div className="grid h-16 w-28 place-items-center rounded-xl border border-cyan-300/30 bg-slate-900 shadow-[0_0_30px_rgba(34,211,238,.12)]">
          <span className="text-2xl">▶</span>
          <span className="text-[9px] font-bold text-cyan-200">TEACHER SCREEN</span>
        </div>
      </div>
      <div className="p-5 md:p-7">
        {loading ? <p className="text-sm text-slate-300">جاري البحث عن شرح المدرس...</p> :
          assignments.length === 0 ? <div className="rounded-2xl border border-dashed border-white/20 bg-white/5 p-5 text-sm leading-7 text-slate-300">شرح المدرس لم يُضف لهذه التجربة بعد. يقدر المدرس يربط درسًا من لوحة التحكم، والتجربة التفاعلية تظل متاحة.</div> :
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <label className="flex-1 text-sm font-bold text-slate-200">الكورس
              <select value={current?.course_id ?? selected} onChange={(event) => setSelected(event.target.value)} className="mt-2 w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-3 text-white">
                {assignments.map((item) => <option key={item.course_id} value={item.course_id}>{item.courses?.title ?? "كورس المدرس"} — {item.lessons?.title ?? "شرح التجربة"}</option>)}
              </select>
            </label>
            <button type="button" onClick={() => void openTeacherScreen()} disabled={!current?.lessons?.video_url} className="rounded-xl bg-cyan-300 px-6 py-3 font-black text-slate-950 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-50">فتح الشاشة ▶</button>
          </div>}
        {current?.lessons?.description && <p className="mt-4 text-sm leading-7 text-slate-300">{current.lessons.description}</p>}
        {error && <p role="status" className="mt-3 text-sm text-rose-300">{error}</p>}
      </div>
      {open && source && <div role="dialog" aria-modal="true" aria-label="فيديو شرح المدرس" className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-3 md:p-8">
        <div className="w-full max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 p-4">
            <div><p className="text-xs font-bold text-cyan-300">شاشة المعمل</p><h3 className="font-black">{current?.lessons?.title ?? "شرح المدرس"}</h3></div>
            <button type="button" onClick={() => { setOpen(false); setSource(null); }} className="rounded-lg border border-white/20 px-4 py-2 text-sm font-bold">إغلاق ✕</button>
          </div>
          <div className="aspect-video bg-black">
            {source.kind === "embed" ? <iframe className="h-full w-full" src={source.url} title={current?.lessons?.title ?? "شرح المدرس"} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> :
              source.kind === "link" ? <div className="grid h-full place-items-center p-6 text-center"><a href={source.url} target="_blank" rel="noreferrer" className="rounded-xl bg-cyan-300 px-5 py-3 font-bold text-slate-950">فتح فيديو المدرس في تبويب جديد</a></div> :
              <video className="h-full w-full" src={source.url} controls playsInline preload="metadata" />}
          </div>
        </div>
      </div>}
    </section>
  );
}
