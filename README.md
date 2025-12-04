# Dental STL File Validation Application

A professional Next.js application for dental laboratories to submit and validate STL files for dental prosthetics manufacturing. The application uses AI-powered analysis via Claude API to check manufacturing readiness.

## Features

- **Comprehensive Form Input**
  - Doctor and patient information
  - Clinical observations and treatment indications
  - Upload three STL files: upper arch, lower arch, and bite registration

- **AI-Powered Analysis**
  - Automated STL file parsing and metric extraction
  - Claude AI analysis for manufacturing readiness
  - Detailed validation of dimensions, geometry, and quality

- **Professional Interface**
  - Clean, medical-grade UI built with Tailwind CSS
  - Real-time form validation
  - Loading states and progress indicators
  - Comprehensive results display with specific feedback

- **STL Metrics Analyzed**
  - Volume and surface area
  - Bounding box dimensions
  - Center of mass
  - Watertight validation
  - Triangle count assessment

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **STL Parsing**: node-stl
- **AI Analysis**: Anthropic Claude API (claude-sonnet-4-5-20250929)

## Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager
- Anthropic API key ([Get one here](https://console.anthropic.com/))

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd poc-stl-scanner
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```

4. **Add your Anthropic API key**

   Open `.env.local` and replace `your_api_key_here` with your actual Anthropic API key:
   ```
   ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxx
   ```

## Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

Build the application for production:

```bash
npm run build
npm start
```

## Usage

### Submitting Files for Analysis

1. **Enter Patient Information**
   - Fill in the doctor's name (required)
   - Fill in the patient's name (required)
   - Optionally add clinical observations
   - Optionally add treatment indications

2. **Upload STL Files**
   - Upload the upper arch STL file
   - Upload the lower arch STL file
   - Upload the bite registration STL file
   - Each file must be in `.stl` format
   - Maximum file size: 50MB per file

3. **Submit for Analysis**
   - Click "Analyze Files" button
   - Wait for the AI analysis to complete (typically 10-30 seconds)

4. **Review Results**
   - View overall manufacturing readiness assessment
   - Check individual file analysis for each arch
   - Review specific concerns and recommendations
   - Submit new files if needed

### Analysis Criteria

The application analyzes each STL file for:

- **Watertight Validation**: Ensures the mesh has no holes
- **Dimension Checks**: Validates dimensions are appropriate for dental prosthetics
  - Typical dental arch: 40-60mm wide, 30-50mm deep, 10-15mm tall
- **Triangle Count**: Ensures appropriate detail level
  - Ideal range: 10,000-200,000 triangles
  - Too low = insufficient detail
  - Too high = processing issues
- **Manufacturing Concerns**: Identifies geometry issues or scale problems
- **Overall Readiness**: Final verdict on whether files are ready for lab production

## Project Structure

```
poc-stl-scanner/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts          # API endpoint for STL analysis
│   ├── page.tsx                  # Main application page
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
├── types/
│   └── stl.ts                    # TypeScript type definitions
├── .env.example                  # Example environment variables
├── .env.local                    # Local environment variables (git-ignored)
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Project dependencies
```

## API Endpoint

### POST `/api/analyze`

Accepts form data with the following fields:

**Form Fields:**
- `doctorName` (string, required): Doctor's name
- `patientName` (string, required): Patient's name
- `observations` (string, optional): Clinical observations
- `indications` (string, optional): Treatment indications
- `upperFile` (File, required): Upper arch STL file
- `lowerFile` (File, required): Lower arch STL file
- `biteFile` (File, required): Bite registration STL file

**Response:**
```typescript
{
  success: boolean,
  submission: {
    doctorName: string,
    patientName: string,
    observations: string,
    indications: string
  },
  files: {
    upper: FileAnalysis,
    lower: FileAnalysis,
    bite: FileAnalysis
  },
  overallAssessment: {
    allFilesReady: boolean,
    summary: string,
    recommendations: string[]
  }
}
```

## File Validation

The application performs the following validations:

1. **File Extension**: Must be `.stl`
2. **File Size**: Maximum 50MB per file
3. **File Format**: Must be valid STL format (binary or ASCII)
4. **Required Files**: All three files (upper, lower, bite) must be provided

## Error Handling

The application includes comprehensive error handling:

- Form validation errors displayed inline
- File upload errors with specific feedback
- API errors with user-friendly messages
- STL parsing errors with helpful guidance
- Network errors with retry suggestions

## Security Considerations

- API key is stored in environment variables (never committed to git)
- File uploads are validated for type and size
- Input sanitization for all form fields
- No file data is persisted on the server

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT

## Support

For issues or questions, please open an issue on the GitHub repository.

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- STL parsing powered by [node-stl](https://www.npmjs.com/package/node-stl)
- AI analysis by [Anthropic Claude](https://www.anthropic.com/)
