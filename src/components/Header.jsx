import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Header({ title, subtitle }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 px-2 border-b border-slate-200 mb-6">
      <div className="flex items-center gap-3">
        
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-800">
            {title}
          </h2>
          <p className="text-sm text-slate-500">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}