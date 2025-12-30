import { forwardRef, useState, useImperativeHandle } from 'react';
import { FaPlus, FaTrash, FaUser } from 'react-icons/fa';

const SeccionMenor = forwardRef(({ data, setData }, ref) => {
  const initialMenorState = {
    curp: '',
    primerApellido: '',
    segundoApellido: '',
    nombres: '',
    edad: '',
    sexo: ''
  };

  const [menores, setMenores] = useState(data?.menores?.length > 0 ? data.menores : [initialMenorState]);
  const [domicilio, setDomicilio] = useState(data?.domicilio || {
    municipio: '', localidad: '', colonia: '', calle: '', numExt: '', cp: ''
  });

  const [errors, setErrors] = useState({});

  const handleAddMenor = () => {
    setMenores([...menores, initialMenorState]);
  };

  const handleRemoveMenor = (index) => {
    if (menores.length === 1) return;
    const nuevosMenores = menores.filter((_, i) => i !== index);
    setMenores(nuevosMenores);
    if (setData) setData(prev => ({ ...prev, menores: nuevosMenores }));
  };

  const handleChangeMenor = (index, e) => {
    const { name, value } = e.target;
    const nuevosMenores = [...menores];
    nuevosMenores[index] = { ...nuevosMenores[index], [name]: value };
    setMenores(nuevosMenores);

    if (errors[`menor_${index}_${name}`]) {
      const newErrors = { ...errors };
      delete newErrors[`menor_${index}_${name}`];
      setErrors(newErrors);
    }

    if (setData) setData(prev => ({ ...prev, menores: nuevosMenores }));
  };

  const handleChangeDomicilio = (e) => {
    const { name, value } = e.target;
    const newDom = { ...domicilio, [name]: value };
    setDomicilio(newDom);
    if (setData) setData(prev => ({ ...prev, domicilio: newDom }));
  };

  const validate = () => {
    const newErrors = {};
    const curpRegex = /^[A-Z]{1}[AEIOU]{1}[A-Z]{2}[0-9]{2}(0[1-9]|1[0-2])(0[1-9]|1[0-9]|2[0-9]|3[0-1])[HM]{1}(AS|BC|BS|CC|CL|CM|CS|CH|DF|DG|GT|GR|HG|JC|MC|MN|MS|NT|NL|OC|PL|QT|QR|SP|SL|SR|TC|TS|TL|VZ|YN|ZS|NE)[B-DF-HJ-NP-TV-Z]{3}[0-9A-Z]{1}[0-9]{1}$/;

    menores.forEach((menor, index) => {
      if (!menor.nombres.trim()) newErrors[`menor_${index}_nombres`] = "Requerido";
      if (!menor.primerApellido.trim()) newErrors[`menor_${index}_primerApellido`] = "Requerido";
      if (!menor.edad) newErrors[`menor_${index}_edad`] = "Requerido";
      if (!menor.sexo) newErrors[`menor_${index}_sexo`] = "Requerido";

      if (menor.curp && !curpRegex.test(menor.curp.toUpperCase())) {
        newErrors[`menor_${index}_curp`] = "CURP inválida";
      }
    });

    if (!domicilio.calle?.trim()) newErrors.calle = "Requerido";
    if (!domicilio.numExt?.trim()) newErrors.numExt = "Requerido";
    if (!domicilio.colonia?.trim()) newErrors.colonia = "Requerido";
    if (!domicilio.municipio?.trim()) newErrors.municipio = "Requerido";
    if (!domicilio.localidad?.trim()) newErrors.localidad = "Requerido";

    if (!domicilio.cp) {
      newErrors.cp = "Requerido";
    } else if (domicilio.cp.toString().length !== 5) {
      newErrors.cp = "CP inválido";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useImperativeHandle(ref, () => ({
    ejecutarValidacion: () => {
      return validate();
    }
  }));

  return (
    <div className="p-2">
      <div className="flex justify-between items-center mb-4 border-b pb-2">
        <h3 className="text-lg font-bold text-slate-700 flex items-center gap-2">
          Datos de los Menores
        </h3>
        <button
          type="button"
          onClick={handleAddMenor}
          className="bg-slate-700 hover:bg-slate-800 text-white text-sm px-3 py-1.5 rounded-lg flex items-center gap-2 transition-all shadow-sm"
        >
          <FaPlus size={12} /> Agregar otro menor
        </button>
      </div>

      <div className="max-h-[350px] overflow-y-auto pr-2 mb-6 custom-scrollbar">
        {menores.map((menor, index) => (
          <div key={index} className="mb-4 bg-slate-50 p-3 rounded-xl border border-slate-200 relative group">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                <FaUser size={10} /> Menor #{index + 1}
              </span>
              {menores.length > 1 && (
                <button
                  onClick={() => handleRemoveMenor(index)}
                  className="text-red-400 hover:text-red-600 text-xs flex items-center gap-1 transition-colors"
                >
                  <FaTrash size={10} /> Eliminar fila
                </button>
              )}
            </div>

            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-12 md:col-span-3">
                <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">CURP *</label>
                <input
                  name="curp"
                  value={menor.curp}
                  onChange={(e) => handleChangeMenor(index, e)}
                  className={`w-full p-2 text-xs border rounded-lg outline-none focus:ring-2 focus:ring-blue-100 ${errors[`menor_${index}_curp`] ? 'border-red-500 bg-red-50' : 'border-slate-300'}`}
                />
                {errors[`menor_${index}_curp`] && <span className="text-[10px] text-red-500 block leading-tight">{errors[`menor_${index}_curp`]}</span>}
              </div>

              <div className="col-span-6 md:col-span-2">
                <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">1er Apellido *</label>
                <input
                  name="primerApellido"
                  value={menor.primerApellido}
                  onChange={(e) => handleChangeMenor(index, e)}
                  className={`w-full p-2 text-xs border rounded-lg outline-none focus:ring-2 focus:ring-blue-100 ${errors[`menor_${index}_primerApellido`] ? 'border-red-500' : 'border-slate-300'}`}
                />
              </div>

              <div className="col-span-6 md:col-span-2">
                <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">2do Apellido</label>
                <input
                  name="segundoApellido"
                  value={menor.segundoApellido}
                  onChange={(e) => handleChangeMenor(index, e)}
                  className="w-full p-2 text-xs border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="col-span-12 md:col-span-3">
                <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">Nombre(s) *</label>
                <input
                  name="nombres"
                  value={menor.nombres}
                  onChange={(e) => handleChangeMenor(index, e)}
                  className={`w-full p-2 text-xs border rounded-lg outline-none focus:ring-2 focus:ring-blue-100 ${errors[`menor_${index}_nombres`] ? 'border-red-500' : 'border-slate-300'}`}
                />
              </div>

              <div className="col-span-6 md:col-span-1">
                <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">Edad *</label>
                <input
                  name="edad"
                  type="number"
                  value={menor.edad}
                  onChange={(e) => handleChangeMenor(index, e)}
                  className={`w-full p-2 text-xs border rounded-lg outline-none focus:ring-2 focus:ring-blue-100 text-center ${errors[`menor_${index}_edad`] ? 'border-red-500' : 'border-slate-300'}`}
                />
              </div>

              <div className="col-span-6 md:col-span-1">
                <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">Sexo *</label>
                <select
                  name="sexo"
                  value={menor.sexo}
                  onChange={(e) => handleChangeMenor(index, e)}
                  className={`w-full p-2 text-xs border rounded-lg outline-none focus:ring-2 focus:ring-blue-100 ${errors[`menor_${index}_sexo`] ? 'border-red-500' : 'border-slate-300'}`}
                >
                  <option value="">Sexo</option>
                  <option value="H">H</option>
                  <option value="M">M</option>
                </select>
              </div>

            </div>
          </div>
        ))}
      </div>

      <h3 className="text-md font-bold text-slate-700 mb-3 border-b border-slate-100 pb-1">Domicilio de los hechos / residencia</h3>

      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2">
            <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">
              Calle *
            </label>
            <input
              name="calle"
              value={domicilio.calle}
              onChange={handleChangeDomicilio}
              className={`w-full p-2 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-blue-100 uppercase ${errors.calle ? 'border-red-500 bg-red-50' : 'border-slate-300'
                }`}
            />
            {errors.calle && <span className="text-[10px] text-red-500">{errors.calle}</span>}
          </div>

          <div>
            <div className="flex gap-2">
              <div className="w-1/3">
                <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">
                  Núm Ext *
                </label>
                <input
                  name="numExt"
                  value={domicilio.numExt}
                  onChange={handleChangeDomicilio}
                  className={`w-full p-2 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-blue-100 ${errors.numExt ? 'border-red-500 bg-red-50' : 'border-slate-300'
                    }`}
                />
              </div>
              <div className="w-1/3">
                <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">
                  Núm Int
                </label>
                <input
                  name="numInt"
                  value={domicilio.numInt}
                  onChange={handleChangeDomicilio}
                  className="w-full p-2 text-sm border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div className="w-1/3">
                <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">
                  C.P. *
                </label>
                <input
                  name="cp"
                  value={domicilio.cp}
                  onChange={handleChangeDomicilio}
                  className={`w-full p-2 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-blue-100 ${errors.cp ? 'border-red-500 bg-red-50' : 'border-slate-300'
                    }`}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">
              Municipio *
            </label>
            <input
              name="municipio"
              value={domicilio.municipio}
              onChange={handleChangeDomicilio}
              className={`w-full p-2 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-blue-100 ${errors.municipio ? 'border-red-500 bg-red-50' : 'border-slate-300'
                }`}
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">
              Localidad *
            </label>
            <input
              name="localidad"
              value={domicilio.localidad}
              onChange={handleChangeDomicilio}
              className={`w-full p-2 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-blue-100 ${errors.localidad ? 'border-red-500 bg-red-50' : 'border-slate-300'
                }`}
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">
              Colonia *
            </label>
            <input
              name="colonia"
              value={domicilio.colonia}
              onChange={handleChangeDomicilio}
              className={`w-full p-2 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-blue-100 ${errors.colonia ? 'border-red-500 bg-red-50' : 'border-slate-300'
                }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
});

export default SeccionMenor;