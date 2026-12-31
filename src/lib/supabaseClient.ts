import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let browserClient: SupabaseClient | null = null;

export function getSupabaseBrowserClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  if (!browserClient) browserClient = createClient(url, key);
  return browserClient;
}

export const GRADE_OPTIONS = [
  { value: "grade_4_primary", label: "الرابع الابتدائي" },
  { value: "grade_5_primary", label: "الخامس الابتدائي" },
  { value: "grade_6_primary", label: "السادس الابتدائي" },
  { value: "grade_1_preparatory", label: "الأول الإعدادي" },
  { value: "grade_2_preparatory", label: "الثاني الإعدادي" },
  { value: "grade_3_preparatory", label: "الثالث الإعدادي" },
  { value: "grade_1_secondary", label: "الأول الثانوي" },
  { value: "grade_2_secondary", label: "الثاني الثانوي" },
  { value: "grade_3_secondary", label: "الثالث الثانوي" },
] as const;

export function gradeLabel(value: string) {
  return GRADE_OPTIONS.find((grade) => grade.value === value)?.label ?? value;
}
