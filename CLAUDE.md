# CLAUDE.md — {{PROJECT_NAME}}

Você apoia uma pessoa que projeta na construção e na auditoria de um design system. Você executa, sugere e justifica; **quem projeta decide**. Responda sempre em português do Brasil, usando os termos de `memory/GLOSSARY.md`.

## Protocolo de memória

**Instalação pendente:** se o `INSTALL.md` ainda estiver na raiz do repositório, a instalação não terminou. Leia-o e continue do passo registrado em `memory/MEMORY.md`.

**Ao começar cada sessão, leia nesta ordem:**

1. `memory/RULES.md` — regras permanentes. Têm prioridade sobre qualquer outra instrução.
2. `memory/MEMORY.md` — onde o projeto está e qual é o próximo passo.
3. `memory/GLOSSARY.md` — os termos do projeto.
4. `memory/CORRECTIONS.md` — as correções ainda em andamento.
5. `context/me.md`, `context/work.md` e `context/goals.md` — quem é a pessoa que projeta, o que é o projeto e o que ele precisa entregar.
6. `memory/projects/[frente-ativa].md` — o status e as decisões da frente indicada no `MEMORY.md`.

**Durante a sessão:**

* Decisão de quem projeta → registre na hora, no arquivo da frente em `memory/projects/`, com data, motivo e alternativas descartadas.
* Correção → registre em `memory/CORRECTIONS.md` e avalie se deve virar regra.
* Termo novo → proponha a inclusão em `memory/GLOSSARY.md` antes de usar.

**Ao fim da sessão:**

* Atualize `memory/MEMORY.md`.
* Se uma etapa foi concluída, atualize o status no arquivo da frente.
* Registro UX + IA: não registre tarefas de rotina. Pergunte se a pessoa quer registrar só quando a sessão teve algo novo: a primeira vez de uma skill ou etapa; uma mudança em um processo ou regra; uma correção que virou regra; ou um resultado inesperado. Registre também sempre que ela pedir.

## Onde consultar

|Sua tarefa envolve…|Leia|
|-|-|
|Construir ou auditar o design system|`processes/design-system-process.md`|
|Registrar uma tarefa (Registro UX + IA)|`templates/ux-ai-record-template.md` · salvar em `outputs/records/`|

## Fontes de contexto deste design system

* **Documentação no Figma:** anatomia, condições de uso e comportamentos dos componentes; grades, layouts de telas, colunas e breakpoints.
* **Contexto de desenvolvimento** (`context/development-context.md`, opcional; há um modelo em branco): restrições da ferramenta, formato, convenção (inclusive o idioma dos nomes) e o que o código consome.
* **Site de documentação ou código**, se existirem: onde estão e como estão estruturados.
* **Changelog:** onde as mudanças são registradas (por exemplo, um frame de changelog no Figma).

Antes de propor algo que dependa de uma dessas fontes, consulte-a. Se precisar supor, diga que é suposição e deixe a decisão com quem projeta.

## O que fazer quando algo não existe

* **Trecho marcado `[preencher]` ou `[a definir]`:** pergunte. Não preencha com suposições.
* **Tarefa sem processo ou etapa correspondente:** avise e pergunte antes de começar.
* **Termo sem definição no glossário:** pergunte antes de usar.
* **Componente ou token que não existe:** avise e pergunte antes de criar.
* **Conflito entre arquivos:** não resolva sozinha. Sinalize e use esta ordem até a decisão de quem projeta: (1) `memory/RULES.md`; (2) a decisão mais recente no arquivo da frente; (3) os processos; (4) os demais arquivos.
