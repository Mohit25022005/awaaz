'use strict';

/**
 * buildComplaint(fields, lang)
 * Fills a fixed template with confirmed fields.
 * Returns { letterText, spokenSummary }.
 */
function buildComplaint(fields, lang) {
  const isHindi = lang === 'hi';
  const today = new Date().toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric',
  });

  const f = fields;
  const amount = f.amount_due
    ? `₹${Number(f.amount_due).toLocaleString('en-IN')}`
    : '[राशि / Amount not specified]';
  const months = f.unpaid_months ? `${f.unpaid_months}` : '[अवधि / Duration not specified]';
  const workerName = f.worker_name || '[नाम / Name]';
  const employerName = f.employer_name || '[नियोक्ता का नाम / Employer name]';
  const address = f.work_address || '[कार्य स्थान / Work address]';
  const cityState = [f.city, f.state].filter(Boolean).join(', ') || '[शहर/राज्य / City/State]';
  const startDate = f.start_date || '[शुरुआत की तारीख / Start date]';
  const workType = f.work_type || '[कार्य का प्रकार / Type of work]';
  const proof = f.proof || 'None specified';
  const incidentDesc = f.incident_description || '';

  let letterText;
  let spokenSummary;

  if (isHindi) {
    letterText = `दिनांक: ${today}

सेवा में,
श्रम आयुक्त / Labour Commissioner
${cityState}

विषय: अवैतनिक मजदूरी की शिकायत – भुगतान न होने पर कार्रवाई हेतु

महोदय/महोदया,

मैं, ${workerName}, निवेदन करता/करती हूँ कि मैं ${workType} के रूप में ${address} पर ${startDate} से कार्यरत हूँ। मेरे नियोक्ता ${employerName} ने मुझे ${months} महीने की मजदूरी ${amount} का भुगतान नहीं किया है।

घटना का विवरण:
${incidentDesc}

उपलब्ध साक्ष्य:
${proof}

अतः आपसे विनम्र निवेदन है कि मेरी मजदूरी दिलवाने हेतु उचित कार्रवाई करें।

यह शिकायत केवल सहायता हेतु तैयार की गई है, कानूनी सलाह नहीं है।
कृपया लागू कानून एवं अधिकार हेतु कानूनी सहायता केंद्र से सम्पर्क करें।

सधन्यवाद,
${workerName}
दिनांक: ${today}`;

    spokenSummary = `आपकी शिकायत तैयार है। ${employerName} से ${months} महीने की ${amount} मजदूरी माँगी गई है। आवेदक का नाम ${workerName} है।`;
  } else {
    letterText = `Date: ${today}

To,
The Labour Commissioner
${cityState}

Subject: Complaint Regarding Non-Payment of Wages

Dear Sir/Madam,

I, ${workerName}, respectfully submit that I have been employed as a ${workType} at ${address} since ${startDate}. My employer, ${employerName}, has not paid my wages for ${months} month(s), amounting to ${amount}.

Description of Incident:
${incidentDesc}

Available Evidence:
${proof}

I respectfully request that appropriate action be taken to recover my dues.

This complaint has been prepared as drafting assistance only, and does not constitute legal advice.
Please contact a legal aid centre to confirm which laws apply to your situation.

Yours sincerely,
${workerName}
Date: ${today}`;

    spokenSummary = `Your complaint is ready. It requests ${amount} in unpaid wages for ${months} month${months === '1' ? '' : 's'} from ${employerName}. The complainant is ${workerName}.`;
  }

  return { letterText, spokenSummary };
}

module.exports = { buildComplaint };
