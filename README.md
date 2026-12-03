# Portfólio — Gabriel Medeiros · Medeiros Dev

Portfólio de **Gabriel Medeiros**, desenvolvedor de software, e da **Medeiros Dev**, sua marca profissional de desenvolvimento de sites e sistemas.

- Site: <https://medeirosdevportfolio.netlify.app/>
- Instagram: [@medeirosdevv](https://www.instagram.com/medeirosdevv/)

O site apresenta os serviços, as tecnologias, a formação, os projetos e os canais de contato.

## Projetos apresentados

| Projeto | Status | Página |
| --- | --- | --- |
| Arena Futmais: site de uma arena de futebol society ([arenafutmais.com.br](https://arenafutmais.com.br/)) | Publicado | `/projetos/arena-futmais` |
| Medeiros Climatização: plataforma web para uma empresa de climatização | Em desenvolvimento | `/projetos/medeiros-climatizacao` |

A página do Arena Futmais apresenta a versão modernizada, publicada em dezembro de 2026, com uma seção de resultados técnicos datada e com as fontes das medições. O site não permite exibição em iframe, por isso a página não tem prévia interativa.

A página do Medeiros Climatização separa o que está implementado do que está em desenvolvimento. As capturas das áreas internas mostram dados de teste.

## Tecnologias

- **Next.js 16** (App Router, Cache Components e Turbopack) e **React 19**
- **TypeScript**
- **Tailwind CSS 4**
- **Motion** (animações) e **Lucide** (ícones)
- **ESLint**

As versões exatas estão no `package-lock.json`.

## Como executar

Use o **Node.js 24**, a versão definida em `.nvmrc`. O mínimo aceito é 20.9.

```bash
npm ci
npm run dev        # http://localhost:3000
```

Para testar a versão de produção localmente:

```bash
npm run build
npm run start
```

## Validação

```bash
npm run lint
npm run typecheck
npm run build
npm audit
```

Não use `npm audit fix --force`: ele pode instalar versões incompatíveis.

## Estrutura

```text
public/
  brand/            logo usada no site
  projects/         capturas dos projetos
src/
  app/              páginas, metadados, ícones e imagens de compartilhamento
  assets/fonts/     fontes das imagens de compartilhamento e licenças
  components/       componentes de layout, seções, projetos, marca e interface
  content/          textos e dados do site
  hooks/            hooks de React
  lib/              SEO, URL do site, imagens de compartilhamento e utilitários
  proxy.ts          resposta 404 para projetos inexistentes
```

Os textos ficam em `src/content`. Para incluir um projeto, edite `src/content/projects.ts` e coloque as imagens em `public/projects/<slug>`. A página, o sitemap e a imagem de compartilhamento são gerados a partir desses dados.

Antes de publicar uma captura, confira se ela não mostra dados pessoais, contatos ou credenciais.

## Variável de ambiente

| Variável | Onde configurar | Para que serve |
| --- | --- | --- |
| `SITE_URL` | Somente no ambiente de produção | Define a URL oficial e permite a indexação |

Informe só a origem, com `https`. Na Netlify, o valor para o endereço atual é `https://medeirosdevportfolio.netlify.app`. Para rodar o site localmente, nenhuma variável é necessária. Veja também `.env.example`.

## Publicação e SEO

O site é publicado na **Netlify** (`netlify.toml`) e continua compatível com a **Vercel**.

A URL do site e a permissão de indexação são definidas em `src/lib/site-url.ts`, a partir das variáveis da plataforma, e fixadas no código durante o build (`next.config.ts`). Assim, as páginas regeneradas depois do deploy mantêm a mesma configuração.

| Ambiente | URL usada em canonical e Open Graph | Indexável |
| --- | --- | --- |
| Local | `http://localhost:3000` | Não |
| Netlify: deploy preview e branch deploy | URL do deploy (`DEPLOY_PRIME_URL`) | Não |
| Vercel: preview | URL do branch ou do deploy | Não |
| Produção sem `SITE_URL` | URL principal (`*.netlify.app` ou `*.vercel.app`) | **Não** |
| Produção com `SITE_URL` | `SITE_URL` | Sim |

Fora do último caso, o site responde com `noindex` (meta tag e cabeçalho `X-Robots-Tag`), o `robots.txt` bloqueia tudo e o `sitemap.xml` sai vazio. **Sem `SITE_URL`, o site de produção funciona, mas não aparece nos buscadores.**

Na produção indexável, só o domínio de `SITE_URL` pode ser indexado. Os outros endereços do mesmo deploy recebem `noindex`.

### Na Netlify

1. Se usar um domínio próprio, adicione-o em **Domain management**.
2. Em **Project configuration → Environment variables**, crie `SITE_URL` **somente no contexto Production**.
3. Faça um novo deploy de produção: a variável é lida durante o build.
4. Confira se `/robots.txt` permite o acesso e se `/sitemap.xml` lista as páginas.

### Na Vercel

Em **Settings → Environment Variables**, crie `SITE_URL` marcando **somente Production** e faça um novo deploy de produção.

### Imagens de compartilhamento

A imagem da home é a arte oficial da marca. As dos projetos são geradas no build. Ao mudar o visual delas, atualize a versão no comentário de `src/app/projetos/[slug]/twitter-image.tsx`, para o X não reutilizar a imagem antiga em cache.

## Identidade visual e licenças

- **Marca:** a logo m.dev, os ícones e a arte de compartilhamento da home são cópias dos arquivos oficiais da Medeiros Dev. Não altere cores, proporções ou formas.
- **Cores:** `#0A0A0A`, `#FAFAFA`, `#F97316`, `#ADADAD`, `#262626` e `#171717`.
- **Fontes:** Outfit (títulos) e Inter (textos), ambas com licença SIL Open Font License 1.1. O site as carrega com `next/font`. Os arquivos de `src/assets/fonts` são usados só nas imagens de compartilhamento dos projetos e acompanham suas licenças.
- **Logos de tecnologias e redes:** Devicon (MIT) e Simple Icons (CC0 1.0). Veja `src/components/icons/brands/LICENSES.md`.
- **Terceiros:** as marcas e imagens dos projetos e das tecnologias pertencem aos seus titulares.
- **Código:** este repositório não define uma licença de uso para o código.

© Gabriel Medeiros. Todos os direitos reservados.
