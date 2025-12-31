import React from "react";
import { FaEdit, FaTrash, FaEye, FaExclamationTriangle } from "react-icons/fa";
import DataTable from "../../components/shared/DataTable";

export default function ReportTable({ data, isLoading, onEdit, onDelete, onOpen }) {
  const headers = ["Núm. Reporte", "Fecha", "Descripción", "Estado", "Acciones"];

  if (isLoading) {
    return <div className="p-10 text-center text-slate-500">Cargando reportes...</div>;
  }

  return (
    <DataTable headers={headers}>
      {data.length > 0 ? (
        data.map((item) => (
          <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
            <td className="p-4 text-sm font-bold text-slate-700">{item.numero}</td>
            <td className="p-4 text-sm text-slate-600 whitespace-nowrap">{item.fecha}</td>
            <td className="p-4 text-sm text-slate-600">
              <div className="max-w-[200px] md:max-w-xs truncate" title={item.descripcion}>
                {item.descripcion || <span className="italic text-slate-400">Sin descripción</span>}
              </div>
            </td>
            <td className="p-4">
              <StatusBadge status={item.estatus || item.estado} />
            </td>
            <td className="p-4">
              <div className="flex items-center justify-center gap-1">
                <button 
                    onClick={() => onOpen(item.id)} 
                    className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" 
                    title="Ver detalle"
                >
                  <FaEye />
                </button>
                <button 
                    onClick={() => onEdit(item.id)} 
                    className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all" 
                    title="Editar / Continuar"
                >
                  <FaEdit />
                </button>
                <button 
                    onClick={() => onDelete(item.id)} 
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all" 
                    title="Eliminar"
                >
                  <FaTrash />
                </button>
              </div>
            </td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan={headers.length} className="p-10 text-center text-slate-400">
            <div className="flex flex-col items-center gap-2">
                <FaExclamationTriangle className="text-2xl opacity-20"/>
                <span>No se encontraron reportes que coincidan con la búsqueda.</span>
            </div>
          </td>
        </tr>
      )}
    </DataTable>
  );
}

function StatusBadge({ status }) {
  const normalizedStatus = status ? status.toUpperCase() : "DESCONOCIDO";

  const styles = {
    NUEVO: "bg-blue-100 text-blue-700 border-blue-200",
    INCOMPLETO: "bg-amber-100 text-amber-700 border-amber-200",
    COMPLETO: "bg-green-100 text-green-700 border-green-200",
    
    PENDIENTE: "bg-gray-100 text-gray-700 border-gray-200",
    CANCELADO: "bg-red-100 text-red-700 border-red-200",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-[10px] uppercase font-bold border tracking-wide ${styles[normalizedStatus] || "bg-slate-100 text-slate-500"}`}>
      {status || "Sin Estado"}
    </span>
  );
}