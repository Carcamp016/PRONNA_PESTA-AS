import { useState, forwardRef, useImperativeHandle } from 'react';

const SeccionCaracGrales = forwardRef(({ data, setData }, ref) => {
  // Lista de opciones basada en el mockup
  const opcionesAgresion = [
    { id: 'golpes', label: 'GOLPES' },
    { id: 'quemaduras', label: 'QUEMADURAS' },
    { id: 'encierros', label: 'ENCIERROS' },
    { id: 'ataduras', label: 'ATADURAS' },
    { id: 'insultos', label: 'INSULTOS' },
    { id: 'ayuno', label: 'AYUNO' },
    { id: 'abusoSexual', label: 'ABUSO SEXUAL' },
    { id: 'omisionCuidado', label: 'OMISIÓN DE CUIDADO' },
  ];

  // Estado local para los checkboxes y el campo "Otros"
  const [seleccionados, setSeleccionados] = useState(data?.caracteristicasGenerales?.tipos || []);
  const [otroTexto, setOtroTexto] = useState(data?.caracteristicasGenerales?.otro || '');
  const [error, setError] = useState(false);

  // --- MANEJADORES ---
  const handleCheckboxChange = (id) => {
    let nuevasSelecciones;
    if (seleccionados.includes(id)) {
      nuevasSelecciones = seleccionados.filter(item => item !== id);
    } else {
      nuevasSelecciones = [...seleccionados, id];
    }
    
    setSeleccionados(nuevasSelecciones);
    actualizarPadre(nuevasSelecciones, otroTexto);
    if (nuevasSelecciones.length > 0 || otroTexto.trim() !== '') setError(false);
  };

  const handleOtroChange = (e) => {
    const text = e.target.value;
    setOtroTexto(text);
    actualizarPadre(seleccionados, text);
    if (seleccionados.length > 0 || text.trim() !== '') setError(false);
  };

  const actualizarPadre = (tipos, otro) => {
    if (setData) {
      setData(prev => ({
        ...prev,
        caracteristicasGenerales: { tipos, otro }
      }));
    }
  };

  // --- VALIDACIÓN ---
  const validate = () => {
    // Validar que al menos una opción esté marcada o el campo "Otros" tenga texto
    const esValido = seleccionados.length > 0 || otroTexto.trim() !== '';
    setError(!esValido);
    return esValido;
  };

  useImperativeHandle(ref, () => ({
    ejecutarValidacion: () => validate()
  }));

  return (
    <div className="p-2">
      <div className={`rounded-xl border-2 p-6 relative mt-4 ${error ? 'border-red-300 bg-red-50' : 'border-slate-200'}`}>
        {/* Título integrado en el borde */}
        <span className="absolute -top-3 left-6 bg-white px-2 text-xs font-bold text-slate-500 uppercase tracking-widest">
          Características Generales de la Agresión
        </span>

        {/* Cuadrícula de Checkboxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 mt-2">
          {opcionesAgresion.map((opcion) => (
            <label 
              key={opcion.id} 
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  checked={seleccionados.includes(opcion.id)}
                  onChange={() => handleCheckboxChange(opcion.id)}
                  className="w-5 h-5 border-2 border-slate-300 rounded text-slate-800 focus:ring-slate-500 cursor-pointer transition-all"
                />
              </div>
              <span className="text-[11px] font-bold text-slate-600 uppercase group-hover:text-slate-900">
                {opcion.label}
              </span>
            </label>
          ))}
        </div>

        {/* Sección "Otros" */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 border-t pt-6 border-slate-100">
          <label className="text-[11px] font-bold text-slate-400 uppercase whitespace-nowrap">
            Otros (Especifique):
          </label>
          <input
            type="text"
            value={otroTexto}
            onChange={handleOtroChange}
            placeholder="Describa otra característica..."
            className={`w-full p-2 text-sm border-b-2 bg-transparent outline-none transition-all uppercase ${
              error ? 'border-red-400 focus:border-red-600' : 'border-slate-200 focus:border-slate-800'
            }`}
          />
        </div>

        {error && (
          <p className="text-[10px] text-red-500 font-bold mt-4 animate-pulse">
            * DEBE SELECCIONAR AL MENOS UNA CARACTERÍSTICA O ESPECIFICAR EN "OTROS"
          </p>
        )}
      </div>
    </div>
  );
});

export default SeccionCaracGrales;