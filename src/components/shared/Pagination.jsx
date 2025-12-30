import React from "react";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  return (
    <div className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-slate-100 bg-slate-50/30">
      <p className="text-sm text-slate-500 text-center md:text-left">
        Página <span className="font-semibold text-slate-700">{currentPage}</span> de{" "}
        <span className="font-semibold text-slate-700">{totalPages}</span>
      </p>

      <div className="flex items-center justify-center gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-600 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          Anterior
        </button>
        
        {}
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i + 1}
            onClick={() => onPageChange(i + 1)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              currentPage === i + 1
                ? "bg-blue-600 text-white shadow-md shadow-blue-100"
                : "border border-slate-300 text-slate-600 hover:bg-white"
            }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-600 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}