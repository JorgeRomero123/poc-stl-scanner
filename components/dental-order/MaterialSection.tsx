'use client';

import { Material } from '@/types/dental-order';

interface MaterialSectionProps {
  material?: Material;
  onMaterialChange: (material: Material) => void;
  errors: Record<string, string>;
}

export function MaterialSection({
  material,
  onMaterialChange,
  errors,
}: MaterialSectionProps) {
  return (
    <div className="border border-gray-300 rounded p-4">
      <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase">
        Material <span className="text-red-600">*</span>
      </h3>

      <div className="space-y-4">
        {/* Cerámicos */}
        <div>
          <h4 className="text-xs font-semibold text-gray-700 mb-2 uppercase">Cerámicos</h4>
          <div className="space-y-2">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="material"
                value="zirconia_monolitica"
                checked={material === 'zirconia_monolitica'}
                onChange={(e) => onMaterialChange(e.target.value as Material)}
                className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
              />
              <span className="text-sm text-gray-900">Zirconia monolítica</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="material"
                value="zirconia_estratificada"
                checked={material === 'zirconia_estratificada'}
                onChange={(e) => onMaterialChange(e.target.value as Material)}
                className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
              />
              <span className="text-sm text-gray-900">Zirconia estratificada</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="material"
                value="disilicato_litio"
                checked={material === 'disilicato_litio'}
                onChange={(e) => onMaterialChange(e.target.value as Material)}
                className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
              />
              <span className="text-sm text-gray-900">Disilicato de litio</span>
            </label>
          </div>
        </div>

        {/* Metales */}
        <div>
          <h4 className="text-xs font-semibold text-gray-700 mb-2 uppercase">Metales</h4>
          <div className="space-y-2">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="material"
                value="no_precioso"
                checked={material === 'no_precioso'}
                onChange={(e) => onMaterialChange(e.target.value as Material)}
                className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
              />
              <span className="text-sm text-gray-900">No precioso</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="material"
                value="precioso"
                checked={material === 'precioso'}
                onChange={(e) => onMaterialChange(e.target.value as Material)}
                className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
              />
              <span className="text-sm text-gray-900">Precioso</span>
            </label>
          </div>
        </div>

        {/* Resinas */}
        <div>
          <h4 className="text-xs font-semibold text-gray-700 mb-2 uppercase">Resinas</h4>
          <div className="space-y-2">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="material"
                value="pmma"
                checked={material === 'pmma'}
                onChange={(e) => onMaterialChange(e.target.value as Material)}
                className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
              />
              <span className="text-sm text-gray-900">PMMA</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="material"
                value="resina_flexible"
                checked={material === 'resina_flexible'}
                onChange={(e) => onMaterialChange(e.target.value as Material)}
                className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
              />
              <span className="text-sm text-gray-900">Resina flexible</span>
            </label>
          </div>
        </div>
      </div>

      {errors.material && <p className="text-red-600 text-xs mt-2">{errors.material}</p>}
    </div>
  );
}
