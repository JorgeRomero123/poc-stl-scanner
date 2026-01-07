'use client';

import { TipoCaso } from '@/types/dental-order';

interface CaseTypeSectionProps {
  tipoCaso: TipoCaso;
  motivoGarantia?: string;
  seDevuelveTrabajoOriginal?: boolean;
  onTipoCasoChange: (tipoCaso: TipoCaso) => void;
  onMotivoGarantiaChange: (motivo: string) => void;
  onSeDevuelveTrabajoOriginalChange: (seDevuelve: boolean) => void;
  errors: Record<string, string>;
}

export function CaseTypeSection({
  tipoCaso,
  motivoGarantia,
  seDevuelveTrabajoOriginal,
  onTipoCasoChange,
  onMotivoGarantiaChange,
  onSeDevuelveTrabajoOriginalChange,
  errors,
}: CaseTypeSectionProps) {
  return (
    <div className="border border-gray-300 rounded p-4">
      <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase">
        Tipo de Caso <span className="text-red-600">*</span>
      </h3>

      {/* Opciones de tipo de caso */}
      <div className="space-y-2 mb-4">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            name="tipoCaso"
            value="nuevo"
            checked={tipoCaso === 'nuevo'}
            onChange={(e) => onTipoCasoChange(e.target.value as TipoCaso)}
            className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
          />
          <span className="text-sm text-gray-900 font-medium">Caso nuevo</span>
        </label>

        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            name="tipoCaso"
            value="garantia"
            checked={tipoCaso === 'garantia'}
            onChange={(e) => onTipoCasoChange(e.target.value as TipoCaso)}
            className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
          />
          <span className="text-sm text-gray-900 font-medium">Solicitud de garantía</span>
        </label>

        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            name="tipoCaso"
            value="ajuste"
            checked={tipoCaso === 'ajuste'}
            onChange={(e) => onTipoCasoChange(e.target.value as TipoCaso)}
            className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
          />
          <span className="text-sm text-gray-900 font-medium">Ajuste</span>
        </label>
      </div>

      {/* Campos condicionales para garantía */}
      {tipoCaso === 'garantia' && (
        <div className="mt-4 p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded space-y-3">
          <div>
            <label htmlFor="motivoGarantia" className="block text-sm font-medium text-gray-700 mb-1">
              Motivo de la garantía <span className="text-red-600">*</span>
            </label>
            <textarea
              id="motivoGarantia"
              value={motivoGarantia || ''}
              onChange={(e) => onMotivoGarantiaChange(e.target.value)}
              className={`w-full px-3 py-2 border ${
                errors.motivoGarantia ? 'border-red-500' : 'border-gray-300'
              } rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900 min-h-[80px]`}
              placeholder="Describa el motivo de la solicitud de garantía..."
            />
            {errors.motivoGarantia && (
              <p className="text-red-600 text-xs mt-1">{errors.motivoGarantia}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ¿Se devuelve el trabajo original? <span className="text-red-600">*</span>
            </label>
            <div className="flex gap-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="seDevuelveTrabajoOriginal"
                  checked={seDevuelveTrabajoOriginal === true}
                  onChange={() => onSeDevuelveTrabajoOriginalChange(true)}
                  className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
                />
                <span className="text-sm text-gray-900 font-medium">Sí</span>
              </label>

              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="seDevuelveTrabajoOriginal"
                  checked={seDevuelveTrabajoOriginal === false}
                  onChange={() => onSeDevuelveTrabajoOriginalChange(false)}
                  className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
                />
                <span className="text-sm text-gray-900 font-medium">No</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {errors.tipoCaso && <p className="text-red-600 text-xs mt-2">{errors.tipoCaso}</p>}
    </div>
  );
}
