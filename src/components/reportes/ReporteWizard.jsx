import { useState, useMemo, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaExclamationCircle, FaCheckCircle } from "react-icons/fa"; 

import StepPlaceholder from "./StepPlaceHolder";
import Header from "../Header";
import * as secciones from "../reportes/secciones";
import { validarPorSecciones, verificarIntegridadReporte } from "../../helpers/validacionesReporte";

export default function ReporteWizard() {
    const navigate = useNavigate();
    const { id } = useParams();
    
    // Estados de control
    const [activeTab, setActiveTab] = useState(1);
    const [visitedTabs, setVisitedTabs] = useState({ 1: true });
    const [isLoading, setIsLoading] = useState(false); 
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        estatus: 'NUEVO',
        tipoReporte: 'maltrato', 
        menores: [{ curp: '', primerApellido: '', segundoApellido: '', nombres: '', edad: '', sexo: '' }],
        agresores: [{ curp: '', primerApellido: '', segundoApellido: '', nombres: '', edad: '', sexo: '', ocupacion: '' }],
        domicilio: { municipio: '', localidad: '', colonia: '', calle: '', numExt: '', numInt: '', cp: '' },
        caracteristicasGenerales: [],
        tipoMaltrato: [],
        personaQueReporta: [],
        procedenciaReporte: [],
        viaRecepcion: [],
        observaciones: [],
        personalQueInvestiga: [],
        investigacion: [],
    });

    // Mapeo de componentes
    const componentesSecciones = {
        1: secciones.SeccionMenor,
        2: secciones.SeccionAgresores,
        3: secciones.SeccionCaracGrales,
        4: secciones.SeccionTipoMaltrato,
        5: secciones.SeccionPersonaReporta,
        6: secciones.SeccionProcedenciaReporte,
        7: secciones.SeccionViaRecepcion,
        8: secciones.SeccionObservaciones,
        9: secciones.SeccionPersonalInvestiga,
        10: secciones.SeccionInvestigacion,
    };

    const tabs = [
        { id: 1, label: "1. Menor agredido(a)" },
        { id: 2, label: "2. Agresor(es)" },
        { id: 3, label: "3. Carac. Grales." },
        { id: 4, label: "4. Tipo de maltrato" },
        { id: 5, label: "5. Persona reporta" },
        { id: 6, label: "6. Procedencia" },
        { id: 7, label: "7. Vía recepción" },
        { id: 8, label: "8. Observaciones" },
        { id: 9, label: "9. Personal investiga" },
        { id: 10, label: "10. Investigación" },
    ];

    useEffect(() => {
        if (isEditMode) {
            setIsLoading(true);
            console.log(`Cargando datos del reporte ID: ${id}...`);

            // Simulación de Fetch
            setTimeout(() => {
                const datosDesdeBD = {
                    id: id,
                    estatus: 'INCOMPLETO',
                    tipoReporte: 'maltrato',
                    menores: [{ curp: 'AAAA99...', primerApellido: 'Pérez', nombres: 'Juan', edad: 10, sexo: 'H' }],
                    domicilio: { calle: 'Revolución', numExt: '123', municipio: 'Centro', localidad: 'Centro', colonia: 'Centro', cp: '00000' },
                    agresores: [],
                    caracteristicasGenerales: [],
                    tipoMaltrato: [],
                    personaQueReporta: [],
                    procedenciaReporte: [],
                    viaRecepcion: [],
                    observaciones: [],
                    personalQueInvestiga: [],
                    investigacion: [],
                };

                setFormData(prev => ({ ...prev, ...datosDesdeBD }));
                setIsLoading(false);
            }, 800);
        }
    }, [id, isEditMode]);

    const erroresPorSeccion = useMemo(() => {
        return validarPorSecciones(formData);
    }, [formData]);

    // Handlers
    const handleTabChange = (tabId) => {
        setVisitedTabs(prev => ({ ...prev, [tabId]: true }));
        setActiveTab(tabId);
    };

    const handleNext = () => {
        const nextTab = Math.min(activeTab + 1, tabs.length);
        setVisitedTabs(prev => ({ ...prev, [nextTab]: true }));
        setActiveTab(nextTab);
    };

    const handleBack = () => {
        setActiveTab((prev) => Math.max(prev - 1, 1));
    };

    const handleGuardar = () => {
        const analisis = verificarIntegridadReporte(formData);
        let debeGuardar = false;

        const datosFinales = {
            ...formData,
            estatus: analisis.estatus
        };

        if (analisis.estaCompleto) {
            alert("¡Excelente! Reporte completo.");
            debeGuardar = true;
        } else {
            const confirmar = window.confirm(
                `El reporte tiene secciones incompletas:\n- ${analisis.seccionesFaltantes.join('\n- ')}\n\n¿Guardar como BORRADOR (Incompleto)?`
            );
            if (confirmar) debeGuardar = true;
        }

        if (debeGuardar) {
            console.log(isEditMode ? "ACTUALIZANDO..." : "CREANDO...", datosFinales);
            navigate('/reportes'); 
        }
    };

    const renderStep = () => {
        const ComponenteActivo = componentesSecciones[activeTab] || StepPlaceholder;
        return <ComponenteActivo data={formData} setData={setFormData} />;
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-screen bg-slate-50">
                <div className="text-xl font-bold text-slate-500 animate-pulse">Cargando reporte...</div>
            </div>
        );
    }

    return (
        <>
            <Header 
                title={isEditMode ? "Editar Reporte" : "Nuevo Reporte"} 
                subtitle={isEditMode ? `Modificando folio #${id}` : "Capture la información inicial"} 
            />

            <div className="mb-6 px-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">*Tipo de reporte</label>
                <select
                    className="w-full md:w-1/3 p-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100"
                    value={formData.tipoReporte}
                    onChange={(e) => setFormData({ ...formData, tipoReporte: e.target.value })}
                >
                    <option value="maltrato">Por Maltrato</option>
                    <option value="otro">Otro tipo...</option>
                </select>
            </div>

            <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                {/* Header de Tabs */}
                <div className="flex overflow-x-auto bg-slate-100 border-b border-slate-200 no-scrollbar">
                    {tabs.map((tab) => {
                        const hasError = erroresPorSeccion[tab.id];
                        const isVisited = visitedTabs[tab.id];
                        const showWarning = hasError && isVisited;
                        const showSuccess = !hasError && isVisited; 

                        return (
                            <button
                                key={tab.id}
                                onClick={() => handleTabChange(tab.id)}
                                className={`
                                    w-36 px-2 py-3 text-xs font-bold transition-all border-r border-slate-200 
                                    flex-shrink-0 flex items-center justify-center text-center leading-tight relative
                                    ${activeTab === tab.id
                                        ? "bg-white text-blue-600 border-t-2 border-t-blue-600 shadow-sm z-10"
                                        : "text-slate-500 hover:bg-slate-200"}
                                `}
                            >
                                <span className="mr-1">{tab.label}</span>
                                {showWarning && <FaExclamationCircle className="text-red-500 ml-1 text-sm" />}
                                {showSuccess && !showWarning && <FaCheckCircle className="text-green-500 ml-1 text-sm opacity-50" />}
                            </button>
                        );
                    })}
                </div>

                {/* Contenido del Formulario */}
                <div className="p-6 min-h-[400px]">
                    {renderStep()}
                </div>

                {/* Footer de Acciones */}
                <div className="p-4 border-t border-slate-100 flex justify-between bg-slate-50">
                    <button
                        onClick={handleBack}
                        disabled={activeTab === 1}
                        className="px-6 py-2 rounded-lg border border-slate-300 text-slate-600 disabled:opacity-50 hover:bg-slate-100 transition-colors"
                    >
                        Anterior
                    </button>

                    <div className="flex gap-3">
                        {activeTab < tabs.length && (
                            <button
                                onClick={handleNext}
                                className="px-6 py-2 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors"
                            >
                                Siguiente
                            </button>
                        )}

                        <button
                            onClick={handleGuardar}
                            className="px-6 py-2 rounded-lg bg-green-700 text-white font-bold hover:bg-green-800 flex items-center gap-2 transition-colors shadow-sm"
                        >
                            {activeTab === tabs.length ? "Finalizar" : "Guardar"}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}