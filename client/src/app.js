/* ── Awaaz – Main application ── */
'use strict';

// ── State ──────────────────────────────────────────────────────────────────
const state = {
  lang: null,         // 'hi' | 'ta' | 'en'
  fields: {},
  storyText: '',
  demoMode: false,
  keyMissing: false,
};

// ── Translations ───────────────────────────────────────────────────────────
const T = {
  hi: {
    langPrompt: 'हिंदी, तमिल, या इंग्लिश? अपनी भाषा बोलें या बटन दबाएं।',
    storyStep: 'अपनी बात बताएं',
    storyPrompt: 'मुझे बताएं क्या हुआ। आपने कहाँ काम किया, कितने महीने का पैसा नहीं मिला, और कितना पैसा बनता है।',
    micStart: 'बोलना शुरू करें',
    micStop: 'बोलना बंद करें',
    micListening: '🎤 सुन रहा हूँ...',
    micIdle: 'माइक दबाएं',
    storyNext: 'आगे बढ़ें →',
    noiseRepeat: 'कृपया फिर से बोलें, समझ नहीं आया।',
    silenceMsg: 'मैं अभी भी सुन रहा हूँ...',
    typeFallback: 'टाइप करके लिखें',
    typeSubmit: 'भेजें',
    typeLabel: 'यहाँ लिखें:',
    readbackTitle: 'क्या यह सही है?',
    readbackQuestion: 'क्या यह जानकारी सही है?',
    confirmYes: '✅ हाँ, सही है',
    confirmNo: '✏️ नहीं, बदलना है',
    correctionPrompt: 'क्या बदलना है? बोलें या लिखें।',
    correctionMicLabel: 'सुधार बोलें',
    draftTitle: '📄 आपकी शिकायत',
    whatsapp: '📱 WhatsApp पर भेजें',
    print: '🖨️ Print / PDF',
    restart: '🔄 फिर से शुरू',
    loading: 'प्रक्रिया हो रही है...',
    micDenied: 'माइक की अनुमति नहीं मिली। कृपया टाइप करें।',
    micUnsupported: 'यह ब्राउज़र आवाज़ नहीं समझ सकता। कृपया Chrome में खोलें।',
    noVoice: 'हिंदी आवाज़ उपलब्ध नहीं। पढ़कर जवाब दें।',
    noInternet: 'इंटरनेट नहीं है। आपका डेटा सेव हो गया है।',
    keyNotSet: 'AI की चाबी (key) नहीं है। नियम-आधारित तरीके से जानकारी निकाली जाएगी।',
    followupProgress: 'प्रश्न {n} / {total}',
    fieldLabels: {
      worker_name: 'आपका नाम',
      employer_name: 'मालिक का नाम',
      work_address: 'काम की जगह',
      work_type: 'काम का प्रकार',
      city: 'शहर',
      state: 'राज्य',
      start_date: 'काम शुरू',
      unpaid_months: 'महीने बकाया',
      amount_due: 'बकाया राशि',
      proof: 'सबूत',
    },
    questions: {
      worker_name: 'आपका पूरा नाम क्या है?',
      employer_name: 'आपके मालिक / नियोक्ता का नाम क्या है?',
      work_address: 'आपने कहाँ काम किया? पूरा पता बताएं।',
      unpaid_months: 'कितने महीने का पैसा नहीं मिला?',
      amount_due: 'कुल कितना पैसा बनता है? जैसे — "18 हज़ार" या "डेढ़ लाख"।',
    },
    nextSteps: `<h3>अगले कदम</h3>
<ul>
  <li>साथ ले जाएं: पहचान पत्र (Aadhar), तनख्वाह की पर्ची (यदि हो), WhatsApp संदेश का स्क्रीनशॉट।</li>
  <li>कहाँ दर्ज करें: अपने ज़िले के <strong>श्रम आयुक्त कार्यालय</strong> में जाएं।</li>
  <li>ऑनलाइन: <a href="https://samadhan.labour.gov.in" target="_blank" rel="noopener">SAMADHAN पोर्टल</a> पर शिकायत दर्ज करें।</li>
  <li>मुफ़्त कानूनी सहायता: NALSA हेल्पलाइन <strong>15100</strong> पर कॉल करें।</li>
  <li><em>नोट: घरेलू कामगारों पर सभी श्रम कानून लागू नहीं होते। कानूनी सहायता केंद्र से पुष्टि करें।</em></li>
</ul>`,
    disclaimer: '⚠️ यह शिकायत केवल मसौदा सहायता है — कानूनी सलाह नहीं। सही कानून और अधिकारों की जानकारी के लिए NALSA (15100) से सम्पर्क करें।',
  },

  ta: {
    langPrompt: 'தமிழ், இந்தி, அல்லது ஆங்கிலம்? உங்கள் மொழியில் பேசுங்கள் அல்லது பொத்தானை அழுத்துங்கள்.',
    storyStep: 'என்ன நடந்தது சொல்லுங்கள்',
    storyPrompt: 'என்ன நடந்தது சொல்லுங்கள். எங்கே வேலை செய்தீர்கள், எத்தனை மாதம் சம்பளம் கிடைக்கவில்லை, எவ்வளவு பணம் வர வேண்டும்?',
    micStart: 'பேச ஆரம்பிக்கவும்',
    micStop: 'நிறுத்தவும்',
    micListening: '🎤 கேட்கிறேன்...',
    micIdle: 'மைக் அழுத்தவும்',
    storyNext: 'தொடரவும் →',
    noiseRepeat: 'தெளிவாக கேட்கவில்லை. மீண்டும் சொல்லுங்கள்.',
    silenceMsg: 'நான் இன்னும் கேட்கிறேன்...',
    typeFallback: 'தட்டச்சு செய்யவும்',
    typeSubmit: 'அனுப்பவும்',
    typeLabel: 'இங்கே எழுதவும்:',
    readbackTitle: 'இது சரியா?',
    readbackQuestion: 'இந்த தகவல் சரியா?',
    confirmYes: '✅ ஆம், சரி',
    confirmNo: '✏️ இல்லை, மாற்றவும்',
    correctionPrompt: 'என்ன மாற்றணும்? பேசவும் அல்லது எழுதவும்.',
    correctionMicLabel: 'திருத்தம் சொல்லவும்',
    draftTitle: '📄 உங்கள் புகார்',
    whatsapp: '📱 WhatsApp-ல் அனுப்பவும்',
    print: '🖨️ Print / PDF',
    restart: '🔄 மீண்டும் தொடங்கவும்',
    loading: 'செயலாக்கப்படுகிறது...',
    micDenied: 'மைக் அனுமதி மறுக்கப்பட்டது. தயவுசெய்து தட்டச்சு செய்யவும்.',
    micUnsupported: 'இந்த உலாவி குரல் உள்ளீட்டை ஆதரிக்கவில்லை. Chrome-ல் திறக்கவும்.',
    noVoice: 'தமிழ் குரல் கிடைக்கவில்லை. உரை காட்டப்படும்.',
    noInternet: 'இணைய இணைப்பு இல்லை. தரவு சேமிக்கப்பட்டது.',
    keyNotSet: 'API key இல்லை. விதி அடிப்படையிலான பிரிப்பு பயன்படுத்தப்படும்.',
    followupProgress: 'கேள்வி {n} / {total}',
    fieldLabels: {
      worker_name: 'உங்கள் பெயர்',
      employer_name: 'முதலாளி பெயர்',
      work_address: 'வேலை இடம்',
      work_type: 'வேலை வகை',
      city: 'நகரம்',
      state: 'மாநிலம்',
      start_date: 'தொடக்க தேதி',
      unpaid_months: 'நிலுவை மாதங்கள்',
      amount_due: 'நிலுவை தொகை',
      proof: 'ஆதாரம்',
    },
    questions: {
      worker_name: 'உங்கள் முழு பெயர் என்ன?',
      employer_name: 'உங்கள் முதலாளியின் பெயர் என்ன?',
      work_address: 'நீங்கள் எங்கே வேலை செய்தீர்கள்? முழு முகவரி சொல்லுங்கள்.',
      unpaid_months: 'எத்தனை மாதம் சம்பளம் கிடைக்கவில்லை?',
      amount_due: 'மொத்தம் எவ்வளவு பணம் வர வேண்டும்? உதாரணம்: "பதினெட்டு ஆயிரம்".',
    },
    nextSteps: `<h3>அடுத்த கட்டங்கள்</h3>
<ul>
  <li>எடுத்துச் செல்லவும்: Aadhar அட்டை, ஊதிய ரசீது (இருந்தால்), WhatsApp செய்தி ஸ்கிரீன்ஷாட்.</li>
  <li>எங்கே போக வேண்டும்: உங்கள் மாவட்ட <strong>தொழிலாளர் ஆணையர் அலுவலகம்</strong>.</li>
  <li>ஆன்லைன்: <a href="https://samadhan.labour.gov.in" target="_blank" rel="noopener">SAMADHAN போர்டல்</a>-ல் புகார் அளிக்கவும்.</li>
  <li>இலவச சட்ட உதவி: NALSA helpline <strong>15100</strong> அழைக்கவும்.</li>
  <li><em>குறிப்பு: வீட்டு வேலையாட்களுக்கு அனைத்து தொழிலாளர் சட்டங்களும் பொருந்தாது. சட்ட உதவி மையத்தில் உறுதிப்படுத்தவும்.</em></li>
</ul>`,
    disclaimer: '⚠️ இது வரைவு உதவி மட்டுமே — சட்ட ஆலோசனை அல்ல. எந்த சட்டங்கள் பொருந்துகின்றன என்பதை NALSA (15100) மூலம் உறுதிப்படுத்தவும்.',
  },

  en: {
    langPrompt: 'Say Tamil, Hindi or English — or tap a button below.',
    storyStep: 'Tell your story',
    storyPrompt: 'Tell me what happened. Where did you work, how many months were you not paid, and how much money is owed?',
    micStart: 'Start speaking',
    micStop: 'Stop speaking',
    micListening: '🎤 Listening...',
    micIdle: 'Tap to speak',
    storyNext: 'Continue →',
    noiseRepeat: 'Sorry, I could not understand. Please try again.',
    silenceMsg: 'I am still listening...',
    typeFallback: 'Type instead',
    typeSubmit: 'Submit',
    typeLabel: 'Type your answer:',
    readbackTitle: 'Is this correct?',
    readbackQuestion: 'Is all this information correct?',
    confirmYes: '✅ Yes, correct',
    confirmNo: '✏️ No, change something',
    correctionPrompt: 'What needs to change? Speak or type.',
    correctionMicLabel: 'Speak correction',
    draftTitle: '📄 Your Complaint',
    whatsapp: '📱 Share on WhatsApp',
    print: '🖨️ Print / Save PDF',
    restart: '🔄 Start again',
    loading: 'Processing...',
    micDenied: 'Microphone access denied. Please type your answer.',
    micUnsupported: 'This browser does not support voice input. Please open in Chrome.',
    noVoice: 'No English voice available. Text will be shown.',
    noInternet: 'No internet connection. Your data has been saved.',
    keyNotSet: 'API key not set. Using rule-based extraction.',
    followupProgress: 'Question {n} of {total}',
    fieldLabels: {
      worker_name: 'Your name',
      employer_name: "Employer's name",
      work_address: 'Work address',
      work_type: 'Type of work',
      city: 'City',
      state: 'State',
      start_date: 'Start date',
      unpaid_months: 'Months unpaid',
      amount_due: 'Amount owed',
      proof: 'Evidence',
    },
    questions: {
      worker_name: 'What is your full name?',
      employer_name: "What is the name of your employer or employer's household?",
      work_address: 'What is the address where you worked? Please give as much detail as possible.',
      unpaid_months: 'How many months of wages have not been paid?',
      amount_due: 'How much total money is owed? For example: "18 thousand" or "one and a half lakh".',
    },
    nextSteps: `<h3>Next Steps</h3>
<ul>
  <li>Bring with you: ID (Aadhar card), any pay slips, WhatsApp message screenshots.</li>
  <li>Where to file: Visit the <strong>Labour Commissioner's office</strong> in your district.</li>
  <li>Online: File on the <a href="https://samadhan.labour.gov.in" target="_blank" rel="noopener">SAMADHAN portal</a>.</li>
  <li>Free legal help: Call NALSA helpline <strong>15100</strong>.</li>
  <li><em>Note: domestic workers may not be covered by all labour laws. Confirm with a legal aid centre what applies to you.</em></li>
</ul>`,
    disclaimer: '⚠️ This is drafting help only — not legal advice. Contact NALSA (15100) to confirm which laws apply to your situation.',
  },
};

// Language → Web Speech API locale
const LANG_LOCALE = { hi: 'hi-IN', ta: 'ta-IN', en: 'en-IN' };

// Required fields for the complaint
const REQUIRED_FIELDS = ['worker_name', 'employer_name', 'work_address', 'unpaid_months', 'amount_due'];

// ── DOM helpers ────────────────────────────────────────────────────────────
const $ = (id) => document.getElementById(id);
const show = (id) => $(id).classList.remove('hidden');
const hide = (id) => $(id).classList.add('hidden');

function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(`screen-${name}`).classList.add('active');
  window.scrollTo(0, 0);
}

function showError(msg, duration = 4000) {
  const el = $('error-toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.add('hidden'), duration);
}

function showLoading(text) {
  $('loading-text').textContent = text || T[state.lang]?.loading || 'Processing...';
  show('loading-overlay');
}
function hideLoading() { hide('loading-overlay'); }

// ── Offline save (localStorage) ────────────────────────────────────────────
function saveProgress() {
  try {
    localStorage.setItem('awaaz_draft', JSON.stringify({
      lang: state.lang,
      fields: state.fields,
      storyText: state.storyText,
      savedAt: Date.now(),
    }));
  } catch {}
}

function clearProgress() {
  try { localStorage.removeItem('awaaz_draft'); } catch {}
}

// ── Speech synthesis ───────────────────────────────────────────────────────
let isSpeaking = false;

function speak(text, onEnd) {
  if (!window.speechSynthesis) { if (onEnd) onEnd(); return; }
  window.speechSynthesis.cancel();

  const utter = new SpeechSynthesisUtterance(text);
  const locale = LANG_LOCALE[state.lang] || 'en-IN';
  utter.lang = locale;
  utter.rate = 0.9;
  utter.pitch = 1.0;

  // Try to pick a matching voice
  const voices = window.speechSynthesis.getVoices();
  const prefix = locale.split('-')[0];
  const matched = voices.find(v => v.lang.startsWith(prefix));
  if (matched) utter.voice = matched;

  isSpeaking = true;
  utter.onend = () => { isSpeaking = false; if (onEnd) onEnd(); };
  utter.onerror = () => { isSpeaking = false; if (onEnd) onEnd(); };

  window.speechSynthesis.speak(utter);
}

function stopSpeaking() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  isSpeaking = false;
}

if (window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {};
}

// ── Speech recognition ─────────────────────────────────────────────────────
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let activeRecognizer = null; // always points to the currently running recognizer
let silenceTimer = null;
let silenceWarnTimer = null;
let failCount = 0;

function createRecognizer(lang, onResult, onError, onEnd) {
  if (!SpeechRecognition) {
    onError('unsupported');
    return null;
  }
  const r = new SpeechRecognition();
  r.lang = LANG_LOCALE[lang] || 'en-IN';
  r.continuous = true;
  r.interimResults = true;
  r.maxAlternatives = 1;

  let finalTranscript = '';
  let interimTranscript = '';

  r.onresult = (e) => {
    clearSilenceTimers();
    interimTranscript = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const result = e.results[i];
      if (result.isFinal) {
        finalTranscript += result[0].transcript + ' ';
      } else {
        interimTranscript += result[0].transcript;
      }
    }
    onResult(finalTranscript + interimTranscript, finalTranscript);
    startSilenceTimers();
  };

  r.onerror = (e) => {
    clearSilenceTimers();
    activeRecognizer = null;
    if (e.error === 'not-allowed' || e.error === 'permission-denied') {
      onError('denied');
    } else if (e.error === 'no-speech') {
      onError('no-speech');
    } else {
      onError(e.error);
    }
  };

  r.onend = () => {
    clearSilenceTimers();
    activeRecognizer = null;
    onEnd(finalTranscript.trim());
  };

  return r;
}

function startSilenceTimers() {
  clearSilenceTimers();
  silenceWarnTimer = setTimeout(() => {
    // Update whichever mic-status is currently visible
    const statusEls = document.querySelectorAll('.mic-status');
    statusEls.forEach(el => {
      if (!el.closest('.screen')?.classList.contains('active')) return;
      el.textContent = T[state.lang]?.silenceMsg || 'Still listening...';
    });
  }, 8000);
  silenceTimer = setTimeout(() => {
    // Stop the active recognizer after 20 s of silence
    if (activeRecognizer) {
      try { activeRecognizer.stop(); } catch {}
    }
  }, 20000);
}

function clearSilenceTimers() {
  clearTimeout(silenceTimer);
  clearTimeout(silenceWarnTimer);
}

// ── Amount parsing ─────────────────────────────────────────────────────────
const UNIT_MAP = {
  hazaar: 1000, hazar: 1000, hajar: 1000,
  thousand: 1000, aayiram: 1000,
  lakh: 100000, lac: 100000, lacs: 100000, lakhs: 100000, latcham: 100000,
  crore: 10000000, crores: 10000000,
  k: 1000,
};
const WORD_NUMS = {
  // Hindi
  ek: 1, do: 2, teen: 3, tin: 3, char: 4, paanch: 5, chhe: 6, saat: 7,
  aath: 8, nau: 9, das: 10, gyarah: 11, barah: 12, terah: 13, chaudah: 14,
  pandrah: 15, solah: 16, satrah: 17, atharah: 18, bees: 20,
  tees: 30, chaalees: 40, pachaas: 50, saath: 60, assi: 80, nabbe: 90,
  dedh: 1.5, dhai: 2.5,
  // Tamil (approximate transliteration)
  onnu: 1, rendu: 2, moonnu: 3, naalu: 4, anju: 5, aaru: 6,
  ezhu: 7, ettu: 8, onbathu: 9, pathu: 10,
  pathinaaru: 16, pathinezhu: 17, pathinettu: 18, irupathu: 20,
  mupppathu: 30, naarpathu: 40, aimbathu: 50,
};

function parseAmount(raw) {
  if (!raw) return null;
  const s = String(raw).toLowerCase()
    .replace(/[₹,]/g, '')
    .replace(/\brs\.?\s*/g, '')
    .replace(/\brupees?\b/g, '')
    .replace(/\brupaye\b/g, '')
    .trim();
  const direct = parseFloat(s);
  if (!isNaN(direct) && !/[a-z]/i.test(s)) return direct;

  // Handle "18k", "1.5lakh" (number glued to unit)
  const glued = s.replace(/([0-9.]+)\s*([a-z]+)/gi, '$1 $2');
  const tokens = glued.split(/[\s\-]+/);
  let total = 0, current = 0;
  for (const t of tokens) {
    const n = parseFloat(t);
    if (!isNaN(n)) { current = n; continue; }
    if (WORD_NUMS[t] !== undefined) { current = WORD_NUMS[t]; continue; }
    if (UNIT_MAP[t] !== undefined) { total += (current || 1) * UNIT_MAP[t]; current = 0; continue; }
  }
  total += current;
  return total > 0 ? total : null;
}

// ── API calls ──────────────────────────────────────────────────────────────
async function apiExtract(text) {
  const resp = await fetch('/api/extract', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, lang: state.lang === 'ta' ? 'en' : state.lang }),
  });
  if (!resp.ok) throw new Error('Server error ' + resp.status);
  return resp.json();
}

async function apiComplaint(fields) {
  const resp = await fetch('/api/complaint', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields, lang: state.lang === 'ta' ? 'en' : state.lang }),
  });
  if (!resp.ok) throw new Error('Server error ' + resp.status);
  return resp.json();
}

// ── Screen 0: Language select ──────────────────────────────────────────────
// Speak the language prompt once the page loads (no mic active yet)
window.addEventListener('load', () => {
  // Load voices — Chrome loads them async
  const trySpeak = () => {
    if (window.speechSynthesis) {
      const utter = new SpeechSynthesisUtterance(
        'Apni bhasha chunein. Say Tamil, Hindi or English.'
      );
      utter.lang = 'hi-IN';
      utter.rate = 0.85;
      window.speechSynthesis.speak(utter);
    }
  };
  if (window.speechSynthesis) {
    if (window.speechSynthesis.getVoices().length > 0) {
      setTimeout(trySpeak, 600);
    } else {
      window.speechSynthesis.onvoiceschanged = () => setTimeout(trySpeak, 300);
    }
  }
});

document.querySelectorAll('.btn-lang').forEach(btn => {
  btn.addEventListener('click', () => {
    state.lang = btn.dataset.lang;
    stopSpeaking();
    initApp();
    showScreen('story');
    renderStoryScreen();
  });
});

$('btn-demo').addEventListener('click', () => {
  state.demoMode = true;
  state.lang = 'hi';
  show('demo-banner');
  stopSpeaking();
  runDemo();
});

// ── Demo ───────────────────────────────────────────────────────────────────
function runDemo() {
  // Show all screens in sequence with 3-second pauses so evaluators see the flow
  const demoFields = {
    worker_name: 'Sunita Devi',
    employer_name: 'Memsaab Sharma (12-B, Vasant Kunj)',
    work_address: '12-B Vasant Kunj, New Delhi',
    work_type: 'domestic worker',
    city: 'Delhi',
    state: 'Delhi',
    start_date: 'January 2024',
    unpaid_months: 3,
    amount_due: 18000,
    proof: 'WhatsApp messages, witness (neighbour)',
    incident_description:
      'Sunita Devi worked as a domestic helper at 12-B Vasant Kunj from January 2024. She was not paid for 3 months. Total outstanding is ₹18,000. The employer stopped responding after she asked for payment.',
  };

  // Step 1: show story screen with pre-filled transcript
  showScreen('story');
  const t = T[state.lang];
  $('story-step-label').textContent = t.storyStep;
  $('story-prompt').textContent = t.storyPrompt;
  $('mic-label').textContent = t.micStart;
  $('btn-story-next').style.display = 'none';
  hide('fallback-type');
  $('transcript-box').textContent =
    'Memsaab Sharma mujhe 3 mahine se 18 hazaar rupaye nahi de rahi hain. Main 12-B Vasant Kunj mein kaam karti hoon January 2024 se. Mere paas WhatsApp messages hain.';

  setTimeout(() => {
    // Step 2: skip to readback
    state.fields = demoFields;
    showScreen('readback');
    renderReadbackScreen();
  }, 2500);
}

// ── Screen 1: Story ────────────────────────────────────────────────────────
function renderStoryScreen() {
  const t = T[state.lang];
  $('story-step-label').textContent = t.storyStep;
  $('story-prompt').textContent = t.storyPrompt;
  $('mic-label').textContent = t.micStart;
  $('btn-story-next').textContent = t.storyNext;
  $('btn-story-next').style.display = 'none';
  $('transcript-box').textContent = '';
  $('mic-status').textContent = t.micIdle;
  $('mic-status').classList.remove('error');
  hide('fallback-type');

  setTimeout(() => speak(t.storyPrompt), 400);
  setupStoryMic();
}

let storyRecognizer = null;
let storyFinal = '';
let storyRecordingTimeout = null;

function setupStoryMic() {
  const t = T[state.lang];
  const micBtn = $('btn-mic');

  micBtn.onclick = () => {
    if (isSpeaking) stopSpeaking();
    if (micBtn.classList.contains('listening')) {
      stopStoryRecording();
    } else {
      startStoryRecording();
    }
  };

  $('btn-story-next').onclick = () => {
    if (storyFinal.trim().length < 3) {
      showError(t.noiseRepeat);
      return;
    }
    processStory(storyFinal);
  };

  $('btn-type-submit').textContent = t.typeSubmit;
  $('type-label').textContent = t.typeLabel;
  $('btn-type-submit').onclick = () => {
    const v = $('type-input').value.trim();
    if (v.length >= 3) processStory(v);
  };
}

function startStoryRecording() {
  const t = T[state.lang];
  const micBtn = $('btn-mic');
  storyFinal = '';

  storyRecognizer = createRecognizer(
    state.lang,
    (full, final) => {
      $('transcript-box').textContent = full;
      storyFinal = final;
      $('btn-story-next').style.display = 'inline-flex';
    },
    (err) => handleMicError(err, 'fallback-type'),
    (finalText) => {
      micBtn.classList.remove('listening');
      $('mic-label').textContent = t.micStart;
      $('mic-status').textContent = t.micIdle;
      if (finalText && finalText.length >= 3) {
        storyFinal = finalText;
        $('btn-story-next').style.display = 'inline-flex';
      }
    },
  );

  if (!storyRecognizer) return;
  activeRecognizer = storyRecognizer;

  micBtn.classList.add('listening');
  $('mic-label').textContent = t.micStop;
  $('mic-status').textContent = t.micListening;
  $('mic-status').classList.remove('error');
  failCount = 0;

  storyRecordingTimeout = setTimeout(() => stopStoryRecording(), 60000);

  try {
    storyRecognizer.start();
  } catch {
    handleMicError('error', 'fallback-type');
  }
}

function stopStoryRecording() {
  clearTimeout(storyRecordingTimeout);
  if (storyRecognizer) {
    try { storyRecognizer.stop(); } catch {}
    storyRecognizer = null;
    activeRecognizer = null;
  }
  const t = T[state.lang];
  $('btn-mic').classList.remove('listening');
  $('mic-label').textContent = t.micStart;
  $('mic-status').textContent = t.micIdle;
}

function handleMicError(err, fallbackId) {
  const t = T[state.lang];
  document.querySelectorAll('.btn-mic').forEach(b => b.classList.remove('listening'));
  failCount++;

  if (err === 'denied') {
    showStatus(fallbackId, t.micDenied, true);
    show(fallbackId);
    return;
  }
  if (err === 'unsupported') {
    showStatus(fallbackId, t.micUnsupported, true);
    show(fallbackId);
    return;
  }
  if (err === 'no-speech' || err === 'network') {
    showStatus(fallbackId, t.noiseRepeat, false);
    if (failCount >= 2) show(fallbackId);
    return;
  }
  if (failCount >= 2) show(fallbackId);
}

function showStatus(fallbackId, msg, isError) {
  // Find the mic-status closest to this fallback's screen
  const fb = $(fallbackId);
  if (!fb) return;
  const screen = fb.closest('.screen');
  const statusEl = screen ? screen.querySelector('.mic-status') : null;
  if (statusEl) {
    statusEl.textContent = msg;
    if (isError) statusEl.classList.add('error');
    else statusEl.classList.remove('error');
  }
}

async function processStory(text) {
  state.storyText = text;
  saveProgress();
  showLoading();
  try {
    const result = await apiExtract(text);
    state.fields = result.fields || {};
    state.keyMissing = result.keyMissing || false;
    if (state.keyMissing) {
      setTimeout(() => showError(T[state.lang].keyNotSet, 5000), 100);
    }
    hideLoading();
    showScreen('followup');
    startFollowups();
  } catch {
    hideLoading();
    showError(T[state.lang].noInternet);
    state.fields = {};
    showScreen('followup');
    startFollowups();
  }
}

// ── Screen 2: Follow-ups ───────────────────────────────────────────────────
let followupQueue = [];
let currentFollowupIdx = 0;
let followupTries = 0;

function getMissingRequired() {
  return REQUIRED_FIELDS.filter(f => !state.fields[f] || state.fields[f] === null);
}

function startFollowups() {
  followupQueue = getMissingRequired();
  currentFollowupIdx = 0;
  followupTries = 0;

  if (followupQueue.length === 0) {
    showScreen('readback');
    renderReadbackScreen();
    return;
  }

  renderFollowupScreen();
  askNextFollowup();
}

function renderFollowupScreen() {
  const t = T[state.lang];
  $('followup-mic-label').textContent = t.micStart;
  $('followup-type-submit').textContent = t.typeSubmit;
  $('followup-type-label').textContent = t.typeLabel;
  hide('followup-type');

  $('followup-btn-mic').onclick = () => {
    if (isSpeaking) stopSpeaking();
    if ($('followup-btn-mic').classList.contains('listening')) {
      stopFollowupRecording();
    } else {
      startFollowupRecording();
    }
  };

  $('followup-type-submit').onclick = () => {
    const v = $('followup-input').value.trim();
    if (v.length >= 1) handleFollowupAnswer(v);
  };
}

function askNextFollowup() {
  const t = T[state.lang];
  const field = followupQueue[currentFollowupIdx];
  if (!field) {
    saveProgress();
    showScreen('readback');
    renderReadbackScreen();
    return;
  }

  const question = t.questions[field];
  const progress = t.followupProgress
    .replace('{n}', currentFollowupIdx + 1)
    .replace('{total}', followupQueue.length);

  $('followup-prompt').textContent = question;
  $('followup-transcript').textContent = '';
  $('followup-progress').textContent = progress;
  $('followup-mic-status').textContent = t.micIdle;
  $('followup-mic-status').classList.remove('error');
  hide('followup-type');
  $('followup-btn-mic').classList.remove('listening');
  $('followup-mic-label').textContent = t.micStart;

  setTimeout(() => speak(question), 300);
}

let followupRecognizer = null;

function startFollowupRecording() {
  const t = T[state.lang];
  const micBtn = $('followup-btn-mic');

  followupRecognizer = createRecognizer(
    state.lang,
    (full) => { $('followup-transcript').textContent = full; },
    (err) => handleMicError(err, 'followup-type'),
    (finalText) => {
      micBtn.classList.remove('listening');
      $('followup-mic-label').textContent = t.micStart;
      $('followup-mic-status').textContent = t.micIdle;
      if (finalText && finalText.length >= 1) {
        handleFollowupAnswer(finalText);
      }
    },
  );

  if (!followupRecognizer) return;
  activeRecognizer = followupRecognizer;

  micBtn.classList.add('listening');
  $('followup-mic-label').textContent = t.micStop;
  $('followup-mic-status').textContent = t.micListening;
  failCount = 0;

  try { followupRecognizer.start(); } catch {
    handleMicError('error', 'followup-type');
  }
}

function stopFollowupRecording() {
  if (followupRecognizer) {
    try { followupRecognizer.stop(); } catch {}
    followupRecognizer = null;
    activeRecognizer = null;
  }
  const t = T[state.lang];
  $('followup-btn-mic').classList.remove('listening');
  $('followup-mic-label').textContent = t.micStart;
  $('followup-mic-status').textContent = t.micIdle;
}

function handleFollowupAnswer(text) {
  const field = followupQueue[currentFollowupIdx];
  const parsed = parseFieldAnswer(field, text);

  if (parsed === null || parsed === '') {
    followupTries++;
    if (followupTries >= 2) {
      show('followup-type');
      $('followup-input').focus();
    } else {
      showError(T[state.lang].noiseRepeat, 3000);
      setTimeout(() => askNextFollowup(), 1500);
    }
    return;
  }

  state.fields[field] = parsed;
  followupTries = 0;
  currentFollowupIdx++;
  askNextFollowup();
}

function parseFieldAnswer(field, text) {
  const s = text.trim();
  if (!s) return null;

  if (field === 'amount_due') {
    const n = parseAmount(s);
    return n && n >= 100 ? n : null;
  }
  if (field === 'unpaid_months') {
    const n = parseFloat(s);
    if (!isNaN(n) && n > 0 && n <= 60) return n;
    const tl = s.toLowerCase();
    for (const [word, val] of Object.entries(WORD_NUMS)) {
      if (tl.includes(word)) return val;
    }
    const m = s.match(/(\d+)\s*(?:month|mahine?|mādam|mātam)/i);
    if (m) return parseInt(m[1]);
    return null;
  }
  return s.length >= 2 ? s : null;
}

// ── Screen 3: Read-back ────────────────────────────────────────────────────
function renderReadbackScreen() {
  const t = T[state.lang];
  $('readback-title').textContent = t.readbackTitle;
  $('readback-question').textContent = t.readbackQuestion;
  $('btn-confirm-yes').textContent = t.confirmYes;
  $('btn-confirm-no').textContent = t.confirmNo;
  hide('correction-box');

  const summary = $('fields-summary');
  summary.innerHTML = '';
  for (const [key, label] of Object.entries(t.fieldLabels)) {
    const val = state.fields[key];
    const row = document.createElement('div');
    row.className = 'field-row';
    const lbl = document.createElement('span');
    lbl.className = 'field-label';
    lbl.textContent = label;
    const valEl = document.createElement('span');
    valEl.className = 'field-value' + (val ? '' : ' missing');
    if (key === 'amount_due' && val) {
      valEl.textContent = '₹' + Number(val).toLocaleString('en-IN');
    } else {
      valEl.textContent = val || (state.lang === 'hi' ? 'अज्ञात' : state.lang === 'ta' ? 'தெரியவில்லை' : 'Unknown');
    }
    row.appendChild(lbl);
    row.appendChild(valEl);
    summary.appendChild(row);
  }

  const readbackText = buildReadback();
  setTimeout(() => speak(readbackText + ' ' + t.readbackQuestion), 400);

  $('btn-confirm-yes').onclick = () => { stopSpeaking(); generateDraft(); };
  $('btn-confirm-no').onclick = () => { stopSpeaking(); show('correction-box'); renderCorrectionBox(); };
}

function buildReadback() {
  const f = state.fields;
  const amount = f.amount_due ? '₹' + Number(f.amount_due).toLocaleString('en-IN') : '';
  if (state.lang === 'hi') {
    return `आपका नाम ${f.worker_name || 'अज्ञात'}, मालिक का नाम ${f.employer_name || 'अज्ञात'}, बकाया राशि ${amount || 'अज्ञात'}, ${f.unpaid_months || 'अज्ञात'} महीने की तनख्वाह।`;
  }
  if (state.lang === 'ta') {
    return `உங்கள் பெயர் ${f.worker_name || 'தெரியவில்லை'}. முதலாளி ${f.employer_name || 'தெரியவில்லை'}. நிலுவை தொகை ${amount || 'தெரியவில்லை'}, ${f.unpaid_months || 'தெரியவில்லை'} மாதம்.`;
  }
  return `Your name is ${f.worker_name || 'unknown'}. Employer is ${f.employer_name || 'unknown'}. Amount owed: ${amount || 'unknown'} for ${f.unpaid_months || 'unknown'} months.`;
}

let correctionTries = 0;
let correctionRecognizer = null;

function renderCorrectionBox() {
  const t = T[state.lang];
  $('correction-prompt').textContent = t.correctionPrompt;
  $('correction-mic-label').textContent = t.correctionMicLabel;
  $('correction-transcript').textContent = '';
  hide('correction-type');
  correctionTries = 0;

  setTimeout(() => speak(t.correctionPrompt), 300);

  $('correction-btn-mic').onclick = () => {
    if (isSpeaking) stopSpeaking();
    if ($('correction-btn-mic').classList.contains('listening')) {
      if (correctionRecognizer) { try { correctionRecognizer.stop(); } catch {} }
    } else {
      startCorrectionRecording();
    }
  };

  $('correction-type-submit').onclick = () => {
    const v = $('correction-input').value.trim();
    if (v.length >= 1) applyCorrectionText(v);
  };
}

function startCorrectionRecording() {
  const t = T[state.lang];
  const micBtn = $('correction-btn-mic');

  correctionRecognizer = createRecognizer(
    state.lang,
    (full) => { $('correction-transcript').textContent = full; },
    (err) => { handleMicError(err, 'correction-type'); },
    (finalText) => {
      micBtn.classList.remove('listening');
      $('correction-mic-label').textContent = t.correctionMicLabel;
      if (finalText && finalText.length >= 2) {
        applyCorrectionText(finalText);
      } else {
        correctionTries++;
        if (correctionTries >= 2) show('correction-type');
      }
    },
  );

  if (!correctionRecognizer) return;
  activeRecognizer = correctionRecognizer;
  micBtn.classList.add('listening');
  failCount = 0;
  try { correctionRecognizer.start(); } catch {
    handleMicError('error', 'correction-type');
  }
}

async function applyCorrectionText(text) {
  showLoading();
  try {
    const result = await apiExtract(text);
    const newFields = result.fields || {};
    for (const [k, v] of Object.entries(newFields)) {
      if (v !== null && v !== undefined) state.fields[k] = v;
    }
  } catch {}
  hideLoading();
  hide('correction-box');
  renderReadbackScreen();
}

// ── Screen 4: Draft ────────────────────────────────────────────────────────
async function generateDraft() {
  showLoading();
  try {
    const result = await apiComplaint(state.fields);
    hideLoading();
    renderDraftScreen(result.letterText, result.spokenSummary);
    clearProgress(); // Personal data no longer needs to be held
  } catch {
    hideLoading();
    showError('Could not generate draft. Please try again.');
  }
}

function renderDraftScreen(letterText, spokenSummary) {
  showScreen('draft');
  const t = T[state.lang];

  $('draft-title').textContent = t.draftTitle;
  $('spoken-summary').textContent = spokenSummary;
  $('letter-box').textContent = letterText;
  $('disclaimer-box').textContent = t.disclaimer;
  $('next-steps').innerHTML = t.nextSteps;

  if (state.keyMissing) {
    const kBadge = document.createElement('div');
    kBadge.style.cssText = 'background:#333;border:1px solid #f5a623;border-radius:8px;padding:8px 14px;font-size:0.85rem;color:#f5a623;margin-bottom:10px;text-align:center;';
    kBadge.textContent = '⚠️ ' + t.keyNotSet;
    $('draft-title').insertAdjacentElement('afterend', kBadge);
  }

  if (state.demoMode) {
    const demoBadge = document.createElement('div');
    demoBadge.style.cssText = 'background:#7c3aed;color:#fff;border-radius:8px;padding:8px 14px;font-size:0.9rem;font-weight:700;text-align:center;margin-bottom:10px;';
    demoBadge.textContent = '🎭 DEMO — Sample data only';
    $('draft-title').insertAdjacentElement('afterend', demoBadge);
  }

  $('btn-whatsapp').textContent = t.whatsapp;
  $('btn-print').textContent = t.print;
  $('btn-restart').textContent = t.restart;

  setTimeout(() => speak(spokenSummary), 400);

  $('btn-whatsapp').onclick = () => {
    const msg = encodeURIComponent(letterText);
    window.open(`https://api.whatsapp.com/send?text=${msg}`, '_blank');
  };

  $('btn-print').onclick = () => {
    const printWin = window.open('', '_blank');
    printWin.document.write(`<html><head><title>Awaaz Complaint</title>
      <style>body{font-family:monospace;font-size:14px;padding:40px;white-space:pre-wrap;line-height:1.8;}</style>
      </head><body>${escapeHtml(letterText)}</body></html>`);
    printWin.document.close();
    printWin.print();
  };

  $('btn-restart').onclick = () => {
    state.lang = null;
    state.fields = {};
    state.storyText = '';
    state.demoMode = false;
    state.keyMissing = false;
    clearProgress();
    hide('demo-banner');
    stopSpeaking();
    showScreen('lang');
  };
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ── Init ───────────────────────────────────────────────────────────────────
function initApp() {
  fetch('/api/health')
    .then(r => r.json())
    .then(data => { state.keyMissing = !data.hasKey; })
    .catch(() => { showError(T[state.lang]?.noInternet || 'No internet'); });
}
