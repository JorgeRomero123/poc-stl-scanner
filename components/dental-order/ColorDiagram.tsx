'use client';

import {
  ColorInformation,
  ShadeCode,
  ShadeType,
  TextureType,
  GlossType,
  MamelonType,
  TranslucencyLevel,
  SubmissionType,
} from '@/types/dental-order';

interface ColorDiagramProps {
  colorInfo: ColorInformation;
  onColorInfoChange: (info: ColorInformation) => void;
  submissionType: SubmissionType;
  onSubmissionTypeChange: (type: SubmissionType) => void;
}

const shadeGroups: Record<ShadeType, ShadeCode[]> = {
  MARRON_ROJO: ['A1', 'A2', 'A3', 'A3.5', 'A4'],
  MARRON_AMARILLO: ['B1', 'B2', 'B3', 'B4'],
  GRIS: ['C1', 'C2', 'C3', 'C4'],
  MARRON_GRIS: ['D2', 'D3', 'D4'],
};

export function ColorDiagram({
  colorInfo,
  onColorInfoChange,
  submissionType,
  onSubmissionTypeChange,
}: ColorDiagramProps) {
  const updateShade = (shadeType: ShadeType, shadeCode: ShadeCode) => {
    onColorInfoChange({
      ...colorInfo,
      shadeType,
      shadeCode,
    });
  };

  const toggleTexture = (texture: TextureType) => {
    const newTextures = colorInfo.texture.includes(texture)
      ? colorInfo.texture.filter((t) => t !== texture)
      : [...colorInfo.texture, texture];
    onColorInfoChange({ ...colorInfo, texture: newTextures });
  };

  const toggleGloss = (gloss: GlossType) => {
    const newGloss = colorInfo.gloss.includes(gloss)
      ? colorInfo.gloss.filter((g) => g !== gloss)
      : [...colorInfo.gloss, gloss];
    onColorInfoChange({ ...colorInfo, gloss: newGloss });
  };

  const setMamelones = (value: MamelonType) => {
    onColorInfoChange({ ...colorInfo, mamelones: value });
  };

  const setTranslucency = (level: TranslucencyLevel) => {
    let description: 'nada_traslucido' | 'muy_traslucido' | 'medio';
    if (level <= 3) description = 'nada_traslucido';
    else if (level >= 8) description = 'muy_traslucido';
    else description = 'medio';

    onColorInfoChange({
      ...colorInfo,
      translucency: { level, description },
    });
  };

  return (
    <div className="border border-gray-300 rounded p-4">
      <h3 className="text-sm font-bold text-red-600 mb-4 uppercase">Diagrama de Color</h3>

      {/* Tooth Diagram */}
      <div className="mb-4 p-4 bg-gray-50 rounded flex justify-center">
        <svg width="300" height="100" viewBox="0 0 300 100" className="text-gray-400">
          {/* Simplified tooth diagram */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <ellipse
              key={i}
              cx={25 + i * 50}
              cy="50"
              rx="20"
              ry="35"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
          ))}
        </svg>
      </div>

      {/* Shade Selection */}
      <div className="mb-4">
        <div className="text-xs font-semibold text-gray-900 mb-2">Color:</div>
        <div className="grid grid-cols-4 gap-2">
          {Object.entries(shadeGroups).map(([type, codes]) => (
            <div key={type} className="space-y-1">
              <div className="text-xs text-gray-900 font-semibold">
                {type === 'MARRON_ROJO' && 'Marrón Rojo'}
                {type === 'MARRON_AMARILLO' && 'Marrón Amarillo'}
                {type === 'GRIS' && 'Gris'}
                {type === 'MARRON_GRIS' && 'Marrón Gris'}
              </div>
              {codes.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => updateShade(type as ShadeType, code)}
                  className={`w-full px-2 py-1 text-xs rounded border ${
                    colorInfo.shadeType === type && colorInfo.shadeCode === code
                      ? 'bg-red-600 text-white border-red-700'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-2">
          <input
            type="text"
            value={colorInfo.customColor || ''}
            onChange={(e) =>
              onColorInfoChange({ ...colorInfo, customColor: e.target.value })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded text-sm text-gray-900"
            placeholder="Color personalizado..."
          />
        </div>
      </div>

      {/* Texture */}
      <div className="mb-4">
        <div className="text-xs font-semibold text-gray-900 mb-2">Textura:</div>
        <div className="flex gap-2 flex-wrap">
          {(['rugoso', 'liso', 'mate', 'brillo'] as TextureType[]).map((texture) => (
            <label key={texture} className="flex items-center space-x-1">
              <input
                type="checkbox"
                checked={colorInfo.texture.includes(texture)}
                onChange={() => toggleTexture(texture)}
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="text-xs capitalize text-gray-900 font-medium">{texture}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Gloss */}
      <div className="mb-4">
        <div className="text-xs font-semibold text-gray-900 mb-2">Glaseado:</div>
        <div className="flex gap-2">
          {(['mate', 'glaseado'] as GlossType[]).map((gloss) => (
            <label key={gloss} className="flex items-center space-x-1">
              <input
                type="checkbox"
                checked={colorInfo.gloss.includes(gloss)}
                onChange={() => toggleGloss(gloss)}
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span className="text-xs capitalize text-gray-900 font-medium">{gloss}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Mamelones */}
      <div className="mb-4">
        <div className="text-xs font-semibold text-gray-900 mb-2">Mamelones:</div>
        <div className="flex gap-4">
          <label className="flex items-center space-x-1">
            <input
              type="radio"
              name="mamelones"
              checked={colorInfo.mamelones === 'si'}
              onChange={() => setMamelones('si')}
              className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
            />
            <span className="text-xs text-gray-900 font-medium">Sí</span>
          </label>
          <label className="flex items-center space-x-1">
            <input
              type="radio"
              name="mamelones"
              checked={colorInfo.mamelones === 'no'}
              onChange={() => setMamelones('no')}
              className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
            />
            <span className="text-xs text-gray-900 font-medium">No</span>
          </label>
        </div>
      </div>

      {/* Translucency */}
      <div className="mb-4">
        <div className="text-xs font-semibold text-gray-900 mb-2">
          Translucidez: {colorInfo.translucency.level}/10
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-900 font-medium">Nada</span>
          <input
            type="range"
            min="1"
            max="10"
            value={colorInfo.translucency.level}
            onChange={(e) => setTranslucency(parseInt(e.target.value) as TranslucencyLevel)}
            className="flex-1"
          />
          <span className="text-xs text-gray-900 font-medium">Muy</span>
        </div>
      </div>

      {/* Submission Type */}
      <div>
        <div className="text-xs font-semibold text-red-600 mb-2 uppercase">Enviar a:</div>
        <div className="space-y-1">
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="submissionType"
              checked={submissionType === 'prueba_estructura'}
              onChange={() => onSubmissionTypeChange('prueba_estructura')}
              className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
            />
            <span className="text-sm text-gray-900 font-medium">Prueba de estructura</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="submissionType"
              checked={submissionType === 'prueba_estetica'}
              onChange={() => onSubmissionTypeChange('prueba_estetica')}
              className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
            />
            <span className="text-sm text-gray-900 font-medium">Prueba estética</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="radio"
              name="submissionType"
              checked={submissionType === 'terminado'}
              onChange={() => onSubmissionTypeChange('terminado')}
              className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
            />
            <span className="text-sm text-gray-900 font-medium">Terminado</span>
          </label>
        </div>
      </div>
    </div>
  );
}
