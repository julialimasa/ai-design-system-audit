# Registro UX + IA — exemplo ilustrativo

> ⚠️ **EXEMPLO FICTÍCIO.** Nenhum dado real. Tarefa, números, tempos e avaliações foram inventados para mostrar como preencher o registro.

## Registro de Tarefa

### Identificação

- **Etapa:** Frente 1 · Etapa 1a
- **Nome da tarefa:** Auditoria das fundações do Lumen DS com a skill `foundation-audit` v2
- **Frente:** Frente 1
- **Fase:** 1
- **Data de conclusão:** 2026-03-12

### O que foi feito

Rodei a skill de auditoria nas fundações (cores, tipografia, espaço, raio e borda) do Lumen DS, comparando com o Atlas DS, que é a referência. A IA leu 24 tokens semânticos e 3 estilos de texto, avaliou 16 critérios e entregou um relatório com veredito 🔴 (1 bloqueador: um token com nome de aparência). Revisei o relatório, respondi a pergunta sobre dois tokens com o mesmo valor e decidi, item por item, o que seria ajustado e o que seria registrado como adaptação intencional.

### Por que foi feito

Os componentes de gráfico vão nascer em cima das fundações. Se os tokens estiverem ambíguos ou incompletos, uma IA que ler o design system vai inventar valores, e o erro se repete em todo gráfico. A auditoria busca responder: "uma IA consegue ler e usar esses tokens sem inventar nada?". O objetivo era também testar se a leitura por script, com revisão minha, substitui a conferência manual no Figma.

### Como a IA foi usada

- **Ferramenta(s) utilizada(s):** Claude Code (com o conector do Figma, em modo só leitura) e a skill `foundation-audit`.
- **Tipo de uso:** leitura estruturada de variáveis, cruzamento entre dois arquivos, cálculo de contraste e redação do relatório.
- **O que foi dado como input para a IA:** links dos dois arquivos do Figma, a informação de que o Lumen DS só tem modo claro e o arquivo de restrições da ferramenta de destino (BI).
- **O que a IA devolveu como output:** relatório de auditoria com veredito, bloqueadores, tabela de correspondência com o pai, falhas com origem, pares de contraste e próximos passos.
- **Houve iteração?** Sim, 2 rodadas. Na primeira, a IA apontou "falta um papel de texto de legenda" sem ter lido a documentação visual; ao reler, encontrou o estilo documentado. Na segunda, o relatório saiu corrigido.

### Uso de tokens (opcional)

- **Sessões ou rodadas:** 2
- **Tamanho aproximado do contexto:** 40 mil → 180 mil tokens
- **Onde o custo se concentrou:** na releitura do contexto a cada chamada, não nos arquivos lidos
- **Fonte do número:** relatório de uso da ferramenta (exemplo ilustrativo)

### Avaliação do resultado

- **Qualidade do output (1 a 5):** 4
  - 1 = Inutilizável, descartei tudo
  - 2 = Fraco, precisei refazer a maior parte
  - 3 = Aceitável, usei como base mas ajustei bastante
  - 4 = Bom, usei com ajustes pontuais
  - 5 = Excelente, usei quase como saiu

- **O que funcionou bem:**
"A tabela de correspondência com o pai mostrou em minutos coisas que eu levaria horas para ver no Figma, como a escala de amarelo deslocada. A separação entre dado lido e interpretação da IA me deixou saber em que confiar. O cálculo de contraste por script, com o teste de preto sobre branco (21:1), deu segurança nos números."

- **O que não funcionou ou poderia melhorar:**
"A IA concluiu que faltava algo sem ter lido a documentação visual (1 caso). Também achei o relatório longo para quem não conhece o projeto: as 10 falhas ficaram misturadas com contexto. Na próxima vez, peço um resumo de 5 linhas no topo, além do veredito."

- **Tempo comparado ao processo manual:**
"Estimativa do processo manual: ~6h (abrir variável por variável nos dois arquivos, calcular contrastes, montar tabela). Com IA: ~2h30, incluindo revisão do script e do relatório. Economia de ~60%. Estimativa minha, não medida."

- **A IA substituiu ou complementou o trabalho humano nesta tarefa?**
"Complementou. A leitura e o cruzamento foram da IA. A decisão sobre o que é adaptação intencional e o que deve seguir o pai foi minha, porque depende de contexto que a IA não tem."

### Dado verificado × interpretação (opcional)

- **Verificado (fonte):** os 24 tokens e as referências, lidos por script nos dois arquivos; razões de contraste calculadas por script, com teste de preto sobre branco (21:1)
- **Interpretação (a confirmar):** que o tamanho de legenda de 10,67 px vem de uma escala em pontos (hipótese da IA, aguarda confirmação da designer)
- **Como foi conferido:** relatório comparado com uma revisão manual de 5 tokens, sem divergência

### Aprendizados e observações

"A regra 'lacuna é falha, não inferência' da skill é o que faz o relatório ser útil: a IA aponta a falta em vez de preencher. Mas isso exige que ela leia a documentação antes, senão aponta falta que não existe. Também percebi que a pergunta neutra sobre tokens com o mesmo valor ('têm papéis diferentes?') me fez pensar no uso, em vez de eu responder 'pode unificar' no automático. Ideia de conteúdo: um post sobre 'o que uma IA consegue e não consegue julgar numa auditoria de design system'."

---

## Compilação — Avaliação geral (preencher no fim do ciclo)

*(Seção deixada em branco: só se preenche depois de reunir vários registros.)*
