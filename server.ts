import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import { OfficeParser } from 'officeparser';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

dotenv.config();

const app = express();
const PORT = 3000;

// High security headers setup (combating clickjacking, MIME sniffing and scripting exploits)
app.use(helmet({
  frameguard: false, // Disabling frameguard so that AI Studio interactive iframe previews render perfectly
  contentSecurityPolicy: false, // Disable default CSP to prevent hot-reload and local font loading blockages
  crossOriginOpenerPolicy: { policy: "same-origin-allow-popups" },
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// Body parser with 250MB limits for documents and handwritten snapshots
app.use(express.json({ limit: '250mb' }));
app.use(express.urlencoded({ limit: '250mb', extended: true }));

// Protective rate limiter for standard APIs (prevents port scanning / aggressive crawlers)
const generalLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: 200, // Limit each IP to 200 requests per 5 minutes
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Security Policy active: Too many connection attempts. Try again in 5 minutes." }
});

// Stricter rate limiter specifically protecting the resource-intensive Gemini core analysis route
const aiAnalysisLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // Strict maximum of 20 academic analysis generations per 15 minutes per IP
  standardHeaders: true,
  legacyHeaders: false,
  message: { 
    error: "حماية الخادم نشطة: لقد تجاوزت الحد المسموح للطلبات. الرجاء المحاولة مجدداً بعد 15 دقيقة لحماية رصيد الـ API." 
  }
});

// Bind general security limiter to all /api routes
app.use('/api/', generalLimiter);

// Shared Gemini initialization
let ai: GoogleGenAI | null = null;
const getGeminiClient = () => {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY environment variable is not defined yet.");
    }
    ai = new GoogleGenAI({
      apiKey: apiKey || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return ai;
};

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    apiConfigured: !!process.env.GEMINI_API_KEY
  });
});

// AI analysis and study material generation
app.post('/api/analyze', aiAnalysisLimiter, async (req, res) => {
  const {
    fileData,       // base64 encoded string
    mimeType,       // IANA mime type (e.g., application/pdf, image/jpeg, text/plain)
    textPayload,    // plain text if uploaded directly or typed
    educationLevel, // 'school', 'high_school', 'university', 'advanced'
    category,       // 'Medicine', 'Engineering', etc.
    language,       // 'en', 'ar'
    fileName
  } = req.body;

  try {
    const client = getGeminiClient();

    // Setup instructional guidelines matching the user's selected mode
    let levelInstruction = "";
    if (educationLevel === 'school') {
      levelInstruction = "Mode: School student. Explanations must be highly engaging, friendly, easy to understand, and visually clean. Use helpful analogies suitable for a pre-teen. Speak like a kind, patient school teacher.";
    } else if (educationLevel === 'high_school') {
      levelInstruction = "Mode: High school (pre-university). Focus on core definitions, formulas, and state exam style patterns. Structure terms to support academic testing structures.";
    } else if (educationLevel === 'university') {
      levelInstruction = "Mode: University. Deliver rigorous, text-book quality summaries with analytical structure, key reference points, and precise terminology.";
    } else if (educationLevel === 'advanced') {
      levelInstruction = "Mode: Advanced Professional (Medicine and Engineering). Focus on ultra-precise terms, anatomical systems, pathophysiology, structural equations, design calculations, code standards, or medical metrics. Explanations must be technically complex, reference-grade, and structured for board-certification tier review.";
    }

    const langInstruction = language === 'ar'
      ? "Language Mode: Respond exclusively in ARABIC (العربية) except for precise medical/engineering terms or equations which can remain in English where standard."
      : "Language Mode: Respond exclusively in ENGLISH (English).";

    const prompt = `You are "StudyMind AI", an elite educational agent helping students excel academically in any field.
Your current task is to analyze the uploaded course material for the subject category: "${category}" at the level of: "${educationLevel}".

Using the uploaded content, you MUST generate a complete study package with these exact areas:
1. "summary": A professional, cohesive, fully formatted summary of the entire document.
2. "explanation": A simplified, intuitive explanation that teaches the key concepts step-by-step (the "Explain Like a Teacher" feature).
3. "keyPoints": An array of important structural takeaways or bullet points.
4. "examQuestions": Active recall trial exams (important exam standard questions with correct solutions).
5. "flashcards": Core terminology cards matching the level (front/back).
6. "keywords": Significant vocabulary terms, definitions, and formulas.
7. "studyNotes": Complete, detailed, structured notes for deep studying.
8. "revisionSheets": A compact revision cheat sheet summary prioritizing fast review.

Guidelines:
- ${levelInstruction}
- ${langInstruction}
- Document Metadata details: fileName = "${fileName || 'Document'}", Subject Category = "${category}".
- Format equations clearly and arrange terms using organized Markdown.
- If the uploaded document contains handwriting, perform high-fidelity OCR first then explain the handwritten content perfectly.`;

    // Detect Office document files (pptx, docx, xlsx, etc.) to extract text on server side
    let officeText = "";
    let isOfficeFile = false;

    if (fileData) {
      const lowerFileName = (fileName || "").toLowerCase();
      const lowerMimeType = (mimeType || "").toLowerCase();
      
      const officeExtensions = ['.docx', '.doc', '.pptx', '.ppt', '.xlsx', '.xls'];
      const officeMimeTypes = [
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'application/vnd.ms-powerpoint',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'application/vnd.ms-excel'
      ];

      const matchesExt = officeExtensions.some(ext => lowerFileName.endsWith(ext));
      const matchesMime = officeMimeTypes.includes(lowerMimeType);

      if (matchesExt || matchesMime) {
        isOfficeFile = true;
        try {
          console.log(`Office document detected. Parsing file: ${fileName} (${mimeType})`);
          const fileBuffer = Buffer.from(fileData, 'base64');
          const parseResult = await OfficeParser.parseOffice(fileBuffer);
          officeText = parseResult.toText();
          console.log(`Parsed office file text successfully: ${officeText.length} characters extracted.`);
        } catch (parseError: any) {
          console.error("Office document parser failed. Falling back to default payload handling:", parseError);
        }
      }
    }

    // Multimodal payload setup
    let contents: any[] = [];
    
    // We only pass binary bytes to Gemini if it's NOT an Office file (PDF and Image are natively supported by Gemini)
    if (fileData && mimeType && !isOfficeFile) {
      contents.push({
        inlineData: {
          mimeType: mimeType,
          data: fileData,
        }
      });
    }

    // Formulate the textual raw payload using extracted office text or typed/pasted notes
    let totalTextPayload = textPayload || "";
    if (officeText) {
      totalTextPayload = `[Extracted Content from "${fileName || 'Uploaded Office File'}"]\n${officeText}\n\n${totalTextPayload}`;
    }

    // Include text content if available
    if (totalTextPayload.trim()) {
      contents.push({
        text: `Source Text/Notes:\n${totalTextPayload}`
      });
    }

    contents.push({ text: prompt });

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: contents,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            explanation: { type: Type.STRING },
            keyPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            examQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  answer: { type: Type.STRING },
                  explanation: { type: Type.STRING }
                },
                required: ["question", "answer"]
              }
            },
            flashcards: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  front: { type: Type.STRING },
                  back: { type: Type.STRING }
                },
                required: ["front", "back"]
              }
            },
            keywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            studyNotes: { type: Type.STRING },
            revisionSheets: { type: Type.STRING }
          },
          required: [
            "summary", "explanation", "keyPoints", "examQuestions",
            "flashcards", "keywords", "studyNotes", "revisionSheets"
          ]
        }
      }
    });

    const outputText = response.text;
    if (!outputText) {
      throw new Error("Unable to synthesize content from Gemini.");
    }
    
    // Send parsed JSON back
    const jsonResult = JSON.parse(outputText);
    return res.json(jsonResult);

  } catch (error: any) {
    console.error('Gemini error:', error);
    res.status(500).json({
      error: error?.message || 'Academic processing failed. Please verify your GEMINI_API_KEY in Settings > Secrets.'
    });
  }
});

// Configure Vite middleware in development or static hosting in production
async function finalizeServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`StudyMind Server running on http://localhost:${PORT}`);
  });
}

finalizeServer().catch((err) => {
  console.error("Vite mounting server failure:", err);
});
