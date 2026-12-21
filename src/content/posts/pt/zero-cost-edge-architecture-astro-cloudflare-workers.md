---
title: "Arquitetura Edge a Custo Zero: Publicar Astro no Cloudflare Workers"
description: "Como estruturar um blog técnico em Astro 7 com @astrojs/cloudflare para entrega edge rápida, HTML pré-renderizado e custo de infraestrutura ₹0."
pubDate: 2026-12-12
category: "Cloud & Infrastructure"
lang: "pt"
translationKey: "zero-cost-edge-architecture-astro-cloudflare-workers"
tags: ["astro", "cloudflare-workers", "edge", "architecture"]
author: "Yash Pathak"
readingTime: "6 min"
featured: true
draft: false
---

A maioria dos blogs técnicos pessoais não precisa de um contêiner rodando continuamente nem de um banco de dados gerenciado. O que realmente precisam é TTFB global rápido, builds previsíveis e zero surpresas mensais na fatura.

Combinar **Astro** com **Cloudflare Workers** oferece velocidade de CDN estática junto a um runtime edge opcional caso você adicione recursos dinâmicos no futuro.

## Pré-renderização por padrão, SSR só quando necessário

Mesmo com `@astrojs/cloudflare` configurado em `output: 'server'`, cada página de conteúdo pode ser pré-renderizada estaticamente no build exportando:

```ts
export const prerender = true;
```

Essa única linha faz o Astro compilar a página inicial, categorias e artigos `Markdown` em ativos estáticos servidos diretamente do cache edge da Cloudflare—mantendo rotas dinâmicas prontas para o `workerd`.

## Imagens sem bindings extras

Para um blog minimalista a custo zero, configurar `imageService` como `passthrough` evita provisionar um binding adicional do Cloudflare Images:

```js
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  output: 'server',
  adapter: cloudflare({
    imageService: 'passthrough',
  }),
});
```

## Manter segredos fora do repositório

IDs de analítica ou tokens de CMS devem ficar em variáveis de ambiente e nunca no controle de versão:

- Mantenha `.env` e `.dev.vars` ignorados no `.gitignore`.
- Documente apenas nomes não sensíveis em `.env.example`.
- Trate variáveis `PUBLIC_*` como visíveis no navegador e mantenha tokens estritamente no servidor ou CI.

> Uma boa arquitetura começa pelo que você escolhe **não** provisionar. Menos peças móveis significam builds mais rápidos, menor latência e depuração mais simples.
