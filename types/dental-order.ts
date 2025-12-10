// Dental Laboratory Work Order Form Types

export type ToothNumber =
  | '17' | '16' | '15' | '14' | '13' | '12' | '11'
  | '21' | '22' | '23' | '24' | '25' | '26' | '27'
  | '47' | '46' | '45' | '44' | '43' | '42' | '41'
  | '31' | '32' | '33' | '34' | '35' | '36' | '37';

export type ShadeType = 'MARRON_ROJO' | 'MARRON_AMARILLO' | 'GRIS' | 'MARRON_GRIS';
export type ShadeCode =
  | 'A1' | 'A2' | 'A3' | 'A3.5' | 'A4'
  | 'B1' | 'B2' | 'B3' | 'B4'
  | 'C1' | 'C2' | 'C3' | 'C4'
  | 'D2' | 'D3' | 'D4';

export type TextureType = 'rugoso' | 'liso' | 'mate' | 'brillo';
export type GlossType = 'mate' | 'glaseado';
export type MamelonType = 'si' | 'no';
export type TranslucencyLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

// Work Types
export interface WorkTypeCarillas {
  type: 'carillas';
  material: 'microcarilla' | 'refractaria' | 'estratificada_emax' | 'monolitica_emax';
}

export interface WorkTypeZirconio {
  type: 'zirconio';
  material: 'monolitica_prettau' | 'estratificada';
}

export interface WorkTypeEmax {
  type: 'emax';
  material: 'monolitica' | 'estratificada' | 'inlay_onlay';
}

export interface WorkTypeMetaloceramica {
  type: 'metaloceramica';
  material: 'corona' | 'total_metalica' | 'inlay_onlay';
  metalType?: 'P' | 'SP' | 'NP' | 'collarless';
}

export interface WorkTypeAdoro {
  type: 'adoro';
  material: 'corona' | 'inlay_onlay';
}

export interface WorkTypeImplantes {
  type: 'implantes';
  brand: string;
  size: string;
  material: 'P' | 'SP' | 'otro';
}

export interface WorkTypeOtros {
  type: 'otros';
  subtype: 'corona_captek' | 'encerado_diagnostico' | 'provisionales';
}

export type WorkType =
  | WorkTypeCarillas
  | WorkTypeZirconio
  | WorkTypeEmax
  | WorkTypeMetaloceramica
  | WorkTypeAdoro
  | WorkTypeImplantes
  | WorkTypeOtros;

// Material Sent
export interface MaterialSent {
  fotografias?: number;
  impresion?: number;
  antagonista?: number;
  registroOclusal?: number;
  modeloEstudio?: number;
  arcoFacial?: number;
  jigVerificacion?: number;
  articulador?: number;
  analogo?: number;
  tornilloImpresion?: number;
  aditamento?: number;
  tornilloLaboratorio?: number;
  otro?: string;
}

// Color Information
export interface ColorInformation {
  shadeType: ShadeType | null;
  shadeCode: ShadeCode | null;
  customColor?: string;
  texture: TextureType[];
  gloss: GlossType[];
  mamelones: MamelonType;
  translucency: {
    level: TranslucencyLevel;
    description: 'nada_traslucido' | 'muy_traslucido' | 'medio';
  };
}

// Submission Type
export type SubmissionType = 'prueba_estructura' | 'prueba_estetica' | 'terminado';

// Main Dental Order Form
export interface DentalOrderForm {
  // Doctor and Patient Info
  doctorName: string;
  patientName: string;
  deliveryDate: string;

  // Tooth Units Selected
  selectedTeeth: ToothNumber[];

  // Type of Work
  workTypes: WorkType[];

  // Material Sent
  materialSent: MaterialSent;

  // Submission Type
  submissionType: SubmissionType;

  // Color Information
  colorInfo: ColorInformation;

  // Person who articulates the case
  articulatedBy: 'doctor' | 'tecnico';

  // Signature and Date
  signature?: string;
  elaborationDate?: string;
}

// Form validation result
export interface DentalOrderValidation {
  isValid: boolean;
  errors: {
    field: keyof DentalOrderForm;
    message: string;
  }[];
  warnings: {
    field: keyof DentalOrderForm;
    message: string;
  }[];
}
