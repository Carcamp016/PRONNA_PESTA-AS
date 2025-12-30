import React from "react";
import { FaBars } from "react-icons/fa";
import pronnaLogo from "../assets/p_svg_cut.svg";


export default function MainHeader({ onOpenSidebar }) {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-slate-900 text-white flex items-center px-4 z-[1000] border-b border-white/10 shadow-md">
      {}
      <button
        onClick={onOpenSidebar}
        className="p-2 hover:bg-white/10 rounded-lg md:hidden transition-colors"
      >
        <FaBars size={20} />
      </button>

      {}
      <div className="flex items-center gap-3 ml-3 md:ml-0">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold">
          <img src={pronnaLogo} alt="Logo" className="w-6 h-6" />
        </div>
        <h1 className="text-lg font-semibold tracking-tight">
          PRONNA
        </h1>
      </div>
    </header>
  );
}