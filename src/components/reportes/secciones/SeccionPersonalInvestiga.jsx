import { useState, forwardRef, useImperativeHandle } from 'react';

const SeccionPersonalInvestiga = forwardRef(({ data, setData }, ref) => {

  const defaultData = {
    nombreRecibe: '',
    fechaInicio: '',
    menorInterno: '',
    nombreInvestiga: ''
  };

  const [form, setForm] = useState({
    ...defaultData,
    ...data?.investigacion
  });

  const [errors, setErrors] = useState({});

  const updateData = (updated) => {
    setForm(updated);

    if (setData) {
      setData(prev => ({
        ...prev,
        investigacion: updated
      }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    updateData({ ...form, [name]: value });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.nombreRecibe?.trim()) {
      newErrors.nombreRecibe = "Requerido";
    }

    if (!form.fechaInicio) {
      newErrors.fechaInicio = "Requerido";
    }

    if (!form.nombreInvestiga?.trim()) {
      newErrors.nombreInvestiga = "Requerido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useImperativeHandle(ref, () => ({
    ejecutarValidacion: validate
  }));

  return (
    <fieldset className="border border-slate-300 rounded-xl p-5 bg-white shadow-sm">

      <legend className="text-[11px] font-black text-slate-500 px-3 uppercase tracking-tighter bg-white border border-slate-300 rounded-full">
        Datos de quien realiza la investigación
      </legend>

      <div className="flex flex-col gap-6 mt-4">

        {/* Nombre quien recibe */}
        <div className="flex flex-col">
          <label className="text-xs font-bold text-slate-500 mb-1 uppercase">
            * Nombre de quién recibió el reporte
          </label>
          <input
            name="nombreRecibe"
            value={form.nombreRecibe}
            onChange={handleChange}
            className={`p-2 text-sm border rounded-lg uppercase ${
              errors.nombreRecibe ? 'border-red-500' : 'border-slate-300'
            }`}
          />
        </div>

        {/* Fecha */}
        <div className="flex flex-col w-60">
          <label className="text-xs font-bold text-slate-500 mb-1 uppercase">
            * Fecha de inicio de la investigación
          </label>
          <input
            type="date"
            name="fechaInicio"
            value={form.fechaInicio}
            onChange={handleChange}
            className={`p-2 text-sm border rounded-lg ${
              errors.fechaInicio ? 'border-red-500' : 'border-slate-300'
            }`}
          />
        </div>

        {/* Menor interno */}
        <div className="flex flex-col">
          <label className="text-xs font-bold text-slate-500 mb-1 uppercase">
            ¿El (los) menor(es) quedó(aron) interno(s) en el CAS?
          </label>
          <select
            name="menorInterno"
            value={form.menorInterno}
            onChange={handleChange}
            className="p-2 text-sm border border-slate-300 rounded-lg bg-slate-50"
          >
            <option value="">Seleccionar</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        {/* Nombre quien investiga */}
        <div className="flex flex-col">
          <label className="text-xs font-bold text-slate-500 mb-1 uppercase">
            * Nombre de quién realiza la investigación
          </label>
          <input
            name="nombreInvestiga"
            value={form.nombreInvestiga}
            onChange={handleChange}
            className={`p-2 text-sm border rounded-lg uppercase ${
              errors.nombreInvestiga ? 'border-red-500' : 'border-slate-300'
            }`}
          />
        </div>

      </div>

    </fieldset>
  );
});

export default SeccionPersonalInvestiga;