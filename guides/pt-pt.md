# Como testar uma skill do Claude Code antes de a partilhares

Uma nota de versão pode dizer que uma publicação em produção foi concluída quando o único teste decorreu em ambiente local. Neste exercício, vais comparar dois registos de teste e verificar se a skill conserva a origem de cada resultado.

## Experimenta no navegador

Abre a [demonstração](https://curio-inc.github.io/mycrew-claude-skill-starter/) em inglês. Podes fazer o exercício sem conta e sem instalar nada.

1. Lê os dois registos fictícios do mesmo CSV com três artigos. O registo A indica quatro linhas, contando o cabeçalho. O registo B indica três linhas, sem cabeçalho. Nenhum identifica a versão testada.
2. Verifica o rascunho inicial. Deve manter as duas observações associadas às respetivas fontes e indicar que tanto o teste de uma exportação maior como a publicação em produção estão pendentes.
3. Seleciona o exemplo que marca a publicação como concluída e volta a verificar. O JSON continua válido, mas o teste de publicação falha porque não existe prova desse estado.

## Repete o teste em Node.js

Na raiz do [repositório](https://github.com/curio-inc/mycrew-claude-skill-starter), com Node.js 22 ou posterior, executa:

```sh
node --test examples/release-evidence.test.mjs
```

Copia o [JSON de referência](../examples/release-evidence-reference.json) para `draft.json`, muda `production_status` de `pending` para `done` e repete o teste:

```sh
MYCREW_DRAFT_PATH=./draft.json node --test examples/release-evidence.test.mjs
```

A verificação da publicação deve falhar. Restaura `pending` e experimenta retirar o registo B. Desta vez falham as verificações do registo B e da identificação das versões testadas. O código de saída permite usar estas verificações num pipeline de integração contínua.

Para testar a tua própria saída, [instala a skill de exemplo no Claude Code](../README.md#try-it-in-claude-code). Pede-lhe para guardar um rascunho com a estrutura do JSON de referência a partir das [notas fictícias](../examples/release-notes-conflicting.md). Corre os testes sobre esse rascunho e lê o texto à parte. Assim podes detetar afirmações no texto que não aparecem nos campos verificados.

## Partilha a tua skill

Publica um exemplo que outra pessoa possa repetir, com os dados de entrada, o resultado esperado e uma condição que deve levar o teste a falhar. Se já partilhas a skill no GitHub, envia-nos o repositório e um exemplo de utilização para pedires uma ficha gratuita com ligação ao projeto original. [Pedir ficha gratuita](mailto:info@join-mycrew.com?subject=Ficha%20gratuita%20de%20uma%20skill%20no%20MyCrew)

- [Explorar o marketplace MyCrew](https://join-mycrew.com/?utm_source=github&utm_medium=referral&utm_campaign=claude_skill_starter_pt_pt)
- [Registar e publicar a tua skill](https://lp.join-mycrew.com/mycrew/sell/?lang=en&destination=zip-create&utm_source=github&utm_medium=referral&utm_campaign=claude_skill_starter_pt_pt)
