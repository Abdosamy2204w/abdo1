
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Virtual Labs | منصة المعامل الافتراضية",
    description:
        "منصة تعليمية تفاعلية تجمع المعامل الافتراضية والمحاكاة العلمية والذكاء الاصطناعي.",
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
                              