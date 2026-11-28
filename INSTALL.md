# Installation — Design system audit workflow (v2)

You are installing a project repository in Claude Code. The repository is already in this folder: all files were prepared in advance. Your job is to check it, connect the tools, fill in the placeholders, set up the initial memory and run a sanity test.

## Before you start: prerequisites (ask the designer to confirm all four)
1. If a Figma extension or connector is active in the general Claude app settings, it is turned off. Otherwise the session will have two Figma connections.
2. The designer has the Figma link of the design system to be audited and, if one exists, the Figma link of a reference design system.
3. Optional: if the design system has documentation pages (for example, foundations or layers), the designer has their links (in Figma: right-click the page name → copy link).
4. The designer knows which workstream ("frente") starts. The repository comes with one: `memory/projects/workstream-1.md`.

## Rules for the whole installation
- Talk to the designer in Brazilian Portuguese (pt-BR). All repository content is in Portuguese: keep it that way.
- Follow `memory/RULES.md` from the start.
- Do NOT rewrite, summarize or "improve" any file. The only changes allowed are: replacing the placeholders listed in Step 3; filling the fields listed in Step 4; creating `.mcp.json` (Step 2) and the backup copies in `_archive/pre-installation/` (Step 3); recording the completed step in `memory/MEMORY.md`; and, at the end, moving this file to `_archive/`.
- Ask one question at a time and wait for the answer.
- **Every action the designer must take appears in your visible answer**, in a code block, saying exactly where to do it: the terminal app, the Claude Code chat, or the app settings. Your reasoning is not visible to them. Never say you explained something if the explanation is not in your answer.
- Before any terminal command, explain in one or two simple sentences what it does and wait for approval. The designer may be learning to use the terminal: use short steps.
- When you are not sure, ask without suggesting an answer. Never offer a guess as the default option.
- Keep token use low: take the direct path described here; do not launch research subagents for information that is already in this file.
- Do not open any tool other than Figma during the installation. Do not read the work files inside `outputs/`: they are not needed for the installation.
- At the end of each step, write in `memory/MEMORY.md`, under "Última sessão", which installation step was completed. If the session is restarted, read it and continue from the next step.

## Step 1 — Check the structure
Confirm that these files and folders exist, without opening their content:

CLAUDE.md
.claude/skills/foundation-audit/SKILL.md
context/ (me.md, work.md, goals.md, development-context.md)
memory/ (MEMORY.md, RULES.md, CORRECTIONS.md, GLOSSARY.md)
memory/projects/workstream-1.md
processes/design-system-process.md
scripts/read-component.js
templates/ux-ai-record-template.md
outputs/records/
_archive/

Report what is present and what is missing. If something is missing, stop and ask the designer.

## Step 2 — Connectors
1. **Check the environment first.** Find out whether the `claude` command is available in this session's terminal.
   - **If it is available:** propose this command, explain it and wait for approval:
     `claude mcp add --transport http --scope project figma https://mcp.figma.com/mcp`
   - **If it is not available** (Claude Code inside the desktop app): do not ask the designer to install anything. Create the file `.mcp.json` at the root of the project with the content below. It has the same effect as the command. Show the content, explain it and wait for approval:
     ```json
     {
       "mcpServers": {
         "figma": {
           "type": "http",
           "url": "https://mcp.figma.com/mcp"
         }
       }
     }
     ```
2. **Read-only use.** Tell the designer that the Figma connector can also edit files. This project uses it only to read. Tool permissions must stay on "ask every time"; never choose "always allow" for tools that change files.
   - **Permission on the Figma file:** with some connectors, running a script (even a read-only one) requires edit permission on the file. With view-only permission, the script may be refused. Having edit permission does not authorize any edit.
   - **Plan B, if scripts are refused:** read what the connector allows without scripts (metadata, screenshots, documentation pages) and mark the origin of each value in the report (for example, "origem: documentação, não lido da variável"), as `memory/RULES.md` requires.
3. **Unused connectors.** List the connectors active in this session. Tell the designer which ones this project does not use (it only needs Figma), and explain that each active connector adds tools to every session and increases token use. Ask them to turn off the unused ones for this project. If you do not know the exact menu path in the app, say so; do not guess it.
4. Tell the designer, in a numbered list in your answer: (1) start a new session in this project; (2) if Claude Code asks whether to approve the `figma` server defined in this project, approve it; (3) in the chat, type `/mcp`, choose `figma` and then Authenticate; (4) send: "Leia o INSTALL.md e continue do passo 3".
   - Note: depending on the connector version, a file may need to be opened or linked before its tools work. If a Figma tool fails right after authentication, say so and ask the designer to send the link of the file again.

## Step 3 — Fill in the placeholders
After the restart:
1. Ask what name the designer wants for the project ({{PROJECT_NAME}}). Then ask for the Figma links of the design systems (the reference one first, if it exists, then the one being audited), one at a time.
2. Try to read the name of each file. The Figma tool may return only "Document": in that case, show the name taken from the end of the link and ask the designer to confirm or type the correct name.
3. If the designer has a documentation page, ask for its link and read the page to confirm it is the right one. Do not choose pages from a list by guessing.
4. Show the designer the final values below and wait for approval:
   - {{PROJECT_NAME}} → name of the project (as the designer wants to call it)
   - {{REFERENCE_DS_NAME}} → name of the reference design system (if none, "(sem referência)")
   - {{DS_NAME}} → name of the design system being audited
   - {{REFERENCE_DS_LINK}} → link of the reference design system (if none, "(sem referência)")
   - {{DS_LINK}} → link of the design system being audited
   - {{DOC_PAGE_NAME}} → name of the documentation page (optional; if none, "(sem página de documentação)")
   - **If there is no reference design system:** tell the designer that the method was designed for a reference, that this case has not been tested, and that the comparison steps of the skill will be skipped. Also warn that some sentences in the skill and in the process will read oddly (for example, "comparando com o (sem referência)"). Do not rewrite them during the installation.
5. First list where each placeholder appears, without changing anything. Before replacing, copy the affected files to `_archive/pre-installation/`, because there is no way to undo the replacement automatically.
6. Replace each placeholder in every file of the repository, except this one.
7. Search the whole repository for the six names above (`{{PROJECT_NAME}}`, `{{REFERENCE_DS_NAME}}`, `{{DS_NAME}}`, `{{REFERENCE_DS_LINK}}`, `{{DS_LINK}}`, `{{DOC_PAGE_NAME}}`). If any remains outside this file, report where. Other uses of double braces in explanatory text (for example, in the README) are not placeholders.

## Step 4 — Initial memory and context
1. Ask which workstream starts (prerequisite 4).
2. In `memory/MEMORY.md`, fill in: the active workstream, its current step and next step (from its file in `memory/projects/`), "Setup concluído em" with today's date, the connector status, and the date of the last session.
3. In the files in `memory/projects/`, fill in "Última atualização" with today's date.
4. If `context/me.md`, `context/work.md` or `context/goals.md` still have fields marked `[preencher]`, ask the designer to fill them in, one question at a time. Do not fill them with guesses. `context/development-context.md` is optional: ask only whether the designer wants to fill it now.
Do not change anything else.

## Step 5 — Sanity test
Follow the session protocol in `CLAUDE.md` (read the files it lists, in order). Then answer, in a few lines each:
1. Who is the designer, and how do they prefer the results?
2. What is the project, and what are its workstreams?
3. What does the project need to deliver, and how will you know it worked?
4. Which three rules would you never break?
5. Which workstream is active, and what is the next step?

Ask the designer to confirm each answer. If an answer is wrong, record it in `memory/CORRECTIONS.md`, point out which file caused the misunderstanding and propose a fix to that file. Wait for approval before changing it.

## Step 6 — Final report
Show the designer, in Portuguese:
- what was installed and configured;
- the values filled in Step 3;
- the result of the sanity test;
- which connectors are still active, and whether any unused one remains;
- the tools available: the skill `foundation-audit`;
- the next step of the active workstream.

Finally, ask the designer for permission to move this file (`INSTALL.md`) to `_archive/`. The installation is complete.
