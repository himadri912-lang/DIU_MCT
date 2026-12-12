/* ==========================================================================
   DIU MCT — English / Bangla (বাংলা) Translation Engine
   Persisted across all 11 pages via localStorage
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'mct_lang';

  const DICT = {
    en: {
      brand_title: 'DIU MCT',
      brand_sub: 'Creative Tech Hub',
      nav_home: 'Home',
      nav_about: 'About',
      nav_academics: 'Academics',
      nav_faculty: 'Faculty',
      nav_labs: 'Labs',
      nav_showcase: 'Showcase',
      nav_events: 'Events',
      nav_news: 'News',
      nav_notices: 'Notices',
      nav_resources: 'Resources',
      nav_contact: 'Contact',
      nav_explore: 'Explore MCT',
      lang_toggle: 'বাংলা',

      hero_pill: 'Daffodil International University • FSIT',
      hero_title_1: 'Where Creativity',
      hero_title_2: 'Meets Technology.',
      hero_desc: 'Explore the world of Multimedia and Creative Technology at Daffodil International University. Learn, create, innovate, and transform imagination into reality.',
      hero_btn_1: 'Explore MCT',
      hero_btn_2: 'Discover Our Programs',
      metric_credits: 'Total Credits (B.Sc.)',
      metric_semesters: 'Semesters / 4 Years',
      metric_labs: 'Specialized Studio Labs',
      metric_disciplines: 'Creative Disciplines',
      hero_badge_label: 'OFFICIAL PROGRAM',
      hero_badge_title: 'B.Sc. in Multimedia & Creative Technology',

      intro_eyebrow: 'Department Introduction',
      intro_title: 'Beyond Creativity. Into Technology.',
      intro_p1: 'The Department of Multimedia and Creative Technology (MCT) under the Faculty of Science and Information Technology (FSIT) at Daffodil International University bridges artistic storytelling with high-performance computing.',
      intro_p2: 'Through studio-first education, industry mentorship, and modern hardware laboratories at Daffodil Smart City, students master 3D animation, VFX, game engineering, AR/VR, UI/UX, and film production.',
      intro_vision_t: 'Our Vision',
      intro_vision_d: 'To cultivate globally competent creative-tech innovators who unite artistic mastery with emerging digital technology.',
      intro_mission_t: 'Our Mission',
      intro_mission_d: 'Deliver hands-on, industry-aligned studio education backed by research, collaboration, and real-world creative production.',
      intro_btn: 'Read Full Department Story',

      acad_eyebrow: 'Academic Highlights',
      acad_title: 'B.Sc. in Multimedia & Creative Technology',
      acad_lead: 'A 4-year, 12-semester, 147-credit undergraduate degree engineered for the global digital media, animation, gaming, and interactive technology industries.',
      acad_stat_degree: 'Degree Awarded',
      acad_stat_duration: 'Program Duration',
      acad_stat_credits: 'Credit Requirement',
      acad_stat_campus: 'Campus Location',
      acad_btn: 'View Full Curriculum & Admission',

      disc_eyebrow: 'Creative Disciplines',
      disc_title: 'Eight Pillars of Creative Technology',
      disc_lead: 'Every student builds a multidisciplinary foundation before specializing in studio tracks shaped by global production standards.',

      labs_eyebrow: 'Labs & Facilities Preview',
      labs_title: 'Industry-Grade Studio Laboratories',
      labs_lead: 'Equipped with Core i7 12th Gen workstations, 32GB RAM, NVIDIA RTX GPUs, Wacom tablets, and dedicated film & AR/VR production spaces.',
      labs_btn: 'Explore All 7 Labs',

      show_eyebrow: 'Student Showcase',
      show_title: 'Crafted by Creative Technologists',
      show_lead: 'Selected demonstration works spanning 3D characters, environments, games, UI/UX systems, photography, and filmmaking.',
      show_btn: 'Open Full Portfolio Gallery',

      news_eyebrow: 'Latest News & Updates',
      news_title: 'Inside the Innovation Hub',
      news_btn: 'All News Articles',

      events_eyebrow: 'Workshops & Events',
      events_title: 'Studios, Seminars & Exhibitions',
      events_btn: 'View All Events',

      cta_eyebrow: 'Begin Your Journey',
      cta_title: 'Your Imagination Has a Place Here.',
      cta_btn_1: 'Explore Academic Programs',
      cta_btn_2: 'Contact Department',

      // Internal page headers
      about_h1: 'Beyond Creativity. Into Technology.',
      about_lead: 'Discover the history, vision, mission, and educational philosophy of the Department of Multimedia and Creative Technology at Daffodil International University.',
      academics_h1: 'Academic Programs & Curriculum',
      academics_lead: 'Verified program structure, credit distribution, learning outcomes, career paths, and admission eligibility for the B.Sc. in Multimedia & Creative Technology.',
      faculty_h1: 'Faculty Members & Leadership',
      faculty_lead: 'Meet the professors, researchers, and studio practitioners guiding the Department of Multimedia and Creative Technology at DIU.',
      labs_h1: 'Laboratories & Studio Facilities',
      labs_lead: 'Seven specialized studio labs across Knowledge Tower, Bonomaya, and DIU Smart City built for 3D rendering, VFX, Game/AR-VR, Visual Arts, and Filmmaking.',
      showcase_h1: 'Student Showcase & Portfolio Gallery',
      showcase_lead: 'Filter demonstration student works across 3D Art, Animation, Graphic Design, UI/UX, Game Design, Photography, and Film & Video.',
      events_h1: 'Events, Workshops & Exhibitions',
      events_lead: 'Explore department workshops, seminars, exhibitions, and creative technology competitions.',
      news_h1: 'News & Department Updates',
      news_lead: 'Stories, seminar recaps, and showcase features from the DIU MCT creative community.',
      notices_h1: 'Department Notice Board',
      notices_lead: 'Search and filter academic, examination, class schedule, and event notices, with direct access to the official DIU MCT notice archive.',
      resources_h1: 'Student & Academic Resources',
      resources_lead: 'Essential DIU portals, blended learning links, industry creative software, and portfolio guidelines.',
      contact_h1: 'Contact the MCT Department',
      contact_lead: 'Reach out to the Department of Multimedia and Creative Technology at Daffodil Smart City, Birulia, Savar, Dhaka-1216.',

      // Footer
      footer_desc: 'Department of Multimedia and Creative Technology (MCT), Faculty of Science and Information Technology (FSIT), Daffodil International University, Bangladesh.',
      footer_quick: 'Quick Navigation',
      footer_academic: 'Academic & Portals',
      footer_contact: 'Department Office',
      footer_rights: '© 2026 Department of Multimedia & Creative Technology (MCT), Daffodil International University. Web Engineering Lab Final Project.',

      // Chatbot
      chat_btn: 'MCT Assistant',
      chat_subtitle: 'DIU MCT Department Guide',
      chat_placeholder: 'Ask about MCT programs, labs, faculty...'
    },

    bn: {
      brand_title: 'ডিআইইউ এমসিটি',
      brand_sub: 'ক্রিয়েটিভ টেক হাব',
      nav_home: 'হোম',
      nav_about: 'আমাদের সম্পর্কে',
      nav_academics: 'একাডেমিকস',
      nav_faculty: 'শিক্ষকমণ্ডলী',
      nav_labs: 'ল্যাবসমূহ',
      nav_showcase: 'শোকেস',
      nav_events: 'ইভেন্টস',
      nav_news: 'সংবাদ',
      nav_notices: 'নোটিশ',
      nav_resources: 'রিসোর্স',
      nav_contact: 'যোগাযোগ',
      nav_explore: 'এমসিটি জানুন',
      lang_toggle: 'EN',

      hero_pill: 'ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটি • এফএসআইটি',
      hero_title_1: 'যেখানে সৃজনশীলতা',
      hero_title_2: 'প্রযুক্তির সাথে মিলে।',
      hero_desc: 'ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটির মাল্টিমিডিয়া অ্যান্ড ক্রিয়েটিভ টেকনোলজি বিভাগে আপনাকে স্বাগতম। শিখুন, তৈরি করুন, উদ্ভাবন করুন এবং কল্পনাকে বাস্তবে রূপ দিন।',
      hero_btn_1: 'এমসিটি জানুন',
      hero_btn_2: 'প্রোগ্রামসমূহ দেখুন',
      metric_credits: 'মোট ক্রেডিট (বি.এসসি.)',
      metric_semesters: 'সেমিস্টার / ৪ বছর',
      metric_labs: 'বিশেষায়িত স্টুডিও ল্যাব',
      metric_disciplines: 'সৃজনশীল শাখা',
      hero_badge_label: 'অফিশিয়াল প্রোগ্রাম',
      hero_badge_title: 'বি.এসসি. ইন মাল্টিমিডিয়া অ্যান্ড ক্রিয়েটিভ টেকনোলজি',

      intro_eyebrow: 'বিভাগীয় পরিচিতি',
      intro_title: 'সৃজনশীলতার সীমানা ছাড়িয়ে প্রযুক্তির পথে।',
      intro_p1: 'ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটির ফ্যাকাল্টি অব সায়েন্স অ্যান্ড ইনফরমেশন টেকনোলজি (FSIT)-এর অধীনে মাল্টিমিডিয়া অ্যান্ড ক্রিয়েটিভ টেকনোলজি (MCT) বিভাগ শিল্পকলা ও আধুনিক প্রযুক্তির সেতুবন্ধন তৈরি করে।',
      intro_p2: 'ড্যাফোডিল স্মার্ট সিটিতে আধুনিক হার্ডওয়্যার ল্যাব ও স্টুডিও-ভিত্তিক শিক্ষার মাধ্যমে শিক্ষার্থীরা ৩ডি অ্যানিমেশন, ভিএফএক্স, গেম ডেভেলপমেন্ট, এআর/ভিআর, ইউআই/ইউএক্স এবং চলচ্চিত্র নির্মাণে দক্ষতা অর্জন করে।',
      intro_vision_t: 'আমাদের লক্ষ্য (ভিশন)',
      intro_vision_d: 'শিল্পবোধ ও আধুনিক ডিজিটাল প্রযুক্তির সমন্বয়ে বিশ্বমানের ক্রিয়েটিভ-টেক উদ্ভাবক তৈরি করা।',
      intro_mission_t: 'আমাদের উদ্দেশ্য (মিশন)',
      intro_mission_d: 'গবেষণা, স্টুডিও প্র্যাকটিস এবং ইন্ডাস্ট্রি-ভিত্তিক শিক্ষার মাধ্যমে দক্ষ নির্মাতা ও উদ্যোক্তা গড়ে তোলা।',
      intro_btn: 'বিভাগের বিস্তারিত জানুন',

      acad_eyebrow: 'একাডেমিক হাইলাইটস',
      acad_title: 'বি.এসসি. ইন মাল্টিমিডিয়া অ্যান্ড ক্রিয়েটিভ টেকনোলজি',
      acad_lead: '৪ বছর মেয়াদি, ১২ সেমিস্টার এবং ১৪৭ ক্রেডিটের এই স্নাতক প্রোগ্রামটি অ্যানিমেশন, গেমিং, ডিজিটাল মিডিয়া ও ইন্টারেক্টিভ প্রযুক্তির বৈশ্বিক চাহিদা অনুযায়ী প্রণীত।',
      acad_stat_degree: 'প্রদত্ত ডিগ্রি',
      acad_stat_duration: 'মেয়াদকাল',
      acad_stat_credits: 'মোট ক্রেডিট',
      acad_stat_campus: 'ক্যাম্পাস',
      acad_btn: 'সম্পূর্ণ কারিকুলাম ও ভর্তি তথ্য',

      disc_eyebrow: 'সৃজনশীল শাখাসমূহ',
      disc_title: 'ক্রিয়েটিভ টেকনোলজির আটটি স্তম্ভ',
      disc_lead: 'প্রতিটি শিক্ষার্থী বৈশ্বিক স্টুডিও মানদণ্ড অনুযায়ী আটটি মূল সৃজনশীল ও কারিগরি ক্ষেত্রে দক্ষতা অর্জন করে।',

      labs_eyebrow: 'ল্যাব ও সুযোগ-সুবিধা',
      labs_title: 'ইন্ডাস্ট্রি-গ্রেড স্টুডিও ল্যাবরেটরি',
      labs_lead: 'কোর আই৭ ১২তম প্রজন্মের ওয়ার্কস্টেশন, ৩২ জিবি র‍্যাম, এনভিডিয়া আরটিএক্স জিপিইউ, ওয়াকম ট্যাবলেট এবং আধুনিক ফিল্ম ও এআর/ভিআর স্টুডিও।',
      labs_btn: 'সব ৭টি ল্যাব দেখুন',

      show_eyebrow: 'শিক্ষার্থী শোকেস',
      show_title: 'শিক্ষার্থীদের সৃজনশীল নির্মাণ',
      show_lead: '৩ডি ক্যারেক্টার, এনভায়রনমেন্ট, গেম ডিজাইন, ইউআই/ইউএক্স, ফটোগ্রাফি এবং চলচ্চিত্র নির্মাণের নমুনা পোর্টফোলিও।',
      show_btn: 'সম্পূর্ণ পোর্টফোলিও গ্যালারি',

      news_eyebrow: 'সর্বশেষ সংবাদ ও আপডেট',
      news_title: 'ইনোভেশন হাবের খবর',
      news_btn: 'সকল সংবাদ পড়ুন',

      events_eyebrow: 'কর্মশালা ও ইভেন্টস',
      events_title: 'স্টুডিও, সেমিনার ও প্রদর্শনী',
      events_btn: 'সকল ইভেন্ট দেখুন',

      cta_eyebrow: 'আপনার যাত্রা শুরু করুন',
      cta_title: 'আপনার কল্পনার ঠিকানা এখানেই।',
      cta_btn_1: 'একাডেমিক প্রোগ্রাম দেখুন',
      cta_btn_2: 'বিভাগে যোগাযোগ করুন',

      about_h1: 'সৃজনশীলতার সীমানা ছাড়িয়ে প্রযুক্তির পথে।',
      about_lead: 'ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটির মাল্টিমিডিয়া অ্যান্ড ক্রিয়েটিভ টেকনোলজি বিভাগের ইতিহাস, ভিশন, মিশন এবং শিক্ষাদর্শন সম্পর্কে জানুন।',
      academics_h1: 'একাডেমিক প্রোগ্রাম ও কারিকুলাম',
      academics_lead: 'বি.এসসি. ইন মাল্টিমিডিয়া অ্যান্ড ক্রিয়েটিভ টেকনোলজি প্রোগ্রামের ক্রেডিট কাঠামো, কোর্স ওভারভিউ, ক্যারিয়ার সুযোগ এবং ভর্তি যোগ্যতা।',
      faculty_h1: 'শিক্ষকমণ্ডলী ও নেতৃত্ব',
      faculty_lead: 'ডিআইইউ এমসিটি বিভাগের অধ্যাপক, গবেষক এবং ইন্ডাস্ট্রি প্র্যাকটিশনারদের সাথে পরিচিত হোন।',
      labs_h1: 'ল্যাবরেটরি ও স্টুডিও সুবিধাসমূহ',
      labs_lead: 'নলেজ টাওয়ার, বনমায়া এবং ডিআইইউ স্মার্ট সিটিতে ৩ডি অ্যানিমেশন, ভিএফএক্স, গেম/এআর-ভিআর, ভিজ্যুয়াল আর্টস এবং ফিল্ম স্টুডিওর ৭টি বিশেষায়িত ল্যাব।',
      showcase_h1: 'শিক্ষার্থী শোকেস ও পোর্টফোলিও গ্যালারি',
      showcase_lead: '৩ডি আর্ট, অ্যানিমেশন, গ্রাফিক ডিজাইন, ইউআই/ইউএক্স, গেম ডিজাইন, ফটোগ্রাফি এবং ফিল্ম ও ভিডিও ক্যাটাগরিতে নমুনা কাজ দেখুন।',
      events_h1: 'ইভেন্ট, কর্মশালা ও প্রদর্শনী',
      events_lead: 'বিভাগের কর্মশালা, সেমিনার, প্রদর্শনী এবং সৃজনশীল প্রতিযোগিতাসমূহ।',
      news_h1: 'সংবাদ ও বিভাগীয় আপডেট',
      news_lead: 'ডিআইইউ এমসিটি কমিউনিটির গল্প, সেমিনার এবং প্রদর্শনীর আপডেট।',
      notices_h1: 'বিভাগীয় নোটিশ বোর্ড',
      notices_lead: 'একাডেমিক, পরীক্ষা, ক্লাস রুটিন এবং ইভেন্ট নোটিশ খুঁজুন ও ফিল্টার করুন।',
      resources_h1: 'শিক্ষার্থী ও একাডেমিক রিসোর্স',
      resources_lead: 'ডিআইইউ স্টুডেন্ট পোর্টাল, বিএলসি, ডিজিটাল লাইব্রেরি এবং সৃজনশীল সফটওয়্যার রিসোর্স।',
      contact_h1: 'এমসিটি বিভাগে যোগাযোগ করুন',
      contact_lead: 'ড্যাফোডিল স্মার্ট সিটি, বিরুলিয়া, সাভার, ঢাকা-১২১৬ — মাল্টিমিডিয়া অ্যান্ড ক্রিয়েটিভ টেকনোলজি বিভাগ।',

      footer_desc: 'মাল্টিমিডিয়া অ্যান্ড ক্রিয়েটিভ টেকনোলজি বিভাগ (MCT), ফ্যাকাল্টি অব সায়েন্স অ্যান্ড ইনফরমেশন টেকনোলজি (FSIT), ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটি, বাংলাদেশ।',
      footer_quick: 'দ্রুত নেভিগেশন',
      footer_academic: 'একাডেমিক ও পোর্টাল',
      footer_contact: 'বিভাগীয় কার্যালয়',
      footer_rights: '© ২০২৬ মাল্টিমিডিয়া অ্যান্ড ক্রিয়েটিভ টেকনোলজি বিভাগ (MCT), ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটি। ওয়েব ইঞ্জিনিয়ারিং ল্যাব ফাইনাল প্রজেক্ট।',

      chat_btn: 'এমসিটি অ্যাসিস্ট্যান্ট',
      chat_subtitle: 'ডিআইইউ এমসিটি বিভাগীয় গাইড',
      chat_placeholder: 'এমসিটি প্রোগ্রাম, ল্যাব বা শিক্ষক সম্পর্কে জিজ্ঞাসা করুন...'
    }
  };

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'bn' ? 'bn' : 'en';
  }

  function applyLang(lang) {
    const pack = DICT[lang] || DICT.en;
    document.documentElement.setAttribute('lang', lang);
    localStorage.setItem(STORAGE_KEY, lang);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (pack[key] !== undefined) {
        el.textContent = pack[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (pack[key] !== undefined) {
        el.setAttribute('placeholder', pack[key]);
      }
    });

    document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
      btn.textContent = pack.lang_toggle;
      btn.setAttribute('aria-label', lang === 'en' ? 'Switch language to Bangla' : 'Switch language to English');
    });

    document.dispatchEvent(new CustomEvent('mct:langchange', { detail: { lang } }));
  }

  window.MCT_LANG = {
    get: getLang,
    t(key) {
      const lang = getLang();
      return (DICT[lang] && DICT[lang][key]) || DICT.en[key] || key;
    },
    toggle() {
      applyLang(getLang() === 'en' ? 'bn' : 'en');
    },
    apply() {
      applyLang(getLang());
    }
  };

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lang-toggle]');
    if (btn) window.MCT_LANG.toggle();
  });

  document.addEventListener('DOMContentLoaded', () => {
    applyLang(getLang());
  });
})();
