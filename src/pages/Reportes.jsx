import { useState } from "react";
import Header from "../components/Header";
import ReportForm from "../components/Reportform";
import Sidebar from "../components/Sidebar";

export default function Reportes() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex">
      <Sidebar onToggle={setSidebarOpen} />
      <div
        className={`
          flex-1 transition-all duration-300 
          ${sidebarOpen ? "ml-64" : "ml-16"}
        `}
      >
        <Header />
        <div className="p-6">
          <ReportForm />
        </div>
      </div>
    </div>
  );
}
