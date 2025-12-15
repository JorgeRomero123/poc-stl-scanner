'use client';

import { useState } from 'react';
import { AnalysisResponse, APIError } from '@/types/stl';
import { ComprehensiveMeshAnalysis } from '@/lib/mesh-analyzer';
import { STLViewer } from '@/components/STLViewer';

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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-900"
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
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-900"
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
                        <span className="text-xs text-gray-900 text-center">
                          {files.upper ? files.upper.name : 'Click to upload'}
                        </span>
                      </label>
                    </div>
                    {files.upper && (
                      <div className="mt-3 relative" style={{ height: '250px' }}>
                        <STLViewer file={files.upper} className="w-full h-full" />
                      </div>
                    )}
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
                        <span className="text-xs text-gray-900 text-center">
                          {files.lower ? files.lower.name : 'Click to upload'}
                        </span>
                      </label>
                    </div>
                    {files.lower && (
                      <div className="mt-3 relative" style={{ height: '250px' }}>
                        <STLViewer file={files.lower} className="w-full h-full" />
                      </div>
                    )}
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
                        <span className="text-xs text-gray-900 text-center">
                          {files.bite ? files.bite.name : 'Click to upload'}
                        </span>
                      </label>
                    </div>
                    {files.bite && (
                      <div className="mt-3 relative" style={{ height: '250px' }}>
                        <STLViewer file={files.bite} className="w-full h-full" />
                      </div>
                    )}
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

            {/* Comprehensive Metrics */}
            {file.comprehensiveAnalysis && (
              <ComprehensiveMetricsDisplay comprehensive={file.comprehensiveAnalysis} />
            )}

            {/* Legacy Metrics (fallback) */}
            {!file.comprehensiveAnalysis && (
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
            )}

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

// Comprehensive Metrics Display Component
function ComprehensiveMetricsDisplay({ comprehensive }: { comprehensive: ComprehensiveMeshAnalysis }) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const MetricRow = ({ label, value, className = '' }: { label: string; value: string | number; className?: string }) => (
    <div className="flex justify-between py-1">
      <span className="text-gray-600 text-xs">{label}:</span>
      <span className={`font-semibold text-xs ${className}`}>{value}</span>
    </div>
  );

  const QualityBadge = ({ score }: { score: number }) => {
    const color = score >= 80 ? 'bg-green-100 text-green-800' : score >= 60 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800';
    return <span className={`px-2 py-1 rounded text-xs font-semibold ${color}`}>{score.toFixed(1)}%</span>;
  };

  return (
    <div className="space-y-3 mb-4">
      {/* Quality Scores Summary */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h6 className="font-semibold text-gray-900 text-sm mb-3">Quality Scores</h6>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <div>
            <span className="text-xs text-gray-600">Global Quality:</span>
            <div className="mt-1"><QualityBadge score={comprehensive.qualityScores.global_quality_score} /></div>
          </div>
          <div>
            <span className="text-xs text-gray-600">Integrity:</span>
            <div className="mt-1"><QualityBadge score={comprehensive.qualityScores.integrity_score} /></div>
          </div>
          <div>
            <span className="text-xs text-gray-600">Topology:</span>
            <div className="mt-1"><QualityBadge score={comprehensive.qualityScores.topology_score} /></div>
          </div>
          <div>
            <span className="text-xs text-gray-600">Completeness:</span>
            <div className="mt-1"><QualityBadge score={comprehensive.qualityScores.completeness_score} /></div>
          </div>
          <div>
            <span className="text-xs text-gray-600">Anatomy Detail:</span>
            <div className="mt-1"><QualityBadge score={comprehensive.qualityScores.anatomy_detail_score} /></div>
          </div>
        </div>
      </div>

      {/* Expandable Sections */}
      <div className="space-y-2">
        {/* Mesh Integrity */}
        <div className="border border-gray-200 rounded">
          <button
            onClick={() => toggleSection('integrity')}
            className="w-full flex justify-between items-center p-3 hover:bg-gray-50 transition-colors"
          >
            <span className="text-sm font-semibold text-gray-900">Mesh Integrity</span>
            <svg className={`w-5 h-5 transition-transform ${expandedSection === 'integrity' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {expandedSection === 'integrity' && (
            <div className="px-3 pb-3 space-y-1 bg-gray-50">
              <MetricRow label="Watertight" value={comprehensive.integrity.is_watertight ? 'Yes' : 'No'} className={comprehensive.integrity.is_watertight ? 'text-green-600' : 'text-red-600'} />
              <MetricRow label="Open Edges" value={comprehensive.integrity.num_open_edges} className={comprehensive.integrity.num_open_edges === 0 ? 'text-green-600' : 'text-red-600'} />
              <MetricRow label="Non-Manifold Edges" value={comprehensive.integrity.num_non_manifold_edges} />
              <MetricRow label="Degenerate Faces" value={comprehensive.integrity.num_degenerate_faces} />
              <MetricRow label="Bad Normals" value={comprehensive.integrity.num_bad_normals} />
              <MetricRow label="Inverted Faces" value={comprehensive.integrity.num_inverted_faces} />
              <MetricRow label="Disconnected Components" value={comprehensive.integrity.num_disconnected_components} />
              <MetricRow label="Holes Detected" value={comprehensive.integrity.holes_detected} />
              <MetricRow label="Mesh Orientation" value={comprehensive.integrity.mesh_orientation} />
            </div>
          )}
        </div>

        {/* Geometry */}
        <div className="border border-gray-200 rounded">
          <button
            onClick={() => toggleSection('geometry')}
            className="w-full flex justify-between items-center p-3 hover:bg-gray-50 transition-colors"
          >
            <span className="text-sm font-semibold text-gray-900">Geometry & Scale</span>
            <svg className={`w-5 h-5 transition-transform ${expandedSection === 'geometry' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {expandedSection === 'geometry' && (
            <div className="px-3 pb-3 space-y-1 bg-gray-50">
              <MetricRow label="Volume" value={`${comprehensive.geometry.volume_mm3.toFixed(2)} mm³`} />
              <MetricRow label="Surface Area" value={`${comprehensive.geometry.surface_area_mm2.toFixed(2)} mm²`} />
              <MetricRow label="Dimensions (W×D×H)" value={`${comprehensive.geometry.dimensions_mm.x.toFixed(1)} × ${comprehensive.geometry.dimensions_mm.y.toFixed(1)} × ${comprehensive.geometry.dimensions_mm.z.toFixed(1)} mm`} />
              <MetricRow label="Vertex Count" value={comprehensive.geometry.vertex_count.toLocaleString()} />
              <MetricRow label="Face Count" value={comprehensive.geometry.face_count.toLocaleString()} />
              <MetricRow label="Triangle Quality" value={`${comprehensive.geometry.triangle_quality_score.toFixed(1)}%`} />
              <MetricRow label="Mesh Density" value={`${comprehensive.geometry.mesh_density.toFixed(3)} vertices/mm²`} />
              <MetricRow label="Edge Length (avg)" value={`${comprehensive.geometry.edge_length_statistics.avg.toFixed(3)} mm`} />
              <MetricRow label="Compactness Ratio" value={comprehensive.geometry.compactness_ratio.toFixed(3)} />
            </div>
          )}
        </div>

        {/* Scan Quality */}
        <div className="border border-gray-200 rounded">
          <button
            onClick={() => toggleSection('scanQuality')}
            className="w-full flex justify-between items-center p-3 hover:bg-gray-50 transition-colors"
          >
            <span className="text-sm font-semibold text-gray-900">Scan Quality</span>
            <svg className={`w-5 h-5 transition-transform ${expandedSection === 'scanQuality' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {expandedSection === 'scanQuality' && (
            <div className="px-3 pb-3 space-y-1 bg-gray-50">
              <MetricRow label="Mesh Density Uniformity" value={`${comprehensive.scanQuality.mesh_density_uniformity.toFixed(1)}%`} />
              <MetricRow label="Missing Areas" value={comprehensive.scanQuality.missing_areas_detected} />
              <MetricRow label="Floating Fragments" value={comprehensive.scanQuality.floating_noise_fragments} />
              <MetricRow label="Oral Completeness" value={`${comprehensive.scanQuality.oral_completeness_percentage.toFixed(1)}%`} />
              <MetricRow label="Motion Artifacts" value={comprehensive.scanQuality.motion_artifacts_detected ? 'Yes' : 'No'} />
              <MetricRow label="Point Redundancy" value={`${comprehensive.scanQuality.point_redundancy_score.toFixed(1)}%`} />
              <MetricRow label="Gingival Margin Thickness" value={`${comprehensive.scanQuality.gingival_margin_thickness_mm.toFixed(2)} mm`} />
            </div>
          )}
        </div>

        {/* Common Errors */}
        <div className="border border-gray-200 rounded">
          <button
            onClick={() => toggleSection('errors')}
            className="w-full flex justify-between items-center p-3 hover:bg-gray-50 transition-colors"
          >
            <span className="text-sm font-semibold text-gray-900">Common Errors</span>
            <svg className={`w-5 h-5 transition-transform ${expandedSection === 'errors' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {expandedSection === 'errors' && (
            <div className="px-3 pb-3 space-y-1 bg-gray-50">
              <MetricRow label="Floating Islands" value={comprehensive.commonErrors.floating_islands} />
              <MetricRow label="Zero-Area Faces" value={comprehensive.commonErrors.zero_area_faces} />
              <MetricRow label="Zero-Length Edges" value={comprehensive.commonErrors.zero_length_edges} />
              <MetricRow label="Mesh Spikes" value={comprehensive.commonErrors.mesh_spikes} />
              <MetricRow label="Thin Wall Areas" value={comprehensive.commonErrors.thin_wall_areas} />
              <MetricRow label="Self-Overlapping Layers" value={comprehensive.commonErrors.self_overlapping_layers ? 'Yes' : 'No'} />
              <MetricRow label="Scaling Errors Detected" value={comprehensive.commonErrors.scaling_errors_detected ? 'Yes' : 'No'} />
            </div>
          )}
        </div>

        {/* Lab Data */}
        <div className="border border-gray-200 rounded">
          <button
            onClick={() => toggleSection('labData')}
            className="w-full flex justify-between items-center p-3 hover:bg-gray-50 transition-colors"
          >
            <span className="text-sm font-semibold text-gray-900">Lab Data</span>
            <svg className={`w-5 h-5 transition-transform ${expandedSection === 'labData' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {expandedSection === 'labData' && (
            <div className="px-3 pb-3 space-y-1 bg-gray-50">
              <MetricRow label="Arch Type" value={comprehensive.labData.arch_type_detected.toUpperCase()} />
              <MetricRow label="Estimated Teeth Count" value={comprehensive.labData.teeth_count_estimated} />
              <MetricRow label="Max Anatomical Height" value={`${comprehensive.labData.max_anatomical_height_mm.toFixed(2)} mm`} />
              <MetricRow label="Margin Lines Detected" value={comprehensive.labData.margin_lines_detected ? 'Yes' : 'No'} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
