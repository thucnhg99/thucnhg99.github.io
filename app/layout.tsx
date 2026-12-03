import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Bộ phim cuộc đời — Nguyễn Hoàng Gia Thức | giathuc.dev",
  description: "Thuyết trình cá nhân PDP102.03 • FPT Polytechnic • Phát triển Web",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="bg-slate-950 text-slate-900 antialiased selection:bg-sky-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
