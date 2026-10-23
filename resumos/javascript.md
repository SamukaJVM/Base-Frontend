# Resumo — JavaScript

## O que é
JavaScript é a linguagem que define o **comportamento** de uma página: lógica, interatividade, manipulação de dados e comunicação com servidores.

## ✅ Já praticado

| Conceito | Sintaxe mínima | Ideia-chave | Arquivo |
|---|---|---|---|
| Operadores e coerção de tipos | `"10" + 1 // "101"` | Operadores aritméticos/lógicos e conversão automática de tipo | `Fundamentos-JavaScript/1-Operadores/js/scripts.js` |
| Igualdade estrita vs. solta | `9 === "9" // false` | `===` compara tipo e valor; `==` converte antes de comparar | `Fundamentos-JavaScript/1-Operadores/js/scripts.js` |
| Variáveis `let`/`const` | `let a = 10;` | Declaração de variáveis com escopo de bloco | `Fundamentos-JavaScript/2-Estruturas/js/scripts.js` |
| Condicionais | `if (x > 0) {} else {}` | Executa código conforme uma condição | `Fundamentos-JavaScript/2-Estruturas/js/scripts.js` |
| Loops (`for`, `while`, `do...while`) | `for (let i=0;i<10;i++){}` | Repete um bloco de código várias vezes | `Fundamentos-JavaScript/2-Estruturas/js/scripts.js` |
| `switch`/`case` | `switch(x){case 1: break;}` | Alternativa ao `if/else` para múltiplos casos | `Fundamentos-JavaScript/2-Estruturas/js/scripts.js` |
| Funções (declaração/expressão/arrow) | `const f = (a,b) => a+b;` | Bloco de código reutilizável, com retorno | `Fundamentos-JavaScript/3-Funcoes/js/scripts.js` |
| Closures | `function ext(){let x=1; return ()=>x;}` | Função interna "lembra" variáveis do escopo externo | `Fundamentos-JavaScript/3-Funcoes/js/scripts.js` |
| Recursão | `factorial(n){return n<=1?1:n*factorial(n-1)}` | Função que chama a si mesma | `Fundamentos-JavaScript/3-Funcoes/js/scripts.js` |
| Arrays e métodos (`push`, `map`, `filter`, `forEach`) | `arr.filter(n => n > 0)` | Manipulação e transformação de listas de dados | `Fundamentos-JavaScript/4-Arrays-objetos/js/scripts.js` |
| Destructuring e spread | `const {a, ...resto} = obj;` | Extrai valores de objetos/arrays ou os espalha | `Fundamentos-JavaScript/4-Arrays-objetos/js/scripts.js` |
| JSON | `JSON.stringify(obj)` / `JSON.parse(str)` | Converte entre objeto JS e texto JSON | `Fundamentos-JavaScript/4-Arrays-objetos/js/scripts.js` |
| Prototype e `Object.create` | `Object.create(animal)` | Herança baseada em prototype, antes das classes ES6 | `Fundamentos-JavaScript/5-Orientacao-objetos/js/scripts.js` |
| Classes (`class`, `extends`, `super`) | `class Cao extends Animal { constructor(){super()} }` | Sintaxe moderna de orientação a objetos | `Fundamentos-JavaScript/5-Orientacao-objetos/js/scripts.js` |
| Getters/setters | `get nome(){} set nome(v){}` | Controla leitura/escrita de uma propriedade | `Fundamentos-JavaScript/5-Orientacao-objetos/js/scripts.js` |
| `try/catch/finally` | `try{}catch(e){}finally{}` | Captura e trata erros em tempo de execução | `Fundamentos-JavaScript/6-Debug/js/scripts.js` |
| `"use strict"` e `debugger` | `"use strict";` | Modo mais rígido do JS e ponto de pausa para debug | `Fundamentos-JavaScript/6-Debug/js/scripts.js` |
| Promises | `new Promise((resolve,reject)=>{})` | Representa um valor que estará disponível no futuro | `Fundamentos-JavaScript/7-Async/js/scripts.js` |
| `async`/`await` | `async function f(){ await g(); }` | Sintaxe mais legível para lidar com código assíncrono | `Fundamentos-JavaScript/7-Async/js/scripts.js` |
| `Promise.all` | `Promise.all([p1, p2])` | Espera várias promises resolverem em paralelo | `Fundamentos-JavaScript/7-Async/js/scripts.js` |
| Seleção de elementos no DOM | `document.querySelector(".classe")` | Encontra elementos HTML a partir do JS | `Fundamentos-JavaScript/8-Dom/js/scripts.js` |
| Criar/alterar elementos | `document.createElement("p")` | Monta ou modifica a página dinamicamente | `Fundamentos-JavaScript/8-Dom/js/scripts.js` |
| Eventos (`addEventListener`) | `btn.addEventListener("click", fn)` | Executa código em resposta a uma ação do usuário | `Fundamentos-JavaScript/9-Eventos/js/scripts.js` |
| Propagação de eventos | `e.stopPropagation()` | Controla como um evento se espalha pelos elementos pai | `Fundamentos-JavaScript/9-Eventos/js/scripts.js` |
| Debounce | `debounce(fn, 300)` | Evita executar uma função repetidas vezes seguidas | `Fundamentos-JavaScript/9-Eventos/js/scripts.js` |
| `var` vs `let`/`const` | `var` escapa do bloco; `let` não | Diferença de escopo entre a forma antiga e a moderna | `Fundamentos-JavaScript/10-Js-moderno/js/scripts.js` |
| `this` léxico em arrow functions | `() => this` mantém o `this` do contexto externo | Arrow functions não criam seu próprio `this` | `Fundamentos-JavaScript/10-Js-moderno/js/scripts.js` |
| Axios (instância, headers, interceptors) | `axios.create({baseURL, headers})` | Cliente HTTP para fazer requisições a uma API | `Fundamentos-JavaScript/11-Utilizando-axios/js/custom.js` |
| GET/POST com `async/await` | `await postsFetch.get("/users")` | Buscar e enviar dados para um servidor de forma assíncrona | `Fundamentos-JavaScript/11-Utilizando-axios/js/scripts.js` |

## ⬜ Lacunas
1. **Módulos ES6** (`import`/`export`) — todo o código hoje roda em escopo global via `<script>`.
2. **`fetch` nativo** — alternativa ao axios, já embutida no navegador, sem instalar nada.
3. **Formulários com validação** — capturar dados de `input` e validar antes de enviar.
4. **`localStorage`/`sessionStorage`** — guardar dados no navegador entre recarregamentos de página.
5. **Tratamento de erro em toda chamada assíncrona** — hoje várias `async`/`await` não têm `try/catch`.

## ⚠️ Pontos de atenção
1. Uso de `==` em vez de `===` em alguns trechos (ex. `6-Debug/js/scripts.js`) — pode causar comparações inesperadas por coerção de tipo.
2. Variável usada sem declaração em `for (s = 0; ...)` (`2-Estruturas/js/scripts.js`) — cria variável global acidental; já corrigido para `let s` no repo unificado.
3. `Array.prototype.map` usado para efeito colateral em vez de `forEach` (`10-Js-moderno/js/scripts.js`) — `map` deveria retornar um novo array, não mutar o original.
4. Chamadas `async`/`await` sem `try/catch` (`7-Async/js/scripts.js`, `11-Utilizando-axios/js/scripts.js`) — erros de rede ficam sem tratamento.
5. Mutação de objeto por referência sem copiar (`const b = a;` depois `4-Arrays-objetos/js/scripts.js`) — alterar `a` também altera `b` silenciosamente.
6. Tokens de API fictícios direto no código (`11-Utilizando-axios/js/custom.js`, `global.js`) — já comentado como didático no repo unificado; em projeto real, nunca deve ficar hardcoded no front-end.

## 🏋️ Exercícios
1. Separe `11-Utilizando-axios/js/custom.js` em um módulo ES6 (`export const postsFetch`) e importe-o em `scripts.js` com `import`.
2. Refaça a chamada de `postsFetch.get` usando `fetch` nativo em vez de axios, tratando o erro com `try/catch`.
3. Crie um formulário simples que salve o nome digitado no `localStorage` e o recupere ao recarregar a página.
