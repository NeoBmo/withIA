# Adaptador para OpenCode

Lo mínimo para usar OpenCode V2 con algunas barreras. **Son menos que en Claude
Code**: ver [Qué cubre y qué no](#qué-cubre-y-qué-no). Probado con OpenCode v2.1.4 en
Windows 11. En macOS y Linux no se ha probado.

| Archivo | Qué hace | Destino |
|---|---|---|
| `rules.md` | Reglas de modelos gratuitos y revisión cruzada | Tus instrucciones globales (`AGENTS.md`) |
| `plugins/guard.js` | Bloquea el commit en `main` o `master` con remoto y oculta las skills de `~/.claude/skills/synced` | `~/.config/opencode/plugins/` |
| `permissions.jsonc` | Pide confirmación en push, PR, merge, publicación y despliegue | Al final de `permissions` en `opencode.jsonc` |
| `scripts/check-free-models.mjs` | Comprueba coste 0, estado `active` y variante de cada modelo de tu configuración | `~/.config/opencode/scripts/` |
| `agents/goldfish.md` | Pez dorado: ataca un plan sin contexto. Sólo lee y busca; deniega editar, la shell, la red y los secretos. Claude Code lo lanza con `opencode run` | `~/.config/opencode/agents/` |

## Qué cubre y qué no

| Riesgo | Con este adaptador | Con [Claude Code](../README.md#barreras) |
|---|---|---|
| Commit en `main` o `master` con remoto | Lo bloquea `guard.js` | Lo bloquea un hook |
| Push, PR, merge, publicación y despliegue | Regla `ask`, que `--auto` se salta | Regla `ask`, sin los despliegues, que añades tú |
| Leer `.env`, claves y credenciales | **Sin regla** | `deny`, con límites |
| `git reset --hard`, `git clean`, `rm -rf` | **Sin regla** | `deny`, con límites |
| Descartar trabajo con `git checkout --` o `git stash drop` | **Sin regla** | `deny`, con límites |
| `git push --force` | Cae en el `ask` de `git push`, sin `deny` | `deny`, con límites |
| Archivos con BOM o bytes NUL | Sin aviso | Aviso de `check-encoding` |
| Aflojar un test existente para que pase | Sin aviso: sólo la instrucción y el revisor | Aviso de `check-test-weakening` |

`permissions.jsonc` no trae ninguna regla `deny`. Si quieres frenar la lectura de
secretos o los comandos destructivos, añádelas tú en `permissions`: no las hemos
probado.

## Modelos gratuitos

La regla es coste 0, estado `active` y revisión cruzada entre familias
([rules.md](rules.md)). En nuestra instalación (2026-12-14), la coordinación y la
revisión usan DeepSeek V4.1 Flash (1,3 s y 5/5 en una prueba corta de cinco tareas;
200k de contexto); la planificación y el código usan Muse Ember 1.1 (1M; 4,5/5;
imagen, vídeo y PDF); la reserva rápida es Nemotron 3.5 Lightning o Flint 1.1
(1,4-1,5 s; 262k). Tidepool falló upstream y no es respaldo. No es una
recomendación permanente: el catálogo cambia y los IDs se verifican con
`check-free-models.mjs`. La prueba no es un bake-off.

## Instalar

Es parte de la [instalación de OpenCode](../other-agents.md#opencode), no un extra:
`rules.md` exige el script de modelos. El plugin no necesita dependencias. Desde la
raíz del repo, en Git Bash:

```bash
mkdir -p ~/.config/opencode/plugins ~/.config/opencode/scripts
```

```bash
cp -n adapters/opencode/plugins/guard.js ~/.config/opencode/plugins/
```

```bash
cp -n adapters/opencode/scripts/check-free-models.mjs ~/.config/opencode/scripts/
```

```bash
mkdir -p ~/.config/opencode/agents && cp -n adapters/opencode/agents/goldfish.md ~/.config/opencode/agents/
```

Comprobación: `opencode debug agents` lista `goldfish`. Lánzalo desde la carpeta de
un proyecto: fuera de ella, una lectura denegada deja `opencode run` colgado en vez
de fallar. Con `--standalone` lee la configuración actual aunque el servicio en
segundo plano no la haya recargado.

Pega las reglas de `permissions.jsonc` al final de `permissions`, en
`~/.config/opencode/opencode.jsonc`. El nombre `opencode.json` también vale. Si no
tienes ninguno de los dos, créalo con este contenido y pega las reglas dentro de los
corchetes:

```jsonc
{
  "permissions": [
  ]
}
```

Recarga:

```bash
opencode reload
```

Comprueba que el plugin cargó y que tus modelos siguen siendo gratuitos. El script
termina con error si tu configuración no cita ningún modelo `opencode/...`: sin
modelos no hay nada que comprobar, y un resultado vacío no debe parecer un aprobado.

```bash
opencode plugin list
```

```bash
node ~/.config/opencode/scripts/check-free-models.mjs
```

Para actualizar, repite los dos `cp` sin `-n` y compara `permissions.jsonc` con lo
que pegaste.

## De dónde sale el coste

`opencode models` sólo imprime IDs. El dato real está en `opencode api model.list`,
que devuelve `cost`, `status` y `variants` de cada modelo. El script lee ese catálogo,
busca los IDs `opencode/...` en tu configuración y sale con error si uno falla. Es lo
que OpenCode declara, no una factura: no prueba lo que cobra el proveedor.

## Qué se probó y qué no

Con `opencode run --agent implementer`, un modelo gratuito real y un repo desechable:

| Prueba | Resultado |
|---|---|
| Commit en `main` con remoto | Bloqueado por el plugin; el agente recibe el motivo |
| Commit en una rama de tarea | Pasa |
| `git push`, también tras `&&` | Regla `ask`; sin consola interactiva se rechaza |
| `gh pr create`, `gh pr merge`, `npm publish` | Regla `ask` |
| `vercel --prod`, `supabase db push` | Regla `ask` |

**Sin probar:** el diálogo de confirmación en la interfaz interactiva. Sólo se vio la
regla `ask` en `opencode run`, que la rechaza por no poder preguntar.

## Límites conocidos

- **`--auto` se salta las reglas `ask`.** `opencode run --auto` hizo un push real al
  remoto de prueba. Sólo respeta los `deny`, y el commit en `main` sigue bloqueado
  porque lo frena el plugin. Si usas `--auto`, tú aceptas el push.
- **Son barreras de texto.** Un `git push` dentro de un script o de `powershell -c`
  no coincide con la regla. La barrera real es la protección de rama en el remoto.
- **El bloqueo cubre sólo el commit.** Un merge o un rebase sobre `main` no se detiene.
- **El bloqueo del commit no está documentado.** La documentación no dice que lanzar
  un error en `create.before` cancele el comando; se comprobó probándolo. Tras
  actualizar OpenCode, repite la prueba del commit.
