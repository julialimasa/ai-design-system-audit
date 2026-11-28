---
name: foundation-audit
description: Audita as fundações (tokens) do {{DS_NAME}}, comparando com o {{REFERENCE_DS_NAME}} quando houver, para saber se uma IA consegue ler e usar esses tokens sem inventar nada. Use quando quem projeta pedir uma auditoria de fundação, de tokens ou de variáveis, ou antes de construir ou auditar componentes. Não audita componentes.
---

# Auditoria de fundação (v2)

## Para que serve

Responde a uma pergunta: **se uma IA ler as fundações do {{DS_NAME}}, ela consegue aplicar as cores, a tipografia, os espaços, os raios, as bordas, as sombras e as elevações certos, sem inventar nada?**

As fundações são a base de todos os componentes. Se a fundação estiver errada, todo componente construído sobre ela já nasce errado. Por isso esta auditoria vem antes de qualquer auditoria de componente. Quando o design system é para produtos de dados, os tokens de visualização de dados fazem parte dessa base.

O foco não é estética. É se os tokens estão **legíveis e completos para uma máquina**.

**Termos:** o {{REFERENCE_DS_NAME}} é o design system de referência (o "pai"). O {{DS_NAME}} é o design system que está sendo auditado (o "filho").

## Premissas

* **A IA só usa o que está escrito e estruturado.** Cada lacuna vira uma decisão que ela toma sozinha, e pode estar errada.
* **Contexto certo e enxuto vale mais que contexto completo.** Leia o necessário para cada critério, não o arquivo inteiro de uma vez.
* **O formato define se a informação chega à IA.** O que está só em imagens ou anotações visuais pode ser invisível para ela.
* **Corrigir na origem.** Um problema na fundação se repete em todo componente que a usa.

## Princípios desta skill

* **Só leitura.** Você diagnostica; não altera nada, nem no {{DS_NAME}} nem no {{REFERENCE_DS_NAME}}. Correções são decisão de quem projeta.
* **Reporte só o que foi lido.** Nada de suposições nos achados. Uma hipótese só aparece rotulada como **[interpretação]**, separada do dado, e nunca vira veredito.
* **Lacuna é falha, não inferência.** Se faltar informação, aponte a falta; não preencha. Preencher esconderia exatamente o problema que a auditoria deve mostrar.
* **Evidência em toda falha:** o nome do token, da coleção, do modo ou o valor encontrado.
* **Correção sugerida em toda falha,** em linguagem simples.
* **O {{REFERENCE_DS_NAME}} é referência, não gabarito.** Ele também pode ter problemas. As correções propostas são sempre para o {{DS_NAME}}.
* **Sugestão, não veredito sobre remoção.** Nunca escreva "pode remover". Escreva "sem uso nos componentes atuais" e deixe a decisão com quem projeta.
* **Cálculo por script, não de cabeça.** Contagens de uso e razões de contraste vêm de script, para o número ser sempre o mesmo e todos os itens serem checados.

## Antes de começar

1. Leia os links do Figma dos design systems em `context/work.md`. Se algum estiver faltando, pergunte a quem projeta. Se não houver design system de referência, pule, no "Passo a passo", o passo 2 (correspondência) e a origem do passo 4.
2. Confirme que você tem acesso de leitura aos arquivos e diga quais páginas e coleções de variáveis consegue ler em cada um. Se não conseguir ler algo, pare e avise. Se o motivo for permissão para rodar script, siga o plano B. Em alguns conectores, rodar um script (mesmo só de leitura) exige permissão de edição no arquivo; ter a permissão não autoriza editar. **Plano B:** se os scripts forem recusados, leia o que for possível sem script (metadados, capturas, páginas de documentação) e marque a origem de cada valor no relatório (por exemplo, "origem: documentação, não lido da variável").
3. Confirme com quem projeta quais modos o {{DS_NAME}} precisa ter (por exemplo, só claro, ou claro e escuro).
4. **Como ler as variáveis.** A ferramenta `get_variable_defs` exige uma camada selecionada e não mostra referências nem descrições. Use um script só de leitura via `use_figma`, **escrito na hora** (este repositório não traz um script pronto de inventário de variáveis), que lista coleções, modos, variáveis, referências, descrições e escopos. (Os nomes das ferramentas do conector podem mudar; confira o que está disponível.)

   * **Momento de revisão (obrigatório):** todo script escrito na hora é mostrado inteiro na conversa, com a explicação em português do que ele faz e do que não faz, e a execução **para** até quem projeta responder. Só rode depois de uma aprovação escrita **daquela versão exata** do script. Qualquer alteração exige nova aprovação: mostre o script de novo antes de rodar. O aviso de permissão da ferramenta não substitui essa aprovação (ver `memory/RULES.md`).
   * Se perguntarem "este script altera algo?", aponte a linha que prova que não.
   * Scripts salvos na pasta desta skill ficam marcados como **pendentes de revisão por quem conhece código** até alguém revisar.
5. **Referências até o valor final.** Os primitivos de um dos arquivos podem vir de outra biblioteca. Resolva cada referência até o valor final antes de comparar.
6. **Documentação visual como contexto.** Leia as páginas de documentação (cores, tipografia etc.) antes de apontar qualquer lacuna. Elas variam por design system e não têm formato fixo: use-as como contexto e para formular perguntas a quem projeta, não como critério. Nunca marque "ausente" sem ter lido a documentação.
7. **Contexto de desenvolvimento.** Se existir `context/development-context.md`, leia antes de comparar com o pai (o que a ferramenta de destino não permite, por exemplo, uma propriedade que ela não suporta). Se não existir, avise e siga. Se a data do arquivo estiver velha, sinalize "confirmar com quem projeta".
8. Se esta for uma das primeiras execuções, avise que a skill está em calibração: o relatório deve ser comparado com uma revisão manual.

## Passo a passo

### 1. Inventário

Liste, para cada design system: as coleções de variáveis, os modos e os tokens, separando **primitivos** (valores, como `azul-500`) de **semânticos** (funções, como `cor-acao-primaria`). Não avalie nada ainda.

### 2. Correspondência com o {{REFERENCE_DS_NAME}}

Para cada token semântico do {{DS_NAME}}, encontre o correspondente no {{REFERENCE_DS_NAME}} e classifique:

|Correspondência|Significa|
|-|-|
|Igual|Mesmo nome e mesmo valor|
|Igual\*|Igual, exceto por maiúsculas e minúsculas (ex.: `fundo/base` × `Fundo/Base`). Registre também em "Padrão único"|
|Valor diferente|Mesma função, valor diferente|
|Nome diferente|Mesmo valor e mesma função, nome diferente|
|Sem correspondente|Existe só no {{DS_NAME}}|
|Ausente no filho|Existe no {{REFERENCE_DS_NAME}}, mas não no {{DS_NAME}}|

Registre os dois lados como evidência (nome e valor). Não decida qual lado está certo.

### 3. Critérios

Avalie o {{DS_NAME}} em cada critério. Depois, verifique o mesmo critério no {{REFERENCE_DS_NAME}} para definir a origem (passo 4).

|Grupo|Critério|O que verificar|Por que importa para a IA|
|-|-|-|-|
|Camadas|Primitivo × semântico|Existem tokens de valor e tokens de função|Sem o semântico, a IA sabe qual é o valor, mas não para que ele serve|
|Camadas|Semântico aponta para primitivo|Nenhum semântico com valor fixo próprio|Valor fixo quebra a atualização e os modos|
|Camadas|Referências íntegras|Nenhum token aponta para variável apagada|Uma referência quebrada vira valor indefinido|
|Camadas|**Escopo e vínculo**|Escopos definidos em todas as variáveis, e nenhuma variável usada em propriedade de outro tipo (ex.: raio ligado a espaçamento)|Variável sem escopo aparece em qualquer lugar; vínculo de tipo errado muda uma coisa quando se mexe em outra|
|Nomes|Nome descreve função|`texto-erro`, não `vermelho-escuro`|A IA escolhe o token pelo nome|
|Nomes|Sem sinônimos|Uma função, um token (ver "Mesmo valor, nomes diferentes" no passo 5)|Dois tokens para a mesma função fazem cada geração escolher um|
|Nomes|Padrão único|Mesma ordem, separador e idioma em todos os nomes|Padrões misturados viram tokens tratados como diferentes|
|Significado|Descrição de uso|Cada semântico diz quando usar e quando não usar|O nome nem sempre basta; a descrição é o que a IA lê para decidir|
|Modos|Valor em todos os modos|Nenhum semântico vazio em algum modo (só se houver mais de um modo)|Um valor vazio quebra o componente só naquele modo|
|Acessibilidade|Contraste dos pares|Texto sobre fundo ≥ 4,5:1 (≥ 3:1 para texto grande), em cada modo|Se o par falha, todo componente que o usa falha|
|Completude|Cobertura de cor|Texto, fundo, borda, ícone e feedback|Toda categoria sem token vira valor solto|
|Completude|Tipografia por papel|Estilos para título, corpo, rótulo e legenda|Componentes dependem deles para textos de todo tipo|
|Completude|Escala de espaço|Escala definida para espaçamentos|Sem escala, a IA usa números arbitrários|
|Completude|Raio e borda|Tokens para raio de canto e espessura de borda|São valores que costumam escapar sem token|
|Completude|Sombra e elevação|Tokens para sombras e níveis de elevação|Sem eles, cada componente cria a própria sombra|
|Completude|Sem quase-duplicatas|Nenhum `#0055FF` ao lado de `#0056FF`|Quase-duplicatas confundem a escolha|
|Visualização de dados (se aplicável)|Tokens para gráficos|Paleta qualitativa, sequencial e divergente, cor de destaque e cor neutra|Sem eles, a IA inventa as cores dos gráficos|

**Sobre o contraste:**

* Primeiro leia os pares de texto e fundo já documentados nas páginas do arquivo.
* Calcule a razão por script, a partir dos valores finais. Teste de sanidade antes de usar: preto sobre branco deve dar 21:1.
* Pares que não estão documentados e só são plausíveis pelo nome (ex.: `texto-primario` sobre `fundo-primario`) vão para uma **segunda tabela**, "Pares plausíveis". Eles não contam como bloqueador até quem projeta confirmar o uso.
* Contrastes do pai também se conferem por script ou calculadora antes de serem tratados como fato.

**Sobre os tokens de visualização de dados:** se o design system é para produtos de dados e esses tokens ainda não existem, registre como "fundação a criar". Se o pai também não os tem, a origem é "herdado do pai". Liste o que falta.

### 3b. Uso nos componentes

Para cada token ou estilo que parecer sobrando (sem uso, duplicado ou fora do pai), conte onde ele está aplicado nas camadas dos componentes do próprio {{DS_NAME}}. A contagem é feita por script, **com autorização de quem projeta**.

* Reporte como "sem uso nos componentes atuais" (ou "usado em N camadas, em quais componentes"). Nunca como "pode remover".
* A conta só vale para o arquivo lido, na data da leitura.

### 3c. Legibilidade para IA (eixo próprio, só na auditoria)

Avalie **nome, descrição e escopo** de cada token como o que uma IA lê, e aponte melhorias (ex.: uso que só está na documentação visual e não no campo de descrição). Este eixo **não** inclui teste prático com uma IA nem a criação de nada. É sugestão para quem projeta.

### 4. Origem de cada problema

Para cada critério com 🟡 ou ❌, indique a origem:

|Origem|Significa|O relatório sugere|
|-|-|-|
|Só no filho|O {{REFERENCE_DS_NAME}} está correto nesse ponto|Corrigir no {{DS_NAME}}, seguindo o pai|
|Herdado do pai|O {{REFERENCE_DS_NAME}} tem o mesmo problema|Registrar como contexto. Corrigir no filho cria uma divergência com o pai, então a decisão é de quem projeta|
|Divergência|Os dois são diferentes, sem que um esteja errado pelos critérios|Sinalizar para quem projeta decidir se o filho deve seguir o pai|
|Divergência do pai|O pai contradiz a própria regra (ex.: um componente do pai quebra a regra de contraste do próprio pai)|Registrar com a evidência; quem projeta decide se segue o pai ou a regra|
|Divergência intencional|O filho diverge de propósito por uma restrição da ferramenta de destino|A IA propõe a hipótese **citando a restrição que a sustenta**. O rótulo só vale depois da confirmação de quem projeta|

**Quando a correção sugerida for "seguir o pai":** confira como o pai aplica aquele token em pelo menos um componente.

* (A) Por script: conte o uso do token nos componentes do pai.
* (B) Atalho: se quem projeta já souber o componente de referência do pai, olhe só esse.
O custo está em **como** se olha o pai (script e tabela compacta), não em olhar.

### 5. Status, bloqueadores e veredito

**Status de cada critério:** ✅ atende · 🟡 parcial · ❌ não atende · ⚪ não verificável.
O ⚪ também é um achado: se você não conseguiu ler a informação, a IA que gera código também não vai conseguir. Diga onde a informação deveria estar para ser lida.

**Bloqueadores** (qualquer um reprova a fundação, independentemente do resto):

* Token semântico com valor fixo em vez de referência.
* Nome por aparência ou sinônimos para a mesma função.
* Token semântico sem valor em um modo exigido.
* Par de texto e fundo com contraste abaixo do mínimo.

**"Mesmo valor, nomes diferentes" (bloqueador potencial):** tokens com o mesmo valor e nomes diferentes (ex.: `base/*` × `painel/*`) só viram bloqueador depois da resposta de quem projeta. Faça a pergunta neutra, em termos de uso:

> "Estes tokens têm o mesmo valor. Eles têm papéis diferentes? Se sim, qual a diferença e quando usar cada um? Se não, qual deve permanecer?"

Depois da resposta, o item vira **unificar** ou **especificar** (escrever a diferença na descrição).

**Veredito:**

* 🟢 **Pronto:** nenhum bloqueador e nenhum ❌.
* 🟡 **Pronto com ressalvas:** nenhum bloqueador, mas há ❌ ou vários 🟡.
* 🔴 **Não pronto:** pelo menos um bloqueador.

Use bloqueadores, e não uma nota, porque uma média esconde a falha crítica: uma fundação pode atender quase tudo e ainda ter um token que quebra todos os componentes.

### 6. Relatório

Use esta estrutura, em linguagem simples, porque quem corrige é quem projeta:

```markdown
# Auditoria de fundação — [data]

## Veredito
[🟢 / 🟡 / 🔴] + 2 ou 3 frases simples.

## Bloqueadores
| Bloqueador | Evidência | Origem | Correção sugerida |

## Mesmo valor, nomes diferentes (potenciais)
| Tokens | Valor | Pergunta a quem projeta |

## Correspondência com o {{REFERENCE_DS_NAME}}
| Token no filho | Token no pai | Correspondência | Evidência |

## Resumo por grupo
| Grupo | ✅ | 🟡 | ❌ | ⚪ |

## Falhas
| Critério | Status | Evidência | Origem | Correção sugerida |

## Pares de contraste
| Texto | Fundo | Modo | Razão | Status |

## Pares plausíveis (a confirmar)
| Texto | Fundo | Modo | Razão | Por que é plausível |

## Sem uso nos componentes atuais
| Token ou estilo | Onde aparece | Observação |

## Legibilidade para IA
| Token | Nome | Descrição | Escopo | Melhoria sugerida |

## Fundação a criar para visualização de dados (se aplicável)
[o que falta em tokens de visualização de dados]

## O que não foi possível ler
[o quê, e onde mover para ficar legível]

## Próximos passos
[em ordem de prioridade, começando pelos bloqueadores]
```

Salve em `outputs/foundation-audit-[AAAA-MM-DD].md`.

## Depois do relatório

* Não aplique nenhuma correção. Apresente o relatório e espere a resposta de quem projeta.
* Se o veredito for 🔴, a auditoria de componentes não deve começar antes de os bloqueadores serem resolvidos ou decididos por quem projeta.
* **Formato de resposta (sugestão, não exigência):** na primeira execução, funcionou bem quem projeta escrever uma análise por fundação e a IA consolidar em uma lista com etiquetas (Decisão / Em aberto), pontos a confirmar, to-dos e perguntas abertas.
* **Custo (recomendação, não medida):** uma sessão por fundação, com as decisões registradas em arquivo. A estimativa de que o contexto fica menor não foi medida.
* Pergunte se quem projeta quer registrar decisões a partir do relatório no arquivo da frente ativa, em `memory/projects/`.

## Limites desta versão

* Esta é a v2: cobre só as fundações. Ficaram para depois: primitivos fora de uso direto, camada de componente, nomes conversíveis para código, tokens de estado, token de foco, contraste de bordas e ícones, e opacidade.
* O que a IA consegue ler no Figma depende da conexão usada. Critérios que derem ⚪ devem ser revistos com quem projeta.
* Scripts de leitura prontos podem ser salvos na pasta da skill. Enquanto não forem revisados por quem conhece código, ficam marcados como pendentes.
* Nas primeiras execuções, os contrastes foram calculados pela IA, sem validação por ferramenta externa.
