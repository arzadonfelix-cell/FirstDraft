const multer = require("multer");
const pdfParse = require("pdf-parse");

const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");
require("dotenv").config();

const app = express();
const PORT = 5000;

const USE_AI = process.env.USE_AI === "true";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running.");
});

const storage = multer.memoryStorage();
const upload = multer({ storage });

function runMockAnalysis(resumeText) {
  const lowerText = resumeText.toLowerCase();

  let strengths = [];
  let improvements = [];
  let nextSteps = [];

  const hasEducation = lowerText.includes("education");
  const hasExperience = lowerText.includes("experience");
  const hasProjects = lowerText.includes("project") || lowerText.includes("projects");
  const hasSkills = lowerText.includes("skills");

  const hasEmail = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(resumeText);
  const hasBulletPoints = /[-•*]\s/.test(resumeText);
  const hasNumbers = /\d/.test(resumeText);

  const strongActionVerbs = [
    "led",
    "built",
    "created",
    "designed",
    "managed",
    "developed",
    "improved",
    "organized",
    "implemented",
    "analyzed",
    "coordinated",
    "tested",
  ];

  const hasStrongActionVerb = strongActionVerbs.some((verb) =>
    lowerText.includes(verb)
  );

  if (hasEducation) {
    strengths.push("Education section is present");
  } else {
    improvements.push("Add an Education section");
  }

  if (hasExperience) {
    strengths.push("Experience section is included");
  } else {
    improvements.push(
      "Add an Experience section, even if it includes part-time work or volunteering"
    );
  }

  if (hasProjects) {
    strengths.push("Projects section helps show practical skills");
  } else {
    improvements.push("Add a Projects section to show hands-on work");
  }

  if (hasSkills) {
    strengths.push("Skills section is included");
  } else {
    improvements.push("Add a Skills section with technical and relevant soft skills");
  }

  if (hasEmail) {
    strengths.push("Contact information includes an email address");
  } else {
    improvements.push("Add clear contact information, including an email address");
  }

  if (hasBulletPoints) {
    strengths.push("Bullet points help keep the resume readable");
  } else {
    improvements.push("Use bullet points to make experience and project details easier to scan");
  }

  if (hasNumbers) {
    strengths.push("Some measurable detail is present, which can strengthen impact");
  } else {
    improvements.push("Add numbers or measurable results where possible to show impact");
  }

  if (hasStrongActionVerb) {
    strengths.push("Resume uses at least some strong action-oriented language");
  } else {
    improvements.push("Use stronger action verbs like 'Led,' 'Built,' 'Created,' or 'Improved'");
  }

  if (resumeText.trim().length < 120) {
    improvements.push("Add more detail to each section to strengthen your resume");
  } else {
    strengths.push("Resume has enough content to start giving useful feedback");
  }

  if (strengths.length === 0) {
    strengths.push("Good first step getting content onto the page");
  }

  nextSteps = [
    "Strengthen your strongest two bullet points first",
    "Add numbers or results anywhere you can show impact",
    "Tailor the resume slightly for the internship you want",
  ];

  let score = 1;

  if (hasEducation) score += 1;
  if (hasExperience) score += 1;
  if (hasProjects) score += 1;
  if (hasSkills) score += 1;
  if (hasEmail) score += 1;
  if (hasBulletPoints) score += 1;
  if (hasNumbers) score += 1;
  if (hasStrongActionVerb) score += 1;
  if (resumeText.trim().length >= 120) score += 2;

  if (score > 10) score = 10;

  let scoreLabel = "Needs Work";
  if (score >= 8) {
    scoreLabel = "Strong Foundation";
  } else if (score >= 5) {
    scoreLabel = "Decent Start";
  }

  return {
    mode: "mock",
    score,
    scoreLabel,
    overallImpression:
      "This resume has a workable foundation, but a few targeted improvements could make it much stronger for first-year internship applications.",
    strengths,
    improvements,
    nextSteps,
  };
}

async function runAIAnalysis(resumeText) {
  const prompt = `
You are a resume coach helping first-year university students improve their resumes for internships.

Return ONLY valid JSON in this exact format:
{
  "score": 0,
  "scoreLabel": "...",
  "overallImpression": "...",
  "strengths": ["...", "...", "..."],
  "improvements": ["...", "...", "..."],
  "nextSteps": ["...", "...", "..."]
}

Rules:
- Score should be an integer from 1 to 10.
- scoreLabel must be one of: "Needs Work", "Decent Start", "Strong Foundation"
- Be practical, direct, and encouraging.
- Focus on first-year internship readiness.
- Keep each point concise.
- Return only JSON. No markdown fences.

Resume:
${resumeText}
`;

  const response = await client.responses.create({
    model: "gpt-4o-mini",
    input: prompt,
  });

  const rawText = response.output[0].content[0].text;

  const parsed = JSON.parse(rawText);

  return {
    mode: "ai",
    ...parsed,
  };
}

app.post("/api/review-resume", async (req, res) => {
  try {
    console.log("POST /api/review-resume hit");
    console.log("USE_AI:", USE_AI);

    const { resumeText } = req.body;

    if (!resumeText || !resumeText.trim()) {
      return res.status(400).json({
        error: "Resume text is required.",
      });
    }

    let result;

    if (USE_AI) {
      result = await runAIAnalysis(resumeText);
    } else {
      result = runMockAnalysis(resumeText);
    }

    res.json(result);
  } catch (err) {
    console.error("Resume analysis error:", err);

    res.status(500).json({
      error: "Something went wrong while analyzing the resume.",
    });
  }
});

app.post("/api/upload-resume", upload.single("resume"), async (req, res) => {
  try {
    console.log("Upload route hit");

    if (!req.file) {
      console.log("No file received");
      return res.status(400).json({ error: "No PDF file uploaded." });
    }

    console.log("Uploaded file info:", {
      originalname: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
    });

    const data = await pdfParse(req.file.buffer);

    console.log("PDF parsed successfully");
    console.log("Extracted text preview:", data.text?.slice(0, 200));

    const extractedText = data.text?.trim();

    if (!extractedText) {
      return res.status(400).json({ error: "Could not extract text from PDF." });
    }

    res.json({ text: extractedText });
  } catch (error) {
    console.error("PDF upload error full object:", error);
    console.error("PDF upload error message:", error.message);
    res.status(500).json({ error: "Failed to process PDF file." });
  }
});

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});