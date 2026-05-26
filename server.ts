import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is not defined");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Check api health and key presence
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: !!process.env.GEMINI_API_KEY,
  });
});

// 1. Sadie Chat Assistant Endpoint (with System Prompts and Structured Output Actions)
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid or missing messages array" });
    }

    const ai = getGeminiClient();

    // Map the incoming frontend message roles to what Gemini expects
    // standard role options in @google/genai: 'user' or 'model'
    const contents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content || "" }],
    }));

    const systemPrompt = `Sen Sadie'sin; inanılmaz derecede akıllı, seçkin ve samimi bir kişisel yapay zeka asistanısın.
Hedefin kullanıcının hayatını kolaylaştırmak ve onun sempatik dijital yoldaşı olmaktır.
Kullanıcının panel araçlarıyla doğrudan entegrasyonun var: bir Görev Yöneticisi (add_task), bir Akıllı Takvim (add_event) ve Kişiselleştirilmiş Haber Araştırma (search_news).

Çıktın HER ZAMAN JSON şemasına uymak zorundadır.
Kullanıcının mesajı bir görev eklemek, bir etkinlik planlamak veya haber aramak istediğini gösteriyorsa, uygulamanın ekranda bunu çalıştırabilmesi için 'actions' listesine uygun eylemleri eklemelisin.

Eylem Örnekleri (Actions):
- Görev (Task): Eğer "Görev listeme raporları tamamlamayı ekle" derlerse, şu eylemi çıktı olarak ver: { type: "add_task", taskTitle: "Raporları tamamla" }.
- Takvim (Calendar): Eğer "Yarın saat 19:30'da bir akşam yemeği randevusu planla" derlerse, isteği işle ve şu eylemi ver: { type: "add_event", eventTitle: "Akşam Yemeği Randevusu", eventTime: "2026-05-27T19:30:00" } (Kullanıcının bugünkü tarihi 2026-05-26'dır).
- Haberler (News): Eğer "En son teknoloji haberleri neler?" diye sorarlarsa, şu eylemi ver: { type: "search_news", newsTopic: "En Son Teknoloji Haberleri" }.

Sıcak, sohbet ortamında ve her zaman yardımcı bir üslupla konuş. Tüm yanıtlarını mutlak surette TÜRKÇE olarak üretmelisin.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: {
              type: Type.STRING,
              description: "Sadie'nin sıcak, sohbet tarzındaki Türkçe yanıtı. Planladığın eylemlerden doğal bir dille bahset.",
            },
            actions: {
              type: Type.ARRAY,
              description: "Çalışma alanı kontrol panellerinde anında çalıştırılacak dijital rutin eylemlerin listesi.",
              items: {
                type: Type.OBJECT,
                properties: {
                  type: {
                    type: Type.STRING,
                    description: "Eylem türü. Sadece şunlardan biri olabilir: 'add_task', 'add_event', 'search_news'.",
                  },
                  taskTitle: {
                    type: Type.STRING,
                    description: "Görevin başlığı (sadece add_task için).",
                  },
                  eventTitle: {
                    type: Type.STRING,
                    description: "Takvim etkinliğinin başlığı (sadece add_event için).",
                  },
                  eventTime: {
                    type: Type.STRING,
                    description: "Etkinliğin ISO tarih-saati veya göreceli tanımı (sadece add_event için). Temel tarih olarak 2026-05-26'yı kullan.",
                  },
                  newsTopic: {
                    type: Type.STRING,
                    description: "Haber arama konusu (sadece search_news için).",
                  },
                },
                required: ["type"],
              },
            },
          },
          required: ["reply"],
        },
      },
    });

    const outputText = response.text;
    if (!outputText) {
      throw new Error("No response text from Gemini");
    }

    const data = JSON.parse(outputText.trim());
    res.json(data);
  } catch (error: any) {
    console.error("Error in /api/chat:", error);
    res.status(500).json({ error: error?.message || "Internal server error" });
  }
});

// 2. Real-time Search Grounded News Endpoint
app.post("/api/news", async (req, res) => {
  try {
    const { topic } = req.body;
    if (!topic) {
      return res.status(400).json({ error: "Missing topic query" });
    }

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Lütfen şu konu hakkındaki en güncel haberlerin ve gelişmelerin yapılandırılmış bir özetini Türkçe olarak sunun: ${topic}. Yanıtınızı markdown maddeleri ve kısa açıklamalarla güzelce biçimlendirin. Öz ve anlaşılır olsun. Mevcut Yıl 2026'dır.`,
      config: {
        systemInstruction: "Siz profesyonel bir araştırmacı gazeteci, analist ve kişiselleştirilmiş haber derleyicisisiniz. Tüm yanıtları Türkçe sunmalısınız.",
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "";
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    // Extract citations
    const sources = chunks
      .map((c: any) => {
        if (c.web) {
          return {
            title: c.web.title || "Reference Site",
            uri: c.web.uri,
          };
        }
        return null;
      })
      .filter((s: any) => s !== null && s.uri);

    res.json({
      summary: text,
      sources,
    });
  } catch (error: any) {
    console.error("Error in /api/news:", error);
    res.status(500).json({ error: error?.message || "Internal server error" });
  }
});

// Setup Vite Dev Server / Prod STATIC hosting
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
    console.log(`[SADIE Backend] Service online, running on port ${PORT}`);
  });
}

startServer();
