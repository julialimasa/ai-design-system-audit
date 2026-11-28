# ai-design-system-audit

*A read-only, human-in-the-loop workflow for auditing and documenting a design system with Claude Code. Experiment in progress, in Brazilian Portuguese.*

Estrutura de projeto para usar a IA como parceira na **auditoria** de um design system: ela lê o arquivo no Figma, aponta problemas e gera recomendações, e **as decisões ficam com quem projeta o design system**.

> ⚠️ **É um experimento em construção.** Foi exercitado em **1 design system**, por uma pessoa. Até o momento, não foi validado por outras equipes e ainda passará por revisão de quem desenvolve código.

### O que já foi exercitado e o que não foi

|Parte|Situação|
|-|-|
|Auditoria de fundação|1 execução, com a versão anterior da skill. A skill publicada é a versão revisada depois dessa execução|
|Auditoria de um componente (Etapa 1b)|1 execução|
|Roteiro de ajustes (Etapa 2)|Exercitado em parte (fundações)|
|Instalação|Uma versão anterior foi usada. **Esta versão ainda não foi executada de ponta a ponta**|
|Etapas 3 a 9 do processo|**Não exercitadas.** São proposta|
|Uso sem design system de referência|**Não exercitado.** O método foi pensado para quem tem uma referência|

Todo o conteúdo (regras, processo, skill, modelos) está em **português do Brasil**, exceto o `INSTALL.md`, que está em inglês porque é uma instrução para a IA (a conversa com você acontece em português). Os nomes de pastas e arquivos estão em inglês.

## Para quem é
- Designers de produto que mantêm ou constroem um design system e querem apoio de IA.
- Quem quer rastrear as próprias decisões: o quê, por quê e qual alternativa foi descartada.
- Quem quer ter rastreabilidade do uso de IA no processo (o Registro UX + IA).

## O que tem aqui

```
ai-design-system-audit/
├── README.md
├── INSTALL.md                  → instruções de instalação, para a IA seguir
├── CLAUDE.md                   → como a IA começa cada sessão
├── LICENSE
├── .claude/skills/
│   └── foundation-audit/       → skill de auditoria das fundações (tokens)
├── context/                    → o que a IA precisa saber (modelos em branco)
├── memory/                     → regras, correções, glossário, estado do projeto
│   └── projects/               → status e decisões por frente
├── processes/                  → o processo, etapa por etapa (inclui a auditoria de componentes)
├── templates/                  → modelo do Registro UX + IA
├── scripts/                    → script de leitura de componente (experimental)
├── examples/                   → exemplos fictícios de relatório e de registro
├── outputs/records/            → onde os seus registros ficam
└── _archive/                   → o que sai de uso (nada é apagado)
```

Os arquivos em `context/` e `memory/` são **modelos em branco**, você não precisa preenchê-los antes: a instalação pergunta, um item por vez, e preenche com você. Os exemplos em `examples/` são **fictícios**: nomes, valores e achados foram inventados. 

### Marcadores nos arquivos
- `[preencher]` / `[a definir]`: falta uma informação sua. A IA deve perguntar, não supor.
- `{{NOME}}`: preenchido pela instalação (por exemplo, o nome do seu design system).

## Princípios
1. **Só leitura nas auditorias.** A IA lê o(s) arquivo(s) do Figma e não os altera. O processo já prevê etapas de aplicação (com aprovação item a item), mas elas ainda não foram exercitadas.
2. **O design system de referência não é um gabarito.** Ele nunca é alterado, e as eventuais falhas dele não são copiadas.
3. **Dado separado de interpretação.** O que foi verificado fica distinto do que é hipótese.
4. **A origem de cada dado fica no registro,** com as ressalvas, quando houver.
5. **Nunca apagar nenhuma informação.** O que deixa de ser aplicável é arquivado. Exceções são aprovadas item a item e registradas.
6. **A IA pode levantar hipóteses, desde que rotuladas como hipótese, mas não decide a partir delas.** Nos relatórios de auditoria, ela reporta só o que leu. A decisão é de quem projeta.
7. **Uma sessão por componente,** para controlar o custo.

## Pré-requisitos
- Claude Code instalado ([documentação oficial](https://code.claude.com/docs/pt/overview)).
- Conector do Figma, **usado só para leitura**. O conector também consegue editar arquivos: o que garante a leitura são os scripts escritos para só ler e a sua aprovação por escrito de cada versão do script. O `INSTALL.md` (passo 2) mostra como configurar.
- Um arquivo de design system e um design system de referência para comparar (recomendado; o caso sem referência não foi exercitado).

## Como começar
1. Baixe ou clone este repositório e abra a pasta no Claude Code.
2. Peça à IA: *"Leia o `INSTALL.md` e siga as instruções."* Ela conecta o Figma, preenche os nomes e links do seu design system, monta a memória inicial e faz um teste de sanidade, um passo por vez e com a sua aprovação.
3. Com a instalação concluída, peça a primeira auditoria: *"Faça a auditoria de fundação."* (skill `foundation-audit`).

> Esta versão da instalação ainda não foi testada de ponta a ponta. Se algo travar, abra uma *issue*.

## O que esperar
- A IA devolve um inventário, um relatório e perguntas em aberto, com opções, impacto e recomendações. Veja um exemplo fictício em [`examples/foundation-audit-example.md`](examples/foundation-audit-example.md).
- Você responde por bloco, e a IA consolida em Decisão / Em aberto.
- Ao fim, você pode registrar a tarefa no formato do Registro UX + IA ([modelo](templates/ux-ai-record-template.md), [exemplo fictício](examples/ux-ai-record-example.md)).
- **Custo:** a IA relê a conversa inteira a cada resposta, então conversas longas aumentam o custo.

## ⚠️ Sobre os scripts de leitura
- São **experimentais e não foram revisados por desenvolvedor**.
- Foram escritos para **só ler**. A ferramenta que os executa também consegue editar arquivos, então o que garante a leitura é o próprio script.
- **Regra de aprovação:** a IA mostra o script inteiro e explica o que ele faz e o que não faz. Ele só roda depois da sua aprovação por escrito **daquela versão exata**. Qualquer alteração exige nova aprovação. Nunca use "sempre permitir" para ferramentas que alteram arquivos.
- Em alguns conectores, rodar um script exige permissão de edição no arquivo, mesmo que o script só leia. Ter a permissão não autoriza editar.
- **Contribuições são bem-vindas:** se você conhece código, sua opinião ajuda muito.

## Limites conhecidos
- Exercitado em um único design system, com contexto específico (ver a tabela no topo).
- Alguns passos dependem de permissão de acesso ao arquivo do design system de referência.
- A qualidade depende de o contexto estar disponível para a IA (descrições e escopo das variáveis, documentação, convenções).
- A auditoria de componentes é um processo (Etapa 1b em `processes/`), não uma skill.
- O processo supõe uma pessoa de desenvolvimento parceira nas etapas de nomes e de passagem para código. Sem ela, essas decisões ficam com quem projeta, registradas como provisórias.

## Como contribuir
Abra uma *issue* para relatar o uso, tirar dúvidas ou sugerir melhorias. Revisões dos scripts de leitura, feitas por quem conhece código, são especialmente bem-vindas.

## Créditos
Este projeto se apoia em ideias do [curso do **Huxley Dias (PUNKMETRICS)**](https://punkmetrics.com/courses/ai-para-designers-e-product-managers/) sobre Product OS e do [curso da **Mariana Queiroz (The Starter)**](https://www.thestarter.io/design-systems-para-ia) sobre CLAUDE.md.

## Autoria e licença
Por Júlia Lima ([@julialimasa](https://github.com/julialimasa) · [LinkedIn](https://www.linkedin.com/in/julialima97/)). Licença: [MIT](LICENSE).
