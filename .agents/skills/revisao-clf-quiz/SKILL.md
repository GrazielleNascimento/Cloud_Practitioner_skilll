---
name: revisao-clf-quiz
description: Revisa alterações (diff de PR ou working tree) no simulado AWS CLF-C02 em HTML/CSS/JS vanilla. Acione ao revisar um PR, antes de commit em develop/main, ou quando alterar questions.js, app.js (pontuação, tempo, estado ou DOM) ou tests/. Verifica integridade do banco de questões, separação entre lógica e DOM e cobertura BDD, além do que o linter não pega.
metadata:
  type: project
---

# Revisão do simulado CLF-C02

Use esta skill para revisar mudanças neste projeto. Ela cobre o que `npm run lint` e `npm run typecheck` não verificam. Antes de revisar, leia `CLAUDE.md` na raiz: ele define as regras do projeto (stack vanilla, PT-BR com nomes AWS em inglês, `<mark>` no enunciado, pontuação, 70% de referência).

## Quando acionar

- Revisão de PR ou de diff antes de merge em `develop` ou `main`.
- Qualquer alteração em `questions.js`, em `app.js` (pontuação, cronômetro, estado, renderização) ou em `tests/`.

Não acione para mudanças só de CSS ou de documentação sem efeito nas regras acima.

## Regras do projeto que a revisão deve checar

- Stack: HTML5, CSS3 e JavaScript puro. Sem framework, bundler ou dependência de runtime. npm só para tooling (`devDependencies`).
- Enunciado (`question`) é HTML e é renderizado com `innerHTML`. `options`, `explanation` e `optionNotes` são texto puro, renderizados com `textContent`.
- Pontuação em `app.js`: 100 de base, bônus de velocidade linear de 5 s (+100) a 45 s (+0), bônus de sequência +20 a partir do 2º acerto seguido com teto de +100, erro zera a sequência. Referência de aprovação: 70%.

## a) Integridade das questões em `questions.js`

O campo de resposta correta é `correctAnswer` (não `correct`). Para cada objeto em `QUESTIONS`, verifique:

1. Campos obrigatórios presentes e não vazios: `id`, `domain`, `category`, `question`, `options`, `correctAnswer`, `explanation`, `optionNotes`.
2. `id` único em todo o arquivo.
3. `domain` é 1, 2, 3 ou 4 (Conceitos de Nuvem, Segurança e Conformidade, Tecnologia e Serviços de Nuvem, Cobrança/Preços/Suporte).
4. `options` tem exatamente as chaves `A`, `B`, `C` e `D`, todas com texto.
5. `correctAnswer` é uma das letras A–D e corresponde a uma alternativa existente.
6. `question` contém de 2 a 4 pares `<mark>...</mark>`.
7. `options`, `explanation` e `optionNotes` não contêm marcação HTML (`<` ou `>`).
8. `optionNotes` tem exatamente as chaves A–D. Só a nota da alternativa correta começa com `"Correta."`; as demais começam com `"Errada."`.
9. Os nomes de serviços AWS aparecem em inglês oficial dentro do texto em PT-BR, como manda o CLAUDE.md.
10. Não há questão duplicada: o mesmo enunciado ou a mesma pergunta não aparece com `id` diferente.

Itens 1 a 8 já são cobertos por `tests/question-bank.test.js`. A revisão confere se a alteração não enfraqueceu esses testes e se os itens 9 e 10 foram avaliados manualmente.

## b) Separação entre lógica e DOM em `app.js`

O objetivo é manter a pontuação e o estado testáveis em Node sem browser. Verifique:

1. Cálculos de pontuação, tempo e sequência ficam em funções sem acesso ao DOM (hoje, `scoreAnswer` e `clamp01`). Uma regra nova não deve ser escrita dentro de um handler de evento nem misturada com `document.querySelector`.
2. Uma alteração que mexe em regra de cálculo não deve ler `performance.now()` ou o DOM diretamente dentro da função de cálculo. O tempo deve entrar como parâmetro (`ms`).
3. A IIFE de `app.js` continua funcionando como scripts clássicos: sem `import`/`export` e sem dependências globais novas além de `QUESTIONS`.
4. Anotações JSDoc (`@typedef`, `@param`, `@type`) são aceitas. Mudança de comportamento disfarçada de anotação não é aceita.
5. Qualquer novo uso de `innerHTML` deve receber só texto confiável do banco local, e o enunciado deve continuar sendo o único campo renderizado como HTML.
6. Mudança no fluxo (`startGame`, `selectAnswer`, `nextQuestion`, `renderResult`) deve ser acompanhada de teste que use o harness de `tests/support/game-harness.js`, ou de justificativa explícita.

## c) Cobertura BDD em `tests/`

Toda alteração em regra de cálculo, tempo, sequência, filtro de domínio ou no banco de questões precisa de cenário em `tests/`. Verifique:

1. Cenários no formato `Dado / Quando / Então` (ou `describe`/`it` equivalentes), com nomes em PT-BR.
2. Valores exatos nas asserções. Por exemplo, acerto em 25 s deve resultar em "+150 pontos", não só "maior que zero".
3. Bordas cobertas: 5 s, 45 s, o 2º acerto seguido, o teto de +100 da sequência e a quebra da sequência por erro.
4. Se o script `test` em `package.json` lista arquivos explicitamente, todo arquivo de teste novo deve estar nessa lista. Caso contrário, ele não roda na CI.
5. Teste não deve depender de `Math.random` nem do relógio real: o tempo é controlado pelo harness.
6. Nenhum teste deve ser removido ou enfraquecido (troca de `equal` por `ok` ou de valor exato por regex) sem justificativa.

## Classificação dos achados

Cada achado recebe exatamente uma destas etiquetas:

- `[BLOQUEIA]`: viola uma regra do CLAUDE.md, quebra o banco de questões, quebra testes ou os 4 comandos (`lint`, `typecheck`, `build`, `test`), ou altera pontuação sem teste. Não deve ser mergeado enquanto não for corrigido.
- `[SUGESTÃO]`: melhoria de clareza, nome, organização ou cobertura que não impede o merge.
- `[DÚVIDA]`: algo que a revisão não consegue confirmar só pelo diff (por exemplo, intenção de um peso de domínio, ou conteúdo técnico de uma explicação). Pergunte ao autor em vez de afirmar um erro.

## Formato de saída obrigatório

Para cada achado, use exatamente este bloco:

```
**Arquivo:** caminho/relativo/ao/arquivo
**Linha:** número (ou intervalo)
**Classificação:** [BLOQUEIA] | [SUGESTÃO] | [DÚVIDA]
**Problema:** descrição objetiva do que está errado ou incerto.
**Por que importa:** consequência concreta para o jogo, o banco ou a CI.
```

Liste os achados do mais grave para o menos grave. Se não houver achados, diga explicitamente que nenhum problema foi encontrado e liste quais itens foram verificados. Não invente achados para preencher a lista.
