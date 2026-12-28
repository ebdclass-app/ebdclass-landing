/* EBD Class — landing page. Sem dependências.
 *
 * Rastreamento: os eventos abaixo vão para window.dataLayer e, se existirem,
 * para umami.track(), gtag() ou plausible(). A análise é o Umami Cloud, que não
 * usa cookies (não exige aviso de cookies). Ele só é carregado quando
 * UMAMI_WEBSITE_ID está preenchido — veja o README, seção "Medição".
 *
 * Eventos: cta_click, login_click, whatsapp_click, play_store_click, rolagem, saida,
 *          plan_cycle_toggle, preco_faixa, planos_detalhes, faq_open,
 *          section_view, demo_video.
 * O funil continua no app (tela de cadastro): cadastro_inicio, cadastro_codigo_ok,
 * cadastro_conta_criada e cadastro_igreja_criada (lib/funil.ts no ebdclass-app).
 */
(function () {
  'use strict';

  var w = window;
  var doc = document;
  w.dataLayer = w.dataLayer || [];

  // ID do site no Umami Cloud (cloud.umami.is > Settings > Websites). Vazio = não carrega nada.
  // O app usa o mesmo ID na tela de cadastro, para o funil ficar num painel só.
  var UMAMI_WEBSITE_ID = 'c4eb020a-d33b-4696-b059-3e939a637ae1';
  // ID do Pixel da Meta (Meta Business > Gerenciador de Eventos > Fontes de dados). Só números.
  // Vazio = não carrega nada. Antes de preencher, veja "Pixel da Meta" no README (cookies e Política).
  var META_PIXEL_ID = '1123546126807480';
  var APP_SIGNUP = 'https://app.ebdclass.com.br/cadastro';
  var debug = /[?&]ebd_debug=1/.test(location.search);
  var reduced = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var filaUmami = [];
  function umamiPronto() { return !!(w.umami && typeof w.umami.track === 'function'); }
  function esvaziarFila() {
    if (!umamiPronto()) return false;
    while (filaUmami.length) { var ev = filaUmami.shift(); try { w.umami.track(ev[0], ev[1]); } catch (e) {} }
    return true;
  }

  function track(name, params) {
    params = params || {};
    var payload = { event: name };
    for (var k in params) payload[k] = params[k];
    w.dataLayer.push(payload);
    // Antes de o script do Umami carregar, o evento espera na fila (sem isso, a vista da
    // capa e o que acontece nos primeiros segundos se perdiam).
    if (umamiPronto()) { try { w.umami.track(name, params); } catch (e) {} }
    else filaUmami.push([name, params]);
    try { metaTrack(name, params); } catch (e) {}
    try { if (typeof w.gtag === 'function') w.gtag('event', name, params); } catch (e) {}
    try { if (typeof w.plausible === 'function') w.plausible(name, { props: params }); } catch (e) {}
    if (debug && w.console) console.log('[ebd-track]', name, params);
  }
  w.ebdTrack = track;

  if (UMAMI_WEBSITE_ID) {
    var u = doc.createElement('script');
    u.defer = true;
    u.src = 'https://cloud.umami.is/script.js';
    u.setAttribute('data-website-id', UMAMI_WEBSITE_ID);
    u.setAttribute('data-domains', 'ebdclass.com.br'); // ignora localhost e prévias
    u.setAttribute('data-do-not-track', 'true');
    u.onload = function () {
      // O tracker cria window.umami logo depois de carregar; tenta por até 3 segundos.
      var tentativas = 0;
      (function tentar() { if (!esvaziarFila() && ++tentativas < 30) setTimeout(tentar, 100); })();
    };
    doc.head.appendChild(u);
  }

  /* ---------- Cookies e Pixel da Meta ----------
   * O Pixel só carrega depois de o visitante clicar em "OK, aceito" no aviso. A escolha
   * fica no cookie ebd_cookies (sim/nao), do domínio ebdclass.com.br, e vale também
   * para o app (lib/consentimento-cookies.ts no ebdclass-app). Sem META_PIXEL_ID não
   * há aviso, nem cookie, nem link "Cookies" no rodapé. */
  var PIXEL_ON = /^\d{5,20}$/.test(META_PIXEL_ID);
  var COOKIE_ESCOLHA = 'ebd_cookies';

  function lerEscolha() {
    var m = doc.cookie.match(new RegExp('(?:^|;\\s*)' + COOKIE_ESCOLHA + '=(sim|nao)(?:;|$)'));
    return m ? m[1] : '';
  }
  function gravarEscolha(v) {
    var c = COOKIE_ESCOLHA + '=' + v + '; Max-Age=15552000; Path=/; SameSite=Lax'; // 180 dias
    if (location.protocol === 'https:') c += '; Secure';
    if (/(^|\.)ebdclass\.com\.br$/.test(location.hostname)) c += '; Domain=.ebdclass.com.br';
    try { doc.cookie = c; } catch (e) {}
  }
  function apagarCookiesDaMeta() {
    ['_fbp', '_fbc'].forEach(function (n) {
      doc.cookie = n + '=; Max-Age=0; Path=/';
      if (/(^|\.)ebdclass\.com\.br$/.test(location.hostname)) doc.cookie = n + '=; Max-Age=0; Path=/; Domain=.ebdclass.com.br';
    });
  }

  function carregarPixel() {
    // Código padrão do Pixel da Meta. A visita (PageView) é registrada ao carregar.
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(w, doc, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    w.fbq('init', META_PIXEL_ID);
    w.fbq('track', 'PageView');
  }

  function mostrarAviso() {
    if (doc.getElementById('aviso-cookies')) return;
    var box = doc.createElement('div');
    box.id = 'aviso-cookies';
    box.className = 'cookie';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Aviso de cookies');
    box.innerHTML =
      '<p>Usamos cookies para medir quais anúncios trazem visitas ao EBD Class. ' +
      'É opcional: o sistema funciona igual sem eles. <a href="privacidade.html#cookies">Saiba mais</a></p>' +
      '<div class="cookie-btns">' +
      '<button type="button" class="btn btn-outline btn-sm" data-escolha="nao">Prefiro não</button>' +
      '<button type="button" class="btn btn-outline btn-sm" data-escolha="sim">OK, aceito</button>' +
      '</div>';
    box.addEventListener('click', function (ev) {
      var b = ev.target.closest('button[data-escolha]');
      if (!b) return;
      var anterior = lerEscolha();
      var v = b.getAttribute('data-escolha');
      gravarEscolha(v);
      box.remove();
      if (v === 'sim') {
        if (typeof w.fbq !== 'function') carregarPixel();
      } else if (anterior === 'sim' || typeof w.fbq === 'function') {
        // Revogou depois de ter aceitado: apaga os cookies da Meta e recarrega sem o Pixel.
        apagarCookiesDaMeta();
        location.reload();
      }
    });
    doc.body.appendChild(box);
  }

  // Quem chega do anúncio vê a capa inteira primeiro: o aviso só aparece quando a capa
  // sai da tela, para não cobrir a chamada chegando à secretaria. Nada da Meta carrega
  // antes da escolha, e os dois botões continuam iguais e visíveis.
  function agendarAviso() {
    var capa = doc.querySelector('.hero');
    function aoRolar() {
      if (capa && capa.getBoundingClientRect().bottom > w.innerHeight * 0.35) return;
      w.removeEventListener('scroll', aoRolar);
      mostrarAviso();
    }
    w.addEventListener('scroll', aoRolar, { passive: true });
    aoRolar();
  }

  if (PIXEL_ON) {
    if (lerEscolha() === 'sim') carregarPixel();
    else if (lerEscolha() === '') agendarAviso();
    var prefs = doc.getElementById('cookie-prefs');
    if (prefs) {
      prefs.hidden = false;
      prefs.addEventListener('click', function (ev) { ev.preventDefault(); mostrarAviso(); });
      // O link "Cookies" do rodapé das páginas internas traz para cá (index.html#cookies).
      if (location.hash === '#cookies') mostrarAviso();
    }
  }

  // Só dois eventos vão à Meta: o clique no WhatsApp (Contact) e o clique em
  // "experimentar" (evento próprio, para montar público de remarketing).
  // O cadastro em si é registrado dentro do app (CompleteRegistration).
  function metaTrack(name, params) {
    if (typeof w.fbq !== 'function') return;
    if (name === 'whatsapp_click') w.fbq('track', 'Contact');
    else if (name === 'cta_click' && params.destination === 'signup') w.fbq('trackCustom', 'CtaSignupClick', { section: params.section || '' });
  }

  function sectionOf(el) {
    var s = el.closest('[data-section]');
    if (s) return s.getAttribute('data-section');
    if (el.closest('#sticky-cta')) return 'barra_fixa';
    return el.closest('header') ? 'nav' : (el.closest('footer') ? 'footer' : '');
  }

  /* ---------- Menu mobile ---------- */
  var nav = doc.querySelector('.nav');
  var burger = doc.querySelector('.burger');
  var menu = doc.getElementById('menu');
  function setMenu(open) {
    if (!burger || !menu) return;
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.classList.toggle('open', open);
    atualizarBarra();
  }
  // O botão Voltar do celular fecha o menu, em vez de sair do site. A entrada do histórico
  // entra ao abrir e sai ao fechar; no toque em um link do menu ela fica (o link já navega).
  function fecharMenu() {
    if (burger.getAttribute('aria-expanded') !== 'true') return;
    setMenu(false);
    if (history.state && history.state.menu) history.back();
  }
  if (burger) {
    burger.addEventListener('click', function () {
      if (burger.getAttribute('aria-expanded') === 'true') { fecharMenu(); return; }
      setMenu(true);
      history.pushState({ menu: 1 }, '');
    });
    w.addEventListener('popstate', function () { setMenu(false); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecharMenu(); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  }
  function onScroll() { if (nav) nav.classList.toggle('scrolled', w.scrollY > 8); }
  w.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Links para o cadastro: carrega UTMs e identifica o botão ---------- */
  var incoming = new URLSearchParams(location.search);
  var utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  var hasUtm = utmKeys.some(function (k) { return incoming.has(k); });
  doc.querySelectorAll('a[href^="' + APP_SIGNUP + '"]').forEach(function (a) {
    var url = new URL(a.href);
    if (hasUtm) {
      utmKeys.forEach(function (k) { if (incoming.has(k)) url.searchParams.set(k, incoming.get(k)); });
    } else {
      url.searchParams.set('utm_source', 'site');
      url.searchParams.set('utm_medium', 'landing');
      url.searchParams.set('utm_campaign', 'cadastro');
    }
    // utm_content identifica qual botão da página originou o cadastro
    if (!url.searchParams.has('utm_content') && a.dataset.cta) url.searchParams.set('utm_content', a.dataset.cta);
    // O clique do anúncio (fbclid) segue junto, para a Meta ligar o cadastro ao anúncio
    // quando o visitante aceitar os cookies na tela de cadastro.
    if (incoming.has('fbclid')) url.searchParams.set('fbclid', incoming.get('fbclid'));
    a.href = url.toString();
  });

  /* ---------- Cliques ---------- */
  // Clique que sai do site na mesma aba (cadastro, login): a página troca antes de o
  // evento chegar ao Umami. Segura a saída por até 300 ms enquanto o evento é enviado.
  function saiNaMesmaAba(e, a) {
    var href = a.getAttribute('href') || '';
    return /^https?:/.test(href) && a.host !== w.location.host && !a.target &&
      e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
  }
  function seguirDepois(a, nome, params) {
    var foi = false;
    var ir = function () { if (!foi) { foi = true; w.location.href = a.href; } };
    try {
      var p = umamiPronto() ? w.umami.track(nome, params) : null;
      if (p && typeof p.then === 'function') p.then(ir, ir);
    } catch (err) {}
    setTimeout(ir, 300);
  }

  doc.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    if (saiNaMesmaAba(e, a) && (a.dataset.cta || a.dataset.track) && umamiPronto()) {
      e.preventDefault();
      var nome = a.dataset.cta ? 'cta_click' : a.dataset.track;
      var params = a.dataset.cta
        ? { cta_id: a.dataset.cta, cta_text: (a.textContent || '').replace(/\s+/g, ' ').trim(), destination: (a.getAttribute('href') || '').indexOf(APP_SIGNUP) === 0 ? 'signup' : 'anchor', section: sectionOf(a) }
        : { where: a.dataset.where || sectionOf(a) };
      var payload = { event: nome };
      for (var k in params) payload[k] = params[k];
      w.dataLayer.push(payload);
      try { metaTrack(nome, params); } catch (err) {}
      seguirDepois(a, nome, params);
      return;
    }
    if (a.dataset.cta) {
      var dest = a.getAttribute('href') || '';
      track('cta_click', {
        cta_id: a.dataset.cta,
        cta_text: (a.textContent || '').replace(/\s+/g, ' ').trim(),
        destination: dest.indexOf(APP_SIGNUP) === 0 ? 'signup' : 'anchor',
        section: sectionOf(a)
      });
    } else if (a.dataset.track) {
      track(a.dataset.track, { where: a.dataset.where || sectionOf(a) });
    }
  });

  /* ---------- Planos: mensal / semestral / anual ---------- */
  // O HTML já vem no anual (o destaque). Os valores de cada ciclo ficam nos
  // data-* de cada faixa e seguem lib/faixas.ts do app: semestral com 10% de
  // desconto e anual com 12 meses pelo preço de 10.
  var cycleBtns = doc.querySelectorAll('.cycle button');
  var tiers = doc.querySelectorAll('.tier[data-m]');
  function centavos(v) { return Number(v.replace(/\D/g, '')); }
  function reais(c) { return String(Math.floor(c / 100)).replace(/\B(?=(\d{3})+$)/g, '.') + ',' + ('0' + c % 100).slice(-2); }
  function setCycle(c) {
    cycleBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.cycle === c ? 'true' : 'false'); });
    tiers.forEach(function (t) {
      var d = t.dataset;
      var de = t.querySelector('.tier-de');
      var sub = t.querySelector('.tier-sub');
      // O número grande é o que a igreja paga de uma vez; o valor por mês vem embaixo.
      var meses = c === 'anual' ? 12 : c === 'semestral' ? 6 : 1;
      var preco = c === 'anual' ? d.aTotal : c === 'semestral' ? d.sTotal : d.m;
      t.querySelector('.tier-price b').textContent = 'R$ ' + preco;
      t.querySelector('.tier-price span').textContent = c === 'anual' ? 'por ano' : c === 'semestral' ? 'por 6 meses' : 'por mês';
      de.hidden = c === 'mensal';
      de.textContent = 'R$ ' + reais(centavos(d.m) * meses);
      if (c === 'anual') sub.textContent = 'Dá R$\u00a0' + d.a + ' por mês, economia de R$\u00a0' + d.aEco;
      else if (c === 'semestral') sub.textContent = 'Dá R$\u00a0' + d.s + ' por mês, economia de R$\u00a0' + d.sEco;
      else sub.textContent = d.mSub;
    });
  }

  cycleBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.getAttribute('aria-pressed') === 'true') return;
      setCycle(b.dataset.cycle);
      track('plan_cycle_toggle', { cycle: b.dataset.cycle });
    });
  });

  /* ---------- Preços: um preço por vez ----------
   * A pessoa escolhe a faixa de alunos e vê só aquele preço. Os valores vêm dos data-*
   * das faixas da tabela completa (dentro de "Ver todos os planos"), que seguem
   * lib/faixas.ts do app: assim há um lugar só para mudar preço. */
  var faixasBox = doc.querySelector('.faixas');
  var precoMes = doc.getElementById('preco-mes');
  var precoSub = doc.getElementById('preco-sub');
  // O limite de alunos anda junto com o preço: "R$ 34,90 por mês até 50 alunos".
  // Sem isso, quem é de campo lê o 34,90 como o preço do campo inteiro.
  var precoFaixa = doc.getElementById('preco-faixa');
  if (faixasBox && precoMes && precoSub && tiers.length) {
    var botoesFaixa = faixasBox.querySelectorAll('button[data-faixa]');
    var mostrarFaixa = function (i) {
      var t = tiers[i];
      if (!t) return;
      var d = t.dataset;
      botoesFaixa.forEach(function (b, k) { b.setAttribute('aria-checked', k === i ? 'true' : 'false'); b.tabIndex = k === i ? 0 : -1; });
      precoMes.textContent = 'R$\u00a0' + d.m;
      // "Até 50 alunos" → "até 50 alunos", ao lado do preço.
      var nome = t.querySelector('.tier-name').textContent.trim();
      if (precoFaixa) precoFaixa.textContent = nome.charAt(0).toLowerCase() + nome.slice(1);
      precoSub.textContent = 'No anual, R$\u00a0' + d.aTotal + ' de uma vez (R$\u00a0' + d.a + ' por mês). O limite soma sede e congregações.';
    };
    botoesFaixa.forEach(function (b, i) {
      b.addEventListener('click', function () {
        mostrarFaixa(i);
        track('preco_faixa', { faixa: b.textContent.trim() });
      });
      b.addEventListener('keydown', function (e) {
        var n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!n) return;
        e.preventDefault();
        var j = (i + n + botoesFaixa.length) % botoesFaixa.length;
        botoesFaixa[j].focus();
        botoesFaixa[j].click();
      });
    });
    faixasBox.hidden = false;
    mostrarFaixa(0);
  }
  var detalhe = doc.getElementById('planos-detalhe');
  if (detalhe) detalhe.addEventListener('toggle', function () {
    if (!detalhe.open) return;
    // A tabela abre abaixo da área visível: sem rolar até ela, parecia que nada aconteceu.
    var calmo = w.matchMedia('(prefers-reduced-motion: reduce)').matches;
    detalhe.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'start' });
    track('planos_detalhes', {});
  });

  /* ---------- FAQ ---------- */
  doc.querySelectorAll('.faq details').forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) track('faq_open', { question: d.querySelector('summary').textContent.trim() });
    });
  });

  /* ---------- Capa: a gravação da chamada e o total da secretaria ----------
   * A gravação (386 KB) só baixa quando aparece na tela. Toca duas vezes, sem som, com
   * um botão que pausa e repete. Quando o professor salva, a turma sai de "Pendente" e o
   * total sobe de 16 para 21. Com "menos movimento" ou economia de dados, nada toca
   * sozinho: a página mostra o total pronto e o botão. */
  var video = doc.getElementById('video-chamada');
  if (video) {
    var SALVOU = 12.75; // segundo da gravação em que a chamada é salva
    var playBtn = video.parentNode.querySelector('.video-play');
    var total = doc.getElementById('total');
    var totalN = doc.getElementById('total-n');
    var economia = !!(navigator.connection && navigator.connection.saveData);
    var carregado = false;
    var contou = false;
    var voltas = 0;
    var salvo = null;
    var mostrarTotal = function (ja) {
      if (!total || ja === salvo) return;
      total.classList.toggle('chegou', ja && salvo !== null);
      salvo = ja;
      total.classList.toggle('espera', !ja);
      totalN.textContent = ja ? '21' : '16';
    };
    var acompanhar = function () { if (carregado) mostrarTotal(video.ended || video.currentTime >= SALVOU); };
    var tocar = function (modo) {
      if (!carregado) { carregado = true; video.src = video.dataset.src; }
      var p = video.play();
      if (p && typeof p.catch === 'function') p.catch(function () { if (video.paused) { botao(); if (!video.currentTime) mostrarTotal(true); } });
      if (!contou) { contou = true; track('demo_video', { modo: modo }); }
    };
    // O botão está sempre à vista: pausa enquanto toca, toca quando está parado.
    var pausado = false;
    var botao = function () {
      if (!playBtn) return;
      playBtn.hidden = false;
      playBtn.setAttribute('aria-label', video.paused ? (video.ended ? 'Ver a gravação de novo' : 'Assistir à gravação da chamada') : 'Pausar a gravação');
      playBtn.querySelector('use').setAttribute('href', video.paused ? '#i-play' : '#i-pause');
      playBtn.classList.toggle('tocando', !video.paused);
    };
    video.addEventListener('playing', function () { botao(); acompanhar(); });
    video.addEventListener('pause', botao);
    video.addEventListener('timeupdate', acompanhar);
    video.addEventListener('ended', function () {
      mostrarTotal(true);
      botao();
      if (++voltas < 2) setTimeout(function () { if (!pausado) tocar('auto'); }, 1600);
    });
    if (playBtn) playBtn.addEventListener('click', function () {
      if (!video.paused) { pausado = true; video.pause(); return; }
      pausado = false;
      voltas = 1;
      tocar('toque');
    });
    if (reduced || economia || !('IntersectionObserver' in w)) {
      botao();
    } else {
      // Só começa com o celular quase inteiro à vista, para ninguém perder o primeiro toque.
      // Em tela baixa, onde ele não cabe, basta que ocupe boa parte dela.
      var alvo = Math.min(0.8, 0.8 * (w.innerHeight - 64) / video.offsetHeight);
      if (total) total.classList.add('espera'), totalN.textContent = '16', salvo = false;
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { if (voltas < 2 && !video.ended && !pausado) tocar('auto'); }
          else if (!video.paused) video.pause();
        });
      }, { threshold: alvo }).observe(video);
    }
  }

  /* ---------- Barra fixa do celular ----------
   * Aparece depois que o cartão da secretaria, no fim da capa, sai da tela (antes disso cobriria
   * a gravação) e some quando outro botão verde
   * ou o cartão de preço está à vista (um botão verde por tela, Brand Book), com o menu aberto ou no
   * rodapé. Com o aviso de cookies na tela, ele sobe para cima da barra (.barra-ligada no CSS). */
  var barra = doc.getElementById('sticky-cta');
  var heroCta = doc.getElementById('cta-hero');
  var fimCapa = doc.getElementById('total') || heroCta;
  var cartaoPreco = doc.querySelector('.preco');
  var verdesVisiveis = new Set();
  var rodapeVisivel = false;
  var precoVisivel = false;
  var barraLigada = false;
  function atualizarBarra() {
    if (!barra || !heroCta) return;
    var passouCapa = heroCta.getBoundingClientRect().bottom < 0 && fimCapa.getBoundingClientRect().bottom < 64;
    var menuAberto = menu && menu.classList.contains('open');
    var on = passouCapa && verdesVisiveis.size === 0 && !rodapeVisivel && !precoVisivel && !menuAberto;
    if (on === barraLigada) return;
    barraLigada = on;
    barra.classList.toggle('on', on);
    doc.documentElement.classList.toggle('barra-ligada', on);
    barra.inert = !on;
    barra.setAttribute('aria-hidden', on ? 'false' : 'true');
  }
  if (barra && heroCta && 'IntersectionObserver' in w) {
    barra.hidden = false;
    barra.inert = true;
    barra.setAttribute('aria-hidden', 'true');
    var vo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.target.tagName === 'FOOTER') rodapeVisivel = en.isIntersecting;
        else if (en.target === cartaoPreco) precoVisivel = en.isIntersecting;
        else if (en.isIntersecting) verdesVisiveis.add(en.target);
        else verdesVisiveis.delete(en.target);
      });
      atualizarBarra();
    });
    doc.querySelectorAll('main .btn-primary').forEach(function (b) { vo.observe(b); });
    if (cartaoPreco) vo.observe(cartaoPreco);
    var rodape = doc.querySelector('footer');
    if (rodape) vo.observe(rodape);
    w.addEventListener('scroll', atualizarBarra, { passive: true });
  }

  /* ---------- Visualização de seções ---------- */
  if ('IntersectionObserver' in w) {
    var seen = {};
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var id = en.target.getAttribute('data-section');
        if (en.isIntersecting && !seen[id]) { seen[id] = 1; track('section_view', { section: id }); so.unobserve(en.target); }
      });
    }, { threshold: 0, rootMargin: '-45% 0px -45% 0px' }); // a seção cruza a faixa central da tela
    doc.querySelectorAll('[data-section]').forEach(function (el) { so.observe(el); });
  }

  /* ---------- Até onde a pessoa leu, e por quanto tempo ----------
   * Responde "onde as pessoas param" sem gravar a sessão de ninguém: só a marca de
   * rolagem e, ao sair, a seção mais distante e a faixa de tempo. Nada identifica
   * o visitante, nada vai para o aparelho dele (o Umami não usa cookies).
   * As gravações de sessão do Umami custam US$ 200/mês (plano Business); isto é de graça.
   * Eventos: rolagem (até 4 por visita) e saida (1 por visita). */
  var marcos = [25, 50, 75, 100];
  var marcado = {};
  var maisLonge = 0;
  var entrou = Date.now();

  function alturaRolavel() {
    return Math.max(doc.documentElement.scrollHeight - w.innerHeight, 1);
  }
  function medirRolagem() {
    var pct = Math.min(100, Math.round((w.scrollY / alturaRolavel()) * 100));
    if (pct > maisLonge) maisLonge = pct;
    for (var i = 0; i < marcos.length; i++) {
      var m = marcos[i];
      if (pct >= m && !marcado[m]) { marcado[m] = 1; track('rolagem', { marco: m + '%' }); }
    }
  }
  var pendente = false;
  w.addEventListener('scroll', function () {
    if (pendente) return;
    pendente = true;
    w.requestAnimationFrame(function () { pendente = false; medirRolagem(); });
  }, { passive: true });
  medirRolagem();

  // Faixas, não o segundo exato: o que interessa é "saiu na hora" ou "leu com calma".
  function faixaDeTempo(seg) {
    return seg < 5 ? 'ate 5s' : seg < 15 ? '5 a 15s' : seg < 60 ? '15 a 60s' : seg < 180 ? '1 a 3min' : 'mais de 3min';
  }
  var saiuJa = false;
  function aoSair() {
    if (saiuJa) return;
    saiuJa = true;
    var ultima = 'hero';
    doc.querySelectorAll('[data-section]').forEach(function (el) {
      if (el.getBoundingClientRect().top < w.innerHeight * 0.55) ultima = el.getAttribute('data-section');
    });
    track('saida', {
      ate: ultima,
      rolou: Math.min(100, Math.round(maisLonge / 10) * 10) + '%',
      tempo: faixaDeTempo(Math.round((Date.now() - entrou) / 1000))
    });
  }
  // pagehide cobre o fechar e o voltar; visibilitychange cobre trocar de aba e o
  // navegador dentro do Instagram, que às vezes não dispara pagehide.
  w.addEventListener('pagehide', aoSair);
  doc.addEventListener('visibilitychange', function () { if (doc.visibilityState === 'hidden') aoSair(); });
})();
