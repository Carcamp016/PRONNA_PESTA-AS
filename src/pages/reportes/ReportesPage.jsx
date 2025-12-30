import { useState } from "react";
import ReportTable from "./ReportesTable";
import Pagination from "../../components/shared/Pagination";
import TableFilters from "./TableFilters";
import { initialReportes } from "../../data/reportesData";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";

export default function ReportesPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(5);
  const [allReportes, setAllReportes] = useState(initialReportes);

  const filteredReportes = allReportes.filter((reporte) => {
    const busqueda = searchTerm.toLowerCase().trim();
    const coincideNumero = reporte.numero.toLowerCase().includes(busqueda);
    const coincideDescripcion = reporte.descripcion.toLowerCase().includes(busqueda);

    return coincideNumero || coincideDescripcion;
  });

  const indexOfLastItem = currentPage * entriesPerPage;
  const indexOfFirstItem = indexOfLastItem - entriesPerPage;

  const currentItems = filteredReportes.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredReportes.length / entriesPerPage);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <Header title="Reportes" subtitle="Listado de reportes" />
        <button className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all" onClick={() => navigate("/reportes/nuevo")}>
          Nuevo Reporte
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <TableFilters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          entriesPerPage={entriesPerPage}
          setEntriesPerPage={setEntriesPerPage}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />

        <ReportTable
          data={currentItems}
          onEdit={(id) => console.log("Editando", id)}
          onDelete={(id) => confirm("¿Eliminar?")}
          onOpen={(id) => console.log("Viendo", id)}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}