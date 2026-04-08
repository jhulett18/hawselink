"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#0F2B46] flex items-center justify-center">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#14B8A6"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2L12 8" />
                <path d="M8 6L16 6" />
                <path d="M6 8C6 8 4 14 4 18C4 20 6 22 12 22C18 22 20 20 20 18C20 14 18 8 18 8" />
              </svg>
            </div>
            <span className="text-lg font-bold text-[#0F2B46] tracking-tight">
              Hawselink
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/#how-it-works"
              className="text-sm font-medium text-slate-600 hover:text-[#0F2B46] transition-colors"
            >
              How It Works
            </Link>
            <Link
              href="/dashboard"
              className="text-sm font-medium text-slate-600 hover:text-[#0F2B46] transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/builder"
              className="inline-flex items-center px-4 py-2 text-sm font-semibold text-white bg-[#14B8A6] rounded-lg hover:bg-[#0d9488] transition-colors"
            >
              Build a Quiz — Free
            </Link>
          </nav>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-50"
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M6 6L18 18M6 18L18 6" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-slate-100 pt-4 flex flex-col gap-3">
            <Link
              href="/#how-it-works"
              className="text-sm font-medium text-slate-600 hover:text-[#0F2B46] px-2 py-1"
              onClick={() => setMobileOpen(false)}
            >
              How It Works
            </Link>
            <Link
              href="/dashboard"
              className="text-sm font-medium text-slate-600 hover:text-[#0F2B46] px-2 py-1"
              onClick={() => setMobileOpen(false)}
            >
              Dashboard
            </Link>
            <Link
              href="/builder"
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#14B8A6] rounded-lg"
              onClick={() => setMobileOpen(false)}
            >
              Build a Quiz — Free
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
