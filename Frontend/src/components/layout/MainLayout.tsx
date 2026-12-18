import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface MainLayoutProps {
  children: ReactNode;
  onFileSelect: (file: File) => void;
  activePage: "home" | "dashboard";
  onNavigate: (page: "home" | "dashboard") => void;
  hasData: boolean;
}

function MainLayout({
  children,
  onFileSelect,
  activePage,
  onNavigate,
  hasData,
}: MainLayoutProps) {
console.log("MainLayout State:", { activePage, hasData });
  return (
    <div className="flex min-h-screen bg-background">

      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar
          onFileSelect={onFileSelect}
          activePage={activePage}
          onNavigate={onNavigate}
          hasData={hasData}
        />
      </div>

      {/* Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">

        <Header />

        {/* Mobile Navigation */}
        <nav className="flex flex-wrap items-center gap-2 border-b border-border bg-white p-4 lg:hidden">

          <button
            onClick={() => onNavigate("home")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              activePage === "home"
                ? "bg-primary text-white"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            Home
          </button>

          <button
            disabled={!hasData}
            onClick={() => onNavigate("dashboard")}
            className={`rounded-lg px-4 py-2 text-sm font-medium ${
              activePage === "dashboard"
                ? "bg-primary text-white"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            Dashboard
          </button>

          <label className="cursor-pointer rounded-lg border border-border px-4 py-2 text-sm font-medium text-primary">
            Upload Data

            <input
              type="file"
              accept=".csv"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];

                if (file) {
                  onFileSelect(file);
                }

                event.target.value = "";
              }}
            />
          </label>

        </nav>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 xl:p-8">
          <div className="mx-auto w-full max-w-[1600px]">
            {children}
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-border px-6 py-4">
          <p className="text-center text-xs text-text-secondary">
            © {new Date().getFullYear()} DataInsightLab.
            Business Data Analytics Platform.
          </p>
        </footer>

      </div>
    </div>
  );
}

export default MainLayout;