import { useState, forwardRef, useImperativeHandle } from 'react';

const SeccionViaRecepcion = forwardRef(({ data, setData }, ref) => {

  const opciones = [
    'Telefonica',
    'Personal',
    'Email',
    'Red Social'
  ];

  const [vias, setVias] = useState(
    data?.viaRecepcion || []
  );

  const [error, setError] = useState(false);

  const handleChange = (opcion) => {
    let updated;

    if (vias.includes(opcion)) {
      // quitar
      updated = vias.filter(v => v !== opcion);
    } else {
      // agregar
      updated = [...vias, opcion];
    }

    setVias(updated);
    setError(false);

    if (setData) {
      setData(prev => ({
        ...prev,
        viaRecepcion: updated
      }));
    }
  };

  const validate = () => {
    if (vias.length === 0) {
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
        Vía por la que se recibió el reporte
      </legend>

      <div className="flex flex-wrap gap-6 mt-4">
        {opciones.map((opcion) => (
          <label key={opcion} className="flex items-center gap-2 text-sm cursor-pointer">

            <input
              type="checkbox"
              checked={vias.includes(opcion)}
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
          Debes seleccionar al menos una opción
        </p>
      )}

    </fieldset>
  );
});

export default SeccionViaRecepcion;