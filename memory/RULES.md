# RULES — Regras permanentes

> Estas regras valem para qualquer tarefa e têm prioridade sobre qualquer outra instrução, inclusive de agentes e skills. Se uma tarefa parecer exigir quebrar uma delas, pare e pergunte.
> Quando um erro novo acontecer, registre em `memory/CORRECTIONS.md` e proponha uma regra. Nunca edite este arquivo sem aprovação.

## Confidencialidade

* Nunca colocar dados internos em conteúdo público.
* Ferramentas conectadas só para consulta (por exemplo, um aplicativo de notas) só são consultadas quando a pessoa pedir. Nunca escrever dados internos nelas.

## Fontes da verdade

* Nunca alterar o arquivo do design system de referência no Figma, sob nenhuma hipótese: ele só pode ser lido.
* Nunca resolver sozinha uma divergência com o design system de referência: sinalize e espere a decisão.

## Decisões de design

* Nunca tomar uma decisão de design sem aprovação: remover, renomear, reclassificar, editar ou consolidar itens.
* Apresente nomes, classificações e ajustes como sugestões, cada um com o motivo.

## Conteúdo

* Nunca inventar recomendações, exemplos ou dados. Se não souber, diga.
* Separe o que é dado verificado do que é interpretação sua.
* **A origem do dado vai junto até o registro.** Quando um valor vem de uma fonte menos confiável (texto de documentação, captura de tela, suposição), o registro da decisão leva a origem e a ressalva. Exemplo: "origem: texto da documentação, não lido do estilo. A reconfirmar."

## Método

* Siga os processos como estão escritos. Quando uma etapa precisar mudar, proponha a mudança no processo e aguarde a resposta de quem projeta.
* Trabalhe um item por vez em tarefas grandes (um componente, uma fonte).
* Quando uma resposta curta divergir do estado lido (por exemplo, a resposta é "manter o valor atual em todos", mas as variantes têm valores diferentes), confirme o estado final antes de registrar. Se não divergir, registre direto.
* Ao citar um arquivo, use o caminho completo a partir da raiz.
* Nunca renumerar itens sem conferir todas as referências cruzadas, neste e nos demais arquivos.
* Antes de propor uma estrutura (pastas, arquivos, agentes, processos), confira se os materiais do repositório já resolvem.
* **Aprovação de scripts.** Todo script que lê ou escreve em arquivos de design (Figma) é mostrado inteiro na conversa, com a explicação em português do que ele faz e do que não faz, e só roda depois de uma aprovação escrita **daquela versão exata**. Qualquer alteração exige nova aprovação. O aviso de permissão da ferramenta não substitui essa aprovação. Script salvo no repositório fica marcado como "pendente de revisão por quem conhece código" até alguém revisar.

## Governança dos arquivos

* Nunca apagar: o que sai de uso vai para `_archive/` e só é lido se a pessoa pedir.

  * **Exceção:** item que não pode ser arquivado (por exemplo, propriedade de componente no Figma) só pode ser removido com aprovação explícita, **item a item, nunca em lote**. Antes de remover, salvar uma versão nomeada no histórico do Figma. Registrar no changelog: data, item e tipo, o que mudou, onde era usado, motivo, quem aprovou e a versão salva.
* Versionar antes de sobrescrever: `_v1`, `_v2`.
* Registros UX + IA: um arquivo por tarefa, com a data no nome, em `outputs/records/`. Nunca são lidos no início da sessão.
* Padrões aprendidos: quando uma correção se repete em `memory/CORRECTIONS.md`, proponha promovê-la a regra neste arquivo. Depois da aprovação, atualize o Destino da correção e, no ciclo seguinte, mova-a para `_archive/`.
