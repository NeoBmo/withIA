<p align="center">
  <img src="assets/banner.svg" alt="Una biblioteca-aula llena de robots que representan distintas IA. Al frente, un profesor de camisa blanca sostiene un sello rojo junto a una pizarra que dice anti-slop code. La escena cambia de ilustración a pixel art y vuelve." width="100%">
</p>

# withIA

**La IA escribe. Yo decido qué significa terminado.**

Un agente de IA lee tus archivos, ejecuta comandos y escribe código por ti. withIA es
cómo trabajo yo con ellos: las reglas que les doy, los papeles que se reparten y lo que
no ha funcionado. No es un curso ni un producto. Es mi forma de trabajar, abierta para
que la copies, la discutas o la descartes.

## Por qué existe

Trabajo solo, de la idea a la revisión, y en ese trabajo la IA es amigo, maestro y
compañero. Pero tiene dos costumbres malas: da por terminado lo que nunca comprobó y
tiende a darte la razón.

Yo no quiero un «sí» cómodo. Quiero ver lo malo, lo mejorable y lo que está mal. Por
eso esto no es *vibe coding*: es delegar con método.

## Cómo se ve en la práctica

Un caso real de este repo. Una de las barreras, la que impide guardar cambios
directamente en la rama principal, daba una falsa alarma.

1. **Un agente la arregló.** La falsa alarma desapareció. Parecía terminado.
2. **Otro revisó sin saber cómo se había hecho.** Encontró que el arreglo había
   abierto un agujero: un comando peligroso que antes se bloqueaba ahora pasaba.
3. **Se eligió la solución más simple**: bloquear de más antes que dejar pasar algo.
4. **Se cerró con pruebas**: 57 casos y otra comprobación independiente
   ([`cff3bc3`](https://github.com/NeoBmo/withIA/commit/cff3bc3)).

El segundo agente vio lo que el primero daba por bueno. withIA es ese hábito, escrito.

## Cómo funciona

```mermaid
flowchart TD
    A[Entender] --> B[Planificar si aporta]
    B --> C[Actuar]
    C --> D[Comprobar con evidencia]
    D -->|pasa| F[Cerrar]
    D -->|falla| E[Ajustar]
    E -->|máximo 3 intentos| C
    E -->|3.er fallo| G[Parar y preguntarme]
```

Nadie valida su trabajo con su palabra. Yo decido lo crucial. La sesión principal del agente
coordina: afina el pedido, fija qué significa terminado y reparte. Un
[implementador](agents/implementer.md) hace una tarea acotada, un
[revisor](agents/reviewer.md) juzga un cambio que no escribió y un
[escritor](agents/writer.md) documenta lo que existe.

Cuatro ideas lo sostienen, y cada una responde a un problema:

- **La persona decide.** El agente ejecuta y comprueba, pero su «aprobado» no es un
  permiso. Del resultado respondo yo.
- **La evidencia decide.** Un modelo predice qué texto sigue, y puede sonar seguro
  estando equivocado. Nada se da por bueno sin una prueba, una revisión o una captura.
- **Una sola verdad.** Cada regla vive en un sitio. Dos copias acaban diciendo cosas
  distintas.
- **Los límites se bloquean, no se piden.** Una instrucción se olvida; un permiso
  denegado, no.

El método completo está en [core/AGENTS.md](core/AGENTS.md), escrito para que lo lea un
agente. Si una palabra no te suena, está en el [glosario](glossary.md).

## Pruébalo

| Si... | Empieza por |
|---|---|
| Usas ChatGPT u otro chat y no quieres instalar nada | [Un texto para copiar y pegar](copy-this-system.md#a-empieza-hoy-sin-instalar-nada) |
| Usas Claude Code | [El prompt que lo instala paso a paso](copy-this-system.md#b-instalar-en-claude-code) |
| Usas OpenCode, Codex u otro agente | [Otros agentes](adapters/other-agents.md) |
| Ya lo usas y cambiaste de computador | [Restaurarlo](copy-this-system.md#c-restaurar-en-otro-computador-mío): también es mi copia de seguridad |
| Eres nuevo en todo esto | [El glosario](glossary.md), en palabras llanas |

Para instalarlo necesitas [Git](https://git-scm.com/downloads),
[Node.js](https://nodejs.org/en/download) y un agente. Claude Code es de pago. OpenCode
se puede usar con modelos gratuitos, pero tiene
[menos barreras](adapters/other-agents.md#opencode). Codex y los demás no los he probado.

El primer paso es el mismo para todos:

```bash
git clone https://github.com/NeoBmo/withIA
```

> [!CAUTION]
> Instalarlo cambia la configuración global de tu agente, y algunos comandos
> sobrescriben lo que ya tengas. Haz una copia antes. En Claude Code, el prompt la hace
> por ti y está escrito cómo
> [volver atrás](adapters/README.md#desinstalar-o-volver-atrás).

## En qué va

A 2026-12-27 lo uso a diario en Windows 11, con OpenCode y Claude Code. Que yo sepa,
nadie más lo ha instalado, y falta probar la instalación desde cero:
[qué está probado y qué no](adapters/README.md#qué-está-probado).

No prometo que así se trabaje mejor o más rápido: no está medido, y los datos son de una
sola persona. Tampoco hay barreras absolutas. Cada una tiene límites, y
[están escritos](adapters/README.md#barreras).

## Mejóralo conmigo

Esto cambia cada vez que algo falla. Quisiera que algún día fuera una comunidad, donde
quien usa modelos de pago y quien usa modelos gratuitos o locales compartan lo que mejor
les funciona. Si ves algo mal o tienes una forma mejor, [cuéntamelo](CONTRIBUTING.md).

<details>
<summary><b>Qué hay en el repo</b></summary>

| Carpeta o archivo | Contenido |
|---|---|
| [core/](core/AGENTS.md) | El método y una plantilla para tu perfil |
| [agents/](agents/implementer.md) | `implementer`, `reviewer` y `writer` |
| [skills/](skills.md) | Instrucciones que el agente carga cuando hacen falta, con su catálogo |
| [adapters/](adapters/README.md) | Instalación y barreras para cada herramienta |
| [rules/](rules/frontend.md), [templates/](templates/verify/SKILL.md) | Reglas de interfaz y plantilla de verificación por proyecto |
| [scripts/](scripts/) | La comprobación del repo, la medición de tokens y los tests de las barreras |
| [assets/](assets/) | El banner: la ilustración la hice con Nano Banana, y [readme-craft](skills/readme-craft/SKILL.md) cuenta cómo se anima |
| Raíz | [copy-this-system.md](copy-this-system.md), [practices.md](practices.md), [glossary.md](glossary.md), [tools.md](tools.md), [tokens.md](tokens.md), [CONTRIBUTING.md](CONTRIBUTING.md), [REVIEW.md](REVIEW.md) y [LICENSE](LICENSE) |

</details>

<details>
<summary><b>Comandos</b></summary>

Ninguno instala dependencias. Basta Node.js, con Bash para el primero;
`slow-network.mjs` necesita además Chrome o Chromium.

| Comando | Qué hace |
|---|---|
| `bash scripts/check.sh` | Comprueba el repo entero: enlaces, skills, JSON, scripts y tests. Es lo mismo que ejecuta el CI |
| `node --test scripts/test-hook.test.js` | Prueba las barreras de Claude Code en repos temporales |
| `node scripts/measure-tokens.js` | Mide el consumo de tokens en tus transcripciones locales de Claude Code ([tokens.md](tokens.md)) |
| `node skills/slow-network-check/slow-network.mjs https://ejemplo.com/ --out ./slow-network-out` | Mide qué se ve y cuándo con red móvil lenta ([su skill](skills/slow-network-check/SKILL.md)) |
| `node skills/readme-craft/banner-loop.mjs --a assets/banner.webp --b assets/banner-pixel.png --size 1280x549 --title "withIA" --pixelated --out assets/banner.svg` | Vuelve a montar el banner ([su skill](skills/readme-craft/SKILL.md)) |

</details>

<details>
<summary><b>Lo mío y lo de otros</b></summary>

Nada nace de cero. El bucle y los papeles son conocimiento común, y varias ideas
coinciden con [Superpowers](https://github.com/obra/superpowers) o con las guías de
Anthropic: en [practices.md](practices.md) cuento qué tomé de uno de sus artículos y qué
no. Lo más propio es la admisión de herramientas con caducidad, separar el proceso del
perfil personal y llevar un registro público de lo no probado.

Las herramientas de terceros están en [tools.md](tools.md) y [skills.md](skills.md), con
autor y enlace. Recomiendo sólo las [admitidas](tools.md#admitidas).

</details>

<details>
<summary><b>In English</b></summary>

How a solo self-taught developer works with AI coding agents: evidence first, autonomy
with hard guardrails, one global setup. The content is in Spanish. Start with
[core/AGENTS.md](core/AGENTS.md).

</details>

---

[MIT](LICENSE); las herramientas de terceros enlazadas conservan su licencia, y los logos del banner son de sus dueños. Hecho por Luis Rodríguez · [neobmo.github.io](https://neobmo.github.io)
