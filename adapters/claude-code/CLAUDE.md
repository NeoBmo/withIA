@AGENTS.md
@PROFILE.md

# Adaptador para Claude Code

## Modelos

| Rol | Quién | Modelo |
|---|---|---|
| Coordinador | sesión principal | Opus, esfuerzo alto |
| Explorar / borrador de plan | agentes nativos `Explore`, `Plan` | los suyos |
| Implementar una tarea delegada | `implementer` | Sonnet; Opus si el riesgo es alto |
| Revisar | `reviewer` | Sonnet; Opus en auth, dinero y migraciones |
| Documentar | `writer` | Sonnet |
| Peces dorados, lente «de afuera» de `council` | `goldfish` de OpenCode, si está instalado | Uno gratuito de otra familia |

`goldfish` sólo lee: escribe el plan en un archivo y, desde la carpeta del proyecto,
`opencode run --agent goldfish --standalone --file <plan> "Ataca el plan adjunto."`.
Tarda minutos: lánzalo en segundo plano. Si falla, usa un subagente de Claude y dilo.

El modelo se cambia en cada llamada a un subagente. Pide Opus al lanzar
`reviewer` en auth, dinero o migraciones, y al lanzar `implementer` si el riesgo
es alto: sin eso se quedan en Sonnet.

## Barreras

Los permisos y hooks de `settings.json` los aplica la herramienta, no el modelo,
aunque ninguna capa es total. Si bloquean algo, no los rodees: explica el bloqueo y
pregunta.
