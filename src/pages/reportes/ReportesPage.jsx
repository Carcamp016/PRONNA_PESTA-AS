import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import ReportTable from "./ReportesTable";
import Pagination from "../../components/shared/Pagination";
import TableFilters from "./TableFilters";
import { initialReportes } from "../../data/reportesData"; 
import Header from "../../components/Header";

export default function ReportesPage() {
  const navigate = useNavigate();
  
  const [allReportes, setAllReportes] = useState([]);
  const [isLoading, setIsLoading] = useState(true); 

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(5);

  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
        setAllReportes(initialReportes); 
        setIsLoading(false);
    }, 600);
  }, []);

  const filteredReportes = useMemo(() => {
    if (!searchTerm) return allReportes;

    const busqueda = searchTerm.toLowerCase().trim();
    return allReportes.filter((reporte) => {
      const coincideNumero = reporte.numero?.toString().toLowerCase().includes(busqueda);
      const coincideDescripcion = reporte.descripcion?.toLowerCase().includes(busqueda);
      return coincideNumero || coincideDescripcion;
    });
  }, [allReportes, searchTerm]);

  const indexOfLastItem = currentPage * entriesPerPage;
  const indexOfFirstItem = indexOfLastItem - entriesPerPage;
  const currentItems = filteredReportes.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredReportes.length / entriesPerPage);

  const handleEdit = (id) => {
    navigate(`/reportes/editar/${id}`);
  };

  const handleCreate = () => {
    navigate("/reportes/nuevo");
  };

  const handleDelete = (id) => {
    if (window.confirm("¿Estás seguro de eliminar este reporte?")) {
        setAllReportes(prev => prev.filter(r => r.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <Header title="Reportes" subtitle="Listado de reportes registrados" />
        <button 
            className="bg-slate-800 text-white px-5 py-2.5 rounded-xl font-bold shadow-lg hover:bg-slate-900 transition-all flex items-center gap-2" 
            onClick={handleCreate}
        >
          <span>+</span> Nuevo Reporte
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <TableFilters
          searchTerm={searchTerm}
          setSearchTerm={(val) => {
            setSearchTerm(val);
            setCurrentPage(1); 
          }}
          entriesPerPage={entriesPerPage}
          setEntriesPerPage={(val) => {
            setEntriesPerPage(val);
            setCurrentPage(1); 
          }}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />

        <ReportTable
          data={currentItems}
          isLoading={isLoading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onOpen={(id) => alert("Ver detalle modal", id)}
        />

        {!isLoading && (
            <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            />
        )}
      </div>
    </div>
  );
}