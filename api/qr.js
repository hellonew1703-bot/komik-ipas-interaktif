import QRCode from "qrcode";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Metode tidak diizinkan." });
  }

  const { url } = req.query || {};
  if (!url || typeof url !== "string") {
    return res.status(400).json({ error: "URL diperlukan." });
  }

  try {
    const png = await QRCode.toBuffer(url, { width: 320, margin: 2 });
    res.setHeader("Content-Type", "image/png");
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).send(png);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "QR Code gagal dibuat." });
  }
}
