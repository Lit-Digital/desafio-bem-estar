# Abbott · Desafio Bem-Estar — protótipo

Questionário de hábitos que sugere um desafio de 21 dias, com um personagem para cada hábito. A pessoa assina um termo simbólico de compromisso e vira um quadrado no mosaico do programa, que vai por e-mail.

Protótipo navegável em React, para validar a ideia antes de construir em Power Apps.

## O que dá para fazer
- **Questionário** (`#/`): dados da pessoa e consentimento; 10 perguntas, 2 por hábito (sono, movimento, alimentação, hidratação, mente); depois o desafio com personagem, missões diárias e retrato dos hábitos; por fim o termo de compromisso assinado digitando o nome.
- **Mosaico**: cada quadrado é um participante, na cor do desafio dele, e o da pessoa aparece em destaque. Ela pode baixar a imagem do termo com o mosaico (PNG) e abrir o e-mail já escrito, pronto para anexar.
- **Painel do RH** (`#/painel`): indicadores, desafios por pessoa, média por hábito, mosaico geral, tabela com filtro e busca, termo de cada pessoa, exportação em CSV e apagar os dados.

Os dados ficam só no navegador de quem usa (localStorage). Na primeira visita, o app cria 40 participantes de exemplo para o mosaico não começar vazio: eles aparecem com a etiqueta "exemplo" e somem em **Painel › Apagar dados**.

## Regra do desafio
Cada resposta vale de 0 a 3 pontos, em que 3 é o hábito mais saudável; cada hábito soma de 0 a 6. O desafio é o do hábito com **menor nota**. No empate, vale a ordem sono › mente › movimento › alimentação › hidratação. Perguntas, desafios, missões e textos estão em `src/dados.js`.

## Rodar
```
npm install
npm run dev
```

## Publicar no GitHub Pages
O site compilado fica no branch `gh-pages` (Settings › Pages › Deploy from a branch › `gh-pages` / root). Para atualizar:
```
npm run build
npx gh-pages -d dist --dotfiles
```
Alternativa com GitHub Actions (precisa de token com escopo `workflow`): copie `docs/deploy-actions.yml.exemplo` para `.github/workflows/deploy.yml` e mude a fonte do Pages para "GitHub Actions".

## Para o Power Apps (próxima fase)
| Protótipo | Power Apps |
|---|---|
| `src/dados.js` (perguntas, desafios) | listas `QS_Perguntas` e `QS_Desafios` |
| localStorage (participantes) | lista `QS_Participantes` (respostas, notas, desafio, assinatura, data) |
| imagem do termo e e-mail | fluxo do Power Automate ao assinar: e-mail em HTML com o termo e o mosaico |
| `#/` e `#/painel` | tela do participante (responsiva) e tela do RH (com permissão) |

Isto não é uma avaliação médica: o questionário só sugere um desafio de hábitos.
