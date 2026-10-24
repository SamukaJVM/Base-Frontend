# Módulo 9 --- Decorators (TypeScript)

Este README reúne os comandos e as configurações para compilar e
executar o módulo **9-Decorators** sem misturar os exercícios dos outros
módulos.

## 1. Estrutura esperada

``` text
Fundamentos-TypeScript/
├── package.json
├── node_modules/
└── 9-Decorators/
    ├── index.html
    ├── tsconfig.json
    └── ts/
        ├── scripts.ts
        └── scripts.js
```

O `index.html` já carrega o JavaScript com:

``` html
<script src="ts/scripts.js"></script>
```

Por isso, a compilação precisa gerar/atualizar
`9-Decorators/ts/scripts.js`.

## 2. Instalar as dependências

Abra o terminal e entre na pasta raiz do projeto:

``` bash
cd ~/VSCode/Base-Frontend/Fundamentos-TypeScript
npm install
```

Para fixar a versão usada originalmente pelo projeto e evitar diferenças
entre versões do compilador:

``` bash
npm install --save-dev --save-exact typescript@5.6.3
```

Confira a versão local do projeto:

``` bash
npx tsc -v
```

O resultado esperado é:

``` text
Version 5.6.3
```

> Use `npx tsc` para chamar o TypeScript instalado no projeto. O comando
> `tsc -v` sozinho pode chamar a versão global instalada na máquina.

## 3. Configurar o módulo

Confira se existe o arquivo `9-Decorators/tsconfig.json`. Para este
exercício, ele pode conter:

``` json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "strict": true,
    "experimentalDecorators": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": false
  },
  "files": ["ts/scripts.ts"]
}
```

Pontos importantes:

-   `experimentalDecorators: true`: habilita o padrão tradicional de
    decorators usado em muitos cursos.
-   `noEmit: false`: permite gerar o JavaScript.
-   `files`: faz esta configuração compilar apenas `ts/scripts.ts`, sem
    incluir os exercícios dos outros módulos.
-   Não defina `outDir` aqui se quiser que o JavaScript seja gerado
    junto de `scripts.ts`, no caminho esperado pelo `index.html`.

## 4. Compilar o módulo 9

Execute a partir da pasta raiz `Fundamentos-TypeScript`:

``` bash
npx tsc -p 9-Decorators/tsconfig.json
```

Se a compilação terminar sem mensagens de erro, o TypeScript verificou o
arquivo e gerou/atualizou `9-Decorators/ts/scripts.js`.

### Se quiser apenas verificar os tipos, sem gerar JavaScript

``` bash
npx tsc --target ES2020 --module commonjs --experimentalDecorators --strict --noEmit 9-Decorators/ts/scripts.ts
```

Esse comando é apenas para verificação. Como usa `--noEmit`, ele **não**
atualiza `scripts.js`.

## 5. Executar no navegador

1.  No VS Code, abra `9-Decorators/index.html`.
2.  Inicie o **Live Server** nessa página (se a extensão estiver
    instalada).
3.  Abra a página no navegador.
4.  Veja os resultados de `console.log` nas ferramentas do desenvolvedor
    do navegador: **F12 → Console**.

Sempre que alterar `scripts.ts`, compile novamente e atualize a página
do navegador.

## 6. Erros comuns

### `TS5112`: `tsconfig.json` não será carregado

Evite compilar assim:

``` bash
tsc 9-Decorators/ts/scripts.ts
```

Em vez disso, use o arquivo de configuração do módulo:

``` bash
npx tsc -p 9-Decorators/tsconfig.json
```

### `TS1241` ou `TS1240` nos decorators

Esses erros podem ocorrer quando o código usa decorators tradicionais,
mas o compilador interpreta o padrão novo. Confira:

-   se `experimentalDecorators` está como `true`;
-   se você está compilando com a configuração do módulo (`-p`);
-   se o comando está usando a versão local (`npx tsc -v`).

Não altere a assinatura de todos os decorators antes de verificar essas
configurações.

### `TS6053`: arquivo não encontrado

O caminho do arquivo depende da pasta atual do terminal. Confira com:

``` bash
pwd
```

Se estiver em `~/VSCode/Base-Frontend/Fundamentos-TypeScript`, use os
caminhos relativos deste README. Não acrescente
`Fundamentos-TypeScript/` novamente.

### A página não mostra as alterações

-   Confirme que `scripts.js` foi atualizado após a compilação.
-   Confirme que `index.html` aponta para `ts/scripts.js`.
-   Atualize a página no navegador.
-   Confira erros na aba **Console** do navegador.

## 7. Comandos do dia a dia

Na raiz `Fundamentos-TypeScript`:

``` bash
# Compilar o módulo 9 e gerar o JavaScript
npx tsc -p 9-Decorators/tsconfig.json

# Conferir a versão local do TypeScript
npx tsc -v
```

**Importante:** `npx tsc` sem `-p` usa o `tsconfig.json` da raiz e pode
tentar compilar vários exercícios ao mesmo tempo. Como os módulos são
independentes e alguns repetem nomes de funções, prefira compilar o
módulo específico.
