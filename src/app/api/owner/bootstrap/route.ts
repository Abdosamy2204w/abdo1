import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const expectedSecret = process.env.OWNER_SETUP_SECRET || "";
  if (!url || !anonKey || !serviceKey || expectedSecret.length < 32) {
    return NextResponse.json({error:"إعدادات التهيئة الآمنة غير مكتملة على الخادم."},{status:503});
  }

  let body: {secret?:string;fullName?:string;email?:string;password?:string};
  try { body = await request.json(); } catch { return NextResponse.json({error:"بيانات الطلب غير صالحة."},{status:400}); }
  const suppliedSecret = String(body.secret || "");
  const expected = Buffer.from(expectedSecret);
  const supplied = Buffer.from(suppliedSecret);
  if (expected.length !== supplied.length || !timingSafeEqual(expected,supplied)) {
    return NextResponse.json({error:"مفتاح التهيئة غير صحيح."},{status:403});
  }

  const fullName = String(body.fullName || "").trim().slice(0,80);
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  if (fullName.length < 3 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 12) {
    return NextResponse.json({error:"تحقق من الاسم والبريد واستخدم كلمة مرور لا تقل عن 12 حرفًا."},{status:400});
  }

  const admin = createClient(url,serviceKey,{auth:{persistSession:false,autoRefreshToken:false}});
  const {count,error:countError} = await admin.from("profiles").select("id",{count:"exact",head:true}).eq("role","owner");
  if (countError) return NextResponse.json({error:"تعذر التحقق من حالة حساب المالك."},{status:500});
  if ((count ?? 0) > 0) return NextResponse.json({error:"تم إنشاء حساب المالك بالفعل. لا يمكن استخدام التهيئة مرة أخرى."},{status:409});

  const {data:created,error:createError} = await admin.auth.admin.createUser({email,password,email_confirm:true,user_metadata:{full_name:fullName}});
  if (createError || !created.user) return NextResponse.json({error:createError?.message || "تعذر إنشاء الحساب."},{status:400});
  const {error:profileError} = await admin.from("profiles").update({full_name:fullName,role:"owner"}).eq("id",created.user.id);
  if (profileError) {
    await admin.auth.admin.deleteUser(created.user.id);
    return NextResponse.json({error:"تعذر تعيين صلاحية المالك، وتم إلغاء الحساب الجديد."},{status:500});
  }
  return NextResponse.json({success:true});
}
