// =====================================================================
// PENDENTE DE REVISÃO POR QUEM CONHECE CÓDIGO
// Script SOMENTE DE LEITURA para o Figma (use_figma). Não altera nada.
// Só roda depois de aprovação por escrito desta versão exata.
// Qualquer alteração neste script exige nova aprovação (memory/RULES.md).
// Uso: levantamento de um componente (conjunto de variantes) e de suas camadas.
// Como preencher: no Figma, clique com o botão direito no nome da página e
// escolha "Copy link"; para o componente, selecione-o e use "Copy link to
// selection". No link, node-id=123-456 vira '123:456'.
// Efeito colateral: troca a página atual da sessão; o conteúdo do arquivo não muda.
// Limites: se o id da página estiver errado, o script falha sem mensagem clara;
// se o alvo for um componente único (não um conjunto), as camadas aparecem
// como "variantes"; o conteúdo interno de instâncias não é percorrido.
// =====================================================================

const PAGE_ID = '[ID-DA-PAGINA]';
const SET_ID = '[ID-DO-COMPONENTE]';

const page = await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);
const root = await figma.getNodeByIdAsync(SET_ID);
if (!root) return { erro: 'Nó não encontrado', id: SET_ID };

const cache = {};
async function nomeVariavel(id) {
  if (!(id in cache)) {
    const v = await figma.variables.getVariableByIdAsync(id);
    cache[id] = v ? v.name : '(variável não encontrada)';
  }
  return cache[id];
}
async function nomeEstilo(id) {
  if (!id || typeof id !== 'string') return null;
  if (!(id in cache)) {
    const s = await figma.getStyleByIdAsync(id);
    cache[id] = s ? s.name : '(estilo não encontrado)';
  }
  return cache[id];
}

const GENERICO = /^(Frame|Rectangle|Group|Vector|Ellipse|Line|Rounded Rectangle|Polygon|Star)\s?\d*$/i;
const hex = c => '#' + [c.r, c.g, c.b].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
const arred = n => Math.round(n * 100) / 100;

async function variaveis(node) {
  const out = {};
  const bv = node.boundVariables || {};
  for (const k of Object.keys(bv)) {
    const lista = Array.isArray(bv[k]) ? bv[k] : [bv[k]];
    const nomes = [];
    for (const a of lista) if (a && a.id) nomes.push(await nomeVariavel(a.id));
    if (nomes.length) out[k] = nomes;
  }
  return out;
}

async function paints(lista) {
  if (lista === figma.mixed || !Array.isArray(lista)) return 'misto';
  const res = [];
  for (const p of lista) {
    const item = { tipo: p.type, visivel: p.visible !== false };
    if (p.type === 'SOLID') {
      item.cor = hex(p.color);
      if (p.opacity !== undefined && p.opacity !== 1) item.opacidade = p.opacity;
      const a = p.boundVariables && p.boundVariables.color;
      if (a && a.id) item.variavel = await nomeVariavel(a.id);
    }
    res.push(item);
  }
  return res;
}

async function info(node, nivel) {
  const o = {
    id: node.id, nome: node.name, tipo: node.type, nivel,
    visivel: node.visible, nomeGenerico: GENERICO.test(node.name),
    largura: arred(node.width), altura: arred(node.height)
  };
  if ('layoutMode' in node) {
    o.autoLayout = node.layoutMode;
    if (node.layoutMode !== 'NONE') {
      o.espacoEntreItens = node.itemSpacing;
      o.padding = [node.paddingTop, node.paddingRight, node.paddingBottom, node.paddingLeft];
      o.eixoPrincipal = node.primaryAxisSizingMode;
      o.eixoSecundario = node.counterAxisSizingMode;
    }
  }
  if ('layoutSizingHorizontal' in node) {
    try { o.dimensionamento = [node.layoutSizingHorizontal, node.layoutSizingVertical]; } catch (e) {}
  }
  if ('cornerRadius' in node) o.raio = node.cornerRadius === figma.mixed ? 'misto' : node.cornerRadius;
  if ('fills' in node) o.preenchimentos = await paints(node.fills);
  if ('strokes' in node && node.strokes.length) {
    o.bordas = await paints(node.strokes);
    o.espessuraBorda = node.strokeWeight === figma.mixed ? 'misto' : node.strokeWeight;
  }
  if ('effects' in node && node.effects.length) {
    o.efeitos = node.effects.map(e => ({
      tipo: e.type, visivel: e.visible,
      deslocamento: e.offset ? [e.offset.x, e.offset.y] : null,
      raio: e.radius, cor: e.color ? hex(e.color) : null
    }));
  }
  if ('effectStyleId' in node) { const n = await nomeEstilo(node.effectStyleId); if (n) o.estiloEfeito = n; }
  if ('fillStyleId' in node) { const n = await nomeEstilo(node.fillStyleId); if (n) o.estiloPreenchimento = n; }
  if (node.type === 'TEXT') {
    o.texto = node.characters;
    o.estiloTexto = await nomeEstilo(node.textStyleId);
    o.fonte = node.fontName === figma.mixed ? 'misto' : node.fontName.family + ' ' + node.fontName.style;
    o.tamanhoFonte = node.fontSize === figma.mixed ? 'misto' : node.fontSize;
  }
  if (node.type === 'INSTANCE') {
    const mc = await node.getMainComponentAsync();
    o.componenteOriginal = mc ? mc.name : null;
  }
  if ('componentPropertyReferences' in node && node.componentPropertyReferences &&
      Object.keys(node.componentPropertyReferences).length) {
    o.propriedadesLigadas = node.componentPropertyReferences;
  }
  const v = await variaveis(node);
  if (Object.keys(v).length) o.variaveis = v;
  return o;
}

async function percorre(node, nivel, acc) {
  acc.push(await info(node, nivel));
  if ('children' in node && node.type !== 'INSTANCE') {
    for (const c of node.children) await percorre(c, nivel + 1, acc);
  }
}

const resultado = {
  raiz: { id: root.id, nome: root.name, tipo: root.type,
          descricao: 'description' in root ? root.description : null },
  propriedades: null,
  variantes: []
};
if (root.type === 'COMPONENT_SET') {
  const d = root.componentPropertyDefinitions;
  resultado.propriedades = Object.keys(d).map(k => ({
    nome: k, tipo: d[k].type, padrao: d[k].defaultValue, opcoes: d[k].variantOptions || null
  }));
}
const filhos = 'children' in root ? root.children : [];
for (const c of filhos) {
  const acc = [];
  await percorre(c, 0, acc);
  resultado.variantes.push({ id: c.id, nome: c.name, tipo: c.type, camadas: acc });
}

const bytes = JSON.stringify(resultado).length;
if (bytes > 90000) {
  return { aviso: 'Resultado grande demais; ler variante por variante',
           bytes, variantes: resultado.variantes.map(v => ({ id: v.id, nome: v.nome, camadas: v.camadas.length })) };
}
return { bytes, ...resultado };
