/* Percurso: alternativa C, agendamento em três passos (#/1, #/2, #/3).
   A lógica dos passos (calendário, fusos, validação, resumo) vem de ../agendamento.js;
   aqui ficam só a navegação, o cabeçalho do fluxo e o bloco flutuante do passo 1.
   Estado só em memória: nada é salvo nem enviado. */
'use strict';

(function () {
  const { $, $$, voltarParaOrigem } = window.PercursoC;

  const PASSOS = {
    1: { nome: 'Modalidade, dia e horário', progresso: 33 },
    2: { nome: 'Seus dados', progresso: 66 },
    3: { nome: 'Solicitação enviada', progresso: 100 }
  };

  const fluxo = window.Agendamento.criar({
    irParaPasso: (passo) => { location.hash = '#/' + passo; }
  });

  // Cada passo novo cria uma entrada no histórico. "nivel" conta quantas o fluxo criou
  // desde a chegada (guardado em history.state), para "Voltar" no passo 1 devolver a
  // pessoa à página de origem, no mesmo ponto em que estava.
  let nivel = 0;
  let substituindo = false;
  function substituir(hash) {
    substituindo = true;
    location.replace(hash);
  }
  const estado = fluxo.estado;

  const botaoVoltar = $('#botao-voltar');
  const tituloFluxo = $('#titulo-fluxo');
  const tituloFluxoTexto = $('#titulo-fluxo-texto');
  const passoTexto = $('#passo-texto');
  const progresso = $('.progresso');
  const progressoBarra = $('#progresso-barra');
  const blocoPasso1 = $('#rodape-passo1');

  // "Agendar online" chega com ?modalidade=online: abre o passo 1 com Online marcado
  if (new URLSearchParams(location.search).get('modalidade') === 'online') {
    estado.modalidade = 'online';
  }
  if (location.search || !/^#\/[123]$/.test(location.hash)) {
    history.replaceState({ nivel: 0 }, '', location.pathname + '#/1');
  } else {
    history.replaceState({ nivel: 0 }, '', location.href);
  }

  let primeiraVez = true;

  function aplicarPasso() {
    // Entrada nova (passo seguinte) recebe o próximo nível; ao andar pelo histórico,
    // vale o nível guardado; uma substituição mantém o nível atual
    if (history.state && typeof history.state.nivel === 'number') {
      nivel = history.state.nivel;
    } else {
      if (!substituindo) nivel += 1;
      history.replaceState({ nivel }, '', location.href);
    }
    substituindo = false;
    const passo = Number(location.hash.replace('#/', ''));
    if (!PASSOS[passo]) {
      substituir('#/1');
      return;
    }
    // Depois do envio, voltar (pelo navegador) leva ao Início
    if (estado.enviado && passo !== 3) {
      fluxo.zerar();
      location.replace('./');
      return;
    }
    if (passo === 2 && !fluxo.passo1Completo()) {
      substituir('#/1');
      return;
    }
    if (passo === 3 && !estado.enviado) {
      substituir('#/1');
      return;
    }

    $$('[data-passo]').forEach((secao) => { secao.hidden = Number(secao.dataset.passo) !== passo; });

    // Cabeçalho: no passo 3 não há Voltar, e o h1 é "Solicitação enviada"
    const ultimo = passo === 3;
    botaoVoltar.hidden = ultimo;
    tituloFluxo.hidden = ultimo;
    tituloFluxoTexto.hidden = !ultimo;
    passoTexto.textContent = 'Passo ' + passo + ' de 3 · ' + PASSOS[passo].nome;
    progresso.setAttribute('aria-valuenow', String(PASSOS[passo].progresso));
    progressoBarra.style.width = PASSOS[passo].progresso + '%';

    fluxo.entrarNoPasso(passo);
    atualizarEspacoBloco();

    window.scrollTo(0, 0);
    if (!primeiraVez) {
      const h1 = $$('h1').find((el) => el.getClientRects().length > 0);
      if (h1) h1.focus({ preventScroll: true });
    }
    primeiraVez = false;
  }

  // Passo 2: volta ao passo 1 pelo histórico. Passo 1: volta à página de origem.
  botaoVoltar.addEventListener('click', () => {
    if (location.hash === '#/2' && nivel > 0) history.back();
    else if (location.hash === '#/2') location.hash = '#/1';
    else voltarParaOrigem(nivel);
  });

  $('#voltar-inicio').addEventListener('click', () => {
    fluxo.zerar();
    location.href = './';
  });

  // Espaço no fim da página para o bloco flutuante do passo 1 não esconder o rodapé
  function atualizarEspacoBloco() {
    const visivel = blocoPasso1.getClientRects().length > 0;
    const altura = visivel ? blocoPasso1.offsetHeight + 16 : 0;
    document.documentElement.style.setProperty('--altura-barra', altura + 'px');
  }
  if ('ResizeObserver' in window) new ResizeObserver(atualizarEspacoBloco).observe(blocoPasso1);
  window.addEventListener('resize', atualizarEspacoBloco);

  window.addEventListener('hashchange', aplicarPasso);
  aplicarPasso();
})();
