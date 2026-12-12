/* ==========================================================================
   DIU MCT — Interactive Galleries, Lightbox, Filters & Dynamic Renderers
   ========================================================================== */

(function () {
  function getLang() {
    return window.MCT_LANG ? window.MCT_LANG.get() : 'en';
  }

  // 1. Render 8 Creative Disciplines (Home)
  function renderDisciplines() {
    const host = document.getElementById('disciplines-grid');
    if (!host || !window.MCT_DATA) return;
    const isBn = getLang() === 'bn';
    host.innerHTML = window.MCT_DATA.disciplines.map((d) => `
      <article class="discipline-card" data-reveal>
        <div class="discipline-media">
          <img src="${d.image}" alt="${d.title}" loading="lazy">
          <span class="discipline-num">${d.num}</span>
        </div>
        <div class="discipline-body">
          <h3>${isBn ? d.titleBn : d.title}</h3>
          <p>${isBn ? d.descBn : d.desc}</p>
        </div>
      </article>
    `).join('');
  }

  // 2. Render Labs Preview (Home - 6 labs) & Full Labs (Labs page - all 7 labs)
  function renderLabsPreview() {
    const host = document.getElementById('labs-preview-grid');
    if (!host || !window.MCT_DATA) return;
    const isBn = getLang() === 'bn';
    const previewLabs = [
      window.MCT_DATA.labs[0],
      window.MCT_DATA.labs[2],
      window.MCT_DATA.labs[3],
      window.MCT_DATA.labs[4],
      window.MCT_DATA.labs[5],
      window.MCT_DATA.labs[6]
    ];
    host.innerHTML = previewLabs.map((lab) => `
      <article class="lab-card" data-reveal>
        <div class="lab-thumb">
          <img src="${lab.image}" alt="${lab.name}" loading="lazy">
        </div>
        <div class="lab-body">
          <span class="lab-room">${lab.room}</span>
          <h3>${isBn ? lab.nameBn : lab.name}</h3>
          <p>${lab.desc}</p>
          <a href="labs.html#${lab.id}" class="read-more">Inspect Lab <i class="fa-solid fa-arrow-right"></i></a>
        </div>
      </article>
    `).join('');
  }

  function renderFullLabs() {
    const host = document.getElementById('labs-full-list');
    if (!host || !window.MCT_DATA) return;
    const isBn = getLang() === 'bn';
    host.innerHTML = window.MCT_DATA.labs.map((lab, idx) => `
      <article class="lab-feature" id="${lab.id}" data-reveal>
        <div class="lab-feature-media">
          <img src="${lab.image}" alt="${lab.name} at DIU MCT" loading="${idx < 2 ? 'eager' : 'lazy'}">
        </div>
        <div>
          <span class="eyebrow">0${idx + 1} • ${lab.room}</span>
          <h2 style="font-size:clamp(1.65rem, 3vw, 2.4rem); margin-bottom:0.9rem;">${isBn ? lab.nameBn : lab.name}</h2>
          <p style="color:var(--text-on-olive-muted); margin-bottom:1rem;">${lab.desc}</p>
          <p style="font-size:0.92rem;"><strong style="color:var(--sky-blue);">Key Activities:</strong> ${lab.activities}</p>
          <div class="spec-chips">
            ${lab.specs.map((s) => `<span class="spec-chip">${s}</span>`).join('')}
          </div>
        </div>
      </article>
    `).join('');
  }

  // 3. Render Faculty Directory with live search & role filter
  function renderFaculty(filterRole = 'all', query = '') {
    const host = document.getElementById('faculty-grid');
    if (!host || !window.MCT_DATA) return;
    const q = query.trim().toLowerCase();
    const list = window.MCT_DATA.faculty.filter((f) => {
      const roleMatch = filterRole === 'all' || f.designation.toLowerCase().includes(filterRole);
      const textMatch = !q || f.name.toLowerCase().includes(q) || f.expertise.toLowerCase().includes(q) || f.designation.toLowerCase().includes(q);
      return roleMatch && textMatch;
    });

    if (!list.length) {
      host.innerHTML = `<p style="grid-column:1/-1; opacity:0.8;">No faculty members match your search.</p>`;
      return;
    }

    host.innerHTML = list.map((f) => `
      <article class="faculty-card" data-reveal>
        <div class="faculty-photo">
          <img src="${f.image}" alt="${f.name}, ${f.designation}" loading="lazy">
        </div>
        <div class="faculty-info">
          <span class="faculty-role">${f.designation}</span>
          <h3>${f.name}</h3>
          <p style="font-size:0.8rem; color:var(--sky-soft);"><strong>Expertise:</strong> ${f.expertise}</p>
          <p class="faculty-bio">${f.bio}</p>
          <a href="${f.profile}" target="_blank" rel="noopener" class="faculty-link">Official DIU Profile <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
        </div>
      </article>
    `).join('');

    if (window.MCT_MAIN) window.MCT_MAIN.observeReveals();
  }

  // 4. Student Showcase Gallery + Category Filter + Lightbox
  function ensureLightbox() {
    if (document.getElementById('mct-lightbox')) return;
    const el = document.createElement('div');
    el.id = 'mct-lightbox';
    el.className = 'lightbox';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'Project Detail Viewer');
    el.innerHTML = `
      <div class="lightbox-inner">
        <button type="button" class="lightbox-close" id="lightbox-close" aria-label="Close viewer"><i class="fa-solid fa-xmark"></i></button>
        <img src="" alt="" class="lightbox-img" id="lightbox-img">
        <div class="lightbox-body">
          <div class="showcase-cat" id="lightbox-cat"></div>
          <h3 id="lightbox-title" style="font-size:1.5rem; margin-bottom:0.5rem;"></h3>
          <p id="lightbox-meta" style="font-size:0.86rem; color:var(--sky-blue); margin-bottom:0.75rem;"></p>
          <p id="lightbox-desc" style="color:var(--text-on-olive-muted);"></p>
        </div>
      </div>
    `;
    document.body.appendChild(el);

    const close = () => el.classList.remove('open');
    document.getElementById('lightbox-close').addEventListener('click', close);
    el.addEventListener('click', (e) => { if (e.target === el) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }

  function openLightbox(item) {
    ensureLightbox();
    const lb = document.getElementById('mct-lightbox');
    document.getElementById('lightbox-img').src = item.image;
    document.getElementById('lightbox-img').alt = item.title;
    document.getElementById('lightbox-cat').textContent = item.category;
    document.getElementById('lightbox-title').textContent = item.title;
    document.getElementById('lightbox-meta').textContent = `${item.student} • Tools: ${item.tools}`;
    document.getElementById('lightbox-desc').textContent = item.desc;
    lb.classList.add('open');
  }

  function renderShowcase(hostId, category = 'all', limit = 0) {
    const host = document.getElementById(hostId);
    if (!host || !window.MCT_DATA) return;
    let items = window.MCT_DATA.showcase.filter((s) => category === 'all' || s.category === category);
    if (limit > 0) items = items.slice(0, limit);

    host.innerHTML = items.map((item) => `
      <article class="showcase-item ${item.layout === 'featured' && category === 'all' ? 'featured' : item.layout === 'wide' && category === 'all' ? 'wide' : ''}" data-showcase-id="${item.id}" tabindex="0" role="button" aria-label="View ${item.title}">
        <div class="showcase-img-wrap">
          <img src="${item.image}" alt="${item.title}" loading="lazy">
        </div>
        <div class="showcase-meta">
          <div>
            <div class="showcase-cat">${item.category} • Sample Work</div>
            <h3>${item.title}</h3>
          </div>
          <i class="fa-solid fa-expand" style="color:var(--sky-blue);"></i>
        </div>
      </article>
    `).join('');

    host.querySelectorAll('[data-showcase-id]').forEach((card) => {
      const handler = () => {
        const id = card.getAttribute('data-showcase-id');
        const found = window.MCT_DATA.showcase.find((x) => x.id === id);
        if (found) openLightbox(found);
      };
      card.addEventListener('click', handler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); }
      });
    });
  }

  // 5. News Cards + Article Viewer Modal
  function openArticle(article) {
    ensureLightbox();
    const lb = document.getElementById('mct-lightbox');
    document.getElementById('lightbox-img').src = article.image;
    document.getElementById('lightbox-img').alt = article.title;
    document.getElementById('lightbox-cat').textContent = `${article.category} • ${article.date}`;
    document.getElementById('lightbox-title').textContent = article.title;
    document.getElementById('lightbox-meta').innerHTML = `<a href="${article.officialLink}" target="_blank" rel="noopener" style="text-decoration:underline;">Visit Official DIU MCT Portal ↗</a>`;
    document.getElementById('lightbox-desc').textContent = article.body;
    lb.classList.add('open');
  }

  function renderNews(hostId, category = 'all', query = '', limit = 0) {
    const host = document.getElementById(hostId);
    if (!host || !window.MCT_DATA) return;
    const q = query.trim().toLowerCase();
    let list = window.MCT_DATA.news.filter((n) => {
      const catOk = category === 'all' || n.category === category;
      const qOk = !q || n.title.toLowerCase().includes(q) || n.excerpt.toLowerCase().includes(q);
      return catOk && qOk;
    });
    if (limit > 0) list = list.slice(0, limit);

    host.innerHTML = list.map((n) => `
      <article class="editorial-card" data-reveal>
        <div class="editorial-card-media">
          <img src="${n.image}" alt="${n.title}" loading="lazy">
          <span class="sample-badge">Sample Content</span>
        </div>
        <div class="editorial-card-body">
          <div class="meta-row"><span>${n.category}</span><span>•</span><span>${n.date}</span></div>
          <h3>${n.title}</h3>
          <p>${n.excerpt}</p>
          <button type="button" class="read-more" data-article-id="${n.id}">Read Article <i class="fa-solid fa-arrow-right"></i></button>
        </div>
      </article>
    `).join('');

    host.querySelectorAll('[data-article-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const found = window.MCT_DATA.news.find((x) => x.id === btn.getAttribute('data-article-id'));
        if (found) openArticle(found);
      });
    });

    if (window.MCT_MAIN) window.MCT_MAIN.observeReveals();
  }

  // 6. Events Renderer
  function renderEvents(hostId, filter = 'all', limit = 0) {
    const host = document.getElementById(hostId);
    if (!host || !window.MCT_DATA) return;
    let list = window.MCT_DATA.events.filter((ev) => {
      if (filter === 'all') return true;
      return ev.status === filter || ev.type === filter;
    });
    if (limit > 0) list = list.slice(0, limit);

    host.innerHTML = list.map((ev) => `
      <article class="editorial-card" data-reveal>
        <div class="editorial-card-media">
          <img src="${ev.image}" alt="${ev.title}" loading="lazy">
          <span class="sample-badge">Sample Event</span>
        </div>
        <div class="editorial-card-body">
          <div class="meta-row"><span>${ev.type}</span><span>•</span><span>${ev.date}</span></div>
          <h3>${ev.title}</h3>
          <p>${ev.desc}</p>
          <p style="font-size:0.82rem; opacity:0.8;"><i class="fa-solid fa-location-dot" style="margin-right:0.35rem;"></i>${ev.venue}</p>
          <a href="contact.html" class="read-more">Inquire / Register <i class="fa-solid fa-arrow-right"></i></a>
        </div>
      </article>
    `).join('');

    if (window.MCT_MAIN) window.MCT_MAIN.observeReveals();
  }

  // 7. Notices Renderer
  function renderNotices(category = 'all', query = '') {
    const host = document.getElementById('notices-list');
    if (!host || !window.MCT_DATA) return;
    const q = query.trim().toLowerCase();
    const list = window.MCT_DATA.notices.filter((n) => {
      const catOk = category === 'all' || n.category === category;
      const qOk = !q || n.title.toLowerCase().includes(q) || n.desc.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (!list.length) {
      host.innerHTML = `<p style="padding:1.5rem;">No notices found matching your filter.</p>`;
      return;
    }

    host.innerHTML = list.map((n) => `
      <article class="notice-row">
        <div class="notice-date">${n.date}</div>
        <div>
          <span class="notice-cat">${n.category}</span>
          <h3 style="font-size:1.12rem; margin-bottom:0.3rem;">${n.title}</h3>
          <p style="font-size:0.9rem; opacity:0.84;">${n.desc}</p>
        </div>
        <div>
          <a href="${n.link}" target="_blank" rel="noopener" class="btn btn-olive btn-sm">Official Portal ↗</a>
        </div>
      </article>
    `).join('');
  }

  function wirePageControls() {
    // Home page grids
    renderDisciplines();
    renderLabsPreview();
    renderShowcase('home-showcase-grid', 'all', 5);
    renderNews('home-news-grid', 'all', '', 3);
    renderEvents('home-events-grid', 'all', 3);

    // Labs page
    renderFullLabs();

    // Faculty page
    if (document.getElementById('faculty-grid')) {
      let currentRole = 'all';
      const searchEl = document.getElementById('faculty-search');
      renderFaculty();
      document.querySelectorAll('[data-faculty-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-faculty-filter]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          currentRole = btn.getAttribute('data-faculty-filter');
          renderFaculty(currentRole, searchEl ? searchEl.value : '');
        });
      });
      if (searchEl) {
        searchEl.addEventListener('input', () => renderFaculty(currentRole, searchEl.value));
      }
    }

    // Showcase page + Home showcase filter
    document.querySelectorAll('[data-showcase-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const bar = btn.closest('.filter-bar');
        const targetId = bar ? bar.getAttribute('data-target') : 'showcase-grid';
        const limit = Number(bar && bar.getAttribute('data-limit')) || 0;
        bar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderShowcase(targetId, btn.getAttribute('data-showcase-filter'), limit);
      });
    });
    if (document.getElementById('showcase-grid')) {
      renderShowcase('showcase-grid', 'all', 0);
    }

    // News page
    if (document.getElementById('news-grid')) {
      let curCat = 'all';
      const searchEl = document.getElementById('news-search');
      renderNews('news-grid');
      document.querySelectorAll('[data-news-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-news-filter]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          curCat = btn.getAttribute('data-news-filter');
          renderNews('news-grid', curCat, searchEl ? searchEl.value : '');
        });
      });
      if (searchEl) {
        searchEl.addEventListener('input', () => renderNews('news-grid', curCat, searchEl.value));
      }
    }

    // Events page
    if (document.getElementById('events-grid')) {
      renderEvents('events-grid', 'all', 0);
      document.querySelectorAll('[data-event-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-event-filter]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          renderEvents('events-grid', btn.getAttribute('data-event-filter'), 0);
        });
      });
    }

    // Notices page
    if (document.getElementById('notices-list')) {
      let curNotice = 'all';
      const searchEl = document.getElementById('notice-search');
      renderNotices();
      document.querySelectorAll('[data-notice-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('[data-notice-filter]').forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          curNotice = btn.getAttribute('data-notice-filter');
          renderNotices(curNotice, searchEl ? searchEl.value : '');
        });
      });
      if (searchEl) {
        searchEl.addEventListener('input', () => renderNotices(curNotice, searchEl.value));
      }
    }
  }

  document.addEventListener('DOMContentLoaded', wirePageControls);
  document.addEventListener('mct:langchange', () => {
    renderDisciplines();
    renderLabsPreview();
    renderFullLabs();
    if (window.MCT_MAIN) window.MCT_MAIN.observeReveals();
  });
})();
