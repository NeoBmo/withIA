# Prácticas: qué tomé de Anthropic y qué no

El 16 de diciembre de 2026 Anthropic publicó
[Rethinking Claude Code best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/),
de Lydia Hallie. La idea que más me sirvió: los modelos nuevos necesitan menos órdenes y
más comprobaciones. Una regla escrita depende de que el modelo la siga; una
comprobación, no.

Esta página dice qué adopté, qué dejé fuera y qué sirve si usas otra IA. El detalle vive
en los archivos enlazados.

A 2026-12-29 este repo es el primero con sus comprobaciones: [check.sh](scripts/check.sh),
un [CI](.github/workflows/ci.yml) que lo ejecuta y [REVIEW.md](REVIEW.md). No lleva skill
`verify` porque no hay app que arrancar. **Ningún proyecto con app las tiene todavía** y
no he medido si mejoran el resultado.

## Para cualquier agente

| Práctica | Cómo quedó aquí |
|---|---|
| Escribe sólo lo que el código no dice, con su porqué | [discover](skills/discover/SKILL.md) propone un documento de unas 30 líneas, sin mapa de carpetas |
| Un comando que lo comprueba todo | `scripts/check.sh` en cada repo: rápido y desde un clon limpio |
| Arranca la app y pruébala como una persona | Skill `verify` por proyecto, con su [plantilla](templates/verify/SKILL.md) |
| El CI ejecuta ese mismo comando | En cada PR, sin secretos de despliegue |
| Di qué es grave en tu repo | Un `REVIEW.md` corto, que lee el [revisor](agents/reviewer.md) |
| Una sola ronda de revisión | Se arregla lo grave; los detalles, cinco como máximo, se cuentan y no se arreglan |

Las reglas comunes están en
[Comprobaciones del proyecto](core/AGENTS.md#comprobaciones-del-proyecto).

## Sólo en Claude Code

| Práctica | Cómo quedó aquí |
|---|---|
| Deniega lo que no se puede deshacer | [settings.json](adapters/claude-code/settings.json) bloquea descartar trabajo sin commit y el push forzado |
| Dile al modo automático en qué confías | Lo hace cada persona con `/auto-mode-setup`, porque amplía permisos |
| Un hook `Stop` que ejecuta el check al terminar | Sólo compensa en sesiones en la nube; `discover` lo propone en ese caso |

Los demás agentes tienen sus propios permisos, con otra sintaxis. El adaptador de
OpenCode cuenta [qué cubre y qué no](adapters/opencode/README.md#qué-cubre-y-qué-no).

## Lo que no adopté

- **Sandbox:** no existe en Windows nativo, que es donde trabajo.
- **Bloquear la fusión de PR:** aquí pregunta. Trabajo solo y a veces le pido al agente
  que fusione.
- **Bloquear `git restore`:** también pregunta, porque con `--staged` es inofensivo.
- **Aprobación obligatoria con CODEOWNERS:** nadie puede aprobar su propio PR, y aquí no
  hay otra persona.
