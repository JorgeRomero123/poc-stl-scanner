// STL File Metrics
export interface STLMetrics {
  volume: number;
  surfaceArea: number;
  boundingBox: {
    min: { x: number; y: number; z: number };
    max: { x: number; y: number; z: number };
  };
  centerOfMass: { x: number; y: number; z: number };
  isWatertight: boolean;
  triangleCount: number;
}

// Individual file analysis
export interface FileAnalysis {
  fileName: string;
  fileType: 'upper' | 'lower' | 'bite';
  metrics: STLMetrics;
  analysis: {
    isWatertight: boolean;
    dimensionsReasonable: boolean;
    triangleCountAppropriate: boolean;
    manufacturingConcerns: string[];
    readyForLab: boolean;
    reasoning: string;
  };
}

// Form submission data
export interface SubmissionFormData {
  doctorName: string;
  patientName: string;
  observations: string;
  indications: string;
}

// Complete analysis response
export interface AnalysisResponse {
  success: boolean;
  submission: SubmissionFormData;
  files: {
    upper: FileAnalysis;
    lower: FileAnalysis;
    bite: FileAnalysis;
  };
  overallAssessment: {
    allFilesReady: boolean;
    summary: string;
    recommendations: string[];
  };
  error?: string;
}

// API Error Response
export interface APIError {
  success: false;
  error: string;
  details?: string;
}
