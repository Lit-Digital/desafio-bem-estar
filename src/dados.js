// Tudo o que o RH pode querer trocar está aqui: nome do programa, hábitos, personagens, desafios e perguntas.
// Na fase Power Apps, cada bloco vira uma lista do SharePoint (QS_Desafios, QS_Perguntas).

export const PROGRAMA = {
  nome: 'Desafio Bem-Estar',
  duracaoDias: 21,
  aviso: 'Este questionário não é uma avaliação médica: ele só sugere um desafio de hábitos. Em caso de dúvida sobre a sua saúde, procure um profissional.',
};

export const HAB = {
  sono: {
    id: 'sono', nome: 'Sono', cor: '#2E4AED', tinta: '#D6DBFC', texto: '#000075',
    personagem: 'Lumi, a Coruja', desafio: '21 Noites de Sono',
    frase: 'Seu corpo pede descanso de verdade. Vamos recuperar suas noites, uma de cada vez.',
    missoes: ['Desligar as telas 30 minutos antes de deitar', 'Dormir e acordar sempre no mesmo horário', 'Anotar como acordou, de 1 a 5'],
  },
  movimento: {
    id: 'movimento', nome: 'Movimento', cor: '#FF5729', tinta: '#FCDED4', texto: '#520000',
    personagem: 'Tico, a Raposa', desafio: 'Mexa-se 30',
    frase: 'Pequenos movimentos somam. Em 21 dias, o seu corpo vai sentir a diferença.',
    missoes: ['30 minutos de caminhada ou atividade', 'Levantar 3 minutos a cada hora sentado', 'Escada no lugar do elevador uma vez por dia'],
  },
  alimentacao: {
    id: 'alimentacao', nome: 'Alimentação', cor: '#73D26B', tinta: '#E3FAE0', texto: '#124F00',
    personagem: 'Nina, a Coelha', desafio: 'Prato Colorido',
    frase: 'Quanto mais cores no prato, mais nutrientes. Bora colorir as refeições?',
    missoes: ['Três cores diferentes no almoço', 'Uma fruta no lugar de um lanche industrializado', 'Montar ou cozinhar uma refeição por dia'],
  },
  hidratacao: {
    id: 'hidratacao', nome: 'Hidratação', cor: '#00BFDE', tinta: '#CCF2FA', texto: '#003D54',
    personagem: 'Gota', desafio: '8 Copos por Dia',
    frase: 'Água é energia. O seu desafio é transformar beber água em hábito.',
    missoes: ['Um copo de água ao acordar', 'Garrafa sempre por perto no trabalho', 'Trocar um refrigerante ou suco por água'],
  },
  mente: {
    id: 'mente', nome: 'Mente', cor: '#8054F2', tinta: '#E5DEFC', texto: '#330066',
    personagem: 'Zeca, a Tartaruga', desafio: 'Pausa Consciente',
    frase: 'Ir devagar também é avançar. Vamos criar pausas que recarregam a mente.',
    missoes: ['Cinco minutos de respiração guiada', 'Uma pausa sem tela a cada duas horas', 'Anotar uma coisa boa do dia antes de dormir'],
  },
};

export const ORDEM = ['sono', 'movimento', 'alimentacao', 'hidratacao', 'mente'];
// empate entre hábitos com a mesma nota: vence o primeiro desta lista
export const DESEMPATE = ['sono', 'mente', 'movimento', 'alimentacao', 'hidratacao'];

// cada opção vale o seu índice: 0 (menos saudável) a 3 (mais saudável)
export const PERGUNTAS = [
  { h: 'sono', t: 'Quantas horas você costuma dormir por noite?', o: ['Menos de 5 horas', '5 a 6 horas', '6 a 7 horas', '7 horas ou mais'] },
  { h: 'movimento', t: 'Em quantos dias da semana você faz pelo menos 30 minutos de atividade física?', o: ['Nenhum', '1 ou 2 dias', '3 ou 4 dias', '5 dias ou mais'] },
  { h: 'alimentacao', t: 'Quantas porções de frutas, verduras e legumes você come por dia?', o: ['Nenhuma ou 1', '2 porções', '3 ou 4 porções', '5 ou mais'] },
  { h: 'hidratacao', t: 'Quantos copos de água você bebe por dia?', o: ['Até 3 copos', '4 ou 5 copos', '6 ou 7 copos', '8 ou mais'] },
  { h: 'mente', t: 'Com que frequência você se sente estressado ou sobrecarregado?', o: ['Quase sempre', 'Frequentemente', 'Às vezes', 'Raramente'] },
  { h: 'sono', t: 'Você acorda se sentindo descansado?', o: ['Quase nunca', 'Às vezes', 'Frequentemente', 'Quase sempre'] },
  { h: 'movimento', t: 'Quanto tempo você passa sentado num dia comum?', o: ['Mais de 10 horas', '8 a 10 horas', '6 a 8 horas', 'Menos de 6 horas'] },
  { h: 'alimentacao', t: 'Com que frequência você come fast food ou ultraprocessados?', o: ['Todo dia', '3 a 5 vezes por semana', '1 ou 2 vezes por semana', 'Raramente'] },
  { h: 'hidratacao', t: 'Você troca a água por refrigerante, suco ou café ao longo do dia?', o: ['Quase sempre', 'Frequentemente', 'Às vezes', 'Raramente'] },
  { h: 'mente', t: 'Você faz pausas para descansar a mente durante o trabalho?', o: ['Nunca', 'Raramente', 'Às vezes', 'Sempre'] },
];

export const NOTA_MAX = (PERGUNTAS.length / ORDEM.length) * 3;

// notas por hábito e o desafio (o hábito de menor nota)
export function calcular(resp) {
  const notas = Object.fromEntries(ORDEM.map((k) => [k, 0]));
  PERGUNTAS.forEach((p, i) => { notas[p.h] += resp[i] ?? 0; });
  let desafio = DESEMPATE[0];
  DESEMPATE.forEach((k) => { if (notas[k] < notas[desafio]) desafio = k; });
  return { notas, desafio };
}

export function iniciais(nome) {
  const p = (nome || '').trim().split(/\s+/).filter(Boolean);
  if (!p.length) return 'EU';
  return ((p[0][0] || '') + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase();
}

export function dataCurta(d) {
  return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear();
}

export function periodo(inicioIso) {
  const ini = new Date(inicioIso);
  const fim = new Date(ini.getTime() + (PROGRAMA.duracaoDias - 1) * 86400000);
  return { ini: dataCurta(ini), fim: dataCurta(fim) };
}
