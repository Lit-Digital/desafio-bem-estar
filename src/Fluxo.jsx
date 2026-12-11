import React, { useEffect, useRef, useState } from 'react';
import { HAB, ORDEM, PERGUNTAS, PROGRAMA, NOTA_MAX, calcular } from './dados.js';
import { listar, salvar, novoId } from './armazenamento.js';
import { Personagem, Mosaico, TextoTermo, EmailPrevia } from './componentes.jsx';
import { baixarImagemTermo, linkEmail } from './termoImagem.js';

const LETRAS = ['A', 'B', 'C', 'D'];
const ETAPAS = [
  { id: 'perfil', nome: 'Seus dados' },
  { id: 'quiz', nome: '10 perguntas' },
  { id: 'resultado', nome: 'Seu desafio' },
  { id: 'termo', nome: 'Termo de compromisso' },
  { id: 'enviado', nome: 'Mosaico por e-mail' },
];
const EMAIL_OK = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export default function Fluxo() {
  const [tela, setTela] = useState('inicio');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [lgpd, setLgpd] = useState(false);
  const [q, setQ] = useState(0);
  const [resp, setResp] = useState(Array(PERGUNTAS.length).fill(null));
  const [assinatura, setAssinatura] = useState('');
  const [querEmail, setQuerEmail] = useState(true);
  const [erro, setErro] = useState('');
  const [registro, setRegistro] = useState(null);
  const [gerando, setGerando] = useState(false);
  const timer = useRef(null);
  const topo = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { topo.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, [tela]);

  const ir = (t) => { setErro(''); setTela(t); };
  const { notas, desafio } = calcular(resp);
  const des = HAB[desafio];
  const primeiro = nome.trim().split(/\s+/)[0] || 'você';

  function continuar(e) {
    e.preventDefault();
    if (!nome.trim()) return setErro('Informe o seu nome.');
    if (!EMAIL_OK.test(email.trim())) return setErro('Informe um e-mail válido.');
    if (!lgpd) return setErro('Para continuar, marque o consentimento.');
    setQ(0);
    ir('quiz');
  }

  function escolher(i) {
    const nova = resp.slice();
    nova[q] = i;
    setResp(nova);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (q < PERGUNTAS.length - 1) setQ(q + 1);
      else ir('resultado');
    }, 260);
  }

  function assinar(e) {
    e.preventDefault();
    if (!assinatura.trim()) return setErro('Digite o seu nome para assinar.');
    const p = salvar({
      id: novoId(), nome: nome.trim(), email: email.trim(), data: new Date().toISOString(),
      resp, notas, desafio, assinatura: assinatura.trim(), querEmail, exemplo: false,
    });
    setRegistro(p);
    ir('enviado');
  }

  function refazer() {
    setResp(Array(PERGUNTAS.length).fill(null));
    setAssinatura('');
    setRegistro(null);
    setQ(0);
    ir('quiz');
  }

  async function baixar() {
    setGerando(true);
    try { await baixarImagemTermo(registro, listar()); } finally { setGerando(false); }
  }

  const etapaAtual = ETAPAS.findIndex((x) => x.id === tela);
  const pergunta = PERGUNTAS[q];
  const hab = HAB[pergunta.h];
  const respondidas = resp.filter((r) => r != null).length;

  return (
    <div className="fluxo">
      <aside className="fluxo-lado" aria-label="Sobre o programa">
        <p className="rotulo">{PROGRAMA.nome}</p>
        <h2>Cuide de um hábito por {PROGRAMA.duracaoDias} dias</h2>
        <p className="suave">Responda, descubra o seu desafio e assine um compromisso simbólico. Cada pessoa vira um quadrado no mosaico do programa.</p>
        <ol className="etapas">
          {ETAPAS.map((x, i) => (
            <li key={x.id} className={i === etapaAtual ? 'atual' : i < etapaAtual ? 'feita' : ''}>
              <span className="etapa-num">{i < etapaAtual ? '✓' : i + 1}</span>{x.nome}
            </li>
          ))}
        </ol>
        <div className="lado-personagens">
          {ORDEM.map((k) => (
            <div key={k} className="lado-personagem">
              <Personagem tipo={k} tam={44} />
              <div><strong>{HAB[k].personagem}</strong><span>{HAB[k].nome}</span></div>
            </div>
          ))}
        </div>
      </aside>

      <section className="fluxo-cartao" ref={topo}>
        {tela === 'inicio' && (
          <div className="pilha">
            <div className="faixa-personagens">
              {ORDEM.map((k) => <Personagem key={k} tipo={k} tam={60} />)}
            </div>
            <p className="rotulo">Questionário de hábitos</p>
            <h1>Como estão os seus hábitos?</h1>
            <p className="suave grande">São 10 perguntas rápidas sobre sono, movimento, alimentação, hidratação e mente. No fim, você ganha um desafio de {PROGRAMA.duracaoDias} dias e um personagem para te acompanhar.</p>
            <div className="chips">
              <span>3 minutos</span><span>10 perguntas</span><span>Desafio de {PROGRAMA.duracaoDias} dias</span>
            </div>
            <button className="btn" onClick={() => ir('perfil')}>Começar</button>
            <p className="aviso">{PROGRAMA.aviso}</p>
          </div>
        )}

        {tela === 'perfil' && (
          <form className="pilha" onSubmit={continuar} noValidate>
            <button type="button" className="voltar" onClick={() => ir('inicio')}>‹ Voltar</button>
            <h2>Antes de começar</h2>
            <p className="suave">Usamos o seu nome no termo de compromisso e o e-mail para enviar o seu mosaico.</p>
            <label className="campo">
              <span>Nome</span>
              <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome completo" autoComplete="name" />
            </label>
            <label className="campo">
              <span>E-mail</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nome@empresa.com" autoComplete="email" />
            </label>
            <label className="marcar">
              <input type="checkbox" checked={lgpd} onChange={(e) => setLgpd(e.target.checked)} />
              <span>Concordo com o uso das minhas respostas, de forma anônima, nos indicadores do programa de bem-estar.</span>
            </label>
            {erro && <p className="erro" role="alert">{erro}</p>}
            <button className="btn" type="submit">Ir para as perguntas</button>
          </form>
        )}

        {tela === 'quiz' && (
          <div className="pilha">
            <div className="linha-entre">
              <button className="voltar" onClick={() => (q > 0 ? setQ(q - 1) : ir('perfil'))}>‹ Voltar</button>
              <span className="contador">{q + 1} de {PERGUNTAS.length}</span>
            </div>
            <div className="progresso" role="progressbar" aria-valuemin={0} aria-valuemax={PERGUNTAS.length} aria-valuenow={respondidas}>
              <div style={{ width: `${(respondidas / PERGUNTAS.length) * 100}%` }} />
            </div>
            <div className="linha">
              <Personagem tipo={hab.id} tam={52} />
              <span className="chip-hab" style={{ background: hab.tinta, color: hab.texto }}>{hab.nome}</span>
            </div>
            <h2 className="pergunta">{pergunta.t}</h2>
            <div className="opcoes" role="group" aria-label="Opções de resposta">
              {pergunta.o.map((txt, i) => {
                const sel = resp[q] === i;
                return (
                  <button
                    key={txt}
                    className={'opcao' + (sel ? ' sel' : '')}
                    style={sel ? { background: hab.tinta } : undefined}
                    aria-pressed={sel}
                    onClick={() => escolher(i)}
                  >
                    <span className="letra">{LETRAS[i]}</span>{txt}
                  </button>
                );
              })}
            </div>
            <p className="aviso">Escolha a opção mais próxima da sua rotina nas últimas semanas.</p>
          </div>
        )}

        {tela === 'resultado' && (
          <div className="pilha">
            <div className="destaque" style={{ background: des.tinta }}>
              <p className="rotulo" style={{ color: des.texto }}>Seu desafio, {primeiro}</p>
              <Personagem tipo={desafio} tam={150} />
              <h2>{des.desafio}</h2>
              <p style={{ color: des.texto, fontWeight: 600, margin: 0 }}>com {des.personagem}</p>
              <p className="suave">{des.frase}</p>
            </div>
            <h3>Suas missões diárias</h3>
            <ul className="missoes">
              {des.missoes.map((m) => <li key={m}><span className="bolinha" style={{ borderColor: des.cor }} />{m}</li>)}
            </ul>
            <h3>Seu retrato de hábitos</h3>
            <div className="barras">
              {ORDEM.map((k) => (
                <div key={k} className="barra">
                  <div className="linha-entre"><strong>{HAB[k].nome}</strong><span className="suave">{notas[k]} de {NOTA_MAX}</span></div>
                  <div className="trilho"><div style={{ width: `${Math.max(4, (notas[k] / NOTA_MAX) * 100)}%`, background: HAB[k].cor }} /></div>
                </div>
              ))}
            </div>
            <p className="aviso">O desafio sai do hábito com a menor nota.</p>
            <button className="btn" onClick={() => ir('termo')}>Aceitar o desafio</button>
            <button className="btn-texto" onClick={refazer}>Refazer o questionário</button>
          </div>
        )}

        {tela === 'termo' && (
          <form className="pilha" onSubmit={assinar} noValidate>
            <button type="button" className="voltar" onClick={() => ir('resultado')}>‹ Voltar</button>
            <h2>Termo simbólico de compromisso</h2>
            <div className="termo" style={{ borderColor: des.cor }}>
              <div className="linha">
                <Personagem tipo={desafio} tam={48} />
                <strong style={{ color: des.texto }}>{des.desafio}</strong>
              </div>
              <TextoTermo p={{ nome: nome.trim(), desafio, data: new Date().toISOString() }} />
            </div>
            <label className="campo">
              <span>Assine digitando o seu nome</span>
              <input className="assinar" value={assinatura} onChange={(e) => setAssinatura(e.target.value)} placeholder={nome.trim() || 'Seu nome completo'} />
            </label>
            <label className="marcar">
              <input type="checkbox" checked={querEmail} onChange={(e) => setQuerEmail(e.target.checked)} />
              <span>Quero receber o termo e o mosaico por e-mail</span>
            </label>
            {erro && <p className="erro" role="alert">{erro}</p>}
            <button className="btn" type="submit">Assinar o compromisso</button>
          </form>
        )}

        {tela === 'enviado' && registro && (
          <div className="pilha">
            <p className="rotulo" style={{ color: des.texto }}>Compromisso assinado</p>
            <h2>Você agora faz parte do mosaico</h2>
            <p className="suave">Cada quadrado é uma pessoa que assinou um compromisso. O seu está em destaque, na cor do seu desafio.</p>
            <Mosaico participantes={listar()} destaqueId={registro.id} />
            {registro.querEmail ? (
              <p className="nota">
                No programa de verdade, este e-mail chega sozinho em <strong>{registro.email}</strong>. Aqui no protótipo, baixe a
                imagem do termo e abra o e-mail pronto para anexar.
              </p>
            ) : (
              <p className="nota">Você escolheu não receber por e-mail. Ainda dá para baixar a imagem do termo.</p>
            )}
            <div className="botoes">
              <button className="btn" onClick={baixar} disabled={gerando}>{gerando ? 'Gerando…' : 'Baixar o termo (imagem)'}</button>
              {registro.querEmail && <a className="btn btn-claro" href={linkEmail(registro)}>Abrir no meu e-mail</a>}
            </div>
            <h3>Prévia do e-mail</h3>
            <EmailPrevia p={registro} participantes={listar()} />
            <button className="btn-texto" onClick={refazer}>Responder de novo</button>
          </div>
        )}
      </section>
    </div>
  );
}
