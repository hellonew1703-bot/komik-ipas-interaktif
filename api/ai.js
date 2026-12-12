import { answerStudent } from "../lib/ai.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Metode tidak diizinkan." });
  }

  const { message, provider = "gemini" } = req.body || {};
  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "Pesan diperlukan." });
  }

  try {
    const text = await answerStudent(message, provider);
    return res.status(200).json({ text });
  } catch (error) {
    console.error(error);
    return res.status(502).json({ error: "Layanan AI sementara tidak dapat dijangkau." });
  }
}
