import {
  DentalOrderForm,
  DentalOrderValidation,
} from '@/types/dental-order';

export function validateDentalOrderForm(
  formData: DentalOrderForm
): DentalOrderValidation {
  const errors: DentalOrderValidation['errors'] = [];
  const warnings: DentalOrderValidation['warnings'] = [];

  // Validación de campos requeridos
  if (!formData.doctorName.trim()) {
    errors.push({
      field: 'doctorName',
      message: 'El nombre del doctor es requerido',
    });
  }

  if (!formData.patientName.trim()) {
    errors.push({
      field: 'patientName',
      message: 'El nombre del paciente es requerido',
    });
  }

  if (!formData.deliveryDate) {
    errors.push({
      field: 'deliveryDate',
      message: 'La fecha de entrega es requerida',
    });
  } else {
    // Verificar si la fecha de entrega es en el pasado
    const deliveryDate = new Date(formData.deliveryDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (deliveryDate < today) {
      warnings.push({
        field: 'deliveryDate',
        message: 'La fecha de entrega está en el pasado',
      });
    }
  }

  // Validación de selección de dientes
  if (formData.selectedTeeth.length === 0) {
    errors.push({
      field: 'selectedTeeth',
      message: 'Debe seleccionar al menos una unidad dental',
    });
  }

  // Validación de tipo de trabajo
  if (formData.workTypes.length === 0) {
    errors.push({
      field: 'workTypes',
      message: 'Debe seleccionar al menos un tipo de trabajo',
    });
  }

  // Advertencias de información de color
  if (!formData.colorInfo.shadeCode && !formData.colorInfo.customColor) {
    warnings.push({
      field: 'colorInfo',
      message: 'No se ha seleccionado ningún color',
    });
  }

  // Advertencias de material enviado
  const materialKeys = Object.keys(formData.materialSent);
  if (materialKeys.length === 0 || materialKeys.every(key => !formData.materialSent[key as keyof typeof formData.materialSent])) {
    warnings.push({
      field: 'materialSent',
      message: 'No se ha especificado ningún material enviado',
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

export function getFormCompletionPercentage(formData: DentalOrderForm): number {
  let totalFields = 0;
  let completedFields = 0;

  // Información del Doctor y Paciente (3 campos)
  totalFields += 3;
  if (formData.doctorName.trim()) completedFields++;
  if (formData.patientName.trim()) completedFields++;
  if (formData.deliveryDate) completedFields++;

  // Dientes Seleccionados (1 campo)
  totalFields += 1;
  if (formData.selectedTeeth.length > 0) completedFields++;

  // Tipos de Trabajo (1 campo)
  totalFields += 1;
  if (formData.workTypes.length > 0) completedFields++;

  // Material Enviado (1 campo)
  totalFields += 1;
  if (Object.keys(formData.materialSent).some(key => formData.materialSent[key as keyof typeof formData.materialSent])) {
    completedFields++;
  }

  // Información de Color (1 campo)
  totalFields += 1;
  if (formData.colorInfo.shadeCode || formData.colorInfo.customColor) {
    completedFields++;
  }

  return Math.round((completedFields / totalFields) * 100);
}
