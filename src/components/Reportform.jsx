export default function Reportform() {
  return (
    <div className="bg-white m-8 p-6 rounded-xl shadow-md">
      <h3 className="mt-5 text-lg font-semibold text-[#2c3e50]">
        Nombre del menor agredido
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <input
          placeholder="CURP"
          className="p-2 border border-gray-300 rounded-md"
        />
        <input
          placeholder="Primer Apellido"
          className="p-2 border border-gray-300 rounded-md"
        />
        <input
          placeholder="Segundo Apellido"
          className="p-2 border border-gray-300 rounded-md"
        />
        <input
          placeholder="Nombre(s)"
          className="p-2 border border-gray-300 rounded-md"
        />
        <input
          type="number"
          placeholder="Edad"
          className="p-2 border border-gray-300 rounded-md"
        />
        <select className="p-2 border border-gray-300 rounded-md">
          <option>H</option>
          <option>M</option>
        </select>
      </div>

      <h3 className="mt-5 text-lg font-semibold text-[#2c3e50]">Domicilio</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <input
          placeholder="Municipio"
          className="p-2 border border-gray-300 rounded-md"
        />
        <input
          placeholder="Localidad"
          className="p-2 border border-gray-300 rounded-md"
        />
        <input
          placeholder="Colonia"
          className="p-2 border border-gray-300 rounded-md"
        />
        <input
          placeholder="Calle"
          className="p-2 border border-gray-300 rounded-md"
        />
        <input
          placeholder="Núm Ext."
          className="p-2 border border-gray-300 rounded-md"
        />
        <input
          placeholder="C.P."
          className="p-2 border border-gray-300 rounded-md"
        />
      </div>

      <div className="flex gap-4">
        <button className="bg-[#3498db] hover:bg-[#2980b9] text-white px-4 py-2 rounded-md">
          Guardar
        </button>
        <button className="bg-[#95a5a6] hover:bg-[#7f8c8d] text-white px-4 py-2 rounded-md">
          Cancelar
        </button>
      </div>
    </div>
  );
}
