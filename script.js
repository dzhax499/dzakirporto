(() => {
  'use strict';

  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');

  function closeNavigation() {
    header?.classList.remove('nav-open');
    toggle?.setAttribute('aria-expanded', 'false');
  }

  toggle?.addEventListener('click', () => {
    const open = header.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', closeNavigation);
  });

  document.addEventListener('click', event => {
    if (header && !header.contains(event.target)) closeNavigation();
  });

  matchMedia('(min-width: 781px)').addEventListener('change', closeNavigation);

  let language = 'id';
  try {
    language = localStorage.getItem('lang') === 'en' ? 'en' : 'id';
  } catch {}

  const themeToggle = document.querySelector('#themeToggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function currentTheme() {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function syncThemeUI() {
    const isDark = currentTheme() === 'dark';
    if (themeMeta) themeMeta.setAttribute('content', isDark ? '#111110' : '#f3f2ee');
    if (!themeToggle) return;
    themeToggle.setAttribute('aria-pressed', String(isDark));
    const label = themeToggle.querySelector('.theme-label');
    if (label) {
      label.textContent = isDark
        ? (language === 'id' ? 'Terang' : 'Light')
        : (language === 'id' ? 'Gelap' : 'Dark');
    }
    themeToggle.setAttribute(
      'aria-label',
      isDark
        ? (language === 'id' ? 'Ganti ke tema terang' : 'Switch to light theme')
        : (language === 'id' ? 'Ganti ke tema gelap' : 'Switch to dark theme')
    );
  }

  themeToggle?.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {}
    syncThemeUI();
  });

  // Horizontal Vertical-Spine Accordion
  const stage = document.querySelector('#accordionStage');
  const panels = [...document.querySelectorAll('.accordion-panel')];
  const resetSpinesBtn = document.querySelector('#resetAllSpinesBtn');
  let activePanelName = null;

  function setActivePanel(panelName, options = {}) {
    if (!stage) return;
    const { updateHash = true, focusTrigger = false } = options;
    const targetPanel = panelName
      ? panels.find(panel => panel.dataset.panel === panelName)
      : null;

    activePanelName = targetPanel ? targetPanel.dataset.panel : null;
    stage.classList.toggle('has-active', Boolean(activePanelName));

    panels.forEach(panel => {
      const isOpen = panel.dataset.panel === activePanelName;
      panel.classList.toggle('is-open', isOpen);
      const trigger = panel.querySelector('.spine-trigger');
      const drawer = panel.querySelector('.panel-drawer');
      trigger?.setAttribute('aria-expanded', String(isOpen));
      if (drawer) {
        drawer.inert = !isOpen;
        if (isOpen) drawer.scrollTop = 0;
      }
    });

    document.querySelectorAll('.nav-menu a[data-panel-link]').forEach(link => {
      const current = link.dataset.panelLink === activePanelName;
      link.classList.toggle('is-current', current);
      if (current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });

    if (resetSpinesBtn) {
      resetSpinesBtn.hidden = !activePanelName;
    }

    if (updateHash) {
      const nextUrl = activePanelName
        ? `#${activePanelName}`
        : location.pathname + location.search;
      history.replaceState(null, '', nextUrl);
    }

    if (targetPanel && matchMedia('(max-width: 780px)').matches) {
      requestAnimationFrame(() => {
        targetPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    if (focusTrigger && targetPanel) {
      targetPanel.querySelector('.spine-trigger')?.focus({ preventScroll: true });
    }
  }

  if (stage) {
    const triggers = panels.map(p => p.querySelector('.spine-trigger')).filter(Boolean);

    panels.forEach((panel, index) => {
      const trigger = panel.querySelector('.spine-trigger');
      trigger?.addEventListener('click', () => {
        const next = activePanelName === panel.dataset.panel ? null : panel.dataset.panel;
        setActivePanel(next);
      });

      trigger?.addEventListener('keydown', event => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          event.preventDefault();
          triggers[(index + 1) % triggers.length]?.focus();
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          event.preventDefault();
          triggers[(index - 1 + triggers.length) % triggers.length]?.focus();
        }
      });
    });

    document.querySelectorAll('[data-panel-link]').forEach(link => {
      link.addEventListener('click', event => {
        const target = link.dataset.panelLink;
        if (!target) return;
        event.preventDefault();
        closeNavigation();
        const next = link.closest('.nav-menu') && activePanelName === target ? null : target;
        setActivePanel(next);
      });
    });

    document.querySelectorAll('[data-close-panel]').forEach(btn => {
      btn.addEventListener('click', () => {
        const current = activePanelName;
        setActivePanel(null);
        if (current) {
          const trigger = stage.querySelector(`.accordion-panel[data-panel="${current}"] .spine-trigger`);
          trigger?.focus({ preventScroll: true });
        }
      });
    });

    document.querySelectorAll('[data-reset-panels]').forEach(el => {
      el.addEventListener('click', event => {
        if (activePanelName) {
          event.preventDefault();
          setActivePanel(null);
        }
      });
    });

    resetSpinesBtn?.addEventListener('click', () => {
      setActivePanel(null);
      triggers[0]?.focus();
    });

    function syncFromHash() {
      const raw = location.hash.replace(/^#/, '');
      if (!raw || raw === 'main') return;
      if (raw === 'connect') {
        setActivePanel('contact', { updateHash: false });
        requestAnimationFrame(() => {
          document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        return;
      }
      if (panels.some(p => p.dataset.panel === raw)) {
        setActivePanel(raw, { updateHash: false });
      }
    }

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
  }

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (header?.classList.contains('nav-open')) {
      closeNavigation();
      toggle?.focus();
      return;
    }
    const openDialog = document.querySelector('dialog[open]');
    if (!openDialog && stage && activePanelName) {
      const previous = activePanelName;
      setActivePanel(null);
      stage.querySelector(`.accordion-panel[data-panel="${previous}"] .spine-trigger`)?.focus({ preventScroll: true });
    }
  });

  const cards = [...document.querySelectorAll('.project')];
  const categories = {
    sudoku: 'game',
    tetris: 'game',
    turnbase: 'game',
    sidora: 'web',
    bloxantara: 'game',
    ocr_wa: 'automation',
    cashflow_telegram: 'automation',
    notif_countmoney: 'automation',
    machine_monitoring: 'web'
  };

  cards.forEach(card => {
    const link = card.querySelector('.project-detail-link');
    if (!link) return;
    const id = new URL(link.href, location.href).searchParams.get('id');
    card.dataset.category = categories[id] || 'other';
  });

  const featuredGroup = document.querySelector('.projects-featured');
  const ledgerGroup = document.querySelector('.projects-ledger');
  const emptyState = document.querySelector('#projectsEmpty');
  const filterButtons = [...document.querySelectorAll('.filter-button')];

  function applyFilter(selectedFilter) {
    filterButtons.forEach(btn => {
      const active = btn.dataset.filter === selectedFilter;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    let visibleCount = 0;
    cards.forEach(card => {
      const match = selectedFilter === 'all' || card.dataset.category === selectedFilter;
      card.hidden = !match;
      if (match) visibleCount += 1;
    });

    if (featuredGroup) {
      const hasFeatured = [...featuredGroup.querySelectorAll('.project')].some(c => !c.hidden);
      featuredGroup.hidden = !hasFeatured;
    }
    if (ledgerGroup) {
      const hasLedger = [...ledgerGroup.querySelectorAll('.project')].some(c => !c.hidden);
      ledgerGroup.hidden = !hasLedger;
    }
    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  }

  filterButtons.forEach(button => {
    button.addEventListener('click', () => applyFilter(button.dataset.filter));
  });

  document.querySelector('#resetFiltersBtn')?.addEventListener('click', () => {
    applyFilter('all');
    filterButtons[0]?.focus();
  });

  const modal = document.querySelector('#projectModal');
  let selectedCard = null;
  let previewTrigger = null;

  function populatePreview(card) {
    if (!modal || !card) return;
    const titleText = card.querySelector('h3')?.textContent || '';
    modal.querySelector('.project-modal-title').textContent = titleText;
    modal.querySelector('.project-modal-desc').textContent = card.querySelector('p')?.textContent || '';
    modal.querySelector('.project-modal-tech').replaceChildren(
      ...[...card.querySelectorAll('.tech-tag')].map(tag => tag.cloneNode(true))
    );
    const image = modal.querySelector('.project-modal-thumb');
    const thumbnail = card.querySelector('.project-thumb');
    if (image && thumbnail) {
      image.src = thumbnail.dataset.image || thumbnail.src;
      image.alt = titleText;
      const w = thumbnail.getAttribute('width');
      const h = thumbnail.getAttribute('height');
      if (w && h) {
        image.setAttribute('width', w);
        image.setAttribute('height', h);
      }
      image.onerror = () => {
        image.onerror = null;
        image.src = 'img/project-placeholder.svg';
      };
    }
    const detailLink = card.querySelector('.project-detail-link');
    if (detailLink) {
      modal.querySelector('.project-modal-link').href = detailLink.href;
    }
  }

  cards.forEach(card => {
    const previewBtn = card.querySelector('.project-preview-btn');
    if (!previewBtn) return;
    previewBtn.addEventListener('click', () => {
      selectedCard = card;
      previewTrigger = previewBtn;
      populatePreview(card);
      modal?.showModal();
    });
  });

  modal?.querySelector('.project-modal-close')?.addEventListener('click', () => modal.close());
  modal?.addEventListener('click', event => {
    const rect = modal.getBoundingClientRect();
    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (event.target === modal && outside) modal.close();
  });
  modal?.addEventListener('close', () => previewTrigger?.focus({ preventScroll: true }));

  function applyLanguage() {
    document.documentElement.lang = language;
    document.querySelectorAll('[data-id][data-en]').forEach(element => {
      const text = element.dataset[language];
      if (element.matches('input, textarea')) element.placeholder = text;
      else element.textContent = text;
    });

    document.querySelectorAll('.lang-opt').forEach(button => {
      const active = button.dataset.lang === language;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    cards.forEach(card => {
      const title = card.querySelector('h3')?.textContent || '';
      const previewBtn = card.querySelector('.project-preview-btn');
      previewBtn?.setAttribute(
        'aria-label',
        (language === 'id' ? 'Pratinjau gambar: ' : 'Preview image: ') + title
      );
      const statusEl = card.querySelector('.project-status');
      if (statusEl) {
        statusEl.textContent = card.dataset.workType === 'client'
          ? (language === 'id' ? 'Proyek Client' : 'Client Project')
          : card.dataset.workType === 'working'
          ? (language === 'id' ? 'Sedang dikerjakan' : 'In progress')
          : (language === 'id' ? 'Selesai' : 'Completed');
      }
    });

    syncThemeUI();
    if (modal?.open && selectedCard) populatePreview(selectedCard);
    document.dispatchEvent(new CustomEvent('langChanged', { detail: language }));
  }

  document.querySelectorAll('.lang-opt').forEach(button => {
    button.addEventListener('click', () => {
      language = button.dataset.lang;
      try {
        localStorage.setItem('lang', language);
      } catch {}
      applyLanguage();
    });
  });

  applyLanguage();

  document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      const recipient = link.getAttribute('href').replace('mailto:', '');
      const subject = language === 'en'
        ? 'Project Inquiry via Dzakir Tsabit Portfolio'
        : 'Diskusi Proyek dari Portofolio Dzakir Tsabit';
      const body = language === 'en'
        ? 'Hi Dzakir,\n\nI visited your portfolio and would like to discuss:\n\nName:\nProject or topic:\nTimeline:\n\nThank you.'
        : 'Halo Dzakir,\n\nSaya melihat portofolio Anda dan ingin berdiskusi mengenai:\n\nNama:\nKebutuhan atau proyek:\nTimeline:\n\nTerima kasih.';
      const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(gmailCompose, '_blank', 'noopener,noreferrer');
    });
  });
})();
