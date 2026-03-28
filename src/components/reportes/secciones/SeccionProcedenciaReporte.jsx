import { useState, forwardRef, useImperativeHandle } from 'react';

const SeccionProcedenciaReporte = forwardRef(({ data, setData }, ref) => {

  const [procedencia, setProcedencia] = useState(
    data?.procedenciaReporte || ''
  );

  const [error, setError] = useState(false);

  const opciones = [
    'Vecinos',
    'Familiares',
    'Anónimo',
    'Autoreporte',
    'Institución'
  ];

  const handleChange = (value) => {
    setProcedencia(value);
    setError(false);

    if (setData) {
      setData(prev => ({
        ...prev,
        procedenciaReporte: value
      }));
    }
  };

  const validate = () => {
    if (!procedencia) {
      setError(true);
      return false;
    }
    return true;
  };

  useImperativeHandle(ref, () => ({
    ejecutarValidacion: validate
  }));

  return (
    <fieldset className="border border-slate-300 rounded-xl p-5 bg-white shadow-sm">
      
      <legend className="text-[11px] font-black text-slate-500 px-3 uppercase tracking-tighter bg-white border border-slate-300 rounded-full">
        Procedencia del reporte
      </legend>

      <div className="flex flex-wrap gap-6 mt-4">
        {opciones.map((opcion) => (
          <label key={opcion} className="flex items-center gap-2 text-sm cursor-pointer">
            
            <input
              type="radio"
              name="procedencia"
              value={opcion}
              checked={procedencia === opcion}
              onChange={() => handleChange(opcion)}
              className="accent-blue-600"
            />

            <span className={`${error ? 'text-red-500' : ''}`}>
              {opcion.toUpperCase()}
            </span>

          </label>
        ))}
      </div>

      {error && (
        <p className="text-xs text-red-500 mt-3">
          Debes seleccionar una opción
        </p>
      )}

    </fieldset>
  );
});

export default SeccionProcedenciaReporte;