import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fai Car Pro HK | 專業汽車美容｜鍍膜｜拋光修復",
  description:
    "Fai Car Pro HK 提供專業汽車美容、鍍膜及拋光修復服務，透明報價、細緻工序、即時 WhatsApp 預約。"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-HK">
      <body>{children}</body>
    </html>
  );
}
