# Teste e publique uma skill do Claude Code

A skill de exemplo Release Readiness Brief transforma anotações de mudanças e testes em um resumo de release. Neste exercício, você confere se a saída preserva fatos verificados, divergências e etapas pendentes.

[Faça o exercício no navegador](https://curio-inc.github.io/mycrew-claude-skill-starter/pt-br/) para conferir as duas anotações de QA sem instalar nada.

## Rode os dois casos

Siga as [instruções de instalação](../README.md#try-it-in-claude-code), abra o Claude Code na pasta do repositório e execute:

```text
/release-readiness-brief Read examples/release-notes.md and draft the brief in Brazilian Portuguese.
```

No [primeiro caso](../examples/release-notes.md), o teste local com três itens gerou um CSV de quatro linhas, incluindo o cabeçalho. O teste com uma exportação grande e o deploy em produção continuam pendentes.

```text
/release-readiness-brief Read examples/release-notes-conflicting.md and draft the brief in Brazilian Portuguese.
```

No [segundo caso](../examples/release-notes-conflicting.md), a anotação A registra quatro linhas com um cabeçalho. A anotação B registra três linhas sem cabeçalho para os mesmos dados. As duas omitem a versão testada. Confira se a saída mantém as duas observações, pede a identificação das builds e deixa os testes pendentes separados dos resultados verificados. Veja a [execução registrada e a discussão](https://github.com/anthropics/skills/discussions/2350).

## Publique sua própria skill

O [ZIP de exemplo](https://github.com/curio-inc/mycrew-claude-skill-starter/releases/latest/download/release-readiness-brief.zip) mostra a estrutura do pacote. Para cadastrar um ZIP pago, descreva o que a skill recebe, o que entrega e como usá-la. Anexe o ZIP e envie a ficha para análise. Se você já publicou a skill no GitHub, envie o link do repositório e um exemplo de uso para [info@join-mycrew.com](mailto:info@join-mycrew.com) para solicitar uma página gratuita que aponte para o projeto original.

- [Explore o marketplace MyCrew (em inglês)](https://join-mycrew.com/?utm_source=github&utm_medium=referral&utm_campaign=claude_skill_starter_pt_br)
- [Cadastre-se para publicar sua skill (em inglês)](https://lp.join-mycrew.com/mycrew/sell/?lang=en&destination=zip-create&utm_source=github&utm_medium=referral&utm_campaign=claude_skill_starter_pt_br)
