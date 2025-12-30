import { useState, useRef } from "react";
import StepPlaceholder from "./StepPlaceHolder";
import Header from "../Header";
import * as secciones from "../reportes/secciones";

export default function ReporteWizard() {
    const [activeTab, setActiveTab] = useState(1);
    const [formData, setFormData] = useState({
        menores: [{
            curp: '', primerApellido: '', segundoApellido: '', nombres: '', edad: '', sexo: ''
        }],
        agresores: [{
            curp: '', primerApellido: '', segundoApellido: '', nombres: '', edad: '', sexo: '', ocupacion: ''
        }],
        domicilio: {
            municipio: '', localidad: '', colonia: '', calle: '', numExt: '', numInt: '', cp: ''
        },
        caracteristicasGenerales: [],
        tipoMaltrato: [],
        personaQueReporta: [],
        procedenciaReporte: [],
        viaRecepcion: [],
        observaciones: [],
        personalQueInvestiga: [],
        investigacion: [],
    });

    const componentesSecciones = {
        1: secciones.SeccionMenor,
        2: secciones.SeccionAgresores,
        3: secciones.SeccionCaracGrales,
        4: secciones.SeccionTipoMaltrato,
        5: secciones.SeccionPersonaReporta,
        6: secciones.SeccionProcedencia,
        7: secciones.SeccionViaRecepcion,
        8: secciones.SeccionObservaciones,
        9: secciones.SeccionPersonalInvestiga,
        10: secciones.SeccionInvestigacion,
    };

    const tabs = [
        { id: 1, label: "1. Menor agredido(a)" },
        { id: 2, label: "2. Agresor(es)" },
        { id: 3, label: "3. Carac. Grales. de la agresión" },
        { id: 4, label: "4. Jerarquizar tipo de maltrato" },
        { id: 5, label: "5. Persona que reporta" },
        { id: 6, label: "6. Procedencia del reporte" },
        { id: 7, label: "7. Vía de recepción" },
        { id: 8, label: "8. Observaciones" },
        { id: 9, label: "9. Personal que investiga" },
        { id: 10, label: "10. Investigación" },
    ];

    const childRef = useRef();

    const handleGuardar = () => {
        if (childRef.current) {
            const esValido = childRef.current.ejecutarValidacion();

            if (esValido) {
                console.log("¡Todo legal! Guardando en BD...", formData);
                alert("Datos guardados correctamente.");
            } else {
                alert("Por favor, revisa los errores en la pestaña actual.");
            }
        }
    };
    const renderStep = () => {
        const ComponenteActivo = componentesSecciones[activeTab] || StepPlaceholder;
        if (ComponenteActivo === StepPlaceholder) {
            const tabInfo = tabs.find(t => t.id === activeTab);
            return <StepPlaceholder title={tabInfo.label} stepNumber={activeTab} />;
        }
        return <ComponenteActivo ref={childRef} data={formData} setData={setFormData} />;
    };

    return (
        <>
            <Header title="Reportes" subtitle="Agregar nuevo reporte" />
            <div className="mb-6 px-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">*Tipo de reporte</label>
                <select
                    className="w-full md:w-1/3 p-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100"
                    onChange={(e) => setFormData({ ...formData, tipoReporte: e.target.value })}
                >
                    <option value="maltrato">Por Maltrato</option>
                    <option value="otro">Otro tipo...</option>
                </select>
            </div>
            <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">

                <div className="flex overflow-x-auto bg-slate-100 border-b border-slate-200 no-scrollbar">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-32 px-2 py-3 text-xs font-bold transition-colors border-r border-slate-200 
      flex-shrink-0 flex items-center justify-center text-center leading-tight
      ${activeTab === tab.id
                                    ? "bg-white text-blue-600 border-t-2 border-t-blue-600"
                                    : "text-slate-500 hover:bg-slate-200"}`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="p-6 min-h-[400px]">
                    {renderStep()}
                </div>
                <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
                    <button onClick={() => window.history.back()} className="px-6 py-2 rounded-lg border border-slate-300 font-bold text-slate-600 hover:bg-slate-100 transition-all flex items-center gap-2">
                        Cancelar
                    </button>
                    <button onClick={handleGuardar} className="px-6 py-2 rounded-lg bg-slate-800 text-white font-bold hover:bg-slate-900 transition-all flex items-center gap-2 shadow-md">
                        Guardar
                    </button>
                </div>
            </div>
        </>
    );
}