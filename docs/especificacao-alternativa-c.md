# Especificação da alternativa C

Esta especificação cria a alternativa C, em `site/`, a partir da alternativa B. A B (`alternativa-b/`) é a tradução fiel do esboço à mão e fica **congelada como registro**: não alterar nenhum arquivo dela. A C parte de uma cópia da B e aplica a revisão abaixo. A alternativa A continua seguindo `docs/especificacao-prototipo.md`, com as mudanças globais da seção 1.

Todos os textos marcados como **(rascunho)** foram escritos a partir das respostas da Maria Clara no briefing e ainda serão validados por ela. Use-os exatamente como estão; não crie outros textos.

**Revisão 2 (aprovada):** a C passa a ter também as páginas internas e o agendamento próprios (seção 3A), com a mesma linha visual e de usabilidade do Início. Entraram também seis ajustes no Início: sem o botão redondo do WhatsApp no topo (2.1), baralho alinhado na vertical com troca para cima e para baixo (2.3), convite do quiz só com o quadro (2.4), novos textos em rascunho para três seções (2.5) e o botão de voltar ao topo (2.7).

**Revisão 3 (28/12, decidida):** nova ordem do Início, com os textos dos flash cards direto na página; saem as páginas Sobre e Conteúdo; Atendimento fica só com o que é próprio dela. A ordem e os textos valem também para o site final. As seções 2, 3A e 6 já estão atualizadas; o porquê de cada mudança está em `site/MUDANCAS.md`, seção 0.

**Revisão 4 (28/12, decidida):** cabeçalho do Início na estrutura do hero iceberg, com menu à vista, sem foto e sem botão (2.1); novos textos em "Quem é Maria Clara Vinotti" (2.3) e no seletor (2.2). Os textos novos são propostas aprovadas, ainda a validar com a Maria Clara.

**Revisão 5 (28/12, decidida):** o ícone de menu volta ao Início, com o mesmo menu em todas as páginas (2.0); nome mais alto e parágrafo à esquerda no cabeçalho (2.1); a resposta do seletor fica sem links (2.2); link com seta para o que leva a outro lugar (4).

**Revisão 6 (28/12, decidida):** no Início, nome e linha ao lado do ícone de menu, à esquerda (2.1); convite no lugar do "Ler mais" em "O que é" e "Quem é" (2.3).

**Revisão 7 (28/12, decidida):** sai o cartão "Online ou no consultório: você escolhe" (2.5); o convite de "O que é" passa a "Continue lendo e entenda melhor", e os convites ganham a seta dos links no lugar do + (2.3 e 4).

**Revisão 8 (29/12, decidida):** novo convite em "Quem é"; "Como ela pode ajudar" vira três itens que abrem no lugar; "Como é uma sessão" troca os quatro tópicos por uma frase, e as 8 etapas viram uma linha do tempo com a descrição sempre à vista (2.3).

**Revisão 9 (29/12, decidida):** no convite do quiz, "O que é o quiz?" centralizado, com novo texto, e a nota sobre as respostas abaixo do box (2.4); os mesmos textos na abertura do quiz (3.1).

## 1. Mudanças globais (alternativas A e C)

### 1.1 CVV discreto, só no rodapé

O CVV deixa de aparecer em destaque. Ele fica em todas as telas, mas apenas no rodapé, como aviso discreto.

- Remover a caixa "Em sofrimento intenso? / Ligue 188 (CVV), 24 horas, gratuito." do rodapé (A e C).
- Remover as linhas "Em sofrimento intenso? Ligue 188 (CVV)." dos passos 1 e 2 do agendamento e a caixa do CVV do passo 3.
- No rodapé de todas as telas, depois dos links e antes de "Política de privacidade · Termos de uso", incluir um parágrafo em texto pequeno (14 px), num bloco discreto com fundo levemente diferente do rodapé e cantos arredondados, sem borda, sem negrito, sem ícone e sem cor de destaque, com contraste AA (ver `docs/referencias-visuais.md`, referência 4):

  > Este site não oferece atendimento imediato em situações de crise. Se precisar de ajuda agora, ligue 188 (CVV), 24 horas e gratuito, ou acesse cvv.org.br. Em emergência, procure o hospital mais próximo.

  "cvv.org.br" é um botão que mostra o aviso "Neste ponto abriria o site do CVV."
- Na última linha do rodapé, incluir: "Registro FATECPR · Associada à ABPSIG".
- As telas do agendamento (passos 1, 2 e 3) passam a ter um rodapé curto no fim do conteúdo, com o aviso do CVV e a linha de privacidade e termos. O rodapé fica acima do espaço reservado à barra fixa do passo, sem ficar escondido por ela.

### 1.2 Biografia (alternativa A)

Substituir os espaços reservados:

- Início, bloco "Sobre resumido": trocar "Parapsicóloga clínica pelo Sistema Grisa. [Bio curta, com as palavras dela]" por "Parapsicóloga clínica pelo Sistema Grisa." seguido do texto da biografia curta abaixo.
- Sobre, abaixo de "Parapsicóloga clínica pelo Sistema Grisa": trocar o espaço reservado da biografia pelo texto da biografia curta.
- Sobre, seção "Como cheguei à parapsicologia": trocar "[Trajetória pessoal, nas palavras dela.]" pelo texto da trajetória.

**Biografia curta (rascunho):** "Professora de Letras (Português e Inglês), especialista em Gestão Escolar e especialista em análise, orientação e hipnoterapia em Parapsicologia Clínica pelo Sistema Grisa. Atendo há sete anos."

**Trajetória (rascunho):** "A parapsicologia chegou em minha vida pela curiosidade que tinha sobre alguns fenômenos que aconteciam comigo. Compreender a minha história, me deparar com minhas inseguranças e tantos medos, me fez perceber quantos talentos haviam desabrochado."

### 1.3 Regras atualizadas

- Atualizar no `CLAUDE.md` a regra do CVV: "O aviso do CVV (188) aparece no rodapé de todas as telas, de forma discreta."
- Atualizar em `docs/especificacao-prototipo.md` a estrutura global e o fluxo de agendamento conforme a seção 1.1.

## 2. Alternativa C: estrutura do Início

| Ordem | Bloco |
|---|---|
| 1 | Cabeçalho: ícone de menu (2.0), nome, linha, chamada e parágrafo (2.1) |
| 2 | "O que é a parapsicologia clínica?" (2.3) |
| 3 | "Quem é Maria Clara Vinotti" (2.3) |
| 4 | "Como ela pode ajudar" (2.3) |
| 5 | "Como é uma sessão" (2.3) |
| 6 | "Como você se sente hoje?": escolha de um sentimento e resposta na própria página (2.2) |
| 7 | "Aqui você pode falar à vontade", em cartões lado a lado (2.5) |
| 8 | Convite para o quiz de autoconhecimento (2.4) |
| 9 | O que dizem no Google (2.5) |
| 10 | YouTube ("Conheça meu canal no YouTube") (2.5) |
| 11 | Quer conversar antes de marcar? |
| 12 | Rodapé (seção 1.1) |
| — | Barra flutuante em pílula com WhatsApp e Agendar sessão (2.6) e botão de voltar ao topo (2.7) |

Uma faixa cinza separa um bloco do outro. Não há encaixe na rolagem vertical.

O rodapé leva às páginas da própria C (seção 3A): Início, `atendimento.html` e `duvidas.html`.

"Agendar sessão" leva ao agendamento da C (`agendar.html`) e, no Início, aparece só na barra em pílula e em "Quer conversar antes de marcar?". Usar sempre "Agendar sessão" (não "Agendar uma sessão").

### 2.0 Menu

Ícone de menu no canto superior direito de todas as páginas, com o mesmo menu:

- **Nesta página:** O que é (`#o-que-e`) · Quem é Maria Clara (`#quem-e`) · Como ela pode ajudar (`#como-ajuda`) · Como é uma sessão (`#sessao`) · Como você se sente (`#chegando`) · Quiz (`#quiz`) · Avaliações (`#avaliacoes`) · Canal no YouTube (`#youtube`) · Contato (`#conversar`). Fora do Início, apontam para `index.html#…`.
- **Páginas:** Início · Atendimento · Dúvidas.
- **Atalhos**, em destaque no fim e sempre à vista: "Agendar sessão" (principal) e "WhatsApp" (secundário, mostra o aviso).

Fecha ao escolher um item, ao tocar fora, com Esc e no botão de fechar. O foco vai ao título do bloco escolhido.

### 2.1 Cabeçalho

Estrutura do hero iceberg (<https://maria-clara-vinotti-iceberg.vercel.app>), sem imagem e sem "Agendar sessão". A mesma composição no celular e no computador (a coluna tem no máximo 480 px). Na primeira linha, à esquerda, o nome e, logo abaixo, a linha; à direita, o ícone de menu, na altura do nome. Essa faixa fica fixa no alto durante a rolagem. Abaixo, a chamada centralizada e o parágrafo à esquerda.

- Nome: "Maria Clara Vinotti" (serifa do sistema, 24 px, negrito).
- Linha: "Parapsicóloga clínica do Sistema Grisa." (15 px; em telas estreitas, quebra em duas)
- h1: "Abre-se o caminho de uma nova possibilidade." (serifa do sistema, 34 a 44 px conforme a largura).
- Parágrafo: "Parapsicologia clínica feita com acolhimento e parceria: um espaço para olhar para os seus desafios no seu ritmo, entender a sua história e conduzir o seu caminho com mais consciência, online ou em Florianópolis."

A altura é a do conteúdo, e rola inteiro com a página, sem efeito. Animação de entrada (só como marcação de intenção): os textos aparecem com um fade de 400 ms, em sequência, uma vez ao abrir a página; com "reduzir movimento", aparecem sem animação.

### 2.2 "Como você se sente hoje?"

- h2: "Como você se sente hoje?"
- Apoio: "Às vezes é difícil dar nome ao que se sente. Estes são alguns motivos que levam pessoas a procurar uma parapsicóloga clínica. Toque no que mais se aproxima de você: não há resposta certa, e a sua escolha não é guardada."
- Opções em chips (rádios nativos estilizados como chips, num `fieldset` com legenda escondida igual ao título), nenhuma marcada no início, nesta ordem: Sensação de não merecimento · Falta de sentido na vida · Ansiedade · Depressão · Síndrome do pânico · Traumas diversos · Não encontro meu lugar no mundo · Outro motivo · Só estou conhecendo (textos aprovados com a Maria Clara em 24/11; "Não encontro meu lugar no mundo" é rótulo provisório).
- Ao escolher, aparece abaixo, numa área `aria-live="polite"`, um cartão com o texto correspondente, sem links.
- Trocar de opção troca o texto da resposta.

**Respostas:** os rótulos e os textos de cada opção ficam em `site/conteudo-seletor.js`, única fonte desses textos (id, rótulo, texto, campo opcional e status). Os textos são da Maria Clara, com corte e ajuste de concordância apenas: não reescrever nem completar. Registro combinado com ela: nada em primeira pessoa do singular e nenhuma concordância que presuma o gênero de quem lê. "Só estou conhecendo" mantém o texto de antes, ainda em rascunho.

**Outro motivo:** o cartão mostra a primeira frase do texto dela e abre um campo de texto cujo rótulo visível vem do campo `campo` do conteúdo: "Escreva com as suas palavras o que trouxe você até aqui." Entre o rótulo e o campo, o aviso (rascunho): "Se você tocar em “Conversar no WhatsApp”, o que escrever aqui vai junto na mensagem. Se não tocar, nada é enviado." Abaixo do campo, o botão secundário "Conversar no WhatsApp" (aviso simulado). No site final, o texto escrito vai pré-preenchido na mensagem do WhatsApp; no protótipo, nada é guardado nem enviado.

**Resposta visível:** ao escolher uma opção, se o cartão de resposta ficar abaixo da dobra ou atrás da barra em pílula, a página rola só o necessário para mostrá-lo, sem tirar da tela a opção tocada (sem animação com "reduzir movimento").

O 188 (CVV) não aparece nas respostas: fica só no rodapé, como em todas as telas. Em Depressão e Síndrome do pânico, o encaminhamento é a avaliação médica, que já está no texto da Maria Clara.

### 2.3 Blocos de texto (2 a 5)

Substituem o baralho de flash cards: o conteúdo aparece direto. Os textos exatos estão em `site/index.html`. O que abre no mesmo lugar usa + (fechado) e − (aberto).

**Convite:** em "O que é" e "Quem é", uma linha leve e, abaixo, a ação em destaque; as duas abrem o conteúdo com um toque. Aberto, a linha some e a ação vira "Recolher", no mesmo ponto da tela.

- **O que é a parapsicologia clínica?** Texto de abertura e a pergunta "É o mesmo que psicologia?". Convite "Quer saber mais?" / "Continue lendo e entenda melhor": o texto da Maria Clara, sem resumir nem corrigir.
- **Quem é Maria Clara Vinotti.** Foto tratada, em tons de cinza (`site/img/maria-clara.jpg`), e apresentação curta. Convite "Quer conhecer essa história?" / "Continue lendo": uma citação dela, "Formação" e "Registro e associação".
- **Como ela pode ajudar.** "Sem prometer milagres, o trabalho busca ajudar você a:" e as três frases da Maria Clara em itens que abrem no lugar: "Conduzir", "Sintonizar" e "Aliviar" à vista, o resto da frase ao tocar. Um aberto por vez; o primeiro já vem aberto; tocar no aberto o fecha. Lista simples, com linhas finas e +/− à direita, sem cartão nem pílula. Link "Ver o atendimento" → `atendimento.html`.
- **Como é uma sessão.** "Cerca de 1h30, online ou presencial." e "Começamos pela sua história e seguimos no seu ritmo, com metas definidas juntos." "Ver as 8 etapas" (âncora `#etapas`) abre uma linha do tempo com o nome e a descrição de cada etapa; aberto, o rótulo vira "Recolher as etapas". No fim da lista, outro "Recolher as etapas" fecha e devolve o foco ao controle do topo. Depois, o parágrafo "Sessão online".

### 2.4 Convite para o quiz

- h2: "Quiz de autoconhecimento"
- Texto: "São 6 perguntas rápidas sobre os sentimentos que costumam estar por baixo dos desafios que trouxeram você até aqui. Leva cerca de 2 minutos."
- Pílula "Começar o quiz" → abre o quiz.
- `details` "O que é o quiz?", fechado por padrão, com + e −; só o controle fica centralizado no box: "Uma atividade leve, com alguns conceitos sobre autoconhecimento, para você olhar com carinho para a sua história. Não é um diagnóstico."
- Abaixo do box, fora dele, nota pequena (13 px), à esquerda: "Suas respostas só são guardadas se você permitir."
- Cartão escuro, com os seis passos numerados (decorativos) e o botão claro, para não parecer o seletor. Sem formas atrás nem sombra.

### 2.5 Demais seções

"O que dizem no Google" e "Quer conversar antes de marcar?" ficam como estão na B, só com os links para as páginas da C (seção 2) e "Agendar sessão" no lugar de "Agendar uma sessão". Exceção: em "O que dizem no Google", os dois cartões com espaço reservado viram duas avaliações reais do perfil no Google, iguais às da A (`docs/especificacao-prototipo.md`), com o texto limitado a 5 linhas. O bloco fica numa faixa cinza, com a nota "5,0" grande, cinco estrelas e "7 avaliações", as duas avaliações uma embaixo da outra e o botão "Ver todas no Google".

As outras três seções ganham textos novos, na voz da Maria Clara (primeira pessoa, como "Me chame no WhatsApp" e "Quem sou eu?"), para ficarem mais naturais.

**Acolhimento e sigilo (rascunho):**
- h2: "Aqui você pode falar à vontade"
- **Sem julgamentos.** O que você fez não define quem você é: aqui, a regra é separar o ato da pessoa.
- **Tudo fica entre nós.** O que você conta nas sessões é guardado em sigilo absoluto.
- **Construímos o caminho juntos.** Entre uma sessão e outra, você recebe tarefas, áudios e filmes para seguir no seu ritmo.

**Formato:** três cartões lado a lado, sem virar, com o texto todo na frente. O próximo aparece na borda; setas logo abaixo do cartão, com "Cartão X de 3" entre elas; o dedo e o mouse também arrastam.

**YouTube (rascunho):**
- h2: "Conheça meu canal no YouTube" (no lugar de "No YouTube, em temporadas"): um convite a conhecer o canal, sem prometer uma frequência de vídeos.
- Texto de convite (rascunho): "No canal, eu explico de um jeito simples como funciona a parapsicologia clínica e converso sobre sentimentos que pesam no dia a dia, como culpa, medo e mágoa. Comece por este vídeo e fique à vontade para explorar."
- Vídeo: o espaço mostra uma capa cinza com o botão de play. Ao tocar, entra o player do vídeo https://youtu.be/3LOUZY9A1qo, carregado de `youtube-nocookie.com` (sem cookies de rastreio), e o foco vai para ele. Antes do toque não há nenhuma chamada ao YouTube. É a única exceção à regra de "nenhuma chamada de rede".
- Abaixo do vídeo, o título real do vídeo como h3 (abaixo do h2 da seção): "Introdução à Parapsicologia Clínica | Sistema Grisa". Temporada e episódio ficam ocultos por ora.
- Convite ao canal: o texto "Aproveite também para se inscrever no canal." (rascunho) e dois botões secundários em pílula, "Inscreva-se no canal" e "Ver mais vídeos no YouTube", que abrem https://www.youtube.com/@MariaClaraParapsi em outra aba.

### 2.6 Barra flutuante em pílula

- Substitui o botão flutuante de WhatsApp.
- Pílula flutuante centralizada, a 16 px da base, com dois botões: "WhatsApp" (secundário, mostra o aviso) e "Agendar sessão" (principal).
- Só aparece depois que as ações principais da tela saem de vista (usar IntersectionObserver), para não repetir os mesmos botões nem cobrir os da página. No Início, são as ações de "Quer conversar antes de marcar?", e a barra também espera o cabeçalho (2.1) sair de vista; nas demais páginas, as ações de cada uma. Aparece e some com fade de 200 ms (sem animação com "reduzir movimento").
- Está em todas as páginas da C, exceto no agendamento.
- O conteúdo e o rodapé têm espaço no fim para não ficarem escondidos atrás dela.

### 2.7 Voltar ao topo

- Botão redondo de 48 px com seta para cima (`aria-label="Voltar ao topo"`), à direita, acima da barra em pílula.
- Aparece quando a página desce (depois de meia tela) e some no topo, com o mesmo fade da barra.
- Leva ao topo (rolagem suave, sem animação com "reduzir movimento") e o foco ao h1 da página.
- Está em todas as páginas da C, exceto no agendamento.

## 3. Quiz de autoconhecimento

Página própria da C: `site/quiz.html`, com o mesmo cabeçalho, rodapé e barra flutuante. "Voltar" no cabeçalho leva de volta à página da C de onde a pessoa veio, no mesmo ponto em que ela estava (por exemplo, ao convite do quiz no meio do Início); sem página de origem na C, leva ao Início.

### 3.1 Abertura

- h1: "Quiz de autoconhecimento"
- Texto: "São 6 perguntas rápidas sobre os sentimentos que costumam estar por baixo dos desafios que trouxeram você até aqui." / "É uma atividade leve, com alguns conceitos sobre autoconhecimento, para você olhar com carinho para a sua história. Não existe resposta certa, e não é um diagnóstico."
- Pílula "Começar". Apoio: "Leva cerca de 2 minutos." Nota pequena, como no Início: "Suas respostas só são guardadas se você permitir."

### 3.2 Perguntas em baralho

- Cartões empilhados: o da frente com a pergunta e os de trás alinhados no centro, mais estreitos e um pouco abaixo. Quanto mais ao fundo, mais escuro (#f2f2f2, #e0e0e0, #cbcbcb). Sem sombra.
- Acima do baralho: "Pergunta X de 6".
- Opções como botões grandes (rádios nativos estilizados, mínimo 44 px de altura). Tocar numa opção marca a escolha.
- "Próxima" (desativado até haver escolha) faz o cartão deslizar para fora pela direita e revela o próximo, girando de leve, em 650 ms, começando e terminando devagar. "Voltar" traz o cartão anterior de volta entrando pela direita, por onde ele saiu, com a resposta mantida. Os dois botões mantêm o texto, com a seta ao lado: aqui são decisões de um formulário, não só navegação. Com "reduzir movimento", vira troca de opacidade.
- Ao trocar de cartão, o foco vai para o título da pergunta.
- A ordem das opções abaixo é a de exibição. A letra indica o tema e não aparece na tela.

| # | Pergunta | Opções (tema) |
|---|---|---|
| 1 | Quando algo dá certo na sua vida, o que costuma acontecer depois? | Sinto que não mereço e acabo perdendo o que conquistei. (A) · Me irrito porque ninguém reconhece o meu esforço. (B) · Fico com medo de que dê errado a qualquer momento. (C) · Parece que ninguém percebeu, e isso me entristece. (D) |
| 2 | Em uma discussão, o que você costuma fazer? | Travo: a voz some e as palavras não saem. (C) · Peço desculpas, mesmo quando não errei. (A) · Me afasto e sinto que ninguém me ouve. (D) · Explodo ou guardo a raiva por muito tempo. (B) |
| 3 | Nas suas relações, com família, amizades ou amor, o que mais se repete? | Decepções com quem eu confiava. (B) · Sinto que não me valorizam como eu gostaria. (D) · Cuido de todo mundo e fico por último. (A) · Medo de me entregar e me machucar. (C) |
| 4 | Quando você pensa no futuro, o que aparece primeiro? | Um vazio, como se faltasse alguma coisa. (D) · A insegurança de errar e não ter como voltar atrás. (C) · Cansaço de sempre ter que brigar pelas coisas. (B) · A sensação de que coisas boas não são para mim. (A) |
| 5 | Qual frase combina mais com você hoje? | Eu me cobro demais. (A) · Eu evito arriscar. (C) · Eu guardo mágoas que não queria sentir. (B) · Eu me sinto só, mesmo entre pessoas. (D) |
| 6 | O que você gostaria de sentir mais? | Confiança para decidir. (C) · Alegria de viver. (D) · Que eu mereço o que conquisto. (A) · Paz nas minhas relações. (B) |

### 3.3 Resultado

- Cada opção soma um ponto ao seu tema. O resultado é o tema com mais pontos. O resultado é sempre um só. Em empate, vence o tema escolhido na pergunta 6 ("O que você gostaria de sentir mais?"), a única voltada ao futuro; se esse tema não está entre os empatados, vale o primeiro da ordem A, B, C, D.
- Depois da sexta pergunta, o último cartão do baralho mostra na frente "Seu resultado está pronto" e "Toque para ver". Ao tocar, o cartão vira (giro em Y de 450 ms, troca de opacidade com "reduzir movimento") e mostra o resultado. O foco vai para o título do resultado.

**Resultados (rascunho):**

- **A. A cobrança e o não merecimento.** "Suas respostas mostram uma tendência a se cobrar muito e a sentir que coisas boas não são para você. Muitas vezes, essa sensação vem de vivências antigas, da infância ou da família, que seguem atuando sem que a gente perceba." **Na parapsicologia clínica:** "O trabalho começa conhecendo a sua história e a sua tabela familiar, para entender de onde vem essa cobrança e o que ela tem comandado na sua vida."
- **B. A mágoa e a raiva guardadas.** "Suas respostas mostram mágoas e uma raiva que, talvez, você nem queira sentir. Esses sentimentos costumam ter origem em situações que ficaram mal resolvidas e voltam a aparecer nas relações de hoje." **Na parapsicologia clínica:** "A busca pelos cinco maiores sentimentos que marcam as fases da sua vida ajuda a entender o que alimenta essa raiva, sem julgamento: a regra é separar o ato da pessoa."
- **C. O medo de errar.** "Suas respostas mostram insegurança e medo de errar, a ponto de travar ou evitar riscos. Esse medo costuma ser uma forma antiga de proteção, que um dia fez sentido e hoje pode estar limitando as suas escolhas." **Na parapsicologia clínica:** "O processo olha para a sua história e define metas a curto, médio e longo prazo, no seu ritmo, para você retomar a confiança nas próprias decisões."
- **D. A tristeza e a sensação de não ser valorizado.** "Suas respostas mostram uma tristeza e a sensação de que falta alguma coisa, ou de não ser valorizado como gostaria. Sentimentos assim costumam ter raízes que vale a pena compreender com calma." **Na parapsicologia clínica:** "O trabalho busca compreender a sua história para que você volte a sentir prazer em viver, com tarefas, áudios e filmes entre as sessões."

Abaixo do resultado:

- "Este quiz não é um diagnóstico. Ele é um ponto de partida para uma conversa."
- Ações: "Receber o resultado por e-mail" (abre o formulário da seção 3.4), "Conversar com a Maria Clara" (aviso do WhatsApp), "Agendar sessão" (`../#/agendar/1`) e "Refazer o quiz" (volta à abertura e limpa as respostas).

### 3.4 Envio do resultado por e-mail (simulado)

- Formulário curto, que aparece abaixo das ações:
  - Campo "Seu e-mail" (`type="email"`, label visível).
  - Caixa obrigatória: "Quero receber meu resultado neste e-mail. O e-mail é usado só para este envio e não fica guardado."
  - Botão "Enviar resultado".
- Validação própria (`novalidate`), como no agendamento: campo vazio mostra "Preencha este campo."; e-mail sem "@" mostra "Digite um e-mail válido."; caixa desmarcada mostra "Confirme que quer receber o resultado neste e-mail." O foco vai para o primeiro erro.
- Envio válido: o formulário é trocado pela mensagem "Pronto! Neste ponto o resultado seria enviado para o seu e-mail." (`role="status"`). Nada é enviado nem guardado.

## 3A. Páginas internas e agendamento da C

A C tem, em arquivos próprios, `atendimento.html` (âncora `#presencial`), `duvidas.html` e `agendar.html` (passos `#/1`, `#/2` e `#/3`). Sobre e Conteúdo não existem mais como páginas (Revisão 3): o conteúdo de Sobre está no Início, e os vídeos ficam no YouTube.

- **Conteúdo e textos:** os da especificação da A, com as mudanças globais da seção 1. Duas exceções: Atendimento tem só horários (com o aviso do fuso), endereço com mapa e rota, e o pacote de 5 sessões; em Dúvidas, "O que é parapsicologia clínica?" traz o texto completo da Maria Clara, com a grafia revista, seguido de duas dúvidas novas com o texto "Mais dúvidas" dela: "Como o Sistema Grisa vê a pessoa?" e "E os fenômenos paranormais?", títulos provisórios (ver `site/MUDANCAS.md`). Retorno de 24/11: "ao lado de todas as ciências", e não "para além"; na dúvida sobre precognição, "uma previsão ruim é um anteprojeto, e não um projeto pronto: é possível trabalhar sobre ela."
- **Linha visual e usabilidade:** as mesmas do Início e do quiz: cabeçalho com Voltar (volta à página e ao ponto de onde a pessoa veio; sem origem na C, ao Início) e menu redondos, menu com a página atual, título da página como o do quiz, seções em cartões arredondados, Dúvidas em cartões que abrem, ações finais em cartão de destaque, barra em pílula (2.6), voltar ao topo (2.7) e o mesmo rodapé.
- **Agendamento:** mesmo comportamento da A, com a linha visual da C (progresso em pílula, calendário num cartão, dias e horários em pílula, bloco do passo 1 flutuante). Com o ícone de menu (2.0), sem barra em pílula e com o rodapé curto. "Voltar" no passo 1 devolve à página da C de onde a pessoa veio, no mesmo ponto em que ela estava; "Voltar ao início" leva ao Início da C. A lógica do agendamento é a mesma da A (`agendamento.js`).

## 4. Fidelidade e regras

Valem as regras do `CLAUDE.md`: tons de cinza, uma cor escura para ações principais, nenhuma fonte externa, nenhuma chamada de rede, estado só em memória, alvos de toque de no mínimo 44 px, contraste AA, foco visível e navegação por teclado. A única exceção nova é a fonte serifada do sistema no nome e na chamada do cabeçalho do Início (seção 2.1).

**Link com seta:** link de texto que leva a outro lugar não tem sublinhado e termina com uma seta fina. O padrão está no `CLAUDE.md`. Usado em "Ver o atendimento", "Ver as 8 etapas" de Dúvidas (leva ao Início) e "Prefere conversar antes? WhatsApp", no agendamento. Os convites "Continue lendo", que abrem no lugar, usam a mesma seta; abertos, mostram "Recolher" com −.

## 5. Criar `site/MUDANCAS.md`

Criar o arquivo da C, no mesmo formato do da B, com o que muda em relação à B e à A: estrutura, comportamento, textos em rascunho e a lista de pontos em aberto abaixo.

**Em aberto (para validar com a Maria Clara):**

1. Textos em rascunho: biografia, trajetória, respostas dos sentimentos, versos dos cartões, perguntas e resultados do quiz.
2. Lista final de sentimentos.
3. Se o quiz entra no MVP (estava previsto para a V2).
4. Texto do aviso do CVV no rodapé.
5. Evolução para um segundo momento: dar à Maria Clara acesso às respostas do quiz de quem autorizar. Exige guardar dados sobre sentimentos, consentimento específico e destacado e revisão de LGPD.

## 6. Critérios de aceite

- [ ] O CVV aparece só no rodapé, como aviso discreto, em todas as telas da A e da C, incluindo os três passos do agendamento. Nenhuma caixa "Em sofrimento intenso?" restante.
- [ ] A linha "Registro FATECPR · Associada à ABPSIG" aparece no rodapé da A e da C.
- [ ] Biografia e trajetória substituem os espaços reservados na A.
- [ ] Cabeçalho do Início: nome e linha à esquerda, ícone de menu à direita, h1 em serifa centralizado e parágrafo à esquerda, sem foto e sem "Agendar sessão".
- [ ] O mesmo menu em todas as páginas; cada item leva ao bloco ou à página certa; fecha ao escolher, ao tocar fora e com Esc.
- [ ] Animação de entrada só acontece uma vez e não acontece com "reduzir movimento".
- [ ] Os 9 chips aparecem na ordem de `site/conteudo-seletor.js`, funcionam com toque e teclado e cada um mostra a resposta certa; nenhuma resposta traz o 188; "Outro motivo" abre o campo com rótulo visível. Cada resposta cabe no cartão a 375 px, sem rolagem interna.
- [ ] "Aqui você pode falar à vontade": três cartões, o próximo à mostra na borda, "Cartão X de 3", setas com nome acessível, e arrastar com o dedo, o mouse e o teclado.
- [ ] Os convites, os três itens de "Como ela pode ajudar" (um por vez) e "Ver as 8 etapas" abrem e recolhem no mesmo lugar, com toque e teclado.
- [ ] Voltar de outra página devolve ao mesmo bloco, com o mesmo cartão e o que estava aberto.
- [ ] Baralho do quiz alinhado na vertical, sem sombra, com hierarquia tonal (cada cartão de trás mais escuro) e troca para o lado, evidente e suave.
- [ ] Os links dos cartões, das seções e do menu levam às páginas certas da C; só o canal no YouTube sai da C.
- [ ] A barra flutuante só aparece depois que as ações principais da tela saem de vista e não esconde conteúdo nem o rodapé.
- [ ] O botão de voltar ao topo aparece quando a página desce, leva ao topo e o foco ao h1.
- [ ] Páginas internas da C com a linha visual da C; a âncora `#presencial` leva o foco ao título, e `#etapas`, no Início, chega aberta.
- [ ] Agendamento da C cumpre os critérios do agendamento da A (calendário, Lisboa, "Continuar" sem escolhas, resumo, "Alterar", validação, passo 3).
- [ ] Quiz: 6 perguntas em baralho, "Próxima" desativado sem escolha, "Voltar" mantém a resposta, resultado correto para respostas todas A, todas B, todas C, todas D e um resultado só nos empates 3+3 e 2+2+2 (o tema da pergunta 6).
- [ ] Resultado vira ao toque; e-mail simulado valida os três erros e mostra a mensagem de sucesso sem enviar nada.
- [ ] "Refazer o quiz" limpa tudo.
- [ ] Nenhum texto fora desta especificação e da especificação da A; nenhuma cor além dos cinzas e da cor escura; nenhuma chamada de rede, exceto o vídeo do canal depois do toque no play.
- [ ] Nenhum arquivo de `alternativa-b/` foi alterado.
- [ ] `site/MUDANCAS.md` criado; `CLAUDE.md` e `docs/especificacao-prototipo.md` atualizados.
- [ ] O README do repositório lista as três alternativas com os links publicados.
