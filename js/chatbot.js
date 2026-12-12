/* ==========================================================================
   DIU MCT — Floating AI-Style Department Assistant ("MCT Assistant")
   Knowledge-based FAQ engine with clean external AI API hook (no exposed keys)
   ========================================================================== */

(function () {
  const SESSION_KEY = 'mct_chat_history';

  const SUGGESTIONS = [
    'What is MCT?',
    'What subjects are taught in MCT?',
    'What are the career opportunities?',
    'Tell me about the laboratories.',
    'Where can I find academic notices?',
    'How can I contact the department?'
  ];

  // Optional future AI API endpoint (configure on backend proxy, never expose secret keys here)
  window.MCT_CHAT_API_ENDPOINT = null;

  function getKnowledgeReply(text) {
    const q = text.toLowerCase();

    if (q.includes('what is mct') || q.includes('about mct') || q.includes('department')) {
      return 'The <strong>Department of Multimedia and Creative Technology (MCT)</strong> under FSIT at Daffodil International University blends creative arts with modern computing — covering 3D Animation, VFX, Game Development, AR/VR, UI/UX, Graphic Design, and Film Production. <a href="about.html">Explore About MCT →</a>';
    }
    if (q.includes('subject') || q.includes('program') || q.includes('credit') || q.includes('curriculum') || q.includes('bsc') || q.includes('admission')) {
      return 'DIU offers the <strong>B.Sc. in Multimedia &amp; Creative Technology</strong> (4 years, 12 semesters, 147 credits). Major areas include 3D Animation &amp; Modeling, VFX, Game Design &amp; Development, AR/VR, UI/UX Design, Graphic Design, Motion Graphics, and Film &amp; Media Production. <a href="academics.html">View Academic Programs →</a>';
    }
    if (q.includes('career') || q.includes('job') || q.includes('opportunity') || q.includes('future')) {
      return 'MCT graduates build careers as <strong>3D Animators, VFX Artists, Game Designers/Developers, AR/VR Specialists, UI/UX Designers, Motion Designers, Brand Designers, Filmmakers, and Creative Technologists</strong> locally and internationally. <a href="academics.html#careers">See Career Paths →</a>';
    }
    if (q.includes('lab') || q.includes('facility') || q.includes('studio') || q.includes('hardware') || q.includes('workstation')) {
      return 'MCT operates <strong>7 specialized studio labs</strong>: 3D Animation Lab 1 &amp; 2 (Room 1018, Knowledge Tower — Core i7 12th Gen, 32GB RAM, RTX 3060, Wacom tablets), Visual Arts Lab (1019), Game &amp; AR/VR Lab (1015), Professional Development Lab (1020), Innovation Lab (Bonomaya), and Film Studio / Media Lab. <a href="labs.html">Tour All Labs →</a>';
    }
    if (q.includes('faculty') || q.includes('teacher') || q.includes('head') || q.includes('professor')) {
      return 'The department is led by <strong>Mr. Md. Salah Uddin</strong> (Assistant Professor &amp; Head) alongside professors, researchers, and Professors of Practice under FSIT. <a href="faculty.html">Browse Faculty Directory →</a>';
    }
    if (q.includes('notice') || q.includes('exam') || q.includes('routine') || q.includes('schedule')) {
      return 'You can filter departmental notices by Academic, Examination, Class Schedule, General, and Events on our <a href="notices.html">Notice Board</a>, or check live official circulars at the DIU MCT portal.';
    }
    if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('address') || q.includes('location')) {
      return '<strong>DIU MCT Office:</strong> Daffodil Smart City, Birulia, Savar, Dhaka-1216.<br>Email: <code>headmct@daffodilvarsity.edu.bd</code><br>Helpline: <code>+880 9617-901233</code>. <a href="contact.html">Open Contact Page →</a>';
    }
    if (q.includes('showcase') || q.includes('portfolio') || q.includes('project')) {
      return 'Explore student 3D art, animation, UI/UX, game design, photography, and film projects in the <a href="showcase.html">Student Showcase Gallery →</a>.';
    }
    return 'Thank you for your question! I can help with <strong>B.Sc. in MCT academics, faculty, studio laboratories, student showcase, notices, and contact details</strong>. Try one of the suggested questions below or visit <a href="academics.html">Academics</a>, <a href="labs.html">Labs</a>, or <a href="contact.html">Contact Us</a>.';
  }

  async function resolveReply(userText) {
    if (window.MCT_CHAT_API_ENDPOINT) {
      try {
        const res = await fetch(window.MCT_CHAT_API_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: userText })
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.reply) return data.reply;
        }
      } catch (_) {
        // Gracefully fall back to local knowledge base
      }
    }
    return getKnowledgeReply(userText);
  }

  function loadHistory() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveHistory(list) {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(list.slice(-24)));
    } catch {}
  }

  function initChatbot() {
    const root = document.createElement('div');
    root.id = 'mct-chatbot-root';
    root.innerHTML = `
      <button type="button" class="chatbot-fab" id="chatbot-toggle" aria-expanded="false" aria-controls="chatbot-window">
        <i class="fa-solid fa-sparkles"></i>
        <span data-i18n="chat_btn">MCT Assistant</span>
      </button>

      <section class="chatbot-window" id="chatbot-window" aria-label="MCT Assistant Chatbot">
        <div class="chat-header">
          <div class="chat-header-title">
            <span class="chat-status-dot" aria-hidden="true"></span>
            <div>
              <strong style="display:block; font-family:var(--font-display); font-size:0.95rem;">MCT Assistant</strong>
              <span style="font-size:0.74rem; color:var(--sky-blue);" data-i18n="chat_subtitle">DIU MCT Department Guide</span>
            </div>
          </div>
          <button type="button" class="icon-btn" id="chatbot-close" aria-label="Close MCT Assistant">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div class="chat-messages" id="chat-messages" aria-live="polite"></div>

        <div class="chat-suggestions" id="chat-suggestions">
          ${SUGGESTIONS.map((s) => `<button type="button" class="chat-chip" data-chat-q="${s}">${s}</button>`).join('')}
        </div>

        <form class="chat-form" id="chat-form">
          <input type="text" id="chat-input" data-i18n-placeholder="chat_placeholder" placeholder="Ask about MCT programs, labs, faculty..." autocomplete="off" required>
          <button type="submit" aria-label="Send message"><i class="fa-solid fa-paper-plane"></i></button>
        </form>
      </section>
    `;
    document.body.appendChild(root);

    const toggleBtn = document.getElementById('chatbot-toggle');
    const closeBtn = document.getElementById('chatbot-close');
    const win = document.getElementById('chatbot-window');
    const messagesEl = document.getElementById('chat-messages');
    const form = document.getElementById('chat-form');
    const input = document.getElementById('chat-input');

    let history = loadHistory();
    if (!history.length) {
      history = [{
        role: 'bot',
        html: 'Hello! I am <strong>MCT Assistant</strong>. Ask me anything about the Department of Multimedia &amp; Creative Technology at DIU — programs, studio labs, faculty, notices, or admissions.'
      }];
      saveHistory(history);
    }

    function renderMessages() {
      messagesEl.innerHTML = history.map((m) =>
        `<div class="chat-msg ${m.role}">${m.html}</div>`
      ).join('');
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    renderMessages();

    function setOpen(open) {
      win.classList.toggle('open', open);
      toggleBtn.setAttribute('aria-expanded', String(open));
      if (open) setTimeout(() => input.focus(), 60);
    }

    toggleBtn.addEventListener('click', () => setOpen(!win.classList.contains('open')));
    closeBtn.addEventListener('click', () => setOpen(false));

    async function handleSend(text) {
      const clean = text.trim();
      if (!clean) return;
      const safe = clean.replace(/</g, '&lt;').replace(/>/g, '&gt;');
      history.push({ role: 'user', html: safe });
      renderMessages();

      const reply = await resolveReply(clean);
      history.push({ role: 'bot', html: reply });
      saveHistory(history);
      renderMessages();
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value;
      input.value = '';
      handleSend(val);
    });

    document.getElementById('chat-suggestions').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-chat-q]');
      if (chip) handleSend(chip.getAttribute('data-chat-q'));
    });

    if (window.MCT_LANG) window.MCT_LANG.apply();
  }

  document.addEventListener('DOMContentLoaded', initChatbot);
})();
