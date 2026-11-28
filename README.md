# Awaaz 🎙️ — अपनी आवाज़ उठाएँ · Raise Your Voice

A voice-first web app that helps domestic workers and daily-wage labourers in India
file an unpaid-wages complaint. The user speaks their story in Hindi or English and
gets a ready-to-print formal complaint letter.

---

## Quick start (Docker)

```bash
git clone <repo>
cd awaaz

# Optional: add your Gemini key to enable AI extraction
# cp .env.example .env   # then fill in GEMINI_API_KEY

docker compose up --build
```

Open **http://localhost:3000** in Chrome.

The app starts and runs fully without a Gemini key — it uses rule-based extraction.
When a key is set, Gemini fills in details the rule engine misses.

---

## Setup without Docker

```bash
cd server
npm install
# Without a key:
node src/index.js
# With a key:
node --env-file=../.env src/index.js
```

---

## Running tests

```bash
cd server
node --test ../tests/extractor.test.js
```

22 tests cover: amount parsing (Hindi words, `18k`, `dedh lakh`), field extraction,
missing-field logic, and complaint template filling.

---

## Architecture

```
awaaz/
├── client/               Static HTML/CSS/JS (served by Express)
│   ├── index.html
│   └── src/
│       ├── style.css
│       └── app.js        All UI state machine, Web Speech API, fetch calls
├── server/
│   └── src/
│       ├── index.js      Express server — /api/health, /api/extract, /api/complaint
│       ├── extractor.js  Rule-based field extractor (no external deps)
│       ├── gemini.js     Gemini API call (Node built-in https, no SDK)
│       └── template.js   Fixed complaint letter template (Hindi + English)
├── tests/
│   └── extractor.test.js Node test runner tests
├── Dockerfile
├── docker-compose.yml
├── .env.example
└── README.md
```

**Data flow:**

1. User speaks → browser Web Speech API → live transcript shown on screen.
2. Transcript POSTed to `/api/extract`.
3. Server runs rule-based extractor first; if `GEMINI_API_KEY` is set, also calls Gemini (10 s timeout). Rule engine wins on amounts (year-safe).
4. Missing required fields asked one at a time by voice (follow-up loop).
5. Fields read back; user confirms or corrects by voice.
6. Confirmed fields POSTed to `/api/complaint` → fixed template filled → letter returned.
7. Letter shown on screen; spoken summary read aloud. WhatsApp share and Print/PDF buttons provided.

No database. No transcript stored server-side. All personal data lives only in the browser session.

---

## Configuration

| Variable | Default | Purpose |
|---|---|---|
| `GEMINI_API_KEY` | _(empty)_ | Google AI Studio API key. App works without it. |
| `GEMINI_MODEL` | `gemini-3.5-flash-lite` | Any current Gemini text model string. |
| `PORT` | `3000` | HTTP port. |

Get a free key at **https://aistudio.google.com/apikey**.
Current default model `gemini-3.5-flash-lite` is a stable Gemini 3 model as of November 2026.

---

## Third-party services and privacy

### Browser Web Speech API
Voice recording uses the browser's built-in `SpeechRecognition` API (Chrome/Chromium).
On most devices this **sends audio to Google's servers** for transcription.
Users should be informed of this before they speak. The app shows a language-select
screen before any recording starts; there is no silent recording.

### Google Gemini API
When `GEMINI_API_KEY` is set, the transcript is sent to the Gemini API (Google servers)
for field extraction. The server does not log transcripts; they are used only to
construct the API request and are not stored.

### No server-side storage
The server holds no session state, no database, and logs no personal data.
All user data lives in the browser's JavaScript memory and is lost on page refresh.

---

## Legal information and accuracy

- **This app generates drafting help, not legal advice.**
- The complaint letter is built from a fixed template filled with user-confirmed
  fields. The LLM only tidies the incident description; it never adds facts.
- Unknown fields are left blank and must be confirmed by the user.
- Domestic workers and daily-wage labourers may not be covered by all labour laws.
  Rules differ by state. The app does not assert that any specific law applies.
- Always confirm rights and applicable law with a legal aid centre before filing.

### Where to file (verified sources)

| Resource | Detail |
|---|---|
| **SAMADHAN Portal** | [samadhan.labour.gov.in](https://samadhan.labour.gov.in) — Ministry of Labour & Employment online complaint portal for wage claims under Payment of Wages Act 1936, Minimum Wages Act 1948, and Industrial Disputes Act 1947. |
| **Labour Commissioner** | Visit the Labour Commissioner's office in your district. Address finder: search "[city] labour commissioner office". |
| **NALSA free legal aid** | Call **15100** (toll-free, all India). National Legal Services Authority provides free legal help to workers. Website: [nalsa.gov.in](https://nalsa.gov.in) |

---

## Limitations

- Employer name extraction from Hindi sentences is heuristic and can be wrong if the
  sentence structure is unusual. The read-back screen lets the user correct this.
- State-level laws (e.g. building and construction worker cess boards) are not listed.
  The generic Labour Commissioner route is shown; legal aid can direct to the right body.
- `speechSynthesis` Hindi voice quality depends on the Android device. On some phones
  no Hindi voice is installed; the app shows text and continues.
- WhatsApp share opens `api.whatsapp.com` with the full letter as a pre-filled message.
  The user must tap Send themselves.
- Print/PDF uses the browser's print dialog (`window.print()`). On Android Chrome this
  produces a PDF when the user selects "Save as PDF".

---

## What was tested

| Test | Method | Result |
|---|---|---|
| Amount parsing (18 hazaar, 18k, dedh lakh, atharah hazar, etc.) | Automated unit tests | ✅ Pass |
| Missing-field logic (required fields null when not mentioned) | Automated unit tests | ✅ Pass |
| Template filling — English and Hindi, placeholders, disclaimer | Automated unit tests | ✅ Pass |
| `/api/health` returns `hasKey: true` with key set | PowerShell | ✅ Pass |
| `/api/extract` with Gemini — Hindi sentence, correct fields | PowerShell | ✅ Pass |
| `/api/complaint` — English letter with correct name/amount | PowerShell | ✅ Pass |
| Rule-based fallback when no key (year-not-treated-as-amount) | Node REPL | ✅ Pass |

## What you must check by voice yourself

1. **Hindi path** — tap Hindi, speak a sentence with your salary amount in Hindi words (e.g. *"18 hazaar"*, *"dedh lakh"*), confirm the live transcript appears and the amount is read back correctly.
2. **English path** — same flow in English.
3. **Follow-up loop** — omit your name from the story; check the app asks "What is your full name?" by voice.
4. **Read-back "No"** — tap "No, change something", speak a correction; verify only that field updates.
5. **Silence handling** — stay silent 8 s on the story screen → "I am still listening" appears; at 20 s the mic stops.
6. **Demo mode** — tap "Try Demo", walk all screens without mic or key; confirm the demo banner stays visible.
7. **WhatsApp share** — confirm it opens WhatsApp with the letter pre-filled.
8. **Print/PDF** — confirm the browser print dialog opens with the formatted letter.
9. **Hindi speech synthesis** — on a real Android device, verify Hindi prompts are intelligible.
10. **No-key mode** — start without a key and confirm the "key not set" notice appears and rule-based extraction still produces a usable letter.
