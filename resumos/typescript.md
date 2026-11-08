# Resumo — TypeScript

## O que é
TypeScript é um superset do JavaScript que adiciona **tipagem estática** opcional, verificada em tempo de compilação (`tsc`). O código final é transpilado para JS puro, mas o processo de checagem de tipos ajuda a encontrar erros antes da execução.

## ✅ Já praticado

| Conceito | Sintaxe mínima | Ideia-chave | Arquivo |
|---|---|---|---|
| Tipos primitivos (`number`, `string`, `boolean`) | `let x: number = 10` | Anota o tipo de uma variável explicitamente | `Fundamentos-TypeScript/1-Fundamentos-do-TypeScript/ts/scripts.ts` |
| Type inference vs. type annotation | `const inf = 'Testando'` (inferido) / `const ann: string = 'Teste'` (anotado) | O TS infere o tipo quando possível; a anotação é explícita | `Fundamentos-TypeScript/1-Fundamentos-do-TypeScript/ts/scripts.ts` |
| Arrays tipados (`T[]` e `Array<T>`) | `let nums: number[] = [1,2,3]` | Garante que todo item do array siga o mesmo tipo | `Fundamentos-TypeScript/2-Avancando-em-tipos/ts/scripts.ts` |
| O tipo `any` | `const arr: any[] = [1, 'a', true]` | Desliga a checagem de tipo para aquele valor (usar com moderação) | `Fundamentos-TypeScript/2-Avancando-em-tipos/ts/scripts.ts` |
| Tipagem de parâmetros e retorno de função | `function greeting(name: string): string {}` | Garante o tipo de entrada e saída de uma função | `Fundamentos-TypeScript/2-Avancando-em-tipos/ts/scripts.ts` |
| Tipos de objeto inline | `function f(coord: { x: number; y: number }) {}` | Descreve a forma de um objeto sem precisar de interface | `Fundamentos-TypeScript/2-Avancando-em-tipos/ts/scripts.ts` |
| Propriedades/parâmetros opcionais (`?`) | `function f(a: number, b?: number) {}` | Marca um parâmetro ou propriedade como não obrigatório | `Fundamentos-TypeScript/2-Avancando-em-tipos/ts/scripts.ts` |
| Union types (`\|`) | `function f(v: string \| number) {}` | Aceita mais de um tipo possível para o mesmo valor | `Fundamentos-TypeScript/2-Avancando-em-tipos/ts/scripts.ts` |
| Type alias (`type`) | `type ID = number \| string` | Dá um nome reutilizável para um tipo (ou união de tipos) | `Fundamentos-TypeScript/2-Avancando-em-tipos/ts/scripts.ts` |
| Interfaces e declaration merging | `interface Point { x: number }` | Descreve a forma de um objeto; interfaces com mesmo nome se mesclam | `Fundamentos-TypeScript/2-Avancando-em-tipos/ts/scripts.ts` |
| Literal types | `function f(dir: 'left' \| 'right') {}` | Restringe o valor aceito a um conjunto fixo de literais | `Fundamentos-TypeScript/2-Avancando-em-tipos/ts/scripts.ts` |
| Non-null assertion (`!`) | `p!.innerText` | Garante ao compilador que o valor não é `null`/`undefined` | `Fundamentos-TypeScript/2-Avancando-em-tipos/ts/scripts.ts` |
| `bigint` e `symbol` | `let n: bigint = 1000n` | Tipos para números grandes e identificadores únicos | `Fundamentos-TypeScript/2-Avancando-em-tipos/ts/scripts.ts` |
| Narrowing com `typeof` | `if (typeof a === 'string') {}` | Refina a união de tipos dentro de um bloco condicional | `Fundamentos-TypeScript/3-Narrowing/ts/scripts.ts` |
| Narrowing por truthiness | `if (operation) {}` | Trata `undefined`/`''` antes de usar o valor | `Fundamentos-TypeScript/3-Narrowing/ts/scripts.ts` |
| Narrowing com `instanceof` | `if (user instanceof SuperUser) {}` | Refina o tipo com base na classe da instância | `Fundamentos-TypeScript/3-Narrowing/ts/scripts.ts` |
| Narrowing com `in` | `if ('breed' in dog) {}` | Verifica a existência de uma propriedade para refinar o tipo | `Fundamentos-TypeScript/3-Narrowing/ts/scripts.ts` |
| Funções com retorno `void` | `function f(): void {}` | Indica que a função não retorna valor útil | `Fundamentos-TypeScript/4-Funcoes/ts/scripts.ts` |
| Callback tipado como parâmetro | `function f(cb: (name: string) => string) {}` | Tipa a assinatura de uma função recebida como argumento | `Fundamentos-TypeScript/4-Funcoes/ts/scripts.ts` |
| Generics em função (`<T>`) | `function firstElement<T>(arr: T[]): T {}` | Reaproveita a mesma função para múltiplos tipos, preservando o tipo | `Fundamentos-TypeScript/4-Funcoes/ts/scripts.ts` |
| Constraint em generics (`extends`) | `function f<T extends number \| string>(a: T) {}` | Limita quais tipos podem ser usados no generic | `Fundamentos-TypeScript/4-Funcoes/ts/scripts.ts` |
| `unknown` vs `any` | `function f(x: unknown) { if (typeof x === 'number') {} }` | `unknown` exige narrowing antes de usar o valor, diferente de `any` | `Fundamentos-TypeScript/4-Funcoes/ts/scripts.ts` |
| `never` | `function f(msg: string): never { throw new Error(msg) }` | Indica que a função nunca retorna (sempre lança erro ou laça infinito) | `Fundamentos-TypeScript/4-Funcoes/ts/scripts.ts` |
| Rest operator e destructuring tipados | `function sumAll(...n: number[]) {}` | Tipa parâmetros variádicos e objetos desestruturados | `Fundamentos-TypeScript/4-Funcoes/ts/scripts.ts` |
| Propriedade `readonly` em interface | `interface Car { readonly wheels: number }` | Impede reatribuição da propriedade após a criação | `Fundamentos-TypeScript/5-Object-Types/ts/scripts.ts` |
| Index signature | `interface CoordObject { [index: string]: number }` | Permite propriedades dinâmicas com um tipo de valor fixo | `Fundamentos-TypeScript/5-Object-Types/ts/scripts.ts` |
| Herança de interface (`extends`) | `interface SuperHuman extends Human {}` | Reaproveita e estende a forma de outra interface | `Fundamentos-TypeScript/5-Object-Types/ts/scripts.ts` |
| Intersection types (`&`) | `type HumanWithGun = Character & Gun` | Combina dois tipos em um só, exigindo todas as propriedades | `Fundamentos-TypeScript/5-Object-Types/ts/scripts.ts` |
| `ReadonlyArray` e tuplas (`readonly`) | `let arr: ReadonlyArray<string>` / `type Pair = [string, number]` | Arrays/tuplas imutáveis e tuplas com tamanho e tipos fixos por posição | `Fundamentos-TypeScript/5-Object-Types/ts/scripts.ts` |
| Generics com interface | `interface MyObject<T, U> { wheels: T; engine: U }` | Interface parametrizável por tipo, reaproveitável para formas diferentes | `Fundamentos-TypeScript/6-Criacao-de-tipos/ts/scripts.ts` |
| `keyof` e `typeof` (operadores de tipo) | `type C = keyof Character1` | Extrai as chaves de um tipo, ou o tipo de uma variável existente | `Fundamentos-TypeScript/6-Criacao-de-tipos/ts/scripts.ts` |
| Indexed access types | `type Km = Truck['km']` | Extrai o tipo de uma propriedade específica de outro tipo | `Fundamentos-TypeScript/6-Criacao-de-tipos/ts/scripts.ts` |
| Conditional types | `type myType = B extends A ? number : string` | Tipo que resulta em um ou outro, dependendo de uma condição | `Fundamentos-TypeScript/6-Criacao-de-tipos/ts/scripts.ts` |
| Template literal types | `type CustomType = \`some ${TestA}\`` | Monta um tipo literal de string a partir de outros tipos | `Fundamentos-TypeScript/6-Criacao-de-tipos/ts/scripts.ts` |
| Classes com campos tipados e `constructor` | `class User { name: string; constructor(name: string) {} }` | Tipagem de propriedades e parâmetros do construtor | `Fundamentos-TypeScript/7-Classes/ts/scripts.ts` |
| Herança (`extends`/`super`), getters/setters | `class B extends A { constructor() { super() } }` | Reaproveita comportamento da classe pai e controla acesso a propriedades | `Fundamentos-TypeScript/7-Classes/ts/scripts.ts` |
| Visibilidade (`public`, `protected`, `private`) | `class D { protected x: number }` | Controla de onde uma propriedade/método pode ser acessado | `Fundamentos-TypeScript/7-Classes/ts/scripts.ts` |
| `static`, generic class, parameter properties | `constructor(public name: string) {}` | Membros compartilhados pela classe e atalho para declarar+atribuir propriedades | `Fundamentos-TypeScript/7-Classes/ts/scripts.ts` |
| Classe abstrata (`abstract`) | `abstract class A { abstract showName(): void }` | Define um contrato que as subclasses são obrigadas a implementar | `Fundamentos-TypeScript/7-Classes/ts/scripts.ts` |
| `implements` em classe | `class User implements Human {}` | Obriga a classe a seguir a forma definida por uma interface | `Fundamentos-TypeScript/8-Modulos/index.ts` |
| Módulos ES6 (`export`/`import`) | `export const x = 10` / `import { x } from './variable.js'` | Divide o código em arquivos, cada um com seu próprio escopo | `Fundamentos-TypeScript/8-Modulos/index.ts` |
| Export default | `export default function importGreet() {}` | Define a exportação principal de um módulo | `Fundamentos-TypeScript/8-Modulos/greet.ts` |
| Múltiplas exportações e alias de importação | `import { someName as otherName } from './changename.js'` | Exporta vários itens de um módulo e renomeia na importação | `Fundamentos-TypeScript/8-Modulos/multiple.ts`, `changename.ts` |
| Import all (`import * as`) | `import * as myNumbers from './numbers.js'` | Importa todas as exportações de um módulo sob um único objeto | `Fundamentos-TypeScript/8-Modulos/index.ts` |
| Importando tipos/interfaces | `import { Human } from './mytype.js'` | Reaproveita um tipo/interface definido em outro arquivo | `Fundamentos-TypeScript/8-Modulos/mytype.ts` |
| Decorators de classe, método, acessor e propriedade | `@classDec class User {}` / `@enumerable(false) showName() {}` | Metaprogramação: anexa comportamento extra a classes/membros em tempo de definição | `Fundamentos-TypeScript/9-Decorators/ts/scripts.ts` |
| Decorator com argumentos (decorator factory) | `function Max(limit: number) { return function (target, key) {} }` | Decorator parametrizável que retorna a função decoradora real | `Fundamentos-TypeScript/9-Decorators/ts/scripts.ts` |

## ⬜ Lacunas
1. **Utility types** (`Partial`, `Pick`, `Omit`, `Record`, etc.) — ainda não explorados, só tipos criados manualmente.
2. **Enums** — não vistos na trilha até agora.
3. **Módulos com barrels/`index.ts`** — hoje cada arquivo é importado individualmente, sem um ponto único de reexportação.
4. **Integração com um framework** (React, Node/Express) — a trilha cobre apenas TS "puro", sem um projeto real tipado de ponta a ponta.
5. **Testes tipados** (ex. Jest + TS) — nenhuma seção aborda testes.

## ⚠️ Pontos de atenção
1. Uso de `any` em `2-Avancando-em-tipos/ts/scripts.ts` — perde a checagem de tipo justamente no ponto em que ela seria mais útil (array heterogêneo).
2. Non-null assertion (`p!.innerText` em `2-Avancando-em-tipos/ts/scripts.ts`) — assume que o elemento sempre existe; se não existir, o erro só aparece em runtime.
3. Campos de classe com `!` (ex. `name!: string` em `7-Classes/ts/scripts.ts`, `8-Modulos/index.ts`) — contorna a checagem de inicialização; se a propriedade não for preenchida antes do uso, gera `undefined` silenciosamente.
4. Decorators usando `target: any` (`9-Decorators/ts/scripts.ts`) — os exemplos tipam o `target` como `any`, perdendo parte da segurança de tipos justamente dentro do próprio decorator.
5. Tupla criada mas nunca aplicada (`5-Object-Types/ts/scripts.ts`) — `type nameAndAge = [string, number]` é declarado, mas `anotherUser` é criado sem essa anotação (`const anotherUser = ['Matheus', 30]`); por isso `anotherUser[1] = 'João'` compila sem erro, quando a tupla deveria ter travado a posição 1 em `number`.
6. Generic function pode devolver `undefined` apesar da assinatura dizer `T` (`4-Funcoes/ts/scripts.ts`) — `firstElement([])` roda sem erro de tipo e retorna `undefined` em runtime, embora `firstElement<T>(arr: T[]): T` prometa sempre devolver `T`.

## 🏋️ Exercícios
1. Troque os `any` de `2-Avancando-em-tipos/ts/scripts.ts` por um union type ou um type alias que descreva os valores reais do array.
2. Recrie `8-Modulos` com um arquivo `index.ts` de barrel (ex. `export * from './numbers'`) para reexportar os módulos a partir de um único ponto.
3. Adicione um `enum` de papéis de usuário (`Admin`, `Editor`, `Viewer`) e use-o no lugar do `string` em `showUserRole` (`2-Avancando-em-tipos/ts/scripts.ts`).
4. Use `Partial<Product>` (`5-Object-Types/ts/scripts.ts`) para criar uma função de atualização parcial de um produto, sem precisar de todos os campos.
