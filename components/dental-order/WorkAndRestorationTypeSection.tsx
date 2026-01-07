'use client';

import { TipoTrabajo, TipoRestauracion } from '@/types/dental-order';

interface WorkAndRestorationTypeSectionProps {
  tipoTrabajo: TipoTrabajo;
  tipoRestauracion?: TipoRestauracion;
  onTipoTrabajoChange: (tipo: TipoTrabajo) => void;
  onTipoRestauracionChange: (tipo: TipoRestauracion) => void;
  errors: Record<string, string>;
}

export function WorkAndRestorationTypeSection({
  tipoTrabajo,
  tipoRestauracion,
  onTipoTrabajoChange,
  onTipoRestauracionChange,
  errors,
}: WorkAndRestorationTypeSectionProps) {
  return (
    <div className="border border-gray-300 rounded p-4">
      <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase">
        Tipo de Trabajo <span className="text-red-600">*</span>
      </h3>

      {/* Tipo de Trabajo */}
      <div className="space-y-2 mb-4">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            name="tipoTrabajo"
            value="restauracion"
            checked={tipoTrabajo === 'restauracion'}
            onChange={(e) => onTipoTrabajoChange(e.target.value as TipoTrabajo)}
            className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
          />
          <span className="text-sm text-gray-900 font-medium">Restauración</span>
        </label>

        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            name="tipoTrabajo"
            value="protesis"
            checked={tipoTrabajo === 'protesis'}
            onChange={(e) => onTipoTrabajoChange(e.target.value as TipoTrabajo)}
            className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
          />
          <span className="text-sm text-gray-900 font-medium">Prótesis</span>
        </label>
      </div>

      {/* Tipo de Restauración (condicional) */}
      {tipoTrabajo === 'restauracion' && (
        <div className="mt-4 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tipo de Restauración <span className="text-red-600">*</span>
          </label>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {[
              { value: 'corona', label: 'Corona' },
              { value: 'puente', label: 'Puente' },
              { value: 'carilla', label: 'Carilla' },
              { value: 'incrustacion', label: 'Incrustación (Inlay/Onlay)' },
              { value: 'provisional', label: 'Provisional' },
              { value: 'encerado_diagnostico', label: 'Encerado diagnóstico' },
            ].map((option) => (
              <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="tipoRestauracion"
                  value={option.value}
                  checked={tipoRestauracion === option.value}
                  onChange={(e) => onTipoRestauracionChange(e.target.value as TipoRestauracion)}
                  className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
                />
                <span className="text-sm text-gray-900">{option.label}</span>
              </label>
            ))}
          </div>

          {errors.tipoRestauracion && (
            <p className="text-red-600 text-xs mt-2">{errors.tipoRestauracion}</p>
          )}
        </div>
      )}

      {/* Placeholder para Prótesis */}
      {tipoTrabajo === 'protesis' && (
        <div className="mt-4 p-4 bg-gray-100 border-l-4 border-gray-400 rounded">
          <p className="text-sm text-gray-700 italic">
            Funcionalidad de Prótesis disponible próximamente.
          </p>
        </div>
      )}

      {errors.tipoTrabajo && <p className="text-red-600 text-xs mt-2">{errors.tipoTrabajo}</p>}
    </div>
  );
}
