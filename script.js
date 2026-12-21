/* ==========================================================================
   Paulinho Dev — Portfolio Script
   Zero-dependency vanilla ES6+ JavaScript
   ========================================================================== */

(() => {
  'use strict';

  /**
   * Configuração de contacto.
   * - email: preencha para ativar botão de email direto e opção mailto.
   * - formEndpoint: URL de um endpoint POST (ex.: Formspree, Web3Forms ou Supabase Edge Function).
   */
  const CONTACT_CONFIG = {
    email: '',
    formEndpoint: '',
    githubUrl: 'https://github.com/Paulinho-Fortunato',
  };

  /**
   * Projetos reais verificados do GitHub de Paulinho-Fortunato.
   */
  const PROJECTS = [
    {
      id: 'angostudy',
      title: 'AngoStudy',
      year: '2026',
      category: 'web',
      categoryLabel: 'Web & React',
      artClass: 'art-emerald',
      mockLabel: 'local-first study',
      summary:
        'Aplicação de estudo local-first com tutor IA em streaming, leitura de documentos, flashcards, quizzes e modo foco.',
      highlights: [
        'Todos os dados ficam guardados localmente no navegador do utilizador.',
        'Tutor IA com respostas em streaming, flashcards e quizzes integrados.',
        'Construída com React 19, TanStack Router/Start, Vite, Tailwind CSS e Bun.',
      ],
      tags: ['TypeScript', 'React 19', 'TanStack Router', 'Tailwind CSS', 'Vite'],
      liveUrl: 'https://studnest-fawn.vercel.app',
      repoUrl: 'https://github.com/Paulinho-Fortunato/pocket-data-nest',
    },
    {
      id: 'cv-2090',
      title: 'CV 2090',
      year: '2026',
      category: 'web',
      categoryLabel: 'Web & React',
      artClass: 'art-cyan',
      mockLabel: 'cv builder · pdf',
      summary:
        'Construtor de currículo profissional com múltiplos templates, pré-visualização ao vivo, exportação em PDF e análise ATS.',
      highlights: [
        'Pré-visualização instantânea durante a edição de secções e ordenação drag-and-drop.',
        'Geração de currículo em PDF diretamente no navegador com suporte a QR Code.',
        'Desenvolvido com React, TypeScript, Tailwind CSS, Zustand e Zod.',
      ],
      tags: ['TypeScript', 'React', 'Tailwind CSS', 'Zustand', 'PDF'],
      liveUrl: 'https://cv-2090.vercel.app',
      repoUrl: 'https://github.com/Paulinho-Fortunato/cv-2090',
    },
    {
      id: 'angomovie',
      title: 'AngoMovie',
      year: '2026',
      category: 'web',
      categoryLabel: 'Web & React',
      artClass: 'art-crimson',
      mockLabel: 'streaming web',
      summary:
        'Plataforma web de streaming focada em desempenho, acessibilidade, modo de dados reduzidos e boas práticas OWASP.',
      highlights: [
        'Projetada para ligações e dispositivos modestos, com modo de Dados Reduzidos.',
        'Animações com Framer Motion e fallback automático para prefers-reduced-motion.',
        'Arquitetura com foco em segurança (OWASP Top 10) e testes com Playwright.',
      ],
      tags: ['TypeScript', 'React 19', 'Tailwind CSS', 'Framer Motion'],
      liveUrl: 'https://angomovie.vercel.app',
      repoUrl: 'https://github.com/Paulinho-Fortunato/ANGOMOVIE',
    },
    {
      id: 'mirevia',
      title: 'Mirevia',
      year: '2026',
      category: 'mobile',
      categoryLabel: 'Mobile',
      artClass: 'art-violet',
      mockLabel: 'android · compose',
      summary:
        'Aplicação Android nativa para descobrir filmes e séries via API TMDB e organizar biblioteca local com favoritos e histórico.',
      highlights: [
        'Interface moderna em Jetpack Compose com arquitetura MVVM e persistência em Room.',
        'Pesquisa com debounce, filtros por género/ano/idioma e detalhes com elenco e temporadas.',
        'Cobertura inicial de testes unitários JVM e player com consentimento versionado.',
      ],
      tags: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Room', 'TMDB'],
      liveUrl: '',
      repoUrl: 'https://github.com/Paulinho-Fortunato/Mirevia-app',
    },
    {
      id: 'cinehub',
      title: 'CineHub',
      year: '2026',
      category: 'fullstack',
      categoryLabel: 'Full-Stack & JS',
      artClass: 'art-amber',
      mockLabel: 'pwa · vanilla js',
      summary:
        'Catálogo independente de filmes e séries com dados do TMDB e suporte PWA, feito sem frameworks nem passo de build.',
      highlights: [
        'Leve e direto ao ponto: HTML5, CSS3 e JavaScript puro com Service Worker.',
        'Manifest PWA para experiência semelhante a app no telemóvel.',
        'Documentação clara sobre gestão segura de tokens de API.',
      ],
      tags: ['JavaScript', 'HTML5', 'CSS3', 'PWA', 'TMDB'],
      liveUrl: 'https://cinehub-alpha-ten.vercel.app',
      repoUrl: 'https://github.com/Paulinho-Fortunato/CineHub',
    },
    {
      id: 'gameva-center',
      title: 'GAMEVA Center',
      year: '2026',
      category: 'web',
      categoryLabel: 'Web & React',
      artClass: 'art-teal',
      mockLabel: 'landing · hono',
      summary:
        'Website institucional para empresa de tecnologia gamer e suporte técnico especializado em Angola.',
      highlights: [
        'Apresentação clara de serviços gamer, vendas e atendimento via WhatsApp.',
        'Prerender estático para carregamento rápido e melhor indexação SEO.',
        'Construído com React, TypeScript, Hono e Vite.',
      ],
      tags: ['React', 'TypeScript', 'Hono', 'Vite', 'CSS'],
      liveUrl: 'https://gameva-center.vercel.app',
      repoUrl: 'https://github.com/Paulinho-Fortunato/gameva-center',
    },
    {
      id: 'prazer-burguer',
      title: 'Prazer Burguer',
      year: '2026',
      category: 'fullstack',
      categoryLabel: 'Full-Stack & JS',
      artClass: 'art-amber',
      mockLabel: 'flask · mongodb',
      summary:
        'Aplicação web de encomendas com cardápio digital, carrinho, checkout, rastreamento de pedidos e painel admin.',
      highlights: [
        'Back-end em Python/Flask com MongoDB, validação de formulários e rate limiting.',
        'Sanitização de entrada com Bleach, proteção CSRF e headers de segurança.',
        'Fluxo completo do utilizador: conta, carrinho, checkout e acompanhamento do pedido.',
      ],
      tags: ['Python', 'Flask', 'MongoDB', 'HTML/CSS'],
      liveUrl: 'https://prazer-burguer.vercel.app',
      repoUrl: 'https://github.com/Paulinho-Fortunato/PRAZER-BURGUER',
    },
    {
      id: 'memora-study',
      title: 'MEMORA Study',
      year: '2026',
      category: 'mobile',
      categoryLabel: 'Mobile',
      artClass: 'art-emerald',
      mockLabel: 'expo · offline',
      summary:
        'App mobile offline-first de aprendizagem com repetição espaçada, recuperação ativa, método Feynman e timer Pomodoro.',
      highlights: [
        'Desenvolvido com React Native (Expo), TypeScript e armazenamento local SQLite.',
        'Gestão de estado previsível com Redux Toolkit e notificações locais.',
        'Design system limpo e focado em privacidade total no dispositivo.',
      ],
      tags: ['TypeScript', 'React Native', 'Expo', 'SQLite', 'Redux'],
      liveUrl: '',
      repoUrl: 'https://github.com/Paulinho-Fortunato/MEMORA-STUDY',
    },
    {
      id: 'pix-qr',
      title: 'PIX QR',
      year: '2025',
      category: 'fullstack',
      categoryLabel: 'Full-Stack & JS',
      artClass: 'art-cyan',
      mockLabel: 'qr generator',
      summary:
        'Gerador e leitor de códigos QR diretamente pela webcam, com personalização de cores, tema claro/escuro e download PNG.',
      highlights: [
        'Geração instantânea de QR Codes para links, texto e contactos com QRCode.js.',
        'Leitura de QR Codes em tempo real pela câmara usando jsQR.',
        'Interface responsiva simples e acessível com modo claro e escuro.',
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'jsQR', 'QRCode.js'],
      liveUrl: '',
      repoUrl: 'https://github.com/Paulinho-Fortunato/QR-CRIADOR',
    },
  ];

  // Utilitário seguro para criar elementos
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function normalizeText(value) {
    return String(value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function createSvgIcon(paths, size = 15, filled = false) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    if (filled) {
      svg.setAttribute('fill', 'currentColor');
    } else {
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
    }
    paths.forEach(({ tag, attrs }) => {
      const shape = document.createElementNS('http://www.w3.org/2000/svg', tag);
      Object.entries(attrs).forEach(([k, v]) => shape.setAttribute(k, String(v)));
      svg.appendChild(shape);
    });
    return svg;
  }

  const ICONS = {
    external: () =>
      createSvgIcon([
        { tag: 'line', attrs: { x1: 7, y1: 17, x2: 17, y2: 7 } },
        { tag: 'polyline', attrs: { points: '7 7 17 7 17 17' } },
      ]),
    github: () =>
      createSvgIcon(
        [
          {
            tag: 'path',
            attrs: {
              d: 'M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z',
            },
          },
        ],
        15,
        true
      ),
  };

  // ========================================================================
  // Toast Helper
  // ========================================================================
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  async function copyToClipboard(text, successMsg = 'Copiado para a área de transferência!') {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.focus();
        temp.select();
        document.execCommand('copy');
        temp.remove();
      }
      showToast(successMsg);
      return true;
    } catch {
      showToast('Não foi possível copiar automaticamente.');
      return false;
    }
  }

  // ========================================================================
  // Theme Toggle
  // ========================================================================
  const themeToggle = document.getElementById('theme-toggle');
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    const valid = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', valid);
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', valid === 'light' ? '#f4f7f5' : '#070b0a');
    }
    if (themeToggle) {
      themeToggle.setAttribute(
        'aria-label',
        valid === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'
      );
    }
    try {
      localStorage.setItem('pd-theme', valid);
    } catch {
      // ignora erro de storage bloqueado
    }
  }

  applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'light' ? 'dark' : 'light';
      applyTheme(next);
      showToast(next === 'light' ? 'Tema claro ativado' : 'Tema escuro ativado');
    });
  }

  // ========================================================================
  // Mobile Navigation
  // ========================================================================
  const menuToggle = document.getElementById('menu-toggle');
  const siteNav = document.querySelector('.site-nav');

  function setMenuOpen(open) {
    if (!menuToggle || !siteNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    siteNav.classList.toggle('is-open', open);
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    siteNav.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('click', (event) => {
      if (!siteNav.classList.contains('is-open')) return;
      if (!siteNav.contains(event.target) && !menuToggle.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && siteNav.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });
  }

  // ========================================================================
  // Scroll Spy (Active Nav Link) & Reveal Animations
  // ========================================================================
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const observedSections = navLinks
    .map((link) => {
      const href = link.getAttribute('href');
      return href && href.startsWith('#') ? document.querySelector(href) : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    observedSections.forEach((section) => spyObserver.observe(section));
  }

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function observeReveals(root = document) {
    const items = root.querySelectorAll('.reveal:not(.is-visible)');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((item) => revealObserver.observe(item));
  }

  observeReveals();

  // ========================================================================
  // Ambient Background Canvas (Calm particles + optional Matrix rain mode)
  // ========================================================================
  const canvas = document.getElementById('bg-canvas');
  const rainToggle = document.getElementById('rain-toggle');
  let rainMode = false;

  try {
    rainMode = localStorage.getItem('pd-rain') === 'true';
  } catch {
    rainMode = false;
  }

  function updateRainButton() {
    if (!rainToggle) return;
    rainToggle.setAttribute('aria-pressed', String(rainMode));
    rainToggle.setAttribute(
      'title',
      rainMode ? 'Desativar chuva de código' : 'Ativar chuva de código (Matrix)'
    );
  }
  updateRainButton();

  let bgController = null;

  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      let width = 0;
      let height = 0;
      let rafId = null;
      let particles = [];
      let columns = [];
      let lastRainTick = 0;
      const glyphs = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ{}[]<>/*+$';
      const colSize = 18;

      function setupScene() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Particles for calm mode
        const count = Math.min(Math.floor((width * height) / 28000), 46);
        particles = Array.from({ length: Math.max(count, 16) }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          r: 1 + Math.random() * 1.4,
        }));

        // Columns for Matrix rain mode
        const colCount = Math.ceil(width / colSize);
        columns = Array.from({ length: colCount }, () => Math.random() * (height / colSize));
      }

      function getAccentRgb() {
        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        return isLight ? '4, 120, 87' : '0, 229, 136';
      }

      function drawCalm() {
        const rgb = getAccentRgb();
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          ctx.fillStyle = `rgba(${rgb}, 0.55)`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();

          for (let j = i + 1; j < particles.length; j += 1) {
            const q = particles[j];
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 15000) {
              const alpha = (1 - distSq / 15000) * 0.14;
              ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          }
        }
      }

      function drawRain(timestamp) {
        if (timestamp - lastRainTick < 58) return;
        lastRainTick = timestamp;

        const isLight = document.documentElement.getAttribute('data-theme') === 'light';
        const rgb = getAccentRgb();
        ctx.fillStyle = isLight ? 'rgba(244, 247, 245, 0.12)' : 'rgba(7, 11, 10, 0.11)';
        ctx.fillRect(0, 0, width, height);

        ctx.fillStyle = `rgba(${rgb}, ${isLight ? 0.48 : 0.65})`;
        ctx.font = '13px "JetBrains Mono", monospace';

        for (let i = 0; i < columns.length; i += 1) {
          const char = glyphs[Math.floor(Math.random() * glyphs.length)];
          ctx.fillText(char, i * colSize, columns[i] * colSize);
          if (columns[i] * colSize > height && Math.random() > 0.975) {
            columns[i] = 0;
          }
          columns[i] += 1;
        }
      }

      function loop(timestamp) {
        if (rainMode) {
          drawRain(timestamp);
        } else {
          drawCalm();
        }
        rafId = window.requestAnimationFrame(loop);
      }

      function start() {
        if (rafId !== null) return;
        rafId = window.requestAnimationFrame(loop);
      }

      function stop() {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      }

      setupScene();
      start();

      let resizeTimer = null;
      window.addEventListener('resize', () => {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(setupScene, 180);
      });

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) stop();
        else start();
      });

      bgController = {
        clear: () => ctx.clearRect(0, 0, width, height),
      };
    }
  }

  function setRainMode(next) {
    rainMode = Boolean(next);
    updateRainButton();
    if (bgController) bgController.clear();
    try {
      localStorage.setItem('pd-rain', String(rainMode));
    } catch {
      // ignora
    }
    if (prefersReducedMotion && rainMode) {
      showToast('Movimento reduzido ativo no sistema.');
      return;
    }
    showToast(rainMode ? 'Chuva de código ativada' : 'Modo ambiente suave ativado');
  }

  if (rainToggle) {
    rainToggle.addEventListener('click', () => setRainMode(!rainMode));
  }

  // ========================================================================
  // Hero Window Tabs & Interactive Terminal
  // ========================================================================
  const tabCode = document.getElementById('tab-code');
  const tabTerminal = document.getElementById('tab-terminal');
  const panelCode = document.getElementById('panel-code');
  const panelTerminal = document.getElementById('panel-terminal');
  const jumpToTerminal = document.getElementById('jump-to-terminal');
  const terminalOutput = document.getElementById('terminal-output');
  const terminalForm = document.getElementById('terminal-form');
  const terminalInput = document.getElementById('terminal-input');

  let terminalBooted = false;
  const cmdHistory = [];
  let historyIndex = -1;

  function appendTermLine(text, className = 'term-res') {
    if (!terminalOutput) return;
    const line = el('div', `term-line ${className}`, text);
    terminalOutput.appendChild(line);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  function appendTermCommand(cmd) {
    if (!terminalOutput) return;
    const line = el('div', 'term-line term-cmd');
    line.appendChild(el('span', 'term-prompt-tag', 'paulinho@dev:~$'));
    line.appendChild(document.createTextNode(cmd));
    terminalOutput.appendChild(line);
  }

  function bootTerminal() {
    if (terminalBooted || !terminalOutput) return;
    terminalBooted = true;
    appendTermLine('Bem-vindo ao terminal interativo de Paulinho Dev.', 'term-res-accent');
    appendTermLine("Escreve 'help' para ver os comandos disponíveis.");
  }

  function switchHeroTab(tab) {
    const showTerminal = tab === 'terminal';
    if (tabCode) {
      tabCode.classList.toggle('active', !showTerminal);
      tabCode.setAttribute('aria-selected', String(!showTerminal));
    }
    if (tabTerminal) {
      tabTerminal.classList.toggle('active', showTerminal);
      tabTerminal.setAttribute('aria-selected', String(showTerminal));
    }
    if (panelCode) panelCode.hidden = showTerminal;
    if (panelTerminal) panelTerminal.hidden = !showTerminal;
    if (showTerminal) {
      bootTerminal();
      if (terminalInput) window.setTimeout(() => terminalInput.focus(), 50);
    }
  }

  if (tabCode && tabTerminal) {
    tabCode.addEventListener('click', () => switchHeroTab('code'));
    tabTerminal.addEventListener('click', () => switchHeroTab('terminal'));
  }
  if (jumpToTerminal) {
    jumpToTerminal.addEventListener('click', () => switchHeroTab('terminal'));
  }

  function runTerminalCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;
    cmdHistory.push(cmd);
    historyIndex = cmdHistory.length;
    appendTermCommand(cmd);

    const lower = cmd.toLowerCase();
    switch (lower) {
      case 'help':
        appendTermLine(
          [
            'Comandos disponíveis:',
            '  sobre     — resumo rápido sobre mim',
            '  stack     — principais tecnologias',
            '  projetos  — projetos em destaque',
            '  contacto  — como falar comigo',
            '  rain      — alterna chuva de código Matrix',
            '  tema      — alterna tema claro/escuro',
            '  clear     — limpa o terminal',
          ].join('\n')
        );
        break;
      case 'sobre':
        appendTermLine(
          'Paulinho Fortunato · Luanda, Angola\nDesenvolvedor Front-End focado em interfaces modernas, performance, acessibilidade e apps web local-first.'
        );
        break;
      case 'stack':
        appendTermLine(
          'Front-End : HTML5, CSS3, JS, TypeScript, React 19, Tailwind\nMobile    : Kotlin, Jetpack Compose, React Native (Expo)\nBack-End  : Python, Flask, MongoDB, Hono\nFerramentas: Vite, Git, GitHub, Vercel'
        );
        break;
      case 'projetos':
        appendTermLine(
          PROJECTS.slice(0, 6)
            .map((p) => `• ${p.title} (${p.categoryLabel})`)
            .join('\n') + '\n→ Ver todos na secção #projetos.'
        );
        break;
      case 'contacto':
        appendTermLine(
          `GitHub: ${CONTACT_CONFIG.githubUrl}\nLocal : Luanda, Angola\nOu usa o formulário na secção #contacto.`
        );
        break;
      case 'rain':
        setRainMode(!rainMode);
        appendTermLine(
          rainMode ? 'Efeito Matrix ativado.' : 'Efeito Matrix desativado.',
          'term-res-accent'
        );
        break;
      case 'tema': {
        const next =
          document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        applyTheme(next);
        appendTermLine(`Tema alterado para: ${next}.`, 'term-res-accent');
        break;
      }
      case 'clear':
        if (terminalOutput) terminalOutput.innerHTML = '';
        break;
      default:
        appendTermLine(`Comando não encontrado: "${cmd}". Escreve 'help' para ajuda.`);
    }
  }

  if (terminalForm && terminalInput) {
    terminalForm.addEventListener('submit', (event) => {
      event.preventDefault();
      runTerminalCommand(terminalInput.value);
      terminalInput.value = '';
    });

    terminalInput.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowUp' && cmdHistory.length > 0) {
        event.preventDefault();
        historyIndex = Math.max(0, historyIndex - 1);
        terminalInput.value = cmdHistory[historyIndex] || '';
      } else if (event.key === 'ArrowDown' && cmdHistory.length > 0) {
        event.preventDefault();
        historyIndex = Math.min(cmdHistory.length, historyIndex + 1);
        terminalInput.value = cmdHistory[historyIndex] || '';
      }
    });
  }

  document.querySelectorAll('.cmd-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) runTerminalCommand(cmd);
    });
  });

  // ========================================================================
  // Projects Rendering, Filtering, Search & Accessible Detail Modal
  // ========================================================================
  const projectsGrid = document.getElementById('projects-grid');
  const projectsCount = document.getElementById('projects-count');
  const projectsEmpty = document.getElementById('projects-empty');
  const searchInput = document.getElementById('project-search');
  const resetFiltersBtn = document.getElementById('reset-filters');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));

  let activeFilter = 'todos';
  let searchQuery = '';

  function buildMockVisual(project) {
    const mock = el('div', 'mock-frame');
    const row1 = el('div', 'mock-row');
    row1.appendChild(el('span', 'mock-bar mock-bar-short'));
    row1.appendChild(el('span', 'mock-pill'));
    mock.appendChild(row1);
    mock.appendChild(el('div', 'mock-bar mock-bar-med'));

    const grid = el('div', 'mock-grid');
    grid.appendChild(el('span', 'mock-tile mock-tile-accent'));
    grid.appendChild(el('span', 'mock-tile'));
    grid.appendChild(el('span', 'mock-tile'));
    mock.appendChild(grid);
    mock.appendChild(el('span', 'mock-label', project.mockLabel));
    return mock;
  }

  function renderProjectCard(project) {
    const card = el('article', 'project-card reveal');

    // Preview button/banner
    const preview = el('button', `project-preview ${project.artClass}`);
    preview.type = 'button';
    preview.setAttribute('aria-label', `Ver detalhes do projeto ${project.title}`);
    preview.addEventListener('click', () => openProjectModal(project, preview));

    const badge = el('span', `project-preview-badge${project.liveUrl ? ' is-live' : ''}`);
    if (project.liveUrl) badge.appendChild(el('span', 'badge-dot'));
    badge.appendChild(document.createTextNode(project.liveUrl ? 'Online' : 'Open Source'));
    preview.appendChild(badge);
    preview.appendChild(el('span', 'project-preview-cat', project.categoryLabel));
    preview.appendChild(buildMockVisual(project));
    card.appendChild(preview);

    // Content
    const content = el('div', 'project-content');
    const titleEl = el('h3', 'project-title');
    titleEl.appendChild(el('span', '', project.title));
    titleEl.appendChild(el('span', 'project-year', project.year));
    content.appendChild(titleEl);

    content.appendChild(el('p', 'project-desc', project.summary));

    const tagsUl = el('ul', 'project-tags');
    project.tags.slice(0, 4).forEach((tag) => {
      tagsUl.appendChild(el('li', 'project-tag', tag));
    });
    content.appendChild(tagsUl);

    const actions = el('div', 'project-actions');
    if (project.liveUrl) {
      const liveLink = el('a', 'project-link project-link-primary');
      liveLink.href = project.liveUrl;
      liveLink.target = '_blank';
      liveLink.rel = 'noopener noreferrer';
      liveLink.appendChild(el('span', '', 'Ver Demo'));
      liveLink.appendChild(ICONS.external());
      actions.appendChild(liveLink);
    }

    const repoLink = el('a', 'project-link project-link-secondary');
    repoLink.href = project.repoUrl;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.appendChild(ICONS.github());
    repoLink.appendChild(el('span', '', 'Código'));
    actions.appendChild(repoLink);

    const detailBtn = el('button', 'project-link project-link-detail', 'Detalhes');
    detailBtn.type = 'button';
    detailBtn.addEventListener('click', () => openProjectModal(project, detailBtn));
    actions.appendChild(detailBtn);

    content.appendChild(actions);
    card.appendChild(content);
    return card;
  }

  function renderProjects() {
    if (!projectsGrid) return;
    const normQuery = normalizeText(searchQuery);

    const filtered = PROJECTS.filter((project) => {
      const matchCat = activeFilter === 'todos' || project.category === activeFilter;
      if (!matchCat) return false;
      if (!normQuery) return true;
      const haystack = normalizeText(
        [project.title, project.summary, project.categoryLabel, project.tags.join(' ')].join(' ')
      );
      return haystack.includes(normQuery);
    });

    projectsGrid.innerHTML = '';
    filtered.forEach((project) => {
      projectsGrid.appendChild(renderProjectCard(project));
    });

    if (projectsEmpty) projectsEmpty.hidden = filtered.length > 0;
    if (projectsCount) {
      projectsCount.textContent =
        filtered.length === 1
          ? 'A mostrar 1 projeto'
          : `A mostrar ${filtered.length} de ${PROJECTS.length} projetos`;
    }

    observeReveals(projectsGrid);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-filter') || 'todos';
      filterButtons.forEach((other) => {
        const isCurrent = other === btn;
        other.classList.toggle('active', isCurrent);
        other.setAttribute('aria-pressed', String(isCurrent));
      });
      renderProjects();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      renderProjects();
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      activeFilter = 'todos';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      filterButtons.forEach((btn) => {
        const isAll = btn.getAttribute('data-filter') === 'todos';
        btn.classList.toggle('active', isAll);
        btn.setAttribute('aria-pressed', String(isAll));
      });
      renderProjects();
    });
  }

  // Modal logic
  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  let lastFocusedElement = null;

  function openProjectModal(project, trigger) {
    if (!modal || !modalBody) return;
    lastFocusedElement = trigger || document.activeElement;
    modalBody.innerHTML = '';

    const hero = el('div', `modal-hero ${project.artClass}`);
    hero.appendChild(buildMockVisual(project));
    modalBody.appendChild(hero);

    const content = el('div', 'modal-content');
    content.appendChild(
      el('p', 'modal-eyebrow', `${project.categoryLabel} · ${project.year}`)
    );
    const title = el('h3', 'modal-title', project.title);
    title.id = 'modal-title';
    content.appendChild(title);
    content.appendChild(el('p', 'modal-summary', project.summary));

    content.appendChild(el('h4', 'modal-subtitle', 'Destaques'));
    const ul = el('ul', 'modal-highlights');
    project.highlights.forEach((item) => ul.appendChild(el('li', '', item)));
    content.appendChild(ul);

    content.appendChild(el('h4', 'modal-subtitle', 'Tecnologias'));
    const tags = el('ul', 'project-tags');
    project.tags.forEach((t) => tags.appendChild(el('li', 'project-tag', t)));
    content.appendChild(tags);

    const actions = el('div', 'modal-actions');
    if (project.liveUrl) {
      const live = el('a', 'btn btn-primary btn-sm');
      live.href = project.liveUrl;
      live.target = '_blank';
      live.rel = 'noopener noreferrer';
      live.appendChild(el('span', '', 'Abrir Demo'));
      live.appendChild(ICONS.external());
      actions.appendChild(live);
    }

    const repo = el('a', 'btn btn-secondary btn-sm');
    repo.href = project.repoUrl;
    repo.target = '_blank';
    repo.rel = 'noopener noreferrer';
    repo.appendChild(ICONS.github());
    repo.appendChild(el('span', '', 'Ver repositório'));
    actions.appendChild(repo);

    content.appendChild(actions);
    modalBody.appendChild(content);

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target && event.target.getAttribute('data-close-modal') === 'true') {
        closeProjectModal();
      }
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) {
      closeProjectModal();
    }
  });

  renderProjects();

  // ========================================================================
  // Copy Buttons & Direct Email Configuration
  // ========================================================================
  document.querySelectorAll('.copy-btn[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      if (!value) return;
      const ok = await copyToClipboard(value, 'Link copiado!');
      if (ok) {
        const original = btn.textContent;
        btn.textContent = 'Copiado ✓';
        window.setTimeout(() => {
          btn.textContent = original;
        }, 1800);
      }
    });
  });

  const emailBox = document.getElementById('email-link-box');
  const emailLink = document.getElementById('direct-email-link');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const formModeHint = document.getElementById('form-mode-hint');
  const submitBtn = document.getElementById('submit-btn');

  if (CONTACT_CONFIG.email && emailBox && emailLink) {
    emailLink.textContent = CONTACT_CONFIG.email;
    emailLink.href = `mailto:${CONTACT_CONFIG.email}`;
    emailBox.hidden = false;
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', () =>
        copyToClipboard(CONTACT_CONFIG.email, 'Email copiado!')
      );
    }
  }

  if (CONTACT_CONFIG.formEndpoint && submitBtn && formModeHint) {
    const labelSpan = submitBtn.querySelector('span');
    if (labelSpan) labelSpan.textContent = 'Enviar mensagem';
    formModeHint.textContent = 'A sua mensagem será enviada diretamente pelo servidor.';
  } else if (CONTACT_CONFIG.email && submitBtn && formModeHint) {
    const labelSpan = submitBtn.querySelector('span');
    if (labelSpan) labelSpan.textContent = 'Preparar email';
    formModeHint.textContent = 'Abre o seu cliente de email ou permite copiar a mensagem pronta.';
  }

  // ========================================================================
  // Contact Form Validation & Submission (no broken Firebase dependency)
  // ========================================================================
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const nomeInput = document.getElementById('nome');
  const emailInput = document.getElementById('email');
  const assuntoInput = document.getElementById('assunto');
  const mensagemInput = document.getElementById('mensagem');

  function setFieldError(input, errorId, message) {
    const errEl = document.getElementById(errorId);
    if (input) input.classList.toggle('is-invalid', Boolean(message));
    if (errEl) errEl.textContent = message || '';
  }

  function validateForm() {
    let valid = true;
    const nome = nomeInput ? nomeInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const mensagem = mensagemInput ? mensagemInput.value.trim() : '';

    if (nome.length < 2) {
      setFieldError(nomeInput, 'error-nome', 'Indique o seu nome (mínimo 2 caracteres).');
      valid = false;
    } else {
      setFieldError(nomeInput, 'error-nome', '');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email)) {
      setFieldError(emailInput, 'error-email', 'Indique um endereço de email válido.');
      valid = false;
    } else {
      setFieldError(emailInput, 'error-email', '');
    }

    if (mensagem.length < 10) {
      setFieldError(
        mensagemInput,
        'error-mensagem',
        'Escreva uma mensagem com pelo menos 10 caracteres.'
      );
      valid = false;
    } else {
      setFieldError(mensagemInput, 'error-mensagem', '');
    }

    return valid;
  }

  [
    [nomeInput, 'error-nome'],
    [emailInput, 'error-email'],
    [mensagemInput, 'error-mensagem'],
  ].forEach(([input, errId]) => {
    if (!input) return;
    input.addEventListener('input', () => {
      if (input.classList.contains('is-invalid')) {
        setFieldError(input, errId, '');
      }
    });
  });

  function showFormStatus(title, message, options = {}) {
    if (!formStatus) return;
    formStatus.innerHTML = '';
    formStatus.classList.toggle('is-error', Boolean(options.isError));
    formStatus.appendChild(el('p', 'form-status-title', title));
    if (message) formStatus.appendChild(el('p', '', message));
    if (options.preview) {
      formStatus.appendChild(el('pre', 'form-status-preview', options.preview));
    }
    if (options.actions && options.actions.length > 0) {
      const actionRow = el('div', 'form-status-actions');
      options.actions.forEach((act) => actionRow.appendChild(act));
      formStatus.appendChild(actionRow);
    }
    formStatus.hidden = false;
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!validateForm()) return;

      const payload = {
        nome: nomeInput.value.trim(),
        email: emailInput.value.trim(),
        assunto: assuntoInput ? assuntoInput.value : 'Contacto pelo portfólio',
        mensagem: mensagemInput.value.trim(),
      };

      // Modo 1: Endpoint configurado (ex.: Formspree / Supabase Edge Function)
      if (CONTACT_CONFIG.formEndpoint) {
        if (submitBtn) submitBtn.disabled = true;
        try {
          const response = await fetch(CONTACT_CONFIG.formEndpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify(payload),
          });
          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }
          showFormStatus(
            'Mensagem enviada com sucesso!',
            'Obrigado pelo contacto. Responderei assim que possível.'
          );
          contactForm.reset();
        } catch {
          showFormStatus(
            'Erro ao enviar a mensagem',
            'Não foi possível concluir o envio agora. Tente novamente ou copie a mensagem abaixo.',
            { isError: true }
          );
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
        return;
      }

      // Modo 2: Sem backend configurado — validação + pré-visualização honesta com cópia rápida
      const formatted = [
        `Assunto: ${payload.assunto}`,
        `Nome: ${payload.nome}`,
        `Email: ${payload.email}`,
        '',
        payload.mensagem,
      ].join('\n');

      const actions = [];
      const copyMsgBtn = el('button', 'btn btn-primary btn-sm', 'Copiar mensagem');
      copyMsgBtn.type = 'button';
      copyMsgBtn.addEventListener('click', () =>
        copyToClipboard(formatted, 'Mensagem copiada!')
      );
      actions.push(copyMsgBtn);

      if (CONTACT_CONFIG.email) {
        const mailBtn = el('a', 'btn btn-secondary btn-sm', 'Abrir no email');
        const query = new URLSearchParams({
          subject: `[Portfólio] ${payload.assunto}`,
          body: formatted,
        });
        mailBtn.href = `mailto:${CONTACT_CONFIG.email}?${query.toString()}`;
        actions.push(mailBtn);
      }

      const ghBtn = el('a', 'btn btn-secondary btn-sm', 'Ir para GitHub');
      ghBtn.href = CONTACT_CONFIG.githubUrl;
      ghBtn.target = '_blank';
      ghBtn.rel = 'noopener noreferrer';
      actions.push(ghBtn);

      showFormStatus(
        'Mensagem validada e pronta!',
        CONTACT_CONFIG.email
          ? 'Escolha abrir no seu cliente de email ou copiar o texto abaixo.'
          : 'Este site é estático e ainda não tem um endpoint de envio configurado. Copie a mensagem abaixo para enviar por email ou fale comigo no GitHub.',
        { preview: formatted, actions }
      );
    });
  }

  // ========================================================================
  // Footer Year
  // ========================================================================
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
