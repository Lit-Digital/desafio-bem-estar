import React, { useEffect, useMemo, useState } from 'react';
import { HAB, ORDEM, NOTA_MAX, PERGUNTAS } from './dados.js';
import { listar, limpar, gerarExemplos } from './armazenamento.js';
import { Personagem, Mosaico, EmailPrevia } from './componentes.jsx';
import { baixarImagemTermo } from './termoImagem.js';

function useParticipantes() {
  const [lista, setLista] = useState(listar);
  useEffect(() => {
    const atualiza = () => setLista(listar());
    window.addEventListener('qh-dados', atualiza);
    window.addEventListener('storage', atualiza);
    return () => { window.removeEventListener('qh-dados', atualiza); window.removeEventListener('storage', atualiza); };
  }, []);
  return lista;
}

function exportarCsv(lista) {
  const cab = ['Nome', 'E-mail', 'Data', 'Desafio', 'Personagem', ...ORDEM.map((k) => 'Nota ' + HAB[k].nome), ...PERGUNTAS.map((_, i) => 'P' + (i + 1)), 'Assinatura', 'Recebe e-mail', 'Exemplo'];
  const linhas = lista.map((p) => [
    p.nome, p.email, new Date(p.data).toLocaleString('pt-BR'), HAB[p.desafio].desafio, HAB[p.desafio].personagem,
    ...ORDEM.map((k) => p.notas[k]), ...p.resp, p.assinatura, p.querEmail ? 'Sim' : 'Não', p.exemplo ? 'Sim' : 'Não',
  ]);
  const csv = [cab, ...linhas].map((l) => l.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(';')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'participantes-desafio.csv';
  a.click();
  URL.revokeObjectURL(url);
}

export default function Painel() {
  const lista = useParticipantes();
  const [filtro, setFiltro] = useState('');
  const [busca, setBusca] = useState('');
  const [aberto, setAberto] = useState(null);

  const total = lista.length;
  const porDesafio = useMemo(() => Object.fromEntries(ORDEM.map((k) => [k, lista.filter((p) => p.desafio === k).length])), [lista]);
  const medias = useMemo(() => Object.fromEntries(ORDEM.map((k) => [k, total ? lista.reduce((s, p) => s + p.notas[k], 0) / total : 0])), [lista, total]);
  const topo = ORDEM.reduce((a, k) => (porDesafio[k] > porDesafio[a] ? k : a), ORDEM[0]);
  const comEmail = lista.filter((p) => p.querEmail).length;
  const mediaGeral = total ? ORDEM.reduce((s, k) => s + medias[k], 0) / ORDEM.length : 0;
  const exemplos = lista.filter((p) => p.exemplo).length;

  const visiveis = lista
    .filter((p) => !filtro || p.desafio === filtro)
    .filter((p) => !busca || (p.nome + ' ' + p.email).toLowerCase().includes(busca.toLowerCase()))
    .sort((a, b) => b.data.localeCompare(a.data));

  function apagar() {
    if (window.confirm('Apagar todos os participantes salvos neste navegador?')) limpar();
  }

  return (
    <div className="painel">
      <div className="painel-cab">
        <div>
          <p className="rotulo">Painel do programa</p>
          <h1>Participantes e desafios</h1>
          <p className="suave">No protótipo, os dados ficam só neste navegador{exemplos ? ` (${exemplos} de exemplo)` : ''}. No Power Apps, este painel lê a lista do SharePoint e fica só para o RH.</p>
        </div>
        <div className="botoes">
          <button className="btn btn-claro" onClick={() => gerarExemplos(40)}>Gerar 40 de exemplo</button>
          <button className="btn btn-claro" onClick={() => exportarCsv(lista)} disabled={!total}>Exportar CSV</button>
          <button className="btn btn-perigo" onClick={apagar} disabled={!total}>Apagar dados</button>
        </div>
      </div>

      {!total ? (
        <div className="vazio">
          <div className="faixa-personagens">{ORDEM.map((k) => <Personagem key={k} tipo={k} tam={56} />)}</div>
          <h2>Ninguém respondeu ainda</h2>
          <p className="suave">Responda o questionário ou gere participantes de exemplo para ver o painel funcionando.</p>
          <div className="botoes">
            <a className="btn" href="#/">Responder o questionário</a>
            <button className="btn btn-claro" onClick={() => gerarExemplos(40)}>Gerar 40 de exemplo</button>
          </div>
        </div>
      ) : (
        <>
          <div className="kpis">
            <div className="kpi"><span>Participantes</span><strong>{total}</strong></div>
            <div className="kpi"><span>Recebem o termo por e-mail</span><strong>{comEmail}</strong><small>{Math.round((comEmail / total) * 100)}% do total</small></div>
            <div className="kpi"><span>Desafio mais comum</span><strong className="kpi-texto">{HAB[topo].desafio}</strong><small>{porDesafio[topo]} pessoas · {HAB[topo].personagem}</small></div>
            <div className="kpi"><span>Média dos hábitos</span><strong>{mediaGeral.toFixed(1).replace('.', ',')}<em> de {NOTA_MAX}</em></strong></div>
          </div>

          <div className="grade-2">
            <section className="cartao">
              <h2>Desafios</h2>
              <div className="lista-desafios">
                {ORDEM.map((k) => (
                  <button key={k} className={'desafio-linha' + (filtro === k ? ' sel' : '')} onClick={() => setFiltro(filtro === k ? '' : k)} aria-pressed={filtro === k}>
                    <Personagem tipo={k} tam={44} />
                    <div className="desafio-info">
                      <div className="linha-entre"><strong>{HAB[k].desafio}</strong><span>{porDesafio[k]} · {Math.round((porDesafio[k] / total) * 100)}%</span></div>
                      <div className="trilho"><div style={{ width: `${(porDesafio[k] / total) * 100}%`, background: HAB[k].cor }} /></div>
                    </div>
                  </button>
                ))}
              </div>
              <p className="aviso">Clique num desafio para filtrar a tabela.</p>
            </section>
            <section className="cartao">
              <h2>Média por hábito</h2>
              <div className="barras">
                {ORDEM.map((k) => (
                  <div key={k} className="barra">
                    <div className="linha-entre"><strong>{HAB[k].nome}</strong><span className="suave">{medias[k].toFixed(1).replace('.', ',')} de {NOTA_MAX}</span></div>
                    <div className="trilho"><div style={{ width: `${Math.max(2, (medias[k] / NOTA_MAX) * 100)}%`, background: HAB[k].cor }} /></div>
                  </div>
                ))}
              </div>
              <h2 style={{ marginTop: 24 }}>Mosaico do programa</h2>
              <Mosaico participantes={lista} colunas={16} minimo={48} />
            </section>
          </div>

          <section className="cartao">
            <div className="linha-entre quebra">
              <h2>Participantes {filtro && <span className="chip-hab" style={{ background: HAB[filtro].tinta, color: HAB[filtro].texto }}>{HAB[filtro].desafio}</span>}</h2>
              <div className="filtros">
                <label className="campo compacto">
                  <span>Desafio</span>
                  <select value={filtro} onChange={(e) => setFiltro(e.target.value)}>
                    <option value="">Todos</option>
                    {ORDEM.map((k) => <option key={k} value={k}>{HAB[k].desafio}</option>)}
                  </select>
                </label>
                <label className="campo compacto">
                  <span>Buscar</span>
                  <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Nome ou e-mail" />
                </label>
              </div>
            </div>
            <div className="tabela-caixa">
              <table className="tabela">
                <thead>
                  <tr>
                    <th scope="col">Nome</th>
                    <th scope="col">Data</th>
                    <th scope="col">Desafio</th>
                    {ORDEM.map((k) => <th scope="col" key={k} className="num">{HAB[k].nome}</th>)}
                    <th scope="col"><span className="sr">Ações</span></th>
                  </tr>
                </thead>
                <tbody>
                  {visiveis.map((p) => (
                    <tr key={p.id}>
                      <th scope="row">
                        <span className="nome">{p.nome}{p.exemplo && <em className="tag">exemplo</em>}</span>
                        <span className="suave pequeno">{p.email}</span>
                      </th>
                      <td>{new Date(p.data).toLocaleDateString('pt-BR')}</td>
                      <td><span className="chip-hab" style={{ background: HAB[p.desafio].tinta, color: HAB[p.desafio].texto }}>{HAB[p.desafio].desafio}</span></td>
                      {ORDEM.map((k) => <td key={k} className={'num' + (k === p.desafio ? ' fraco' : '')}>{p.notas[k]}</td>)}
                      <td><button className="btn-texto" onClick={() => setAberto(p)}>Ver termo</button></td>
                    </tr>
                  ))}
                  {!visiveis.length && (
                    <tr><td colSpan={4 + ORDEM.length} className="suave">Nenhum participante com esse filtro.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {aberto && (
        <div className="modal-fundo" onClick={() => setAberto(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-label={`Termo de ${aberto.nome}`} onClick={(e) => e.stopPropagation()}>
            <div className="linha-entre">
              <h2>Termo de {aberto.nome}</h2>
              <button className="fechar" onClick={() => setAberto(null)} aria-label="Fechar">×</button>
            </div>
            <EmailPrevia p={aberto} participantes={lista} />
            <div className="botoes">
              <button className="btn" onClick={() => baixarImagemTermo(aberto, lista)}>Baixar o termo (imagem)</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
