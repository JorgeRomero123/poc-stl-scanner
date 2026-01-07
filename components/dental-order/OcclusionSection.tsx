'use client';

import { OclusionDiseno, TipoOclusion, SolucionEspacioInsuficiente } from '@/types/dental-order';

interface OcclusionSectionProps {
  oclusionDiseno?: OclusionDiseno;
  onOclusionDisenoChange: (oclusionDiseno: OclusionDiseno) => void;
  errors: Record<string, string>;
}

export function OcclusionSection({
  oclusionDiseno,
  onOclusionDisenoChange,
  errors,
}: OcclusionSectionProps) {
  const handleTipoOclusionChange = (tipoOclusion: TipoOclusion) => {
    onOclusionDisenoChange({
      ...oclusionDiseno,
      tipoOclusion,
    } as OclusionDiseno);
  };

  const handleEspacioChange = (espacioSuficiente: boolean) => {
    const newOclusionDiseno = {
      ...oclusionDiseno,
      espacioInteroclusalSuficiente: espacioSuficiente,
    } as OclusionDiseno;

    // Limpiar solución si ahora hay espacio suficiente
    if (espacioSuficiente) {
      delete newOclusionDiseno.solucionEspacioInsuficiente;
    }

    onOclusionDisenoChange(newOclusionDiseno);
  };

  const handleSolucionChange = (solucion: SolucionEspacioInsuficiente) => {
    onOclusionDisenoChange({
      ...oclusionDiseno,
      solucionEspacioInsuficiente: solucion,
    } as OclusionDiseno);
  };

  return (
    <div className="border border-gray-300 rounded p-4">
      <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase">
        Oclusión y Diseño
      </h3>

      <div className="space-y-4">
        {/* Tipo de Oclusión */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tipo de oclusión <span className="text-red-600">*</span>
          </label>
          <div className="space-y-2">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="tipoOclusion"
                value="normal"
                checked={oclusionDiseno?.tipoOclusion === 'normal'}
                onChange={(e) => handleTipoOclusionChange(e.target.value as TipoOclusion)}
                className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
              />
              <span className="text-sm text-gray-900">Normal</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="tipoOclusion"
                value="mordida_profunda"
                checked={oclusionDiseno?.tipoOclusion === 'mordida_profunda'}
                onChange={(e) => handleTipoOclusionChange(e.target.value as TipoOclusion)}
                className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
              />
              <span className="text-sm text-gray-900">Mordida profunda</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="tipoOclusion"
                value="mordida_abierta"
                checked={oclusionDiseno?.tipoOclusion === 'mordida_abierta'}
                onChange={(e) => handleTipoOclusionChange(e.target.value as TipoOclusion)}
                className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
              />
              <span className="text-sm text-gray-900">Mordida abierta</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="tipoOclusion"
                value="bruxismo"
                checked={oclusionDiseno?.tipoOclusion === 'bruxismo'}
                onChange={(e) => handleTipoOclusionChange(e.target.value as TipoOclusion)}
                className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
              />
              <span className="text-sm text-gray-900">Bruxismo</span>
            </label>
          </div>
          {errors.tipoOclusion && (
            <p className="text-red-600 text-xs mt-1">{errors.tipoOclusion}</p>
          )}
        </div>

        {/* Espacio Interoclusal */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            ¿Existe espacio interoclusal suficiente? <span className="text-red-600">*</span>
          </label>
          <div className="flex gap-4">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="espacioInteroclusal"
                checked={oclusionDiseno?.espacioInteroclusalSuficiente === true}
                onChange={() => handleEspacioChange(true)}
                className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
              />
              <span className="text-sm text-gray-900 font-medium">Sí</span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="espacioInteroclusal"
                checked={oclusionDiseno?.espacioInteroclusalSuficiente === false}
                onChange={() => handleEspacioChange(false)}
                className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
              />
              <span className="text-sm text-gray-900 font-medium">No</span>
            </label>
          </div>
          {errors.espacioInteroclusalSuficiente && (
            <p className="text-red-600 text-xs mt-1">{errors.espacioInteroclusalSuficiente}</p>
          )}
        </div>

        {/* Solución si no hay espacio (condicional) */}
        {oclusionDiseno?.espacioInteroclusalSuficiente === false && (
          <div className="p-4 bg-orange-50 border-l-4 border-orange-500 rounded">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Solución recomendada <span className="text-red-600">*</span>
            </label>
            <div className="space-y-2">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="solucionEspacioInsuficiente"
                  value="llamar_doctor"
                  checked={oclusionDiseno?.solucionEspacioInsuficiente === 'llamar_doctor'}
                  onChange={(e) => handleSolucionChange(e.target.value as SolucionEspacioInsuficiente)}
                  className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
                />
                <span className="text-sm text-gray-900">Llamar al doctor</span>
              </label>

              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="solucionEspacioInsuficiente"
                  value="metal_oclusal"
                  checked={oclusionDiseno?.solucionEspacioInsuficiente === 'metal_oclusal'}
                  onChange={(e) => handleSolucionChange(e.target.value as SolucionEspacioInsuficiente)}
                  className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
                />
                <span className="text-sm text-gray-900">Metal oclusal</span>
              </label>

              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="solucionEspacioInsuficiente"
                  value="desgastar_antagonista"
                  checked={oclusionDiseno?.solucionEspacioInsuficiente === 'desgastar_antagonista'}
                  onChange={(e) => handleSolucionChange(e.target.value as SolucionEspacioInsuficiente)}
                  className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
                />
                <span className="text-sm text-gray-900">Desgastar antagonista</span>
              </label>
            </div>
            {errors.solucionEspacioInsuficiente && (
              <p className="text-red-600 text-xs mt-1">{errors.solucionEspacioInsuficiente}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
