# Base Frontend

Repositório de estudos de desenvolvimento front-end. Cada pasta é uma trilha de aprendizado, com exemplos práticos de código.

| Trilha | O que é | Resumo detalhado |
|---|---|---|
| [Fundamentos-HTML](./Fundamentos-HTML) | Estrutura e conteúdo da página | [resumos/html.md](./resumos/html.md) |
| [Fundamentos-CSS](./Fundamentos-CSS) | Aparência da página | [resumos/css.md](./resumos/css.md) |
| [Fundamentos-JavaScript](./Fundamentos-JavaScript) | Comportamento e interatividade | [resumos/javascript.md](./resumos/javascript.md) |
| [Fundamentos-TypeScript](./Fundamentos-TypeScript) | JavaScript com tipagem estática | [resumos/typescript.md](./resumos/typescript.md) |

A ordem sugerida de estudo é a da tabela. Há também a pasta [5HTML-Semantico](./5HTML-Semantico), um complemento sobre as tags semânticas do HTML5.

## Fundamentos-HTML

A estrutura base de um documento HTML e os elementos mais usados:

- **Texto:** títulos, parágrafos e comentários
- **Tags e atributos:** tags sem conteúdo, atributos e links que abrem em nova aba
- **Imagens:** inserção e texto alternativo (`alt`)
- **Organização:** listas ordenadas e não ordenadas, tabelas e `div`

## Fundamentos-CSS

Como estilizar uma página, do primeiro estilo ao posicionamento:

- **Formas de aplicar:** CSS inline, interno e externo, múltiplos arquivos e ordem das regras
- **Seletores:** classes, IDs e prioridade entre seletores
- **Cores e fundos:** nomes, hexadecimal, RGB, RGBa, HSL, cor e imagem de fundo
- **Box model:** largura, altura, padding, bordas e margin
- **Tipografia:** fontes, tamanho, peso, alinhamento, decoração e espaçamento
- **Layout:** `display`, ocultação de elementos, `position` (static, relative, absolute, fixed, sticky) e `z-index`

## Fundamentos-JavaScript

| Módulo | Principais assuntos |
|---|---|
| 1-Operadores | Tipos básicos, operadores, comparações e conversão de tipos |
| 2-Estruturas | Variáveis, condicionais, laços e `switch` |
| 3-Funcoes | Escopo, arrow functions, closures e recursão |
| 4-Arrays-objetos | Métodos de array e string, objetos, destructuring e JSON |
| 5-Orientacao-objetos | Prototype, classes, getters, setters e herança |
| 6-Debug | `use strict`, debugger, exceções e `try/catch` |
| 7-Async | Timers, promises, `async/await` e generators |
| 8-Dom | Seleção, criação e alteração de elementos |
| 9-Eventos | Teclado, mouse, scroll, propagação e debounce |
| 10-Js-moderno | `let`/`const`, `map`, `filter`, template literals e spread |
| 11-Utilizando-axios | Requisições GET e POST, headers e instância customizada |

## Fundamentos-TypeScript

| Módulo | Principais assuntos |
|---|---|
| 1-Fundamentos-do-TypeScript | Tipos primitivos, inferência, anotação e configuração do compilador |
| 2-Avancando-em-tipos | Arrays, `any`, union types, type alias, interfaces e literal types |
| 3-Narrowing | `typeof`, `instanceof`, operador `in` e checagem de valores |
| 4-Funcoes | Callbacks, generics, `unknown` e `never` |
| 5-Object-Types | Interfaces, `readonly`, index signature, intersection types e tuplas |
| 6-Criacao-de-tipos | Generics, `keyof`, `typeof`, conditional e template literal types |
| 7-Classes | Herança, visibilidade, membros estáticos e classes abstratas |
| 8-Modulos | `import`, `export`, alias e importação de tipos |
| 9-Decorators | Decorators de classe, método, acessor e propriedade |

## Como executar

**HTML, CSS e JavaScript:** abra no navegador o `index.html` da pasta ou do módulo desejado (ou use a extensão Live Server). Nos exemplos de JavaScript, acompanhe as saídas no console do navegador (F12).

**TypeScript:** instale as dependências e compile:

```bash
cd Fundamentos-TypeScript
npm install
npm run build   # compila uma vez, gerando os arquivos em dist/
npm run dev     # compila em modo watch
```

As páginas dos módulos carregam o JavaScript que fica junto do código-fonte, e não o de `dist/`. Para atualizar o módulo 9, por exemplo, use `npx tsc -p 9-Decorators/tsconfig.json` (veja o [guia do módulo](./Fundamentos-TypeScript/9-Decorators/README-9-Decorators.md)).
