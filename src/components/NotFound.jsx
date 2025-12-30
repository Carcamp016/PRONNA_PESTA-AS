import { Route, useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
      {}
      <div className="text-9xl font-extrabold text-slate-200 absolute select-none">
        404
      </div>
      
      <div className="z-10">
        <h1 className="text-4xl font-bold text-slate-800 mb-2">
          ¡Ups! Página no encontrada
        </h1>
        <p className="text-slate-600 mb-8 max-w-md">
          Lo sentimos, la página que estás buscando no existe o ha sido movida a otra ubicación.
        </p>
        
        <button
          onClick={() => navigate(-1)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg active:scale-95"
        >
          Regresar
        </button>
      </div>
    </div>
  );
}