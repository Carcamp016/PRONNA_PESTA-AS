import React, { useState } from "react";
import {
  FaBars,
  FaChartBar,
  FaFolderOpen,
  FaUsers,
  FaSignOutAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Sidebar({ onToggle }) {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();

  const toggleSidebar = () => {
    const newValue = !isOpen;
    setIsOpen(newValue);
    onToggle(newValue);
  };

  const goTo = (path) => navigate(path);

  const logOut = () => navigate("/");

  return (
    <div
      className={`
        fixed left-0 top-0 h-screen bg-slate-900 text-white flex flex-col
        transition-all duration-300 overflow-hidden z-[1000]
        ${isOpen ? "w-64" : "w-16"}
      `}
    >
      {/* 🔹 Sección superior */}
      <div className="flex flex-col items-start p-4">
        <button
          onClick={toggleSidebar}
          className={`
            text-xl mb-4 transition-all duration-300 hover:text-blue-400
            ${isOpen ? "rotate-90" : ""}
          `}
        >
          <FaBars />
        </button>

        {isOpen && (
          <div className="text-sm border-b border-white/20 pb-3 w-full">
            <p>
              <strong>Usuario:</strong> Admin
            </p>
            <p>
              <strong>Rol:</strong> Supervisor
            </p>
            <p>
              <strong>Área:</strong> Control
            </p>
          </div>
        )}
      </div>

      {/* 🔹 Opciones del menú */}
      <ul className="flex-1">
        <SidebarItem
          icon={<FaChartBar />}
          label="Reportes"
          isOpen={isOpen}
          onClick={() => goTo("/reportes")}
        />

        <SidebarItem
          icon={<FaFolderOpen />}
          label="Expedientes"
          isOpen={isOpen}
          onClick={() => goTo("/expedientes")}
        />

        <SidebarItem
          icon={<FaUsers />}
          label="Padrón"
          isOpen={isOpen}
          onClick={() => goTo("/padron")}
        />
      </ul>

      {/* 🔹 Cerrar sesión */}
      <button
        onClick={logOut}
        className="
          mt-auto px-4 py-4 border-t border-white/20 flex items-center gap-3 
          text-red-300 hover:bg-white/10 transition w-full text-left
        "
      >
        <FaSignOutAlt />
        {isOpen && <span>Cerrar sesión</span>}
      </button>
    </div>
  );
}

// 🔹 Item del menú como botón accesible
function SidebarItem({ icon, label, isOpen, onClick }) {
  return (
    <li>
      <button
        onClick={onClick}
        className="
          flex items-center gap-3 px-4 py-3 text-slate-300 cursor-pointer
          hover:bg-white/10 transition w-full text-left
        "
      >
        <span className="text-lg">{icon}</span>
        {isOpen && <span>{label}</span>}
      </button>
    </li>
  );
}
