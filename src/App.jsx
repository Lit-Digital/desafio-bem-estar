import React, { useEffect, useState } from 'react';
import { PROGRAMA } from './dados.js';
import Fluxo from './Fluxo.jsx';
import Painel from './Painel.jsx';

// navegação por # (funciona no GitHub Pages sem configuração de servidor)
function useRota() {
  const [rota, setRota] = useState(window.location.hash || '#/');
  useEffect(() => {
    const muda = () => { setRota(window.location.hash || '#/'); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', muda);
    return () => window.removeEventListener('hashchange', muda);
  }, []);
  return rota;
}

export default function App() {
  const rota = useRota();
  const painel = rota.startsWith('#/painel');
  return (
    <>
      <header className="topo-app">
        <a className="marca" href="#/">
          <img src="./abbott-logo.png" alt="Abbott" className="marca-logo" />
          <span className="marca-divisor" aria-hidden="true" />
          {PROGRAMA.nome}
        </a>
        <nav aria-label="Principal">
          <a href="#/" aria-current={!painel ? 'page' : undefined}>Questionário</a>
          <a href="#/painel" aria-current={painel ? 'page' : undefined}>Painel do RH</a>
        </nav>
      </header>
      <main className="conteudo">{painel ? <Painel /> : <Fluxo key="fluxo" />}</main>
      <footer className="rodape">Protótipo navegável · as respostas ficam salvas só neste navegador.</footer>
    </>
  );
}
