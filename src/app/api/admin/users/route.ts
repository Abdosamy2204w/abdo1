import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function POST(request: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !anonKey || !serviceKey) {
    return NextResponse.json({ error: "إعدادات Supabase الإدارية غير مكتملة على الخادم." }, { status: 503 });
  }

  const authorization = request.headers.get("authorization") || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!token) return NextResponse.json({ error: "يجب تسجيل الدخول أولاً." }, { status: 401 });

  const authClient = createClient(url, anonKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: authData, error: authError } = await authClient.auth.getUser(token);
  if (authError || !authData.user) return NextResponse.json({ error: "جلسة الدخول غير صالحة." }, { status: 401 });

  const admin = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: actor } = await admin.from("profiles").select("role").eq("id", authData.user.id).single();
  if (actor?.role !== "admin" && actor?.role !== "owner") return NextResponse.json({ error: "هذه العملية متاحة للإدارة فقط." }, { status: 403 });

  let body: { fullName?: string; email?: string; password?: string; role?: string; subject?: string };
  try { body = await request.json(); } catch { return NextResponse.json({ error: "بيانات الطلب غير صالحة." }, { status: 400 }); }
  const fullName = String(body.fullName || "").trim().slice(0, 80);
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const role = body.role === "admin" ? "admin" : body.role === "teacher" ? "teacher" : "";
  const subject = String(body.subject || "").trim().slice(0, 100);
  if (fullName.length < 3 || !email.includes("@") || password.length < 10 || !role) {
    return NextResponse.json({ error: "أدخل الاسم والبريد وكلمة مرور من 10 أحرف على الأقل واختر نوع الحساب." }, { status: 400 });
  }
  if (role === "teacher" && !subject) return NextResponse.json({ error: "حدد المادة لحساب المدرس." }, { status: 400 });
  if (role === "admin" && actor?.role !== "owner") return NextResponse.json({ error: "إنشاء حسابات الإدارة متاح للمالك فقط." }, { status: 403 });

  const { data: created, error: createError } = await admin.auth.admin.createUser({
    email, password, email_confirm: true, user_metadata: { full_name: fullName },
  });
  if (createError || !created.user) return NextResponse.json({ error: createError?.message || "تعذر إنشاء الحساب." }, { status: 400 });

  const { error: profileError } = await admin.from("profiles").update({ full_name: fullName, role }).eq("id", created.user.id);
  if (profileError) {
    await admin.auth.admin.deleteUser(created.user.id);
    return NextResponse.json({ error: profileError.message }, { status: 500 });
  }
  if (role === "teacher") {
    const { error: teacherError } = await admin.from("teacher_profiles").upsert({
      user_id: created.user.id, headline: subject, subjects: [subject],
    });
    if (teacherError) {
      await admin.auth.admin.deleteUser(created.user.id);
      return NextResponse.json({ error: teacherError.message }, { status: 500 });
    }
  }
  return NextResponse.json({ success: true, user: { id: created.user.id, email, role } });
}
