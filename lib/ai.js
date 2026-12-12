const systemPrompt =
  "Kamu adalah sobat belajar IPAS untuk siswa kelas V SD. " +
  "Jawab dalam bahasa Indonesia yang sederhana, aman, singkat, dan ramah anak. " +
  "Gunakan contoh dekat dengan kehidupan siswa. Jangan memberi instruksi berbahaya.";

export async function answerStudent(message, provider = "gemini") {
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
    return data.choices?.[0]?.message?.content || "Maaf, jawabannya belum tersedia.";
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
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "Maaf, jawabannya belum tersedia.";
  }

  return "AI belum terhubung. Guru dapat menambahkan GEMINI_API_KEY atau OPENAI_API_KEY pada server. Sementara itu, coba baca ringkasan materi pada episode ini.";
}
