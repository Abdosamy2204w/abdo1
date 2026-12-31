import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EduLab | تعلّم .. جرّب .. تفوّق",
  description:
    "EduLab منصة تعليمية تجمع الكورسات والدروس والاختبارات والمعامل الافتراضية التفاعلية ثلاثية الأبعاد.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}