/* ================================================================
   SCRIPT.JS — Template de Site para Psicólogos / Terapeutas
   Desenvolvido para fácil reutilização entre clientes
   ================================================================

   📌 COMO USAR:
   1. Edite APENAS a seção "CONFIGURAÇÃO DO SITE" abaixo
   2. Salve o arquivo — o site inteiro é atualizado automaticamente
   3. Não é necessário mexer no HTML nem no CSS

   ================================================================ */


/* ================================================================
   ██████╗  ██████╗  ███╗   ██╗ ███████╗ ██╗  ██████╗
   ██╔════╝ ██╔═══██╗ ████╗  ██║ ██╔════╝ ██║ ██╔════╝
   ██║      ██║   ██║ ██╔██╗ ██║ █████╗   ██║ ██║  ███╗
   ██║      ██║   ██║ ██║╚██╗██║ ██╔══╝   ██║ ██║   ██║
   ╚██████╗ ╚██████╔╝ ██║ ╚████║ ██║      ██║ ╚██████╔╝
    ╚═════╝  ╚═════╝  ╚═╝  ╚═══╝ ╚═╝      ╚═╝  ╚═════╝

   ✏️  CONFIGURAÇÃO DO SITE — Altere apenas aqui!
   ================================================================ */

const CONFIG = {

  /* ──────────────────────────────────────
     👤  DADOS DO PROFISSIONAL
     ────────────────────────────────────── */
  nome:         'Dra. Ana Beatriz',         // Nome completo com título
  titulo:       'Psicóloga Clínica',        // Cargo / especialidade
  crp:          'CRP 06/123456',            // Registro no conselho
  tagline:      'Cuidando da mente, transformando vidas.',
  anoInicio:    2016,                       // Ano de início → calcula anos de exp. automaticamente

  /* ──────────────────────────────────────
     📞  CONTATO
     ────────────────────────────────────── */
  whatsapp:     '5511999999999',            // Número com DDI+DDD sem espaços ou símbolos
  telefoneExib: '(11) 99999-9999',          // Como o telefone aparece na tela
  email:        'contato@dranabeatriz.com.br',
  endereco:     'Av. Paulista, 1000 — Sala 502',
  cidade:       'Bela Vista, São Paulo — SP',
  horario:      'Segunda a Sexta: 8h às 20h\nSábado: 8h às 13h',

  /* ──────────────────────────────────────
     🗺️  GOOGLE MAPS
     Como obter: maps.google.com → Compartilhar → Incorporar mapa → copie o src do iframe
     ────────────────────────────────────── */
  mapaSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.163875634278!2d-46.65568082379937!3d-23.56195517876965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1700000000000',

  /* ──────────────────────────────────────
     📱  REDES SOCIAIS
     Deixe '' (vazio) para ocultar o ícone
     ────────────────────────────────────── */
  instagram:  'https://instagram.com/',
  facebook:   'https://facebook.com/',
  linkedin:   'https://linkedin.com/',
  youtube:    '',                           // Vazio = ícone oculto

  /* ──────────────────────────────────────
     💬  MENSAGENS AUTOMÁTICAS DO WHATSAPP
     Cada botão tem sua própria mensagem
     ────────────────────────────────────── */
  msgHeader:   'Olá! Gostaria de agendar uma consulta.',
  msgHero:     'Olá! Gostaria de agendar minha primeira consulta.',
  msgCta:      'Olá! Vi o site e quero dar o primeiro passo. Pode me ajudar?',
  msgContato:  'Olá! Gostaria de mais informações sobre os atendimentos.',
  msgFloat:    'Olá! Estou interessado(a) em saber mais sobre a terapia.',

  /* ──────────────────────────────────────
     🖼️  IMAGENS
     Coloque os arquivos na mesma pasta do index.html
     Os nomes abaixo são os placeholders — substitua pelos arquivos reais
     ────────────────────────────────────── */
  fotoHero:   'foto-profissional.jpg',      // Foto principal — retrato do profissional
  fotoSobre:  'foto-consultorio.jpg',       // Foto da seção Sobre — consultório ou 2ª foto

  // URLs de fallback (aparecem se as fotos locais não forem encontradas)
  fotoHeroFallback:  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80',
  fotoSobreFallback: 'https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=500&q=80',

  /* ──────────────────────────────────────
     🧠  SEÇÃO HERO
     ────────────────────────────────────── */
  heroTag:    'Psicologia Clínica',         // Etiqueta acima do título
  heroTitulo: 'Cuidar da mente\n<em>é cuidar da vida</em>',  // \n = quebra de linha
  heroDesc:   'Um espaço seguro para você se reconectar consigo mesmo, superar desafios emocionais e construir uma vida com mais equilíbrio e bem-estar.',

  /* ──────────────────────────────────────
     👩‍⚕️  SEÇÃO SOBRE
     ────────────────────────────────────── */
  sobreTexto1: 'Sou psicóloga clínica com mais de 8 anos de experiência ajudando pessoas a superarem desafios emocionais, relacionamentos difíceis e momentos de crise. Acredito que cada pessoa carrega em si a capacidade de se transformar.',
  sobreTexto2: 'Minha abordagem é acolhedora, respeitosa e baseada em evidências científicas. Trabalho principalmente com a Terapia Cognitivo-Comportamental (TCC) e técnicas de Mindfulness.',

  /* ──────────────────────────────────────
     🎓  FORMAÇÃO
     Adicione ou remova objetos { icone, titulo, desc } à vontade
     ────────────────────────────────────── */
  formacao: [
    { icone: '🎓', titulo: 'Graduação',       desc: 'Psicologia — USP (2015)' },
    { icone: '📚', titulo: 'Especialização',  desc: 'TCC — Instituto Beck (2017)' },
    { icone: '🏅', titulo: 'Pós-graduação',   desc: 'Saúde Mental — UNIFESP (2019)' },
  ],

  /* ──────────────────────────────────────
     🩺  SERVIÇOS
     Adicione ou remova cards { icone, titulo, desc } à vontade
     ────────────────────────────────────── */
  servicos: [
    {
      icone: '🧠',
      titulo: 'Terapia Individual',
      desc: 'Espaço seguro e confidencial para trabalhar questões pessoais, emocionais e comportamentais no seu próprio ritmo.',
    },
    {
      icone: '💭',
      titulo: 'Terapia para Ansiedade',
      desc: 'Técnicas baseadas em evidências para reduzir a ansiedade, ataques de pânico e preocupações excessivas.',
    },
    {
      icone: '🌱',
      titulo: 'Terapia para Depressão',
      desc: 'Suporte especializado para atravessar períodos de tristeza profunda e recuperar o prazer e a energia de viver.',
    },
    {
      icone: '💑',
      titulo: 'Terapia de Casal',
      desc: 'Melhore a comunicação, resolva conflitos e fortaleça o vínculo na sua relação amorosa.',
    },
    {
      icone: '💻',
      titulo: 'Atendimento Online',
      desc: 'Sessões por videochamada com a mesma qualidade do atendimento presencial, onde quer que você esteja.',
    },
    {
      icone: '✨',
      titulo: 'Autoconhecimento',
      desc: 'Processo terapêutico voltado para o desenvolvimento pessoal, clareza de valores e propósito de vida.',
    },
  ],

  /* ──────────────────────────────────────
     ✅  BENEFÍCIOS
     Adicione ou remova itens { icone, titulo, desc } à vontade
     ────────────────────────────────────── */
  beneficios: [
    { icone: '🤝', titulo: 'Atendimento Humanizado', desc: 'Cada pessoa é única. O atendimento é totalmente personalizado, sem julgamentos.' },
    { icone: '🔒', titulo: 'Sigilo Profissional',    desc: 'Tudo que é compartilhado nas sessões é protegido pelo Código de Ética dos Psicólogos.' },
    { icone: '🌿', titulo: 'Ambiente Acolhedor',     desc: 'Consultório pensado para proporcionar conforto, privacidade e tranquilidade.' },
    { icone: '🌐', titulo: 'Online e Presencial',    desc: 'Flexibilidade para escolher o formato que melhor se adapta à sua rotina e necessidade.' },
  ],

  /* ──────────────────────────────────────
     💬  DEPOIMENTOS
     Adicione ou remova objetos { texto, nome, papel, inicial } à vontade
     ────────────────────────────────────── */
  depoimentos: [
    {
      texto:   'A terapia com a Dra. Ana mudou completamente minha relação comigo mesma. Aprendi a lidar com a ansiedade de forma que nunca imaginei ser possível. Hoje me sinto mais leve e confiante.',
      nome:    'Mariana S.',
      papel:   'Paciente há 2 anos',
      inicial: 'M',
    },
    {
      texto:   'Cheguei em um momento muito difícil, com depressão severa. A abordagem dela é muito acolhedora. Sinto que finalmente encontrei um espaço onde posso ser eu mesmo sem medo de julgamento.',
      nome:    'Rafael M.',
      papel:   'Paciente há 1 ano',
      inicial: 'R',
    },
    {
      texto:   'Meu marido e eu estávamos à beira da separação. A terapia de casal com a Dra. Ana nos salvou. Aprendemos a nos comunicar de verdade e reconstruímos nossa confiança.',
      nome:    'Carla e Paulo T.',
      papel:   'Terapia de casal',
      inicial: 'C',
    },
  ],

  /* ──────────────────────────────────────
     📣  SEÇÃO CTA (Chamada para Ação)
     ────────────────────────────────────── */
  ctaTitulo: 'Dê o primeiro passo\n<em>para o seu bem-estar</em>',
  ctaDesc:   'A terapia não é sinal de fraqueza — é um ato de coragem e autocuidado. Agende sua consulta hoje.',

};

/* ================================================================
   ──────────────────────────────────────────────────────────────
   FIM DA CONFIGURAÇÃO
   Não é necessário editar abaixo desta linha
   ──────────────────────────────────────────────────────────────
   ================================================================ */


/* ── INICIALIZAÇÃO ── */
document.addEventListener('DOMContentLoaded', () => {
  renderConfig();
  initHeader();
  initMenu();
  initReveal();
  initSmoothScroll();
  initActiveNav();
  initWhatsAppFloat();
});


/* ================================================================
   RENDERIZAÇÃO DINÂMICA
   Lê o CONFIG e injeta os dados no HTML
   ================================================================ */
function renderConfig() {
  const C   = CONFIG;
  const anos = new Date().getFullYear() - C.anoInicio;
  const wa  = (msg) => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg)}`;

  /* Título da aba do navegador */
  document.title = `${C.nome} — ${C.titulo}`;

  /* Bind de texto simples (data-bind="chave") */
  const binds = {
    nome:         C.nome,
    titulo:       C.titulo,
    crp:          C.crp,
    tagline:      C.tagline,
    telefoneExib: C.telefoneExib,
    email:        C.email,
    endereco:     C.endereco,
    cidade:       C.cidade,
    anos:         `+${anos}`,
    heroTag:      C.heroTag,
    heroDesc:     C.heroDesc,
    sobreTexto1:  C.sobreTexto1,
    sobreTexto2:  C.sobreTexto2,
    ctaDesc:      C.ctaDesc,
  };
  Object.entries(binds).forEach(([key, val]) => {
    document.querySelectorAll(`[data-bind="${key}"]`).forEach(el => { el.textContent = val; });
  });

  /* Bind de HTML (data-html="chave") — suporta tags como <em> */
  const htmlBinds = {
    heroTitulo: C.heroTitulo.replace(/\n/g, '<br/>'),
    ctaTitulo:  C.ctaTitulo.replace(/\n/g, '<br/>'),
  };
  Object.entries(htmlBinds).forEach(([key, val]) => {
    document.querySelectorAll(`[data-html="${key}"]`).forEach(el => { el.innerHTML = val; });
  });

  /* Horário (múltiplas linhas) */
  document.querySelectorAll('[data-bind="horario"]').forEach(el => {
    el.innerHTML = C.horario.replace(/\n/g, '<br/>');
  });

  /* Links */
  setLink('[data-href="tel"]',        `tel:+${C.whatsapp}`);
  setLink('[data-href="email"]',      `mailto:${C.email}`);
  setLink('[data-href="wa-header"]',  wa(C.msgHeader));
  setLink('[data-href="wa-hero"]',    wa(C.msgHero));
  setLink('[data-href="wa-cta"]',     wa(C.msgCta));
  setLink('[data-href="wa-contato"]', wa(C.msgContato));
  setLink('[data-href="wa-float"]',   wa(C.msgFloat));

  /* Imagens com fallback automático */
  setImg('[data-img="hero"]',  C.fotoHero,  C.fotoHeroFallback,  `Foto de ${C.nome}`);
  setImg('[data-img="sobre"]', C.fotoSobre, C.fotoSobreFallback, 'Consultório');

  /* Google Maps */
  const mapEl = document.querySelector('[data-map]');
  if (mapEl) mapEl.src = C.mapaSrc;

  /* Redes sociais */
  renderSocial('instagram', C.instagram, svgInstagram());
  renderSocial('facebook',  C.facebook,  svgFacebook());
  renderSocial('linkedin',  C.linkedin,  svgLinkedin());
  renderSocial('youtube',   C.youtube,   svgYoutube());

  /* Listas dinâmicas */
  renderList('[data-list="formacao"]', C.formacao, cardFormacao);
  renderList('[data-list="servicos"]', C.servicos, cardServico);
  renderList('[data-list="beneficios"]', C.beneficios, cardBeneficio);
  renderList('[data-list="depoimentos"]', C.depoimentos, cardDepoimento);
}

/* ── Helpers de renderização ── */

function setLink(sel, href) {
  document.querySelectorAll(sel).forEach(el => { el.href = href; });
}

function setImg(sel, src, fallback, alt) {
  document.querySelectorAll(sel).forEach(img => {
    img.alt = alt;
    img.src = src;
    img.onerror = () => { img.src = fallback; img.onerror = null; };
  });
}

function renderSocial(rede, url, svgIcon) {
  const el = document.querySelector(`[data-social="${rede}"]`);
  if (!el) return;
  if (!url) { el.style.display = 'none'; return; }
  el.href = url;
  el.innerHTML = svgIcon;
}

function renderList(sel, items, cardFn) {
  const container = document.querySelector(sel);
  if (!container) return;
  container.innerHTML = items.map(cardFn).join('');
}

/* ── Templates de cards (HTML reutilizável) ── */

function cardFormacao(f) {
  return `
  <div class="formacao-item">
    <div class="fi-icon">${f.icone}</div>
    <div>
      <strong>${f.titulo}</strong>
      <p>${f.desc}</p>
    </div>
  </div>`;
}

function cardServico(s) {
  return `
  <div class="servico-card reveal">
    <div class="sc-icon">${s.icone}</div>
    <h3>${s.titulo}</h3>
    <p>${s.desc}</p>
  </div>`;
}

function cardBeneficio(b) {
  return `
  <div class="beneficio-item reveal">
    <div class="bi-icon">${b.icone}</div>
    <h4>${b.titulo}</h4>
    <p>${b.desc}</p>
  </div>`;
}

function cardDepoimento(d) {
  return `
  <div class="dep-card reveal">
    <div class="dep-stars">★★★★★</div>
    <blockquote>"${d.texto}"</blockquote>
    <div class="dep-author">
      <div class="dep-avatar">${d.inicial}</div>
      <div>
        <strong>${d.nome}</strong>
        <span>${d.papel}</span>
      </div>
    </div>
  </div>`;
}

/* ── SVGs das redes sociais ── */
function svgInstagram() {
  return '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>';
}
function svgFacebook() {
  return '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>';
}
function svgLinkedin() {
  return '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>';
}
function svgYoutube() {
  return '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>';
}


/* ================================================================
   COMPORTAMENTOS DA PÁGINA
   ================================================================ */

function initHeader() {
  const header = document.getElementById('header');
  const fn = () => header.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', fn, { passive: true });
  fn();
}

function initMenu() {
  const btn = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  nav.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => {
    nav.classList.remove('open');
    btn.classList.remove('open');
    document.body.style.overflow = '';
  }));
  document.addEventListener('click', e => {
    if (nav.classList.contains('open') && !nav.contains(e.target) && e.target !== btn) {
      nav.classList.remove('open');
      btn.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');
  const fn = () => {
    let cur = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${cur}`));
  };
  window.addEventListener('scroll', fn, { passive: true });
  fn();
}

function initReveal() {
  const observe = () => {
    const els = document.querySelectorAll('.reveal:not(.visible)');
    const ob  = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const siblings = [...document.querySelectorAll('.reveal')].filter(
          el => el.parentElement === entry.target.parentElement
        );
        setTimeout(() => entry.target.classList.add('visible'), siblings.indexOf(entry.target) * 90);
        ob.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => ob.observe(el));
  };
  observe();
  setTimeout(observe, 150); // re-observa após renderização dinâmica
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    });
  });
}

function initWhatsAppFloat() {
  const btn = document.querySelector('.whatsapp-float');
  if (!btn) return;
  Object.assign(btn.style, { opacity: '0', transform: 'scale(.8)', transition: 'opacity .4s ease, transform .4s ease' });
  window.addEventListener('scroll', () => {
    const show = window.scrollY > 400;
    btn.style.opacity   = show ? '1' : '0';
    btn.style.transform = show ? 'scale(1)' : 'scale(.8)';
  }, { passive: true });
}
