// Tests de check-docs: cada caso crea un repo temporal y mira el código de salida.
const assert = require("node:assert/strict");
const { execFileSync, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { after, test } = require("node:test");

const CHECK = path.join(__dirname, "check-docs.js");
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "withia-docs-"));
after(() => fs.rmSync(temp, { recursive: true, force: true }));

const run = (files) => {
  const root = fs.mkdtempSync(path.join(temp, "caso-"));
  execFileSync("git", ["init", "-q", root]);
  for (const [name, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
    fs.writeFileSync(path.join(root, name), content);
  }
  const { status, stderr } = spawnSync(process.execPath, [CHECK, root], { encoding: "utf8" });
  return { status, stderr };
};

const passes = (files) => {
  const { status, stderr } = run(files);
  assert.equal(stderr, "");
  assert.equal(status, 0);
};

const fails = (files, message) => {
  const { status, stderr } = run(files);
  assert.match(stderr, message);
  assert.equal(status, 1);
};

const SKILL = "---\nname: demo\ndescription: Algo.\n---\n";

test("acepta enlaces a archivos, carpetas, anclas con tilde y webs", () => {
  passes({
    "README.md":
      "# Hola\n[a](docs/guia.md#qué-cubre-y-qué-no) [b](docs/) [c](#hola) [d](https://example.com/x)\n",
    "docs/guia.md": "## Qué cubre, y qué no\n[volver](../README.md)\n",
  });
});

test("detecta un enlace roto y dice la línea", () => {
  fails({ "README.md": "# Hola\n\n[a](falta.md)\n" }, /README\.md:3 enlace roto: falta\.md/);
});

test("detecta una imagen HTML que no existe", () => {
  fails({ "README.md": '<img src="assets/no.svg" alt="">\n' }, /enlace roto: assets\/no\.svg/);
});

test("distingue mayúsculas, como GitHub, también en Windows", () => {
  fails({ "README.md": "[a](Guia.md)\n", "guia.md": "# Guía\n" }, /enlace roto: Guia\.md/);
});

test("detecta un ancla que no existe en otro archivo", () => {
  fails({ "README.md": "[a](b.md#dos)\n", "b.md": "# Uno\n" }, /ancla inexistente: b\.md#dos/);
});

test("numera los títulos repetidos", () => {
  const twice = "# Uno\n## Uno\n";
  passes({ "a.md": `${twice}[x](#uno-1)\n` });
  fails({ "a.md": `${twice}[x](#uno-2)\n` }, /ancla inexistente/);
});

test("ignora enlaces y títulos de los ejemplos de código", () => {
  passes({ "a.md": "Usa `[x](no.md)`.\n\n```md\n[x](no.md)\n```\n" });
  fails({ "a.md": "```md\n# Falso\n```\n[x](#falso)\n" }, /a\.md:4 ancla inexistente/);
});

test("exige que la skill se llame como su carpeta y tenga descripción", () => {
  passes({ "skills/demo/SKILL.md": SKILL });
  fails({ "skills/otra/SKILL.md": SKILL }, /name es "demo" y su carpeta "otra"/);
  fails({ "skills/demo/SKILL.md": "---\nname: demo\ndescription:\n---\n" }, /sin description/);
  fails({ "skills/demo/SKILL.md": "# Demo\n" }, /sin cabecera/);
});

test("detecta JSON inválido y JavaScript que no compila", () => {
  fails({ "a.json": '{"a": 1,}' }, /a\.json JSON inválido/);
  fails({ "a.js": "const = 1;\n" }, /a\.js no compila: SyntaxError/);
  passes({ "a.json": '{"a": 1}', "a.js": 'import fs from "node:fs";\nexport default fs;\n' });
});

test("detecta BOM y bytes NUL", () => {
  fails({ "a.md": "\ufeff# Hola\n" }, /a\.md empieza con BOM/);
  fails({ "a.md": "# Ho\0la\n" }, /a\.md contiene bytes NUL/);
});

test("un repo vacío no cuenta como comprobado", () => {
  fails({}, /no hay archivos que comprobar/);
});
