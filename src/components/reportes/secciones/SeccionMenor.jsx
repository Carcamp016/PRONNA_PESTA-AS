import { useState } from 'react';
import { FaPlus, FaTrash, FaUser } from 'react-icons/fa';

const SeccionMenor = ({ data, setData }) => {
  const initialMenorState = {
    curp: '',
    primerApellido: '',
    segundoApellido: '',
    nombres: '',
    edad: '',
    sexo: ''
  };

  const menores = data?.menores || [initialMenorState];
  const domicilio = data?.domicilio || {
    municipio: '', localidad: '', colonia: '', calle: '', numExt: '', numInt: '', cp: ''
  };

  const [touched, setTouched] = useState({});

  const handleAddMenor = () => {
    const nuevosMenores = [...menores, initialMenorState];
    setData(prev => ({ ...prev, menores: nuevosMenores }));
  };

  const handleRemoveMenor = (index) => {
    if (menores.length === 1) return;
    const nuevosMenores = menores.filter((_, i) => i !== index);
    setData(prev => ({ ...prev, menores: nuevosMenores }));
  };

  const handleChangeMenor = (index, e) => {
    const { name, value } = e.target;
    const nuevosMenores = [...menores];
    nuevosMenores[index] = { ...nuevosMenores[index], [name]: value };

    setData(prev => ({ ...prev, menores: nuevosMenores }));
  };

  const handleBlurMenor = (index, name) => {
    setTouched(prev => ({ ...prev, [`menor_${index}_${name}`]: true }));
  };

  const handleChangeDomicilio = (e) => {
    const { name, value } = e.target;
    if (name === 'cp' && value.length > 5) return;

    const newDom = { ...domicilio, [name]: value };
    setData(prev => ({ ...prev, domicilio: newDom }));
  };

  const handleBlurDomicilio = (name) => {
    setTouched(prev => ({ ...prev, [`domicilio_${name}`]: true }));
  };

  const getError = (type, index, field, value) => {
    const key = type === 'menor' ? `menor_${index}_${field}` : `domicilio_${field}`;
    if (!touched[key]) return null;

    if (!value?.toString().trim()) return "Requerido";

    if (field === 'curp') {
      const curpRegex = /^[A-Z]{1}[AEIOU]{1}[A-Z]{2}[0-9]{2}(0[1-9]|1[0-2])(0[1-9]|1[0-9]|2[0-9]|3[0-1])[HM]{1}(AS|BC|BS|CC|CL|CM|CS|CH|DF|DG|GT|GR|HG|JC|MC|MN|MS|NT|NL|OC|PL|QT|QR|SP|SL|SR|TC|TS|TL|VZ|YN|ZS|NE)[B-DF-HJ-NP-TV-Z]{3}[0-9A-Z]{1}[0-9]{1}$/;
      if (!curpRegex.test(value.toUpperCase())) return "CURP inválida";
    }

    if (field === 'cp' && value.length !== 5) return "CP inválido";

    return null;
  };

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

            {/* Inputs del menor */}
            <div className="grid grid-cols-12 gap-2">
              <div className="col-span-12 md:col-span-3">
                <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">CURP *</label>
                <input
                  name="curp"
                  value={menor.curp}
                  onChange={(e) => handleChangeMenor(index, e)}
                  onBlur={() => handleBlurMenor(index, 'curp')}
                  className={`w-full p-2 text-xs border rounded-lg outline-none focus:ring-2 focus:ring-blue-100 ${getError('menor', index, 'curp', menor.curp) ? 'border-red-500 bg-red-50' : 'border-slate-300'}`}
                />
                {getError('menor', index, 'curp', menor.curp) && <span className="text-[10px] text-red-500">{getError('menor', index, 'curp', menor.curp)}</span>}
              </div>

              <div className="col-span-6 md:col-span-2">
                <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">1er Apellido *</label>
                <input
                  name="primerApellido"
                  value={menor.primerApellido}
                  onChange={(e) => handleChangeMenor(index, e)}
                  onBlur={() => handleBlurMenor(index, 'primerApellido')}
                  className={`w-full p-2 text-xs border rounded-lg outline-none focus:ring-2 focus:ring-blue-100 ${getError('menor', index, 'primerApellido', menor.primerApellido) ? 'border-red-500' : 'border-slate-300'}`}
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
                  onBlur={() => handleBlurMenor(index, 'nombres')}
                  className={`w-full p-2 text-xs border rounded-lg outline-none focus:ring-2 focus:ring-blue-100 ${getError('menor', index, 'nombres', menor.nombres) ? 'border-red-500' : 'border-slate-300'}`}
                />
              </div>

              <div className="col-span-6 md:col-span-1">
                <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">Edad *</label>
                <input
                  name="edad"
                  type="number"
                  value={menor.edad}
                  onChange={(e) => handleChangeMenor(index, e)}
                  onBlur={() => handleBlurMenor(index, 'edad')}
                  className={`w-full p-2 text-xs border rounded-lg outline-none text-center focus:ring-2 focus:ring-blue-100 ${getError('menor', index, 'edad', menor.edad) ? 'border-red-500' : 'border-slate-300'}`}
                />
              </div>

              <div className="col-span-6 md:col-span-1">
                <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">Sexo *</label>
                <select
                  name="sexo"
                  value={menor.sexo}
                  onChange={(e) => handleChangeMenor(index, e)}
                  onBlur={() => handleBlurMenor(index, 'sexo')}
                  className={`w-full p-2 text-xs border rounded-lg outline-none focus:ring-2 focus:ring-blue-100 ${getError('menor', index, 'sexo', menor.sexo) ? 'border-red-500' : 'border-slate-300'}`}
                >
                  <option value="">Sx</option>
                  <option value="H">H</option>
                  <option value="M">M</option>
                </select>
              </div>

            </div>
          </div>
        ))}
      </div>

      <h3 className="text-md font-bold text-slate-700 mb-3 border-b border-slate-100 pb-1">Domicilio de los hechos / residencia</h3>

      {/* INPUTS DOMICILIO */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2">
            <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">Calle *</label>
            <input
              name="calle"
              value={domicilio.calle}
              onChange={handleChangeDomicilio}
              onBlur={() => handleBlurDomicilio('calle')}
              className={`w-full p-2 text-sm border rounded-lg outline-none uppercase focus:ring-2 focus:ring-blue-100 ${getError('dom', 0, 'calle', domicilio.calle) ? 'border-red-500 bg-red-50' : 'border-slate-300'}`}
            />
            {getError('dom', 0, 'calle', domicilio.calle) && <span className="text-[10px] text-red-500">{getError('dom', 0, 'calle', domicilio.calle)}</span>}
          </div>

          <div className="flex gap-2">
            <div className="w-1/3">
              <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">Num Ext *</label>
              <input
                name="numExt"
                value={domicilio.numExt}
                onChange={handleChangeDomicilio}
                onBlur={() => handleBlurDomicilio('numExt')}
                className={`w-full p-2 text-sm border rounded-lg ${getError('dom', 0, 'numExt', domicilio.numExt) ? 'border-red-500' : 'border-slate-300'}`}
              />
            </div>
            <div className="w-1/3">
              <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">Num Int</label>
              <input name="numInt" value={domicilio.numInt} onChange={handleChangeDomicilio} className="w-full p-2 text-sm border border-slate-300 rounded-lg" />
            </div>
            <div className="w-1/3">
              <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">CP *</label>
              <input
                name="cp"
                value={domicilio.cp}
                onChange={handleChangeDomicilio}
                onBlur={() => handleBlurDomicilio('cp')}
                className={`w-full p-2 text-sm border rounded-lg ${getError('dom', 0, 'cp', domicilio.cp) ? 'border-red-500' : 'border-slate-300'}`}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">Municipio *</label>
            <input
              name="municipio"
              value={domicilio.municipio}
              onChange={handleChangeDomicilio}
              onBlur={() => handleBlurDomicilio('municipio')}
              className={`w-full p-2 text-sm border rounded-lg ${getError('dom', 0, 'municipio', domicilio.municipio) ? 'border-red-500' : 'border-slate-300'}`}
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">Localidad *</label>
            <input
              name="localidad"
              value={domicilio.localidad}
              onChange={handleChangeDomicilio}
              onBlur={() => handleBlurDomicilio('localidad')}
              className={`w-full p-2 text-sm border rounded-lg ${getError('dom', 0, 'localidad', domicilio.localidad) ? 'border-red-500' : 'border-slate-300'}`}
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">Colonia *</label>
            <input
              name="colonia"
              value={domicilio.colonia}
              onChange={handleChangeDomicilio}
              onBlur={() => handleBlurDomicilio('colonia')}
              className={`w-full p-2 text-sm border rounded-lg ${getError('dom', 0, 'colonia', domicilio.colonia) ? 'border-red-500' : 'border-slate-300'}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeccionMenor;