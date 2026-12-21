---
title: "Avaliar Trade-Offs de Arquitetura antes de Adicionar Complexidade"
description: "Uma lista simples para decidir quando uma plataforma pessoal realmente precisa de um banco de dados, API externa ou dependência adicional."
pubDate: 2026-11-18
category: "Engineering Notes"
lang: "pt"
translationKey: "reading-architecture-tradeoffs-before-adding-complexity"
tags: ["architecture", "simplicity", "engineering"]
author: "Yash Pathak"
readingTime: "4 min"
featured: false
draft: false
---

Cada dependência ou serviço gerenciado adicionado a um projeto traz um custo contínuo: atualizações de versão, fluxos de autenticação, modos de falha e sobrecarga mental.

Antes de adicionar uma nova camada à stack, faça três perguntas:

## 1. O `Git` já resolve o armazenamento?

Para conteúdo longo estruturado—artigos, documentação, changelogs—arquivos `Markdown` versionados no `Git` oferecem branches, diffs, revisões e backups instantâneos gratuitamente. Um banco de dados só é necessário quando leitores enviam estado mutável com alta frequência.

## 2. Isso pode rodar em `Build Time`?

Calcular listas de categorias, ordenar artigos e destacar blocos de código durante o build elimina latência para cada visitante. Reserve computação em servidor ou edge apenas para o que depende de cada requisição.

## 3. Essa fronteira é reversível?

Boas abstrações continuam fáceis de substituir. Manter conteúdo em `Markdown` padrão, estilos em variáveis CSS limpas e analítica ou discussão atrás de variáveis de ambiente permite evoluir cada camada sem reescrever o site.
