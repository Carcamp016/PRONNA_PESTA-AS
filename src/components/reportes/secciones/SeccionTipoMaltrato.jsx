import { useState, forwardRef, useImperativeHandle } from 'react';

const SeccionTipoMaltrato = forwardRef(({ data, setData }, ref) => {
  // Inicializamos con el valor que venga de formData o vacío
  const [seleccion, setSeleccion] = useState(data?.tipoMaltrato || '');
  const [error, setError] = useState('');

  const opciones = [
    { id: 'leve', label: 'LEVE', color: 'bg-yellow-50 border-yellow-200 text-yellow-700' },
    { id: 'fuerte', label: 'FUERTE', color: 'bg-orange-50 border-orange-200 text-orange-700' },
    { id: 'grave', label: 'GRAVE', color: 'bg-red-50 border-red-200 text-red-700' }
  ];

  const handleSelect = (id) => {
    setSeleccion(id);
    setError('');
    if (setData) {
      setData(prev => ({ ...prev, tipoMaltrato: id }));
    }
  };

  const validate = () => {
    if (!seleccion) {
      setError('Debe seleccionar un nivel de jerarquía para el maltrato');
      return false;
    }
    setError('');
    return true;
  };

  useImperativeHandle(ref, () => ({
    ejecutarValidacion: () => validate()
  }));

  return (
    <div className="p-2">
      <h3 className="text-lg font-bold text-slate-700 mb-6 border-b pb-2">
        4. Jerarquizar tipo de maltrato
      </h3>

      <div className={`p-8 rounded-xl border-2 transition-all ${error ? 'border-red-200 bg-red-50' : 'border-slate-100 bg-white'}`}>
        <div className="flex flex-col md:flex-row justify-center items-center gap-6">
          {opciones.map((opcion) => (
            <button
              key={opcion.id}
              onClick={() => handleSelect(opcion.id)}
              className={`
                group relative flex items-center justify-center gap-3 px-8 py-4 rounded-xl border-2 transition-all duration-200 w-full md:w-48
                ${seleccion === opcion.id 
                  ? `${opcion.color} shadow-md scale-105 ring-2 ring-offset-2 ring-slate-200` 
                  : 'border-slate-200 bg-white text-slate-400 hover:border-slate-300 hover:bg-slate-50'
                }
              `}
            >
              {/* Círculo indicador tipo Radio */}
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${seleccion === opcion.id ? 'border-current' : 'border-slate-300'}`}>
                {seleccion === opcion.id && <div className="w-2.5 h-2.5 rounded-full bg-current" />}
              </div>
              
              <span className="font-black tracking-widest text-sm uppercase">
                {opcion.label}
              </span>
            </button>
          ))}
        </div>

        {error && (
          <p className="text-red-500 text-center mt-6 text-sm font-bold animate-bounce">
            {error}
          </p>
        )}
      </div>

      <p className="mt-8 text-slate-400 text-xs italic text-center">
        Seleccione el nivel de gravedad que mejor describa la situación del reporte actual.
      </p>
    </div>
  );
});

export default SeccionTipoMaltrato;