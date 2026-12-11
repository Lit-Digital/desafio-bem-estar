// Gera a imagem (PNG) do termo com o mosaico, para baixar ou anexar ao e-mail.
import { HAB, PROGRAMA, iniciais, periodo } from './dados.js';
import { svgPersonagem } from './personagens.js';

function carregaSvg(svg) {
  return new Promise((ok, erro) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = erro;
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('width="100%" height="100%"', 'width="480" height="480"'));
  });
}

function carregaImagem(src) {
  return new Promise((ok, erro) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = erro;
    img.src = src;
  });
}

function linhas(ctx, texto, largura) {
  const palavras = texto.split(' ');
  const out = [];
  let atual = '';
  for (const w of palavras) {
    const teste = atual ? atual + ' ' + w : w;
    if (ctx.measureText(teste).width > largura && atual) { out.push(atual); atual = w; } else atual = teste;
  }
  if (atual) out.push(atual);
  return out;
}

function escreve(ctx, texto, x, y, largura, altLinha) {
  const ls = linhas(ctx, texto, largura);
  ls.forEach((l, i) => ctx.fillText(l, x, y + i * altLinha));
  return y + ls.length * altLinha;
}

function retArred(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function gerarImagemTermo(p, participantes) {
  if (document.fonts?.ready) await document.fonts.ready;
  const h = HAB[p.desafio];
  const { ini, fim } = periodo(p.data);
  const W = 1080;
  const M = 80;
  const lista = [...participantes].sort((a, b) => a.data.localeCompare(b.data));
  const n = Math.max(lista.length, 48);
  const cols = n <= 48 ? 12 : n <= 160 ? 16 : 24;
  const rows = Math.ceil(n / cols);
  const gap = 6;
  const tile = (W - 2 * M - (cols - 1) * gap) / cols;

  // mede o texto antes, para saber a altura da imagem
  const medida = document.createElement('canvas').getContext('2d');
  medida.font = '400 34px Inter, sans-serif';
  const termo = `Eu, ${p.nome}, me comprometo a viver o desafio ${h.desafio} de ${ini} a ${fim}, ao lado de ${h.personagem}.`;
  const nTermo = linhas(medida, termo, W - 2 * M).length;
  const yTermo = 400;
  const yAss = yTermo + nTermo * 50 + 150;
  const yMosaico = yAss + 170;
  const H = yMosaico + rows * (tile + gap) + 170;

  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = h.tinta;
  ctx.fillRect(0, 0, W, 320);

  const img = await carregaSvg(svgPersonagem(p.desafio));
  ctx.drawImage(img, W - M - 240, 40, 240, 240);

  const logo = await carregaImagem('./abbott-logo.png').catch(() => null);
  if (logo) ctx.drawImage(logo, M, 44, 30 * (logo.width / logo.height), 30);
  ctx.fillStyle = h.texto;
  ctx.font = '600 24px Inter, sans-serif';
  ctx.fillText(PROGRAMA.nome.toUpperCase(), M, 118);
  ctx.fillStyle = '#000075';
  ctx.font = '700 54px "Source Serif 4", sans-serif';
  escreve(ctx, 'Termo simbólico de compromisso', M, 182, 620, 60);
  ctx.fillStyle = h.texto;
  ctx.font = '600 28px Inter, sans-serif';
  ctx.fillText(`${h.desafio} · com ${h.personagem}`, M, 296);

  ctx.fillStyle = '#000075';
  ctx.font = '400 34px Inter, sans-serif';
  let y = escreve(ctx, termo, M, yTermo, W - 2 * M, 50);
  ctx.fillStyle = '#344042';
  ctx.font = '400 28px Inter, sans-serif';
  escreve(ctx, 'Este compromisso é simbólico: não vale nota nem cobrança. Vale o cuidado comigo, um dia de cada vez.', M, y + 30, W - 2 * M, 42);

  ctx.fillStyle = '#000075';
  ctx.font = 'italic 600 48px "Source Serif 4", sans-serif';
  ctx.fillText(p.assinatura, M, yAss);
  ctx.fillRect(M, yAss + 22, 560, 3);
  ctx.fillStyle = '#5C6668';
  ctx.font = '400 22px Inter, sans-serif';
  ctx.fillText(`Assinado em ${new Date(p.data).toLocaleDateString('pt-BR')}`, M, yAss + 60);

  ctx.fillStyle = '#000075';
  ctx.font = '700 30px "Source Serif 4", sans-serif';
  ctx.fillText('Você no mosaico do programa', M, yMosaico - 30);
  for (let i = 0; i < rows * cols; i++) {
    const x = M + (i % cols) * (tile + gap);
    const yy = yMosaico + Math.floor(i / cols) * (tile + gap);
    const q = lista[i];
    retArred(ctx, x, yy, tile, tile, 8);
    if (!q) { ctx.fillStyle = '#F2EBDE'; ctx.fill(); continue; }
    if (q.id === p.id) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.strokeStyle = h.cor;
      ctx.stroke();
      ctx.fillStyle = '#000075';
      ctx.font = `700 ${Math.round(tile * 0.36)}px Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(iniciais(q.nome), x + tile / 2, yy + tile / 2 + tile * 0.13);
      ctx.textAlign = 'left';
    } else {
      ctx.fillStyle = HAB[q.desafio].cor;
      ctx.fill();
    }
  }

  ctx.fillStyle = '#5C6668';
  ctx.font = '400 20px Inter, sans-serif';
  escreve(ctx, PROGRAMA.aviso, M, H - 90, W - 2 * M, 28);
  return cv.toDataURL('image/png');
}

export async function baixarImagemTermo(p, participantes) {
  const url = await gerarImagemTermo(p, participantes);
  const a = document.createElement('a');
  a.href = url;
  a.download = `termo-${HAB[p.desafio].id}-${p.nome.split(' ')[0].toLowerCase()}.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function linkEmail(p) {
  const h = HAB[p.desafio];
  const { ini, fim } = periodo(p.data);
  const corpo = [
    `Olá, ${p.nome.split(' ')[0]}!`,
    '',
    'TERMO SIMBÓLICO DE COMPROMISSO',
    `Eu, ${p.nome}, me comprometo a viver o desafio ${h.desafio} de ${ini} a ${fim}, ao lado de ${h.personagem}.`,
    'Este compromisso é simbólico: não vale nota nem cobrança. Vale o cuidado comigo, um dia de cada vez.',
    '',
    `Assinado: ${p.assinatura}`,
    '',
    'Suas missões diárias:',
    ...h.missoes.map((m) => `- ${m}`),
    '',
    'A imagem do termo com o mosaico está anexa.',
    '',
    PROGRAMA.aviso,
  ].join('\n');
  return `mailto:${encodeURIComponent(p.email)}?subject=${encodeURIComponent(`Seu compromisso com o desafio ${h.desafio}`)}&body=${encodeURIComponent(corpo)}`;
}
