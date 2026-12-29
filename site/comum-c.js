/* Percurso: alternativa C. Moldura e componentes comuns a todas as páginas.
   Cada página declara quem é em <body data-pagina="..."> e traz só o próprio conteúdo
   (<div class="app"><main>…</main></div>). Este arquivo monta, uma vez para todas:
   cabeçalho, menu, rodapé, barra em pílula, botão de voltar ao topo e aviso.
   Estado só em memória, nenhuma chamada de rede. */
'use strict';

window.PercursoC = (function () {
  const $ = (sel, raiz) => (raiz || document).querySelector(sel);
  const $$ = (sel, raiz) => Array.from((raiz || document).querySelectorAll(sel));
  const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pagina = document.body.dataset.pagina;
  const noAgendamento = pagina === 'agendar';

  // Rolagem suave, a não ser que o celular peça para reduzir movimento
  function comportamentoRolagem() {
    return reduzirMovimento.matches ? 'auto' : 'smooth';
  }

  // ---------------------------------------------------------------
  // Moldura: páginas, ícones e marcação comum
  // ---------------------------------------------------------------
  const PAGINAS = [
    { id: 'inicio', href: './', nome: 'Início' },
    { id: 'atendimento', href: 'atendimento.html', nome: 'Atendimento' },
    { id: 'duvidas', href: 'duvidas.html', nome: 'Dúvidas' }
  ];
  // Blocos do Início que entram no menu ("Nesta página")
  const BLOCOS_MENU = [
    ['o-que-e', 'O que é'],
    ['quem-e', 'Quem é Maria Clara'],
    ['como-ajuda', 'Como ela pode ajudar'],
    ['sessao', 'Como é uma sessão'],
    ['chegando', 'Como você se sente'],
    ['quiz', 'Quiz'],
    ['avaliacoes', 'Avaliações'],
    ['youtube', 'Canal no YouTube'],
    ['conversar', 'Contato']
  ];
  const ICONES = {
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
    fechar: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
    seta: '<svg class="seta" viewBox="0 0 20 12" width="20" height="12" aria-hidden="true" focusable="false"><path d="M1 6h18M14 1l5 5-5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    voltar: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    topo: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'
  };

  const listaPaginas = () => PAGINAS.map((p) =>
    '<li><a href="' + p.href + '"' + (p.id === pagina ? ' aria-current="page"' : '') + '>' + p.nome + '</a></li>'
  ).join('');

  // Cabeçalho: no Início, o nome, a linha e o ícone de menu; nas demais, Voltar e o ícone. Voltar leva à página
  // da C de onde a pessoa veio, no mesmo ponto (ver voltarParaOrigem); sem origem na C, ao Início.
  // O agendamento tem o cabeçalho próprio do fluxo, no HTML da página, e recebe só o ícone.
  const BOTAO_MENU =
    '<button type="button" class="botao-icone botao-redondo" id="botao-menu" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu">' + ICONES.menu + '</button>';
  const CABECALHO =
    '<header class="cabecalho cabecalho-c' + (pagina === 'inicio' ? ' cabecalho-inicio' : ' cabecalho-voltar') + '" id="cabecalho">' +
      (pagina === 'inicio' ?
        '<div class="cabecalho-marca">' +
          '<p class="topo-nome entrada" style="--ordem: 0">Maria Clara Vinotti</p>' +
          '<p class="topo-linha entrada" style="--ordem: 1">Parapsicóloga clínica do Sistema Grisa.</p>' +
        '</div>' :
        '<a class="botao-icone botao-redondo" href="./" id="voltar-cabecalho" aria-label="Voltar">' + ICONES.voltar + '</a>') +
      BOTAO_MENU +
    '</header>';

  // Menu, igual em todas as páginas: blocos do Início, páginas e, no fim, os atalhos.
  // No agendamento, "Agendar sessão" leva ao passo 1 sem perder o que já foi preenchido.
  const MENU =
    '<div class="menu-fundo" id="menu-fundo" hidden></div>' +
    '<nav class="menu menu-c" id="menu" aria-label="Menu" tabindex="-1" hidden>' +
      '<button type="button" class="botao-icone botao-redondo" id="botao-fechar-menu" aria-label="Fechar menu">' + ICONES.fechar + '</button>' +
      '<div class="menu-listas">' +
        '<p class="menu-grupo" id="menu-grupo-blocos">Nesta página</p>' +
        '<ul class="menu-blocos" aria-labelledby="menu-grupo-blocos">' +
          BLOCOS_MENU.map(([id, nome]) => '<li><a href="' + (pagina === 'inicio' ? '' : 'index.html') + '#' + id + '">' + nome + '</a></li>').join('') +
        '</ul>' +
        '<p class="menu-grupo" id="menu-grupo-paginas">Páginas</p>' +
        '<ul aria-labelledby="menu-grupo-paginas">' + listaPaginas() + '</ul>' +
      '</div>' +
      '<div class="menu-atalhos">' +
        '<a class="botao botao-principal" href="' + (noAgendamento ? '#/1' : 'agendar.html') + '">Agendar sessão</a>' +
        '<button type="button" class="botao botao-secundario" data-aviso="whatsapp">WhatsApp</button>' +
      '</div>' +
    '</nav>';

  // Rodapé: completo nas páginas; curto no agendamento (só o aviso do CVV e a linha legal)
  const RODAPE =
    '<footer class="rodape rodape-c' + (noAgendamento ? ' rodape-curto' : '') + '" id="rodape">' +
      (noAgendamento ? '' :
        '<p class="rodape-nome">Maria Clara Vinotti</p>' +
        '<p>Parapsicóloga clínica · Florianópolis e online</p>' +
        '<ul>' + listaPaginas() + '</ul>') +
      '<p class="aviso-crise">Este site não oferece atendimento imediato em situações de crise. Se precisar de ajuda agora, ligue 188 (CVV), 24 horas e gratuito, ou acesse <button type="button" class="link-inline" data-aviso="cvv">cvv.org.br</button>. Em emergência, procure o hospital mais próximo.</p>' +
      '<p class="rodape-legal">' +
        '<button type="button" class="link" data-aviso="pagina">Política de privacidade</button>' +
        '<span aria-hidden="true">·</span>' +
        '<button type="button" class="link" data-aviso="pagina">Termos de uso</button>' +
      '</p>' +
      (noAgendamento ? '' : '<p class="rodape-registro">Registro FATECPR · Associada à ABPSIG</p>') +
    '</footer>';

  // Elementos flutuantes (fora do agendamento)
  const FLUTUANTES = noAgendamento ? '' :
    '<div class="barra-pilula" id="barra-pilula">' +
      '<button type="button" class="botao botao-secundario" data-aviso="whatsapp">WhatsApp</button>' +
      '<a class="botao botao-principal" href="agendar.html">Agendar sessão</a>' +
    '</div>' +
    '<button type="button" class="botao-icone botao-redondo botao-redondo-contorno botao-topo" id="botao-topo" aria-label="Voltar ao topo">' + ICONES.topo + '</button>';

  const app = $('.app');
  if (noAgendamento) $('.fluxo-topo').insertAdjacentHTML('beforeend', BOTAO_MENU);
  else app.insertAdjacentHTML('afterbegin', CABECALHO);
  app.insertAdjacentHTML('beforeend', RODAPE);
  document.body.insertAdjacentHTML('beforeend', FLUTUANTES + MENU +
    '<div class="aviso" id="aviso" role="status" aria-live="polite"></div>');

  // Link que leva a outro lugar (.link-seta) e convite "Continue lendo": a seta, decorativa,
  // entra aqui, num lugar só
  $$('.link-seta, .convite-acao .quando-fechado').forEach((el) => el.insertAdjacentHTML('beforeend', ICONES.seta));

  // ---------------------------------------------------------------
  // Avisos das interações simuladas (mesmos textos da alternativa A)
  // ---------------------------------------------------------------
  const AVISOS = {
    whatsapp: 'Neste ponto abriria o WhatsApp.',
    maps: 'Neste ponto abriria o Google Maps.',
    video: 'Neste ponto o vídeo começaria.',
    avaliacoes: 'Neste ponto abririam as avaliações no Google.',
    youtube: 'Neste ponto abriria o canal no YouTube.',
    cvv: 'Neste ponto abriria o site do CVV.',
    pagina: 'Esta página ainda não existe no protótipo.'
  };
  const aviso = $('#aviso');
  let temporizadorAviso = null;

  function mostrarAviso(texto) {
    clearTimeout(temporizadorAviso);
    aviso.textContent = '';
    // Pequena pausa para o leitor de tela anunciar de novo uma mensagem repetida
    setTimeout(() => {
      aviso.textContent = texto;
      temporizadorAviso = setTimeout(() => { aviso.textContent = ''; }, 2500);
    }, 50);
  }

  document.addEventListener('click', (evento) => {
    const gatilho = evento.target.closest('[data-aviso]');
    if (!gatilho) return;
    evento.preventDefault();
    if (!menu.hidden) fecharMenu(true);
    const texto = AVISOS[gatilho.dataset.aviso];
    if (texto) mostrarAviso(texto);
  });

  // ---------------------------------------------------------------
  // Vídeo do YouTube: o player só é criado quando a pessoa toca no play
  // (nenhuma chamada ao YouTube antes disso; domínio sem cookies de rastreio)
  // ---------------------------------------------------------------
  document.addEventListener('click', (evento) => {
    const play = evento.target.closest('[data-video]');
    if (!play) return;
    const caixa = play.parentElement;
    const titulo = play.getAttribute('aria-labelledby');
    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(play.dataset.video) + '?autoplay=1&rel=0';
    iframe.title = titulo && document.getElementById(titulo) ? document.getElementById(titulo).textContent.trim() : 'YouTube';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    caixa.classList.add('video-carregado');
    caixa.replaceChildren(iframe);
    iframe.focus();
  });

  // ---------------------------------------------------------------
  // Menu (foco no painel ao abrir, Esc fecha, foco volta ao botão)
  // ---------------------------------------------------------------
  const botaoMenu = $('#botao-menu');
  const menu = $('#menu');
  const menuFundo = $('#menu-fundo');
  const barraPilula = $('#barra-pilula');
  const botaoTopo = $('#botao-topo');
  const fundoInerte = [$('.cabecalho'), $('#conteudo-principal'), $('#rodape'), barraPilula, botaoTopo];

  function abrirMenu() {
    menu.hidden = false;
    menuFundo.hidden = false;
    $('.menu-listas').scrollTop = 0; // abre sempre do começo
    botaoMenu.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-aberto');
    fundoInerte.forEach((el) => { if (el) el.inert = true; });
    menu.focus();
  }

  function fecharMenu(devolverFoco) {
    if (menu.hidden) return;
    menu.hidden = true;
    menuFundo.hidden = true;
    botaoMenu.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-aberto');
    fundoInerte.forEach((el) => { if (el) el.inert = false; });
    if (devolverFoco) botaoMenu.focus();
  }

  botaoMenu.addEventListener('click', abrirMenu);
  $('#botao-fechar-menu').addEventListener('click', () => fecharMenu(true));
  menuFundo.addEventListener('click', () => fecharMenu(true));
  menu.addEventListener('click', (evento) => {
    const item = evento.target.closest('a');
    if (!item) return;
    fecharMenu(false);
    // Mesmo bloco de antes: não há hashchange, então o foco é levado daqui
    if (item.hash && item.hash === location.hash && item.pathname === location.pathname) setTimeout(focarAncora, 0);
  });

  document.addEventListener('keydown', (evento) => {
    if (menu.hidden) return;
    if (evento.key === 'Escape') {
      evento.preventDefault();
      fecharMenu(true);
      return;
    }
    if (evento.key === 'Tab') {
      const focaveis = $$('a, button', menu);
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      if (evento.shiftKey && (document.activeElement === primeiro || document.activeElement === menu)) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primeiro.focus();
      }
    }
  });

  // ---------------------------------------------------------------
  // Barra flutuante em pílula: só aparece quando as ações principais da tela
  // (marcadas com data-acoes) estão fora de vista, para não repetir os mesmos
  // botões nem cobrir os da página. Espera também sair de vista o que tem data-sem-barra
  // (o cabeçalho do Início, que não tem botão). Fade de 200 ms; sem animação com "reduzir movimento".
  // ---------------------------------------------------------------
  if (barraPilula) {
    const acoes = $$('[data-acoes], [data-sem-barra]');
    if (!('IntersectionObserver' in window) || acoes.length === 0) {
      barraPilula.classList.add('visivel');
    } else {
      const visiveis = new Set();
      const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) visiveis.add(entrada.target);
          else visiveis.delete(entrada.target);
        });
        barraPilula.classList.toggle('visivel', visiveis.size === 0);
      }, { rootMargin: '-' + $('#cabecalho').offsetHeight + 'px 0px 0px 0px' });
      acoes.forEach((el) => observador.observe(el));
    }
  }

  // ---------------------------------------------------------------
  // Voltar ao topo: aparece quando a página desce; leva ao topo e o foco ao h1
  // ---------------------------------------------------------------
  if (botaoTopo) {
    let agendado = false;
    const atualizarTopo = () => {
      agendado = false;
      botaoTopo.classList.toggle('visivel', window.scrollY > window.innerHeight * 0.5);
    };
    window.addEventListener('scroll', () => {
      if (!agendado) { agendado = true; requestAnimationFrame(atualizarTopo); }
    }, { passive: true });
    atualizarTopo();
    botaoTopo.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: comportamentoRolagem() });
      const titulo = $('h1');
      if (titulo) titulo.focus({ preventScroll: true });
    });
  }

  // ---------------------------------------------------------------
  // Âncoras (#presencial, #etapas): ao chegar, o foco vai para o título do bloco
  // ---------------------------------------------------------------
  function focarAncora() {
    const alvo = location.hash.length > 1 && !location.hash.startsWith('#/') && document.getElementById(location.hash.slice(1));
    if (!alvo) return;
    // Um details (uma dúvida, as 8 etapas) chega aberto, com o foco no próprio botão
    if (alvo.tagName === 'DETAILS') {
      alvo.open = true;
      $('summary', alvo).focus({ preventScroll: true });
      return;
    }
    const titulo = alvo.matches('h1, h2, h3') ? alvo : $('h2, h3', alvo);
    if (titulo) titulo.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', focarAncora);
  // Na volta pelo histórico, vale o ponto em que a pessoa estava, e não a âncora
  window.addEventListener('load', () => { if (!voltando) focarAncora(); });

  // ---------------------------------------------------------------
  // Voltar ao mesmo ponto da página
  // ---------------------------------------------------------------
  // Quase sempre o navegador devolve a página como ela estava. Quando ele a monta de novo
  // (alguns navegadores dentro de aplicativos, aba descartada), tudo o que estava aberto
  // volta fechado e a altura guardada por ele cai no lugar errado. Por isso, cada página
  // anota na própria entrada do histórico (history.state, que some com a aba): o bloco que
  // estava à vista, a distância até o começo dele, o que estava aberto e o cartão da vez.
  // A opção escolhida em "Como você se sente hoje?" e o que foi escrito ali
  // nunca entram nessa anotação. O agendamento fica de fora: usa history.state para os passos.
  // Uma visita nova começa sem anotação: se há uma, a pessoa está voltando ou recarregou.
  const pontoGuardado = !noAgendamento && history.state && history.state.ponto;
  const voltando = Boolean(pontoGuardado);
  const blocos = () => $$('main > section');
  const topoNaPagina = (el) => el.getBoundingClientRect().top + window.scrollY;

  function guardarPonto() {
    const lista = blocos();
    // O bloco que a pessoa está lendo: o último que começa no terço de cima da tela, ou antes
    const linha = window.scrollY + window.innerHeight / 3;
    let bloco = 0;
    lista.forEach((el, i) => { if (topoNaPagina(el) <= linha) bloco = i; });
    const trilho = $('.trilho');
    const ponto = {
      bloco,
      distancia: Math.round(window.scrollY - topoNaPagina(lista[bloco])),
      altura: lista[bloco].offsetHeight,
      abertos: $$('main details[open][id], main [data-abre][aria-expanded="true"]').map((el) => el.id),
      trilho: trilho ? Math.round(trilho.scrollLeft) : 0
    };
    try {
      history.replaceState(Object.assign({}, history.state, { ponto }), '');
    } catch (erro) { /* limite de chamadas do navegador: vale a última anotação */ }
  }

  function irAoPonto(ponto) {
    const el = blocos()[ponto.bloco];
    if (!el) return;
    // Se o bloco ficou mais baixo (a resposta do seletor não é guardada), não passa do fim dele
    const encolheu = el.offsetHeight < ponto.altura;
    const distancia = encolheu ? Math.min(ponto.distancia, Math.max(0, el.offsetHeight - 120)) : ponto.distancia;
    window.scrollTo({ top: topoNaPagina(el) + distancia, behavior: 'instant' });
    const trilho = $('.trilho');
    if (trilho) {
      trilho.scrollTo({ left: ponto.trilho, behavior: 'instant' });
      trilho.dispatchEvent(new Event('scroll')); // atualiza o contador e as setas
    }
  }

  if (!noAgendamento) {
    if (voltando) {
      // Só enquanto a página é remontada: a altura em pixels do navegador cairia no lugar errado.
      // Depois volta a 'auto', senão o Safari do iPhone devolve a página da memória no topo.
      history.scrollRestoration = 'manual';
      document.addEventListener('DOMContentLoaded', () => {
        pontoGuardado.abertos.forEach((id) => {
          const el = document.getElementById(id);
          if (el && el.tagName === 'DETAILS') el.open = true;
        });
        // Botões que abrem no lugar: um deles já vem aberto, então também pode ser preciso fechar
        $$('main [data-abre]').forEach((el) => {
          const aberto = el.getAttribute('aria-expanded') === 'true';
          if (aberto !== pontoGuardado.abertos.includes(el.id)) el.click();
        });
        irAoPonto(pontoGuardado);
      });
    }
    // Página devolvida da memória, inteira: confere só a posição
    window.addEventListener('pageshow', (evento) => {
      const ponto = history.state && history.state.ponto;
      if (evento.persisted && ponto) irAoPonto(ponto);
    });
    window.addEventListener('load', () => {
      if (voltando) {
        irAoPonto(pontoGuardado);
        setTimeout(() => { history.scrollRestoration = 'auto'; }, 0);
      }
      let espera = null;
      const anotar = () => { clearTimeout(espera); espera = setTimeout(guardarPonto, 200); };
      window.addEventListener('scroll', anotar, { passive: true });
      document.addEventListener('toggle', anotar, true);
      document.addEventListener('click', (evento) => { if (evento.target.closest('[data-abre]')) anotar(); });
    });
    // Ao sair por um link, anota na hora
    document.addEventListener('click', (evento) => {
      if (evento.target.closest('a[href]')) guardarPonto();
    }, true);
  }

  // ---------------------------------------------------------------
  // Baralho de cartões empilhados (perguntas e resultado do quiz)
  // ---------------------------------------------------------------
  // Cada [data-carta] recebe data-pos conforme a distância até o cartão atual:
  // "0" na frente, "1" e "2" atrás (alinhados, um pouco abaixo), "atras" escondido, "saiu" (fora da tela, pela direita).
  // Só o cartão da frente fica fora do inert. Cartões que viram têm um botão
  // .carta-virar (aria-expanded) e um .carta-verso, que fica inert enquanto fechado.
  const DURACAO_TROCA = 650; // igual a --duracao-troca no CSS

  function virarCarta(carta, aberta) {
    carta.classList.toggle('virada', aberta);
    const botao = $('.carta-virar', carta);
    const verso = $('.carta-verso', carta);
    if (botao) botao.setAttribute('aria-expanded', String(aberta));
    if (verso) {
      // inert tira do foco e da árvore de acessibilidade; aria-hidden reforça para leitores mais antigos
      verso.inert = !aberta;
      if (aberta) verso.removeAttribute('aria-hidden');
      else verso.setAttribute('aria-hidden', 'true');
    }
  }

  // Volta à frente sem mostrar o giro (cartão que já saiu da frente)
  function desvirarSemAnimacao(carta) {
    carta.classList.add('sem-transicao');
    virarCarta(carta, false);
    void carta.offsetWidth;
    carta.classList.remove('sem-transicao');
  }

  function criarBaralho(raiz, opcoes) {
    opcoes = opcoes || {};
    let atual = 0;
    const cartas = () => $$('[data-carta]', raiz);

    function posicionar() {
      cartas().forEach((carta, i) => {
        const distancia = i - atual;
        carta.dataset.pos = distancia < 0 ? 'saiu' : (distancia > 2 ? 'atras' : String(distancia));
        carta.inert = distancia !== 0;
      });
    }

    // Avançar: o cartão da frente sai pela direita. Voltar: ele entra de novo por onde saiu.
    function irPara(indice) {
      const lista = cartas();
      if (indice < 0 || indice >= lista.length || indice === atual) return false;
      const anterior = lista[atual];
      const tinhaFoco = anterior.contains(document.activeElement);
      atual = indice;
      posicionar();
      // O novo cartão aparece sempre pela frente; o que saiu desvira depois de sair de vista
      if (anterior.classList.contains('virada')) {
        setTimeout(() => {
          if (cartas().indexOf(anterior) !== atual) desvirarSemAnimacao(anterior);
        }, reduzirMovimento.matches ? 0 : DURACAO_TROCA + 20);
      }
      if (tinhaFoco) {
        const botao = $('.carta-virar', lista[atual]);
        if (botao) botao.focus({ preventScroll: true });
      }
      if (opcoes.aoMudar) opcoes.aoMudar(atual);
      return true;
    }

    raiz.addEventListener('click', (evento) => {
      const botao = evento.target.closest('.carta-virar');
      if (!botao) return;
      const carta = botao.closest('[data-carta]');
      if (opcoes.aoVirar) opcoes.aoVirar(carta);
      else virarCarta(carta, !carta.classList.contains('virada'));
    });

    posicionar();
    return {
      irPara,
      atual: () => atual,
      total: () => cartas().length,
      carta: (i) => cartas()[i === undefined ? atual : i],
      virar: virarCarta,
      desvirar: desvirarSemAnimacao,
      reiniciar() {
        cartas().forEach(desvirarSemAnimacao);
        atual = 0;
        posicionar();
      }
    };
  }

  // ---------------------------------------------------------------
  // Voltar para a área de onde a pessoa veio
  // ---------------------------------------------------------------
  // Se a página anterior é da própria C, Voltar usa o histórico do navegador: a pessoa
  // volta à mesma página e ao mesmo ponto em que estava (por exemplo, ao convite do quiz
  // no meio do Início), e não ao topo. Sem página anterior da C (link direto, outra aba),
  // vai para o Início. "entradas" = quantas entradas do histórico a própria página criou
  // (o agendamento cria uma por passo).
  function veioDaC() {
    try {
      const ref = new URL(document.referrer);
      return ref.origin === location.origin && ref.pathname.includes('/site/') && ref.pathname !== location.pathname;
    } catch (erro) {
      return false;
    }
  }

  function voltarParaOrigem(entradas) {
    if (veioDaC() && history.length > 1) history.go(-(1 + (entradas || 0)));
    else location.href = './';
  }

  const voltarCabecalho = $('#voltar-cabecalho');
  if (voltarCabecalho) {
    voltarCabecalho.addEventListener('click', (evento) => {
      evento.preventDefault();
      voltarParaOrigem(0);
    });
  }

  return { $, $$, comportamentoRolagem, criarBaralho, voltarParaOrigem };
})();
