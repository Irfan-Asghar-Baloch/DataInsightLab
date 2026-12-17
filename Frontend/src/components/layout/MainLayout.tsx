import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface MainLayoutProps {
  children: ReactNode;
  onFileSelect: (file: File) => void;
}

function MainLayout({
  children,
  onFileSelect,
}: MainLayoutProps) {
  return (
    <div className="flex min-h-screen bg-background">

      <Sidebar onFileSelect={onFileSelect} />

      <main className="min-w-0 flex-1 p-8">
        <Header />

        <div className="mt-8">
          {children}
        </div>
      </main>

    </div>
  );
}

export default MainLayout;