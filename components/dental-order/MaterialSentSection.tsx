'use client';

import { MaterialSent } from '@/types/dental-order';

interface MaterialSentSectionProps {
  materialSent: MaterialSent;
  onMaterialSentChange: (material: MaterialSent) => void;
}

export function MaterialSentSection({
  materialSent,
  onMaterialSentChange,
}: MaterialSentSectionProps) {
  const updateQuantity = (key: keyof MaterialSent, value: number | undefined) => {
    onMaterialSentChange({
      ...materialSent,
      [key]: value,
    });
  };

  const MaterialItem = ({
    label,
    field,
  }: {
    label: string;
    field: keyof MaterialSent;
  }) => (
    <div className="flex items-center justify-between">
      <label className="text-sm text-gray-900 font-medium">{label}</label>
      <input
        type="number"
        min="0"
        value={materialSent[field] || ''}
        onChange={(e) =>
          updateQuantity(field, e.target.value ? parseInt(e.target.value) : undefined)
        }
        className="w-16 px-2 py-1 border border-gray-300 rounded text-sm text-gray-900 focus:ring-2 focus:ring-red-500"
        placeholder="0"
      />
    </div>
  );

  return (
    <div className="border border-gray-300 rounded p-4">
      <h3 className="text-sm font-bold text-red-600 mb-4 uppercase">Material Enviado</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="space-y-2">
          <MaterialItem label="Fotografías" field="fotografias" />
          <MaterialItem label="Impresión" field="impresion" />
          <MaterialItem label="Antagonista" field="antagonista" />
          <MaterialItem label="Registro Oclusal" field="registroOclusal" />
        </div>

        <div className="space-y-2">
          <MaterialItem label="Modelo de Estudio" field="modeloEstudio" />
          <MaterialItem label="Arco facial" field="arcoFacial" />
          <MaterialItem label="Jig de verificación" field="jigVerificacion" />
          <MaterialItem label="Articulador" field="articulador" />
        </div>

        <div className="space-y-2">
          <MaterialItem label="Análogo" field="analogo" />
          <MaterialItem label="Tornillo de impresión" field="tornilloImpresion" />
          <MaterialItem label="Aditamento" field="aditamento" />
          <MaterialItem label="Tornillo de laboratorio" field="tornilloLaboratorio" />
        </div>
      </div>

      <div className="mt-4">
        <label className="block text-sm text-gray-900 font-medium mb-1">Otro:</label>
        <input
          type="text"
          value={materialSent.otro || ''}
          onChange={(e) => updateQuantity('otro', e.target.value as any)}
          className="w-full px-3 py-2 border border-gray-300 rounded text-sm text-gray-900 focus:ring-2 focus:ring-red-500"
          placeholder="Especificar otro material..."
        />
      </div>
    </div>
  );
}
