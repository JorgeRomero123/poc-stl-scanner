import { NextRequest, NextResponse } from 'next/server';
import NodeStl from 'node-stl';
import Anthropic from '@anthropic-ai/sdk';
import { STLMetrics, AnalysisResponse, FileAnalysis } from '@/types/stl';
import { analyzeSTLFile, ComprehensiveMeshAnalysis } from '@/lib/mesh-analyzer';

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
 * Parse STL file and extract metrics (with comprehensive analysis)
 */
async function parseSTLFile(
  fileBuffer: Buffer,
  fileType: 'upper' | 'lower' | 'bite'
): Promise<{ metrics: STLMetrics; comprehensive: ComprehensiveMeshAnalysis }> {
  try {
    // Get comprehensive analysis
    const comprehensive = await analyzeSTLFile(fileBuffer, fileType);

    // Build legacy metrics format for backward compatibility
    const metrics: STLMetrics = {
      volume: comprehensive.geometry.volume_mm3,
      surfaceArea: comprehensive.geometry.surface_area_mm2,
      boundingBox: {
        min: comprehensive.geometry.bounding_box.min,
        max: comprehensive.geometry.bounding_box.max,
      },
      centerOfMass: comprehensive.geometry.centroid,
      isWatertight: comprehensive.integrity.is_watertight,
      triangleCount: comprehensive.geometry.face_count,
    };

    return { metrics, comprehensive };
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
  upperData: { metrics: STLMetrics; comprehensive: ComprehensiveMeshAnalysis },
  lowerData: { metrics: STLMetrics; comprehensive: ComprehensiveMeshAnalysis },
  biteData: { metrics: STLMetrics; comprehensive: ComprehensiveMeshAnalysis }
): Promise<string> {
  const upperMetrics = upperData.metrics;
  const lowerMetrics = lowerData.metrics;
  const biteMetrics = biteData.metrics;
  const upperComp = upperData.comprehensive;
  const lowerComp = lowerData.comprehensive;
  const biteComp = biteData.comprehensive;
  console.log('Preparing prompt for Claude analysis...');

  const formatComprehensiveMetrics = (comp: ComprehensiveMeshAnalysis, label: string) => `
**${label} - Comprehensive Analysis:**

**Mesh Integrity:**
- Watertight: ${comp.integrity.is_watertight ? 'Yes' : 'No'}
- Open Edges: ${comp.integrity.num_open_edges}
- Non-Manifold Edges: ${comp.integrity.num_non_manifold_edges}
- Degenerate Faces: ${comp.integrity.num_degenerate_faces}
- Bad Normals: ${comp.integrity.num_bad_normals}
- Inverted Faces: ${comp.integrity.num_inverted_faces}
- Disconnected Components: ${comp.integrity.num_disconnected_components}
- Holes Detected: ${comp.integrity.holes_detected}

**Geometry:**
- Volume: ${comp.geometry.volume_mm3.toFixed(2)} mm³
- Surface Area: ${comp.geometry.surface_area_mm2.toFixed(2)} mm²
- Dimensions: ${comp.geometry.dimensions_mm.x.toFixed(2)} x ${comp.geometry.dimensions_mm.y.toFixed(2)} x ${comp.geometry.dimensions_mm.z.toFixed(2)} mm
- Vertex Count: ${comp.geometry.vertex_count}
- Face Count: ${comp.geometry.face_count}
- Triangle Quality Score: ${comp.geometry.triangle_quality_score.toFixed(1)}%
- Edge Length (min/avg/max): ${comp.geometry.edge_length_statistics.min.toFixed(3)} / ${comp.geometry.edge_length_statistics.avg.toFixed(3)} / ${comp.geometry.edge_length_statistics.max.toFixed(3)} mm

**Scan Quality:**
- Mesh Density Uniformity: ${comp.scanQuality.mesh_density_uniformity.toFixed(1)}%
- Missing Areas: ${comp.scanQuality.missing_areas_detected}
- Floating Fragments: ${comp.scanQuality.floating_noise_fragments}
- Oral Completeness: ${comp.scanQuality.oral_completeness_percentage.toFixed(1)}%

**Common Errors:**
- Zero-Area Faces: ${comp.commonErrors.zero_area_faces}
- Zero-Length Edges: ${comp.commonErrors.zero_length_edges}
- Mesh Spikes: ${comp.commonErrors.mesh_spikes}
- Floating Islands: ${comp.commonErrors.floating_islands}

**Quality Scores:**
- Integrity Score: ${comp.qualityScores.integrity_score.toFixed(1)}%
- Topology Score: ${comp.qualityScores.topology_score.toFixed(1)}%
- Completeness Score: ${comp.qualityScores.completeness_score.toFixed(1)}%
- Global Quality Score: ${comp.qualityScores.global_quality_score.toFixed(1)}%
`;

  const prompt = `You are an expert in dental prosthetics manufacturing and 3D model validation.
Please analyze the following dental STL files for manufacturing readiness using the comprehensive technical data provided.

**Patient Information:**
- Doctor: ${doctorName}
- Patient: ${patientName}
- Observations: ${observations || 'None provided'}
- Indications: ${indications || 'None provided'}

${formatComprehensiveMetrics(upperComp, 'Upper Arch')}
${formatComprehensiveMetrics(lowerComp, 'Lower Arch')}
${formatComprehensiveMetrics(biteComp, 'Bite Registration')}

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
  upperData: { metrics: STLMetrics; comprehensive: ComprehensiveMeshAnalysis },
  lowerData: { metrics: STLMetrics; comprehensive: ComprehensiveMeshAnalysis },
  biteData: { metrics: STLMetrics; comprehensive: ComprehensiveMeshAnalysis }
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
          metrics: upperData.metrics,
          comprehensiveAnalysis: upperData.comprehensive,
          analysis: analysis.upper,
        },
        lower: {
          fileName: 'lower.stl',
          fileType: 'lower',
          metrics: lowerData.metrics,
          comprehensiveAnalysis: lowerData.comprehensive,
          analysis: analysis.lower,
        },
        bite: {
          fileName: 'bite.stl',
          fileType: 'bite',
          metrics: biteData.metrics,
          comprehensiveAnalysis: biteData.comprehensive,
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
    const upperData = await parseSTLFile(upperBuffer, 'upper');
    const lowerData = await parseSTLFile(lowerBuffer, 'lower');
    const biteData = await parseSTLFile(biteBuffer, 'bite');

    // Analyze with Claude
    const claudeResponse = await analyzeWithClaude(
      doctorName,
      patientName,
      observations,
      indications,
      upperData,
      lowerData,
      biteData
    );

    // Parse and return results
    const analysisResponse = parseClaudeResponse(
      claudeResponse,
      doctorName,
      patientName,
      observations,
      indications,
      upperData,
      lowerData,
      biteData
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
