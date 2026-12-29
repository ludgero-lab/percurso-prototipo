# Alternativa C: o que muda em relação à B e à A

A C parte de uma cópia da B (congelada como registro) e aplica a revisão de [`docs/especificacao-alternativa-c.md`](../docs/especificacao-alternativa-c.md), que é a fonte da verdade para telas, textos e interações. Este arquivo registra só o que a especificação não diz: as decisões de implementação, os riscos para o teste e o que ainda está em aberto.

Publicação: <https://ludgero-lab.github.io/percurso-prototipo/site/>

A pasta se chama `site/` (antes `alternativa-c/`) para o link do teste não mostrar "alternativa C" às pessoas participantes. O nome "alternativa C" continua na documentação.

A C é um site completo: Início, quiz, páginas internas (Atendimento e Dúvidas) e agendamento, todos com a mesma linha visual e de usabilidade. O único link que sai da C é o do canal no YouTube.

## 0. Revisão de 28/12 (vale sobre o resto deste arquivo e sobre a especificação)

### Rodada de 29/12: itens que abrem e linha do tempo

Onde houver diferença, a rodada mais recente vale sobre as de baixo.

- **Convites:** em "Quem é", "Quer conhecer essa história?". A especificação desta rodada citava o sinal +, mas a seta tinha sido pedida logo antes; ficou a seta.
- **Como ela pode ajudar:** botões com `aria-expanded`, e não `details`, para abrir um por vez em qualquer navegador. A volta de outra página devolve o item que estava aberto, ou nenhum (`comum-c.js`).
- **8 etapas:** saíram "Cada pessoa segue no seu ritmo." e o "Ler mais". Os números são decorativos: o leitor de tela já anuncia a posição na lista.
- **Convite do quiz:** novo texto em "O que é o quiz?"; o aviso sobre as respostas saiu dali e virou nota abaixo do box, sempre à vista. A abertura de `quiz.html` ganhou os mesmos textos e manteve "Não existe resposta certa".

### Quinta rodada de 28/12: um cartão a menos e seta no convite

- **"Online ou no consultório: você escolhe":** o cartão saiu; ficam três em "Aqui você pode falar à vontade". No Início, online ou presencial continua em "O que é" e em "Como é uma sessão"; o bairro e a rota ficam só em Atendimento.
- **Convite:** "Continue lendo e entenda melhor", com a seta dos links logo depois do texto. "Continue lendo", em "Quem é", ganhou a mesma seta, para os dois ficarem iguais. Aberto, continua "Recolher" com −. Observar no teste se alguém espera ir para outra página.

### Quarta rodada de 28/12: nome ao lado do menu e convite

- **Topo do Início:** nome e linha à esquerda do ícone de menu, na faixa que já ficava fixa; por isso, continuam à vista na rolagem. A linha tem 15 px para caber inteira a 375 px.
- **Convite no lugar do "Ler mais":** em "O que é" e "Quem é". Aberto, a linha de convite some ("Quer saber mais?" acima de "Recolher" não faria sentido), mas guarda o espaço, para "Recolher" ficar sob o dedo. O "Ler mais" das 8 etapas não mudou.

### Terceira rodada de 28/12: menu, links e ajustes do cabeçalho

- **Menu:** saíram os três links à vista; o ícone voltou, com o mesmo menu em todas as páginas, inclusive no agendamento, que antes não tinha. Ali, "Agendar sessão" leva ao passo 1 sem apagar o que foi preenchido; sair para outra página apaga, como o "Voltar" já fazia.
- **Painel do menu:** o botão "Fechar" do fim virou um X no alto, no lugar do ícone, porque o fim ficou para os atalhos. As listas rolam e os atalhos ficam sempre à vista.
- **"Nesta página"** aparece com esse nome também nas páginas internas, embora leve ao Início. Observar no teste se confunde.
- **Cabeçalho do Início:** nome mais alto; "Parapsicóloga clínica do Sistema Grisa."; parágrafo à esquerda.
- **Seletor:** a resposta ficou sem "Ver como funciona" e "Fazer o quiz de autoconhecimento". O quiz continua com o bloco próprio e no menu.
- **Link com seta (`.link-seta`):** padrão no `CLAUDE.md`. "Ver as 8 etapas" de Dúvidas tem seta porque leva ao Início; o do Início abre no lugar e não mudou.

### Segunda rodada de 28/12: cabeçalho, "Quem é" e seletor

- **Cabeçalho do Início:** estrutura do hero iceberg, sem foto, sem moldura e sem "Agendar sessão". Menu à vista (Sobre, Atendimentos, Contato) no lugar do ícone, só no Início; Dúvidas fica no rodapé. O menu continua fixo no alto na rolagem, como o ícone era. A altura passou a ser a do conteúdo: sem a foto, a tela cheia deixaria um vazio.
- **Efeito de recolher na rolagem:** já não existia no código, só num comentário, que saiu.
- **Barra em pílula:** dependia do botão retirado para saber quando aparecer e surgiria sobre o cabeçalho já na abertura. Agora também espera sair de vista o que tem `data-sem-barra` (o cabeçalho do Início).
- **`img/topo.jpg`:** nenhuma página usa mais. O arquivo ficou no repositório.
- **Quem é:** textos novos à vista e no "Ler mais". Saíram do "Ler mais" a biografia em primeira pessoa e "Como eu trabalho"; sigilo e ausência de julgamento continuam em "Aqui você pode falar à vontade".
- **Seletor:** título "Como você se sente hoje?" e novo texto de apoio. Opções, respostas e funcionamento iguais. O id do bloco continua `chegando`.

### Primeira rodada de 28/12

**Ordem do Início:** topo · O que é a parapsicologia clínica? · Quem é Maria Clara Vinotti · Como ela pode ajudar · Como é uma sessão · Com o que você está chegando hoje? · Aqui você pode falar à vontade · Quiz · O que dizem no Google · YouTube · Quer conversar antes de marcar? · rodapé com o CVV. Vale também para o site final.

- **Baralho de flash cards:** saiu do Início; o conteúdo aparece direto nos blocos 2 a 5. A peça do baralho continua só no quiz.
- **O que é:** o "Ler mais" traz o texto da Maria Clara exato, sem as correções de grafia feitas em Dúvidas.
- **Quem é:** foto tratada em tons de cinza (`img/maria-clara.jpg`), segunda exceção à regra de "sem fotos". O "Ler mais" traz o conteúdo de `sobre.html`, sem reescrever.
- **Como é uma sessão:** "Ver as 8 etapas" abre só os nomes; "Ler mais" completa as frases no lugar. "Ver como funciona" e o link de Dúvidas (`./#etapas`) chegam aqui.
- **Seletor:** nova frase de apoio. É verdadeira: a opção fica só na memória da página. O texto de "Outro motivo" vai para o WhatsApp no site final, então há um aviso junto do campo (rascunho nosso). Em "Só estou conhecendo" (rascunho nosso), "Os cartões abaixo explicam" virou "O começo desta página explica", porque a explicação mudou de lugar.
- **Aqui você pode falar à vontade:** quatro cartões lado a lado, sem virar, com setas logo abaixo e o próximo à mostra. Os três primeiros têm letra maior, para ocupar a altura do quarto, que tem mais texto. "Online ou no consultório" virou o quarto cartão.
- **Quiz:** convite em cartão escuro com seis passos numerados, para não parecer o seletor. Mesmas perguntas.
- **Google:** faixa própria, nota grande e as duas avaliações à vista, sem rolagem lateral.
- **YouTube:** os dois botões abrem https://www.youtube.com/@MariaClaraParapsi em outra aba. O de inscrição só mostrava um aviso; o endereço veio do canal do vídeo que já estava na página.
- **"Agendar" no Início:** só no topo, na barra em pílula e no bloco de contato. Saiu "Agendar online".
- **Páginas removidas:** `sobre.html`, `conteudo.html` e `conteudo-c.js`. No site final, reavaliar uma página própria sobre ela, por causa da busca do Google.
- **Atendimento:** horários (agora com "Você vê os horários no seu fuso."), endereço com mapa e rota, e pacote.
- **Voltar ao mesmo ponto:** se o navegador remonta a página, `comum-c.js` recupera o bloco, o que estava aberto e o cartão da vez, anotados em `history.state`. A opção e o texto do seletor nunca entram ali. Não deixar `history.scrollRestoration` em `manual` depois de carregar: o Safari do iPhone passa a voltar no topo.
- **Separação:** faixa cinza entre os blocos do Início, no lugar de só respiro.

## 1. Em aberto (para validar com a Maria Clara)

0. Textos propostos em 28/12, aprovados e ainda não validados por ela: linha, chamada e parágrafo do cabeçalho; "Quem é Maria Clara Vinotti" (à vista e "Ler mais"); título e apoio do seletor.
1. Textos em rascunho: biografia, trajetória, respostas dos sentimentos, versos dos cartões, perguntas e resultados do quiz, e os textos novos de "Aqui você pode falar à vontade", "Conheça meu canal no YouTube" com o texto de convite (confirmar se os temas citados estão no canal) e a abertura de Conteúdo.
2. Rótulos ainda em definição no seletor: "Não encontro meu lugar no mundo" (provisório) e "Só estou conhecendo" (texto em rascunho); os dois estão em primeira pessoa, que o registro combinado evita. E, no site final, o texto escrito em "Outro motivo" seguir pré-preenchido na mensagem do WhatsApp.
3. Se o quiz entra no MVP (estava previsto para a V2).
4. Texto do aviso do CVV no rodapé.
5. Evolução para um segundo momento: dar à Maria Clara acesso às respostas do quiz de quem autorizar. Exige guardar dados sobre sentimentos, consentimento específico e destacado e revisão de LGPD.
6. Conferir a adaptação do retorno de 23/11 (seção 3, "Retorno da Maria Clara"), em especial os trechos que ficaram de fora por prometerem resultado.

## 2. Riscos para o teste

- **Altura do baralho do quiz:** os cartões ocupam a mesma célula, então o cartão do resultado tem a altura da pergunta mais longa e fica com espaço em branco quando há um só tema.

- **Termos clínicos nas opções:** "Depressão", "Síndrome do pânico" e "Ansiedade" vêm da Maria Clara. Podem levar a pessoa a esperar um tratamento de saúde; nas duas primeiras, o texto dela encaminha para avaliação médica. O 188 fica só no rodapé. Observar no teste como as pessoas leem essas opções.

## 3. Decisões que a especificação não definia

**Avaliações do Google (A e C)**
- A seção comporta dois cartões. Das três avaliações reais recebidas, entraram as de Ana Esther Pithan e Nestor Jose Rech, com o texto exato. A de Carla Maranhão ficou de fora: o erro de digitação ("tem medo ajudado"), mantido exato, poderia confundir no teste. A linha de cima mostra "5,0 · 7 avaliações", como no perfil.

**Seletor "Como você se sente hoje?" (retorno de 24/11)**
- Os textos saíram do código para `conteudo-seletor.js`, lido por `inicio-c.js`, que monta os chips e as respostas. Cada item tem id, rótulo, texto, status e, em "Outro motivo", o rótulo do campo.
- Opções: "Outros" virou "Outro motivo" e "Traumas" voltou a "Traumas diversos". "Encontrar sentido para a vida" e "Não encontro meu lugar no mundo" chegaram a ser fundidas em "Falta de sentido na vida"; a fusão foi desfeita (são experiências diferentes) e as duas voltaram como opções próprias: 9 no total.
- Textos revistos com a cliente: nada em primeira pessoa do singular, nenhuma concordância que presuma o gênero, textos mais curtos.
- "Outro motivo": a primeira frase do texto dela fica no cartão e a segunda vira o rótulo do campo, para o texto ficar exato e o campo ter rótulo visível. Saiu o rótulo que tínhamos escrito.
- A linha do 188 que aparecia em Depressão e Síndrome do pânico saiu: o 188 fica só no rodapé.
- A 375 px, todas as respostas cabem no cartão sem rolagem interna: a maior é a de Síndrome do pânico, com 39 palavras (7 linhas).

**Retorno da Maria Clara (23/11): onde cada pedido entrou**
- Regra seguida: o topo, área mais nobre, não muda; o que é complementar desce de nível (cartão, página Dúvidas).
- **Três frases para o Início** ("conduzir o seu caminho…", "sintonizar…", "aliviar tensões…"): viraram a lista do verso do cartão "Como ela pode ajudar?", no lugar do texto antigo, que repetia os sentimentos já listados nas opções. Ficou "Sem prometer milagres" na abertura, para manter o equilíbrio.
- **Opções de "Com o que você está chegando hoje?"**: as oito dela, com rótulos curtos de chip ("Traumas" em vez de "Traumas diversos", "Não encontro meu lugar no mundo" em primeira pessoa, "Síndrome do pânico" com a grafia usual). "Só estou conhecendo" continua, como saída para quem não quer se rotular.
- **"O que é parapsicologia clínica?"**: o cartão traz um resumo de três frases, com as duas que ela destacou em negrito; o texto completo fica em Dúvidas, que o link "Mais dúvidas" abre já na pergunta.
- **"Mais dúvidas"**: dividido em duas dúvidas novas, para cada resposta caber num cartão que abre: "Como o Sistema Grisa vê a pessoa?" e "E os fenômenos paranormais?". As perguntas são nossas; as respostas são o texto dela.
- **Dúvidas, retorno de 24/11:** "ao lado de todas as ciências" no lugar de "para além" (no texto atual, "Ela vai além das ciências" virou "Ela está ao lado de todas as ciências"); a frase da precognição passou a ser a dela, exata. Os dois títulos novos seguem provisórios.
- **Revisão de usabilidade (heurísticas de Nielsen):** três correções no protótipo. A resposta da opção, que nascia abaixo da dobra com 9 opções, agora entra na tela; o campo de "Outros" ganhou o botão "Conversar no WhatsApp", para o texto ter destino; frases de 55 a 70 palavras em Dúvidas foram divididas. O resto (rótulos, número de opções, credibilidade dos textos) está no documento "Retorno da Maria Clara: comparativo e decisões", para decidir com ela.
- **Revisão:** só grafia e concordância, sem mudar o sentido: "funciona como dois - 0 consciente" → "funciona como duas: a consciente"; "através da" → "por meio da"; "alheio" → "alheios"; "livre arbítrio" → "livre-arbítrio"; "ordem físico" → "ordem física"; "programações ameaçadores" → "ameaçadoras"; "telepatias desconfortantes" → "desconfortáveis"; frases longas divididas.
- **Fora, por prometerem resultado (regra do projeto):** "para começar a desfrutar de resultados melhores, podendo inclusive ajudar pessoas que se encontram em situação de perigo" e "significando que você pode mudar ou alterar o resultado final". Voltam se a Maria Clara confirmar, com a redação dela.

**Estrutura**
- Cabeçalho, menu, rodapé, barra em pílula, voltar ao topo e aviso são montados uma vez só por `comum-c.js`, a partir de `<body data-pagina>`. Cada página traz só o próprio conteúdo.
- O agendamento usa a mesma lógica da A (`../agendamento.js`); a C cuida só da navegação entre os passos e do visual.
- "Voltar" no cabeçalho das páginas internas e do quiz, e no passo 1 do agendamento, usa o histórico do navegador: a pessoa volta à página da C de onde veio e ao mesmo ponto em que estava (por exemplo, ao convite do quiz no meio do Início), e não ao topo. Sem página anterior da C (link direto ou nova aba), vai ao Início. No agendamento, cada passo é uma entrada do histórico (contada em `history.state`), e "Voltar" no passo 1 pula todas elas de uma vez.

**Imagem do topo (saiu na segunda rodada de 28/12; fica como registro)**
- A foto original (paisagem, busto à esquerda, em cores) foi convertida para tons de cinza e recortada em retrato com o busto no centro e a parede de cima reduzida, para a figura caber inteira acima do painel de texto no celular (390 × 844). A mesa continua para baixo com a cor média dela, numa mistura gradual. Em telas mais baixas (667 px), o painel cobre parte do busto.

**Vídeo do canal**
- O player é criado só no toque, a partir de `youtube-nocookie.com`; antes disso, nenhuma chamada ao YouTube. O título do iframe é o título do vídeo mostrado abaixo dele (h3).
- "Inscreva-se no canal" é secundário no Início: a ação principal (escura) continua reservada para "Agendar sessão". Na página Conteúdo da C, o mesmo botão também diz "Inscreva-se no canal", para a C falar do mesmo jeito.

**Barra em pílula e voltar ao topo**
- Uma regra para todas as páginas: a barra aparece quando as ações marcadas com `data-acoes` (as de agendar e conversar de cada tela; no quiz, também "Começar" e "Voltar"/"Próxima") estão fora de vista.
- O voltar ao topo aparece depois de meia tela de rolagem, à direita e acima da barra.

**Baralho**
- No cartão "Como é uma sessão?", os quatro itens têm marcadores, não números: são um resumo da sessão, e numerados pareciam contar etapas faltando ao lado do link "Ver as 8 etapas".
- Atrás do cartão da frente aparecem os que ainda faltam (até dois); no último, não há nada atrás.
- Se o botão com foco é desativado (nas pontas), o foco vai para o cartão.
- Avançar pode levar o cartão para os dois lados: "Próximo" (›) e o dedo para a direita o levam pela direita; o dedo para a esquerda, pela esquerda. Cada cartão guarda o lado por onde saiu (`data-lado`), e "Anterior" (‹) o traz de volta entrando por esse mesmo lado. O deslize com o dedo só avança; voltar é pela seta.
- No Início, a navegação é só por setas em botões redondos discretos, padrão de carrossel conhecido; o nome fica no `aria-label` e o contador "Cartão X de 4" continua visível. No quiz, "Voltar" e "Próxima" mantêm o texto com a seta ao lado, porque ali são passos de formulário.
- O cartão é um botão que cobre o cartão inteiro, e não o cartão dentro de um botão: o verso tem links, que não podem ficar dentro de um botão. O verso fica `inert` e `aria-hidden` enquanto fechado.

**Animação de entrada**
- Cada elemento começa 150 ms depois do anterior (cerca de 1 s no total), em vez de um depois do outro (2 s), para não atrasar a ação.

**Agendamento: fuso**
- O seletor "Horários no seu fuso" já vem com o fuso do aparelho marcado (o navegador informa o fuso configurado no sistema; nada é enviado e não se pede localização). Fusos fora das quatro opções, como Manaus ou Tóquio, ficam em Brasília, como antes. A lógica é a compartilhada (`../agendamento.js`), então vale também para a A.
- Limite do protótipo: só há quatro fusos, com deslocamento fixo (sem horário de verão). No site final, a lista e a conversão precisam cobrir os fusos reais.

**Quiz**
- O h1 fica sempre visível; ao começar, somem o texto de abertura e o "Começar".
- No cartão do resultado não há contador nem "Próxima"; "Voltar" continua e devolve à pergunta 6.
- O resultado vira uma vez só. O título aparece sem a letra do tema.
- O resultado é sempre um só: em empate, decide a pergunta 6, a única voltada ao futuro. Antes, um 3+3 mostrava dois temas e um 2+2+2 mostrava três, com cerca de 225 palavras no cartão.
- A abertura do quiz e o convite no Início dizem que o quiz olha "os sentimentos que costumam estar por baixo dos desafios", para a passagem do motivo escolhido no Início (por exemplo, "Síndrome do pânico") para o resultado (por exemplo, "A mágoa e a raiva guardadas") não parecer troca de assunto.
- "Este quiz não é um diagnóstico…", as ações e o formulário ficam abaixo do baralho e aparecem depois de virar o resultado. "Agendar sessão" é a ação principal; "Refazer o quiz" é um link.

## 4. Estrutura do Início em relação à B

| Ordem | Seção | Em relação à B |
|---|---|---|
| — | Cabeçalho só com o botão de menu | Igual |
| 1 | Topo em tela cheia, só com "Agendar sessão" | Novo |
| 2 | "Com o que você está chegando hoje?" (chips) | Substitui o seletor em arco e o "Continuar" |
| 3 | Baralho de flash cards | Substitui os cards em rolagem e "Como é uma sessão" em lista |
| 4 | Convite para o quiz | Substitui o convite para o teste de perfil |
| 5–6 | "Aqui você pode falar à vontade" e "Online ou no consultório: você escolhe" | Mesmo conteúdo, textos novos (rascunho) |
| 7 | O que dizem no Google | Duas avaliações reais do Google no lugar dos dois cartões reservados (e "5,0 · 7 avaliações") |
| 8 | "Conheça meu canal no YouTube" | Título novo (rascunho) |
| 9 | Quer conversar antes de marcar? | "Agendar sessão" |
| 10 | Rodapé com o CVV discreto e a linha de registro | Mudança global (também na A) |
| — | Barra flutuante em pílula e voltar ao topo | Substituem o botão flutuante de WhatsApp |

Só o topo tem a altura da tela. Na rolagem, o topo sobe inteiro, com a imagem e o quadro de texto juntos. Os efeitos de imagem parada testados (quadro de texto subindo sobre a imagem) saíram por ora e ficam para a implementação final; o encaixe na rolagem herdado da B também saiu.

## 5. Linha visual (estrutura, não estética)

A C segue a referência de estrutura e cartões em tons de cinza, para que a fase visual parta de uma estrutura já alinhada:

- **Formas:** cantos de 24 px em cartões e blocos e 16 px em controles; botões com texto em pílula; botões só de ícone redondos (menu, Voltar, voltar ao topo, meses do calendário).
- **Cartões:** só o quadro, sem sombra. A sombra fica só no que flutua (barra em pílula, voltar ao topo, bloco do passo 1).
- **Baralho:** cartões empilhados e alinhados na vertical, com hierarquia tonal (quanto mais ao fundo, mais escuro) e troca para os lados, no mesmo sentido do deslize do dedo. A mesma peça serve aos flash cards, às perguntas e ao resultado do quiz.
- **Componentes repetidos em todas as páginas:** chips (sentimentos, temporadas), listas em cartões, listas numeradas com o número num círculo, cartão de destaque para as ações finais, Dúvidas em cartões que abrem, dias e horários em pílula.
- **Hierarquia de títulos:** h1 das páginas internas e do quiz (32 px) > título das seções e do topo (24 px) > título dentro dos cartões (22 px) > texto (16 px) > apoio (14 a 15 px).
- **Espaço:** respiro generoso entre seções, sem linhas divisórias.
- **Fonte:** a única fonte nova é a serifa do sistema (`ui-serif, Georgia, serif`), no nome e na chamada do cabeçalho do Início.

## 6. Arquivos

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Início |
| `quiz.html` | Quiz de autoconhecimento |
| `atendimento.html`, `duvidas.html` | Páginas internas |
| `agendar.html` | Agendamento (passos `#/1`, `#/2`, `#/3`) |
| `estilo-c.css` | Só o que muda em relação a `../estilo.css`, em ordem: tokens, componentes, moldura, Início, páginas internas, agendamento, baralho, quiz, movimento |
| `comum-c.js` | Moldura da página (cabeçalho, menu, rodapé, barra, voltar ao topo, aviso) e o componente de baralho |
| `conteudo-seletor.js` | Rótulos e textos do seletor "Como você se sente hoje?" (única fonte desses textos) |
| `inicio-c.js` | Monta o seletor a partir de `conteudo-seletor.js` e controla os itens de "Como ela pode ajudar", as 8 etapas e os cartões lado a lado |
| `quiz-c.js` | Perguntas, resultado, e-mail simulado e "Refazer o quiz" |
| `agendar-c.js` | Navegação entre os passos do agendamento (a lógica está em `../agendamento.js`) |
