
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Sadece POST isteği kabul edilir." });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: "Gemini API anahtarı bulunamadı." });
  }

  const { topic, episode = 1, length = 15 } = req.body || {};

  if (!topic || typeof topic !== "string" || topic.length > 200) {
    return res.status(400).json({ error: "Geçerli bir konu gir." });
  }

  const prompt = `
Sen AI Studio OS adlı yaratıcı yapım stüdyosunun senaryo ekibisin.

Konu: ${topic}
Bölüm: ${episode}
Hedef süre: ${length} dakika.

Üç birbirinden farklı, özgün hikâye senaryosu alternatifi oluştur.

Her alternatifte:
- Başlık
- Hikâyenin özeti
- Ana karakterler
- Dramatik çatışma
- Görsel anlatım potansiyeli
- Bölümün finali

Ardından hikâye, özgünlük, görsellik ve izleyici ilgisi
açısından uzman jüri rolleriyle üç adayı değerlendir.
Her adaya 100 üzerinden puan ver.
En güçlü tek adayı kazanan seç ve nedenini açıkla.

Henüz video üretme. Sadece senaryo ve jüri değerlendirmesi yap.
Yanıtı Türkçe ve düzenli başlıklarla hazırla.
`;

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.8 }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "Gemini isteği başarısız."
      });
    }

    const result = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("\n");

    return res.status(200).json({ result });

  } catch (error) {
    return res.status(500).json({
      error: "Sunucu hatası: " + error.message
    });
  }
}
