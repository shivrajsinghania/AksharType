/**
 * AksharType — Curated English & Hindi Typing Passages
 * Standard page sizing: 1 Page = 250 words (~1,350-1,500 chars)
 * Supports 'standard' (Capitals, Numbers, Symbols & Punctuation) and 'easy' (lowercase / clean letters only).
 */

((AT) => {
const WORDS_PER_PAGE = 250;

const PASSAGES = [
  // ===================== ENGLISH PASSAGES (Capitals, Numbers & Symbols) =====================
  {
    id: 'en-precision-software',
    language: 'english',
    category: 'Engineering & Numbers',
    title: 'The Craft of Precision Software',
    text:
      'Great software feels calm before it feels clever. When an interface responds in 12ms (under 1/60th of a second) without jarring motion or noisy clutter, the typist forgets the tool entirely. In 2026, top engineering teams treat latency as a core product feature: shaving 45KB off a bundle, holding 99.8% uptime, and running 24/7 checks at 08:30 AM sharp. Engineers who care about craft study rhythm & consistency. They ask direct questions: "Does this button earn its 32px of space?" Over 100+ days of daily practice, small habits compound into real speed—50 WPM becomes 75 WPM, and accuracy climbs past 96.5%. Whether typing API keys like #v2-409, budgets ($1,250.00), or clean English prose, disciplined accuracy comes first and genuine speed follows naturally.',
  },
  {
    id: 'en-numbers-symbols',
    language: 'english',
    category: 'Symbols & Office Data',
    title: 'Release v2.4 Metrics & Operations',
    text:
      'Project Report #408 (Q3-2026): Regional servers processed 14,820 requests/sec with 99.94% reliability! Contact ops@akshartype.dev for SLA logs, or verify invoice $3,490.50 under Account_ID: IND-7721. Between 09:15 and 17:45 UTC, latency dropped by -18.5% after upgrading Node v22 + Vite v8. Always double-check symbols—parentheses (), brackets [], slashes /, ampersands &, and percentages (%)—because a single typo in "rate=12.5%" or "tax+fee" can halt a deployment pipeline. Team leads (Aarav, Priya & Kabir) reviewed 42 pull requests, closed 19 tickets (#104 to #122), and recorded 0 critical regressions. Consistent typing across Uppercase, digits (0-9), and punctuation marks builds complete real-world fluency!',
  },
  {
    id: 'en-architecture-clarity',
    language: 'english',
    category: 'Design & Writing',
    title: 'Clarity in Modern Systems',
    text:
      'Simplicity is rarely the starting point of any serious project. Early drafts (Version 0.1 & 0.2) are almost always tangled with competing assumptions, temporary shortcuts, and 3x more layers than necessary. True clarity arrives later—after careful editing reveals which 20% of components carry 80% of the load. In architecture, a clean facade hides disciplined structural math: steel beams rated for 2,400 kg/m2 and tolerances under 0.5mm. In writing, a clear paragraph often takes 3 revisions to cut vague claims. Experienced typists follow the exact same rule: keep posture relaxed, read 2-3 words ahead, and hold a steady pace across Capitals, colons (:), semicolons (;), and hyphens (-). Without Backspace as a crutch, error rates drop below 2.5% within 7 focused sessions.',
  },
  {
    id: 'en-formal-exam',
    language: 'english',
    category: 'Formal Exam Prose',
    title: 'Public Administration & Digital Records',
    text:
      'Modern public administration depends on accurate records, transparent audits, and timely reports across 28 states & 8 union territories. Whether preparing Circular No. 14/2026, Court Order #902, or Budget Tables totaling Rs. 45,000, clerical accuracy remains essential even in automated workflows. Digital portals let citizens verify Land ID (Plot #19-B), submit Form 16A, and track approvals 100% online. However, any electronic registry is only as trustworthy as the text entered into it! A single mistyped date (12/08/2025 vs 21/08/2025), transposed digit, or missed comma can delay an official file for 15-30 days. Competitive exams (SSC, CPCT & High Court) therefore grade strict Net WPM over 3-minute and 5-minute runs: speed + precision on the very first pass.',
  },
  {
    id: 'en-science-time',
    language: 'english',
    category: 'Science & History',
    title: 'Measuring Time & Human Rhythm',
    text:
      'In 1714, the British Parliament offered £20,000 (millions in today\'s currency!) to anyone who could measure longitude within 0.5 degrees on the open sea. Latitude could be read from the Sun or Polaris, yet longitude demanded a clock accurate to +/- 3 seconds per day through 40-foot waves and +35C tropical heat. While astronomers compiled 500-page lunar tables, a self-taught carpenter named John Harrison spent 37 years building H1, H2, H3, and H4—his 1759 marine watch lost just 5.1 seconds across an 81-day Atlantic voyage! Breakthroughs in precision rarely arrive by accident: they grow from honest measurement, steady feedback, and daily logs tracked 1% better at a time.',
  },

  // ===================== HINDI PASSAGES =====================
  {
    id: 'hi-bharat-digital',
    language: 'hindi',
    category: 'CPCT / SSC Exam',
    title: 'डिजिटल भारत और आधुनिक कार्यप्रणाली',
    text:
      'भारत एक विशाल और विविधताओं से भरा हुआ देश है जहाँ तकनीक ने आम नागरिकों के जीवन को सरल बनाने में महत्वपूर्ण भूमिका निभाई है। आज सरकारी कार्यालयों, न्यायालयों और शैक्षणिक संस्थानों में डिजिटल दस्तावेजों का उपयोग तेजी से बढ़ रहा है। जब कार्यप्रणाली पारदर्शी और समयबद्ध होती है तो समाज का विश्वास भी मजबूत होता है। कंप्यूटर पर हिंदी टंकण का महत्व पहले से कहीं अधिक बढ़ गया है क्योंकि क्षेत्रीय भाषा में स्पष्ट संवाद प्रशासन को जनता के करीब लाता है। तेज गति के साथ शुद्धता बनाए रखना किसी भी कुशल टंकक की सबसे बड़ी पहचान होती है। नियमित अभ्यास से उंगलियों में सहज लय उत्पन्न होती है और कठिन शब्दों को भी बिना रुके सही रूप में लिखा जा सकता है। परीक्षा के समय घबराहट से बचने के लिए प्रतिदिन शांत मन से समयबद्ध अभ्यास करना आवश्यक है। जब हम बिना गलतियों को मिटाए लगातार आगे बढ़ने का अभ्यास करते हैं तो हमारी एकाग्रता और सटीकता दोनों में उल्लेखनीय सुधार दिखाई देता है।',
  },
  {
    id: 'hi-sahitya-samay',
    language: 'hindi',
    category: 'Hindi Sahitya',
    title: 'समय का सदुपयोग और अनुशासन',
    text:
      'मनुष्य के जीवन में समय सबसे अमूल्य संपत्ति है जिसे एक बार खो देने के बाद पुनः प्राप्त नहीं किया जा सकता। इतिहास साक्षी है कि जिन व्यक्तियों ने अपने समय का सम्मान किया और प्रत्येक क्षण को सार्थक कर्म में लगाया, वे ही समाज को नई दिशा देने में सफल रहे। अनुशासन कोई कठोर बंधन नहीं है बल्कि यह हमारे विचारों और प्रयासों को सही मार्ग पर केंद्रित करने की कला है। विद्यार्थी जीवन में नियमित अध्ययन, स्वच्छ लेखन और धैर्यपूर्ण अभ्यास सफलता की मजबूत नींव रखते हैं। अनेक लोग प्रारंभ में उत्साह के साथ कार्य आरंभ करते हैं किंतु निरंतरता के अभाव में लक्ष्य तक नहीं पहुँच पाते। इसके विपरीत छोटा ही सही पर प्रतिदिन किया गया ईमानदार प्रयास धीरे धीरे असाधारण परिणाम देता है। यदि हम प्रतिदिन पंद्रह से बीस मिनट भी पूर्ण ध्यान के साथ हिंदी टंकण का अभ्यास करें तो कुछ ही सप्ताहों में गति और शुद्धता दोनों में अद्भुत परिवर्तन अनुभव किया जा सकता है।',
  },
  {
    id: 'hi-paryavaran',
    language: 'hindi',
    category: 'General Essay',
    title: 'पर्यावरण संरक्षण और हमारा दायित्व',
    text:
      'प्रकृति ने हमें स्वच्छ वायु, निर्मल जल, उपजाऊ भूमि और विविध वनस्पतियों के रूप में अनमोल उपहार दिए हैं। किंतु अनियंत्रित औद्योगीकरण और वनों की कटाई के कारण पर्यावरण का संतुलन लगातार प्रभावित हो रहा है। बढ़ते तापमान, अनियमित वर्षा और वायु प्रदूषण जैसी चुनौतियाँ हमें चेतावनी दे रही हैं कि विकास के साथ प्रकृति का संरक्षण भी उतना ही आवश्यक है। प्रत्येक नागरिक अपने दैनिक जीवन में छोटे छोटे बदलाव करके इस दिशा में सार्थक योगदान दे सकता है। जल की बचत करना, अधिक से अधिक वृक्ष लगाना, प्लास्टिक का सीमित उपयोग करना और ऊर्जा के स्वच्छ साधनों को अपनाना आज के समय की प्रमुख आवश्यकता है। नदियों और तालाबों को स्वच्छ रखना केवल शासन की जिम्मेदारी नहीं है बल्कि संपूर्ण समाज का साझा कर्तव्य है। जब हम प्रकृति के साथ सामंजस्य बनाकर आगे बढ़ते हैं तभी आने वाली पीढ़ियों के लिए एक सुरक्षित, स्वस्थ और समृद्ध भविष्य सुनिश्चित किया जा सकता है।',
  },
  {
    id: 'hi-nyayalaya-prashasan',
    language: 'hindi',
    category: 'Court & Office',
    title: 'कार्यालयीन लेखन और भाषा की शुद्धता',
    text:
      'सरकारी तथा न्यायिक प्रक्रियाओं में लिखित अभिलेखों का स्थान अत्यंत महत्वपूर्ण होता है। किसी भी आदेश, प्रतिवेदन या सूचना पत्र में एक छोटी सी वर्तनी की त्रुटि पूरे वाक्य का अर्थ बदल सकती है। इसलिए कार्यालयीन टंकण में केवल अधिक गति ही पर्याप्त नहीं मानी जाती बल्कि व्याकरण, विराम चिह्न और मात्राओं की पूर्ण शुद्धता को सर्वोच्च प्राथमिकता दी जाती है। मंगल और कृति देव जैसी प्रमुख हिंदी कुंजीपटल प्रणालियों का नियमित अभ्यास टंकक को हर परिस्थिति के लिए तैयार करता है। अभ्यास के दौरान दृष्टि हमेशा पाठ पर स्थिर रहनी चाहिए और उंगलियों को कुंजीपटल की मूल पंक्ति पर संतुलित रखना चाहिए। धीरे धीरे मस्तिष्क और उंगलियों के बीच इतना सटीक तालमेल बन जाता है कि कठिन संयुक्त अक्षर भी सहजता से लिखे जाते हैं। निष्ठा, धैर्य और निरंतर मूल्यांकन के माध्यम से कोई भी अभ्यासी उच्च स्तर की दक्षता प्राप्त कर सकता है।',
  },

  // ===================== NUMBERS, SYMBOLS & PUNCTUATION (MIXED) =====================
  {
    id: 'sym-mixed-drill-1',
    language: 'symbols',
    category: 'Numbers & Symbols',
    title: 'Mixed Digits, Brackets & Operators',
    text:
      '1049 + 283 - 57 = 1275; (48 * 19) / 12 = 76.0! [2026-12-08] {id: #9041, rate: 14.75%, fee: $38.90} <a/b> >= 0.50 & <= 99.99%. 1024 | 512 ^ 256 ~ !0 @user_77 #tag-3 $4,500.00 85% ^2 & 3*4 (a+b)=[c-d] {x:1, y:2} <div/> 1/2 + 3/4 = 1.25; "ok?" \'yes!\' \\path\\to\\file_09.txt :: 08:45:30 PM.',
  },
  {
    id: 'sym-mixed-drill-2',
    language: 'symbols',
    category: 'Punctuation & Data',
    title: 'Invoices, Dates, Codes & Punctuation',
    text:
      '#INV-8842 (04/11/2026): $1,945.80 + 18% GST = $2,296.04! Ref: ACCT_502-B/99; Tel: +91-98765-43210; Email: billing+v2@akshartype.org. "Check [Row #14], {Col: 7} & (Subtotal >= $500.00)!" Is 75/3 == 25? Yes: 25*1 = 25, 25% of 400 = 100, 10^2 = 100! [Note: 0.05% - 1.25% variance; see Appendix A-1/B-2.]',
  },
  {
    id: 'sym-mixed-drill-3',
    language: 'symbols',
    category: 'Code & Terminal Symbols',
    title: 'Brackets, Slashes, Quotes & Math',
    text:
      'const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]; if (x !== 0 && y >= 10 || z <= -5) { return (x * y) / (z + 100); } `v3.14.0` -> ~/dev/app_2026?key=99&mode=1#top! "A:B; C,D. E? F!" \'100% + 50% - 25% = 125%\' <tag attr="val_1"> $PATH:/usr/local/bin; #hash_01 @mention ^caret ~tilde \\escape |pipe.',
  },
];

/**
 * Get passages matching language ('english' or 'hindi').
 */
function getPassagesByLanguage(language) {
  return PASSAGES.filter((p) => p.language === language);
}

/**
 * Transform text for Easy Mode (lowercase letters only in English; clean unpunctuated words in Hindi).
 * Standard Mode preserves exact Capital Letters, Numbers, Symbols & Punctuation.
 */
function applyTextMode(rawText, language, textMode) {
  // Normalize smart typography (em-dash / currency not on standard US QWERTY) to standard typable ASCII
  let clean = rawText
    .replace(/[—–]/g, ' - ')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/£/g, '$');

  if (textMode !== 'easy' || language === 'symbols') {
    return clean.replace(/\s+/g, ' ').trim();
  }

  if (language === 'english') {
    // Easy Mode: strictly small letters (a-z) and single spaces — zero capitals, zero numbers, zero symbols
    return clean
      .toLowerCase()
      .replace(/[^a-z\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Hindi Easy Mode: remove punctuation and numerals for smooth continuous Devanagari word flow
  return clean
    .replace(/[0-9०-९.,;!?()"'\/\-।|:@#$%&+]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Compose a practice text string sized to either:
 * - Pages mode: exact word target (pageCount * WORDS_PER_PAGE)
 * - Time mode: generous buffer sized for durationMinutes (min 260 words, ~95 wpm * minutes)
 * Seamlessly chains passages of the same language if needed and applies Standard vs Easy text mode.
 */
function buildSessionText(
  passage,
  testMode,
  durationMinutes,
  pageCount,
  textMode = 'standard'
) {
  const effectiveMode = passage.isCustom ? 'standard' : textMode;
  const primaryText = applyTextMode(passage.text, passage.language, effectiveMode);
  const baseWords = primaryText.split(/\s+/).filter(Boolean);
  if (baseWords.length === 0) return '';

  const targetWords =
    testMode === 'pages'
      ? Math.max(40, pageCount * WORDS_PER_PAGE)
      : Math.max(260, Math.ceil(durationMinutes * 95));

  const poolWords = [...baseWords];
  if (!passage.isCustom) {
    const siblings = PASSAGES.filter(
      (p) => p.language === passage.language && p.id !== passage.id
    );
    for (const sib of siblings) {
      const sibText = applyTextMode(sib.text, sib.language, effectiveMode);
      poolWords.push(...sibText.split(/\s+/).filter(Boolean));
    }
  }

  const out = [];
  let idx = 0;
  while (out.length < targetWords) {
    out.push(poolWords[idx % poolWords.length]);
    idx += 1;
  }

  return out.join(' ');
}

Object.assign(AT, {
  WORDS_PER_PAGE,
  PASSAGES,
  getPassagesByLanguage,
  buildSessionText,
});
})(window.AksharType = window.AksharType || {});
