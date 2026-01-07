'use client';

import {
  InformacionImplante,
  TipoRestauracionImplante,
  AccesoTornillo,
  TipoCemento,
  DisenoPontico,
  TipoEstructura,
  MaterialRecubrimiento,
  TipoAditamento,
  PerfilEmergencia,
  CondicionTejidoBlando,
} from '@/types/dental-order';

interface ImplantSectionProps {
  trabajoSobreImplante: boolean;
  informacionImplante?: InformacionImplante;
  onTrabajoSobreImplanteChange: (valor: boolean) => void;
  onInformacionImplanteChange: (info: InformacionImplante) => void;
  errors: Record<string, string>;
}

export function ImplantSection({
  trabajoSobreImplante,
  informacionImplante,
  onTrabajoSobreImplanteChange,
  onInformacionImplanteChange,
  errors,
}: ImplantSectionProps) {
  const updateImplantInfo = <K extends keyof InformacionImplante>(
    key: K,
    value: InformacionImplante[K]
  ) => {
    onInformacionImplanteChange({
      ...informacionImplante,
      [key]: value,
    } as InformacionImplante);
  };

  return (
    <div className="border border-gray-300 rounded p-4">
      <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase">
        ¿Trabajo sobre implante?
      </h3>

      {/* Selección Sí/No */}
      <div className="flex gap-4 mb-4">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            name="trabajoSobreImplante"
            checked={trabajoSobreImplante === true}
            onChange={() => onTrabajoSobreImplanteChange(true)}
            className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
          />
          <span className="text-sm text-gray-900 font-medium">Sí</span>
        </label>

        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            name="trabajoSobreImplante"
            checked={trabajoSobreImplante === false}
            onChange={() => onTrabajoSobreImplanteChange(false)}
            className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
          />
          <span className="text-sm text-gray-900 font-medium">No</span>
        </label>
      </div>

      {/* Sección completa de implantes (condicional) */}
      {trabajoSobreImplante && (
        <div className="mt-4 p-4 bg-indigo-50 border-l-4 border-indigo-500 rounded space-y-4">
          <h4 className="text-sm font-bold text-indigo-900 uppercase">
            Información del Implante
          </h4>

          {/* Información básica del implante */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="marcaImplante" className="block text-sm font-medium text-gray-700 mb-1">
                Marca del implante <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                id="marcaImplante"
                value={informacionImplante?.marcaImplante || ''}
                onChange={(e) => updateImplantInfo('marcaImplante', e.target.value)}
                className={`w-full px-3 py-2 border ${
                  errors.marcaImplante ? 'border-red-500' : 'border-gray-300'
                } rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900`}
                placeholder="Ej: Straumann, Nobel Biocare"
              />
              {errors.marcaImplante && (
                <p className="text-red-600 text-xs mt-1">{errors.marcaImplante}</p>
              )}
            </div>

            <div>
              <label htmlFor="sistemaConexion" className="block text-sm font-medium text-gray-700 mb-1">
                Sistema / Tipo de conexión <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                id="sistemaConexion"
                value={informacionImplante?.sistemaConexion || ''}
                onChange={(e) => updateImplantInfo('sistemaConexion', e.target.value)}
                className={`w-full px-3 py-2 border ${
                  errors.sistemaConexion ? 'border-red-500' : 'border-gray-300'
                } rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900`}
                placeholder="Ej: Hexágono interno, cónica"
              />
              {errors.sistemaConexion && (
                <p className="text-red-600 text-xs mt-1">{errors.sistemaConexion}</p>
              )}
            </div>

            <div>
              <label htmlFor="diametro" className="block text-sm font-medium text-gray-700 mb-1">
                Diámetro (mm)
              </label>
              <input
                type="number"
                id="diametro"
                step="0.1"
                value={informacionImplante?.diametro || ''}
                onChange={(e) => updateImplantInfo('diametro', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
                placeholder="Ej: 4.1"
              />
            </div>

            <div>
              <label htmlFor="longitud" className="block text-sm font-medium text-gray-700 mb-1">
                Longitud (mm)
              </label>
              <input
                type="number"
                id="longitud"
                step="0.1"
                value={informacionImplante?.longitud || ''}
                onChange={(e) => updateImplantInfo('longitud', parseFloat(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
                placeholder="Ej: 10.0"
              />
            </div>

            <div>
              <label htmlFor="numeroImplantes" className="block text-sm font-medium text-gray-700 mb-1">
                Número de implantes <span className="text-red-600">*</span>
              </label>
              <input
                type="number"
                id="numeroImplantes"
                min="1"
                value={informacionImplante?.numeroImplantes || ''}
                onChange={(e) => updateImplantInfo('numeroImplantes', parseInt(e.target.value))}
                className={`w-full px-3 py-2 border ${
                  errors.numeroImplantes ? 'border-red-500' : 'border-gray-300'
                } rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900`}
                placeholder="1"
              />
              {errors.numeroImplantes && (
                <p className="text-red-600 text-xs mt-1">{errors.numeroImplantes}</p>
              )}
            </div>
          </div>

          {/* Tipo de restauración sobre implante */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de restauración sobre implante <span className="text-red-600">*</span>
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {[
                { value: 'corona_atornillada', label: 'Corona atornillada' },
                { value: 'corona_cementada', label: 'Corona cementada' },
                { value: 'puente_implantes', label: 'Puente sobre implantes' },
                { value: 'protesis_hibrida', label: 'Prótesis híbrida' },
              ].map((option) => (
                <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="tipoRestauracion"
                    value={option.value}
                    checked={informacionImplante?.tipoRestauracion === option.value}
                    onChange={(e) =>
                      updateImplantInfo('tipoRestauracion', e.target.value as TipoRestauracionImplante)
                    }
                    className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
                  />
                  <span className="text-sm text-gray-900">{option.label}</span>
                </label>
              ))}
            </div>
            {errors.tipoRestauracion && (
              <p className="text-red-600 text-xs mt-1">{errors.tipoRestauracion}</p>
            )}
          </div>

          {/* Campos condicionales según tipo de restauración */}
          {/* Corona Atornillada */}
          {informacionImplante?.tipoRestauracion === 'corona_atornillada' && (
            <div className="p-3 bg-white border border-indigo-200 rounded space-y-3">
              <h5 className="text-xs font-semibold text-indigo-900 uppercase">
                Configuración Corona Atornillada
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Acceso al tornillo <span className="text-red-600">*</span>
                  </label>
                  <div className="space-y-1">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="accesoTornillo"
                        value="oclusal"
                        checked={informacionImplante?.accesoTornillo === 'oclusal'}
                        onChange={(e) =>
                          updateImplantInfo('accesoTornillo', e.target.value as AccesoTornillo)
                        }
                        className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
                      />
                      <span className="text-sm text-gray-900">Oclusal</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="accesoTornillo"
                        value="palatino_lingual"
                        checked={informacionImplante?.accesoTornillo === 'palatino_lingual'}
                        onChange={(e) =>
                          updateImplantInfo('accesoTornillo', e.target.value as AccesoTornillo)
                        }
                        className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
                      />
                      <span className="text-sm text-gray-900">Palatino-Lingual</span>
                    </label>
                  </div>
                </div>
                <div>
                  <label htmlFor="torqueRecomendado" className="block text-sm font-medium text-gray-700 mb-1">
                    Torque recomendado (Ncm)
                  </label>
                  <input
                    type="number"
                    id="torqueRecomendado"
                    value={informacionImplante?.torqueRecomendado || ''}
                    onChange={(e) => updateImplantInfo('torqueRecomendado', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
                    placeholder="Ej: 35"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Corona Cementada */}
          {informacionImplante?.tipoRestauracion === 'corona_cementada' && (
            <div className="p-3 bg-white border border-indigo-200 rounded space-y-3">
              <h5 className="text-xs font-semibold text-indigo-900 uppercase">
                Configuración Corona Cementada
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="tipoCemento" className="block text-sm font-medium text-gray-700 mb-1">
                    Tipo de cemento <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="tipoCemento"
                    value={informacionImplante?.tipoCemento || ''}
                    onChange={(e) => updateImplantInfo('tipoCemento', e.target.value as TipoCemento)}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
                  >
                    <option value="">Seleccione...</option>
                    <option value="temporal">Temporal</option>
                    <option value="definitivo">Definitivo</option>
                    <option value="resina">Resina</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="alturaPilar" className="block text-sm font-medium text-gray-700 mb-1">
                    Altura del pilar (mm)
                  </label>
                  <input
                    type="number"
                    id="alturaPilar"
                    step="0.5"
                    value={informacionImplante?.alturaPilar || ''}
                    onChange={(e) => updateImplantInfo('alturaPilar', parseFloat(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
                    placeholder="Ej: 5.5"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Puente sobre implantes */}
          {informacionImplante?.tipoRestauracion === 'puente_implantes' && (
            <div className="p-3 bg-white border border-indigo-200 rounded space-y-3">
              <h5 className="text-xs font-semibold text-indigo-900 uppercase">
                Configuración Puente sobre Implantes
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="numeroUnidades" className="block text-sm font-medium text-gray-700 mb-1">
                    Número de unidades <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="number"
                    id="numeroUnidades"
                    min="2"
                    value={informacionImplante?.numeroUnidades || ''}
                    onChange={(e) => updateImplantInfo('numeroUnidades', parseInt(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
                    placeholder="2"
                  />
                </div>
                <div>
                  <label htmlFor="disenoPontico" className="block text-sm font-medium text-gray-700 mb-1">
                    Diseño de póntico <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="disenoPontico"
                    value={informacionImplante?.disenoPontico || ''}
                    onChange={(e) => updateImplantInfo('disenoPontico', e.target.value as DisenoPontico)}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
                  >
                    <option value="">Seleccione...</option>
                    <option value="ovoide">Ovoide</option>
                    <option value="modificado">Modificado</option>
                    <option value="higienico">Higiénico</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Prótesis Híbrida */}
          {informacionImplante?.tipoRestauracion === 'protesis_hibrida' && (
            <div className="p-3 bg-white border border-indigo-200 rounded space-y-3">
              <h5 className="text-xs font-semibold text-indigo-900 uppercase">
                Configuración Prótesis Híbrida
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="tipoEstructura" className="block text-sm font-medium text-gray-700 mb-1">
                    Tipo de estructura <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="tipoEstructura"
                    value={informacionImplante?.tipoEstructura || ''}
                    onChange={(e) => updateImplantInfo('tipoEstructura', e.target.value as TipoEstructura)}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
                  >
                    <option value="">Seleccione...</option>
                    <option value="titanio">Titanio</option>
                    <option value="cromo_cobalto">Cromo-Cobalto</option>
                    <option value="zirconia">Zirconia</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="materialRecubrimiento" className="block text-sm font-medium text-gray-700 mb-1">
                    Material de recubrimiento <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="materialRecubrimiento"
                    value={informacionImplante?.materialRecubrimiento || ''}
                    onChange={(e) =>
                      updateImplantInfo('materialRecubrimiento', e.target.value as MaterialRecubrimiento)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
                  >
                    <option value="">Seleccione...</option>
                    <option value="acrilico">Acrílico</option>
                    <option value="composite">Composite</option>
                    <option value="ceramica">Cerámica</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Componentes */}
          <div className="p-3 bg-white border border-indigo-200 rounded space-y-3">
            <h5 className="text-xs font-semibold text-indigo-900 uppercase">Componentes</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label htmlFor="tipoAditamento" className="block text-sm font-medium text-gray-700 mb-1">
                  Tipo de aditamento <span className="text-red-600">*</span>
                </label>
                <select
                  id="tipoAditamento"
                  value={informacionImplante?.tipoAditamento || ''}
                  onChange={(e) => updateImplantInfo('tipoAditamento', e.target.value as TipoAditamento)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
                >
                  <option value="">Seleccione...</option>
                  <option value="ti_base">Ti-Base</option>
                  <option value="ucla">UCLA</option>
                  <option value="pilar_personalizado">Pilar personalizado</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ¿El doctor envía tornillo? <span className="text-red-600">*</span>
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="doctorEnviaTornillo"
                      checked={informacionImplante?.doctorEnviaTornillo === true}
                      onChange={() => updateImplantInfo('doctorEnviaTornillo', true)}
                      className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
                    />
                    <span className="text-sm text-gray-900">Sí</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="doctorEnviaTornillo"
                      checked={informacionImplante?.doctorEnviaTornillo === false}
                      onChange={() => updateImplantInfo('doctorEnviaTornillo', false)}
                      className="w-4 h-4 text-red-600 border-gray-300 focus:ring-red-500"
                    />
                    <span className="text-sm text-gray-900">No</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Tejidos */}
          <div className="p-3 bg-white border border-indigo-200 rounded space-y-3">
            <h5 className="text-xs font-semibold text-indigo-900 uppercase">Tejidos</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label htmlFor="perfilEmergencia" className="block text-sm font-medium text-gray-700 mb-1">
                  Perfil de emergencia <span className="text-red-600">*</span>
                </label>
                <select
                  id="perfilEmergencia"
                  value={informacionImplante?.perfilEmergencia || ''}
                  onChange={(e) => updateImplantInfo('perfilEmergencia', e.target.value as PerfilEmergencia)}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
                >
                  <option value="">Seleccione...</option>
                  <option value="recto">Recto</option>
                  <option value="convexo">Convexo</option>
                  <option value="personalizado">Personalizado</option>
                </select>
              </div>

              <div>
                <label htmlFor="condicionTejidoBlando" className="block text-sm font-medium text-gray-700 mb-1">
                  Condición de tejido blando <span className="text-red-600">*</span>
                </label>
                <select
                  id="condicionTejidoBlando"
                  value={informacionImplante?.condicionTejidoBlando || ''}
                  onChange={(e) =>
                    updateImplantInfo('condicionTejidoBlando', e.target.value as CondicionTejidoBlando)
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
                >
                  <option value="">Seleccione...</option>
                  <option value="normal">Normal</option>
                  <option value="delgado">Delgado</option>
                  <option value="comprometido">Comprometido</option>
                </select>
              </div>
            </div>
          </div>

          {/* Archivos adjuntos requeridos */}
          <div className="p-3 bg-orange-50 border border-orange-300 rounded space-y-3">
            <h5 className="text-xs font-semibold text-orange-900 uppercase flex items-center">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              Archivos Requeridos
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label htmlFor="radiografiaPeriapical" className="block text-sm font-medium text-gray-700 mb-1">
                  Radiografía periapical <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  id="radiografiaPeriapical"
                  value={informacionImplante?.radiografiaPeriapical || ''}
                  onChange={(e) => updateImplantInfo('radiografiaPeriapical', e.target.value)}
                  className={`w-full px-3 py-2 border ${
                    errors.radiografiaPeriapical ? 'border-red-500' : 'border-gray-300'
                  } rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900`}
                  placeholder="URL o nombre del archivo"
                />
                {errors.radiografiaPeriapical && (
                  <p className="text-red-600 text-xs mt-1">{errors.radiografiaPeriapical}</p>
                )}
              </div>

              <div>
                <label htmlFor="cbct" className="block text-sm font-medium text-gray-700 mb-1">
                  CBCT <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  id="cbct"
                  value={informacionImplante?.cbct || ''}
                  onChange={(e) => updateImplantInfo('cbct', e.target.value)}
                  className={`w-full px-3 py-2 border ${
                    errors.cbct ? 'border-red-500' : 'border-gray-300'
                  } rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900`}
                  placeholder="URL o nombre del archivo"
                />
                {errors.cbct && <p className="text-red-600 text-xs mt-1">{errors.cbct}</p>}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
