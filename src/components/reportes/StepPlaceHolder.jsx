import { FaTools } from "react-icons/fa";

export default function StepPlaceholder({ title, stepNumber }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
      <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4 shadow-sm">
        <FaTools size={28} />
      </div>
      <h4 className="text-xl font-bold text-slate-800 mb-2">
        {title}
      </h4>
      <p className="text-slate-500 text-center max-w-sm">
        Esta sección se encuentra actualmente en desarrollo. Pronto podrás capturar los datos correspondientes a esta parte del reporte.
      </p>
    </div>
  );
}