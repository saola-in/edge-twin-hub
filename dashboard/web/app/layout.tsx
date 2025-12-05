import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Edge Twin Hub Dashboard",
  description: "Digital twin dashboard for IoT devices"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <header className="mb-6 flex items-center justify-between border-b border-slate-800 pb-4">
            <h1 className="text-xl font-semibold tracking-tight">
              Edge Twin Hub <span className="text-sky-400">Dashboard</span>
            </h1>
            <span className="text-xs text-slate-400">
              Initial skeleton • v0.1.0
            </span>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
