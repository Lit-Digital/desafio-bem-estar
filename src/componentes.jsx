import React from 'react';
import { HAB, PROGRAMA, iniciais, periodo } from './dados.js';
import { svgPersonagem } from './personagens.js';

export function Personagem({ tipo, tam = 120 }) {
  return (
    <span
      className="personagem"
      style={{ width: tam, height: tam }}
      role="img"
      aria-label={HAB[tipo]?.personagem}
      dangerouslySetInnerHTML={{ __html: svgPersonagem(tipo) }}
    />
  );
}

// Mosaico: cada quadrado é um participante que assinou, na cor do desafio; o destacado é a pessoa
export function Mosaico({ participantes, destaqueId, colunas = 12, minimo = 48 }) {
  const lista = [...participantes].sort((a, b) => a.data.localeCompare(b.data));
  const total = Math.max(minimo, Math.ceil(lista.length / colunas) * colunas);
  const quadros = Array.from({ length: total }, (_, i) => lista[i] || null);
  return (
    <div className="mosaico" style={{ gridTemplateColumns: `repeat(${colunas}, minmax(0, 1fr))` }}>
      {quadros.map((p, i) => {
        if (!p) return <span key={i} className="mosaico-vago" />;
        const h = HAB[p.desafio];
        if (p.id === destaqueId) {
          return (
            <span key={i} className="mosaico-eu" style={{ outlineColor: h.cor }} title={`${p.nome} — ${h.desafio}`}>
              {iniciais(p.nome)}
            </span>
          );
        }
        return <span key={i} className="mosaico-quadro" style={{ background: h.cor }} title={`${p.nome.split(' ')[0]} — ${h.desafio}`} />;
      })}
    </div>
  );
}

export function TextoTermo({ p }) {
  const h = HAB[p.desafio];
  const { ini, fim } = periodo(p.data);
  return (
    <>
      <p className="termo-texto">
        Eu, <strong>{p.nome}</strong>, me comprometo a viver o desafio <strong>{h.desafio}</strong> de {ini} a {fim}, ao lado
        de {h.personagem}.
      </p>
      <p className="termo-sub">Este compromisso é simbólico: não vale nota nem cobrança. Vale o cuidado comigo, um dia de cada vez.</p>
    </>
  );
}

// O e-mail que a pessoa recebe ao assinar (no Power Apps, enviado pelo Power Automate)
export function EmailPrevia({ p, participantes }) {
  const h = HAB[p.desafio];
  return (
    <article className="email" aria-label="Prévia do e-mail">
      <dl className="email-cab">
        <div><dt>De</dt><dd>{PROGRAMA.nome}</dd></div>
        <div><dt>Para</dt><dd>{p.email}</dd></div>
        <div><dt>Assunto</dt><dd>Seu compromisso com o desafio {h.desafio}</dd></div>
      </dl>
      <div className="email-corpo">
        <div className="email-marca">
          <img src="./abbott-logo.png" alt="Abbott" />
          <span>{PROGRAMA.nome}</span>
        </div>
        <div className="email-topo" style={{ background: h.tinta }}>
          <Personagem tipo={p.desafio} tam={96} />
          <div>
            <p className="rotulo" style={{ color: h.texto }}>Termo simbólico de compromisso</p>
            <h3>{h.desafio}</h3>
            <p style={{ color: h.texto, fontWeight: 600 }}>com {h.personagem}</p>
          </div>
        </div>
        <p>Olá, {p.nome.split(' ')[0]}!</p>
        <TextoTermo p={p} />
        <div className="assinatura">
          <span>{p.assinatura}</span>
          <small>Assinado em {new Date(p.data).toLocaleDateString('pt-BR')}</small>
        </div>
        <h4>Você no mosaico do programa</h4>
        <p className="termo-sub">Cada quadrado é uma pessoa que assinou um compromisso. O seu está em destaque.</p>
        <Mosaico participantes={participantes} destaqueId={p.id} />
        <h4>Suas missões diárias</h4>
        <ul className="missoes">
          {h.missoes.map((m) => (
            <li key={m}><span className="bolinha" style={{ borderColor: h.cor }} />{m}</li>
          ))}
        </ul>
        <p className="aviso">{PROGRAMA.aviso}</p>
      </div>
    </article>
  );
}
