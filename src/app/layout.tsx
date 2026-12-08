import type { Metadata } from "next";
// Font được cài qua npm (không tải từ Google) để tránh lỗi Turbopack với next/font/google.
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `${PROFILE.name} — ${PROFILE.role}`,
  description: PROFILE.intro.replace(/\*\*/g, ""),
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.intro.replace(/\*\*/g, ""),
    locale: "en_US",
    type: "website",
  },
};

// Chạy trước khi trang hiện ra: áp giao diện sáng/tối đã lưu (tránh nháy màu)
// và đánh dấu có JS để bật hiệu ứng hiện dần.
const initScript = `(function(){try{var d=document.documentElement;d.classList.add('js');if(localStorage.getItem('theme')==='light')d.classList.add('light');}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
