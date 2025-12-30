import { FaSearch } from "react-icons/fa";

export default function TableFilters({ 
  searchTerm, 
  setSearchTerm, 
  entriesPerPage, 
  setEntriesPerPage,
  currentPage,
  setCurrentPage 
}) {
  return (
    <div className="p-4 flex flex-col md:flex-row justify-between gap-4 border-b border-slate-100 bg-white">
      <div className="flex items-center gap-2 text-sm text-slate-600 font-medium">
        <span>Mostrar</span>
        <select 
          className="border border-slate-300 rounded-lg p-1.5 outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
          value={entriesPerPage}
          onChange={(e) => {
            setEntriesPerPage(Number(e.target.value));
            setCurrentPage(1);   
          }}
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
        </select>
        <span>registros</span>
      </div>

      <div className="relative">
        <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input 
          type="text"
          className="pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl w-full md:w-80 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
          placeholder="Buscar reporte..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
}