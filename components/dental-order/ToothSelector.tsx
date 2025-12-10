'use client';

import { ToothNumber } from '@/types/dental-order';

interface ToothSelectorProps {
  selectedTeeth: ToothNumber[];
  onTeethChange: (teeth: ToothNumber[]) => void;
  error?: string;
}

const upperTeeth: ToothNumber[] = ['17', '16', '15', '14', '13', '12', '11', '21', '22', '23', '24', '25', '26', '27'];
const lowerTeeth: ToothNumber[] = ['47', '46', '45', '44', '43', '42', '41', '31', '32', '33', '34', '35', '36', '37'];

export function ToothSelector({ selectedTeeth, onTeethChange, error }: ToothSelectorProps) {
  const toggleTooth = (tooth: ToothNumber) => {
    if (selectedTeeth.includes(tooth)) {
      onTeethChange(selectedTeeth.filter((t) => t !== tooth));
    } else {
      onTeethChange([...selectedTeeth, tooth]);
    }
  };

  const ToothButton = ({ tooth }: { tooth: ToothNumber }) => {
    const isSelected = selectedTeeth.includes(tooth);
    return (
      <button
        type="button"
        onClick={() => toggleTooth(tooth)}
        className={`w-12 h-12 border-2 rounded transition-all ${
          isSelected
            ? 'bg-red-600 border-red-700 text-white font-bold'
            : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
        }`}
      >
        {tooth}
      </button>
    );
  };

  return (
    <div className="border border-gray-300 rounded p-4">
      <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase">Indicar Unidades</h3>

      {/* Upper Teeth */}
      <div className="mb-4">
        <div className="text-xs text-gray-900 mb-2 font-medium">Superior</div>
        <div className="flex gap-2 justify-center flex-wrap">
          {upperTeeth.map((tooth) => (
            <ToothButton key={tooth} tooth={tooth} />
          ))}
        </div>
      </div>

      {/* Lower Teeth */}
      <div>
        <div className="text-xs text-gray-900 mb-2 font-medium">Inferior</div>
        <div className="flex gap-2 justify-center flex-wrap">
          {lowerTeeth.map((tooth) => (
            <ToothButton key={tooth} tooth={tooth} />
          ))}
        </div>
      </div>

      {error && <p className="text-red-600 text-xs mt-2">{error}</p>}

      {selectedTeeth.length > 0 && (
        <div className="mt-3 text-sm text-gray-900">
          <span className="font-semibold">Seleccionadas:</span>{' '}
          {selectedTeeth.sort().join(', ')}
        </div>
      )}
    </div>
  );
}
