import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { DentalOrderForm } from '@/types/dental-order';

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

// Helper function to build the prompt for Claude
function buildPrompt(userInput: string): string {
  const today = new Date();
  const weekFromNow = new Date(today);
  weekFromNow.setDate(today.getDate() + 7);

  return `Eres un asistente especializado en órdenes de trabajo para laboratorios dentales en México.

El usuario describirá un caso dental. Tu tarea es generar un objeto JSON completo para una orden de trabajo dental.

FECHA ACTUAL: ${today.toISOString().split('T')[0]}

REGLAS CRÍTICAS:
1. SOLO llena los campos que el usuario menciona EXPLÍCITAMENTE
2. NO inventes datos que no se mencionaron
3. Campos por defecto:
   - tipoCaso: "nuevo"
   - tipoTrabajo: "restauracion"
   - tipoRestauracion: detecta de la descripción (corona, puente, carilla, incrustacion, provisional, encerado_diagnostico)
   - tipoImpresion: "digital" si no se especifica
   - escanerUtilizado: "iTero" por defecto
   - trabajoSobreImplante: false (a menos que se mencione implante)
   - material: "zirconia_monolitica" por defecto
   - submissionType: "terminado"
   - articulatedBy: "doctor"
   - aceptaTerminos: false

4. DETECCIÓN DE TIPO DE RESTAURACIÓN:
   - Si menciona "corona(s)": tipoRestauracion = "corona"
   - Si menciona "puente": tipoRestauracion = "puente"
   - Si menciona "carilla(s)" o "veneer": tipoRestauracion = "carilla"
   - Si menciona "inlay", "onlay", "incrustación": tipoRestauracion = "incrustacion"
   - Si menciona "provisional" o "temporal": tipoRestauracion = "provisional"
   - Si menciona "encerado diagnóstico" o "wax-up": tipoRestauracion = "encerado_diagnostico"

5. DETECCIÓN DE MATERIAL:
   - "zirconio/zirconia monolítica/monolitico": material = "zirconia_monolitica"
   - "zirconio estratificado/layered": material = "zirconia_estratificada"
   - "disilicato/emax/e-max": material = "disilicato_litio"
   - "metal no precioso": material = "no_precioso"
   - "metal precioso/oro": material = "precioso"
   - "pmma/acrílico": material = "pmma"
   - "resina flexible": material = "resina_flexible"

6. DETECCIÓN DE IMPLANTE:
   - Si menciona "implante", "implant", "sobre implante": trabajoSobreImplante = true
   - Llena informacionImplante con la info mencionada

7. COLORES (solo si se mencionan):
   - shadeType y shadeCode: A1-A4, B1-B4, C1-C4, D2-D4
   - Si menciona "A2", "A3", etc., llena colorInfo.shadeCode

8. UNIDADES DENTALES (FDI):
   - Válidos: 17,16,15,14,13,12,11,21,22,23,24,25,26,27,47,46,45,44,43,42,41,31,32,33,34,35,36,37
   - Si menciona "16, 17 y 18", usa solo los válidos: ["16", "17"]

9. MATERIAL ENVIADO (solo si se menciona explícitamente):
   - Si menciona "antagonista", "impresión antagonista": materialSent.antagonista = 1
   - Si menciona "registro oclusal", "registro de mordida": materialSent.registroOclusal = 1
   - Si menciona "fotografías": materialSent.fotografias = 1
   - Si menciona "impresión": materialSent.impresion = 1
   - IMPORTANTE: Los valores son NÚMEROS (cantidades), NO booleanos
   - Si NO se menciona material enviado, deja materialSent = {}

10. IMPORTANTE: Responde ÚNICAMENTE con JSON válido, sin markdown

SCHEMA JSON COMPLETO:
{
  "doctorName": "",
  "clinicaConsultorio": "",
  "telefonoDoctor": "",
  "correoDoctor": "",
  "patientName": "",
  "apellidosPaciente": "",
  "numeroExpediente": "",
  "edadPaciente": null,
  "deliveryDate": "",
  "tipoCaso": "nuevo",
  "motivoGarantia": "",
  "seDevuelveTrabajoOriginal": null,
  "tipoTrabajo": "restauracion",
  "tipoRestauracion": "corona",
  "selectedTeeth": [],
  "tipoImpresion": "digital",
  "archivoSTL": "",
  "escanerUtilizado": "iTero",
  "otroEscaner": "",
  "tipoSilicon": null,
  "notaModeloFisico": "",
  "trabajoSobreImplante": false,
  "informacionImplante": null,
  "material": "zirconia_monolitica",
  "oclusionDiseno": {
    "tipoOclusion": "normal",
    "espacioInteroclusalSuficiente": true,
    "solucionEspacioInsuficiente": null
  },
  "nivelCaracterizacion": "media",
  "translucidez": "media",
  "workTypes": [],
  "materialSent": {},
  "submissionType": "terminado",
  "colorInfo": {
    "shadeType": null,
    "shadeCode": null,
    "customColor": "",
    "texture": [],
    "gloss": [],
    "mamelones": "no",
    "translucency": { "level": 5, "description": "medio" }
  },
  "articulatedBy": "doctor",
  "observacionesClinicas": "",
  "aceptaTerminos": false
}

EJEMPLOS:

Usuario: "Corona de zirconio monolítico en pieza 16, color A2"
Respuesta:
{
  "doctorName": "",
  "patientName": "",
  "deliveryDate": "",
  "tipoCaso": "nuevo",
  "tipoTrabajo": "restauracion",
  "tipoRestauracion": "corona",
  "selectedTeeth": ["16"],
  "tipoImpresion": "digital",
  "escanerUtilizado": "iTero",
  "trabajoSobreImplante": false,
  "material": "zirconia_monolitica",
  "colorInfo": {
    "shadeType": "MARRON_ROJO",
    "shadeCode": "A2",
    "texture": [],
    "gloss": [],
    "mamelones": "no",
    "translucency": { "level": 5, "description": "medio" }
  },
  "oclusionDiseno": {
    "tipoOclusion": "normal",
    "espacioInteroclusalSuficiente": true
  },
  "workTypes": [],
  "materialSent": {},
  "submissionType": "terminado",
  "articulatedBy": "doctor",
  "aceptaTerminos": false
}

Usuario: "Dr. Juan Pérez, paciente María García, corona sobre implante en 11, disilicato de litio"
Respuesta:
{
  "doctorName": "Dr. Juan Pérez",
  "patientName": "María García",
  "deliveryDate": "",
  "tipoCaso": "nuevo",
  "tipoTrabajo": "restauracion",
  "tipoRestauracion": "corona",
  "selectedTeeth": ["11"],
  "tipoImpresion": "digital",
  "escanerUtilizado": "iTero",
  "trabajoSobreImplante": true,
  "informacionImplante": {
    "marcaImplante": "",
    "sistemaConexion": "",
    "numeroImplantes": 1,
    "tipoRestauracion": "corona_atornillada",
    "tipoAditamento": "ti_base",
    "doctorEnviaTornillo": false,
    "perfilEmergencia": "convexo",
    "condicionTejidoBlando": "normal"
  },
  "material": "disilicato_litio",
  "colorInfo": {
    "shadeType": null,
    "shadeCode": null,
    "texture": [],
    "gloss": [],
    "mamelones": "no",
    "translucency": { "level": 5, "description": "medio" }
  },
  "oclusionDiseno": {
    "tipoOclusion": "normal",
    "espacioInteroclusalSuficiente": true
  },
  "workTypes": [],
  "materialSent": {},
  "submissionType": "terminado",
  "articulatedBy": "doctor",
  "aceptaTerminos": false
}

Usuario: "Puente de 3 unidades en piezas 35, 36, 37, zirconia monolítica. Se envía antagonista y registro oclusal"
Respuesta:
{
  "doctorName": "",
  "patientName": "",
  "deliveryDate": "",
  "tipoCaso": "nuevo",
  "tipoTrabajo": "restauracion",
  "tipoRestauracion": "puente",
  "selectedTeeth": ["35", "36", "37"],
  "tipoImpresion": "digital",
  "escanerUtilizado": "iTero",
  "trabajoSobreImplante": false,
  "material": "zirconia_monolitica",
  "colorInfo": {
    "shadeType": null,
    "shadeCode": null,
    "texture": [],
    "gloss": [],
    "mamelones": "no",
    "translucency": { "level": 5, "description": "medio" }
  },
  "oclusionDiseno": {
    "tipoOclusion": "normal",
    "espacioInteroclusalSuficiente": true
  },
  "workTypes": [],
  "materialSent": {
    "antagonista": 1,
    "registroOclusal": 1
  },
  "submissionType": "terminado",
  "articulatedBy": "doctor",
  "aceptaTerminos": false
}

DESCRIPCIÓN DEL CASO DEL USUARIO:
${userInput}

Genera el JSON ahora (solo JSON, sin markdown):`;
}

// Helper function to sanitize materialSent values
function sanitizeMaterialSent(materialSent: any): any {
  if (!materialSent || typeof materialSent !== 'object') {
    return {};
  }

  const sanitized: any = {};

  // Convert boolean values to numbers (1 for true, undefined for false)
  // Keep numeric values as-is
  // Keep string values for 'otro' field
  for (const [key, value] of Object.entries(materialSent)) {
    if (value === true) {
      sanitized[key] = 1;
    } else if (value === false || value === null || value === undefined) {
      // Skip false/null/undefined values (leave them out)
      continue;
    } else if (typeof value === 'number' || typeof value === 'string') {
      sanitized[key] = value;
    }
  }

  return sanitized;
}

// Helper function to parse Claude's response
function parseClaudeResponse(response: string): DentalOrderForm {
  let jsonStr = response.trim();

  // Remove markdown code blocks if present
  if (jsonStr.startsWith('```json')) {
    jsonStr = jsonStr.replace(/```json\n?/g, '').replace(/```\n?$/g, '');
  } else if (jsonStr.startsWith('```')) {
    jsonStr = jsonStr.replace(/```\n?/g, '');
  }

  // Parse JSON
  const data = JSON.parse(jsonStr);

  // Sanitize materialSent to ensure correct types
  if (data.materialSent) {
    data.materialSent = sanitizeMaterialSent(data.materialSent);
  }

  // Validate and return
  return data as DentalOrderForm;
}

export async function POST(request: NextRequest) {
  try {
    // Validate API key
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        {
          success: false,
          error: 'ANTHROPIC_API_KEY no está configurado',
        },
        { status: 500 }
      );
    }

    // Parse request body
    const body = await request.json();
    const { prompt } = body;

    // Validate prompt
    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      return NextResponse.json(
        {
          success: false,
          error: 'El prompt es requerido',
        },
        { status: 400 }
      );
    }

    // Build prompt for Claude
    const fullPrompt = buildPrompt(prompt.trim());

    // Call Claude API
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: fullPrompt,
        },
      ],
    });

    // Extract text from response
    const responseText = message.content[0].type === 'text'
      ? message.content[0].text
      : '';

    if (!responseText) {
      throw new Error('No se recibió respuesta de Claude');
    }

    // Parse response
    const dentalOrderData = parseClaudeResponse(responseText);

    // Return success
    return NextResponse.json({
      success: true,
      data: dentalOrderData,
    });

  } catch (error: any) {
    console.error('Error en /api/generate-order:', error);

    // Handle specific error types
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Error al procesar la respuesta de IA. Por favor intenta de nuevo.',
          details: 'JSON parse error',
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Error al generar la orden con IA',
        details: process.env.NODE_ENV === 'development' ? error.stack : undefined,
      },
      { status: 500 }
    );
  }
}
