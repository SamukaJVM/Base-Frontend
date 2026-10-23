# Resumo — HTML

## O que é
HTML é a linguagem que define a **estrutura** e o conteúdo de uma página web (títulos, textos, listas, links, imagens). Não controla aparência nem comportamento.

## ✅ Já praticado

| Conceito | Sintaxe mínima | Ideia-chave | Arquivo |
|---|---|---|---|
| Doctype + lang | `<!DOCTYPE html><html lang="pt-BR">` | Diz ao navegador qual versão de HTML usar e o idioma da página | `Fundamentos-HTML/index.html` |
| Meta charset/viewport | `<meta charset="UTF-8">` | Define codificação de caracteres e responsividade básica | `Fundamentos-HTML/index.html` |
| Títulos (headings) | `<h1>Título</h1>` | Hierarquia de importância do conteúdo, de h1 a h6 | `Fundamentos-HTML/index.html` |
| Parágrafos | `<p>Texto</p>` | Bloco de texto corrido | `Fundamentos-HTML/index.html` |
| Tags sem conteúdo | `<br>`, `<hr>` | Quebra de linha e linha divisória, não têm conteúdo/fechamento | `Fundamentos-HTML/index.html` |
| Comentários | `<!-- comentário -->` | Texto ignorado pelo navegador, serve de anotação | `Fundamentos-HTML/index.html` |
| Link (atributos) | `<a href="url">texto</a>` | Cria hyperlink para outra página | `Fundamentos-HTML/index.html` |
| Abrir link em nova aba | `<a target="_blank">` | Abre o destino numa aba nova | `Fundamentos-HTML/index.html` |
| Imagem | `<img src="img.jpg">` | Insere uma imagem na página | `Fundamentos-HTML/index.html` |
| Atributo alt | `<img alt="descrição">` | Texto alternativo para acessibilidade e SEO | `Fundamentos-HTML/index.html` |
| Lista não ordenada | `<ul><li>item</li></ul>` | Lista sem ordem/numeração (bolinhas) | `Fundamentos-HTML/index.html` |
| Lista ordenada | `<ol><li>item</li></ol>` | Lista numerada | `Fundamentos-HTML/index.html` |
| Tabela | `<table><tr><td>x</td></tr></table>` | Organiza dados em linhas e colunas | `Fundamentos-HTML/index.html` |
| Div | `<div>conteúdo</div>` | Contêiner genérico, sem significado semântico | `Fundamentos-HTML/index.html` |
| Header | `<header>...</header>` | Área de topo/cabeçalho da página ou seção | `5HTML-Semantico/index.html` |
| Nav | `<nav>...</nav>` | Agrupa links de navegação principal | `5HTML-Semantico/index.html` |
| Main | `<main>...</main>` | Conteúdo principal e único da página | `5HTML-Semantico/index.html` |
| Section | `<section>...</section>` | Agrupa um bloco temático de conteúdo | `5HTML-Semantico/index.html` |
| Article | `<article>...</article>` | Conteúdo independente e reutilizável (ex. post de blog) | `5HTML-Semantico/index.html` |
| Aside | `<aside>...</aside>` | Conteúdo relacionado, mas secundário (ex. barra lateral) | `5HTML-Semantico/index.html` |
| Mark | `<mark>texto</mark>` | Destaca/realça um trecho de texto | `5HTML-Semantico/index.html` |
| Figure + figcaption | `<figure><img><figcaption>legenda</figcaption></figure>` | Agrupa uma mídia com sua legenda | `5HTML-Semantico/index.html` |
| Footer | `<footer>...</footer>` | Área de rodapé da página ou seção | `5HTML-Semantico/index.html` |

## ⬜ Lacunas
1. **Formulários** (`form`, `input`, `label`, `button`, `select`) — essencial para qualquer página que colete dados do usuário.
2. **Links `mailto:`/`tel:`** — transformam texto de contato em links clicáveis e funcionais.
3. **Acessibilidade avançada** (`aria-*`, `role`, `tabindex`) — vai além do `alt`, ajuda leitores de tela e navegação por teclado.
4. **Mídia** (`video`, `audio`, `iframe`) — embutir conteúdo multimídia e de terceiros.
5. **Meta tags de SEO** (`description`, Open Graph) — como motores de busca e redes sociais leem a página.

## ⚠️ Pontos de atenção
1. `target="_blank"` sem `rel="noopener noreferrer"` (`Fundamentos-HTML/index.html`) — sem isso, a página aberta pode manipular a aba original (reverse tabnabbing).
2. `<img>` sem `alt` em um dos exemplos (`Fundamentos-HTML/index.html`) — prejudica acessibilidade e SEO.
3. Hierarquia de headings pulando níveis, de h1 direto para h3 (`Fundamentos-HTML/index.html`) — confunde a estrutura semântica da página.
4. Página `5HTML-Semantico/index.html` não tem nenhum `<h1>` — todo documento deveria ter exatamente um, como título principal.
5. E-mail como texto solto em vez de link `mailto:` (`5HTML-Semantico/index.html`) — perde a funcionalidade de abrir o cliente de e-mail ao clicar.
6. Links placeholder `href="#"` espalhados pelo código — ok para estudo, mas em produção seriam links "mortos".

## 🏋️ Exercícios
1. Crie um formulário de contato com `input` de nome, `input` de e-mail (`type="email"`) e um `button` de enviar.
2. Adicione um link `mailto:` funcional no rodapé do `5HTML-Semantico/index.html`, no lugar do texto solto.
3. Corrija a hierarquia de headings de uma das páginas para que siga h1 → h2 → h3 sem saltos, e adicione o `<h1>` que falta em `5HTML-Semantico/index.html`.
