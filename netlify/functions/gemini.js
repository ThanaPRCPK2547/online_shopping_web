const GEMINI_MODEL = "gemini-2.5-flash";

export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Method not allowed" }) };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return { statusCode: 500, body: JSON.stringify({ error: "GEMINI_API_KEY is not configured" }) };
  }

  try {
    const { prompt, history = [], catalog = [], matches = [] } = JSON.parse(event.body || "{}");
    if (!prompt || typeof prompt !== "string") {
      return { statusCode: 400, body: JSON.stringify({ error: "Missing prompt" }) };
    }

    const catalogContext = catalog
      .map((p) => `- ${p.name} | ${p.category} | $${p.price} | ⭐${p.rating} | ${p.description}`)
      .join("\n");
    const matchedContext = matches.length
      ? matches.map((p) => `${p.name} ($${p.price})`).join(", ")
      : "ไม่มีสินค้าที่ตรงกัน";

    const systemPrompt = `คุณคือ Hints ผู้ช่วยช้อปปิ้ง AI ที่เป็นมิตรและกระชับ
ตอบในภาษาเดียวกับผู้ใช้เสมอ (ถ้าถามภาษาไทย ตอบภาษาไทย)
แนะนำเฉพาะสินค้าจาก catalog นี้เท่านั้น ห้ามแต่งสินค้าขึ้นมาเอง
ตอบให้กระชับ ไม่เกิน 150 คำ และแนะนำ action ถัดไปเสมอ เช่น "ลองดูสินค้าที่แนะนำด้านล่างได้เลย"

Catalog สินค้าทั้งหมด:
${catalogContext}

สินค้าที่ระบบจับคู่ได้: ${matchedContext}`;

    const contents = [
      ...history.slice(-10),
      { role: "user", parts: [{ text: prompt }] }
    ];

    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: { temperature: 0.7, maxOutputTokens: 512 }
        })
      }
    );

    if (!geminiResponse.ok) {
      const detail = await geminiResponse.text();
      return { statusCode: geminiResponse.status, body: JSON.stringify({ error: "Gemini API error", detail }) };
    }

    const data = await geminiResponse.json();
    const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();
    if (!text) {
      return { statusCode: 502, body: JSON.stringify({ error: "Gemini did not return text" }) };
    }

    return { statusCode: 200, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) };
  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ error: "Gemini proxy failed", detail: error.message }) };
  }
};
