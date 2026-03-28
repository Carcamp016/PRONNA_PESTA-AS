import { useState, forwardRef, useImperativeHandle } from 'react';
import { FaPhoneAlt } from 'react-icons/fa';

const SeccionPersonaReporta = forwardRef(({ data, setData }, ref) => {

  // 🔹 Objeto base con estructura completa
  const defaultPersona = {
    curp: '',
    primerApellido: '',
    segundoApellido: '',
    nombres: '',
    telefono: '',
    ocupacion: '',
    parentesco: '',
    domicilio: {
      municipio: 'Colima',
      localidad: 'Colima',
      colonia: 'Centro',
      calle: '',
      numInt: '',
      numExt: '',
      cp: ''
    }
  };

  // 🔹 Merge seguro (evita undefined en domicilio)
  const [persona, setPersona] = useState({
    ...defaultPersona,
    ...data?.personaQueReporta,
    domicilio: {
      ...defaultPersona.domicilio,
      ...data?.personaQueReporta?.domicilio
    }
  });

  const [errors, setErrors] = useState({});

  const updateData = (updated) => {
    setPersona(updated);
    if (setData) {
      setData(prev => ({
        ...prev,
        personaQueReporta: updated
      }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...persona, [name]: value };
    updateData(updated);
  };

  const handleChangeDomicilio = (e) => {
    const { name, value } = e.target;
    const updated = {
      ...persona,
      domicilio: {
        ...persona.domicilio,
        [name]: value
      }
    };
    updateData(updated);
  };

  const validate = () => {
    const newErrors = {};

    if (!persona.curp?.trim()) newErrors.curp = "Requerido";
    if (!persona.primerApellido?.trim()) newErrors.primerApellido = "Requerido";
    if (!persona.nombres?.trim()) newErrors.nombres = "Requerido";
    if (!persona.telefono?.trim()) newErrors.telefono = "Requerido";
    if (!persona.ocupacion?.trim()) newErrors.ocupacion = "Requerido";
    if (!persona.parentesco?.trim()) newErrors.parentesco = "Requerido";

    if (!persona.domicilio?.calle?.trim()) newErrors.calle = "Requerido";
    if (!persona.domicilio?.numExt?.trim()) newErrors.numExt = "Requerido";
    if (!persona.domicilio?.cp?.trim()) newErrors.cp = "Requerido";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useImperativeHandle(ref, () => ({
    ejecutarValidacion: validate
  }));

  return (
    <div className="flex flex-col gap-y-8 p-2">

      {/* SECCIÓN: NOMBRE */}
      <fieldset className="border border-slate-300 rounded-xl p-5 bg-white shadow-sm">
        <legend className="text-[11px] font-black text-slate-500 px-3 uppercase tracking-tighter bg-white border border-slate-300 rounded-full">
          Nombre de quien reporta
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-2">
          <input name="curp" value={persona.curp} onChange={handleChange} placeholder="CURP"
            className={`p-2 text-sm border rounded-lg uppercase ${errors.curp ? 'border-red-500 bg-red-50' : 'border-slate-300'}`} />

          <input name="primerApellido" value={persona.primerApellido} onChange={handleChange} placeholder="Primer Apellido"
            className={`p-2 text-sm border rounded-lg uppercase ${errors.primerApellido ? 'border-red-500' : 'border-slate-300'}`} />

          <input name="segundoApellido" value={persona.segundoApellido} onChange={handleChange} placeholder="Segundo Apellido"
            className="p-2 text-sm border border-slate-300 rounded-lg uppercase" />

          <input name="nombres" value={persona.nombres} onChange={handleChange} placeholder="Nombre(s)"
            className={`p-2 text-sm border rounded-lg uppercase ${errors.nombres ? 'border-red-500' : 'border-slate-300'}`} />

          <input name="telefono" value={persona.telefono} onChange={handleChange} placeholder="Teléfono"
            className={`p-2 text-sm border rounded-lg ${errors.telefono ? 'border-red-500' : 'border-slate-300'}`} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
          <input name="ocupacion" value={persona.ocupacion} onChange={handleChange} placeholder="Ocupación"
            className={`p-2 text-sm border rounded-lg uppercase ${errors.ocupacion ? 'border-red-500' : 'border-slate-300'}`} />

          <input name="parentesco" value={persona.parentesco} onChange={handleChange} placeholder="Parentesco"
            className={`p-2 text-sm border rounded-lg uppercase ${errors.parentesco ? 'border-red-500' : 'border-slate-300'}`} />
        </div>
      </fieldset>

      {/* SECCIÓN: DOMICILIO */}
      <fieldset className="border border-slate-300 rounded-xl p-5 bg-white shadow-sm">
        <legend className="text-[11px] font-black text-slate-500 px-3 uppercase tracking-tighter bg-white border border-slate-300 rounded-full">
          Domicilio
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
          <select name="municipio" value={persona.domicilio.municipio} onChange={handleChangeDomicilio}
            className="p-2 text-sm border rounded-lg bg-slate-50">
            <option value="Colima">Colima</option>
            <option value="Villa de Álvarez">Villa de Álvarez</option>
          </select>

          <select name="localidad" value={persona.domicilio.localidad} onChange={handleChangeDomicilio}
            className="p-2 text-sm border rounded-lg bg-slate-50">
            <option value="Colima">Colima</option>
          </select>

          <select name="colonia" value={persona.domicilio.colonia} onChange={handleChangeDomicilio}
            className="p-2 text-sm border rounded-lg bg-slate-50">
            <option value="Centro">Centro</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-6">
          <input name="calle" value={persona.domicilio.calle} onChange={handleChangeDomicilio} placeholder="Calle"
            className={`md:col-span-6 p-2 text-sm border rounded-lg uppercase ${errors.calle ? 'border-red-500' : 'border-slate-300'}`} />

          <input name="numInt" value={persona.domicilio.numInt} onChange={handleChangeDomicilio} placeholder="Num Int"
            className="md:col-span-2 p-2 text-sm border rounded-lg text-center" />

          <input name="numExt" value={persona.domicilio.numExt} onChange={handleChangeDomicilio} placeholder="Num Ext"
            className={`md:col-span-2 p-2 text-sm border rounded-lg text-center ${errors.numExt ? 'border-red-500' : 'border-slate-300'}`} />

          <input name="cp" value={persona.domicilio.cp} onChange={handleChangeDomicilio} placeholder="CP"
            className={`md:col-span-2 p-2 text-sm border rounded-lg text-center ${errors.cp ? 'border-red-500' : 'border-slate-300'}`} />
        </div>
      </fieldset>

    </div>
  );
});

export default SeccionPersonaReporta;