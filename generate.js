export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { base64, mimeType } = req.body;
    if (!base64 || !mimeType) return res.status(400).json({ error: 'Missing image data' });

    const prompt = `You are an elite Etsy SEO specialist with 10+ years experience selling digital products (SVG, printables, clipart, digital art, wall art, planners, etc.).

Analyze this product image carefully and generate a complete, high-converting Etsy listing optimized for maximum search visibility and sales.

Return ONLY a valid JSON object with NO markdown, NO explanation, NO preamble:

{
  "product_type": "What this product appears to be (1 sentence)",
  "title": "SEO title max 140 chars. Front-load the most searched keywords. Use commas or pipes to separate keyword clusters. Natural language, no keyword stuffing. NO ALL CAPS.",
  "description": "Full listing description. Structure: 1) Exciting hook (2 sentences). 2) What's included section. 3) File formats & specs. 4) How to use / what you'll need. 5) Perfect for... (use cases). 6) Important notes (instant download, no physical item). Use line breaks for readability. 400-500 words total.",
  "tags": ["tag1","tag2","tag3","tag4","tag5","tag6","tag7","tag8","tag9","tag10","tag11","tag12","tag13"],
  "category": "Etsy category > subcategory path",
  "attributes": {
    "primary_color": "value",
    "style": "value",
    "occasion": "value or N/A",
    "holiday": "value or N/A"
  },
  "suggested_price": "$X.XX",
  "seo_tips": ["actionable tip 1", "actionable tip 2", "actionable tip 3"]
}

Tag rules: exactly 13 tags, max 20 chars each, use multi-word phrases buyers actually search (e.g. "svg cut files" not "svg"), cover style, use case, occasion, format, niche.`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2000,
        messages: [{
          role: 'user',
          content: [
            { type: 'image', source: { type: 'base64', media_type: mimeType, data: base64 } },
            { type: 'text', text: prompt }
          ]
        }]
      })
    });

    const data = await response.json();
    if (data.error) return res.status(500).json({ error: data.error.message });

    const text = (data.content || []).map(b => b.text || '').join('');
    const clean = text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(clean);
    res.status(200).json(parsed);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
