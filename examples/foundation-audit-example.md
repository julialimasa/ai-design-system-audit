# Auditoria de fundação — exemplo ilustrativo

> ⚠️ **EXEMPLO FICTÍCIO.** Nenhum dado real. Os design systems "Lumen" e "Atlas", os tokens, os valores e as contagens foram inventados para mostrar o formato do relatório.

> Skill `foundation-audit` v2.
> Objeto: variáveis e estilos locais do **Lumen DS** (modo exigido: só claro, informado pela designer). Referência: **Atlas DS**, modo Light.
> Leitura feita com scripts só de leitura, aprovados por escrito antes de rodar. Nada foi alterado em nenhum dos dois arquivos.
> Convenção: **[dado]** = lido no Figma · **[interpretação]** = leitura da IA, a confirmar · **[cálculo]** = feito por script sobre os valores lidos.
> Páginas de documentação visual e arquivo de restrições de desenvolvimento lidos antes de apontar lacunas.

## Veredito

🔴 **Não pronto.** Há **1 bloqueador confirmado**: um token semântico com nome de aparência (`color/blue-button`). A correção é pequena, mas pela regra da skill qualquer bloqueador reprova a fundação.

* A base é boa: 23 dos 24 tokens semânticos apontam para primitivos, não há referência quebrada e os pares de texto e fundo documentados passam no contraste. O que mais falta para uma IA é **significado** (nenhum token tem descrição de uso), **escopos definidos**, **um padrão único de nomes** e **duas famílias inexistentes**: sombra e tokens de gráfico.

Há também 1 **bloqueador potencial**, que depende da resposta da designer (ver "Mesmo valor, nomes diferentes").

## Bloqueadores

|Bloqueador|Evidência|Origem|Correção sugerida|
|-|-|-|-|
|Nome por aparência|`color/blue-button` = #2563EB [dado]|Só no filho|Renomear pela função (ex.: `color/action/primary`). O nome final é decisão da designer|

## Mesmo valor, nomes diferentes (potenciais)

|Tokens|Valor|Pergunta à designer|
|-|-|-|
|`color/background/default` × `color/surface/default`|#FFFFFF|Estes tokens têm o mesmo valor. Eles têm papéis diferentes? Se sim, qual a diferença e quando usar cada um? Se não, qual deve permanecer?|

## Correspondência com o Atlas DS

> Comparação pelo valor final no modo claro. No pai, os primitivos vêm de outra biblioteca (remota); as referências foram resolvidas até o valor final [dado].

### Cor (12 tokens semânticos de cor do filho)

|Token no filho|Token no pai|Correspondência|Evidência (filho · pai)|
|-|-|-|-|
|`color/text/primary`|`Color/Text/Primary`|Igual*|#1F2933 · #1F2933|
|`color/text/secondary`|`Color/Text/Secondary`|Igual*|#6B7280 · #6B7280|
|`color/border/default`|`Color/Border/Default`|Igual*|#D1D5DB · #D1D5DB|
|`color/background/default`|`Color/Background/Default`|Igual*|#FFFFFF · #FFFFFF|
|`color/blue-button`|`Color/Action/Primary`|Nome diferente|#2563EB · #2563EB|
|`color/text/disabled`|`Color/Text/Muted`|Nome diferente|#9CA3AF · #9CA3AF|
|`color/error/fill`|`Color/Feedback/Error`|Nome diferente|#DC2626 · #DC2626|
|`color/text/inverse`|`Color/Text/OnAction`|Nome diferente|#FFFFFF · #FFFFFF|
|`color/text/link`|`Color/Text/Link`|Valor diferente|#5B8DEF · #2563EB|
|`color/warning/fill`|`Color/Feedback/Warning`|Valor diferente|#F5B700 · #FACC15|
|`color/surface/default`|—|Sem correspondente|#FFFFFF · —|
|`color/focus/ring`|—|Sem correspondente|#93C5FD · —|

**Resumo da cor:** Igual* 4 · Nome diferente 4 · Valor diferente 2 · Sem correspondente 2 (total 12).

* **Ausente no filho** (existe no pai, não no Lumen DS) [dado]: `Color/Background/Subtle`; `Color/Feedback/Success`; `Overlay/*` (4 tokens com transparência).
* Tokens de componente do pai: registrados só como contexto. Componentes não são comparados.

**Observação sobre os primitivos** [dado]: o pai tem `yellow-400` = #FACC15. No filho, `yellow-400` = #F5B700, e #FACC15 não existe. Por isso `color/warning/fill` não consegue ter o valor do pai.

**[interpretação]** Os 2 "Valor diferente" estão em link e aviso. Se forem adaptações intencionais para a ferramenta de BI, vale registrar o motivo. Se não, são candidatos a alinhar com o pai.

### Tipografia

|Estilo no filho|Estilo no pai|Correspondência|Evidência (filho · pai)|
|-|-|-|-|
|`Body/Default`|`Text/Body`|Nome diferente|14 px / 20 · 14 px / 20|
|`Heading/Small`|`Text/Heading-3`|Nome diferente|16 px / 24 · 16 px / 24|
|`Caption`|`Text/Caption`|Valor diferente|10,67 px / 16 · 12 px / 16|

**[interpretação]** O tamanho de `Caption` (10,67 px) é exatamente 8 pt convertido em px (pt × 1,333). **Hipótese de divergência intencional**, sustentada pela restrição registrada no arquivo de restrições de desenvolvimento ("a ferramenta de BI trabalha em pontos"). O rótulo só vale depois da confirmação da designer. Se confirmado, precisa estar escrito, senão a IA vai "arredondar" o valor.

### Espaço, raio e borda

|Filho|Pai|Correspondência|Evidência|
|-|-|-|-|
|`space/*` (8 valores, passo de 4)|`Space/*`|Nome diferente|4 a 32 · 4 a 32|
|`radius/*` (3 valores)|`Radius/*` (5 valores)|Valor diferente|4, 8, 16 · 2, 4, 8, 12, 16|
|—|`Border/Width/*`|Ausente no filho|— · 1, 2|

## Resumo por grupo

|Grupo|✅|🟡|❌|⚪|
|-|-|-|-|-|
|Camadas|2|1|1|0|
|Nomes|0|2|1|0|
|Significado|0|0|1|0|
|Modos|—|—|—|—|
|Acessibilidade|1|0|0|0|
|Completude|3|2|1|0|
|Visualização de dados|0|0|1|0|
|**Total**|**6**|**5**|**5**|**0**|

Modos: **não se aplica**. O Lumen DS exige só o modo claro e tem um único modo em todas as coleções.

## Falhas

|Critério|Status|Evidência|Origem|Correção sugerida|
|-|-|-|-|-|
|Semântico aponta para primitivo|🟡|23 de 24. `color/focus/ring` tem valor fixo (#93C5FD) [dado]|Só no filho|Criar o primitivo e apontar para ele|
|Escopo e vínculo|❌|Os 24 semânticos estão com escopo "todos" [dado]. O pai usa escopos específicos (ex.: só preenchimento de texto)|Só no filho|Definir escopo por tipo de uso, seguindo o pai|
|Nome descreve função|❌|`color/blue-button` [dado]|Só no filho|Ver Bloqueadores|
|Sem sinônimos|🟡|`background/default` × `surface/default`, mesmo valor [dado]|Só no filho|Aguarda a resposta da pergunta acima: unificar ou especificar|
|Padrão único|🟡|Cor usa `color/...` em minúsculas; tipografia usa `Body/Default`, com caixa diferente [dado]|Só no filho|Definir uma convenção única (Etapa 4)|
|Descrição de uso|❌|0 de 24 tokens e 0 de 3 estilos têm descrição [dado]|Herdado do pai (o pai também não tem)|Escrever a descrição de uso (quando usar e quando não usar)|
|Cobertura de cor|🟡|Falta feedback de sucesso [dado]|Só no filho|Seguir o pai (`Color/Feedback/Success`)|
|Raio e borda|🟡|3 raios (pai: 5); nenhum token de espessura de borda [dado]|Só no filho|Decidir se os raios 2 e 12 fazem falta; criar espessura de borda|
|Sombra e elevação|❌|Nenhum token de sombra [dado]|Só no filho|Seguir o pai, se fizer sentido para dashboards|
|Tokens para gráficos|❌|Não existem [dado]|Herdado do pai|Ver "Fundação a criar para os gráficos"|

**Critérios atendidos** ✅: Primitivo × semântico; Referências íntegras (0 quebradas); Tipografia por papel; Escala de espaço; Sem quase-duplicatas; Contraste dos pares documentados [dado, cálculo].

## Pares de contraste

Pares documentados nas páginas do arquivo [cálculo por script; teste de sanidade: preto sobre branco = 21:1]:

|Texto|Fundo|Modo|Razão|Status|
|-|-|-|-|-|
|`color/text/primary`|`color/background/default`|Claro|14,8:1|✅|
|`color/text/secondary`|`color/background/default`|Claro|4,8:1|✅|
|`color/text/inverse`|`color/blue-button`|Claro|5,2:1|✅|
|`color/text/primary`|`color/warning/fill`|Claro|8,2:1|✅|

## Pares plausíveis (a confirmar)

Não documentados; plausíveis pelo nome. **Não contam como bloqueador** até a designer confirmar o uso.

|Texto|Fundo|Modo|Razão|Por que é plausível|
|-|-|-|-|-|
|`color/text/link`|`color/background/default`|Claro|3,2:1 (abaixo de 4,5:1)|Link costuma aparecer sobre o fundo padrão|
|`color/text/disabled`|`color/background/default`|Claro|2,5:1|Texto desabilitado costuma aparecer sobre o fundo padrão. É isento do mínimo, mas fica pouco distinguível|

## Sem uso nos componentes atuais

Contagem por script, com autorização da designer. Vale só para o arquivo lido, na data da leitura.

|Token ou estilo|Onde aparece|Observação|
|-|-|-|
|`color/focus/ring`|0 camadas|Sem uso nos componentes atuais. A decisão sobre mantê-lo é da designer|
|`color/surface/default`|12 camadas, em 3 componentes|Está em uso. Relevante para a pergunta sobre `background/default`|

## Legibilidade para IA

|Token|Nome|Descrição|Escopo|Melhoria sugerida|
|-|-|-|-|-|
|`color/blue-button`|Descreve aparência, não função|Ausente|Todos|Renomear, descrever e restringir o escopo a preenchimento|
|`color/text/link`|Claro|Ausente|Todos|Descrever quando usar link e restringir o escopo a texto|
|`color/focus/ring`|Claro|Ausente|Todos|Descrever o uso (foco de teclado) e restringir o escopo a contorno|

## Fundação a criar para os gráficos

Não existe nenhum token de visualização de dados, nem no filho nem no pai (esperado). Origem: herdado do pai. Falta [dado]:

* Paleta qualitativa · Paleta sequencial · Paleta divergente · Cor de destaque · Cor neutra para gráficos.

**[interpretação]** O filho tem primitivos de 5 matizes que podem servir de base. A escolha das cores **não** cabe a esta auditoria: depende das diretrizes de dataviz e da decisão da designer.

## O que não foi possível ler

Nada ficou ⚪. Uma ressalva de método [dado]: os primitivos do Atlas DS vêm de outra biblioteca. Os valores finais foram resolvidos, mas essa biblioteca não foi lida diretamente.

## Próximos passos

1. **Bloqueador:** decidir o novo nome de `color/blue-button`.
2. **Bloqueador potencial:** responder à pergunta sobre `background/default` × `surface/default`.
3. **Valores diferentes do pai:** para cada um dos 2, decidir se é adaptação intencional (registrar o motivo) ou se deve seguir o pai. Confirmar também a hipótese do `Caption`.
4. **Pares plausíveis:** confirmar se `color/text/link` é usado sobre fundo claro. Se for, ajustar o valor.
5. **Escopos** e **descrições de uso** dos 24 semânticos e dos 3 estilos.
6. **Fundações ausentes:** sucesso, espessura de borda e sombra.
7. **Convenção de nomes** única, combinada com a pessoa de desenvolvimento (Etapa 4).
8. **Tokens de gráfico:** fundação a criar, ligada às diretrizes de dataviz.

Nenhuma correção foi aplicada.
