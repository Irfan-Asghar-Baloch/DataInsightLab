import { useRef } from "react";

import {
  ChartNoAxesCombined,
  House,
  LayoutDashboard,
  Upload,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

interface SidebarProps {
  onFileSelect: (file: File) => void;
  activePage: "home" | "dashboard";
  onNavigate: (page: "home" | "dashboard") => void;
  hasData: boolean;
}

function Sidebar({
  onFileSelect,
  activePage,
  onNavigate,
  hasData,
}: SidebarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  console.log("Sidebar State:", { activePage, hasData });
  function openFilePicker() {
    fileInputRef.current?.click();
  }

  const navigationClass =
    "flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium";

  const activeClass = "bg-primary text-white";

  const inactiveClass =
    "text-slate-300 hover:bg-white/10 hover:text-white";

  return (
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col overflow-y-auto bg-sidebar text-white">

      {/* Brand */}
      <div className="flex items-center gap-3 border-b border-white/10 px-5 py-6">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary">
          <ChartNoAxesCombined size={25} />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-tight">
            DataInsightLab
          </h1>

          <p className="text-xs text-slate-400">
            Business Analytics
          </p>
        </div>
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];

          if (file) {
            onFileSelect(file);
          }

          event.target.value = "";
        }}
      />

      {/* Navigation */}
      <nav className="space-y-2 px-3 py-6">

        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-slate-400">
          Workspace
        </p>

        <button
          onClick={() => onNavigate("home")}
          aria-current={
            activePage === "home" ? "page" : undefined
          }
          className={`${navigationClass} ${
            activePage === "home"
              ? activeClass
              : inactiveClass
          }`}
        >
          <House size={20} />
          Home
        </button>

        <button
          disabled={!hasData}
          onClick={() => onNavigate("dashboard")}
          aria-current={
            activePage === "dashboard" ? "page" : undefined
          }
          className={`${navigationClass} ${
            activePage === "dashboard"
              ? activeClass
              : inactiveClass
          }`}
        >
          <LayoutDashboard size={20} />
          Dashboard
        </button>

        <button
          onClick={openFilePicker}
          className={`${navigationClass} ${inactiveClass}`}
        >
          <Upload size={20} />
          Upload Data
        </button>

      </nav>

      {/* Bottom Section */}
      <div className="mt-auto p-4">

        <div className="rounded-2xl border border-white/10 bg-linear-to-br from-blue-500/20 to-emerald-500/10 p-4">

          <Sparkles
            size={25}
            className="mb-4 text-blue-400"
          />

          <h3 className="text-base font-semibold leading-snug">
            Turn your data into insights
          </h3>

          <p className="mt-2 text-xs leading-relaxed text-slate-300">
            Upload your business data and discover
            meaningful performance insights.
          </p>

          <button
            onClick={openFilePicker}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2.5 text-sm font-medium hover:bg-primary-hover"
          >
            Upload Dataset
            <ArrowUpRight size={16} />
          </button>

        </div>

        <p className="mt-5 text-center text-xs text-slate-400">
          DataInsightLab · v1.0
        </p>

      </div>
    </aside>
  );
}

export default Sidebar;