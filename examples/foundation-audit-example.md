# Auditoria de fundação — exemplo ilustrativo

> ⚠️ **EXEMPLO FICTÍCIO.** Nenhum dado real. Os design systems "Lumen" e "Atlas", os tokens, os valores, as contagens e os achados foram inventados para mostrar o formato do relatório.

> Skill `foundation-audit` v2.
> Objeto: variáveis e estilos locais do **Lumen DS** (modo exigido: só claro, informado por quem projeta). Referência: **Atlas DS**, modo Light.
> Leitura feita com scripts só de leitura, aprovados por escrito antes de rodar. Nada foi alterado em nenhum dos dois arquivos.
> Convenção: **[dado]** = lido no Figma · **[interpretação]** = leitura da IA, a confirmar · **[cálculo]** = feito por script sobre os valores lidos.
> Páginas de documentação visual e arquivo de contexto de desenvolvimento lidos antes de apontar lacunas.

## Veredito

🔴 **Não pronto.** Há **1 bloqueador confirmado**: um token semântico com valor fixo em vez de referência (`color/focus/ring`). A correção é pequena, mas pela regra da skill qualquer bloqueador reprova a fundação.

* A base é boa: os nomes descrevem função, não há referência quebrada e os pares de texto e fundo documentados passam no contraste. O que mais falta para uma IA é **significado** (só 6 dos 26 tokens semânticos têm descrição de uso), **escopos completos**, **níveis de elevação** e **tokens de gráfico**. Há também um par de primitivos quase iguais.

Há ainda 1 **bloqueador potencial**, que depende da resposta de quem projeta (ver "Mesmo valor, nomes diferentes").

## Bloqueadores

|Bloqueador|Evidência|Origem|Correção sugerida|
|-|-|-|-|
|Semântico com valor fixo|`color/focus/ring` = #93C5FD, sem referência a primitivo [dado]|Só no filho|Apontar para um primitivo (existe `blue-300` = #93C5FD). A escolha final é de quem projeta|

## Mesmo valor, nomes diferentes (potenciais)

|Tokens|Valor|Pergunta a quem projeta|
|-|-|-|
|`color/surface/card` × `color/surface/panel`|#F9FAFB|Estes tokens têm o mesmo valor. Eles têm papéis diferentes? Se sim, qual a diferença e quando usar cada um? Se não, qual deve permanecer?|

## Correspondência com o Atlas DS

> Comparação pelo valor final no modo claro. No pai, os primitivos vêm de outra biblioteca (remota); as referências foram resolvidas até o valor final [dado].

### Cor (13 tokens semânticos de cor do filho)

|Token no filho|Token no pai|Correspondência|Evidência (filho · pai)|
|-|-|-|-|
|`color/text/primary`|`Color/Text/Primary`|Igual*|#1F2933 · #1F2933|
|`color/text/secondary`|`Color/Text/Secondary`|Igual*|#6B7280 · #6B7280|
|`color/border/default`|`Color/Border/Default`|Igual*|#D1D5DB · #D1D5DB|
|`color/background/default`|`Color/Background/Default`|Igual*|#FFFFFF · #FFFFFF|
|`color/action/primary`|`Color/Action/Default`|Nome diferente|#2563EB · #2563EB|
|`color/text/on-action`|`Color/Text/Inverse`|Nome diferente|#FFFFFF · #FFFFFF|
|`color/error/fill`|`Color/Feedback/Error`|Nome diferente|#DC2626 · #DC2626|
|`color/text/placeholder`|`Color/Text/Hint`|Nome diferente|#9CA3AF · #9CA3AF|
|`color/success/fill`|`Color/Feedback/Success`|Valor diferente|#16A34A · #15803D|
|`color/border/strong`|`Color/Border/Strong`|Valor diferente|#6B7280 · #4B5563|
|`color/surface/card`|—|Sem correspondente|#F9FAFB · —|
|`color/surface/panel`|—|Sem correspondente|#F9FAFB · —|
|`color/focus/ring`|—|Sem correspondente|#93C5FD (valor fixo) · —|

**Resumo da cor:** Igual* 4 · Nome diferente 4 · Valor diferente 2 · Sem correspondente 3 (total 13).

* **Ausente no filho** (existe no pai, não no Lumen DS) [dado]: `Color/Background/Elevated`; `Color/Feedback/Info`; `Scrim/*` (3 tokens com transparência).
* Tokens de componente do pai: registrados só como contexto. Componentes não são comparados.

**Observação sobre os primitivos** [dado]: as escalas de verde e de cinza são iguais nos dois arquivos. A diferença está na escolha do tom: no filho, `color/success/fill` aponta para `green-600` e `color/border/strong` para `gray-500`; no pai, os equivalentes apontam um tom acima (`green-700` e `gray-600`).

**[interpretação]** Os 2 "Valor diferente" seguem o mesmo padrão: o filho usa tons um nível mais claros. Se for uma escolha intencional, vale registrar o motivo. Se não, são candidatos a alinhar com o pai.

### Tipografia

|Estilo no filho|Estilo no pai|Correspondência|Evidência (filho · pai)|
|-|-|-|-|
|`Body/Default`|`Text/Body`|Nome diferente|14 px Regular · 14 px Regular|
|`Heading/Small`|`Text/Heading-3`|Nome diferente|16 px Semibold · 16 px Semibold|
|`Label`|`Text/Label`|Valor diferente|12 px Medium · 12 px Semibold|

### Espaço, raio e borda

|Filho|Pai|Correspondência|Evidência|
|-|-|-|-|
|`space/*` (12 valores, passo de 2)|`Space/*` (8 valores, passo de 4)|Valor diferente|2 a 24 · 4 a 32|
|`radius/*` (3 valores)|`Radius/*` (5 valores)|Valor diferente|4, 8, 16 · 2, 4, 8, 12, 16|
|`stroke/*`|`Stroke/Width/*`|Nome diferente|1, 2 · 1, 2|

**[interpretação]** A escala de espaço com passo de 2 é uma **hipótese de divergência intencional**, sustentada pela restrição registrada no arquivo de contexto de desenvolvimento ("a ferramenta de destino trabalha com grade de 2 px"). O rótulo só vale depois da confirmação de quem projeta.

## Resumo por grupo

|Grupo|✅|🟡|❌|⚪|
|-|-|-|-|-|
|Camadas|2|1|1|0|
|Nomes|1|2|0|0|
|Significado|0|1|0|0|
|Modos|—|—|—|—|
|Acessibilidade|1|0|0|0|
|Completude|2|3|1|0|
|Visualização de dados|0|0|1|0|
|**Total**|**6**|**7**|**3**|**0**|

Modos: **não se aplica**. O Lumen DS exige só o modo claro e tem um único modo em todas as coleções.

## Falhas

|Critério|Status|Evidência|Origem|Correção sugerida|
|-|-|-|-|-|
|Semântico aponta para primitivo|❌|25 de 26. `color/focus/ring` tem valor fixo [dado]|Só no filho|Ver Bloqueadores|
|Escopo e vínculo|🟡|9 de 26 semânticos estão com escopo "todos" [dado]. O pai define escopo em todos|Só no filho|Definir escopo por tipo de uso, seguindo o pai|
|Sem sinônimos|🟡|`surface/card` × `surface/panel`, mesmo valor [dado]|Só no filho|Aguarda a resposta da pergunta acima: unificar ou especificar|
|Padrão único|🟡|Cor usa `color/...` em minúsculas; tipografia usa `Body/Default`, com caixa diferente [dado]|Só no filho|Definir uma convenção única (Etapa 4)|
|Descrição de uso|🟡|6 de 26 tokens e 1 de 3 estilos têm descrição [dado]. No pai, todos têm|Só no filho|Escrever a descrição de uso (quando usar e quando não usar)|
|Cobertura de cor|🟡|Falta feedback de informação e fundo elevado [dado]|Só no filho|Seguir o pai (`Color/Feedback/Info`, `Color/Background/Elevated`)|
|Raio e borda|🟡|3 raios no filho, 5 no pai [dado]|Só no filho|Decidir se os raios 2 e 12 fazem falta|
|Sombra e elevação|🟡|Existem `shadow/sm` e `shadow/md`, mas nenhum nível de elevação [dado]. O pai tem `Elevation/1` a `Elevation/3`|Só no filho|Decidir se os níveis de elevação fazem sentido para o produto|
|Sem quase-duplicatas|❌|`blue-500` = #2563EB e `blue-550` = #2462EA [dado]|Só no filho|Verificar o uso de `blue-550` (ver "Sem uso") e decidir qual permanece|
|Tokens para gráficos|❌|Não existem [dado]|Herdado do pai|Ver "Fundação a criar para visualização de dados"|

**Critérios atendidos** ✅: Primitivo × semântico; Referências íntegras (0 quebradas); Nome descreve função; Contraste dos pares documentados; Tipografia por papel; Escala de espaço [dado, cálculo].

## Pares de contraste

Pares documentados nas páginas do arquivo [cálculo por script; teste de sanidade: preto sobre branco = 21:1]:

|Texto|Fundo|Modo|Razão|Status|
|-|-|-|-|-|
|`color/text/primary`|`color/background/default`|Claro|14,8:1|✅|
|`color/text/secondary`|`color/background/default`|Claro|4,8:1|✅|
|`color/text/on-action`|`color/action/primary`|Claro|5,2:1|✅|
|`color/text/primary`|`color/surface/card`|Claro|14,1:1|✅|

## Pares plausíveis (a confirmar)

Não documentados; plausíveis pelo nome. **Não contam como bloqueador** até quem projeta confirmar o uso.

|Texto|Fundo|Modo|Razão|Por que é plausível|
|-|-|-|-|-|
|`color/text/placeholder`|`color/background/default`|Claro|2,5:1 (abaixo de 4,5:1)|Texto de exemplo em campos costuma aparecer sobre o fundo padrão|
|`color/text/secondary`|`color/surface/panel`|Claro|4,6:1|Texto de apoio costuma aparecer em painéis|

## Sem uso nos componentes atuais

Contagem por script, com autorização de quem projeta. Vale só para o arquivo lido, na data da leitura.

|Token ou estilo|Onde aparece|Observação|
|-|-|-|
|`color/surface/panel`|0 camadas|Sem uso nos componentes atuais. Relevante para a pergunta sobre `surface/card`|
|`color/surface/card`|14 camadas, em 4 componentes|Está em uso|
|`blue-550` (primitivo)|2 camadas, em 1 componente|Usado diretamente, sem token semântico|

## Legibilidade para IA

|Token|Nome|Descrição|Escopo|Melhoria sugerida|
|-|-|-|-|-|
|`color/focus/ring`|Claro|Ausente|Todos|Apontar para primitivo, descrever o uso (foco de teclado) e restringir o escopo a contorno|
|`color/surface/card`|Claro|Ausente|Preenchimento|Escrever a diferença em relação a `surface/panel`, se houver|
|`color/text/placeholder`|Claro|Ausente|Todos|Descrever o uso (texto de exemplo em campos) e restringir o escopo a texto|

## Fundação a criar para visualização de dados (se aplicável)

Não existe nenhum token de visualização de dados, nem no filho nem no pai. Origem: herdado do pai. Falta [dado]:

* Paleta qualitativa · Paleta sequencial · Paleta divergente · Cor de destaque · Cor neutra para gráficos.

**[interpretação]** O filho tem primitivos de 4 matizes que podem servir de base. A escolha das cores **não** cabe a esta auditoria: depende de diretrizes de visualização de dados e da decisão de quem projeta.

## O que não foi possível ler

Nada ficou ⚪. Uma ressalva de método [dado]: os primitivos do Atlas DS vêm de outra biblioteca. Os valores finais foram resolvidos, mas essa biblioteca não foi lida diretamente.

## Próximos passos

1. **Bloqueador:** apontar `color/focus/ring` para um primitivo.
2. **Bloqueador potencial:** responder à pergunta sobre `surface/card` × `surface/panel`.
3. **Quase-duplicatas:** decidir entre `blue-500` e `blue-550`.
4. **Valores diferentes do pai:** para cada um, decidir se é escolha intencional (registrar o motivo) ou se deve seguir o pai. Confirmar também a hipótese da escala de espaço.
5. **Pares plausíveis:** confirmar se `color/text/placeholder` é usado sobre fundo claro. Se for, ajustar o valor.
6. **Escopos** e **descrições de uso** que faltam.
7. **Fundações incompletas:** feedback de informação, fundo elevado, níveis de elevação e raios.
8. **Convenção de nomes** única, combinada com a pessoa de desenvolvimento parceira (Etapa 4).
9. **Tokens de gráfico:** fundação a criar, se o produto precisar.

Nenhuma correção foi aplicada.
