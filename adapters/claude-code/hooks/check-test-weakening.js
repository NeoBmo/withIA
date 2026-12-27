#!/usr/bin/env node
// PostToolUse (Edit|Write): avisa si una edición quita, cambia o salta
// comprobaciones de un test que ya estaba commiteado.
// Motivo: un agente atascado puede ajustar el test para que pase en vez de
// arreglar el código. Exit 2 = avisar al agente; no deshace el cambio, porque
// a veces es legítimo: entonces tiene que decirlo.
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const CODE = /\.(?:[cm]?[jt]sx?|py|go|rs|java|kt|dart|rb|php|cs|swift|vue|svelte)$/i;
// Se compara con la ruta dentro del repo: un proyecto guardado en `test/` no es un test.
const TEST_PATH =
  /(?:^|\/)(?:__tests__|[Tt]ests?|e2e|[\w.]+\.Tests?)\/|[._-](?:test|spec|cy)\.\w+$|(?:^|\/)test_[^/]+$|Tests?\.(?:cs|java|kt|swift|php)$/;
const NOT_CODE = /^(?:\/\/|\/?\*|#(?!\[)|import\b|from\b|use\b|(?:const|let|var)\b.*\brequire\()/;
const ASSERTION = /\bexpect|\b(?:XCT)?[Aa]ssert|\bshould\b|\bt\.(?:Error|Fatal|Fail)/;
const SKIP =
  /\b(?:it|test|describe|suite|context)(?:\.\w+)*\.(?:skip\w*|only|todo|fixme)\b|\bx(?:it|describe|test)\b|\b(?:it|test|describe|suite)\(.*\{.*\b(?:skip|todo|only):\s*(?:true\b|"")|\bthis\.skip\(|\.skipTest\(|pytest\.(?:mark\.)?(?:skip|xfail)|@(?:unittest\.)?skip|@(?:Disabled|Ignore)\b|\bt\.Skip|#\[ignore/;

const linesOf = (text) => text.split(/\r?\n/).map((line) => line.trim());
// Sin el contenido de los textos, "should add" en un título no parece una comprobación.
const withoutStrings = (line) => line.replace(/(["'`])(?:\\.|(?!\1).)*\1/g, '""');
const assertionsOf = (text) =>
  linesOf(text).filter((line) => ASSERTION.test(withoutStrings(line)) && !NOT_CODE.test(line));
const skipsOf = (text) => linesOf(text).filter((line) => SKIP.test(withoutStrings(line))).length;

// Líneas de `before` que faltan en `after`, contando repeticiones.
const missingFrom = (before, after) => {
  const left = [...after];
  return before.filter((line) => {
    const index = left.indexOf(line);
    if (index === -1) return true;
    left.splice(index, 1);
    return false;
  });
};

const git = (file, ...args) =>
  execFileSync("git", ["-C", path.dirname(file), ...args], {
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
    stdio: ["ignore", "pipe", "ignore"],
  });

let raw = "";
process.stdin.on("data", (d) => (raw += d));
process.stdin.on("end", () => {
  let file, committed, before, after;
  try {
    const input = JSON.parse(raw);
    file = input.tool_input.file_path;
    if (!CODE.test(file)) process.exit(0);
    const name = path.basename(file);
    if (!TEST_PATH.test(git(file, "rev-parse", "--show-prefix").trim() + name)) process.exit(0);
    committed = git(file, "show", `HEAD:./${name}`);
    // El contenido justo antes de esta edición evita repetir el aviso en las siguientes.
    const original = input.tool_response?.originalFile;
    before = typeof original === "string" ? original : committed;
    after = fs.readFileSync(file, "utf8");
  } catch {
    process.exit(0); // test nuevo, fuera de git o entrada inesperada: no hay con qué comparar
  }

  const lost = (text) => missingFrom(assertionsOf(committed), assertionsOf(text));
  const missing = missingFrom(lost(after), lost(before));
  const skipped = skipsOf(after) > Math.max(skipsOf(before), skipsOf(committed));
  if (!missing.length && !skipped) process.exit(0);

  const found = [
    ...missing.slice(0, 5).map((line) => `  - quitada o cambiada: ${line}`),
    ...(skipped ? ["  - ahora se salta algún test"] : []),
  ];
  process.stderr.write(
    `Esta edición afloja un test que ya existía (${file}):\n${found.join("\n")}\n` +
      "Si era para que pasara, deshazla y arregla el código. Si el requisito cambió o el test " +
      "estaba mal, sigue, pero declara el antes, el después y el motivo al cerrar («Tests honestos» de AGENTS.md).\n"
  );
  process.exit(2);
});
