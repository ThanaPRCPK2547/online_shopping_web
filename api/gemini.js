const GEMINI_MODEL = "gemini-2.5-flash";

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return response.status(500).json({ error: "GEMINI_API_KEY is not configured" });
  }

  try {
    const { prompt, history = [], catalog = [], matches = [] } = request.body || {};
    if (!prompt || typeof prompt !== "string") {
      return response.status(400).json({ error: "Missing prompt" });
    }

    const catalogContext = catalog
      .map((product) => `${product.name} | ${product.category} | $${product.price} | rating ${product.rating} | ${product.description}`)
      .join("\n");
    const matchedContext = matches.map((product) => `${product.name} ($${product.price})`).join(", ");
    const contents = [
      ...history.slice(-8),
      { role: "user", parts: [{ text: `${prompt}\n\nLocally matched products: ${matchedContext}` }] }
    ];

    const geminiResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{
            text: `You are Hints, a concise shopping assistant for this ecommerce demo. Reply in the same language as the user. Recommend only products from this catalog when possible. Keep answers under 120 words and mention a useful next action. Catalog:\n${catalogContext}`
          }]
        },
        contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 320
        }
      })
    });

    if (!geminiResponse.ok) {
      const detail = await geminiResponse.text();
      return response.status(geminiResponse.status).json({ error: "Gemini API error", detail });
    }

    const data = await geminiResponse.json();
    const text = data.candidates?.[0]?.content?.parts?.map((part) => part.text || "").join("").trim();
    if (!text) {
      return response.status(502).json({ error: "Gemini did not return text" });
    }

    return response.status(200).json({ text });
  } catch (error) {
    return response.status(500).json({ error: "Gemini proxy failed", detail: error.message });
  }
}
