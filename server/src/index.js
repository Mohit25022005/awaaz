'use strict';

const express = require('express');
const path = require('path');
const { extractFields } = require('./extractor');
const { callGemini } = require('./gemini');
const { buildComplaint } = require('./template');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '64kb' }));
app.use(express.static(path.join(__dirname, '../../client')));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    hasKey: !!process.env.GEMINI_API_KEY,
    model: process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
  });
});

/**
 * POST /api/extract
 * body: { text: string, lang: 'hi' | 'en' }
 * Returns extracted fields object + any tidy incident description from LLM.
 * Never logs the transcript.
 */
app.post('/api/extract', async (req, res) => {
  const { text, lang } = req.body;
  if (!text || typeof text !== 'string' || text.trim().length < 3) {
    return res.status(400).json({ error: 'Text too short' });
  }
  if (!['hi', 'en'].includes(lang)) {
    return res.status(400).json({ error: 'Invalid lang' });
  }

  // Rule-based extraction always runs — LLM supplements it
  const ruleFields = extractFields(text, lang);

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.json({ fields: ruleFields, source: 'rule', keyMissing: true });
  }

  try {
    const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
    const llmResult = await Promise.race([
      callGemini(apiKey, model, text, lang),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('timeout')), 10000)
      ),
    ]);

    // Merge: LLM fills blanks left by rule engine; rule engine wins on amounts
    const merged = { ...llmResult };
    for (const key of Object.keys(ruleFields)) {
      if (ruleFields[key] !== null && ruleFields[key] !== undefined) {
        merged[key] = ruleFields[key];
      }
    }
    return res.json({ fields: merged, source: 'llm' });
  } catch (err) {
    // LLM failed — fall back gracefully
    console.error('[extract] LLM error:', err.message);
    return res.json({ fields: ruleFields, source: 'rule', llmError: err.message });
  }
});

/**
 * POST /api/complaint
 * body: { fields: object, lang: 'hi' | 'en' }
 * Returns { letterText, spokenSummary }
 */
app.post('/api/complaint', (req, res) => {
  const { fields, lang } = req.body;
  if (!fields || typeof fields !== 'object') {
    return res.status(400).json({ error: 'Missing fields' });
  }
  if (!['hi', 'en'].includes(lang)) {
    return res.status(400).json({ error: 'Invalid lang' });
  }
  const result = buildComplaint(fields, lang);
  res.json(result);
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '../../client/index.html'));
});

app.listen(PORT, () => {
  console.log(`Awaaz server listening on http://localhost:${PORT}`);
  if (!process.env.GEMINI_API_KEY) {
    console.log('  [info] GEMINI_API_KEY not set — running in rule-based mode');
  }
});
