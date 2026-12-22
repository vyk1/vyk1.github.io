// O GitHub Pages serve out/404.html pra qualquer URL que não existe. Com
// layouts raiz por idioma (app/(pt) e app/(en)) o Next 14 não consegue
// embrulhar o 404 global em nenhum deles — ele exporta a página padrão, sem
// CSS, sem fonte, sem o script de tema e sem `lang`.
//
// Então o 404 é montado aqui, depois do build, do mesmo jeito que os stubs de
// redirecionamento: HTML puro, sem React. O <html> e as folhas de estilo são
// copiados da home já construída, pra que o hash do CSS e as variáveis de
// fonte sejam sempre os desta build.
import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.join(process.cwd(), "out");
const HOME = path.join(OUT_DIR, "index.html");

if (!fs.existsSync(HOME)) {
  console.error("generate-404: out/index.html não existe — rode depois do build.");
  process.exit(1);
}

const home = fs.readFileSync(HOME, "utf8");

const htmlTag = home.match(/<html[^>]*>/)?.[0];
const stylesheets = [...home.matchAll(/<link rel="stylesheet"[^>]*>/g)].map((m) => m[0]);

if (!htmlTag || stylesheets.length === 0) {
  console.error(
    `generate-404: não achei o <html> ou as folhas de estilo em out/index.html ` +
      `(html: ${Boolean(htmlTag)}, css: ${stylesheets.length}). ` +
      `O build mudou de formato — ajuste este script antes de publicar.`,
  );
  process.exit(1);
}

// Mesmo script do RootDocument: aplica o tema escolhido antes da primeira
// pintura, pra esta página não piscar escura pra quem usa o claro.
const APLICAR_TEMA = `try{if(localStorage.getItem('theme')==='light'){document.documentElement.dataset.theme='light'}}catch(e){}`;

const html = `<!DOCTYPE html>
${htmlTag}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Página não encontrada — Victoria Botelho Martins</title>
<meta name="robots" content="noindex">
${stylesheets.join("\n")}
<script>${APLICAR_TEMA}</script>
</head>
<body>
<main style="max-width:var(--container-narrow);margin:0 auto;padding:120px 24px">
<p style="font-family:var(--font-mono);font-size:13px;color:var(--color-accent);margin:0 0 12px">404</p>
<h1 style="font-family:var(--font-heading);font-size:40px;font-weight:700;color:var(--color-text);margin:0 0 16px">Página não encontrada</h1>
<p style="font-size:16px;color:var(--color-body);margin:0">O endereço não existe ou foi movido. <a href="/" style="color:var(--color-accent)">Voltar para o início</a>.</p>
</main>
</body>
</html>
`;

// out/404.html é o que o GitHub Pages serve; out/404/index.html é criado pelo
// próprio Next e responde em /404/ — os dois ficam com a mesma página.
fs.writeFileSync(path.join(OUT_DIR, "404.html"), html);
fs.mkdirSync(path.join(OUT_DIR, "404"), { recursive: true });
fs.writeFileSync(path.join(OUT_DIR, "404", "index.html"), html);

console.log("generate-404: out/404.html e out/404/index.html reescritos");
