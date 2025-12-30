import React from "react";
import { FaEdit, FaTrash, FaEye } from "react-icons/fa";
import DataTable from "../../components/shared/DataTable";

export default function ReportTable({ data, onEdit, onDelete, onOpen }) {
  const headers = ["Núm. Reporte", "Fecha", "Descripción", "Estado", "Acciones"];

  return (
    <DataTable headers={headers}>
      {data.length > 0 ? (
        data.map((item) => (
          <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
            <td className="p-4 text-sm font-bold text-slate-700">{item.numero}</td>
            <td className="p-4 text-sm text-slate-600">{item.fecha}</td>
            <td className="p-4 text-sm text-slate-600">
              <div className="max-w-[200px] md:max-w-xs truncate" title={item.descripcion}>
                {item.descripcion}
              </div>
            </td>
            <td className="p-4">
              <StatusBadge status={item.estado} />
            </td>
            <td className="p-4">
              <div className="flex items-center justify-center gap-1">
                <button onClick={() => onOpen(item.id)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="Ver detalle">
                  <FaEye />
                </button>
                <button onClick={() => onEdit(item.id)} className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all" title="Editar">
                  <FaEdit />
                </button>
                <button onClick={() => onDelete(item.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all" title="Eliminar">
                  <FaTrash />
                </button>
              </div>
            </td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan={headers.length} className="p-10 text-center text-slate-400">
            No se encontraron reportes que coincidan con la búsqueda.
          </td>
        </tr>
      )}
    </DataTable>
  );
}


function StatusBadge({ status }) {
  const styles = {
    Pendiente: "bg-amber-100 text-amber-700 border-amber-200",
    Completado: "bg-green-100 text-green-700 border-green-200",
    Cancelado: "bg-red-100 text-red-700 border-red-200",
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${styles[status] || "bg-slate-100 text-slate-600"}`}>
      {status}
    </span>
  );
}