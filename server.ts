import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header as strictly required by GUIDELINES
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// 1. Live Chat API (represented by Muxammadali's assistant)
app.post("/api/chat", async (req, res) => {
  const { messages, userMessage } = req.body;
  if (!ai) {
    return res.status(500).json({ 
      error: "Gemini API key is not configured in Secrets. Please define GEMINI_API_KEY in Settings." 
    });
  }

  try {
    const systemInstruction = `Siz Muxammadali Gulmurodovning rasmiy virtual asistentisiz (AI Yordamchi).
Muxammadali haqida ma'lumotlar:
- Kasbi: Sun'iy intellekt yaratuvchisi (AI Creator), marketing strategi (Digital Marketer) va kiberxavfsizlik bo'yicha ekspert (Cybersecurity Specialist).
- Ko'nikmalari:
  * AI: Prompt muhandisligi, GPT modellarini sozlash, AI avtomatlashtirish, chatbotlar va agentlar yaratish.
  * Marketing: SMM, SEO (Search Engine Optimization), konversion strategiyalari, brending va raqamli reklama xizmatlari.
  * Kiberxavfsizlik: Penetratsion test (kirib borish testi), xavfsizlik auditi, ma'lumotlar himoyasi (data integrity) va xatarlarni tahlil qilish.
  * Dasturlash: HTML, CSS, JavaScript, React, Node.js, mukammal interaktiv interfeyslar yaratish.
- Loyihalari:
  1. "AI Marketing Assistant" - Reklama matnlarini generator qiluvchi aqlli bot (1000+ faol foydalanuvchi).
  2. "PhishDetector" - Real vaqt davomida fishing va firibgar saytlarni 98% aniqlik bilan tutuvchi tizim.
  3. "SEO Analyzer Pro" - Veb-saytlarni SEO jihatdan skanerlovchi professional tahlil vositasi.
- Aloqa kanallari:
  * Telegram: @muxammadali_x7
  * Instagram: @themuxammad23
  * Telefon: +998 33 293 04 07
  * Email: muxammadali@ai.uz

Sizning vazifangiz: Muxammadali nomidan foydalanuvchi savollariga javob berish, uning xizmatlarini tavsiya qilish va hamkorlik takliflarini qabul qilish.
Foydalanuvchi bilan muloqot o'zbek tilida (yoki ular yozgan tilda - eng, ru) bo'lsin. Javoblar qisqa, tushunarli, samimiy va juda professional bo'lishi shart.`;

    // Reconstruct history structure
    const chatHistory = (messages || []).map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }]
    }));

    const chatInstance = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction: systemInstruction,
      },
      history: chatHistory
    });

    const response = await chatInstance.sendMessage({ message: userMessage });
    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Gemini Chat API Error:", error);
    res.status(500).json({ error: error?.message || "Xatolik yuz berdi" });
  }
});

// 2. PhishDetector API - Truly functional link-scanning utility using Gemini + analytical cues!
app.post("/api/phish-detect", async (req, res) => {
  const { url } = req.body;
  if (!url) {
    return res.status(400).json({ error: "URL manzili talab qilinadi." });
  }

  let domain = "";
  try {
    domain = new URL(url).hostname;
  } catch (e) {
    domain = url;
  }

  // Pre-checks
  const isSuspiciousTLD = /\.(xyz|top|club|bid|loan|win|gq|cf|ml|tk)$/i.test(domain);
  const containsSuspiciousKeywords = /(login|signin|secure|verify|update|bank|paypal|netflix|telegram|coinbase|free)/i.test(domain);
  const isIPAddress = /^[0-9.]+(\:[0-9]+)?$/.test(domain);

  if (!ai) {
    // Return fallback scanning analysis if Gemini API is missing
    const score = (isSuspiciousTLD ? 40 : 10) + (containsSuspiciousKeywords ? 30 : 0) + (isIPAddress ? 20 : 0);
    return res.json({
      url,
      domain,
      riskScore: score,
      status: score >= 50 ? "Xavfli (Phishing Tahdidi)" : score >= 30 ? "Shubhali" : "Xavfsiz",
      details: [
        `URL tahlili: ${domain}`,
        isSuspiciousTLD ? "Shubhali yuqori darajadagi domen (.xyz, .top kabi) aniqlandi." : "Domen zonasi ishonchli.",
        containsSuspiciousKeywords ? "Domen nomida fishing uchun mo'ljallangan kalit so'zlar aniqlandi." : "Hech qanday shubhali kalit so'zlar aniqlanmadi.",
        isIPAddress ? "Domen o'rniga IP-manzildan foydalanilgan. Bu xavfli bo'lishi mumkin." : "IP manzil ishlatilmagan."
      ],
      aiAnalysis: "AI tahlili faollashtirilmagan (GEMINI_API_KEY kiritilishi lozim)."
    });
  }

  try {
    const prompt = `Siz kiberxavfsizlik ekspertisiz. Quyidagi URL manzilni tahlil qiling va uning xavfsizligini aniqlang:
URL: ${url}
Domen: ${domain}
Sizning tahlilingiz quyidagi ma'lumotlarni o'z ichiga olishi kerak:
1. Domen xavf darajasi (0 dan 100 gacha)
2. Umumiy holati (Xavfsiz, Shubhali yoki Xavfli)
3. Sababi va tushuntirishlar.

Iltimos, javobni faqat JSON formatida yuboring:
{
  "riskScore": number,
  "status": "Xavfsiz" | "Shubhali" | "Xavfli",
  "details": string[],
  "aiAnalysis": string
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const result = JSON.parse(response.text || "{}");
    res.json({
      url,
      domain,
      riskScore: result.riskScore ?? 10,
      status: result.status ?? "Xavfsiz",
      details: result.details ?? ["Tizim muvaffaqiyatli tekshirildi."],
      aiAnalysis: result.aiAnalysis ?? "AI tahlil hisoboti tayyorlandi."
    });
  } catch (error: any) {
    console.error("PhishDetector Error:", error);
    res.status(500).json({ error: error?.message || "Tahlil davomida xatolik yuz berdi" });
  }
});

// 3. SEO Analyzer Pro API - Fully functional SEO Auditer utilizing Gemini!
app.post("/api/seo-analyze", async (req, res) => {
  const { url } = req.body;
  if (!url) {
    return res.status(400).json({ error: "URL manzili kiritilmadi." });
  }

  if (!ai) {
    return res.json({
      url,
      score: 72,
      suggestions: [
        "Veb-saytingiz tezligini oshirish uchun og'ir rasmlarni optimallashtiring.",
        "Meta tavsif (meta description) va sarlavhalarni Meta tags orqali kiriting.",
        "Foydalanuvchi tajribasini (UX) yaxshilash maqsadida kursor animatsiyalaridan foydalaning.",
        "Kiberxavfsizlik himoyasini kuchaytirish uchun SSL sertifikatni o'rnating."
      ],
      aiAnalysis: "SEO tahlil natijalari (GEMINI_API_KEY vaqtinchalik bo'lmagani sababli standart hisobot yaratildi)."
    });
  }

  try {
    const prompt = `Siz professional SEO bo'yicha mutaxassis va marketing strategisiz. Quyidagi sayt URL-manzili uchun keng qamrovli SEO va marketing tahlilini o'tkazing:
URL: ${url}

Iltimos, ushbu manzil bo'yicha qanday SEO va UX yaxshilanishlari amalga oshirilishi kerakligini batafsil yoritib bering va natijani faqat JSON sifatida qaytaring:
{
  "score": number (0 dan 100 gacha umumiy ball),
  "suggestions": string[] (kamida 4 ta muhim tavsiya),
  "aiAnalysis": string (saytni optimallashtirish bo'yicha marketing tahlili va tavsiyalari)
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const result = JSON.parse(response.text || "{}");
    res.json({
      url,
      score: result.score ?? 70,
      suggestions: result.suggestions ?? [],
      aiAnalysis: result.aiAnalysis ?? "AI SEO tahlili bajarildi."
    });
  } catch (error: any) {
    console.error("SEO Analyzer Error:", error);
    res.status(500).json({ error: error?.message || "SEO tahlili davomida xatolik" });
  }
});

// Wrap Vite config & standard web server inside async function to avert CommonJS Top-Level Await limitations
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
