'use client';

import { useState } from 'react';
import { WorkType } from '@/types/dental-order';

interface WorkTypeSelectorProps {
  workTypes: WorkType[];
  onWorkTypesChange: (types: WorkType[]) => void;
  error?: string;
}

export function WorkTypeSelector({ workTypes, onWorkTypesChange, error }: WorkTypeSelectorProps) {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const hasWorkType = (type: string) => {
    return workTypes.some((wt) => wt.type === type);
  };

  const toggleWorkType = (workType: WorkType) => {
    const existingIndex = workTypes.findIndex((wt) => wt.type === workType.type);
    if (existingIndex >= 0) {
      onWorkTypesChange(workTypes.filter((_, i) => i !== existingIndex));
      if (activeSection === workType.type) {
        setActiveSection(null);
      }
    } else {
      onWorkTypesChange([...workTypes, workType]);
      setActiveSection(workType.type);
    }
  };

  return (
    <div className="border border-gray-300 rounded p-4">
      <h3 className="text-sm font-bold text-red-600 mb-4 uppercase">Tipo de Trabajo</h3>

      <div className="space-y-4">
        {/* Carillas */}
        <div>
          <div className="font-semibold text-sm mb-2 text-gray-900">Carillas:</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={hasWorkType('carillas')}
                onChange={() =>
                  toggleWorkType({ type: 'carillas', material: 'microcarilla' })
                }
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="text-sm text-gray-900 font-medium">Microcarilla</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={
                  workTypes.some(
                    (wt) => wt.type === 'carillas' && wt.material === 'refractaria'
                  )
                }
                onChange={() =>
                  toggleWorkType({ type: 'carillas', material: 'refractaria' })
                }
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="text-sm text-gray-900 font-medium">Refractaria</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={
                  workTypes.some(
                    (wt) => wt.type === 'carillas' && wt.material === 'estratificada_emax'
                  )
                }
                onChange={() =>
                  toggleWorkType({ type: 'carillas', material: 'estratificada_emax' })
                }
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="text-sm text-gray-900 font-medium">Estratificada E.max</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={
                  workTypes.some(
                    (wt) => wt.type === 'carillas' && wt.material === 'monolitica_emax'
                  )
                }
                onChange={() =>
                  toggleWorkType({ type: 'carillas', material: 'monolitica_emax' })
                }
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="text-sm text-gray-900 font-medium">Monolítica E.max</span>
            </label>
          </div>
        </div>

        {/* Zirconio */}
        <div>
          <div className="font-semibold text-sm mb-2 text-gray-900">Zirconio:</div>
          <div className="grid grid-cols-2 gap-2">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={
                  workTypes.some(
                    (wt) => wt.type === 'zirconio' && wt.material === 'monolitica_prettau'
                  )
                }
                onChange={() =>
                  toggleWorkType({ type: 'zirconio', material: 'monolitica_prettau' })
                }
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="text-sm text-gray-900 font-medium">Monolítica (Prettau)</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={
                  workTypes.some(
                    (wt) => wt.type === 'zirconio' && wt.material === 'estratificada'
                  )
                }
                onChange={() =>
                  toggleWorkType({ type: 'zirconio', material: 'estratificada' })
                }
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="text-sm text-gray-900 font-medium">Estratificada</span>
            </label>
          </div>
        </div>

        {/* E.max */}
        <div>
          <div className="font-semibold text-sm mb-2 text-gray-900">E.max:</div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={
                  workTypes.some((wt) => wt.type === 'emax' && wt.material === 'monolitica')
                }
                onChange={() => toggleWorkType({ type: 'emax', material: 'monolitica' })}
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="text-sm text-gray-900 font-medium">Monolítica</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={
                  workTypes.some((wt) => wt.type === 'emax' && wt.material === 'estratificada')
                }
                onChange={() =>
                  toggleWorkType({ type: 'emax', material: 'estratificada' })
                }
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="text-sm text-gray-900 font-medium">Estratificada</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={
                  workTypes.some((wt) => wt.type === 'emax' && wt.material === 'inlay_onlay')
                }
                onChange={() => toggleWorkType({ type: 'emax', material: 'inlay_onlay' })}
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="text-sm text-gray-900 font-medium">Inlay/Onlay</span>
            </label>
          </div>
        </div>

        {/* Metalocerámica */}
        <div>
          <div className="font-semibold text-sm mb-2 text-gray-900">Metalocerámica:</div>
          <div className="space-y-2">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={
                    workTypes.some(
                      (wt) => wt.type === 'metaloceramica' && wt.material === 'corona'
                    )
                  }
                  onChange={() =>
                    toggleWorkType({ type: 'metaloceramica', material: 'corona' })
                  }
                  className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                />
                <span className="text-sm text-gray-900 font-medium">Corona</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={
                    workTypes.some(
                      (wt) => wt.type === 'metaloceramica' && wt.material === 'total_metalica'
                    )
                  }
                  onChange={() =>
                    toggleWorkType({ type: 'metaloceramica', material: 'total_metalica' })
                  }
                  className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                />
                <span className="text-sm text-gray-900 font-medium">Total metálica</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={
                    workTypes.some(
                      (wt) => wt.type === 'metaloceramica' && wt.material === 'inlay_onlay'
                    )
                  }
                  onChange={() =>
                    toggleWorkType({ type: 'metaloceramica', material: 'inlay_onlay' })
                  }
                  className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                />
                <span className="text-sm text-gray-900 font-medium">Inlay/Onlay</span>
              </label>
            </div>
          </div>
        </div>

        {/* Adoro */}
        <div>
          <div className="font-semibold text-sm mb-2 text-gray-900">Adoro:</div>
          <div className="grid grid-cols-2 gap-2">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={
                  workTypes.some((wt) => wt.type === 'adoro' && wt.material === 'corona')
                }
                onChange={() => toggleWorkType({ type: 'adoro', material: 'corona' })}
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="text-sm text-gray-900 font-medium">Corona</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={
                  workTypes.some((wt) => wt.type === 'adoro' && wt.material === 'inlay_onlay')
                }
                onChange={() => toggleWorkType({ type: 'adoro', material: 'inlay_onlay' })}
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="text-sm text-gray-900 font-medium">Inlay/Onlay</span>
            </label>
          </div>
        </div>

        {/* Otros */}
        <div>
          <div className="font-semibold text-sm mb-2 text-gray-900">Otros:</div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={
                  workTypes.some(
                    (wt) => wt.type === 'otros' && wt.subtype === 'corona_captek'
                  )
                }
                onChange={() =>
                  toggleWorkType({ type: 'otros', subtype: 'corona_captek' })
                }
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="text-sm text-gray-900 font-medium">Corona Captek</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={
                  workTypes.some(
                    (wt) => wt.type === 'otros' && wt.subtype === 'encerado_diagnostico'
                  )
                }
                onChange={() =>
                  toggleWorkType({ type: 'otros', subtype: 'encerado_diagnostico' })
                }
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="text-sm text-gray-900 font-medium">Encerado de Diagnóstico</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={
                  workTypes.some(
                    (wt) => wt.type === 'otros' && wt.subtype === 'provisionales'
                  )
                }
                onChange={() => toggleWorkType({ type: 'otros', subtype: 'provisionales' })}
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="text-sm text-gray-900 font-medium">Provisionales</span>
            </label>
          </div>
        </div>
      </div>

      {error && <p className="text-red-600 text-xs mt-3">{error}</p>}
    </div>
  );
}
