// Comprueba lo que se rompe sin avisar en un repo de documentos: enlaces y anclas
// locales, cabecera de cada skill, JSON, sintaxis de los scripts, BOM y bytes NUL.
// Uso: node scripts/check-docs.js [carpeta]. Sin dependencias.
const { execFileSync, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const TEXT_FILE = /\.(md|js|mjs|json|jsonc|sh|yml|svg)$/;
const BOM = Buffer.from([0xef, 0xbb, 0xbf]);

const listFiles = (root) =>
  execFileSync("git", ["-C", root, "ls-files", "-z", "--cached", "--others", "--exclude-standard"], {
    encoding: "utf8",
  })
    .split("\0")
    .filter((file) => file && fs.existsSync(path.join(root, file)));

// Los ejemplos de código contienen enlaces y títulos que no lo son. Se vacían sin
// quitar líneas, para que el número de línea del aviso siga siendo el real.
const blankFences = (text) => {
  let fence = null;
  return text
    .split(/\r?\n/)
    .map((line) => {
      const marker = line.match(/^\s*(`{3,}|~{3,})/)?.[1];
      if (!fence && marker) {
        fence = marker;
        return "";
      }
      if (fence && marker?.startsWith(fence)) {
        fence = null;
        return "";
      }
      return fence ? "" : line;
    });
};

// Mismo criterio que GitHub: minúsculas, sin signos, espacios a guiones y sufijo
// numérico en los títulos repetidos.
const anchorsOf = (text) => {
  const seen = new Map();
  const anchors = new Set();
  for (const line of blankFences(text)) {
    for (const [, id] of line.matchAll(/<a\s+(?:id|name)="([^"]+)"/g)) anchors.add(id);
    const title = line.match(/^ {0,3}#{1,6}\s+(.+?)\s*#*$/)?.[1];
    if (!title) continue;
    const slug = title
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .toLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, "")
      .replaceAll(" ", "-");
    const repeated = seen.get(slug) ?? 0;
    seen.set(slug, repeated + 1);
    anchors.add(repeated ? `${slug}-${repeated}` : slug);
  }
  return anchors;
};

const linksOf = (line) => {
  const prose = line.replace(/`[^`]*`/g, (code) => " ".repeat(code.length));
  return [
    ...prose.matchAll(/\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g),
    ...prose.matchAll(/\b(?:href|src|srcset)="([^"\s]+)"/g),
  ].map((match) => match[1]);
};

const checkLinks = (root, files) => {
  // Se compara con la lista de git y no con el disco: Windows ignora las mayúsculas
  // y daría por bueno un enlace que en GitHub no abre.
  const known = new Set(["."]);
  for (const file of files) {
    for (let entry = file; entry !== "."; entry = path.posix.dirname(entry)) known.add(entry);
  }
  const anchors = new Map();
  const problems = [];
  for (const file of files.filter((name) => name.endsWith(".md"))) {
    blankFences(fs.readFileSync(path.join(root, file), "utf8")).forEach((line, index) => {
      for (const link of linksOf(line)) {
        if (/^([a-z][a-z\d+.-]*:|\/\/)/i.test(link)) continue;
        const [target, anchor] = link.split("#").map(decodeURIComponent);
        const resolved = target
          ? path.posix.join(path.posix.dirname(file), target).replace(/\/$/, "")
          : file;
        const where = `${file}:${index + 1}`;
        if (!known.has(resolved)) {
          problems.push(`${where} enlace roto: ${link}`);
        } else if (anchor && resolved.endsWith(".md")) {
          if (!anchors.has(resolved)) {
            anchors.set(resolved, anchorsOf(fs.readFileSync(path.join(root, resolved), "utf8")));
          }
          if (!anchors.get(resolved).has(anchor)) problems.push(`${where} ancla inexistente: ${link}`);
        }
      }
    });
  }
  return problems;
};

const checkSkills = (root, files) =>
  files
    .filter((file) => path.posix.basename(file) === "SKILL.md")
    .flatMap((file) => {
      const text = fs.readFileSync(path.join(root, file), "utf8");
      const header = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
      if (!header) return [`${file} sin cabecera`];
      const problems = [];
      const folder = path.posix.basename(path.posix.dirname(file));
      const name = header.match(/^name:[ \t]*(.*?)\s*$/m)?.[1];
      if (name !== folder) problems.push(`${file} name es "${name ?? ""}" y su carpeta "${folder}"`);
      if (!/^description:[ \t]*\S/m.test(header)) problems.push(`${file} sin description`);
      return problems;
    });

const checkJson = (root, files) =>
  files
    .filter((file) => file.endsWith(".json"))
    .flatMap((file) => {
      try {
        JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));
        return [];
      } catch (error) {
        return [`${file} JSON inválido: ${error.message}`];
      }
    });

const checkSyntax = (root, files) =>
  files
    .filter((file) => /\.m?js$/.test(file))
    .flatMap((file) => {
      const { status, stderr } = spawnSync(process.execPath, ["--check", path.join(root, file)], {
        encoding: "utf8",
      });
      return status === 0 ? [] : [`${file} no compila: ${stderr.match(/^\w*Error:.*$/m)?.[0] ?? stderr}`];
    });

const checkEncoding = (root, files) =>
  files
    .filter((file) => TEXT_FILE.test(file))
    .flatMap((file) => {
      const bytes = fs.readFileSync(path.join(root, file));
      const problems = [];
      if (bytes.subarray(0, 3).equals(BOM)) problems.push(`${file} empieza con BOM`);
      if (bytes.includes(0)) problems.push(`${file} contiene bytes NUL`);
      return problems;
    });

const root = path.resolve(process.argv[2] ?? ".");
const files = listFiles(root);
// Sin archivos no hay nada comprobado: que no parezca un éxito.
const problems = files.length
  ? [checkLinks, checkSkills, checkJson, checkSyntax, checkEncoding].flatMap((check) => check(root, files))
  : ["no hay archivos que comprobar"];

for (const problem of problems) console.error(problem);
console.log(`check-docs: ${files.length} archivos, ${problems.length} problemas`);
process.exitCode = problems.length ? 1 : 0;
