import React, { useState } from "react";
import { FaBars, FaChartBar, FaFolderOpen, FaUsers, FaSignOutAlt, FaTimes } from "react-icons/fa";
import { useNavigate, NavLink } from "react-router-dom";
import pronnaLogo from "../assets/p_svg_cut.svg";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {}
      <button
        onClick={toggleSidebar}
        className="md:hidden fixed top-4 left-4 z-[1100] bg-slate-900 text-white p-3 rounded-full shadow-lg border border-white/20"
      >
        {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
      </button>

      {}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[1000] md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {}
      <div
        className={`
    fixed z-[1050] transition-all duration-300 bg-slate-900
    /* Móvil: Se oculta a la izquierda */
    ${isOpen ? "translate-x-0" : "-translate-x-full"} 
    
    /* Escritorio (md): Siempre visible, sin traslación, ancho fijo */
    md:translate-x-0 md:left-0 md:w-64 md:h-screen md:block
  `}
      >
        {}
        <div className="p-6 border-b border-white/10">
          <div className="flex flex-col items-center gap-2">
            <img src={pronnaLogo} alt="Logo" className="w-14 h-14" />
            <h2 className="text-slate-200 font-bold tracking-tighter text-xl">PRONNA</h2>
          </div>
          <p className="text-slate-400 text-xs">Usuario: Admin</p>
          <p className="text-slate-400 text-xs">Rol: Admin</p>
          <p className="text-slate-400 text-xs">Área: Admin</p>
        </div>

        {}
        <nav className="p-4 space-y-2">
          <SidebarItem to="/reportes" icon={<FaChartBar />} label="Reportes" closeMenu={() => setIsOpen(false)} />
          <SidebarItem to="/expedientes" icon={<FaFolderOpen />} label="Expedientes" closeMenu={() => setIsOpen(false)} />
          <SidebarItem to="/padron" icon={<FaUsers />} label="Padrón" closeMenu={() => setIsOpen(false)} />
        </nav>

        {}
        <div className="mt-auto p-4 border-t border-white/10">
          <button
            onClick={() => navigate("/")}
            className="w-full flex items-center gap-3 p-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
          >
            <FaSignOutAlt />
            <span className="font-medium">Cerrar sesión</span>
          </button>
        </div>
      </div>
    </>
  );
}

function SidebarItem({ to, icon, label, closeMenu }) {
  return (
    <NavLink
      to={to}
      onClick={closeMenu}
      className={({ isActive }) => `
        flex items-center gap-4 px-4 py-3 rounded-xl transition-all
        ${isActive ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-white/5"}
      `}
    >
      <span className="text-lg">{icon}</span>
      <span className="font-medium">{label}</span>
    </NavLink>
  );
}