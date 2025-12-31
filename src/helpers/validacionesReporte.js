export const validarPorSecciones = (formData) => {
    const errores = {};

    let errorSec1 = false;

    if (!Array.isArray(formData.menores) || formData.menores.length === 0) {
        errorSec1 = true;
    } else {
        const algunMenorInvalido = formData.menores.some(menor => {
            return !menor.nombres?.trim() || 
                   !menor.primerApellido?.trim() ||
                   !menor.edad || 
                   !menor.sexo ||
                   !menor.curp?.trim(); 
        });
        if (algunMenorInvalido) errorSec1 = true;
    }

    const dom = formData.domicilio || {};
    if (!dom.calle?.trim() || !dom.numExt?.trim() ||
        !dom.colonia?.trim() || !dom.municipio?.trim() ||
        !dom.localidad?.trim() || !dom.cp) {
        errorSec1 = true;
    } else if (dom.cp.toString().length !== 5) {
        errorSec1 = true;
    }

    errores[1] = errorSec1;

    let errorSec2 = false;
    
    if (!Array.isArray(formData.agresores) || formData.agresores.length === 0) {
        errorSec2 = true;
    } else {
        const algunAgresorInvalido = formData.agresores.some(agresor => {
            return !agresor.nombres?.trim() || 
                   !agresor.primerApellido?.trim() ||
                   !agresor.edad || 
                   !agresor.sexo || 
                   !agresor.ocupacion?.trim();
        });
        if (algunAgresorInvalido) errorSec2 = true;
    }
    errores[2] = errorSec2;

    const seccionesArrayRequeridas = [
        { id: 3, key: 'caracteristicasGenerales' },
        { id: 4, key: 'tipoMaltrato' },
        { id: 5, key: 'personaQueReporta' }, 
        { id: 6, key: 'procedenciaReporte' },
        { id: 7, key: 'viaRecepcion' },
        { id: 8, key: 'observaciones' },
        { id: 9, key: 'personalQueInvestiga' },
        { id: 10, key: 'investigacion' },
    ];

    seccionesArrayRequeridas.forEach(({ id, key }) => {
        const valor = formData[key];
        if (!Array.isArray(valor) || valor.length === 0) {
            errores[id] = true;
        } else {
            errores[id] = false; 
        }
    });

    return errores;
};

export const verificarIntegridadReporte = (formData) => {
    const errores = validarPorSecciones(formData);
    const seccionesFaltantes = [];

    const etiquetasSecciones = {
        1: "Menor agredido(a) y Domicilio",
        2: "Agresor(es)",
        3: "Carac. Grales. de la agresión",
        4: "Jerarquizar tipo de maltrato",
        5: "Persona que reporta",
        6: "Procedencia del reporte",
        7: "Vía de recepción",
        8: "Observaciones",
        9: "Personal que investiga",
        10: "Investigación"
    };

    Object.keys(etiquetasSecciones).forEach(key => {
        if (!!errores[key]) { 
            seccionesFaltantes.push(etiquetasSecciones[key]);
        }
    });

    const estaCompleto = seccionesFaltantes.length === 0;

    return {
        estaCompleto,
        estatus: estaCompleto ? 'COMPLETO' : 'INCOMPLETO',
        seccionesFaltantes
    };
};