'use client';

import { TipoImpresion, EscanerIntraoral, TipoSilicon } from '@/types/dental-order';

interface ImpressionTypeSectionProps {
  tipoImpresion: TipoImpresion;
  archivoSTL?: string;
  escanerUtilizado?: EscanerIntraoral;
  otroEscaner?: string;
  tipoSilicon?: TipoSilicon;
  notaModeloFisico?: string;
  onTipoImpresionChange: (tipo: TipoImpresion) => void;
  onArchivoSTLChange: (archivo: string) => void;
  onEscanerUtilizadoChange: (escaner: EscanerIntraoral) => void;
  onOtroEscanerChange: (otro: string) => void;
  onTipoSiliconChange: (tipo: TipoSilicon) => void;
  onNotaModeloFisicoChange: (nota: string) => void;
  errors: Record<string, string>;
}

export function ImpressionTypeSection({
  tipoImpresion,
  archivoSTL,
  escanerUtilizado,
  otroEscaner,
  tipoSilicon,
  notaModeloFisico,
  onTipoImpresionChange,
  onArchivoSTLChange,
  onEscanerUtilizadoChange,
  onOtroEscanerChange,
  onTipoSiliconChange,
  onNotaModeloFisicoChange,
  errors,
}: ImpressionTypeSectionProps) {
  return (
    <div className="border border-gray-300 rounded p-4">
      <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase">
        Tipo de Impresión <span className="text-red-600">*</span>
      </h3>

      {/* Tipo de Impresión */}
      <div className="space-y-2 mb-4">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            name="tipoImpresion"
            value="digital"
            checked={tipoImpresion === 'digital'}
            onChange={(e) => onTipoImpresionChange(e.target.value as TipoImpresion)}
            className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
          />
          <span className="text-sm text-gray-900 font-medium">Digital</span>
        </label>

        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            name="tipoImpresion"
            value="convencional"
            checked={tipoImpresion === 'convencional'}
            onChange={(e) => onTipoImpresionChange(e.target.value as TipoImpresion)}
            className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
          />
          <span className="text-sm text-gray-900 font-medium">Convencional</span>
        </label>
      </div>

      {/* Campos condicionales para Digital */}
      {tipoImpresion === 'digital' && (
        <div className="mt-4 p-4 bg-purple-50 border-l-4 border-purple-500 rounded space-y-3">
          <div>
            <label htmlFor="archivoSTL" className="block text-sm font-medium text-gray-700 mb-1">
              Escaneo intraoral (STL) <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              id="archivoSTL"
              value={archivoSTL || ''}
              onChange={(e) => onArchivoSTLChange(e.target.value)}
              className={`w-full px-3 py-2 border ${
                errors.archivoSTL ? 'border-red-500' : 'border-gray-300'
              } rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900`}
              placeholder="URL o nombre del archivo STL"
            />
            {errors.archivoSTL && (
              <p className="text-red-600 text-xs mt-1">{errors.archivoSTL}</p>
            )}
          </div>

          <div>
            <label htmlFor="escanerUtilizado" className="block text-sm font-medium text-gray-700 mb-1">
              Escáner intraoral utilizado <span className="text-red-600">*</span>
            </label>
            <select
              id="escanerUtilizado"
              value={escanerUtilizado || ''}
              onChange={(e) => onEscanerUtilizadoChange(e.target.value as EscanerIntraoral)}
              className={`w-full px-3 py-2 border ${
                errors.escanerUtilizado ? 'border-red-500' : 'border-gray-300'
              } rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900`}
            >
              <option value="">Seleccione un escáner</option>
              <option value="iTero">iTero</option>
              <option value="3Shape TRIOS">3Shape TRIOS</option>
              <option value="Medit">Medit</option>
              <option value="Carestream">Carestream</option>
              <option value="Otro">Otro</option>
            </select>
            {errors.escanerUtilizado && (
              <p className="text-red-600 text-xs mt-1">{errors.escanerUtilizado}</p>
            )}
          </div>

          {/* Campo condicional para "Otro" escáner */}
          {escanerUtilizado === 'Otro' && (
            <div>
              <label htmlFor="otroEscaner" className="block text-sm font-medium text-gray-700 mb-1">
                Especifique el escáner <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                id="otroEscaner"
                value={otroEscaner || ''}
                onChange={(e) => onOtroEscanerChange(e.target.value)}
                className={`w-full px-3 py-2 border ${
                  errors.otroEscaner ? 'border-red-500' : 'border-gray-300'
                } rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900`}
                placeholder="Nombre del escáner"
              />
              {errors.otroEscaner && (
                <p className="text-red-600 text-xs mt-1">{errors.otroEscaner}</p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Campos condicionales para Convencional */}
      {tipoImpresion === 'convencional' && (
        <div className="mt-4 p-4 bg-green-50 border-l-4 border-green-500 rounded space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de silicón <span className="text-red-600">*</span>
            </label>
            <div className="space-y-2">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="tipoSilicon"
                  value="adicion"
                  checked={tipoSilicon === 'adicion'}
                  onChange={(e) => onTipoSiliconChange(e.target.value as TipoSilicon)}
                  className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
                />
                <span className="text-sm text-gray-900">Por adición</span>
              </label>

              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="tipoSilicon"
                  value="condensacion"
                  checked={tipoSilicon === 'condensacion'}
                  onChange={(e) => onTipoSiliconChange(e.target.value as TipoSilicon)}
                  className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
                />
                <span className="text-sm text-gray-900">Por condensación</span>
              </label>
            </div>
            {errors.tipoSilicon && (
              <p className="text-red-600 text-xs mt-1">{errors.tipoSilicon}</p>
            )}
          </div>

          <div>
            <label htmlFor="notaModeloFisico" className="block text-sm font-medium text-gray-700 mb-1">
              Nota sobre modelo físico / impresión enviada
            </label>
            <textarea
              id="notaModeloFisico"
              value={notaModeloFisico || ''}
              onChange={(e) => onNotaModeloFisicoChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900 min-h-[60px]"
              placeholder="Información adicional sobre el modelo o impresión..."
            />
          </div>
        </div>
      )}

      {errors.tipoImpresion && <p className="text-red-600 text-xs mt-2">{errors.tipoImpresion}</p>}
    </div>
  );
}
