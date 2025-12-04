import { NextRequest, NextResponse } from 'next/server';
import NodeStl from 'node-stl';
import Anthropic from '@anthropic-ai/sdk';
import { STLMetrics, AnalysisResponse, FileAnalysis } from '@/types/stl';

// Extend NodeStl type to include missing properties from the actual implementation
interface ExtendedNodeStl {
  volume: number;
  weight: number;
  boundingBox: number[];
  area: number;
  centerOfMass: number[];
  isWatertight?: boolean;
}

// Maximum file size: 50MB per file
const MAX_FILE_SIZE = 50 * 1024 * 1024;

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

/**
 * Parse STL file and extract metrics
 */
async function parseSTLFile(fileBuffer: Buffer): Promise<STLMetrics> {
  try {
    const stl = new NodeStl(fileBuffer) as unknown as ExtendedNodeStl;

    // node-stl provides boundingBox as array [x, y, z] representing dimensions
    // and centerOfMass as array [x, y, z]
    const [dimX, dimY, dimZ] = stl.boundingBox;
    const [comX, comY, comZ] = stl.centerOfMass;

    // Calculate bounding box min/max from center of mass and dimensions
    // This is an approximation since node-stl doesn't provide exact min/max
    const halfX = dimX / 2;
    const halfY = dimY / 2;
    const halfZ = dimZ / 2;

    return {
      volume: stl.volume,
      surfaceArea: stl.area,
      boundingBox: {
        min: {
          x: comX - halfX,
          y: comY - halfY,
          z: comZ - halfZ
        },
        max: {
          x: comX + halfX,
          y: comY + halfY,
          z: comZ + halfZ
        },
      },
      centerOfMass: {
        x: comX,
        y: comY,
        z: comZ,
      },
      isWatertight: stl.isWatertight || false,
      triangleCount: 0, // node-stl doesn't provide this, set to 0
    };
  } catch (error) {
    console.error('Error parsing STL file:', error);
    throw new Error('Failed to parse STL file. Please ensure it is a valid STL file.');
  }
}

/**
 * Analyze STL files using Claude API
 */
async function analyzeWithClaude(
  doctorName: string,
  patientName: string,
  observations: string,
  indications: string,
  upperMetrics: STLMetrics,
  lowerMetrics: STLMetrics,
  biteMetrics: STLMetrics
): Promise<string> {
  const prompt = `You are an expert in dental prosthetics manufacturing and 3D model validation.
Please analyze the following dental STL files for manufacturing readiness.

**Patient Information:**
- Doctor: ${doctorName}
- Patient: ${patientName}
- Observations: ${observations || 'None provided'}
- Indications: ${indications || 'None provided'}

**Upper Arch STL Metrics:**
- Volume: ${upperMetrics.volume.toFixed(2)} mm³
- Surface Area: ${upperMetrics.surfaceArea.toFixed(2)} mm²
- Dimensions: ${(upperMetrics.boundingBox.max.x - upperMetrics.boundingBox.min.x).toFixed(2)} x ${(upperMetrics.boundingBox.max.y - upperMetrics.boundingBox.min.y).toFixed(2)} x ${(upperMetrics.boundingBox.max.z - upperMetrics.boundingBox.min.z).toFixed(2)} mm
- Center of Mass: (${upperMetrics.centerOfMass.x.toFixed(2)}, ${upperMetrics.centerOfMass.y.toFixed(2)}, ${upperMetrics.centerOfMass.z.toFixed(2)}) mm
- Watertight: ${upperMetrics.isWatertight ? 'Yes' : 'No'}

**Lower Arch STL Metrics:**
- Volume: ${lowerMetrics.volume.toFixed(2)} mm³
- Surface Area: ${lowerMetrics.surfaceArea.toFixed(2)} mm²
- Dimensions: ${(lowerMetrics.boundingBox.max.x - lowerMetrics.boundingBox.min.x).toFixed(2)} x ${(lowerMetrics.boundingBox.max.y - lowerMetrics.boundingBox.min.y).toFixed(2)} x ${(lowerMetrics.boundingBox.max.z - lowerMetrics.boundingBox.min.z).toFixed(2)} mm
- Center of Mass: (${lowerMetrics.centerOfMass.x.toFixed(2)}, ${lowerMetrics.centerOfMass.y.toFixed(2)}, ${lowerMetrics.centerOfMass.z.toFixed(2)}) mm
- Watertight: ${lowerMetrics.isWatertight ? 'Yes' : 'No'}

**Bite Registration STL Metrics:**
- Volume: ${biteMetrics.volume.toFixed(2)} mm³
- Surface Area: ${biteMetrics.surfaceArea.toFixed(2)} mm²
- Dimensions: ${(biteMetrics.boundingBox.max.x - biteMetrics.boundingBox.min.x).toFixed(2)} x ${(biteMetrics.boundingBox.max.y - biteMetrics.boundingBox.min.y).toFixed(2)} x ${(biteMetrics.boundingBox.max.z - biteMetrics.boundingBox.min.z).toFixed(2)} mm
- Center of Mass: (${biteMetrics.centerOfMass.x.toFixed(2)}, ${biteMetrics.centerOfMass.y.toFixed(2)}, ${biteMetrics.centerOfMass.z.toFixed(2)}) mm
- Watertight: ${biteMetrics.isWatertight ? 'Yes' : 'No'}

Please provide a detailed analysis for each file (upper, lower, bite) addressing:
1. Is the file watertight? (Critical for manufacturing)
2. Are the dimensions reasonable for dental prosthetics? (Typical human dental arch is 40-60mm wide, 30-50mm deep, 10-15mm tall)
3. Does the geometry appear appropriate based on volume and surface area?
4. Any manufacturing concerns? (geometry issues, scale problems, watertight issues, etc.)
5. Overall verdict: Ready for lab? (Yes/No with clear reasoning)

Format your response as a JSON object with this exact structure:
{
  "upper": {
    "isWatertight": boolean,
    "dimensionsReasonable": boolean,
    "triangleCountAppropriate": true,
    "manufacturingConcerns": ["concern1", "concern2"],
    "readyForLab": boolean,
    "reasoning": "detailed explanation"
  },
  "lower": {
    "isWatertight": boolean,
    "dimensionsReasonable": boolean,
    "triangleCountAppropriate": true,
    "manufacturingConcerns": ["concern1", "concern2"],
    "readyForLab": boolean,
    "reasoning": "detailed explanation"
  },
  "bite": {
    "isWatertight": boolean,
    "dimensionsReasonable": boolean,
    "triangleCountAppropriate": true,
    "manufacturingConcerns": ["concern1", "concern2"],
    "readyForLab": boolean,
    "reasoning": "detailed explanation"
  },
  "overallAssessment": {
    "allFilesReady": boolean,
    "summary": "brief overall summary",
    "recommendations": ["recommendation1", "recommendation2"]
  }
}

Note: Since triangle count is not available from the STL parser, always set "triangleCountAppropriate" to true.`;

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-5-20250929',
      max_tokens: 4096,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = message.content[0];
    if (content.type === 'text') {
      return content.text;
    }
    throw new Error('Unexpected response format from Claude');
  } catch (error) {
    console.error('Error calling Claude API:', error);
    throw new Error('Failed to analyze STL files with Claude API');
  }
}

/**
 * Parse Claude's response and build the analysis response
 */
function parseClaudeResponse(
  claudeResponse: string,
  doctorName: string,
  patientName: string,
  observations: string,
  indications: string,
  upperMetrics: STLMetrics,
  lowerMetrics: STLMetrics,
  biteMetrics: STLMetrics
): AnalysisResponse {
  try {
    // Extract JSON from response (Claude might wrap it in markdown code blocks)
    let jsonStr = claudeResponse.trim();
    if (jsonStr.startsWith('```json')) {
      jsonStr = jsonStr.replace(/```json\n?/g, '').replace(/```\n?/g, '');
    } else if (jsonStr.startsWith('```')) {
      jsonStr = jsonStr.replace(/```\n?/g, '');
    }

    const analysis = JSON.parse(jsonStr);

    return {
      success: true,
      submission: {
        doctorName,
        patientName,
        observations,
        indications,
      },
      files: {
        upper: {
          fileName: 'upper.stl',
          fileType: 'upper',
          metrics: upperMetrics,
          analysis: analysis.upper,
        },
        lower: {
          fileName: 'lower.stl',
          fileType: 'lower',
          metrics: lowerMetrics,
          analysis: analysis.lower,
        },
        bite: {
          fileName: 'bite.stl',
          fileType: 'bite',
          metrics: biteMetrics,
          analysis: analysis.bite,
        },
      },
      overallAssessment: analysis.overallAssessment,
    };
  } catch (error) {
    console.error('Error parsing Claude response:', error);
    throw new Error('Failed to parse analysis results');
  }
}

/**
 * Main POST handler
 */
export async function POST(request: NextRequest) {
  try {
    // Check for API key
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { success: false, error: 'ANTHROPIC_API_KEY is not configured' },
        { status: 500 }
      );
    }

    // Parse form data
    const formData = await request.formData();

    const doctorName = formData.get('doctorName') as string;
    const patientName = formData.get('patientName') as string;
    const observations = formData.get('observations') as string || '';
    const indications = formData.get('indications') as string || '';
    const upperFile = formData.get('upperFile') as File;
    const lowerFile = formData.get('lowerFile') as File;
    const biteFile = formData.get('biteFile') as File;

    // Validate required fields
    if (!doctorName || !patientName || !upperFile || !lowerFile || !biteFile) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate file types
    const validTypes = ['application/sla', 'application/vnd.ms-pki.stl', 'model/stl', 'application/octet-stream'];
    const files = [
      { file: upperFile, name: 'Upper' },
      { file: lowerFile, name: 'Lower' },
      { file: biteFile, name: 'Bite' },
    ];

    for (const { file, name } of files) {
      // Check file extension
      if (!file.name.toLowerCase().endsWith('.stl')) {
        return NextResponse.json(
          { success: false, error: `${name} file must be an STL file (.stl extension)` },
          { status: 400 }
        );
      }

      // Check file size
      if (file.size > MAX_FILE_SIZE) {
        return NextResponse.json(
          { success: false, error: `${name} file is too large. Maximum size is 50MB.` },
          { status: 400 }
        );
      }

      if (file.size === 0) {
        return NextResponse.json(
          { success: false, error: `${name} file is empty` },
          { status: 400 }
        );
      }
    }

    // Convert files to buffers
    const upperBuffer = Buffer.from(await upperFile.arrayBuffer());
    const lowerBuffer = Buffer.from(await lowerFile.arrayBuffer());
    const biteBuffer = Buffer.from(await biteFile.arrayBuffer());

    // Parse STL files
    const upperMetrics = await parseSTLFile(upperBuffer);
    const lowerMetrics = await parseSTLFile(lowerBuffer);
    const biteMetrics = await parseSTLFile(biteBuffer);

    // Analyze with Claude
    const claudeResponse = await analyzeWithClaude(
      doctorName,
      patientName,
      observations,
      indications,
      upperMetrics,
      lowerMetrics,
      biteMetrics
    );

    // Parse and return results
    const analysisResponse = parseClaudeResponse(
      claudeResponse,
      doctorName,
      patientName,
      observations,
      indications,
      upperMetrics,
      lowerMetrics,
      biteMetrics
    );

    return NextResponse.json(analysisResponse);
  } catch (error: any) {
    console.error('Error in analyze API:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'An unexpected error occurred',
        details: error.stack,
      },
      { status: 500 }
    );
  }
}
