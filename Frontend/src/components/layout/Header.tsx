import {
  Bell,
  CalendarDays,
  ChevronDown,
} from "lucide-react";

function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-5">

      {/* Welcome section */}
      <div>
        <p className="text-sm font-medium text-muted">
          Good morning, Irfan 👋
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-heading">
          Business Overview
        </h1>

        <p className="mt-2 text-sm text-muted">
          Here's what's happening with your business.
        </p>
      </div>

      {/* Header actions */}
      <div className="flex items-center gap-4">

        {/* Date filter */}
        <button className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium shadow-sm">
          <CalendarDays size={18} className="text-muted" />
          December 2026
          <ChevronDown size={16} className="text-muted" />
        </button>

        {/* Notifications */}
        <button
          aria-label="Notifications"
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm hover:bg-slate-50"
        >
          <Bell size={21} />
        </button>

        {/* User profile */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
            IA
          </div>

          <div className="hidden lg:block">
            <p className="text-sm font-semibold">
              Irfan
            </p>

            <p className="text-xs text-muted">
              Workspace
            </p>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Header;