// Protótipo: os participantes ficam no navegador (localStorage). No Power Apps: lista QS_Participantes.
import { ORDEM, PERGUNTAS, calcular } from './dados.js';

const CHAVE = 'qh_participantes_v1';

export function listar() {
  try {
    const v = JSON.parse(localStorage.getItem(CHAVE) || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

function gravar(lista) {
  localStorage.setItem(CHAVE, JSON.stringify(lista));
  window.dispatchEvent(new Event('qh-dados'));
}

export function salvar(p) {
  gravar([...listar(), p]);
  return p;
}

export function limpar() {
  gravar([]);
}

export function novoId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

const NOMES = ['Ana', 'Bruno', 'Carla', 'Diego', 'Elisa', 'Fábio', 'Gabriela', 'Hugo', 'Isabela', 'João', 'Larissa', 'Marcos', 'Natália', 'Otávio', 'Paula', 'Rafael', 'Sofia', 'Tiago', 'Vanessa', 'William'];
const SOBRENOMES = ['Alves', 'Barros', 'Costa', 'Dias', 'Esteves', 'Freitas', 'Gomes', 'Lima', 'Moura', 'Nunes', 'Pereira', 'Rocha', 'Silva', 'Teixeira'];

// primeira visita neste navegador: o mosaico já começa com gente, para a demonstração (marcados como exemplo)
export function semearPrimeiraVisita() {
  if (localStorage.getItem('qh_semeado')) return;
  localStorage.setItem('qh_semeado', '1');
  if (!listar().length) gerarExemplos(40);
}

// participantes fictícios para demonstrar o painel e o mosaico (marcados como exemplo)
export function gerarExemplos(qtd = 40) {
  const agora = Date.now();
  const novos = Array.from({ length: qtd }, (_, i) => {
    const nome = NOMES[Math.floor(Math.random() * NOMES.length)] + ' ' + SOBRENOMES[Math.floor(Math.random() * SOBRENOMES.length)];
    const fraco = ORDEM[Math.floor(Math.random() * ORDEM.length)];
    const resp = PERGUNTAS.map((p) => {
      const base = p.h === fraco ? Math.floor(Math.random() * 2) : 1 + Math.floor(Math.random() * 3);
      return Math.min(3, base);
    });
    const { notas, desafio } = calcular(resp);
    const data = new Date(agora - Math.floor(Math.random() * 14 * 86400000) - i * 60000).toISOString();
    return {
      id: novoId() + i, nome, email: nome.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(' ', '.') + '@exemplo.com',
      data, resp, notas, desafio, assinatura: nome, querEmail: Math.random() > 0.2, exemplo: true,
    };
  });
  gravar([...listar(), ...novos]);
}
