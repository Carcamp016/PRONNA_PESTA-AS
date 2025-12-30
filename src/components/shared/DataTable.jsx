export default function DataTable({ headers, children }) {
  return (
    <div className="overflow-x-auto w-full">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            {headers.map((header, idx) => (
              <th key={idx} className="p-4 text-xs font-bold text-slate-700 uppercase tracking-wider">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 italic">
          {children}
        </tbody>
      </table>
    </div>
  );
}