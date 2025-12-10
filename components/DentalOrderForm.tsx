'use client';

import { useState } from 'react';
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
} from '@/types/dental-order';
import { DoctorPatientInfo } from './dental-order/DoctorPatientInfo';
import { ToothSelector } from './dental-order/ToothSelector';
import { WorkTypeSelector } from './dental-order/WorkTypeSelector';
import { MaterialSentSection } from './dental-order/MaterialSentSection';
import { ColorDiagram } from './dental-order/ColorDiagram';

interface DentalOrderFormProps {
  onSubmit: (formData: DentalOrderFormType) => void;
  onCancel?: () => void;
}

export function DentalOrderForm({ onSubmit, onCancel }: DentalOrderFormProps) {
  const [formData, setFormData] = useState<DentalOrderFormType>({
    doctorName: '',
    patientName: '',
    deliveryDate: '',
    selectedTeeth: [],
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
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // AI Generation state
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.doctorName.trim()) {
      newErrors.doctorName = 'El nombre del doctor es requerido';
    }

    if (!formData.patientName.trim()) {
      newErrors.patientName = 'El nombre del paciente es requerido';
    }

    if (!formData.deliveryDate) {
      newErrors.deliveryDate = 'La fecha de entrega es requerida';
    }

    if (formData.selectedTeeth.length === 0) {
      newErrors.selectedTeeth = 'Debe seleccionar al menos una unidad dental';
    }

    if (formData.workTypes.length === 0) {
      newErrors.workTypes = 'Debe seleccionar al menos un tipo de trabajo';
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

  const handleGenerateWithAI = async () => {
    if (!aiPrompt.trim()) {
      setAiError('Por favor ingrese una descripción del caso');
      return;
    }

    setIsGenerating(true);
    setAiError(null);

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

      // Llenar formulario con datos generados
      setFormData(result.data);
      // NO limpiar el prompt para que el usuario pueda ajustarlo
      setErrors({}); // Limpiar errores
    } catch (error: any) {
      setAiError(error.message || 'Error al generar con IA');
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
          patientName={formData.patientName}
          deliveryDate={formData.deliveryDate}
          onDoctorNameChange={(value) => updateFormData('doctorName', value)}
          onPatientNameChange={(value) => updateFormData('patientName', value)}
          onDeliveryDateChange={(value) => updateFormData('deliveryDate', value)}
          errors={errors}
        />

        <div className="text-xs text-gray-600 italic">
          Favor de enviar el original a Fusión Taller Dental y conservar la copia para el expediente.
        </div>

        {/* AI Prompt Section */}
        <div className="border-2 border-red-600 rounded-lg p-4 bg-red-50">
          <h2 className="text-sm font-bold text-red-700 mb-3 uppercase flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Llenar con IA
          </h2>

          <textarea
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            placeholder="Describe el caso dental y presiona 'Generar'. Ejemplo: 'Paciente Juan Pérez, necesita 3 coronas de zirconio en las piezas 16, 17 y 18, color A2, entrega para el 15 de marzo'"
            className="w-full px-3 py-2 border border-red-300 rounded-lg focus:ring-2 focus:ring-red-500 text-gray-900 min-h-[100px] mb-3"
            disabled={isGenerating}
          />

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
        </div>

        {/* Tooth Selector */}
        <ToothSelector
          selectedTeeth={formData.selectedTeeth}
          onTeethChange={(teeth) => updateFormData('selectedTeeth', teeth)}
          error={errors.selectedTeeth}
        />

        {/* Work Type Selector */}
        <WorkTypeSelector
          workTypes={formData.workTypes}
          onWorkTypesChange={(types) => updateFormData('workTypes', types)}
          error={errors.workTypes}
        />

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
