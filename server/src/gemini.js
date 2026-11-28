'use strict';

const https = require('https');

/**
 * callGemini(apiKey, model, transcript, lang)
 * Sends the transcript to Gemini and returns extracted fields + tidy description.
 * Throws on error or timeout (caller handles graceful fallback).
 * NEVER logs the transcript.
 */
async function callGemini(apiKey, model, transcript, lang) {
  const isHindi = lang === 'hi';

  const systemPrompt = `You are a legal assistant helping Indian workers file unpaid-wage complaints.
Extract fields from the worker's spoken statement. Reply ONLY with valid JSON, no markdown.

Required JSON shape:
{
  "worker_name": string | null,
  "employer_name": string | null,
  "work_address": string | null,
  "work_type": string | null,
  "city": string | null,
  "state": string | null,
  "start_date": string | null,
  "unpaid_months": number | null,
  "amount_due": number | null,
  "proof": string | null,
  "incident_description": string
}

Rules:
- Never invent facts. Use null for unknown fields.
- incident_description: clean 2-3 sentence summary in ${isHindi ? 'Hindi' : 'English'}, formal but simple.
- amount_due: always a number (integer rupees), never a string.
- unpaid_months: always a number.
- Understand Indian amounts: "18 hazaar" = 18000, "dedh lakh" = 150000, "2.5 lakh" = 250000.`;

  const userPrompt = `Worker's statement:\n${transcript}`;

  const body = JSON.stringify({
    system_instruction: { parts: [{ text: systemPrompt }] },
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
    generationConfig: {
      temperature: 0.1,
      maxOutputTokens: 512,
      responseMimeType: 'application/json',
    },
  });

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const responseText = await new Promise((resolve, reject) => {
    const req = https.request(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
      },
    }, (res) => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => resolve(data));
    });
    req.on('error', reject);
    req.write(body);
    req.end();
  });

  let parsed;
  try {
    parsed = JSON.parse(responseText);
  } catch {
    throw new Error('Gemini: invalid JSON response');
  }

  if (parsed.error) {
    throw new Error(`Gemini API error: ${parsed.error.message}`);
  }

  const text = parsed?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Gemini: empty response');

  // Strip markdown code fences if present
  const clean = text.replace(/^```json\s*/i, '').replace(/\s*```$/, '').trim();

  let fields;
  try {
    fields = JSON.parse(clean);
  } catch {
    throw new Error('Gemini: could not parse fields JSON');
  }

  // Sanitise types
  if (typeof fields.amount_due === 'string') {
    fields.amount_due = parseFloat(fields.amount_due.replace(/[^0-9.]/g, '')) || null;
  }
  if (typeof fields.unpaid_months === 'string') {
    fields.unpaid_months = parseFloat(fields.unpaid_months) || null;
  }

  return fields;
}

module.exports = { callGemini };
