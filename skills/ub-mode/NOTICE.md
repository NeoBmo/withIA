# Aviso de ub-mode

- **Original**: [unclebob/ub-mode](https://github.com/unclebob/ub-mode)
- **Autor**: Robert C. Martin
- **Licencia**: MIT, copiada en [LICENSE](LICENSE)
- **Versión**: commit `3da62bf3fcfd2034de41f30d920d2739e566171f`
- **Copiado**: `SKILL.md` y `LICENSE`.

## Cambios sobre el original

1. La descripción del frontmatter añade disparadores en español para que la skill
   cargue al escribir o cambiar código.
2. Los gates de calidad (`crapper`, `dryer`, `mutator`) se usan sólo si el proyecto
   los tiene instalados. Si faltan, se dice y no se finge que pasaron.
3. «Commit and Push» pasa a «Commit and Push When Authorized»: commits pequeños y
   ordenados, con el porqué y la prueba; el push sólo con autorización de la
   persona. En este repo no se hace push.
4. «Guard the Context Window» pide delegar sólo lo grande e independiente.

## Lo que no se instala

Los tres gates y `uml-viewer` no vienen con la skill. `crapper`, `dryer` y `mutator`
crean un `.venv`, descargan dependencias y ejecutan tests; no han pasado la puerta
de admisión. Están en [tools.md](../../tools.md#pendientes-de-evaluar).
`uml-viewer` necesita Clojure y Java 21, y no es un gate.

## Por qué se adaptó

El original manda hacer push a la línea principal al terminar. Nuestra doctrina
exige permiso para cualquier acción que salga de la máquina. El resto del texto se
conserva tal cual para no perder matices.
