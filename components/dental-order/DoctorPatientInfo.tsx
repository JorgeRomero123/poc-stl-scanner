'use client';

interface DoctorPatientInfoProps {
  doctorName: string;
  patientName: string;
  deliveryDate: string;
  onDoctorNameChange: (value: string) => void;
  onPatientNameChange: (value: string) => void;
  onDeliveryDateChange: (value: string) => void;
  errors: Record<string, string>;
}

export function DoctorPatientInfo({
  doctorName,
  patientName,
  deliveryDate,
  onDoctorNameChange,
  onPatientNameChange,
  onDeliveryDateChange,
  errors,
}: DoctorPatientInfoProps) {
  return (
    <div className="bg-gray-100 p-4 rounded border-l-4 border-red-600">
      <h2 className="text-sm font-bold text-gray-800 mb-4 uppercase">
        Información del Doctor y Paciente
      </h2>
      <div className="space-y-4">
        <div>
          <label htmlFor="doctorName" className="block text-sm font-medium text-gray-700 mb-1">
            Doctor(a): <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            id="doctorName"
            value={doctorName}
            onChange={(e) => onDoctorNameChange(e.target.value)}
            className={`w-full px-3 py-2 border ${
              errors.doctorName ? 'border-red-500' : 'border-gray-300'
            } rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900`}
            placeholder="Nombre del doctor"
          />
          {errors.doctorName && (
            <p className="text-red-600 text-xs mt-1">{errors.doctorName}</p>
          )}
        </div>

        <div>
          <label htmlFor="patientName" className="block text-sm font-medium text-gray-700 mb-1">
            Paciente: <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            id="patientName"
            value={patientName}
            onChange={(e) => onPatientNameChange(e.target.value)}
            className={`w-full px-3 py-2 border ${
              errors.patientName ? 'border-red-500' : 'border-gray-300'
            } rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900`}
            placeholder="Nombre del paciente"
          />
          {errors.patientName && (
            <p className="text-red-600 text-xs mt-1">{errors.patientName}</p>
          )}
        </div>

        <div>
          <label htmlFor="deliveryDate" className="block text-sm font-medium text-gray-700 mb-1">
            Fecha en la que requiere su caso: <span className="text-red-600">*</span>
          </label>
          <input
            type="date"
            id="deliveryDate"
            value={deliveryDate}
            onChange={(e) => onDeliveryDateChange(e.target.value)}
            className={`w-full px-3 py-2 border ${
              errors.deliveryDate ? 'border-red-500' : 'border-gray-300'
            } rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900`}
          />
          {errors.deliveryDate && (
            <p className="text-red-600 text-xs mt-1">{errors.deliveryDate}</p>
          )}
        </div>
      </div>
    </div>
  );
}
