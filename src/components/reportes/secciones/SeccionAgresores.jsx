  import { useState, forwardRef, useImperativeHandle } from 'react';
  import { FaPlus, FaTrash, FaUserSecret } from 'react-icons/fa';

  const SeccionAgresores = forwardRef(({ data, setData }, ref) => {
    const initialAgresorState = {
      curp: '',
      primerApellido: '',
      segundoApellido: '',
      nombres: '',
      edad: '',
      sexo: '',
      ocupacion: ''
    };

    const [agresores, setAgresores] = useState(data?.agresores?.length > 0 ? data.agresores : [initialAgresorState]);
    const [errors, setErrors] = useState({});

    const handleAddAgresor = () => {
      setAgresores([...agresores, initialAgresorState]);
    };

    const handleRemoveAgresor = (index) => {
      if (agresores.length === 1) return;
      const nuevosAgresores = agresores.filter((_, i) => i !== index);
      setAgresores(nuevosAgresores);
      if(setData) setData(prev => ({ ...prev, agresores: nuevosAgresores }));
    };

    const handleChangeAgresor = (index, e) => {
      const { name, value } = e.target;
      const nuevosAgresores = [...agresores];
      nuevosAgresores[index] = { ...nuevosAgresores[index], [name]: value };
      setAgresores(nuevosAgresores);
      
      if (errors[`agresor_${index}_${name}`]) {
        const newErrors = { ...errors };
        delete newErrors[`agresor_${index}_${name}`];
        setErrors(newErrors);
      }

      if(setData) setData(prev => ({ ...prev, agresores: nuevosAgresores }));
    };

    const validate = () => {
      const newErrors = {};
      const curpRegex = /^[A-Z]{1}[AEIOU]{1}[A-Z]{2}[0-9]{2}(0[1-9]|1[0-2])(0[1-9]|1[0-9]|2[0-9]|3[0-1])[HM]{1}(AS|BC|BS|CC|CL|CM|CS|CH|DF|DG|GT|GR|HG|JC|MC|MN|MS|NT|NL|OC|PL|QT|QR|SP|SL|SR|TC|TS|TL|VZ|YN|ZS|NE)[B-DF-HJ-NP-TV-Z]{3}[0-9A-Z]{1}[0-9]{1}$/;

      agresores.forEach((agresor, index) => {
        if (!agresor.nombres.trim()) newErrors[`agresor_${index}_nombres`] = "Requerido";
        if (!agresor.primerApellido.trim()) newErrors[`agresor_${index}_primerApellido`] = "Requerido";
        
        if (!agresor.edad) newErrors[`agresor_${index}_edad`] = "Requerido";
        if (!agresor.sexo) newErrors[`agresor_${index}_sexo`] = "Requerido";
        if (!agresor.ocupacion.trim()) newErrors[`agresor_${index}_ocupacion`] = "La ocupación es requerida";
        
        if (agresor.curp && !curpRegex.test(agresor.curp.toUpperCase())) {
          newErrors[`agresor_${index}_curp`] = "Formato inválido";
        }
      });

      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
    };

    useImperativeHandle(ref, () => ({
      ejecutarValidacion: () => validate()
    }));

    return (
      <div className="p-2">
        <div className="flex justify-between items-center mb-4 border-b pb-2">
          <h3 className="text-lg font-bold text-slate-700 flex items-center gap-2">
            Datos del Agresor(es)
          </h3>
          <button 
            type="button"
            onClick={handleAddAgresor}
            className="bg-slate-700 hover:bg-slate-800 text-white text-sm px-3 py-1.5 rounded-lg flex items-center gap-2 transition-all shadow-sm"
          >
            <FaPlus size={12} /> Agregar agresor
          </button>
        </div>

        <div className="max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
          {agresores.map((agresor, index) => (
            <div key={index} className="mb-6 bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-sm relative">
              
              <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                      <FaUserSecret size={12} /> Agresor #{index + 1}
                  </span>
                  {agresores.length > 1 && (
                      <button 
                          onClick={() => handleRemoveAgresor(index)}
                          className="text-red-400 hover:text-red-600 text-xs flex items-center gap-1 transition-colors bg-white px-2 py-1 rounded border border-red-100"
                      >
                          <FaTrash size={10} /> Eliminar
                      </button>
                  )}
              </div>

              <div className="grid grid-cols-12 gap-3 mb-3">
                
                <div className="col-span-12 md:col-span-3">
                  <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">CURP *</label>
                  <input
                    name="curp"
                    value={agresor.curp}
                    onChange={(e) => handleChangeAgresor(index, e)}
                    className={`w-full p-2 text-sm border rounded-lg outline-none uppercase focus:ring-2 focus:ring-slate-200 ${errors[`agresor_${index}_curp`] ? 'border-red-500 bg-red-50' : 'border-slate-300'}`}
                  />
                  {errors[`agresor_${index}_curp`] && <span className="text-[10px] text-red-500">{errors[`agresor_${index}_curp`]}</span>}
                </div>

                <div className="col-span-6 md:col-span-2">
                  <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">Primer Apellido *</label>
                  <input
                    name="primerApellido"
                    value={agresor.primerApellido}
                    onChange={(e) => handleChangeAgresor(index, e)}
                    className={`w-full p-2 text-sm border rounded-lg outline-none uppercase focus:ring-2 focus:ring-slate-200 ${errors[`agresor_${index}_primerApellido`] ? 'border-red-500' : 'border-slate-300'}`}
                  />
                </div>

                <div className="col-span-6 md:col-span-2">
                  <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">Segundo Apellido *</label>
                  <input
                    name="segundoApellido"
                    value={agresor.segundoApellido}
                    onChange={(e) => handleChangeAgresor(index, e)}
                    className="w-full p-2 text-sm border border-slate-300 rounded-lg outline-none uppercase focus:ring-2 focus:ring-slate-200"
                  />
                </div>

                <div className="col-span-12 md:col-span-3">
                  <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">Nombre(s) *</label>
                  <input
                    name="nombres"
                    value={agresor.nombres}
                    onChange={(e) => handleChangeAgresor(index, e)}
                    className={`w-full p-2 text-sm border rounded-lg outline-none uppercase focus:ring-2 focus:ring-slate-200 ${errors[`agresor_${index}_nombres`] ? 'border-red-500' : 'border-slate-300'}`}
                  />
                </div>

                <div className="col-span-6 md:col-span-1">
                  <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">Edad *</label>
                  <input
                    name="edad"
                    type="number"
                    value={agresor.edad}
                    onChange={(e) => handleChangeAgresor(index, e)}
                    className={`w-full p-2 text-sm border rounded-lg outline-none text-center focus:ring-2 focus:ring-slate-200 ${errors[`agresor_${index}_edad`] ? 'border-red-500' : 'border-slate-300'}`}
                  />
                </div>

                <div className="col-span-6 md:col-span-1">
                  <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">Sexo *</label>
                  <select
                    name="sexo"
                    value={agresor.sexo}
                    onChange={(e) => handleChangeAgresor(index, e)}
                    className={`w-full p-2 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-slate-200 ${errors[`agresor_${index}_sexo`] ? 'border-red-500' : 'border-slate-300'}`}
                  >
                    <option value="">Sx</option>
                    <option value="H">H</option>
                    <option value="M">M</option>
                  </select>
                </div>

                <div className="col-span-12">
                  <label className="block text-[10px] font-bold text-slate-600 mb-1 uppercase">Ocupación *</label>
                  <input 
                      name="ocupacion"
                      value={agresor.ocupacion}
                      onChange={(e) => handleChangeAgresor(index, e)}
                      placeholder="Especifique la ocupación del agresor"
                      className={`w-full p-2 text-sm border rounded-lg outline-none uppercase focus:ring-2 focus:ring-slate-200 ${errors[`agresor_${index}_ocupacion`] ? 'border-red-500' : 'border-slate-300'}`}
                  />
                  {errors[`agresor_${index}_ocupacion`] && <span className="text-[10px] text-red-500">{errors[`agresor_${index}_ocupacion`]}</span>}
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    );
  });

  export default SeccionAgresores;