---
title: "Por que Zero-JS por padrão vence em blogs técnicos"
description: "Entregar HTML primeiro mantém a experiência de leitura instantânea, acessível e resiliente—mesmo em redes lentas e hardware antigo."
pubDate: 2026-12-08
category: "Web Architecture"
lang: "pt"
translationKey: "why-zero-js-by-default-wins-for-technical-blogs"
tags: ["astro", "performance", "html", "web-vitals"]
author: "Yash Pathak"
readingTime: "5 min"
featured: true
draft: false
---

Quando leitores abrem um artigo técnico para depurar um erro ou aprender um conceito novo, querem tipografia limpa, blocos de código nítidos e carregamento imediato—não um pacote de hidratação de centenas de kilobytes.

## O custo da hidratação padrão

Em muitos frameworks de aplicação de página única, até um post estático envia:

1. Todo o runtime do framework para reconciliação do virtual DOM.
2. Conteúdo do artigo duplicado em payloads JSON serializados.
3. Código de roteamento no cliente para navegação simples entre documentos.

Para documentação ou blog de engenharia, esse JavaScript quase não executa trabalho útil ao leitor.

## HTML primeiro com Astro

O Astro inverte o padrão: componentes são renderizados em HTML limpo no build (ou no servidor), e zero JavaScript é enviado ao cliente a menos que um componente solicite explicitamente.

No YASM, os únicos scripts no cliente se limitam a pequenas melhorias progressivas:

- Abrir e fechar o menu de navegação móvel.
- Pesquisar e filtrar artigos por categoria.

Todo o resto—navegação, leitura, blocos de código destacados e layout responsivo—funciona com HTML semântico e CSS.

## Melhor acessibilidade como consequência

Links padrão `<a href="...">`, marcos semânticos `<header>`, `<main>`, `<article>`, `<footer>` e restauração nativa de rolagem funcionam de forma confiável com leitores de tela e teclado.
