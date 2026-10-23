# Resumo — CSS

## O que é
CSS é a linguagem que define a **aparência** de uma página HTML (cores, espaçamento, tipografia, layout). Não cria estrutura nem comportamento.

## ✅ Já praticado

| Conceito | Sintaxe mínima | Ideia-chave | Arquivo |
|---|---|---|---|
| Inline CSS | `<h1 style="color:red">` | Estilo direto no atributo do elemento, maior prioridade | `Fundamentos-CSS/index.html` |
| Internal CSS | `<style>p{color:blue}</style>` | Estilo dentro do `<head>` da própria página | `Fundamentos-CSS/index.html` |
| External CSS | `<link rel="stylesheet" href="styles.css">` | Estilo em arquivo separado, reaproveitável | `Fundamentos-CSS/index.html` |
| Ordem/cascata do CSS | inline > internal > external | Define qual regra "ganha" quando há conflito | `Fundamentos-CSS/css/styles.css` |
| Seletor de classe | `.titulo { }` | Aplica estilo a qualquer elemento com aquela classe | `Fundamentos-CSS/css/styles.css` |
| Seletor de ID | `#exclusive-title { }` | Aplica estilo a um único elemento específico | `Fundamentos-CSS/css/styles.css` |
| Especificidade de seletores | `id > class > tag` | Define qual seletor vence quando há mais de um aplicável | `Fundamentos-CSS/css/styles.css` |
| Cores nomeadas/hex/rgb/rgba/hsl | `color: crimson; color: #55a398; color: rgba(0,0,0,0.4);` | Formas diferentes de representar a mesma cor | `Fundamentos-CSS/css/styles.css` |
| Background | `background-color`, `background-image` | Define cor ou imagem de fundo do elemento | `Fundamentos-CSS/css/styles.css` |
| Width/height | `width: 100px; height: 200px;` | Define as dimensões do elemento | `Fundamentos-CSS/css/styles.css` |
| Padding | `padding: 6px 12px 18px 24px;` | Espaço interno entre o conteúdo e a borda | `Fundamentos-CSS/css/styles.css` |
| Border + border-radius | `border: 2px solid red; border-radius: 15px;` | Contorno do elemento e arredondamento das bordas | `Fundamentos-CSS/css/styles.css` |
| Margin | `margin: 5px 10px 15px 20px;` | Espaço externo entre o elemento e seus vizinhos | `Fundamentos-CSS/css/styles.css` |
| box-sizing: border-box | `box-sizing: border-box;` | Faz padding/border entrarem na largura total declarada | `Fundamentos-CSS/css/styles.css` |
| Tipografia | `font-family`, `font-weight`, `font-size`, `text-align` | Controla fonte, peso, tamanho e alinhamento do texto | `Fundamentos-CSS/css/styles.css` |
| Display | `display: inline-block / block / none;` | Controla como o elemento ocupa espaço na página | `Fundamentos-CSS/css/styles.css` |
| Position | `position: static / relative / absolute / fixed;` | Controla como o elemento é posicionado na tela | `Fundamentos-CSS/css/styles.css` |
| Z-index | `z-index: 20;` | Define ordem de empilhamento entre elementos sobrepostos | `Fundamentos-CSS/css/styles.css` |

## ⬜ Lacunas
1. **Flexbox** — layout 1D (linha ou coluna), base de praticamente todo layout moderno.
2. **Grid** — layout 2D (linhas e colunas simultâneas), ótimo para páginas inteiras.
3. **Media queries** — responsividade real; o `viewport` meta já está presente mas nunca é usado com `@media`.
4. **Pseudo-classes/elementos** (`:hover`, `::before`) — interatividade e decoração sem JavaScript.
5. **Variáveis CSS** (`:root { --cor: ... }` / `var(--cor)`) — evita repetir a mesma cor/valor várias vezes.
6. **Transitions/animations** — suaviza mudanças de estado (hover, cliques).
7. **Unidades relativas** (`rem`, `em`, `%`) — hoje só se usa `px`, que não escala com preferências do usuário.

## ⚠️ Pontos de atenção
1. Uso exclusivo de `px` em todo o CSS (`Fundamentos-CSS/css/styles.css`) — não escala bem com zoom/preferências de fonte do usuário.
2. Nenhum CSS reset/normalize — cada elemento mantém o estilo padrão inconsistente do navegador.
3. Nomes de classe que descrevem a propriedade CSS, não o propósito (ex. `.absolute-1`, `.hex-2`) — difícil de reaproveitar em projetos reais.
4. Fontes sem fallback (ex. `font-family: Georgia;` sem `, serif`) — se a fonte não existir no dispositivo, cai no padrão do navegador sem previsibilidade.
5. Cores hex parecidas repetidas em vários lugares (`#333`, `#444`, `#555`) — variáveis CSS evitariam a duplicação.
6. `body { padding-bottom: 500px; }` — valor arbitrário grande só para dar espaço de rolagem, não é uma solução de layout real.

## 🏋️ Exercícios
1. Transforme um layout existente (ex. os `div`s de `Fundamentos-HTML/index.html`) em Flexbox, alinhando os itens lado a lado.
2. Adicione uma `@media (max-width: 600px)` que muda a cor de fundo do `body` em telas pequenas.
3. Crie 3 variáveis CSS em `:root` (ex. `--cor-primaria`) e substitua 3 cores hardcoded de `styles.css` por `var(--cor-primaria)`.
