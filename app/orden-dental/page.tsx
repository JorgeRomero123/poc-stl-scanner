'use client';

import { useState } from 'react';
import { DentalOrderForm } from '@/components/DentalOrderForm';
import { DentalOrderForm as DentalOrderFormType } from '@/types/dental-order';

export default function OrdenDentalPage() {
  const [submittedOrder, setSubmittedOrder] = useState<DentalOrderFormType | null>(null);

  const handleSubmit = (formData: DentalOrderFormType) => {
    console.log('Orden enviada:', formData);
    setSubmittedOrder(formData);
  };

  const handleReset = () => {
    setSubmittedOrder(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {!submittedOrder ? (
          <>
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Orden de Trabajo Dental
              </h1>
              <p className="text-gray-600">
                Complete el formulario para enviar su orden al laboratorio
              </p>
            </div>

            <DentalOrderForm onSubmit={handleSubmit} />
          </>
        ) : (
          <div className="bg-white rounded-lg shadow-xl p-8">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Orden Enviada Exitosamente
              </h2>
              <p className="text-gray-600">
                Su orden de trabajo dental ha sido registrada
              </p>
            </div>

            <div className="border-t border-gray-200 pt-6 space-y-4">
              <h3 className="font-semibold text-lg text-gray-900 mb-4">Resumen de la Orden:</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="text-sm font-medium text-gray-600">Doctor:</span>
                  <p className="text-gray-900">{submittedOrder.doctorName}</p>
                </div>

                <div>
                  <span className="text-sm font-medium text-gray-600">Paciente:</span>
                  <p className="text-gray-900">{submittedOrder.patientName}</p>
                </div>

                <div>
                  <span className="text-sm font-medium text-gray-600">Fecha de Entrega:</span>
                  <p className="text-gray-900">
                    {new Date(submittedOrder.deliveryDate).toLocaleDateString('es-MX', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>
                </div>

                <div>
                  <span className="text-sm font-medium text-gray-600">Unidades:</span>
                  <p className="text-gray-900">{submittedOrder.selectedTeeth.join(', ')}</p>
                </div>

                <div className="col-span-2">
                  <span className="text-sm font-medium text-gray-600">Tipos de Trabajo:</span>
                  <p className="text-gray-900">
                    {submittedOrder.workTypes.map((wt: any, idx) => {
                      if (wt.material) {
                        return `${wt.type} (${wt.material})`;
                      } else if (wt.subtype) {
                        return `${wt.type} (${wt.subtype})`;
                      } else if (wt.brand) {
                        return `${wt.type} (${wt.brand} ${wt.size})`;
                      }
                      return wt.type;
                    }).join(', ')}
                  </p>
                </div>

                {submittedOrder.colorInfo.shadeCode && (
                  <div>
                    <span className="text-sm font-medium text-gray-600">Color:</span>
                    <p className="text-gray-900">{submittedOrder.colorInfo.shadeCode}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <button
                onClick={handleReset}
                className="px-8 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-colors shadow-md"
              >
                Crear Nueva Orden
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
