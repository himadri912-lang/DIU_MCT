/* ==========================================================================
   DIU MCT — Shared Sticky Navigation, Mobile Drawer, Global Search & Footer
   ========================================================================== */

(function () {
  const NAV_ITEMS = [
    { href: 'index.html', key: 'nav_home' },
    { href: 'about.html', key: 'nav_about' },
    { href: 'academics.html', key: 'nav_academics' },
    { href: 'faculty.html', key: 'nav_faculty' },
    { href: 'labs.html', key: 'nav_labs' },
    { href: 'showcase.html', key: 'nav_showcase' },
    { href: 'events.html', key: 'nav_events' },
    { href: 'news.html', key: 'nav_news' },
    { href: 'notices.html', key: 'nav_notices' },
    { href: 'resources.html', key: 'nav_resources' },
    { href: 'contact.html', key: 'nav_contact' }
  ];

  function currentPage() {
    const path = window.location.pathname.split('/').pop();
    return path || 'index.html';
  }

  function renderHeader() {
    const active = currentPage();
    const headerHost = document.getElementById('site-header');
    if (!headerHost) return;

    const linksHtml = NAV_ITEMS.map((item) => {
      const isAct = active === item.href;
      return `<li><a href="${item.href}" class="${isAct ? 'active' : ''}" ${isAct ? 'aria-current="page"' : ''} data-i18n="${item.key}">${item.key}</a></li>`;
    }).join('');

    headerHost.innerHTML = `
      <a class="skip-link" href="#main-content">Skip to main content</a>
      <header class="site-header" id="main-header">
        <div class="nav-inner">
          <a href="index.html" class="brand" aria-label="DIU MCT Home">
            <img src="assets/logo/mct-logo.svg" alt="DIU MCT Logo" class="brand-logo" width="40" height="40">
            <span class="brand-text">
              <span class="brand-title" data-i18n="brand_title">DIU MCT</span>
              <span class="brand-sub" data-i18n="brand_sub">Creative Tech Hub</span>
            </span>
          </a>

          <nav aria-label="Primary Navigation">
            <ul class="nav-links">${linksHtml}</ul>
          </nav>

          <div class="nav-actions">
            <button type="button" class="icon-btn" id="open-search" aria-label="Search website" title="Search">
              <i class="fa-solid fa-magnifying-glass"></i>
            </button>
            <button type="button" class="icon-btn" data-theme-toggle aria-label="Toggle dark mode" title="Toggle Dark Mode">
              <i class="fa-solid fa-moon"></i>
            </button>
            <button type="button" class="lang-btn" data-lang-toggle>বাংলা</button>
            <a href="academics.html" class="btn btn-sky nav-cta" data-i18n="nav_explore">Explore MCT</a>
            <button type="button" class="hamburger" id="open-drawer" aria-label="Open menu" aria-expanded="false">
              <i class="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
        <div class="drawer-backdrop" id="close-drawer-backdrop"></div>
        <div class="drawer-panel" role="dialog" aria-label="Mobile Navigation">
          <div class="drawer-head">
            <a href="index.html" class="brand">
              <img src="assets/logo/mct-logo.svg" alt="DIU MCT Logo" class="brand-logo" width="36" height="36">
              <span class="brand-title" data-i18n="brand_title">DIU MCT</span>
            </a>
            <button type="button" class="icon-btn" id="close-drawer" aria-label="Close menu">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
          <ul class="drawer-links">${linksHtml}</ul>
          <div style="margin-top:auto; display:flex; gap:0.6rem; padding-top:1rem; border-top:1px solid var(--border-olive);">
            <button type="button" class="btn btn-outline-light btn-sm" data-theme-toggle style="flex:1;"><i class="fa-solid fa-moon"></i> Theme</button>
            <button type="button" class="btn btn-sky btn-sm" data-lang-toggle style="flex:1;">বাংলা</button>
          </div>
        </div>
      </div>

      <div class="search-modal" id="search-modal" role="dialog" aria-modal="true" aria-label="Site Search">
        <div class="search-box">
          <div class="search-input-row">
            <i class="fa-solid fa-magnifying-glass" style="color:var(--sky-blue);"></i>
            <input type="search" id="global-search-input" placeholder="Search pages, labs, faculty, programs..." autocomplete="off">
            <button type="button" class="icon-btn" id="close-search" aria-label="Close search"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <div class="search-results" id="global-search-results"></div>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const footerHost = document.getElementById('site-footer');
    if (!footerHost) return;

    footerHost.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-col">
              <a href="index.html" class="brand" style="margin-bottom:1rem;">
                <img src="assets/logo/mct-logo.svg" alt="DIU MCT Logo" class="brand-logo" width="42" height="42">
                <span class="brand-text">
                  <span class="brand-title">DIU MCT</span>
                  <span class="brand-sub">Creative Technology &amp; Innovation Hub</span>
                </span>
              </a>
              <p style="font-size:0.9rem; color:rgba(248,247,240,0.78); max-width:36ch;" data-i18n="footer_desc">
                Department of Multimedia and Creative Technology (MCT), Faculty of Science and Information Technology (FSIT), Daffodil International University, Bangladesh.
              </p>
              <div class="social-row">
                <a href="https://www.facebook.com/daffodilvarsity.edu.bd" target="_blank" rel="noopener" class="icon-btn" aria-label="DIU Facebook"><i class="fa-brands fa-facebook-f"></i></a>
                <a href="https://www.youtube.com/user/webmasterdiu" target="_blank" rel="noopener" class="icon-btn" aria-label="DIU YouTube"><i class="fa-brands fa-youtube"></i></a>
                <a href="https://www.linkedin.com/school/daffodil-international-university/" target="_blank" rel="noopener" class="icon-btn" aria-label="DIU LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
                <a href="https://www.daffodilvarsity.edu.bd/department/mct" target="_blank" rel="noopener" class="icon-btn" aria-label="Official DIU MCT Portal"><i class="fa-solid fa-globe"></i></a>
              </div>
            </div>

            <div class="footer-col">
              <h4 data-i18n="footer_quick">Quick Navigation</h4>
              <ul class="footer-links">
                <li><a href="about.html" data-i18n="nav_about">About</a></li>
                <li><a href="academics.html" data-i18n="nav_academics">Academics</a></li>
                <li><a href="faculty.html" data-i18n="nav_faculty">Faculty</a></li>
                <li><a href="labs.html" data-i18n="nav_labs">Labs</a></li>
                <li><a href="showcase.html" data-i18n="nav_showcase">Showcase</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4 data-i18n="footer_academic">Academic &amp; Portals</h4>
              <ul class="footer-links">
                <li><a href="events.html" data-i18n="nav_events">Events</a></li>
                <li><a href="news.html" data-i18n="nav_news">News</a></li>
                <li><a href="notices.html" data-i18n="nav_notices">Notices</a></li>
                <li><a href="resources.html" data-i18n="nav_resources">Resources</a></li>
                <li><a href="https://www.daffodilvarsity.edu.bd/department/mct" target="_blank" rel="noopener">Official DIU MCT Website ↗</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4 data-i18n="footer_contact">Department Office</h4>
              <ul class="footer-links">
                <li><i class="fa-solid fa-location-dot" style="color:var(--sky-blue); margin-right:0.45rem;"></i>Daffodil Smart City, Birulia, Savar, Dhaka-1216</li>
                <li><i class="fa-solid fa-envelope" style="color:var(--sky-blue); margin-right:0.45rem;"></i><a href="mailto:headmct@daffodilvarsity.edu.bd">headmct@daffodilvarsity.edu.bd</a></li>
                <li><i class="fa-solid fa-phone" style="color:var(--sky-blue); margin-right:0.45rem;"></i><a href="tel:+8809617901233">+880 9617-901233</a></li>
                <li><i class="fa-solid fa-building-columns" style="color:var(--sky-blue); margin-right:0.45rem;"></i><a href="https://daffodilvarsity.edu.bd" target="_blank" rel="noopener">daffodilvarsity.edu.bd</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span data-i18n="footer_rights">© 2026 Department of Multimedia &amp; Creative Technology (MCT), Daffodil International University. Web Engineering Lab Final Project.</span>
            <a href="contact.html" style="color:var(--sky-blue); font-weight:600;" data-i18n="nav_contact">Contact</a>
          </div>
        </div>
      </footer>
    `;
  }

  function wireInteractions() {
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
      if (header) header.classList.toggle('scrolled', window.scrollY > 18);
    }, { passive: true });

    // Mobile Drawer
    const drawer = document.getElementById('mobile-drawer');
    const openBtn = document.getElementById('open-drawer');
    const closeBtn = document.getElementById('close-drawer');
    const backdrop = document.getElementById('close-drawer-backdrop');

    function setDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (openBtn) openBtn.addEventListener('click', () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
    if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));

    // Global Search
    const searchModal = document.getElementById('search-modal');
    const openSearch = document.getElementById('open-search');
    const closeSearch = document.getElementById('close-search');
    const searchInput = document.getElementById('global-search-input');
    const resultsBox = document.getElementById('global-search-results');

    function renderResults(query) {
      if (!resultsBox || !window.MCT_DATA) return;
      const q = (query || '').trim().toLowerCase();
      const items = window.MCT_DATA.searchIndex.filter((item) =>
        !q || item.title.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q)
      );
      if (!items.length) {
        resultsBox.innerHTML = `<p style="padding:1rem; opacity:0.75;">No results found for "${q}".</p>`;
        return;
      }
      resultsBox.innerHTML = items.slice(0, 8).map((item) => `
        <a href="${item.url}" class="search-result-item">
          <span>${item.title}</span>
          <span class="search-tag">${item.tag}</span>
        </a>
      `).join('');
    }

    function setSearch(open) {
      if (!searchModal) return;
      searchModal.classList.toggle('open', open);
      if (open) {
        renderResults('');
        setTimeout(() => searchInput && searchInput.focus(), 60);
      }
    }

    if (openSearch) openSearch.addEventListener('click', () => setSearch(true));
    if (closeSearch) closeSearch.addEventListener('click', () => setSearch(false));
    if (searchModal) {
      searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) setSearch(false);
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', (e) => renderResults(e.target.value));
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setDrawer(false);
        setSearch(false);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
    wireInteractions();
    if (window.MCT_THEME) window.MCT_THEME.syncButtons();
    if (window.MCT_LANG) window.MCT_LANG.apply();
  });
})();
