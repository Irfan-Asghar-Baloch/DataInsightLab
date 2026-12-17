
import { useRef } from "react";
import {
  ChartNoAxesCombined,
  LayoutDashboard,
  Upload,
  ChartColumn,
  FileText,
  Database,
  Settings,
  Sparkles,
  ArrowRight,
} from "lucide-react";

interface SidebarProps {
  onFileSelect: (file: File) => void;
}

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Upload Data", icon: Upload },
  { name: "Analytics", icon: ChartColumn },
  { name: "Reports", icon: FileText },
  { name: "Data Sources", icon: Database },
  { name: "Settings", icon: Settings },
];

function Sidebar({ onFileSelect }: SidebarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  function openFilePicker() {
    fileInputRef.current?.click();
  }

  return (
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col overflow-y-auto border-r border-slate-200 bg-white p-4">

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

      {/* Brand */}
      <div className="flex items-center gap-3 px-2 py-4">
        <ChartNoAxesCombined
          size={36}
          className="shrink-0 text-indigo-500"
        />

        <div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900">
            DataInsightLab
          </h1>

          <p className="text-[11px] text-slate-500">
            Business Analytics Platform
          </p>
        </div>
      </div>

      <div className="my-4 border-t border-slate-100" />

      {/* Navigation */}
      <nav className="space-y-2">
        {menuItems.map((item, index) => (
          <button
            key={item.name}
            type="button"
            onClick={() => {
              if (item.name === "Upload Data") {
                openFilePicker();
              }
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-medium transition-colors ${
              index === 0
                ? "bg-indigo-50 text-indigo-600"
                : "text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
            }`}
          >
            <item.icon size={20} />
            {item.name}
          </button>
        ))}
      </nav>

      {/* Upload card */}
      <div className="mt-auto pt-8">
        <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-indigo-50 to-violet-100 p-5">

          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
            <Sparkles size={22} />
          </div>

          <h2 className="text-xl font-bold leading-tight text-slate-900">
            Turn Your Data into Insights
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Upload data, analyze performance, and make
            better business decisions.
          </p>

          <button
            type="button"
            onClick={openFilePicker}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-3 py-3 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Upload New Data
            <ArrowRight size={17} />
          </button>

        </div>
      </div>

    </aside>
  );
}

export default Sidebar;
