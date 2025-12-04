'use client';

import { useState } from 'react';
import { AnalysisResponse, APIError } from '@/types/stl';

export default function Home() {
  const [formData, setFormData] = useState({
    doctorName: '',
    patientName: '',
    observations: '',
    indications: '',
  });

  const [files, setFiles] = useState<{
    upper: File | null;
    lower: File | null;
    bite: File | null;
  }>({
    upper: null,
    lower: null,
    bite: null,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fileType: 'upper' | 'lower' | 'bite') => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file extension
      if (!file.name.toLowerCase().endsWith('.stl')) {
        setError(`${fileType.charAt(0).toUpperCase() + fileType.slice(1)} file must be an STL file`);
        return;
      }
      // Validate file size (50MB max)
      if (file.size > 50 * 1024 * 1024) {
        setError(`${fileType.charAt(0).toUpperCase() + fileType.slice(1)} file is too large (max 50MB)`);
        return;
      }
      setFiles(prev => ({ ...prev, [fileType]: file }));
      setError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setAnalysisResult(null);

    // Validate form
    if (!formData.doctorName.trim() || !formData.patientName.trim()) {
      setError('Doctor name and patient name are required');
      return;
    }

    if (!files.upper || !files.lower || !files.bite) {
      setError('All three STL files (upper, lower, bite) are required');
      return;
    }

    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('doctorName', formData.doctorName);
      formDataToSend.append('patientName', formData.patientName);
      formDataToSend.append('observations', formData.observations);
      formDataToSend.append('indications', formData.indications);
      formDataToSend.append('upperFile', files.upper);
      formDataToSend.append('lowerFile', files.lower);
      formDataToSend.append('biteFile', files.bite);

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: formDataToSend,
      });

      const data: AnalysisResponse | APIError = await response.json();

      if (!response.ok || !data.success) {
        throw new Error((data as APIError).error || 'Analysis failed');
      }

      setAnalysisResult(data as AnalysisResponse);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      doctorName: '',
      patientName: '',
      observations: '',
      indications: '',
    });
    setFiles({
      upper: null,
      lower: null,
      bite: null,
    });
    setAnalysisResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Dental STL File Validation
          </h1>
          <p className="text-lg text-gray-600">
            Submit your dental prosthetic files for AI-powered analysis
          </p>
        </div>

        {!analysisResult ? (
          <div className="bg-white rounded-lg shadow-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Doctor and Patient Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="doctorName" className="block text-sm font-semibold text-gray-700 mb-2">
                    Doctor's Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="doctorName"
                    name="doctorName"
                    value={formData.doctorName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Dr. Smith"
                  />
                </div>
                <div>
                  <label htmlFor="patientName" className="block text-sm font-semibold text-gray-700 mb-2">
                    Patient's Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="patientName"
                    name="patientName"
                    value={formData.patientName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              {/* Observations and Indications */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="observations" className="block text-sm font-semibold text-gray-700 mb-2">
                    Observations
                  </label>
                  <textarea
                    id="observations"
                    name="observations"
                    value={formData.observations}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    placeholder="Clinical observations..."
                  />
                </div>
                <div>
                  <label htmlFor="indications" className="block text-sm font-semibold text-gray-700 mb-2">
                    Indications
                  </label>
                  <textarea
                    id="indications"
                    name="indications"
                    value={formData.indications}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    placeholder="Treatment indications..."
                  />
                </div>
              </div>

              {/* File Uploads */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  STL Files <span className="text-red-500">*</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Upper STL */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Upper Arch
                    </label>
                    <div className="relative">
                      <input
                        type="file"
                        accept=".stl"
                        onChange={(e) => handleFileChange(e, 'upper')}
                        required
                        className="hidden"
                        id="upperFile"
                      />
                      <label
                        htmlFor="upperFile"
                        className="flex flex-col items-center justify-center w-full h-32 px-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors"
                      >
                        <svg className="w-8 h-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        <span className="text-xs text-gray-500 text-center">
                          {files.upper ? files.upper.name : 'Click to upload'}
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Lower STL */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Lower Arch
                    </label>
                    <div className="relative">
                      <input
                        type="file"
                        accept=".stl"
                        onChange={(e) => handleFileChange(e, 'lower')}
                        required
                        className="hidden"
                        id="lowerFile"
                      />
                      <label
                        htmlFor="lowerFile"
                        className="flex flex-col items-center justify-center w-full h-32 px-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors"
                      >
                        <svg className="w-8 h-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        <span className="text-xs text-gray-500 text-center">
                          {files.lower ? files.lower.name : 'Click to upload'}
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Bite STL */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Bite Registration
                    </label>
                    <div className="relative">
                      <input
                        type="file"
                        accept=".stl"
                        onChange={(e) => handleFileChange(e, 'bite')}
                        required
                        className="hidden"
                        id="biteFile"
                      />
                      <label
                        htmlFor="biteFile"
                        className="flex flex-col items-center justify-center w-full h-32 px-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-colors"
                      >
                        <svg className="w-8 h-8 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        <span className="text-xs text-gray-500 text-center">
                          {files.bite ? files.bite.name : 'Click to upload'}
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Error Display */}
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-red-700">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                  {isSubmitting ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing Files...
                    </span>
                  ) : (
                    'Analyze Files'
                  )}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <AnalysisResults result={analysisResult} onReset={resetForm} />
        )}
      </div>
    </div>
  );
}

// Results Display Component
function AnalysisResults({ result, onReset }: { result: AnalysisResponse; onReset: () => void }) {
  const getStatusColor = (ready: boolean) => ready ? 'text-green-600' : 'text-red-600';
  const getStatusBg = (ready: boolean) => ready ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200';

  return (
    <div className="bg-white rounded-lg shadow-xl p-8 space-y-8">
      {/* Header */}
      <div className="border-b border-gray-200 pb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Analysis Results</h2>
        <div className="text-sm text-gray-600 space-y-1">
          <p><span className="font-semibold">Doctor:</span> {result.submission.doctorName}</p>
          <p><span className="font-semibold">Patient:</span> {result.submission.patientName}</p>
        </div>
      </div>

      {/* Overall Assessment */}
      <div className={`rounded-lg border-2 p-6 ${getStatusBg(result.overallAssessment.allFilesReady)}`}>
        <div className="flex items-center mb-4">
          {result.overallAssessment.allFilesReady ? (
            <svg className="w-8 h-8 text-green-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ) : (
            <svg className="w-8 h-8 text-red-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
          <h3 className={`text-2xl font-bold ${getStatusColor(result.overallAssessment.allFilesReady)}`}>
            {result.overallAssessment.allFilesReady ? 'Ready for Manufacturing' : 'Files Need Attention'}
          </h3>
        </div>
        <p className="text-gray-700 mb-4">{result.overallAssessment.summary}</p>
        {result.overallAssessment.recommendations.length > 0 && (
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Recommendations:</h4>
            <ul className="list-disc list-inside space-y-1 text-gray-700">
              {result.overallAssessment.recommendations.map((rec, idx) => (
                <li key={idx}>{rec}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Individual File Analysis */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold text-gray-900">Individual File Analysis</h3>

        {Object.entries(result.files).map(([key, file]) => (
          <div key={key} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-gray-900 capitalize">
                {file.fileType} Arch
              </h4>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                file.analysis.readyForLab
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }`}>
                {file.analysis.readyForLab ? 'Ready' : 'Not Ready'}
              </span>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4 text-sm">
              <div>
                <span className="text-gray-600">Triangle Count:</span>
                <p className="font-semibold">{file.metrics.triangleCount.toLocaleString()}</p>
              </div>
              <div>
                <span className="text-gray-600">Volume:</span>
                <p className="font-semibold">{file.metrics.volume.toFixed(2)} mm³</p>
              </div>
              <div>
                <span className="text-gray-600">Surface Area:</span>
                <p className="font-semibold">{file.metrics.surfaceArea.toFixed(2)} mm²</p>
              </div>
              <div>
                <span className="text-gray-600">Watertight:</span>
                <p className={`font-semibold ${file.metrics.isWatertight ? 'text-green-600' : 'text-red-600'}`}>
                  {file.metrics.isWatertight ? 'Yes' : 'No'}
                </p>
              </div>
              <div className="col-span-2">
                <span className="text-gray-600">Dimensions:</span>
                <p className="font-semibold">
                  {(file.metrics.boundingBox.max.x - file.metrics.boundingBox.min.x).toFixed(1)} ×
                  {(file.metrics.boundingBox.max.y - file.metrics.boundingBox.min.y).toFixed(1)} ×
                  {(file.metrics.boundingBox.max.z - file.metrics.boundingBox.min.z).toFixed(1)} mm
                </p>
              </div>
            </div>

            {/* Analysis Checkpoints */}
            <div className="space-y-2 mb-4">
              <CheckItem label="Watertight" status={file.analysis.isWatertight} />
              <CheckItem label="Dimensions Reasonable" status={file.analysis.dimensionsReasonable} />
              <CheckItem label="Triangle Count Appropriate" status={file.analysis.triangleCountAppropriate} />
            </div>

            {/* Manufacturing Concerns */}
            {file.analysis.manufacturingConcerns.length > 0 && (
              <div className="mb-4">
                <h5 className="font-semibold text-gray-900 mb-2">Manufacturing Concerns:</h5>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                  {file.analysis.manufacturingConcerns.map((concern, idx) => (
                    <li key={idx}>{concern}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Reasoning */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h5 className="font-semibold text-gray-900 mb-2">Analysis:</h5>
              <p className="text-sm text-gray-700">{file.analysis.reasoning}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
        <button
          onClick={onReset}
          className="px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg shadow-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
        >
          Submit New Files
        </button>
      </div>
    </div>
  );
}

// Check Item Component
function CheckItem({ label, status }: { label: string; status: boolean }) {
  return (
    <div className="flex items-center">
      {status ? (
        <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ) : (
        <svg className="w-5 h-5 text-red-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      )}
      <span className="text-sm text-gray-700">{label}</span>
    </div>
  );
}
