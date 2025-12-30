import React, { useState } from "react";
import MainHeader from "../components/MainHeader";
import Sidebar from "../components/Sidebar";

export default function MainLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        {}
        <div className="md:hidden">
          <MainHeader onOpenSidebar={() => setIsSidebarOpen(true)} />
        </div>

        {}
        <main className={`
          flex-1 p-4 md:p-6 transition-all duration-300
          pt-20 md:pt-6 
          md:ml-64
        `}>
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}