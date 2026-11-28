# Processo — Tornar o {{DS_NAME}} legível por IA

> **Para a IA:** este arquivo descreve **o que** fazer em cada etapa, quem faz, com qual entrada, quais critérios seguir e o que entregar. Siga as etapas como estão escritas. **Como** cada etapa é executada neste repositório (skill, agente ou conversa) é definido por etapa; quando for, registre aqui.
> **Objeto do processo:** o {{DS_NAME}} (o design system de quem projeta). O {{REFERENCE_DS_NAME}}, quando existir, é referência: só é lido e comparado, nunca alterado (ver `memory/RULES.md`).
> Trechos marcados com **[a definir]** ainda não têm critério. Não invente um: pergunte.
> **Versão:** modelo v0.3 · **Última atualização:** 2026-11-28

---

## Antes de começar

**Por que este processo existe:** a IA lê o design system ao pé da letra. Nome genérico, valor solto ou regra implícita viram erro repetido em escala. O processo deixa o {{DS_NAME}} explícito e pronto para ser consumido por IA. Ele é pré-requisito de qualquer etapa que construa telas ou componentes usando o design system.

**O que pode e o que não pode ser comparado com o {{REFERENCE_DS_NAME}}:**

|Nível|Compara com o {{REFERENCE_DS_NAME}}?|Por quê|
|-|-|-|
|**Fundações** (tokens de cor, espaçamento, raio, borda e as demais variáveis)|**Sim.** No nível de token semântico, devem corresponder ao {{REFERENCE_DS_NAME}}|São decisões de marca que valem em qualquer ferramenta|
|**Componentes**|**Não** como equivalência direta|Quando o {{DS_NAME}} foi adaptado a uma ferramenta de destino diferente da do de referência, os componentes podem ter precisado de adaptações|

**Regras que valem em todas as etapas:**

* Trabalhe **um componente por vez**.
* A IA levanta, compara e propõe; **quem projeta decide**. Nenhuma mudança é aplicada sem aprovação.
* Mudanças são aplicadas **só no** {{DS_NAME}}.
* Quando faltar informação, **pergunte**; não suponha.

---

## Visão geral

```
0. Preparar o acesso ............... designer + IA
1. Auditoria ........................ IA; designer valida
2. Roteiro de ajustes ............... IA propõe; designer decide
3. Princípios ....................... IA propõe; designer e time decidem
4. Vocabulário e nomes .............. IA propõe; designer decide
5. Tokens ........................... IA propõe; designer decide
6. Componentes ...................... IA propõe; designer decide
7. Documentação para IA ............. IA redige; designer revisa
8. Passagem para código ............. designer + pessoa de desenvolvimento parceira (IA apoia)
9. Teste e governança ............... IA testa; designer decide
   Transversal: Registro UX + IA
```

As etapas não precisam ser lineares: quando o teste (Etapa 9) mostrar uma lacuna, volte à etapa correspondente.

---

## Etapa 0 — Preparar o acesso

* **Quem:** designer configura; IA confirma
* **Entrada:** links do Figma do {{REFERENCE_DS_NAME}} (se existir) e do {{DS_NAME}}
* **O que fazer:**
  1. Conectar o MCP oficial do Figma no escopo do projeto. Se o conector do Figma também estiver ativo nas configurações gerais do Claude, desligar um dos dois.
  2. A IA lista **quais páginas** de cada arquivo ela consegue ler. Quem projeta confere se está completo.
  3. Para analisar um componente, quem projeta passa o link da seleção (*Copy link to selection*), para a IA ler só aquele nó.
  4. Nas etapas de auditoria, o uso é só de leitura, mesmo que a permissão permita editar.
* **Saída:** acesso de leitura ao {{REFERENCE_DS_NAME}} e ao {{DS_NAME}} confirmado.
* **Atenção à permissão:** em alguns conectores, rodar um script (mesmo só de leitura) exige permissão de edição no arquivo. Com permissão só de visualização, o script pode ser recusado. Confirme isso antes da Etapa 1. Ter a permissão de edição **não autoriza editar**: nas auditorias, o uso continua só de leitura.
* **Plano B:** se os scripts forem recusados, a IA lê o que for possível sem script (metadados, capturas, páginas de documentação) e marca a origem de cada valor (por exemplo, "origem: documentação, não lido da variável"), como pede o `memory/RULES.md`.

---

## Etapa 1 — Auditoria

A auditoria tem duas partes, porque fundações e componentes são avaliados de formas diferentes.

### 1a. Fundações: correspondência com o {{REFERENCE_DS_NAME}}

* **Quem:** IA audita; designer valida
* **Execução:** skill `foundation-audit` (v2; os critérios e as classificações estão nela).
* **Entrada:** variáveis (tokens) do {{REFERENCE_DS_NAME}} e do {{DS_NAME}}
* **O que fazer:**
  1. Listar os tokens semânticos dos dois design systems, por categoria (cor, espaçamento, raio, borda e demais variáveis).
  2. Para cada token semântico do {{DS_NAME}}, encontrar o correspondente no {{REFERENCE_DS_NAME}} e classificar:
     * **igual:** mesmo nome e mesmo valor;
     * **valor diferente:** mesmo papel, valor diferente;
     * **nome diferente:** mesmo valor e papel, nome diferente;
     * **sem correspondente:** existe só no {{DS_NAME}};
     * **ausente:** existe no {{REFERENCE_DS_NAME}}, mas não no {{DS_NAME}}.
  3. Para cada item que não for "igual", registrar a evidência: nome e valor dos dois lados.
* **Critério:** a IA não decide qual lado está certo. Toda divergência vai para quem projeta.
* **Saída:** tabela de correspondência das fundações.

### 1b. Componentes: legibilidade do próprio {{DS_NAME}}

* **Quem:** IA levanta e propõe; designer valida
* **Entrada:** componentes do {{DS_NAME}}, um por vez
* **O que fazer, para cada componente:**
  1. Registrar o nome do componente, suas partes internas (layers), variantes, estados e propriedades.
  2. Apontar os problemas de legibilidade:
     * layers com nome genérico (ex.: `Frame 128`, `Rectangle 4`);
     * valores soltos, sem token;
     * nomes que descrevem aparência e não função (ex.: "azul", "caixa branca");
     * mais de um nome para a mesma coisa;
     * partes sem auto layout;
     * variantes ou estados sem nome claro.
  3. **Comparar as fontes que existirem sobre o componente** (Figma, documentação no Figma ou em site, documentação da ferramenta de destino ou do código) e listar as divergências. A IA não decide qual lado está certo; toda divergência vai para quem projeta. Antes de propor dimensões, ler também a grade e o layout. Se uma opção depender de um fato que só quem projeta verifica, perguntar o fato **antes** de oferecer a opção; o fato respondido vai para `context/development-context.md`.
  4. Propor melhorias que tornem o componente mais legível, mesmo que não tenham relação com o {{REFERENCE_DS_NAME}}.
  5. Para cada melhoria proposta, indicar se ela pode ter **impacto no desenvolvimento** (ex.: mudar o nome de uma propriedade que já está em uso).
* **Critério:** a comparação com os componentes do {{REFERENCE_DS_NAME}} **não** é critério de certo ou errado nesta parte.
* **Critério de impacto:** três níveis.
  * **Sem impacto:** só afeta o Figma (ex.: renomear uma layer interna).
  * **Impacto baixo:** muda algo visível à pessoa de desenvolvimento sem quebrar (ex.: um valor solto vira token com o mesmo resultado).
  * **Impacto alto:** quebra algo em uso (ex.: renomear uma propriedade, uma variante ou um token que o código consome).
  * **O impacto depende da maturidade do design system:**
    * **Com código acessível:** o impacto é real, lido do código e da documentação.
    * **Sem código:** a IA registra o impacto **hoje** e o **hipotético** ("se o código já consumisse isto, o impacto seria alto, porque…"), marcado como hipótese. Se nenhum código consome o design system, não existe impacto alto real.
    * **Contexto de desenvolvimento:** as perguntas sobre formato, convenção, o que o código consome e mudança de nome entram como contexto em `context/development-context.md` (opcional): a pessoa responde ou a IA as encontra na documentação.
* **Regra de execução:** uma sessão por componente, salvo quando quem projeta decidir juntar. Scripts de leitura devolvem um resumo compacto. Cada script é mostrado inteiro e só roda depois da aprovação escrita daquela versão exata; qualquer alteração exige nova aprovação (`memory/RULES.md`).
* **Script de apoio:** `scripts/read-component.js` faz o levantamento de um componente (variantes, camadas, tokens e estilos). Antes de usar, preencha os dois identificadores no topo do arquivo (página e componente), como explica o cabeçalho. Ele segue a mesma regra de aprovação.
* **Saída:** relatório por componente, com problemas, melhorias propostas e possíveis impactos.

---

## Etapa 2 — Roteiro de ajustes

* **Quem:** IA propõe; designer decide
* **Entrada:** saídas das Etapas 1a e 1b. O roteiro pode ser feito em duas partes: primeiro com os ajustes de fundações (1a) e, depois da 1b, complementado com os ajustes de componentes.
* **O que fazer:**
  1. Transformar cada divergência e cada melhoria em um ajuste.
  2. Identificar as **dependências** entre ajustes: quais precisam ser feitos antes de outros (ex.: corrigir um token semântico antes de revisar os componentes que o usam).
  3. Agrupar os ajustes ligados entre si.
  4. Ordenar o roteiro por dois critérios, nesta ordem:
     * **dependência:** o que destrava ou afeta outros ajustes vem primeiro;
     * **complexidade:** dentro do mesmo nível de dependência, do mais simples para o mais complexo.
  5. Para cada ajuste, indicar a etapa do processo em que ele é feito (4, 5 ou 6).
* **Saída:** roteiro ordenado, com grupos e dependências explícitas.

---

## Etapa 3 — Princípios

* **Quem:** IA propõe; designer e time decidem
* **Entrada:** material do {{REFERENCE_DS_NAME}}; {{DS_NAME}}
* **O que fazer:**
  1. Procurar princípios já escritos no material do {{REFERENCE_DS_NAME}}.
  2. **Se existirem:** usá-los como ponto de partida.
  3. **Se não existirem:** propor princípios candidatos, inferidos do arquivo do {{REFERENCE_DS_NAME}} (padrões que se repetem em cores, espaçamentos, hierarquia e componentes), com a evidência de cada um.
  4. A partir dos princípios do {{REFERENCE_DS_NAME}}, propor os do {{DS_NAME}}: quais se mantêm, quais se adaptam ao contexto do produto e quais faltam.
     **Sem design system de referência:** inferir os princípios candidatos do próprio {{DS_NAME}} e pular este item.
  5. Escrever cada princípio aprovado de duas formas:
     * **para pessoas:** curto, acionável e memorável (de 3 a 5 no total);
     * **para a IA:** **Nome** · **Intenção** (o porquê) · **Regra** (imperativa, ligada a token, testável) · **Evite** (o que não fazer).
* **Critério:** princípios valem para o sistema todo. O que vale só para uma tela ou um dashboard vira regra específica, não princípio.
* **Saída:** princípios do {{DS_NAME}}, aprovados, nas duas escritas.

---

## Etapa 4 — Vocabulário e nomes

* **Quem:** IA levanta e propõe; designer decide
* **Entrada:** {{DS_NAME}}; ajustes do roteiro que pertencem a esta etapa
* **O que fazer:**
  1. **Levantar os nomes em uso:** componentes, partes internas, variantes, estados, propriedades e tokens.
  2. **Montar o vocabulário controlado:**
     * agrupar os nomes que se referem ao mesmo conceito (ex.: `Container`, `Box`, `Wrapper`);
     * para cada grupo, propor **um termo preferido**, com o motivo (preferir o termo do {{REFERENCE_DS_NAME}}, quando existir);
     * registrar numa tabela: **conceito · termo preferido · sinônimos a evitar · onde aparece**.
  3. **Revisar a organização da biblioteca:**
     * descrever como os componentes estão agrupados hoje (páginas, seções, pastas) e qual critério parece ter sido usado (por função, por tipo ou por contexto);
     * apontar os itens que fogem desse critério;
     * propor a organização, com o critério escrito.
  4. **Separar componentes de variações:** apontar componentes separados que deveriam ser variantes, tamanhos ou estados de um mesmo componente, e o contrário.
  5. **Revisar cada nome** contra quatro critérios e listar os que falham, com sugestão:
     * diz a função, não a aparência;
     * segue o mesmo formato dos nomes do mesmo tipo;
     * não tem outro nome para o mesmo conceito;
     * não é genérico demais nem preso a um único caso.
  6. **Classificar cada item:** componente do sistema (serve a qualquer tela), composição específica (combinação de componentes para um contexto) ou peça única.
* **Critério:** a convenção de escrita (maiúsculas, hífen, barra `/` do Figma) e o idioma dos nomes são combinados com a pessoa de desenvolvimento parceira antes de qualquer renomeação. Registre a convenção em `context/development-context.md`. **Sem essa pessoa:** quem projeta decide e registra a convenção como provisória, para revisar quando houver alguém de desenvolvimento.
* **[a definir por quem projeta]:** a convenção de escrita, depois do acordo com a pessoa de desenvolvimento.
* **Saída:** tabela de vocabulário, lista de renomeações propostas e organização da biblioteca proposta.

---

## Etapa 5 — Tokens

* **Quem:** IA levanta e propõe; designer decide
* **Entrada:** tokens do {{DS_NAME}}; tabela de correspondência da Etapa 1a; ajustes do roteiro que pertencem a esta etapa
* **O que fazer:**
  1. **Listar todos os tokens** por coleção e por nível: primitivo (valor), semântico (intenção) e de componente (intenção aplicada a um componente).
  2. **Verificar a cadeia:**
     * todo token semântico aponta para um primitivo;
     * nenhum componente usa um primitivo diretamente;
     * listar todo valor solto, sem token.
  3. **Verificar os nomes** contra a estrutura **Categoria → Conceito → Propriedade → Variante → Estado** (ex.: `color` → `feedback` → `text` → `negative` → `default`) e listar os que fogem dela.
  4. **Testar cada token com a pergunta "o que muda junto?"** e listar os suspeitos:
     * **genérico demais:** mudar o valor afetaria usos que não deveriam mudar;
     * **específico demais:** o token serve a um único uso e poderia ser outro já existente.
  5. **Listar os tokens sem descrição de uso ou sem escopo** preenchidos no Figma.
  6. **Verificar modos e temas:** valores que mudam por contexto usam modos, mantendo o mesmo nome de token.
  7. Propor os ajustes e, depois da aprovação, aplicá-los no {{DS_NAME}}.
* **Critério:** a IA não cria nem renomeia token sozinha. Toda proposta de nome vem com o motivo.
* **Opção a considerar:** uma equipe pode adotar o nível de token de componente (token que aplica uma intenção a um componente; exemplo fictício: `component/tooltip/background`), porque ele facilita a leitura pela IA. Se adotar, quais componentes terão tokens próprios sai da Etapa 1b. A decisão é de quem projeta.
* **Saída:** relatório de tokens e ajustes aprovados aplicados.

---

## Etapa 6 — Componentes

* **Quem:** IA levanta e propõe; designer decide
* **Entrada:** relatório da Etapa 1b; vocabulário (Etapa 4) e tokens (Etapa 5) já revisados
* **O que fazer, para cada componente:**
  1. Responder às três perguntas, nesta ordem:
     * **estrutura:** quais partes ele tem?
     * **variantes:** quais versões ele assume?
     * **estados:** como reage à interação?
     Se uma das três não tiver resposta, registrar como lacuna.
  2. Conferir se cada parte segue o vocabulário da Etapa 4.
  3. Conferir se o componente usa só tokens e se todas as partes têm auto layout.
  4. Apontar as partes que poderiam ser **slots** (áreas que recebem conteúdo variável). Para cada uma, propor: nome, descrição, conteúdo padrão, o que pode entrar e o layout.
  5. Listar a informação de acessibilidade que falta (ex.: como o componente deve ser lido por leitor de tela).
  6. Propor os ajustes, indicando o possível impacto no desenvolvimento, e aplicar só depois da aprovação.
* **Saída:** componente revisado e lacunas registradas.

---

## Etapa 7 — Documentação para IA

* **Quem:** IA redige; designer revisa
* **Entrada:** saídas das Etapas 3 a 6
* **O que fazer:**
  1. Escrever o **arquivo de entrada** do {{DS_NAME}}, em três blocos:
     * **o que existe e onde consultar:** uma tabela "sua tarefa envolve… → leia…";
     * **o que fazer e o que nunca fazer** (ex.: nunca usar valor solto no lugar de token);
     * **o que fazer quando algo não existe** (ex.: avisar e perguntar antes de criar um componente novo).
  2. Incluir a regra de precedência: **a documentação vale mais que a aparência no Figma**; se o visual divergir da regra, sinalizar a divergência.
  3. Escrever um arquivo por assunto (princípios, vocabulário, tokens) e um por componente.
  4. No arquivo de cada componente, registrar: quando usar, quando não usar (cenário, motivo e alternativa), partes, variantes, estados, slots e acessibilidade.
  5. Manter cada arquivo curto. O que vale para todos fica só no arquivo de entrada ou no arquivo do assunto; não repetir.
* **Saída:** documentação do {{DS_NAME}} para IA.

---

## Etapa 8 — Passagem para código

* **Quem:** designer + pessoa de desenvolvimento parceira; IA apoia
* **Entrada:** tokens revisados (Etapa 5) e documentação (Etapa 7)
* **O que fazer:**
  1. Combinar com a pessoa de desenvolvimento parceira (se não houver, quem projeta decide e registra as decisões como provisórias) o que o design entrega, o que a pessoa de desenvolvimento implementa e em qual formato.
  2. Gerar os tokens em formato consumível por código a partir das variáveis do Figma.
  3. Conferir os valores gerados contra o Figma.
  4. Quando possível, ter os componentes em código, para a IA reutilizá-los em vez de recriá-los.
* **[a definir por quem projeta e pela pessoa de desenvolvimento parceira]:** o formato dos tokens em código e como ele se conecta à ferramenta de destino. Registre em `context/development-context.md`.
* **Saída:** tokens em formato consumível por código, validados.

---

## Etapa 9 — Teste e governança

* **Quem:** IA testa; designer decide
* **Entrada:** documentação (Etapa 7) e tokens em código (Etapa 8)
* **O que fazer:**
  1. Pedir a um agente que monte um visual ou tela usando **só** a documentação do {{DS_NAME}}.
  2. Avaliar o resultado:
     * quantas versões diferentes do mesmo componente ele criou (o esperado é uma);
     * se usou valores soltos;
     * se reutilizou componentes existentes ou criou novos;
     * se seguiu as regras de "nunca fazer".
  3. Para cada erro, identificar a regra que estava vaga ou faltando e propor a correção na documentação.
  4. Depois da aprovação, atualizar a documentação e repetir o teste.
* **Saída:** documentação corrigida e erros registrados, cada um com a regra que nasceu dele.

---

## Transversal — Registro UX + IA

* **Quando:** ao final de cada etapa em que a IA participou.
* **O que:** preencher `templates/ux-ai-record-template.md`, incluindo os erros da IA e as regras que nasceram deles.
