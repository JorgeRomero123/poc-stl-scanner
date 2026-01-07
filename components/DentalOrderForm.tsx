'use client';

import { useState, useEffect } from 'react';
import {
  DentalOrderForm as DentalOrderFormType,
  ToothNumber,
  ShadeCode,
  ShadeType,
  TextureType,
  GlossType,
  MamelonType,
  TranslucencyLevel,
  WorkType,
  MaterialSent,
  SubmissionType,
  TipoCaso,
  TipoTrabajo,
  TipoRestauracion,
  TipoImpresion,
  EscanerIntraoral,
  TipoSilicon,
  InformacionImplante,
  Material,
  OclusionDiseno,
} from '@/types/dental-order';
import { DoctorPatientInfo } from './dental-order/DoctorPatientInfo';
import { ToothSelector } from './dental-order/ToothSelector';
import { MaterialSentSection } from './dental-order/MaterialSentSection';
import { ColorDiagram } from './dental-order/ColorDiagram';
import { CaseTypeSection } from './dental-order/CaseTypeSection';
import { WorkAndRestorationTypeSection } from './dental-order/WorkAndRestorationTypeSection';
import { ImpressionTypeSection } from './dental-order/ImpressionTypeSection';
import { ImplantSection } from './dental-order/ImplantSection';
import { MaterialSection } from './dental-order/MaterialSection';
import { OcclusionSection } from './dental-order/OcclusionSection';

interface DentalOrderFormProps {
  onSubmit: (formData: DentalOrderFormType) => void;
  onCancel?: () => void;
}

export function DentalOrderForm({ onSubmit, onCancel }: DentalOrderFormProps) {
  const [formData, setFormData] = useState<DentalOrderFormType>({
    // Datos del doctor
    doctorName: '',
    clinicaConsultorio: '',
    telefonoDoctor: '',
    correoDoctor: '',

    // Datos del paciente
    patientName: '',
    apellidosPaciente: '',
    numeroExpediente: '',
    edadPaciente: undefined,
    deliveryDate: '',

    // Tipo de caso
    tipoCaso: 'nuevo',
    motivoGarantia: '',
    seDevuelveTrabajoOriginal: undefined,

    // Tipo de trabajo
    tipoTrabajo: 'restauracion',
    tipoRestauracion: 'corona',

    // Selección de dientes
    selectedTeeth: [],

    // Tipo de impresión
    tipoImpresion: 'digital',
    archivoSTL: '',
    escanerUtilizado: 'iTero',
    otroEscaner: '',
    tipoSilicon: undefined,
    notaModeloFisico: '',

    // Trabajo sobre implante
    trabajoSobreImplante: false,
    informacionImplante: undefined,

    // Material
    material: 'zirconia_monolitica',

    // Oclusión y diseño
    oclusionDiseno: {
      tipoOclusion: 'normal',
      espacioInteroclusalSuficiente: true,
    },

    // Campos existentes (mantener compatibilidad)
    workTypes: [],
    materialSent: {},
    submissionType: 'terminado',
    colorInfo: {
      shadeType: null,
      shadeCode: null,
      texture: [],
      gloss: [],
      mamelones: 'no',
      translucency: {
        level: 5,
        description: 'medio',
      },
    },
    articulatedBy: 'doctor',

    // Instrucciones finales
    observacionesClinicas: '',
    aceptaTerminos: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // AI Generation state
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiSummary, setAiSummary] = useState<string[]>([]);

  // Speech recognition state
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);

  // Check for speech recognition support on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      setSpeechSupported(!!SpeechRecognition);
    }
  }, []);

  const startListening = () => {
    if (typeof window === 'undefined') return;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setAiError('Tu navegador no soporta reconocimiento de voz. Usa Chrome o Edge.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'es-MX';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
      setAiError(null);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setAiPrompt((prev) => prev + (prev ? ' ' : '') + transcript);
    };

    recognition.onerror = (event: any) => {
      setIsListening(false);
      if (event.error === 'no-speech') {
        setAiError('No se detectó voz. Intenta de nuevo.');
      } else if (event.error === 'not-allowed') {
        setAiError('Permiso de micrófono denegado. Habilítalo en tu navegador.');
      } else {
        setAiError(`Error de reconocimiento: ${event.error}`);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Validación de datos del doctor
    if (!formData.doctorName.trim()) {
      newErrors.doctorName = 'El nombre del doctor es requerido';
    }

    // Validación de datos del paciente
    if (!formData.patientName.trim()) {
      newErrors.patientName = 'El nombre del paciente es requerido';
    }

    if (!formData.deliveryDate) {
      newErrors.deliveryDate = 'La fecha de cita es requerida';
    }

    // Validación de tipo de caso
    if (formData.tipoCaso === 'garantia') {
      if (!formData.motivoGarantia || !formData.motivoGarantia.trim()) {
        newErrors.motivoGarantia = 'Debe especificar el motivo de la garantía';
      }
      if (formData.seDevuelveTrabajoOriginal === undefined) {
        newErrors.seDevuelveTrabajoOriginal = 'Debe indicar si se devuelve el trabajo original';
      }
    }

    // Validación de tipo de trabajo
    if (formData.tipoTrabajo === 'restauracion') {
      if (!formData.tipoRestauracion) {
        newErrors.tipoRestauracion = 'Debe seleccionar un tipo de restauración';
      }

      // Validación de dientes
      if (formData.selectedTeeth.length === 0) {
        newErrors.selectedTeeth = 'Debe seleccionar al menos una unidad dental';
      }

      // Validación de impresión
      if (!formData.tipoImpresion) {
        newErrors.tipoImpresion = 'Debe seleccionar un tipo de impresión';
      } else if (formData.tipoImpresion === 'digital') {
        if (!formData.archivoSTL || !formData.archivoSTL.trim()) {
          newErrors.archivoSTL = 'El archivo STL es requerido';
        }
        if (!formData.escanerUtilizado) {
          newErrors.escanerUtilizado = 'Debe seleccionar el escáner utilizado';
        } else if (formData.escanerUtilizado === 'Otro' && (!formData.otroEscaner || !formData.otroEscaner.trim())) {
          newErrors.otroEscaner = 'Debe especificar el nombre del escáner';
        }
      } else if (formData.tipoImpresion === 'convencional') {
        if (!formData.tipoSilicon) {
          newErrors.tipoSilicon = 'Debe seleccionar el tipo de silicón';
        }
      }

      // Validación de implante (si aplica)
      if (formData.trabajoSobreImplante) {
        const implante = formData.informacionImplante;
        if (!implante) {
          newErrors.informacionImplante = 'Debe proporcionar información del implante';
        } else {
          if (!implante.marcaImplante || !implante.marcaImplante.trim()) {
            newErrors.marcaImplante = 'La marca del implante es requerida';
          }
          if (!implante.sistemaConexion || !implante.sistemaConexion.trim()) {
            newErrors.sistemaConexion = 'El sistema/tipo de conexión es requerido';
          }
          if (!implante.numeroImplantes || implante.numeroImplantes < 1) {
            newErrors.numeroImplantes = 'El número de implantes es requerido';
          }
          if (!implante.tipoRestauracion) {
            newErrors.tipoRestauracion = 'El tipo de restauración sobre implante es requerido';
          }
          if (!implante.tipoAditamento) {
            newErrors.tipoAditamento = 'El tipo de aditamento es requerido';
          }
          if (!implante.perfilEmergencia) {
            newErrors.perfilEmergencia = 'El perfil de emergencia es requerido';
          }
          if (!implante.condicionTejidoBlando) {
            newErrors.condicionTejidoBlando = 'La condición del tejido blando es requerida';
          }
          // Archivos requeridos
          if (!implante.radiografiaPeriapical || !implante.radiografiaPeriapical.trim()) {
            newErrors.radiografiaPeriapical = 'La radiografía periapical es requerida';
          }
          if (!implante.cbct || !implante.cbct.trim()) {
            newErrors.cbct = 'El CBCT es requerido';
          }
        }
      }

      // Validación de material
      if (!formData.material) {
        newErrors.material = 'Debe seleccionar un material';
      }

      // Validación de oclusión
      if (!formData.oclusionDiseno) {
        newErrors.oclusionDiseno = 'Debe proporcionar información de oclusión';
      } else {
        if (!formData.oclusionDiseno.tipoOclusion) {
          newErrors.tipoOclusion = 'Debe seleccionar el tipo de oclusión';
        }
        if (formData.oclusionDiseno.espacioInteroclusalSuficiente === undefined) {
          newErrors.espacioInteroclusalSuficiente = 'Debe indicar si hay espacio interoclusal suficiente';
        }
        if (formData.oclusionDiseno.espacioInteroclusalSuficiente === false && !formData.oclusionDiseno.solucionEspacioInsuficiente) {
          newErrors.solucionEspacioInsuficiente = 'Debe seleccionar una solución';
        }
      }
    }

    // Validación de términos y condiciones
    if (!formData.aceptaTerminos) {
      newErrors.aceptaTerminos = 'Debe aceptar los términos y condiciones';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const updateFormData = <K extends keyof DentalOrderFormType>(
    key: K,
    value: DentalOrderFormType[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    // Clear error when field is updated
    if (errors[key]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[key];
        return newErrors;
      });
    }
  };

  const generateAISummary = (newData: DentalOrderFormType): string[] => {
    const summary: string[] = [];
    const suggestions: string[] = [];

    // Doctor y Paciente
    if (newData.doctorName && newData.doctorName.trim()) {
      summary.push(`📋 Doctor: ${newData.doctorName}`);
    } else {
      suggestions.push('⚠️ Falta: Nombre del doctor');
    }

    if (newData.patientName && newData.patientName.trim()) {
      summary.push(`👤 Paciente: ${newData.patientName}`);
    } else {
      suggestions.push('⚠️ Falta: Nombre del paciente');
    }

    if (newData.deliveryDate && newData.deliveryDate.trim()) {
      const date = new Date(newData.deliveryDate);
      summary.push(`📅 Fecha de entrega: ${date.toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}`);
    } else {
      suggestions.push('⚠️ Falta: Fecha de entrega');
    }

    // Unidades dentales
    if (newData.selectedTeeth.length > 0) {
      summary.push(`🦷 Unidades: ${newData.selectedTeeth.join(', ')} (${newData.selectedTeeth.length} piezas)`);
    } else {
      suggestions.push('⚠️ Falta: Unidades dentales');
    }

    // Tipos de trabajo
    if (newData.workTypes.length > 0) {
      const workTypesStr = newData.workTypes.map((wt: any) => {
        if (wt.material) return `${wt.type} (${wt.material})`;
        if (wt.subtype) return `${wt.type} (${wt.subtype})`;
        return wt.type;
      }).join(', ');
      summary.push(`🔧 Tipos de trabajo: ${workTypesStr}`);
    }

    // Color
    if (newData.colorInfo.shadeCode) {
      summary.push(`🎨 Color: ${newData.colorInfo.shadeCode}`);
    } else {
      suggestions.push('⚠️ Falta: Color');
    }

    // Material enviado
    const materials = Object.entries(newData.materialSent)
      .filter(([_, value]) => value && value !== '')
      .map(([key, value]) => `${key}: ${value}`);
    if (materials.length > 0) {
      summary.push(`📦 Material enviado: ${materials.length} items`);
    }

    // Tipo de envío
    const submissionLabels = {
      prueba_estructura: 'Prueba de estructura',
      prueba_estetica: 'Prueba estética',
      terminado: 'Terminado'
    };
    summary.push(`✅ Enviar a: ${submissionLabels[newData.submissionType]}`);

    // Combinar resumen con sugerencias
    return [...summary, ...suggestions];
  };

  const handleGenerateWithAI = async () => {
    if (!aiPrompt.trim()) {
      setAiError('Por favor ingrese una descripción del caso');
      return;
    }

    setIsGenerating(true);
    setAiError(null);
    setAiSummary([]);

    try {
      const response = await fetch('/api/generate-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt }),
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error || 'Error al generar con IA');
      }

      // Generar resumen de cambios
      const summary = generateAISummary(result.data);
      setAiSummary(summary);

      // Llenar formulario con datos generados
      setFormData(result.data);
      // NO limpiar el prompt para que el usuario pueda ajustarlo
      setErrors({}); // Limpiar errores
    } catch (error: any) {
      setAiError(error.message || 'Error al generar con IA');
      setAiSummary([]);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg">
      {/* Header */}
      <div className="bg-red-600 text-white px-6 py-4 rounded-t-lg">
        <h1 className="text-xl font-bold">FUSIÓN TALLER DENTAL</h1>
      </div>

      <div className="p-6 space-y-6">
        {/* Doctor and Patient Information */}
        <DoctorPatientInfo
          doctorName={formData.doctorName}
          clinicaConsultorio={formData.clinicaConsultorio}
          telefonoDoctor={formData.telefonoDoctor}
          correoDoctor={formData.correoDoctor}
          patientName={formData.patientName}
          apellidosPaciente={formData.apellidosPaciente}
          numeroExpediente={formData.numeroExpediente}
          edadPaciente={formData.edadPaciente}
          deliveryDate={formData.deliveryDate}
          onDoctorNameChange={(value) => updateFormData('doctorName', value)}
          onClinicaConsultorioChange={(value) => updateFormData('clinicaConsultorio', value)}
          onTelefonoDoctorChange={(value) => updateFormData('telefonoDoctor', value)}
          onCorreoDoctorChange={(value) => updateFormData('correoDoctor', value)}
          onPatientNameChange={(value) => updateFormData('patientName', value)}
          onApellidosPacienteChange={(value) => updateFormData('apellidosPaciente', value)}
          onNumeroExpedienteChange={(value) => updateFormData('numeroExpediente', value)}
          onEdadPacienteChange={(value) => updateFormData('edadPaciente', value)}
          onDeliveryDateChange={(value) => updateFormData('deliveryDate', value)}
          errors={errors}
        />

        <div className="text-xs text-gray-600 italic">
          Favor de enviar el original a Fusión Taller Dental y conservar la copia para el expediente.
        </div>

        {/* Tipo de Caso */}
        <CaseTypeSection
          tipoCaso={formData.tipoCaso}
          motivoGarantia={formData.motivoGarantia}
          seDevuelveTrabajoOriginal={formData.seDevuelveTrabajoOriginal}
          onTipoCasoChange={(value) => updateFormData('tipoCaso', value)}
          onMotivoGarantiaChange={(value) => updateFormData('motivoGarantia', value)}
          onSeDevuelveTrabajoOriginalChange={(value) => updateFormData('seDevuelveTrabajoOriginal', value)}
          errors={errors}
        />

        {/* AI Prompt Section */}
        <div className="border-2 border-red-600 rounded-lg p-4 bg-red-50">
          <h2 className="text-sm font-bold text-red-700 mb-3 uppercase flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Llenar con IA
          </h2>

          <div className="relative">
            <textarea
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Describe el caso dental y presiona 'Generar'. Ejemplo: 'Paciente Juan Pérez, necesita 3 coronas de zirconio en las piezas 16, 17 y 18, color A2, entrega para el 15 de marzo'"
              className="w-full px-3 py-2 pr-12 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 text-gray-900 min-h-[100px] mb-3"
              disabled={isGenerating || isListening}
            />
            <button
              type="button"
              onClick={startListening}
              disabled={isGenerating || isListening || !speechSupported}
              className={`absolute right-2 top-2 p-2 rounded-lg transition-colors ${
                isListening
                  ? 'bg-red-600 text-white animate-pulse'
                  : speechSupported
                  ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
              title={
                !speechSupported
                  ? 'Reconocimiento de voz no disponible en este navegador'
                  : isListening
                  ? 'Escuchando...'
                  : 'Presiona para hablar'
              }
            >
              {isListening ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={handleGenerateWithAI}
            disabled={isGenerating || !aiPrompt.trim()}
            className="w-full px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                Generando con IA...
              </>
            ) : (
              <>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Generar con IA
              </>
            )}
          </button>

          {aiError && (
            <div className="mt-3 text-sm text-red-700 bg-red-100 border border-red-300 rounded p-2">
              {aiError}
            </div>
          )}

          {aiSummary.length > 0 && (
            <div className="mt-3 bg-green-50 border-l-4 border-green-500 rounded p-4">
              <div className="flex items-start">
                <svg className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-green-900 mb-2">
                    ✨ Campos generados por IA
                  </h4>
                  <ul className="space-y-1 text-sm text-green-900">
                    {aiSummary.map((item, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="mr-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-green-700 mt-2 italic">
                    Revisa los campos generados y ajústalos si es necesario antes de enviar.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Tipo de Trabajo y Restauración */}
        <WorkAndRestorationTypeSection
          tipoTrabajo={formData.tipoTrabajo}
          tipoRestauracion={formData.tipoRestauracion}
          onTipoTrabajoChange={(value) => updateFormData('tipoTrabajo', value)}
          onTipoRestauracionChange={(value) => updateFormData('tipoRestauracion', value)}
          errors={errors}
        />

        {/* Tooth Selector */}
        <ToothSelector
          selectedTeeth={formData.selectedTeeth}
          onTeethChange={(teeth) => updateFormData('selectedTeeth', teeth)}
          error={errors.selectedTeeth}
        />

        {/* Secciones condicionales para Restauración */}
        {formData.tipoTrabajo === 'restauracion' && (
          <>
            {/* Tipo de Impresión */}
            <ImpressionTypeSection
              tipoImpresion={formData.tipoImpresion || 'digital'}
              archivoSTL={formData.archivoSTL}
              escanerUtilizado={formData.escanerUtilizado}
              otroEscaner={formData.otroEscaner}
              tipoSilicon={formData.tipoSilicon}
              notaModeloFisico={formData.notaModeloFisico}
              onTipoImpresionChange={(value) => updateFormData('tipoImpresion', value)}
              onArchivoSTLChange={(value) => updateFormData('archivoSTL', value)}
              onEscanerUtilizadoChange={(value) => updateFormData('escanerUtilizado', value)}
              onOtroEscanerChange={(value) => updateFormData('otroEscaner', value)}
              onTipoSiliconChange={(value) => updateFormData('tipoSilicon', value)}
              onNotaModeloFisicoChange={(value) => updateFormData('notaModeloFisico', value)}
              errors={errors}
            />

            {/* Trabajo sobre Implante */}
            <ImplantSection
              trabajoSobreImplante={formData.trabajoSobreImplante || false}
              informacionImplante={formData.informacionImplante}
              onTrabajoSobreImplanteChange={(value) => updateFormData('trabajoSobreImplante', value)}
              onInformacionImplanteChange={(value) => updateFormData('informacionImplante', value)}
              errors={errors}
            />

            {/* Material */}
            <MaterialSection
              material={formData.material}
              onMaterialChange={(value) => updateFormData('material', value)}
              errors={errors}
            />

            {/* Oclusión y Diseño */}
            <OcclusionSection
              oclusionDiseno={formData.oclusionDiseno}
              onOclusionDisenoChange={(value) => updateFormData('oclusionDiseno', value)}
              errors={errors}
            />
          </>
        )}

        {/* Material Sent */}
        <MaterialSentSection
          materialSent={formData.materialSent}
          onMaterialSentChange={(material) => updateFormData('materialSent', material)}
        />

        {/* Color Diagram */}
        <ColorDiagram
          colorInfo={formData.colorInfo}
          onColorInfoChange={(info) => updateFormData('colorInfo', info)}
          submissionType={formData.submissionType}
          onSubmissionTypeChange={(type) => updateFormData('submissionType', type)}
        />

        {/* Instrucciones Finales */}
        <div className="border border-gray-300 rounded p-4">
          <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase">
            Instrucciones Finales
          </h3>

          <div className="space-y-4">
            <div>
              <label htmlFor="observacionesClinicas" className="block text-sm font-medium text-gray-700 mb-1">
                Observaciones clínicas
              </label>
              <textarea
                id="observacionesClinicas"
                value={formData.observacionesClinicas || ''}
                onChange={(e) => updateFormData('observacionesClinicas', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900 min-h-[100px]"
                placeholder="Instrucciones adicionales, observaciones o comentarios..."
              />
            </div>

            <div>
              <label className="flex items-start space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.aceptaTerminos || false}
                  onChange={(e) => updateFormData('aceptaTerminos', e.target.checked)}
                  className={`mt-1 w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500 ${
                    errors.aceptaTerminos ? 'border-red-500' : ''
                  }`}
                />
                <span className="text-sm text-gray-900">
                  Acepto los términos y condiciones. Confirmo que la información proporcionada es correcta. <span className="text-red-600">*</span>
                </span>
              </label>
              {errors.aceptaTerminos && (
                <p className="text-red-600 text-xs mt-1">{errors.aceptaTerminos}</p>
              )}
            </div>
          </div>
        </div>

        {/* Footer Information */}
        <div className="text-xs text-gray-600 text-center border-t pt-4">
          <p>Jalisco 20 B, Colonia Las Palmas, Cuernavaca, Morelos, México 62050</p>
          <p>01 800 849 9431 | www.fusiontallerdeental.mx</p>
          <p className="text-gray-500 mt-2">*Recuerde que nos puede enviar su fotografía a produccion@fusiontallerental.mx</p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-4 pt-4 border-t">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-3 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600 transition-colors"
            >
              Cancelar
            </button>
          )}
          <button
            type="submit"
            className="px-8 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors shadow-md"
          >
            Enviar Orden
          </button>
        </div>

        {/* General Error Display */}
        {Object.keys(errors).length > 0 && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">Por favor corrija los errores antes de enviar.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
