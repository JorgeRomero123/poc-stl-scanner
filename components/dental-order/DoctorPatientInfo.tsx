'use client';

interface DoctorPatientInfoProps {
  doctorName: string;
  clinicaConsultorio?: string;
  telefonoDoctor?: string;
  correoDoctor?: string;
  patientName: string;
  apellidosPaciente?: string;
  numeroExpediente?: string;
  edadPaciente?: number;
  deliveryDate: string;
  onDoctorNameChange: (value: string) => void;
  onClinicaConsultorioChange: (value: string) => void;
  onTelefonoDoctorChange: (value: string) => void;
  onCorreoDoctorChange: (value: string) => void;
  onPatientNameChange: (value: string) => void;
  onApellidosPacienteChange: (value: string) => void;
  onNumeroExpedienteChange: (value: string) => void;
  onEdadPacienteChange: (value: number | undefined) => void;
  onDeliveryDateChange: (value: string) => void;
  errors: Record<string, string>;
}

export function DoctorPatientInfo({
  doctorName,
  clinicaConsultorio,
  telefonoDoctor,
  correoDoctor,
  patientName,
  apellidosPaciente,
  numeroExpediente,
  edadPaciente,
  deliveryDate,
  onDoctorNameChange,
  onClinicaConsultorioChange,
  onTelefonoDoctorChange,
  onCorreoDoctorChange,
  onPatientNameChange,
  onApellidosPacienteChange,
  onNumeroExpedienteChange,
  onEdadPacienteChange,
  onDeliveryDateChange,
  errors,
}: DoctorPatientInfoProps) {
  return (
    <div className="bg-gray-100 p-4 rounded border-l-4 border-red-600">
      <h2 className="text-sm font-bold text-gray-800 mb-4 uppercase">
        Información del Doctor y Paciente
      </h2>

      <div className="space-y-4">
        {/* ========== DATOS DEL DOCTOR ========== */}
        <div>
          <h3 className="text-xs font-semibold text-gray-700 mb-2 uppercase">Datos del Doctor</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label htmlFor="doctorName" className="block text-sm font-medium text-gray-700 mb-1">
                Nombre completo <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                id="doctorName"
                value={doctorName}
                onChange={(e) => onDoctorNameChange(e.target.value)}
                className={`w-full px-3 py-2 border ${
                  errors.doctorName ? 'border-red-500' : 'border-gray-300'
                } rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900`}
                placeholder="Dr. Juan Pérez"
              />
              {errors.doctorName && (
                <p className="text-red-600 text-xs mt-1">{errors.doctorName}</p>
              )}
            </div>

            <div>
              <label htmlFor="clinicaConsultorio" className="block text-sm font-medium text-gray-700 mb-1">
                Clínica / Consultorio
              </label>
              <input
                type="text"
                id="clinicaConsultorio"
                value={clinicaConsultorio || ''}
                onChange={(e) => onClinicaConsultorioChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
                placeholder="Nombre de la clínica"
              />
            </div>

            <div>
              <label htmlFor="telefonoDoctor" className="block text-sm font-medium text-gray-700 mb-1">
                Teléfono
              </label>
              <input
                type="tel"
                id="telefonoDoctor"
                value={telefonoDoctor || ''}
                onChange={(e) => onTelefonoDoctorChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
                placeholder="777 123 4567"
              />
            </div>

            <div>
              <label htmlFor="correoDoctor" className="block text-sm font-medium text-gray-700 mb-1">
                Correo electrónico
              </label>
              <input
                type="email"
                id="correoDoctor"
                value={correoDoctor || ''}
                onChange={(e) => onCorreoDoctorChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
                placeholder="doctor@ejemplo.com"
              />
            </div>
          </div>
        </div>

        {/* ========== DATOS DEL PACIENTE ========== */}
        <div>
          <h3 className="text-xs font-semibold text-gray-700 mb-2 uppercase">Datos del Paciente</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label htmlFor="patientName" className="block text-sm font-medium text-gray-700 mb-1">
                Nombre <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                id="patientName"
                value={patientName}
                onChange={(e) => onPatientNameChange(e.target.value)}
                className={`w-full px-3 py-2 border ${
                  errors.patientName ? 'border-red-500' : 'border-gray-300'
                } rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900`}
                placeholder="María"
              />
              {errors.patientName && (
                <p className="text-red-600 text-xs mt-1">{errors.patientName}</p>
              )}
            </div>

            <div>
              <label htmlFor="apellidosPaciente" className="block text-sm font-medium text-gray-700 mb-1">
                Apellidos
              </label>
              <input
                type="text"
                id="apellidosPaciente"
                value={apellidosPaciente || ''}
                onChange={(e) => onApellidosPacienteChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
                placeholder="García López"
              />
            </div>

            <div>
              <label htmlFor="numeroExpediente" className="block text-sm font-medium text-gray-700 mb-1">
                Número de expediente
              </label>
              <input
                type="text"
                id="numeroExpediente"
                value={numeroExpediente || ''}
                onChange={(e) => onNumeroExpedienteChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
                placeholder="EXP-12345"
              />
            </div>

            <div>
              <label htmlFor="edadPaciente" className="block text-sm font-medium text-gray-700 mb-1">
                Edad (opcional)
              </label>
              <input
                type="number"
                id="edadPaciente"
                min="0"
                max="120"
                value={edadPaciente || ''}
                onChange={(e) =>
                  onEdadPacienteChange(e.target.value ? parseInt(e.target.value) : undefined)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-500 text-gray-900"
                placeholder="35"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="deliveryDate" className="block text-sm font-medium text-gray-700 mb-1">
                Fecha de cita <span className="text-red-600">*</span>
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
      </div>
    </div>
  );
}
