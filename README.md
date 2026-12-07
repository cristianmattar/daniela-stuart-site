# Site Daniela Stuart

Site de apresentação de Daniela Stuart, Terapeuta Frequencial de Conforto, com atendimento em Belo Horizonte e online.

<p align="center">
  <img src="docs/captura-desktop.webp" alt="Abertura do site no computador" width="72%">
  &nbsp;
  <img src="docs/captura-celular.webp" alt="Abertura do site no celular" width="21%">
</p>

## Sobre o projeto

Página única que explica o trabalho da terapeuta em linguagem clara e leva o visitante ao WhatsApp dela.

É um site estático, em HTML, CSS e JavaScript puros. Não há etapa de build nem dependências para instalar.

## Estrutura

```text
public/               tudo o que vai para o ar
  index.html          a página inteira
  assets/css/         estilos
  assets/js/          comportamento (menu, links de WhatsApp, vídeo)
  assets/img/         imagens e favicon
docs/                 capturas de tela usadas neste README (não vão para o ar)
wrangler.jsonc        configuração do deploy no Cloudflare Workers
```

## Como funciona

- **Links de WhatsApp:** os botões levam o atributo `data-wa` com a mensagem inicial. O `main.js` monta o link completo a partir do número definido em `WA_NUMBER`.
- **Vídeo e áudio:** o player do YouTube só é carregado quando o visitante clica. Antes disso, a página mostra apenas uma imagem de capa, o que mantém o carregamento rápido e não envia dados ao YouTube sem necessidade.
- **Animações:** os elementos aparecem ao rolar a página e respeitam a preferência de movimento reduzido do sistema.

## Rodar localmente

```bash
python3 -m http.server 4173 --directory public
```

Depois, abra http://localhost:4173.

## Publicar

O site é servido como arquivos estáticos pelo Cloudflare Workers. Apenas a pasta `public/` é publicada.

```bash
npx wrangler deploy
```

Na primeira vez, é preciso autenticar com `npx wrangler login`.

O deploy automático a cada push depende de conectar este repositório ao Worker, em Settings > Builds, no painel do Cloudflare. Enquanto isso não for feito, a publicação é manual.

## Créditos

Desenvolvido por Cristian Mattar.
