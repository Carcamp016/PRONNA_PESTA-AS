import { useState, forwardRef, useImperativeHandle } from 'react';

const SeccionObservaciones = forwardRef(({ data, setData }, ref) => {

  const [observaciones, setObservaciones] = useState(
    data?.observaciones || ''
  );

  const [error, setError] = useState(false);

  const handleChange = (e) => {
    const value = e.target.value;
    setObservaciones(value);
    setError(false);

    if (setData) {
      setData(prev => ({
        ...prev,
        observaciones: value
      }));
    }
  };

  // 🔹 Puedes ajustar esta lógica según tu regla de negocio
  const validate = () => {
    // Ejemplo: opcional → siempre válido
    return true;

    // Si quisieras hacerlo obligatorio:
    // if (!observaciones.trim()) {
    //   setError(true);
    //   return false;
    // }
    // return true;
  };

  useImperativeHandle(ref, () => ({
    ejecutarValidacion: validate
  }));

  return (
    <fieldset className="border border-slate-300 rounded-xl p-5 bg-white shadow-sm">

      <legend className="text-[11px] font-black text-slate-500 px-3 uppercase tracking-tighter bg-white border border-slate-300 rounded-full">
        Observaciones
      </legend>

      <div className="mt-4">
        <textarea
          value={observaciones}
          onChange={handleChange}
          rows={10}
          placeholder="Escribe aquí cualquier información adicional relevante..."
          className={`w-full p-3 text-sm border rounded-lg outline-none resize-none ${
            error ? 'border-red-500 bg-red-50' : 'border-slate-300'
          }`}
        />
      </div>

      {error && (
        <p className="text-xs text-red-500 mt-2">
          Este campo es requerido
        </p>
      )}

    </fieldset>
  );
});

export default SeccionObservaciones;