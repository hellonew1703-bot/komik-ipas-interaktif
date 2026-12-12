import express from "express";
import QRCode from "qrcode";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));

app.post("/api/ai", async (req, res) => {
  const { message, provider = "gemini" } = req.body || {};
  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "Pesan diperlukan." });
  }

  const systemPrompt =
    "Kamu adalah sobat belajar IPAS untuk siswa kelas V SD. " +
    "Jawab dalam bahasa Indonesia yang sederhana, aman, singkat, dan ramah anak. " +
    "Gunakan contoh dekat dengan kehidupan siswa. Jangan memberi instruksi berbahaya.";

  try {
    if (provider === "openai" && process.env.OPENAI_API_KEY) {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: message }
          ],
          temperature: 0.6
        })
      });
      if (!response.ok) throw new Error(`OpenAI: ${response.status}`);
      const data = await response.json();
      return res.json({ text: data.choices?.[0]?.message?.content || "Maaf, jawabannya belum tersedia." });
    }

    if (process.env.GEMINI_API_KEY) {
      const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: `${systemPrompt}\n\nPertanyaan siswa: ${message}` }] }]
          })
        }
      );
      if (!response.ok) throw new Error(`Gemini: ${response.status}`);
      const data = await response.json();
      return res.json({ text: data.candidates?.[0]?.content?.parts?.[0]?.text || "Maaf, jawabannya belum tersedia." });
    }

    return res.json({
      text: "AI belum terhubung. Guru dapat menambahkan GEMINI_API_KEY atau OPENAI_API_KEY pada server. Sementara itu, coba baca ringkasan materi pada episode ini."
    });
  } catch (error) {
    console.error(error);
    return res.status(502).json({ error: "Layanan AI sementara tidak dapat dijangkau." });
  }
});

app.get("/api/qr", async (req, res) => {
  const url = req.query.url;
  if (!url || typeof url !== "string") return res.status(400).json({ error: "URL diperlukan." });
  try {
    const png = await QRCode.toBuffer(url, { width: 320, margin: 2 });
    res.setHeader("Content-Type", "image/png");
    res.setHeader("Cache-Control", "no-store");
    return res.send(png);
  } catch {
    return res.status(500).json({ error: "QR Code gagal dibuat." });
  }
});

app.get("*splat", (_req, res) => {
  res.sendFile("index.html", { root: "public" });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Komik IPAS aktif di http://localhost:${port}`);
});
