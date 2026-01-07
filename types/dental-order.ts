// Dental Laboratory Work Order Form Types

// ============================================================================
// TIPOS DE CASO Y TRABAJO
// ============================================================================

export type TipoCaso = 'nuevo' | 'garantia' | 'ajuste';
export type TipoTrabajo = 'restauracion' | 'protesis';
export type TipoRestauracion = 'corona' | 'puente' | 'carilla' | 'incrustacion' | 'provisional' | 'encerado_diagnostico';
export type TipoImpresion = 'digital' | 'convencional';
export type EscanerIntraoral = 'iTero' | '3Shape TRIOS' | 'Medit' | 'Carestream' | 'Otro';
export type TipoSilicon = 'adicion' | 'condensacion';

// ============================================================================
// DIENTES (Odontograma FDI)
// ============================================================================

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

// ============================================================================
// SECCIÓN DE IMPLANTES (CONDICIONAL)
// ============================================================================

export type TipoRestauracionImplante = 'corona_atornillada' | 'corona_cementada' | 'puente_implantes' | 'protesis_hibrida';
export type AccesoTornillo = 'oclusal' | 'palatino_lingual';
export type TipoCemento = 'temporal' | 'definitivo' | 'resina';
export type DisenoPontico = 'ovoide' | 'modificado' | 'higienico';
export type TipoEstructura = 'titanio' | 'cromo_cobalto' | 'zirconia';
export type MaterialRecubrimiento = 'acrilico' | 'composite' | 'ceramica';
export type TipoAditamento = 'ti_base' | 'ucla' | 'pilar_personalizado';
export type PerfilEmergencia = 'recto' | 'convexo' | 'personalizado';
export type CondicionTejidoBlando = 'normal' | 'delgado' | 'comprometido';

export interface InformacionImplante {
  marcaImplante: string;
  sistemaConexion: string;
  diametro?: number;
  longitud?: number;
  numeroImplantes: number;
  tipoRestauracion: TipoRestauracionImplante;

  // Campos condicionales según tipo de restauración
  accesoTornillo?: AccesoTornillo; // solo si corona_atornillada
  torqueRecomendado?: number; // solo si corona_atornillada
  tipoCemento?: TipoCemento; // solo si corona_cementada
  alturaPilar?: number; // solo si corona_cementada
  numeroUnidades?: number; // solo si puente_implantes
  disenoPontico?: DisenoPontico; // solo si puente_implantes
  tipoEstructura?: TipoEstructura; // solo si protesis_hibrida
  materialRecubrimiento?: MaterialRecubrimiento; // solo si protesis_hibrida

  // Componentes
  tipoAditamento: TipoAditamento;
  doctorEnviaTornillo: boolean;

  // Tejidos
  perfilEmergencia: PerfilEmergencia;
  condicionTejidoBlando: CondicionTejidoBlando;

  // Archivos adjuntos (URLs o nombres de archivo)
  radiografiaPeriapical?: string;
  cbct?: string;
}

// ============================================================================
// MATERIAL
// ============================================================================

export type MaterialCeramico = 'zirconia_monolitica' | 'zirconia_estratificada' | 'disilicato_litio';
export type MaterialMetal = 'no_precioso' | 'precioso';
export type MaterialResina = 'pmma' | 'resina_flexible';
export type Material = MaterialCeramico | MaterialMetal | MaterialResina;

// ============================================================================
// COLOR Y ESTÉTICA (Extensión)
// ============================================================================

export type NivelCaracterizacion = 'ninguna' | 'clara' | 'media' | 'intensa';
export type Translucidez = 'baja' | 'media' | 'alta';

// ============================================================================
// OCLUSIÓN Y DISEÑO
// ============================================================================

export type TipoOclusion = 'normal' | 'mordida_profunda' | 'mordida_abierta' | 'bruxismo';
export type SolucionEspacioInsuficiente = 'llamar_doctor' | 'metal_oclusal' | 'desgastar_antagonista';

export interface OclusionDiseno {
  tipoOclusion: TipoOclusion;
  espacioInteroclusalSuficiente: boolean;
  solucionEspacioInsuficiente?: SolucionEspacioInsuficiente;
}

// Main Dental Order Form
export interface DentalOrderForm {
  // ========== DATOS DEL DOCTOR (extendidos) ==========
  doctorName: string;
  clinicaConsultorio?: string;
  telefonoDoctor?: string;
  correoDoctor?: string;

  // ========== DATOS DEL PACIENTE (extendidos) ==========
  patientName: string;
  apellidosPaciente?: string;
  numeroExpediente?: string;
  edadPaciente?: number;
  deliveryDate: string; // fechaCita

  // ========== TIPO DE CASO (nuevo - condicional) ==========
  tipoCaso: TipoCaso;
  motivoGarantia?: string; // requerido si tipoCaso = 'garantia'
  seDevuelveTrabajoOriginal?: boolean; // solo si tipoCaso = 'garantia'

  // ========== TIPO DE TRABAJO (nuevo - condicional) ==========
  tipoTrabajo: TipoTrabajo;
  tipoRestauracion?: TipoRestauracion; // solo si tipoTrabajo = 'restauracion'

  // ========== SELECCIÓN DE DIENTES (existente) ==========
  selectedTeeth: ToothNumber[];

  // ========== TIPO DE IMPRESIÓN (nuevo - condicional) ==========
  tipoImpresion?: TipoImpresion; // solo si tipoTrabajo = 'restauracion'
  // Si digital:
  archivoSTL?: string;
  escanerUtilizado?: EscanerIntraoral;
  otroEscaner?: string; // solo si escanerUtilizado = 'Otro'
  // Si convencional:
  tipoSilicon?: TipoSilicon;
  notaModeloFisico?: string;

  // ========== TRABAJO SOBRE IMPLANTE (nuevo - condicional) ==========
  trabajoSobreImplante?: boolean; // solo si tipoTrabajo = 'restauracion'
  informacionImplante?: InformacionImplante; // solo si trabajoSobreImplante = true

  // ========== MATERIAL (nuevo) ==========
  material?: Material; // solo si tipoTrabajo = 'restauracion'

  // ========== COLOR Y ESTÉTICA (existente + nuevo) ==========
  colorInfo: ColorInformation;
  nivelCaracterizacion?: NivelCaracterizacion;
  translucidez?: Translucidez;

  // ========== OCLUSIÓN Y DISEÑO (nuevo) ==========
  oclusionDiseno?: OclusionDiseno; // solo si tipoTrabajo = 'restauracion'

  // ========== TIPOS DE TRABAJO (existente - mantener compatibilidad) ==========
  workTypes: WorkType[];

  // ========== MATERIAL ENVIADO (existente) ==========
  materialSent: MaterialSent;

  // ========== TIPO DE ENVÍO (existente) ==========
  submissionType: SubmissionType;

  // ========== PERSONA QUE ARTICULA (existente) ==========
  articulatedBy: 'doctor' | 'tecnico';

  // ========== INSTRUCCIONES FINALES ==========
  observacionesClinicas?: string;
  aceptaTerminos?: boolean;

  // ========== FIRMA Y FECHA (existente) ==========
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
