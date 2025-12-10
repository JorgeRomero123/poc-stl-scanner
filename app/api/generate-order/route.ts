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
  const twoWeeksFromNow = new Date(today);
  twoWeeksFromNow.setDate(today.getDate() + 14);

  return `Eres un asistente especializado en órdenes de trabajo para laboratorios dentales en México.

El usuario describirá un caso dental. Tu tarea es generar un objeto JSON completo para una orden de trabajo dental.

FECHA ACTUAL: ${today.toISOString().split('T')[0]}

REGLAS IMPORTANTES:
1. Si el usuario no menciona algún dato:
   - doctorName: déjalo como string vacío "" si no se menciona
   - patientName: déjalo como string vacío "" si no se menciona
   - deliveryDate: sugiere una fecha entre ${weekFromNow.toISOString().split('T')[0]} y ${twoWeeksFromNow.toISOString().split('T')[0]}
2. Para unidades dentales, usa SOLO estos números válidos: 17,16,15,14,13,12,11,21,22,23,24,25,26,27,47,46,45,44,43,42,41,31,32,33,34,35,36,37
3. Los tipos de trabajo válidos son:
   - carillas: materiales → microcarilla, refractaria, estratificada_emax, monolitica_emax
   - zirconio: materiales → monolitica_prettau, estratificada
   - emax: materiales → monolitica, estratificada, inlay_onlay
   - metaloceramica: materiales → corona, total_metalica, inlay_onlay
   - adoro: materiales → corona, inlay_onlay
   - implantes: requiere brand y size
   - otros: subtype → corona_captek, encerado_diagnostico, provisionales
4. shadeType válidos: MARRON_ROJO, MARRON_AMARILLO, GRIS, MARRON_GRIS
5. shadeCode válidos: A1, A2, A3, A3.5, A4, B1, B2, B3, B4, C1, C2, C3, C4, D2, D3, D4
6. texture válidos: rugoso, liso, mate, brillo
7. gloss válidos: mate, glaseado
8. mamelones: si o no
9. translucency level: número entre 1-10, description debe ser nada_traslucido (1-3), medio (4-7), muy_traslucido (8-10)
10. submissionType: terminado, prueba_estructura, o prueba_estetica
11. articulatedBy: doctor o tecnico
12. IMPORTANTE: Responde ÚNICAMENTE con JSON válido, sin markdown, sin explicaciones adicionales, sin bloques de código

SCHEMA JSON EXACTO (NO agregues campos que no estén aquí):
{
  "doctorName": "string",
  "patientName": "string",
  "deliveryDate": "YYYY-MM-DD",
  "selectedTeeth": ["17", "16"],
  "workTypes": [
    { "type": "carillas", "material": "microcarilla" }
  ],
  "materialSent": {
    "fotografias": 2,
    "impresion": 1,
    "antagonista": 1,
    "registroOclusal": 0,
    "modeloEstudio": 0,
    "arcoFacial": 0
  },
  "submissionType": "terminado",
  "colorInfo": {
    "shadeType": "MARRON_ROJO",
    "shadeCode": "A2",
    "customColor": "",
    "texture": ["liso"],
    "gloss": ["glaseado"],
    "mamelones": "si",
    "translucency": { "level": 5, "description": "medio" }
  },
  "articulatedBy": "doctor"
}

DESCRIPCIÓN DEL CASO DEL USUARIO:
${userInput}

Genera el JSON ahora (solo JSON, nada más):`;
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
