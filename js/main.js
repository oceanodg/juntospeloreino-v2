// Juntos pelo Reino — interações e animações

// ---- Cabeçalho com sombra ao rolar ----
(function () {
  const topo = document.querySelector('.topo');
  if (!topo) return;
  let rolou = null, pedido = false;
  const ver = () => {
    pedido = false;
    const agora = window.scrollY > 10;
    if (agora !== rolou) { rolou = agora; topo.classList.toggle('rolou', agora); }
  };
  // no máximo uma checagem por quadro, e só mexe na página quando o estado muda
  window.addEventListener('scroll', () => { if (!pedido) { pedido = true; requestAnimationFrame(ver); } }, { passive: true });
  ver();
})();

// ---- CTAs de mantenedor: realinha a âncora após o carregamento das seções durante a rolagem ----
(function () {
  const links = document.querySelectorAll('a[href="#seja-mantenedor"]');
  const destino = document.getElementById('seja-mantenedor');
  if (!links.length || !destino) return;
  let timer;

  function alinhar() {
    window.removeEventListener('scroll', esperar);
    if (location.hash !== '#' + destino.id) return;
    const margem = parseFloat(getComputedStyle(destino).scrollMarginTop);
    if (Math.abs(destino.getBoundingClientRect().top - margem) > 2) {
      destino.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }
  function esperar() {
    clearTimeout(timer);
    timer = setTimeout(alinhar, 180);
  }

  links.forEach(link => link.addEventListener('click', e => {
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    window.addEventListener('scroll', esperar, { passive: true });
    esperar();
  }));
  // chegada por link direto (ex.: botão da página 404)
  if (location.hash === '#' + destino.id) {
    window.addEventListener('load', () => {
      window.addEventListener('scroll', esperar, { passive: true });
      esperar();
    });
  }
})();

// ---- Mapa "Onde estamos": painel geral, Guiné-Bissau, Nampula ----
(function () {
  let atual = 'all';
  function mostrar(campo) {
    atual = (campo === atual && campo !== 'all') ? 'all' : campo;
    document.querySelectorAll('[data-panel]').forEach(p => { p.hidden = p.dataset.panel !== atual; });
    document.querySelectorAll('.chip').forEach(c => c.classList.toggle('ativo', c.dataset.pick === atual));
    document.querySelectorAll('[data-pin]').forEach(p => p.classList.toggle('ativo', p.dataset.pin === atual));
  }
  document.querySelectorAll('[data-pick]').forEach(el => el.addEventListener('click', () => mostrar(el.dataset.pick)));
  mostrar('all');
})();

// ---- Revelar ao rolar, com pequeno atraso entre irmãos ----
(function () {
  const itens = document.querySelectorAll('.reveal');
  if (document.documentElement.classList.contains('leve')) { itens.forEach(el => el.classList.add('visivel')); return; }
  itens.forEach(el => {
    const irmaos = [...el.parentElement.children].filter(x => x.classList.contains('reveal'));
    const i = irmaos.indexOf(el);
    if (i > 0) el.style.setProperty('--atraso', (i * 0.08) + 's');
  });
  if (!('IntersectionObserver' in window)) { itens.forEach(el => el.classList.add('visivel')); return; }
  const obs = new IntersectionObserver(ents => ents.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visivel'); obs.unobserve(e.target); }
  }), { threshold: 0.12 });
  itens.forEach(el => obs.observe(el));
})();

// ---- Números que sobem (data-count) ----
(function () {
  const fmt = n => n.toLocaleString('pt-BR');
  const els = document.querySelectorAll('[data-count]');
  const reduzir = document.documentElement.classList.contains('leve');
  function animar(el) {
    const fim = +el.dataset.count, suf = el.dataset.suffix || '', dur = 1400, t0 = performance.now();
    function passo(t) {
      const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(fim * e)) + suf;
      if (p < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }
  if (reduzir || !('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver(ents => ents.forEach(e => {
    if (e.isIntersecting) { animar(e.target); obs.unobserve(e.target); }
  }), { threshold: 0.6 });
  els.forEach(el => obs.observe(el));
})();

// Vídeos: os links do index.html abrem direto no YouTube, já no minuto certo (parâmetro t=)

// ---- Doação: moeda, frequência, valores, refeições e caminho de pagamento (Asaas ou PayPal) ----
// Mesmas regras do site oficial juntospeloreino.com.br
(function () {
  const CFG = {
    links: {
      asaas:  { mensal: 'https://www.asaas.com/c/2y8v2shhx2w9zdjn', unica: 'https://www.asaas.com/c/abtofkiltu8uqsyb' },
      paypal: { mensal: 'https://www.paypal.com/donate/?hosted_button_id=TLU7V2566DNZN', unica: 'https://www.paypal.com/donate/?hosted_button_id=TLU7V2566DNZN' }
    },
    custoRefeicao: 2.5,        // R$ por refeição
    pctAlimentacao: 0.45,      // fatia do fundo que vai para comida
    distribuicoesPorMes: 8,    // quarta e sábado
    simbolo: { BRL: 'R$', USD: 'US$', EUR: '€' },
    paraReal: { BRL: 1, USD: 6, EUR: 6.5 }, // câmbio fixo de referência
    valores: {
      BRL: [20, 40, 60, 100, 200, 500, 1000],
      USD: [10, 20, 50, 100],
      EUR: [10, 20, 50, 100]
    }
  };
  let moeda = 'BRL', freq = 'mensal', valor = 100;
  const $ = id => document.getElementById(id);
  const est = $('estimativa'), outro = $('outro-valor'), caixa = $('valores'), cambio = $('cambio');
  const btn = $('btn-mantenedor'), dlg = $('dlg-doacao');
  const opAsaas = $('op-asaas'), opPaypal = $('op-paypal');
  if (!caixa || !est) return;
  const L = () => window.JPR_I18N.d();
  const fmt = v => CFG.simbolo[moeda] + ' ' + v.toLocaleString(L().moeda, {
    minimumFractionDigits: Number.isInteger(v) ? 0 : 2,
    maximumFractionDigits: 2
  });
  const emReais = v => v * CFG.paraReal[moeda];
  const refeicoes = v => Math.floor(emReais(v) * CFG.pctAlimentacao / CFG.custoRefeicao);

  // UTMs da visita: guardadas na sessão para irem junto nos eventos de doação
  let utm = {};
  try {
    const q = new URLSearchParams(location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(k => { const v = q.get(k); if (v) utm[k] = v; });
    if (Object.keys(utm).length) sessionStorage.setItem('jpr-utm', JSON.stringify(utm));
    else utm = JSON.parse(sessionStorage.getItem('jpr-utm') || '{}');
  } catch (e) { utm = {}; }
  // eventos para o Google Tag Manager (GA4 e, se configurado no GTM, Meta Pixel)
  function rastrear(evento, extra) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({
      event: evento, doacao_frequencia: freq, doacao_moeda: moeda,
      value: valor, currency: moeda, valor_em_reais: emReais(valor)
    }, utm, extra || {}));
  }

  function padrao() {
    valor = moeda === 'BRL' ? 100 : 20;
    if (outro) outro.value = '';
    desenhar(); atualizarSimulador();
  }
  function desenhar() {
    const marcado = !(outro && outro.value);
    caixa.innerHTML = CFG.valores[moeda].map(v => {
      const ativo = marcado && v === valor;
      return '<button type="button" class="btn valor' + (ativo ? ' ativo' : '') + '" data-valor="' + v + '" aria-pressed="' + ativo + '">' + fmt(v) + '<span class="valor-refeicoes">' + L().refeicoes(refeicoes(v)) + '</span></button>';
    }).join('');
  }
  function atualizarSimulador() {
    const l = L();
    if (outro) outro.placeholder = CFG.simbolo[moeda] + ' 0';
    if (cambio) cambio.hidden = moeda === 'BRL';
    const ref = refeicoes(valor);
    est.textContent = fmt(valor) + ' ≈ ';
    const forte = document.createElement('strong'); forte.textContent = l.refeicoes(ref); est.appendChild(forte);
    const kids = Math.floor(ref / CFG.distribuicoesPorMes);
    if (kids >= 1) est.appendChild(document.createTextNode(l.criancas(kids)));
    est.classList.add('pulou'); setTimeout(() => est.classList.remove('pulou'), 250);
  }
  function atualizarLinksDoacao() {
    if (opAsaas) opAsaas.href = CFG.links.asaas[freq];
    if (opPaypal) opPaypal.href = CFG.links.paypal[freq];
  }

  document.querySelectorAll('[data-moeda]').forEach(b => b.addEventListener('click', () => {
    moeda = b.dataset.moeda;
    document.querySelectorAll('[data-moeda]').forEach(x => {
      x.classList.toggle('ativo', x === b);
      x.setAttribute('aria-pressed', x === b);
    });
    padrao();
  }));
  document.querySelectorAll('[data-freq]').forEach(b => b.addEventListener('click', () => {
    freq = b.dataset.freq;
    document.querySelectorAll('[data-freq]').forEach(x => {
      x.classList.toggle('ativo', x === b);
      x.setAttribute('aria-pressed', x === b);
    });
    atualizarLinksDoacao();
  }));
  caixa.addEventListener('click', e => {
    const b = e.target.closest('[data-valor]'); if (!b) return;
    valor = +b.dataset.valor; if (outro) outro.value = '';
    caixa.querySelectorAll('.valor').forEach(x => {
      x.classList.toggle('ativo', x === b);
      x.setAttribute('aria-pressed', x === b);
    });
    atualizarSimulador();
  });
  if (outro) outro.addEventListener('input', () => {
    const n = parseInt(outro.value.replace(/\D/g, ''), 10);
    if (n > 0) {
      valor = n;
      caixa.querySelectorAll('.valor').forEach(x => {
        x.classList.remove('ativo');
        x.setAttribute('aria-pressed', 'false');
      });
      atualizarSimulador();
    } else if (!outro.value) padrao();
  });

  // janela: Possui CPF ou CNPJ? Sim → Asaas | Não → PayPal
  if (btn && dlg) {
    btn.addEventListener('click', () => {
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
      rastrear('doacao_iniciada');
    });
    const fechar = () => { if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open'); };
    dlg.querySelectorAll('[data-fechar]').forEach(b => b.addEventListener('click', fechar));
    dlg.addEventListener('click', e => { if (e.target === dlg) fechar(); });
    if (opAsaas) opAsaas.addEventListener('click', () => { rastrear('begin_checkout', { doacao_gateway: 'asaas' }); setTimeout(fechar, 300); });
    if (opPaypal) opPaypal.addEventListener('click', () => { rastrear('begin_checkout', { doacao_gateway: 'paypal' }); setTimeout(fechar, 300); });
  }
  document.addEventListener('idioma', () => { desenhar(); atualizarSimulador(); });
  desenhar(); atualizarSimulador(); atualizarLinksDoacao();
})();

// ---- Divulgação pelo Instagram: link personalizado com UTMs ----
(function () {
  const form = document.getElementById('divulgue-form');
  if (!form) return;
  const perfil = document.getElementById('divulgue-perfil');
  const resultado = document.getElementById('divulgue-resultado');
  const link = document.getElementById('divulgue-link');
  const copiar = document.getElementById('divulgue-copiar');
  const feedback = document.getElementById('divulgue-feedback');
  let mensagem = '';

  function nomeUsuario(entrada) {
    let nome = entrada.trim();
    if (/\s/.test(nome)) return '';

    if (/^https?:\/\//i.test(nome) || /^(?:(?:www|m)\.)?instagram\.com\//i.test(nome)) {
      try {
        const url = new URL(/^https?:\/\//i.test(nome) ? nome : 'https://' + nome);
        if (!['instagram.com', 'www.instagram.com', 'm.instagram.com'].includes(url.hostname) || url.username || url.password || url.port) return '';
        const caminho = url.pathname.match(/^\/([^/]+)\/?$/);
        if (!caminho) return '';
        nome = decodeURIComponent(caminho[1]);
        // Esses caminhos pertencem ao próprio Instagram, não a perfis.
        if (['p', 'reel', 'reels', 'stories', 'explore', 'accounts', 'direct', 'share', 'tv'].includes(nome.toLowerCase())) return '';
      } catch (e) {
        return '';
      }
    } else {
      nome = nome.replace(/^@/, '');
    }

    nome = nome.toLowerCase();
    return /^[a-z0-9_](?:[a-z0-9._]{0,28}[a-z0-9_])?$/.test(nome) && !nome.includes('..') ? nome : '';
  }

  function informar(chave) {
    mensagem = chave;
    feedback.textContent = chave ? window.JPR_I18N.t(chave) : '';
    feedback.classList.toggle('erro', chave === 'perfilInvalido');
  }

  function limpar() {
    resultado.hidden = true;
    link.value = '';
    perfil.removeAttribute('aria-invalid');
    informar('');
  }

  perfil.addEventListener('input', limpar);
  form.addEventListener('submit', e => {
    e.preventDefault();
    limpar();
    const nome = nomeUsuario(perfil.value);
    if (!nome) {
      perfil.setAttribute('aria-invalid', 'true');
      informar('perfilInvalido');
      perfil.focus();
      return;
    }

    const url = new URL('https://www.juntospeloreino.com.br/');
    url.searchParams.set('utm_source', 'instagram');
    url.searchParams.set('utm_medium', 'influencer');
    url.searchParams.set('utm_campaign', nome);
    link.value = url.href;
    resultado.hidden = false;
    informar('linkPronto');
  });

  copiar.addEventListener('click', async () => {
    const valor = link.value;
    if (!valor || resultado.hidden) return;
    try {
      await navigator.clipboard.writeText(valor);
      if (link.value === valor && !resultado.hidden) informar('linkCopiado');
    } catch (e) {
      if (link.value !== valor || resultado.hidden) return;
      link.focus();
      link.select();
      informar('copiarManual');
    }
  });

  document.addEventListener('idioma', () => informar(mensagem));
})();

// ---- Pausa as animações contínuas (faixa e pontos do mapa) fora da tela ----
(function () {
  const alvos = document.querySelectorAll('.anima');
  if (!('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver(ents => ents.forEach(e => e.target.classList.toggle('fora', !e.isIntersecting)));
  alvos.forEach(el => obs.observe(el));
})();

// ---- Celular: botão fixo de doação some no topo, no simulador, no CTA e no rodapé ----
(function () {
  const cta = document.querySelector('.cta-fixo');
  const alvos = [document.getElementById('inicio'), document.getElementById('mantenedor'), document.getElementById('seja-mantenedor'), document.getElementById('contato')].filter(Boolean);
  if (!cta || !alvos.length || !('IntersectionObserver' in window)) return;
  const visiveis = new Set();
  const obs = new IntersectionObserver(ents => {
    ents.forEach(e => e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target));
    cta.classList.toggle('esconde', visiveis.size > 0);
  }, { threshold: 0.15 });
  alvos.forEach(el => obs.observe(el));
})();

// ---- Galeria: cards entram um a um quando a faixa aparece ----
(function () {
  const g = document.querySelector('.galeria');
  if (!g) return;
  if (document.documentElement.classList.contains('leve') || !('IntersectionObserver' in window)) { g.classList.add('visivel'); return; }
  const obsGaleria = new IntersectionObserver(ents => ents.forEach(e => { if (e.isIntersecting) { g.classList.add('visivel'); obsGaleria.disconnect(); } }), { threshold: 0.2 });
  obsGaleria.observe(g);
})();

// ---- Celular: animações contínuas só rodam quando estão na tela ----
(function () {
  if (!('IntersectionObserver' in window)) return;
  const alvos = [document.querySelector('.galeria'), document.querySelector('.video-box')].filter(Boolean);
  const obsTela = new IntersectionObserver(ents => ents.forEach(e => e.target.classList.toggle('parada', !e.isIntersecting)));
  alvos.forEach(el => obsTela.observe(el));
  // toque na faixa de vídeos: pausa por alguns segundos para a pessoa conseguir escolher
  const g = document.querySelector('.galeria');
  if (!g) return;
  let timer;
  g.addEventListener('touchstart', () => {
    g.classList.add('tocando'); clearTimeout(timer);
    timer = setTimeout(() => g.classList.remove('tocando'), 4000);
  }, { passive: true });
})();

// ---- Galeria de fotos do topo: troca sozinha a cada 5s, pausa no mouse, toque ou fora da tela ----
(function () {
  const g = document.querySelector('.hero-galeria');
  if (!g) return;
  const slides = [...g.querySelectorAll('.hg-slide')];
  const dots = [...g.querySelectorAll('.hg-dot')];
  let i = 0, timer = null, pausada = false, visivel = true;
  const parado = document.documentElement.classList.contains('leve') ||
    (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  // as fotos 2 a 6 só baixam depois que a página abriu (não disputam a internet com o topo)
  function carregar(k) {
    const img = slides[k] && slides[k].querySelector('img[data-src]');
    if (!img) return;
    if (img.dataset.srcset) img.srcset = img.dataset.srcset;
    img.src = img.dataset.src;
    img.removeAttribute('data-src'); img.removeAttribute('data-srcset');
  }
  function ir(n) {
    i = (n + slides.length) % slides.length;
    carregar(i); carregar((i + 1) % slides.length);
    slides.forEach((s, k) => { s.classList.toggle('ativo', k === i); s.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
    dots.forEach((d, k) => { d.classList.toggle('ativo', k === i); d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
  }
  function agendar() {
    clearTimeout(timer);
    if (parado || pausada || !visivel) return;
    timer = setTimeout(() => { ir(i + 1); agendar(); }, 5000);
  }
  dots.forEach(d => d.addEventListener('click', () => { ir(+d.dataset.slide); agendar(); }));
  g.addEventListener('mouseenter', () => { pausada = true; agendar(); });
  g.addEventListener('mouseleave', () => { pausada = false; agendar(); });
  // deslizar o dedo para os lados troca a foto
  let x0 = null;
  g.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  g.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) { ir(i + (dx < 0 ? 1 : -1)); agendar(); }
  }, { passive: true });
  if ('IntersectionObserver' in window) {
    const obsHero = new IntersectionObserver(ents => ents.forEach(e => { visivel = e.isIntersecting; agendar(); }));
    obsHero.observe(g);
  }
  document.addEventListener('visibilitychange', () => { visivel = !document.hidden; agendar(); });
  const depois = () => setTimeout(() => carregar(1), 1500);
  if (document.readyState === 'complete') depois(); else window.addEventListener('load', depois);
  agendar();
})();

// ---- Aviso de privacidade (LGPD): a escolha libera ou não a medição do Google Tag Manager ----
(function () {
  const av = document.getElementById('aviso-cookies');
  if (!av) return;
  let escolha = null;
  try { escolha = localStorage.getItem('jpr-consentimento'); } catch (e) {}
  if (escolha) return;
  av.hidden = false; document.body.classList.add('com-aviso');
  function decidir(sim) {
    const v = sim ? 'granted' : 'denied';
    if (typeof window.gtag === 'function') window.gtag('consent', 'update', { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
    try { localStorage.setItem('jpr-consentimento', sim ? 'sim' : 'nao'); } catch (e) {}
    av.hidden = true; document.body.classList.remove('com-aviso');
  }
  document.getElementById('aceitar-cookies').addEventListener('click', () => decidir(true));
  document.getElementById('recusar-cookies').addEventListener('click', () => decidir(false));
})();
