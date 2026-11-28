'use strict';

/**
 * Rule-based field extractor for unpaid-wage complaints.
 * Works on Hindi, Hinglish and Indian English.
 * Returns an object with all known fields; unknown fields are null.
 */

// Amount words
const UNIT_MAP = {
  hazaar: 1000, hazar: 1000, hajar: 1000, haj: 1000,
  thousand: 1000,
  lakh: 100000, lac: 100000, lacs: 100000, lakhs: 100000,
  crore: 10000000, crores: 10000000,
  k: 1000,
};

// Hindi number words  → digit
const HINDI_NUMS = {
  ek: 1, do: 2, teen: 3, tin: 3, char: 4, paanch: 5, chhe: 6, saat: 7,
  aath: 8, nau: 9, das: 10, gyarah: 11, barah: 12, terah: 13, chaudah: 14,
  pandrah: 15, solah: 16, satrah: 17, atharah: 18, unniis: 19, bees: 20,
  tees: 30, chaalees: 40, pachaas: 50, saath: 60, satthar: 70, assi: 80,
  nabbe: 90,
  // composite
  dedh: 1.5, dhai: 2.5,
};

/**
 * parseAmount(text) → number | null
 * Understands: "18 hazaar", "atharah hazar", "18k", "dedh lakh", "1.5 lakh",
 * "Rs 5000", "₹ 8500", plain integers.
 */
function parseAmount(raw) {
  if (!raw) return null;
  const s = raw.toLowerCase().trim()
    .replace(/[₹,]/g, '')
    .replace(/\brs\.?\s*/g, '')
    .replace(/\brupees?\b/g, '')
    .replace(/\brupaye\b/g, '');

  // Try direct number first
  const direct = parseFloat(s);
  if (!isNaN(direct) && !/[a-z]/i.test(s)) return direct;

  // Handle "18k", "2.5k", "1.5lakh" etc. (number glued to unit)
  const glued = s.replace(/([0-9.]+)\s*([a-z]+)/gi, '$1 $2');

  // Split into tokens
  const tokens = glued.split(/[\s\-]+/);
  let total = 0;
  let current = 0;

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    // numeric literal
    const n = parseFloat(t);
    if (!isNaN(n)) { current = n; continue; }
    // Hindi word number
    if (HINDI_NUMS[t] !== undefined) { current = HINDI_NUMS[t]; continue; }
    // unit multiplier
    if (UNIT_MAP[t] !== undefined) {
      if (current === 0) current = 1;
      total += current * UNIT_MAP[t];
      current = 0;
      continue;
    }
    // "dedh" = 1.5 (already in HINDI_NUMS but also could precede a unit)
    // handled above via HINDI_NUMS
  }
  total += current;
  return total > 0 ? total : null;
}

/**
 * extractFields(text, lang) → fields object
 */
function extractFields(text, lang) {
  const t = text;
  const tl = t.toLowerCase();

  const fields = {
    worker_name: null,
    employer_name: null,
    work_address: null,
    work_type: null,
    city: null,
    state: null,
    start_date: null,
    unpaid_months: null,
    amount_due: null,
    proof: null,
    incident_description: text.trim(),
  };

  // ── Worker name ──────────────────────────────────────────────────────────
  // "mera naam X hai" / "my name is X"
  const nameHi = t.match(/mera\s+naam\s+([A-Za-z\u0900-\u097F][A-Za-z\u0900-\u097F\s]{1,30}?)(?:\s+hai|\s+he|\s*,|\s*\.)/i);
  const nameEn = t.match(/(?:my\s+name\s+is|i\s+am|i'm)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/i);
  if (nameHi) fields.worker_name = nameHi[1].trim();
  else if (nameEn) fields.worker_name = nameEn[1].trim();

  // ── Employer name ────────────────────────────────────────────────────────
  // "Sharma memsaab" / "memsaab Gupta" / "malik ka naam X" / "employer is X"
  const empHi1 = t.match(/([A-Z][a-zA-Z]+)\s+(?:memsaab|saheb|seth|madam|ji)\b/i);
  const empHi2 = t.match(/(?:memsaab|saheb|seth|malik|malkin)\s+([A-Z][a-zA-Z\s]{1,30}?)(?:\s+ke|\s+ka|\s+ki|\s+ne|\s*,|\s*\.)/i);
  const empHi3 = t.match(/(?:malik|niyokta|employer)\s+ka\s+naam\s+([A-Za-z][a-zA-Z\s]{1,30}?)(?:\s+hai|\s+he|\s*,|\s*\.)/i);
  const empEn = t.match(/(?:employer|boss|owner|my\s+employer)\s+(?:is\s+)?([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/i);
  if (empHi1) fields.employer_name = empHi1[1].trim() + ' ' + empHi1[0].match(/(?:memsaab|saheb|seth|madam|ji)\b/i)[0];
  else if (empHi2) fields.employer_name = empHi2[1].trim();
  else if (empHi3) fields.employer_name = empHi3[1].trim();
  else if (empEn) fields.employer_name = empEn[1].trim();

  // ── Months unpaid ────────────────────────────────────────────────────────
  const monthsEn = tl.match(/(\w+)\s+months?\s+(?:salary|wages?|payment|pay|ka\s+paisa|ka\s+pesa)/);
  const monthsHi = tl.match(/(\w+)\s+mahine?\s+(?:se|ka|ki)\s+/);
  const monthsHi2 = tl.match(/(\d+)\s+mahine?\b/);
  const monthsRaw = monthsEn || monthsHi || monthsHi2;
  if (monthsRaw) {
    const mn = parseFloat(monthsRaw[1]) || HINDI_NUMS[monthsRaw[1]] || null;
    if (mn && mn > 0 && mn <= 60) fields.unpaid_months = mn;
  }

  // ── Amount due ───────────────────────────────────────────────────────────
  // Priority 1: explicit currency+unit expressions (most reliable)
  const amtPatterns = [
    // "18 hazaar rupaye", "dedh lakh", "18k rupees"
    /(?:₹|rs\.?\s*|rupees?\s*|rupaye\s*)(\d[\d,.]*(?:\.\d+)?)\s*(?:hazaar|hazar|hajar|lakh|lac|lakhs?|crores?|k|thousand)?/gi,
    // "18 hazaar", "dedh lakh" (with unit, no currency prefix)
    /\b(\d+(?:\.\d+)?)\s+(?:hazaar|hazar|hajar|lakh|lac|lakhs?|crores?|k|thousand)\b/gi,
    // Hindi word + unit: "atharah hazar", "barah hazaar", "dedh lakh"
    /\b(?:ek|do|teen|tin|char|paanch|chhe|saat|aath|nau|das|gyarah|barah|terah|chaudah|pandrah|solah|satrah|atharah|unniis|bees|tees|chaalees|pachaas|saath|assi|nabbe|dedh|dhai)\s+(?:hazaar|hazar|hajar|lakh|lac|lakhs?|crores?|thousand)\b/gi,
  ];

  for (const re of amtPatterns) {
    for (const m of text.matchAll(re)) {
      const candidate = parseAmount(m[0]);
      // Sanity: at least ₹500, not a year (1900–2100)
      if (candidate && candidate >= 500 && !(candidate >= 1900 && candidate <= 2100)) {
        fields.amount_due = candidate;
        break;
      }
    }
    if (fields.amount_due) break;
  }

  // ── Work type ────────────────────────────────────────────────────────────
  const workTypes = [
    'domestic worker', 'maid', 'cook', 'driver', 'construction', 'factory',
    'farm', 'daily wage', 'labour', 'laborer', 'mason', 'carpenter', 'plumber',
    'kaam wali', 'bai', 'kaam', 'mazdoor', 'mistri',
  ];
  for (const wt of workTypes) {
    if (tl.includes(wt)) { fields.work_type = wt; break; }
  }

  // ── Proof ────────────────────────────────────────────────────────────────
  const proofWords = ['slip', 'receipt', 'contract', 'agreement', 'photo', 'video',
    'whatsapp', 'message', 'chat', 'witness', 'gawaah', 'saboot', 'document',
    'id card', 'aadhar', 'adhar'];
  const foundProofs = proofWords.filter(p => tl.includes(p));
  if (foundProofs.length) fields.proof = foundProofs.join(', ');

  // ── Dates ────────────────────────────────────────────────────────────────
  // "since January 2023" / "se january 2023"
  const dateEn = t.match(/(?:since|from|starting)\s+((?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{4})/i);
  const dateHi = t.match(/(?:se|january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{4})/i);
  if (dateEn) fields.start_date = dateEn[1];
  else if (dateHi) fields.start_date = dateHi[0];

  // ── City / State (simple keyword scan) ───────────────────────────────────
  const cities = [
    'mumbai', 'delhi', 'bangalore', 'bengaluru', 'hyderabad', 'chennai',
    'kolkata', 'pune', 'ahmedabad', 'jaipur', 'lucknow', 'surat', 'kanpur',
    'nagpur', 'indore', 'bhopal', 'patna', 'vadodara', 'ghaziabad', 'noida',
    'coimbatore', 'visakhapatnam', 'agra', 'meerut', 'varanasi',
  ];
  const states = [
    'maharashtra', 'delhi', 'karnataka', 'telangana', 'tamil nadu', 'west bengal',
    'gujarat', 'rajasthan', 'uttar pradesh', 'madhya pradesh', 'bihar', 'odisha',
    'kerala', 'haryana', 'punjab', 'jharkhand', 'uttarakhand', 'assam',
  ];
  for (const c of cities) {
    if (tl.includes(c)) { fields.city = c.charAt(0).toUpperCase() + c.slice(1); break; }
  }
  for (const s of states) {
    if (tl.includes(s)) { fields.state = s.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '); break; }
  }

  return fields;
}

module.exports = { extractFields, parseAmount };
