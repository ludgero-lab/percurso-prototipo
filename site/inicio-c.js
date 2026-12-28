/* Percurso: alternativa C, Início.
   Estado só em memória, nenhuma chamada de rede. */
'use strict';

(function () {
  const { $, $$, comportamentoRolagem } = window.PercursoC;

  // ---------------------------------------------------------------
  // Com o que você está chegando hoje?
  // Opções e respostas vêm de conteudo-seletor.js (textos da cliente, fora do HTML).
  // ---------------------------------------------------------------
  const OPCOES = window.PercursoConteudo.seletor;
  const grupo = $('#chips-sentimento');

  OPCOES.forEach((opcao) => {
    const rotulo = document.createElement('label');
    rotulo.className = 'chip';
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'sentimento';
    radio.value = opcao.id;
    const texto = document.createElement('span');
    texto.textContent = opcao.rotulo;
    rotulo.append(radio, texto);
    grupo.append(rotulo);
  });

  const areaResposta = $('#resposta-sentimento');
  let textoResposta = null;
  let campo = null;
  let rotuloCampo = null;

  // O campo (hoje só em "Outro motivo") tem rótulo visível vindo do conteúdo e,
  // abaixo, "Conversar no WhatsApp" (aviso simulado; no site final, a mensagem
  // vai pré-preenchida com o texto escrito)
  function criarCartaoResposta() {
    areaResposta.innerHTML =
      '<div class="cartao-c cartao-resposta">' +
        '<p id="texto-sentimento"></p>' +
        '<div class="campo campo-outros" id="campo-outros" hidden>' +
          '<label for="motivo-busca" id="rotulo-motivo"></label>' +
          '<p class="apoio" id="aviso-motivo">Se você tocar em “Conversar no WhatsApp”, o que escrever aqui vai junto na mensagem. Se não tocar, nada é enviado.</p>' +
          '<textarea id="motivo-busca" rows="3" autocomplete="off" aria-describedby="aviso-motivo"></textarea>' +
          '<button type="button" class="botao botao-secundario" data-aviso="whatsapp">Conversar no WhatsApp</button>' +
        '</div>' +
        '<div class="resposta-acoes">' +
          '<a class="link" href="#sessao" id="ver-como-funciona">Ver como funciona</a>' +
          '<a class="link" href="quiz.html">Fazer o quiz de autoconhecimento</a>' +
        '</div>' +
      '</div>';
    textoResposta = $('#texto-sentimento');
    campo = $('#campo-outros');
    rotuloCampo = $('#rotulo-motivo');
  }

  grupo.addEventListener('change', (evento) => {
    const opcao = OPCOES.find((item) => item.id === evento.target.value);
    if (!opcao) return;
    if (!textoResposta) criarCartaoResposta();
    textoResposta.textContent = opcao.texto;
    campo.hidden = !opcao.campo;
    rotuloCampo.textContent = opcao.campo || '';
    mostrarResposta();
  });

  // Com muitas opções, a resposta pode nascer abaixo da dobra (e da barra em pílula):
  // rola só o necessário para ela aparecer, sem tirar o título do cartão da tela
  function mostrarResposta() {
    const cartao = areaResposta.firstElementChild;
    if (!cartao) return;
    const caixa = cartao.getBoundingClientRect();
    const limiteBaixo = window.innerHeight - 112;   // espaço da barra em pílula
    const deslocar = Math.min(caixa.bottom - limiteBaixo, caixa.top - 96);
    if (deslocar > 0) window.scrollBy({ top: deslocar, behavior: comportamentoRolagem() });
  }

  // "Ver como funciona": rola até "Como é uma sessão" e leva o foco ao título
  areaResposta.addEventListener('click', (evento) => {
    if (!evento.target.closest('#ver-como-funciona')) return;
    evento.preventDefault();
    $('#sessao').scrollIntoView({ behavior: comportamentoRolagem(), block: 'start' });
    $('#titulo-sessao').focus({ preventScroll: true });
  });

  // ---------------------------------------------------------------
  // As 8 etapas: "Ler mais" completa cada linha com o detalhe, no mesmo lugar
  // ---------------------------------------------------------------
  const botaoEtapas = $('#etapas-mais');
  botaoEtapas.addEventListener('click', () => {
    const aberto = $('#lista-etapas').classList.toggle('com-detalhe');
    botaoEtapas.setAttribute('aria-expanded', String(aberto));
  });

  // ---------------------------------------------------------------
  // "Aqui você pode falar à vontade": cartões lado a lado
  // ---------------------------------------------------------------
  // A rolagem lateral é a do navegador (dedo, trackpad, teclado). Aqui ficam só as setas,
  // o contador e o arrastar com o mouse.
  const trilho = $('#trilho-a-vontade');
  const cartoes = $$('.trilho-lista > li', trilho);
  const contador = $('#contador-cartoes');
  const botaoAnterior = $('#cartao-anterior');
  const botaoProximo = $('#cartao-proximo');
  let cartaoAtual = 0;

  // Posição de rolagem que deixa o cartão i no começo da coluna (o último para no fim do trilho)
  const posicaoDo = (i) => Math.min(
    cartoes[i].offsetLeft - cartoes[0].offsetLeft,
    trilho.scrollWidth - trilho.clientWidth
  );

  function irParaCartao(i) {
    const alvo = Math.max(0, Math.min(cartoes.length - 1, i));
    trilho.scrollTo({ left: posicaoDo(alvo), behavior: comportamentoRolagem() });
  }

  function atualizarTrilho() {
    const distancias = cartoes.map((_, i) => Math.abs(posicaoDo(i) - trilho.scrollLeft));
    const maisPerto = distancias.indexOf(Math.min(...distancias));
    if (maisPerto === cartaoAtual) return;
    cartaoAtual = maisPerto;
    contador.textContent = 'Cartão ' + (cartaoAtual + 1) + ' de ' + cartoes.length;
    const foco = document.activeElement;
    botaoAnterior.disabled = cartaoAtual === 0;
    botaoProximo.disabled = cartaoAtual === cartoes.length - 1;
    // Nas pontas, a seta com foco é desativada: o foco passa para a outra
    if (foco === botaoAnterior && botaoAnterior.disabled) botaoProximo.focus({ preventScroll: true });
    if (foco === botaoProximo && botaoProximo.disabled) botaoAnterior.focus({ preventScroll: true });
  }

  trilho.addEventListener('scroll', atualizarTrilho, { passive: true });
  botaoAnterior.addEventListener('click', () => irParaCartao(cartaoAtual - 1));
  botaoProximo.addEventListener('click', () => irParaCartao(cartaoAtual + 1));

  // Arrastar com o mouse (com o dedo, a rolagem nativa já faz isso)
  let arraste = null;
  let ignorarClique = false;
  trilho.addEventListener('dragstart', (evento) => evento.preventDefault());
  trilho.addEventListener('pointerdown', (evento) => {
    if (evento.pointerType !== 'mouse' || evento.button !== 0) return;
    arraste = { x: evento.clientX, rolagem: trilho.scrollLeft, cartao: cartaoAtual, moveu: false };
  });
  window.addEventListener('pointermove', (evento) => {
    if (!arraste) return;
    const dx = evento.clientX - arraste.x;
    if (!arraste.moveu && Math.abs(dx) < 6) return;
    arraste.moveu = true;
    trilho.classList.add('arrastando');
    trilho.scrollLeft = arraste.rolagem - dx;
  });
  function soltar(evento) {
    if (!arraste) return;
    const { x, cartao, moveu } = arraste;
    arraste = null;
    if (!moveu) return;
    const dx = evento.clientX - x;
    // O clique que o navegador gera ao soltar não abre o link do cartão
    ignorarClique = true;
    setTimeout(() => { ignorarClique = false; }, 0);
    const passo = Math.abs(dx) < 40 ? 0 : (dx < 0 ? 1 : -1);
    // Arraste longo: vale o cartão que ficou mais perto
    irParaCartao(Math.abs(cartaoAtual - cartao) > 1 ? cartaoAtual : cartao + passo);
    // O encaixe só volta quando a rolagem termina, para não haver salto
    const encaixar = () => trilho.classList.remove('arrastando');
    if ('onscrollend' in window) trilho.addEventListener('scrollend', encaixar, { once: true });
    setTimeout(encaixar, 600);
  }
  window.addEventListener('pointerup', soltar);
  window.addEventListener('pointercancel', soltar);
  trilho.addEventListener('click', (evento) => {
    if (!ignorarClique) return;
    evento.preventDefault();
    evento.stopPropagation();
  }, true);

})();
