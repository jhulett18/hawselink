import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0F2B46] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#14B8A6]/20 flex items-center justify-center">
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
              <span className="text-lg font-bold tracking-tight">Hawselink</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Interactive lead-capture quizzes for coaches, consultants, wellness
              pros, and service businesses. Qualify prospects before the first
              conversation.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
              Product
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/builder" className="text-sm text-slate-300 hover:text-white transition-colors">
                  Quiz Builder
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-sm text-slate-300 hover:text-white transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="text-sm text-slate-300 hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">
              Company
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-slate-300 hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-300 hover:text-white transition-colors">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-300 hover:text-white transition-colors">
                  Terms
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700/50 mt-10 pt-8 text-center">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Hawselink. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
