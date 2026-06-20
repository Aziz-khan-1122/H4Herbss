import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

// Initialize Express
const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini Client
// We use process.env.GEMINI_API_KEY and inject user-agent for telemetry
const apiKey = process.env.GEMINI_API_KEY || "";
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Helper for formatting historical messages into a structure Gemini understands
function formatGeminiContents(prompt: string, history?: { role: string; text: string }[]) {
  const contents: any[] = [];
  
  if (history && history.length > 0) {
    // Keep last 8 turns of message logs to stay well within limits
    const sliceHistory = history.slice(-8);
    sliceHistory.forEach((msg) => {
      contents.push({
        role: msg.role === "model" ? "model" : "user",
        parts: [{ text: msg.text }],
      });
    });
  }

  contents.push({
    role: "user",
    parts: [{ text: prompt }],
  });

  return contents;
}

// 1. API Route: Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "alive", brand: "H4Herbs", time: new Date().toISOString() });
});

// 2. API Route: Gemini Sourcing Chat
app.post("/api/chat", async (req, res) => {
  try {
    const { prompt, history } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Missing prompt parameter" });
    }

    if (!apiKey) {
      return res.status(503).json({ 
        reply: "System notice: Sourcing key is missing. Please add GEMINI_API_KEY to the Settings > Secrets configuration panel to wake up the H4Herbs botanical counselor." 
      });
    }

    const systemText = `You are H4Herbs AI, a premium certified herbal advisor and molecular cellular consultant. 
You are an expert on organic Sebi-inspired remedies, Irish Sea Moss, Raw Himalayan Shilajit Resin, cold-pressed Black Seed Oil, plant-derived Iron Fluorine (using Sarsaparilla and Yellow Dock), gotu kola brain stimulants, and loose cleansing teas.
When answering, explain the concrete organic active compounds (such as Fulvic Acid in Shilajit, standard 92 minerals/iodine in Sea Moss, Thymoquinone of black seed oil, or organic iron fluorine plant compounds).
Keep matches aligned with historical wellness sciences. Speak in a highly educational, luxurious, professional, and positive voice. 

You MUST end every single response with the following exact disclaimer line centered at the bottom:
"*This educational advice has not been evaluated by clinical regulatory agencies. Consult your medical representative for diagnostic plans.*"`;

    // Perform API call using direct models.generateContent as per @google/genai guidelines
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formatGeminiContents(prompt, history),
      config: {
        systemInstruction: systemText,
        temperature: 0.7,
      },
    });

    const textReply = response.text || "My trace mineral analyzers are evaluating your query. Please restate your concept.";
    res.json({ reply: textReply });
  } catch (error: any) {
    console.error("Gemini API server failure:", error);
    res.status(500).json({ 
      error: "Sourcing analyzer offline",
      reply: "The H4Herbs advisor experienced a momentary network interruption. Under optimal spring water consumption guidelines, please try resubmitting."
    });
  }
});

// 3. Vite development vs static production rendering handler
async function setupViteOrStatic() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Express in Development Mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Setting up Express in Production Mode serving static /dist assets...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`H4Herbs application listening on port ${PORT}`);
  });
}

setupViteOrStatic().catch((err) => {
  console.error("Express startup check exploded:", err);
});
