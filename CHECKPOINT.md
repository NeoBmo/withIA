# Checkpoint de la base

> **Nota 2026-12-14:** esta instantánea es histórica. El estado vivo está en
> [README.md](README.md) y en [Qué está probado](adapters/README.md#qué-está-probado).

Instantánea revisada el **2026-12-11** sobre el commit `667c369` de la rama
`docs/pillars`. No es doctrina: fija qué hay, qué se probó y qué falta antes de
añadir cualidades nuevas. Cuando algo cambie, se sustituye; no crece por
acumulación.

## Qué queda congelado

| Pieza | Dónde | Estado |
|---|---|---|
| Doctrina | [core/AGENTS.md](core/AGENTS.md) | 4 pilares, bucle de 5 pasos, puertas y normas |
| Presentación | [README.md](README.md), [copy-this-system.md](copy-this-system.md) | Alineadas con la doctrina |
| Agentes | [agents/](agents/) | `implementer`, `reviewer`, `writer` |
| Skills | [skills/](skills/) | 11 skills; inventario en [skills.md](skills.md) |
| Reglas | [rules/frontend.md](rules/frontend.md) | Reglas de frontend |
| Hook | [scripts/](scripts/) | Probado: 35/35 |
| Adaptador Claude Code | [adapters/](adapters/) | Parcial; instalación limpia sin probar |
| Adaptador OpenCode | [adapters/opencode/](adapters/opencode/) | Casos de `opencode run` probados; diálogo interactivo sin probar |
| Admisión de herramientas | [tools.md](tools.md) | Criterios y veredictos |

## Verificado

- `node --test scripts/test-hook.test.js`: **35/35**, sin fallos.
- La doctrina pasó revisión cruzada con `mimo-v2.6-flash-free` (familia distinta
  a la del implementador): **APROBADO**. Los 11 hallazgos de la primera revisión
  se corrigieron antes del commit `667c369`.
- En nuestra instalación diaria, el `guard.js` en uso coincide con el del repo;
  sólo cambia el fin de línea.
- El `goldfish.md` publicado es el mismo que usamos.
- Los casos de `opencode run` del
  [adaptador](adapters/opencode/README.md#qué-se-probó-y-qué-no) están probados:
  commit en `main` bloqueado, rama de tarea permitida y `ask` en push, PR, merge,
  publicación y despliegue.

## Deuda conocida

1. **Rama apilada.** `docs/pillars` está sobre `feat/ecc-ideas`. Un PR directo
   contra `main` arrastraría 5 commits ajenos. `main` está 2 commits por detrás
   de `origin/main`.
2. **Instalación limpia sin probar.** Nadie ha instalado el sistema desde un
   clon limpio con cuenta y modelo reales.
3. **Adaptador OpenCode mínimo.** El adaptador público no incluye reglas `deny`
   para secretos ni comandos destructivos; su README lo dice. Tampoco reproduce
   los 8 agentes, los MCP ni el routing de nuestra instalación. "Restaurar desde
   aquí" cubre la doctrina y el adaptador mínimo, no la instalación completa.
4. **Adaptador Claude Code parcial.** Faltan las cinco comprobaciones seguidas en
   sesión interactiva y la instalación desde cero.
5. **Higiene del repo.** `.claude/launch.json` está sin seguimiento. No hay
   `docs/` ni `MEMORY.md`; el estado vive en la raíz y en la instalación.

## Siguiente

1. Decidir la rama: rebasar `docs/pillars` sobre `origin/main` o fusionar
   `feat/ecc-ideas` antes de abrir el PR. No abrir un PR apilado.
2. Probar la instalación desde un clon limpio.
3. Decidir si el adaptador OpenCode público debe incluir los `deny` y el routing
   de la instalación viva, o quedarse como mínimo documentado.
4. Repetir las cinco comprobaciones del adaptador Claude Code en una sesión
   interactiva.
5. Limpiar `.claude/launch.json` (ignorar o borrar) cuando se decida.

## Revisión de este documento

- Fecha: 2026-12-11.
- Base: `667c369`.
- Pendiente de revisión independiente: es un resumen de evidencia ejecutada. El
  tag `checkpoint-2026-12-11` marca el commit que contiene este documento.
