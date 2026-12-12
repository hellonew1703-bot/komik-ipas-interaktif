import express from "express";
import QRCode from "qrcode";
import { answerStudent } from "./lib/ai.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));

app.post("/api/ai", async (req, res) => {
  const { message, provider = "gemini" } = req.body || {};
  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "Pesan diperlukan." });
  }

  try {
    const text = await answerStudent(message, provider);
    return res.json({ text });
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
