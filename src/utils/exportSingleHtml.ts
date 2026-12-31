import { Language, PortfolioData } from '../types';

function escapeJsonForScript(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export function buildSingleFileHtml(data: PortfolioData, initialLang: Language): string {
  const safeInitialData = escapeJsonForScript(data);
  const safeLang = initialLang === 'en' ? 'en' : 'hi';

  return `<!doctype html>
<html lang="${safeLang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>VIJENDRA MY IDENTITY</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --navy: #0B1F3A;
      --navy-deep: #07162A;
      --cobalt: #1D4ED8;
      --surface: #F4F7FB;
      --hairline: #DCE4F0;
      --text: #0B1F3A;
      --muted: #334155;
      --subtle: #64748B;
      --white: #FFFFFF;
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      margin: 0;
      font-family: "Manrope", "Noto Sans Devanagari", system-ui, sans-serif;
      color: var(--text);
      background: var(--white);
      line-height: 1.65;
    }
    h1, h2, h3, h4, .brand {
      font-family: "Plus Jakarta Sans", "Noto Sans Devanagari", system-ui, sans-serif;
      margin: 0;
    }
    a { color: inherit; text-decoration: none; }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }
    header {
      position: sticky;
      top: 0;
      z-index: 40;
      height: 64px;
      background: rgba(255, 255, 255, 0.96);
      border-bottom: 1px solid var(--hairline);
    }
    .nav-wrap {
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }
    .brand {
      font-size: 15px;
      font-weight: 700;
      white-space: nowrap;
    }
    .nav-links {
      display: none;
      gap: 28px;
      font-size: 14px;
      font-weight: 600;
      color: var(--muted);
    }
    .nav-links a:hover { color: var(--navy); }
    .lang-btn {
      height: 38px;
      padding: 0 14px;
      border-radius: 6px;
      border: none;
      background: var(--cobalt);
      color: var(--white);
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }
    .lang-btn:hover { background: #1E40AF; }
    section { padding: 64px 0; border-bottom: 1px solid var(--hairline); }
    .bg-surface { background: #EFF6FF; }
    .bg-navy { background: linear-gradient(135deg, #07162A 0%, #0F2F6B 55%, #1E40AF 100%); color: var(--white); border-bottom: none; }
    #home {
      background: linear-gradient(135deg, #07162A 0%, #0E2F66 55%, #1D4ED8 100%);
      color: var(--white);
      border-bottom: none;
    }
    .hero-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 40px;
      align-items: stretch;
    }
    .kicker { color: #FCD34D; font-size: 14px; font-weight: 700; margin: 0 0 12px; }
    .hero-name { font-size: clamp(2.5rem, 5.5vw, 4.25rem); line-height: 1.06; font-weight: 700; color: #FFFFFF; }
    .hero-sub { font-size: clamp(1.25rem, 2.4vw, 1.75rem); color: #BFDBFE; font-weight: 600; margin: 8px 0 0; }
    .hero-lead { max-width: 54ch; color: rgba(255,255,255,0.88); font-size: 17px; margin: 20px 0 32px; }
    .btn-row { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; }
    .btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 46px;
      padding: 0 26px;
      border-radius: 6px;
      border: none;
      background: var(--navy);
      color: var(--white);
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
    }
    .btn-primary:hover { background: var(--cobalt); }
    #heroCta { background: #F59E0B; color: #07162A; font-weight: 700; }
    #heroCta:hover { background: #FBBF24; }
    #heroSecondary { color: #FFFFFF !important; }
    #heroSecondary:hover { color: #FCD34D !important; }
    .btn-outline {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 42px;
      padding: 0 18px;
      border-radius: 6px;
      border: 1px solid #BFDBFE;
      background: var(--white);
      color: var(--cobalt);
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }
    .btn-outline:hover { background: var(--cobalt); color: #FFFFFF; border-color: var(--cobalt); }
    .photo-box {
      min-height: 360px;
      border-radius: 12px;
      background: rgba(7,22,42,0.75);
      background-image: linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px);
      background-size: 28px 28px;
      border: 1px solid rgba(255,255,255,0.25);
      padding: 20px;
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .photo-empty {
      width: 100%;
      min-height: 300px;
      border: 1px dashed rgba(147,197,253,0.55);
      border-radius: 8px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: var(--white);
      padding: 24px;
      gap: 10px;
    }
    .photo-box img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .photo-actions {
      position: absolute;
      right: 14px;
      bottom: 14px;
      display: flex;
      gap: 8px;
      z-index: 2;
    }
    .hero-strip {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid rgba(255,255,255,0.2);
      font-size: 14px;
      color: #DBEAFE;
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
    }
    .sec-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; margin-bottom: 32px; }
    .sec-index { font-size: 13px; color: var(--cobalt); font-weight: 700; font-variant-numeric: tabular-nums; margin-bottom: 6px; }
    .sec-title { font-size: clamp(1.75rem, 3vw, 2.25rem); font-weight: 700; }
    .sec-sub { margin: 8px 0 0; color: var(--muted); max-width: 58ch; }
    .grid-2 { display: grid; grid-template-columns: 1fr; gap: 28px; }
    .grid-4 { display: grid; grid-template-columns: 1fr; gap: 16px; }
    .grid-3 { display: grid; grid-template-columns: 1fr; gap: 24px; }
    .card {
      background: var(--white);
      border: 1px solid var(--hairline);
      border-radius: 10px;
      padding: 24px;
    }
    #skillsGrid .card:nth-child(1) { border-top: 3px solid #1D4ED8; }
    #skillsGrid .card:nth-child(2) { border-top: 3px solid #4F46E5; }
    #skillsGrid .card:nth-child(3) { border-top: 3px solid #0284C7; }
    #skillsGrid .card:nth-child(4) { border-top: 3px solid #D97706; }
    .slot {
      background: #F0F9FF;
      border: 1px dashed #38BDF8;
      border-radius: 10px;
      padding: 28px 24px;
    }
    .slot:first-child { background: #F5F3FF; border-color: #818CF8; }
    .kv-list { border-top: 1px solid #BFDBFE; }
    .kv-row {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      padding: 16px 0;
      border-bottom: 1px solid #BFDBFE;
      font-size: 15px;
    }
    .kv-label { color: #1E40AF; font-weight: 600; }
    .kv-val { font-weight: 700; text-align: right; }
    .empty-text { color: var(--subtle); font-weight: 400; font-style: italic; }
    .filter-bar { display: inline-flex; gap: 4px; padding: 4px; background: var(--white); border: 1px solid #CBD8EC; border-radius: 8px; }
    .filter-btn { height: 34px; padding: 0 14px; border: none; border-radius: 5px; background: transparent; color: var(--muted); font-size: 13px; font-weight: 600; cursor: pointer; }
    .filter-btn.active { background: var(--cobalt); color: var(--white); }
    .dream-headline { font-size: clamp(2rem, 4vw, 3rem); line-height: 1.15; margin: 12px 0 16px; max-width: 24ch; }
    .dream-pillars { margin-top: 40px; border-top: 1px solid rgba(255,255,255,0.2); padding-top: 28px; }
    .pillar-num { font-size: 13px; color: #FCD34D; font-weight: 700; font-variant-numeric: tabular-nums; margin-bottom: 8px; }
    .project-img { width: 100%; height: 170px; object-fit: cover; border-radius: 6px; border: 1px solid var(--hairline); margin-bottom: 14px; }
    footer { background: var(--navy-deep); color: rgba(255,255,255,0.78); padding: 28px 0; font-size: 13px; }
    .modal-backdrop { position: fixed; inset: 0; background: rgba(7,22,42,0.65); display: none; align-items: center; justify-content: center; padding: 16px; z-index: 60; }
    .modal-backdrop.open { display: flex; }
    .modal-card { width: 100%; max-width: 460px; background: var(--white); border-radius: 10px; border: 1px solid var(--hairline); padding: 24px; max-height: 90vh; overflow-y: auto; }
    .field { margin-bottom: 16px; }
    .field label { display: block; font-size: 13px; font-weight: 700; margin-bottom: 6px; }
    .field input, .field textarea, .field select {
      width: 100%; padding: 10px 12px; border: 1px solid #CBD5E1; border-radius: 6px; font-family: inherit; font-size: 14px;
    }
    @media (min-width: 768px) {
      .grid-4 { grid-template-columns: repeat(2, 1fr); }
      .grid-3 { grid-template-columns: repeat(3, 1fr); }
      .grid-2 { grid-template-columns: repeat(2, 1fr); }
    }
    @media (min-width: 960px) {
      .nav-links { display: flex; }
      .hero-grid { grid-template-columns: 7fr 5fr; }
      .grid-4 { grid-template-columns: repeat(4, 1fr); }
    }
  </style>
</head>
<body>
  <header>
    <div class="container nav-wrap">
      <a href="#home" class="brand">VIJENDRA MY IDENTITY</a>
      <nav class="nav-links" id="navLinks"></nav>
      <button type="button" class="lang-btn" id="langBtn">English</button>
    </div>
  </header>

  <main>
    <section id="home">
      <div class="container">
        <div class="hero-grid">
          <div style="display:flex;flex-direction:column;justify-content:center;">
            <p class="kicker" id="heroKicker"></p>
            <h1 class="hero-name">Vijendra</h1>
            <p class="hero-sub">My Identity</p>
            <p class="hero-lead" id="heroTagline"></p>
            <div class="btn-row">
              <a href="#contact" class="btn-primary" id="heroCta">Contact Me</a>
              <a href="#work" style="font-size:14px;font-weight:700;color:var(--navy);" id="heroSecondary"></a>
            </div>
          </div>
          <div class="photo-box" id="photoBox">
            <input type="file" id="photoInput" accept="image/*" style="display:none;" />
          </div>
        </div>
        <div class="hero-strip">
          <span>Computer</span><span>·</span><span>Editing</span><span>·</span><span>Website Development</span><span>·</span><span>Business</span>
        </div>
      </div>
    </section>

    <section id="about" class="bg-surface">
      <div class="container grid-2">
        <div>
          <p class="sec-index">01</p>
          <h2 class="sec-title" id="aboutTitle"></h2>
          <p style="font-size:18px;font-weight:600;margin:18px 0 12px;" id="aboutLead"></p>
          <p style="color:var(--muted);margin:0;" id="aboutBody"></p>
        </div>
        <div class="kv-list" id="aboutList"></div>
      </div>
    </section>

    <section id="education">
      <div class="container">
        <div class="sec-head">
          <div>
            <p class="sec-index">02</p>
            <h2 class="sec-title" id="eduTitle"></h2>
          </div>
          <button type="button" class="btn-outline" id="eduEditBtn"></button>
        </div>
        <div class="card">
          <div class="kv-list" id="eduList"></div>
        </div>
      </div>
    </section>

    <section id="skills" class="bg-surface">
      <div class="container">
        <div class="sec-head">
          <div>
            <p class="sec-index">03</p>
            <h2 class="sec-title" id="skillsTitle"></h2>
            <p class="sec-sub" id="skillsSub"></p>
          </div>
        </div>
        <div class="grid-4" id="skillsGrid"></div>
      </div>
    </section>

    <section id="work">
      <div class="container">
        <div class="sec-head">
          <div>
            <p class="sec-index">04</p>
            <h2 class="sec-title" id="workTitle"></h2>
            <p class="sec-sub" id="workSub"></p>
          </div>
          <div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;">
            <div class="filter-bar" id="workFilters"></div>
            <button type="button" class="btn-primary" style="height:42px;padding:0 18px;" id="addProjectBtn"></button>
          </div>
        </div>
        <div class="grid-2" id="workGrid"></div>
      </div>
    </section>

    <section id="dream" class="bg-navy">
      <div class="container">
        <p class="sec-index" style="color:#FCD34D;">05</p>
        <p style="margin:0;color:#BFDBFE;font-size:15px;" id="dreamTitle"></p>
        <h2 class="dream-headline" id="dreamHeadline"></h2>
        <p style="max-width:60ch;color:rgba(255,255,255,0.86);margin:0;" id="dreamBody"></p>
        <div class="dream-pillars grid-3" id="dreamPillars"></div>
      </div>
    </section>

    <section id="contact">
      <div class="container grid-2">
        <div>
          <p class="sec-index">06</p>
          <h2 class="sec-title" id="contactTitle"></h2>
          <p class="sec-sub" id="contactSub"></p>
          <div style="margin-top:24px;">
            <button type="button" class="btn-outline" id="contactEditBtn"></button>
          </div>
        </div>
        <div class="kv-list" id="contactList"></div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;">
      <span>© 2026 Vijendra · VIJENDRA MY IDENTITY</span>
      <span>Student · LPS Aonla</span>
    </div>
  </footer>

  <!-- Modals -->
  <div class="modal-backdrop" id="eduModal">
    <form class="modal-card" id="eduForm">
      <h3 id="eduModalTitle" style="margin-bottom:16px;"></h3>
      <div class="field"><label id="eduCourseLbl"></label><input type="text" id="eduCourseInput" /></div>
      <div class="field"><label id="eduYearLbl"></label><input type="text" id="eduYearInput" /></div>
      <div class="field"><label id="eduNotesLbl"></label><textarea rows="2" id="eduNotesInput"></textarea></div>
      <div style="display:flex;justify-content:flex-end;gap:10px;">
        <button type="button" class="btn-outline" onclick="closeModal('eduModal')">Cancel</button>
        <button type="submit" class="btn-primary" style="height:40px;padding:0 18px;">Save</button>
      </div>
    </form>
  </div>

  <div class="modal-backdrop" id="contactModal">
    <form class="modal-card" id="contactForm">
      <h3 id="contactModalTitle" style="margin-bottom:16px;"></h3>
      <div class="field"><label>Email</label><input type="email" id="contactEmailInput" /></div>
      <div class="field"><label>WhatsApp</label><input type="tel" id="contactWaInput" placeholder="+91XXXXXXXXXX" /></div>
      <div style="display:flex;justify-content:flex-end;gap:10px;">
        <button type="button" class="btn-outline" onclick="closeModal('contactModal')">Cancel</button>
        <button type="submit" class="btn-primary" style="height:40px;padding:0 18px;">Save</button>
      </div>
    </form>
  </div>

  <div class="modal-backdrop" id="projectModal">
    <form class="modal-card" id="projectForm">
      <h3 id="projModalTitle" style="margin-bottom:16px;"></h3>
      <div class="field"><label id="projTitleLbl"></label><input type="text" id="projTitleInput" required /></div>
      <div class="field">
        <label id="projCatLbl"></label>
        <select id="projCatInput">
          <option value="editing">Editing</option>
          <option value="website">Website</option>
        </select>
      </div>
      <div class="field"><label id="projDescLbl"></label><textarea rows="3" id="projDescInput"></textarea></div>
      <div class="field"><label id="projLinkLbl"></label><input type="url" id="projLinkInput" placeholder="https://..." /></div>
      <div style="display:flex;justify-content:flex-end;gap:10px;">
        <button type="button" class="btn-outline" onclick="closeModal('projectModal')">Cancel</button>
        <button type="submit" class="btn-primary" style="height:40px;padding:0 18px;">Save</button>
      </div>
    </form>
  </div>

  <script>
    const STORAGE_KEY = 'vijendra_my_identity_v1';
    const DEFAULT_STATE = ${safeInitialData};
    let lang = '${safeLang}';
    let filter = 'all';

    function loadState() {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) return JSON.parse(saved);
      } catch (e) {}
      return DEFAULT_STATE;
    }
    let state = loadState();
    function saveState() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    }

    function esc(str) {
      return String(str || '').replace(/[&<>"']/g, function(ch) {
        return ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[ch];
      });
    }

    const TEXT = {
      hi: {
        langBtn: 'English',
        nav: [['#about','परिचय'],['#education','शिक्षा'],['#skills','कौशल'],['#work','काम'],['#dream','सपना']],
        kicker: 'Student · LPS Aonla',
        tagline: 'Computer, Editing, Website Development और Business की skills के दम पर एक अच्छी private job और नए काम के अवसरों की ओर।',
        cta: 'Contact Me',
        secondary: 'मेरा काम देखें',
        photoTitle: 'फ़ोटो की जगह',
        photoHint: 'अपनी असली फ़ोटो यहाँ जोड़ें',
        addPhoto: 'फ़ोटो जोड़ें',
        changePhoto: 'बदलें',
        removePhoto: 'हटाएँ',
        aboutTitle: 'मेरे बारे में',
        aboutLead: 'मैं Vijendra हूँ — LPS Aonla में एक student।',
        aboutBody: 'यह वेबसाइट मेरी पहचान और मेरी असली skills को साफ़ व ईमानदार रूप में दिखाने के लिए बनाई गई है।',
        aboutRows: [['नाम','Vijendra'],['परिचय','Student'],['कॉलेज','LPS Aonla'],['लक्ष्य','अच्छी Private Job']],
        eduTitle: 'शिक्षा',
        eduEdit: 'जानकारी अपडेट करें',
        eduLabels: { college:'कॉलेज / संस्थान', course:'कोर्स / कक्षा', year:'सत्र / वर्ष', notes:'अन्य जानकारी' },
        empty: 'खाली स्थान — बाद में जोड़ें',
        skillsTitle: 'मेरी Skills',
        skillsSub: 'वे चार मुख्य क्षेत्र जिन पर मैं काम कर रहा हूँ और सीख रहा हूँ।',
        skills: [
          ['Computer','कंप्यूटर के बुनियादी व व्यावहारिक कार्य और डिजिटल समझ।'],
          ['Editing','विज़ुअल और वीडियो/फ़ोटो एडिटिंग में साफ़ प्रस्तुति।'],
          ['Website Development','मोबाइल और कंप्यूटर पर साफ़ दिखने वाली वेबसाइटों का निर्माण।'],
          ['Business','काम की बुनियादी समझ और व्यावहारिक निर्णय की सोच।']
        ],
        workTitle: 'मेरा काम',
        workSub: 'यहाँ Editing और Website Development के अपने असली प्रोजेक्ट जोड़ें।',
        addProj: 'प्रोजेक्ट जोड़ें',
        filters: [['all','सभी'],['editing','Editing'],['website','Website']],
        emptyEditing: ['Editing प्रोजेक्ट की जगह','अभी कोई प्रोजेक्ट नहीं जोड़ा गया है।'],
        emptyWebsite: ['Website प्रोजेक्ट की जगह','अभी कोई प्रोजेक्ट नहीं जोड़ा गया है।'],
        del: 'हटाएँ',
        dreamTitle: 'मेरा सपना',
        dreamHeadline: 'अपनी skills के दम पर एक अच्छी private job पाना।',
        dreamBody: 'मैं अपनी मेहनत, Computer, Editing, Website Development और Business की असली समझ के सहारे आगे बढ़ना चाहता हूँ।',
        pillars: [['01','लगातार सीखना','हर दिन अपनी skills को बेहतर बनाना।'],['02','ईमानदार काम','केवल असली प्रोजेक्ट और सच्ची जानकारी।'],['03','सही अवसर की तैयारी','अच्छी private job के लिए तैयारी।']],
        contactTitle: 'संपर्क करें',
        contactSub: 'ईमेल और WhatsApp के लिए खाली जगह नीचे रखी गई है।',
        contactEdit: 'संपर्क जानकारी जोड़ें',
        projModal: 'नया प्रोजेक्ट जोड़ें',
        projFields: ['प्रोजेक्ट का नाम','श्रेणी','संक्षिप्त विवरण','लिंक (वैकल्पिक)']
      },
      en: {
        langBtn: 'हिन्दी',
        nav: [['#about','About'],['#education','Education'],['#skills','Skills'],['#work','My Work'],['#dream','Dream']],
        kicker: 'Student · LPS Aonla',
        tagline: 'Building practical skills in Computer, Editing, Website Development, and Business to earn a good private job.',
        cta: 'Contact Me',
        secondary: 'View My Work',
        photoTitle: 'Photo Space',
        photoHint: 'Add your real photo here',
        addPhoto: 'Add Photo',
        changePhoto: 'Change',
        removePhoto: 'Remove',
        aboutTitle: 'About Me',
        aboutLead: 'I am Vijendra — a student at LPS Aonla.',
        aboutBody: 'This portfolio presents my identity and real skills in a clear, honest way.',
        aboutRows: [['Name','Vijendra'],['Introduction','Student'],['College','LPS Aonla'],['Goal','Good Private Job']],
        eduTitle: 'Education',
        eduEdit: 'Edit Details',
        eduLabels: { college:'College / Institution', course:'Course / Class', year:'Session / Year', notes:'Additional Details' },
        empty: 'Empty slot — add later',
        skillsTitle: 'Skills',
        skillsSub: 'Four core areas I am actively focusing on and developing.',
        skills: [
          ['Computer','Essential and practical computer skills for digital tasks.'],
          ['Editing','Clean visual presentation and editing for photos and videos.'],
          ['Website Development','Building clean, mobile-friendly websites.'],
          ['Business','Practical understanding of how work creates value.']
        ],
        workTitle: 'My Work',
        workSub: 'Dedicated space to add your real Editing and Website projects.',
        addProj: 'Add Project',
        filters: [['all','All'],['editing','Editing'],['website','Website']],
        emptyEditing: ['Editing Project Slot','No project added yet.'],
        emptyWebsite: ['Website Project Slot','No project added yet.'],
        del: 'Delete',
        dreamTitle: 'My Dream',
        dreamHeadline: 'Earning a good private job through my own skills.',
        dreamBody: 'Moving forward with honest effort and practical strength in Computer, Editing, Website Development, and Business.',
        pillars: [['01','Consistent Learning','Strengthening practical skills step by step.'],['02','Honest Work','Only real projects and truthful information.'],['03','Career Readiness','Preparing for a good private job.']],
        contactTitle: 'Contact',
        contactSub: 'Blank slots for Email and WhatsApp are kept ready below.',
        contactEdit: 'Edit Contact Info',
        projModal: 'Add New Project',
        projFields: ['Project Title','Category','Short Description','Link (optional)']
      }
    };

    function openModal(id) { document.getElementById(id).classList.add('open'); }
    function closeModal(id) { document.getElementById(id).classList.remove('open'); }

    function render() {
      const t = TEXT[lang];
      document.documentElement.lang = lang;
      document.getElementById('langBtn').textContent = t.langBtn;
      document.getElementById('navLinks').innerHTML = t.nav.map(n => '<a href="' + n[0] + '">' + esc(n[1]) + '</a>').join('');
      document.getElementById('heroKicker').textContent = t.kicker;
      document.getElementById('heroTagline').textContent = t.tagline;
      document.getElementById('heroCta').textContent = t.cta;
      document.getElementById('heroSecondary').textContent = t.secondary;

      const photoBox = document.getElementById('photoBox');
      const oldInput = document.getElementById('photoInput');
      if (state.photoDataUrl) {
        photoBox.innerHTML = '<img src="' + esc(state.photoDataUrl) + '" alt="Vijendra" />' +
          '<div class="photo-actions">' +
          '<button type="button" class="btn-outline" id="chgPhotoBtn">' + esc(t.changePhoto) + '</button>' +
          '<button type="button" class="btn-outline" id="rmPhotoBtn">' + esc(t.removePhoto) + '</button>' +
          '</div>';
        photoBox.appendChild(oldInput);
        document.getElementById('chgPhotoBtn').onclick = () => oldInput.click();
        document.getElementById('rmPhotoBtn').onclick = () => { state.photoDataUrl = null; saveState(); render(); };
      } else {
        photoBox.innerHTML = '<div class="photo-empty"><strong>' + esc(t.photoTitle) + '</strong><span style="opacity:.75;font-size:14px;">' + esc(t.photoHint) + '</span>' +
          '<button type="button" class="btn-outline" style="margin-top:10px;" id="upPhotoBtn">' + esc(t.addPhoto) + '</button></div>';
        photoBox.appendChild(oldInput);
        document.getElementById('upPhotoBtn').onclick = () => oldInput.click();
      }

      document.getElementById('aboutTitle').textContent = t.aboutTitle;
      document.getElementById('aboutLead').textContent = t.aboutLead;
      document.getElementById('aboutBody').textContent = t.aboutBody;
      document.getElementById('aboutList').innerHTML = t.aboutRows.map(r =>
        '<div class="kv-row"><span class="kv-label">' + esc(r[0]) + '</span><span class="kv-val">' + esc(r[1]) + '</span></div>'
      ).join('');

      document.getElementById('eduTitle').textContent = t.eduTitle;
      document.getElementById('eduEditBtn').textContent = t.eduEdit;
      const e = state.education || { course:'', year:'', notes:'' };
      document.getElementById('eduList').innerHTML = [
        [t.eduLabels.college, 'LPS Aonla'],
        [t.eduLabels.course, e.course],
        [t.eduLabels.year, e.year],
        [t.eduLabels.notes, e.notes]
      ].map(r => '<div class="kv-row"><span class="kv-label">' + esc(r[0]) + '</span><span class="kv-val ' + (r[1] ? '' : 'empty-text') + '">' + esc(r[1] || t.empty) + '</span></div>').join('');

      document.getElementById('skillsTitle').textContent = t.skillsTitle;
      document.getElementById('skillsSub').textContent = t.skillsSub;
      document.getElementById('skillsGrid').innerHTML = t.skills.map(s =>
        '<div class="card"><h3 style="font-size:18px;margin-bottom:8px;">' + esc(s[0]) + '</h3><p style="margin:0;color:var(--muted);font-size:14px;">' + esc(s[1]) + '</p></div>'
      ).join('');

      document.getElementById('workTitle').textContent = t.workTitle;
      document.getElementById('workSub').textContent = t.workSub;
      document.getElementById('addProjectBtn').textContent = '+ ' + t.addProj;
      document.getElementById('workFilters').innerHTML = t.filters.map(f =>
        '<button type="button" class="filter-btn ' + (filter === f[0] ? 'active' : '') + '" data-f="' + f[0] + '">' + esc(f[1]) + '</button>'
      ).join('');
      document.querySelectorAll('#workFilters button').forEach(btn => {
        btn.onclick = () => { filter = btn.getAttribute('data-f'); render(); };
      });

      const list = (state.projects || []).filter(p => filter === 'all' || p.category === filter);
      if (list.length === 0) {
        const slots = [];
        if (filter === 'all' || filter === 'editing') slots.push('<div class="slot"><h3 style="margin-bottom:8px;">' + esc(t.emptyEditing[0]) + '</h3><p style="color:var(--muted);margin:0 0 16px;font-size:14px;">' + esc(t.emptyEditing[1]) + '</p><button type="button" class="btn-outline" onclick="openProject(\\'editing\\')">+ ' + esc(t.addProj) + '</button></div>');
        if (filter === 'all' || filter === 'website') slots.push('<div class="slot"><h3 style="margin-bottom:8px;">' + esc(t.emptyWebsite[0]) + '</h3><p style="color:var(--muted);margin:0 0 16px;font-size:14px;">' + esc(t.emptyWebsite[1]) + '</p><button type="button" class="btn-outline" onclick="openProject(\\'website\\')">+ ' + esc(t.addProj) + '</button></div>');
        document.getElementById('workGrid').innerHTML = slots.join('');
      } else {
        document.getElementById('workGrid').innerHTML = list.map(p =>
          '<div class="card">' +
          (p.imageDataUrl ? '<img class="project-img" src="' + esc(p.imageDataUrl) + '" alt="' + esc(p.title) + '" />' : '') +
          '<div style="font-size:12px;color:var(--subtle);margin-bottom:6px;">' + (p.category === 'editing' ? 'Editing' : 'Website') + ' · ' + esc(p.createdAt) + '</div>' +
          '<h3 style="margin-bottom:8px;">' + esc(p.title) + '</h3>' +
          (p.description ? '<p style="margin:0 0 14px;color:var(--muted);font-size:14px;">' + esc(p.description) + '</p>' : '') +
          '<div style="display:flex;gap:12px;align-items:center;">' +
          (p.link && /^https?:\\/\\//i.test(p.link) ? '<a href="' + esc(p.link) + '" target="_blank" rel="noopener noreferrer" style="color:var(--cobalt);font-size:13px;font-weight:700;">' + esc(p.link) + '</a>' : '') +
          '<button type="button" class="btn-outline" style="margin-left:auto;height:34px;" onclick="delProject(\\'' + esc(p.id) + '\\')">' + esc(t.del) + '</button>' +
          '</div></div>'
        ).join('');
      }

      document.getElementById('dreamTitle').textContent = t.dreamTitle;
      document.getElementById('dreamHeadline').textContent = t.dreamHeadline;
      document.getElementById('dreamBody').textContent = t.dreamBody;
      document.getElementById('dreamPillars').innerHTML = t.pillars.map(pl =>
        '<div><div class="pillar-num">' + esc(pl[0]) + '</div><h3 style="font-size:18px;margin-bottom:6px;">' + esc(pl[1]) + '</h3><p style="margin:0;color:rgba(255,255,255,0.75);font-size:14px;">' + esc(pl[2]) + '</p></div>'
      ).join('');

      document.getElementById('contactTitle').textContent = t.contactTitle;
      document.getElementById('contactSub').textContent = t.contactSub;
      document.getElementById('contactEditBtn').textContent = t.contactEdit;
      const c = state.contact || { email:'', whatsapp:'' };
      const waDigits = String(c.whatsapp || '').replace(/[^\\d]/g, '');
      document.getElementById('contactList').innerHTML =
        '<div class="kv-row"><span class="kv-label">Email</span><span class="kv-val ' + (c.email ? '' : 'empty-text') + '">' +
          (c.email ? '<a style="color:var(--cobalt);" href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>' : esc(t.empty)) + '</span></div>' +
        '<div class="kv-row"><span class="kv-label">WhatsApp</span><span class="kv-val ' + (c.whatsapp ? '' : 'empty-text') + '">' +
          (c.whatsapp ? (waDigits ? '<a style="color:var(--cobalt);" target="_blank" rel="noopener noreferrer" href="https://wa.me/' + waDigits + '">' + esc(c.whatsapp) + '</a>' : esc(c.whatsapp)) : esc(t.empty)) + '</span></div>';

      document.getElementById('eduModalTitle').textContent = t.eduEdit;
      document.getElementById('eduCourseLbl').textContent = t.eduLabels.course;
      document.getElementById('eduYearLbl').textContent = t.eduLabels.year;
      document.getElementById('eduNotesLbl').textContent = t.eduLabels.notes;
      document.getElementById('contactModalTitle').textContent = t.contactEdit;
      document.getElementById('projModalTitle').textContent = t.projModal;
      document.getElementById('projTitleLbl').textContent = t.projFields[0];
      document.getElementById('projCatLbl').textContent = t.projFields[1];
      document.getElementById('projDescLbl').textContent = t.projFields[2];
      document.getElementById('projLinkLbl').textContent = t.projFields[3];
    }

    function openProject(cat) {
      document.getElementById('projCatInput').value = cat;
      openModal('projectModal');
    }
    function delProject(id) {
      state.projects = (state.projects || []).filter(p => p.id !== id);
      saveState(); render();
    }

    document.getElementById('langBtn').onclick = () => { lang = lang === 'hi' ? 'en' : 'hi'; render(); };
    document.getElementById('eduEditBtn').onclick = () => {
      document.getElementById('eduCourseInput').value = state.education?.course || '';
      document.getElementById('eduYearInput').value = state.education?.year || '';
      document.getElementById('eduNotesInput').value = state.education?.notes || '';
      openModal('eduModal');
    };
    document.getElementById('eduForm').onsubmit = (ev) => {
      ev.preventDefault();
      state.education = {
        course: document.getElementById('eduCourseInput').value.trim(),
        year: document.getElementById('eduYearInput').value.trim(),
        notes: document.getElementById('eduNotesInput').value.trim()
      };
      saveState(); closeModal('eduModal'); render();
    };
    document.getElementById('contactEditBtn').onclick = () => {
      document.getElementById('contactEmailInput').value = state.contact?.email || '';
      document.getElementById('contactWaInput').value = state.contact?.whatsapp || '';
      openModal('contactModal');
    };
    document.getElementById('contactForm').onsubmit = (ev) => {
      ev.preventDefault();
      state.contact = {
        email: document.getElementById('contactEmailInput').value.trim(),
        whatsapp: document.getElementById('contactWaInput').value.trim()
      };
      saveState(); closeModal('contactModal'); render();
    };
    document.getElementById('addProjectBtn').onclick = () => openProject(filter === 'website' ? 'website' : 'editing');
    document.getElementById('projectForm').onsubmit = (ev) => {
      ev.preventDefault();
      const title = document.getElementById('projTitleInput').value.trim();
      if (!title) return;
      state.projects = state.projects || [];
      state.projects.unshift({
        id: Date.now().toString(),
        title,
        category: document.getElementById('projCatInput').value,
        description: document.getElementById('projDescInput').value.trim(),
        link: document.getElementById('projLinkInput').value.trim(),
        createdAt: new Date().toISOString().slice(0, 10)
      });
      ev.target.reset();
      saveState(); closeModal('projectModal'); render();
    };
    document.getElementById('photoInput').onchange = (ev) => {
      const file = ev.target.files[0];
      if (!file || !file.type.startsWith('image/')) return;
      const r = new FileReader();
      r.onload = () => { state.photoDataUrl = r.result; saveState(); render(); };
      r.readAsDataURL(file);
    };
    render();
  </script>
</body>
</html>`;
}

export function downloadSingleHtmlFile(data: PortfolioData, lang: Language): void {
  const html = buildSingleFileHtml(data, lang);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'vijendra-my-identity.html';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
