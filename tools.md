# Herramientas

Qué usamos, qué no y por qué. Una lista de herramientas sólo dice qué añadir;
los bloques de rechazadas y diferidas dicen qué **no** añadir, y ahí está el
criterio.

**Ninguna herramienta de esta página es necesaria para el flujo.** El proceso
funciona con el agente, Git y los tests del proyecto. Lo demás es opcional y
nunca se instala por defecto. El inventario completo, con usos y valor de cada
pieza, está en [skills.md](skills.md).

Última revisión de la página: 2026-12-13. Los veredictos caducan a los 90 días,
porque las herramientas cambian rápido y un veredicto viejo puede ser falso. Cada
fila lleva su fecha en la columna `Caduca`; una fila sin fecha no tiene veredicto
vigente.

## Por qué hay una puerta de admisión

Cada semana sale un MCP, una skill o un plugin que promete multiplicar la
productividad. Instalarlos todos tiene un coste que no se ve en la demo:

- **Contexto**: la descripción de cada skill, agente o herramienta MCP entra en
  el contexto de *todas* las sesiones, aunque no se use.
- **Seguridad**: un MCP o un hook ejecuta código en tu máquina, con acceso a tus
  archivos.
- **Conflictos**: dos herramientas que interceptan lo mismo (contexto, memoria,
  lecturas) se pisan sin dar error visible.

Por eso toda herramienta externa pasa la puerta antes de instalarse. Los pasos,
los veredictos y la ficha viven en [skills/vet](skills/vet/SKILL.md).

Un ejemplo: [Agency Agents](https://github.com/msitarzewski/agency-agents) trae
cientos de subagentes. Instalarlos todos inflaría el contexto y empeoraría la elección
automática de agente. Admitimos 7, fijados a un commit y forzados a Sonnet, y los
retiramos el 2026-11-07: no se usó ninguno en los 14 días con datos, del 2026-10-24 al
2026-11-06. Es una ventana corta y ese 0 no prueba que no sirvan. La retirada se
sostiene porque cada descripción se paga en todas las sesiones, y volver a admitirlos
sólo pide repasar la puerta.

## Admitidas

Lo propio (agentes en [agents/](agents/), skills en [skills/](skills/)) no se
lista aquí: forma parte del repo. Esto es lo de terceros; casi todo se enlaza, y lo
que se copia lleva su licencia y su aviso. Cada fila da autor y licencia, y enlace
cuando hay un repo público que enlazar.

### MCP

| Herramienta | Autor y licencia | Para qué | Condiciones | Necesaria para el flujo | Caduca |
|---|---|---|---|---|---|
| [Engram](https://github.com/Gentleman-Programming/engram) | Gentleman-Programming, MIT | Memoria local entre sesiones, en SQLite + FTS5 | Versión fijada (3.4.0; actualizar obliga a repetir la revisión); sólo el perfil `agent`; sin sync en la nube | No. El mínimo portable es `MEMORY.md`; ver la sección Memoria de [core/AGENTS.md](core/AGENTS.md). Hoy casi no lo usamos | 2027-01-22 |
| [Playwright MCP](https://github.com/microsoft/playwright-mcp) | Microsoft, Apache-2.0 | Probar UI desde el agente: WebKit y Firefox, reduced-motion, uso desde terminal | Versión exacta, nunca `@latest` (`@playwright/mcp@0.0.84`); `--isolated` y `--headless`; `browser_run_code_unsafe` denegado en permisos | No. El navegador integrado cubre el uso básico | 2027-02-03 |

### Plugins

| Plugin | Autor y licencia | Para qué | Condiciones | Necesaria para el flujo | Caduca |
|---|---|---|---|---|---|
| [Headroom](https://github.com/petrovicistefan/claude-code-plugins/tree/main/headroom) | Stefan Petrovici, MIT | `/peek`: esquema de un archivo grande (log, JSON, CSV) para leer sólo lo necesario | En Windows se ejecuta con `py`. Su efecto no está medido. No confundir con Headroom de headroomlabs, diferido | No | 2027-01-26 |
| [frontend-design](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/frontend-design) | Anthropic, Apache-2.0 | Dirección estética, sólo markdown | La identidad visual del proyecto manda sobre la skill | No | 2027-01-26 |
| [Claude Code Setup](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/claude-code-setup) | Anthropic, Apache-2.0 | Auditoría de automatizaciones, de sólo lectura | Por proyecto; no se instala tal cual, se adapta | No | 2027-01-20 |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | nextlevelbuilder, MIT | Skill de diseño | Sólo la skill, nunca el plugin completo; piloto por proyecto. No es prioridad | No | 2027-02-03 |

### Skills de terceros

| Skill | Fuente | Para qué | Necesaria para el flujo | Caduca |
|---|---|---|---|---|
| `emil-design-eng`, `animate`, `animation-performance`, `mobile-native`, `review-animations` | [emilkowalski/skills](https://github.com/emilkowalski/skills), de Emil Kowalski (MIT) | Pulido de UI y animación. Sólo 5 de 17 (a 2026-11-06) | No | 2027-01-20 |
| `industrial-brutalist-ui` | [taste-skill-classics](https://github.com/Leonxlnx/taste-skill-classics), de Leonxlnx (MIT) | Un estilo visual con carácter, lejos del look "SaaS limpio" genérico. Sólo uno | No | 2027-01-20 |
| `systematic-debugging` | [obra/superpowers](https://github.com/obra/superpowers), de Jesse Vincent (MIT) | Encontrar la causa antes de proponer un arreglo | No; [core/AGENTS.md](core/AGENTS.md) ya pide buscar la causa antes de arreglar | 2027-02-03 |
| `ub-mode` | [unclebob/ub-mode](https://github.com/unclebob/ub-mode), de Robert C. Martin (MIT), commit `3da62bf` | Disciplina de código: TDD, causa raíz, tests de comportamiento, gates de CRAP, duplicación y mutación, y commits pequeños. Copiada y adaptada, con aviso | No; se solapa con `systematic-debugging` y con el bucle, pero aporta el cómo | 2027-03-13 |
| `security-audit` | [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill), de Cloudflare (MIT), commit `c1c8a8c1471069fb0e188eeaff69b8e8db6564a8` | Auditoría de seguridad defensiva, con cada hallazgo verificado por otro agente. Modo guía por defecto; la auditoría completa sólo si se pide, con perfil `quick` o acotada a un área. Copiada sin cambios, con su `LICENSE`, sin el instalador `npx skills`. En Windows sus validadores se niegan a leer archivos (falta `O_NOFOLLOW`): ahí sólo modo guía, o la auditoría completa en WSL | No | 2027-02-20 |
| Guías de [modern-web-guidance](https://github.com/GoogleChrome/modern-web-guidance) | Google Chrome: guías en CC-BY 4.0, código en Apache-2.0. Commit `64a6d708f5a43f2cd3fde5d4d7db3905ba1bdf65` | Las 210 guías de plataforma web, leídas en local por nuestra skill [modern-web](skills/modern-web/SKILL.md). Sin su skill original: ejecuta `npx -y modern-web-guidance@latest` en cada consulta y se declara obligatoria para todo HTML y CSS | No | 2027-02-20 |
| `app-store-compliance` | [mjmirza/app-store-compliance](https://github.com/mjmirza/app-store-compliance), de Mirza Iqbal, OpenRoots Agent License 2.3 (no open source; gratis para individuos), commit `ad37ccff` | Auditoría antes de enviar una app a App Store o Play: rechazos, privacidad, cuenta, compras y formulario de datos. Skill + comando + guard; el hook, sólo por proyecto. No se copia a withIA | No; se activa cuando exista una app móvil | 2027-03-13 |
| `unslop` | [heydamir/unslop](https://github.com/heydamir/unslop), de Damir Sokolovsky, CC BY 4.0, commit `896748a` | Quita el aspecto de UI generada por IA: dirección, espaciado, color, iconos, copy, tipos, detalles y movimiento. Sólo skill; el render y el vídeo no se probaron por falta de Playwright/ffmpeg | No; complementa el criterio de diseño | 2027-03-12 |
| `logo-design` | [kaankiziltug/logo-design-skill](https://github.com/kaankiziltug/logo-design-skill), de Kaan Kızıltuğ, MIT (la biblioteca SVG no: son marcas de sus dueños), commit `9e92d67` | Diseño de logo y marca: brief, conceptos, SVG, pruebas a 16 px, variantes y guía. 1.432 SVG de referencia local; nunca se copian a un repo público | No; se activa por proyecto de identidad | 2027-03-12 |

`app-store-compliance`, `unslop` y `logo-design` entraron el 2026-12-12/13. Se
enlazan, no se copian: `app-store-compliance` no es open source; `logo-design`
incluye una biblioteca de marcas que no se redistribuye; `unslop` es CC BY 4.0 y
conserva su aviso.

`ub-mode` se copió el 2026-12-13 con su `LICENSE` y un
[aviso](skills/ub-mode/NOTICE.md) que enumera los tres cambios. Los gates de calidad
no se instalan: `crapper`, `dryer` y `mutator` crean un `.venv`, descargan
dependencias y ejecutan tests; quedan en
[Pendientes de evaluar](#pendientes-de-evaluar). `uml-viewer` necesita Clojure y Java
21 y queda fuera del flujo.

Instalación de `security-audit` en el commit fijado, en Git Bash:

```bash
curl -sL https://codeload.github.com/cloudflare/security-audit-skill/tar.gz/c1c8a8c1471069fb0e188eeaff69b8e8db6564a8 | tar -xz -C ~/.claude/skills --strip-components=2 security-audit-skill-c1c8a8c1471069fb0e188eeaff69b8e8db6564a8/skills/security-audit
curl -sL https://raw.githubusercontent.com/cloudflare/security-audit-skill/c1c8a8c1471069fb0e188eeaff69b8e8db6564a8/LICENSE -o ~/.claude/skills/security-audit/LICENSE
```

Las guías se instalan como dice [modern-web](skills/modern-web/SKILL.md). Para
actualizar cualquiera de las dos, se repasa la puerta revisando el diff entre el
commit fijado y el nuevo.

### CLI

| Herramienta | Autor y licencia | Condiciones | Necesaria para el flujo | Caduca |
|---|---|---|---|---|
| [PowerShell 7](https://github.com/PowerShell/PowerShell) | Microsoft, MIT | Versión fijada (7.6.9); telemetría desactivada con `POWERSHELL_TELEMETRY_OPTOUT=1` antes de abrir `pwsh`; convive con 5.1, que sigue siendo la referencia de los comandos. Lo que dice de su telemetría sale de la documentación oficial, no del código | No | 2027-02-01 |

## Sin evaluar

**No las recomendamos.** Las tenemos a mano o llegan configuradas, pero no han
pasado la puerta, y eso incumple nuestra propia regla. Que aparezcan aquí no es
un aval.

| Herramienta | Tipo | Dónde está | Qué falta |
|---|---|---|---|
| Context7 | MCP | Configurado en OpenCode y conectado en Claude Code | Pasar la puerta |
| GitHub MCP | MCP | Configurado en OpenCode, con lecturas permitidas y escrituras denegadas | Pesar el solape con `gh` CLI |
| Chrome DevTools MCP | MCP | Configurado en OpenCode | Pasar la puerta; se solapa con Playwright |
| web-validator | MCP | Configurado en OpenCode, para SEO y schema | Revisar su procedencia |
| Notion | MCP | Parte de nuestra configuración privada, no del flujo publicable | Pasar la puerta si alguien quiere adoptarlo |
| ralph-loop | Plugin | Activo por sincronización, sin usos | Pasar la puerta o apagarlo: [skills.md](skills.md) propone retirarlo |
| engineering | Plugin | Activo por sincronización, sin usos | Pasar la puerta. Cada plugin añade descripciones al contexto, justo lo que queremos controlar |
| data, design, productivity, marketing, small-business, cowork-plugin-management | Plugins | Sincronizados y desactivados el 2026-11-07 | Pasar la puerta antes de reactivarlos |
| web-design-guidelines (Vercel) | Skill | Instalada | Pasar la puerta |
| find-skills | Skill | Instalada en OpenCode | Pasar la puerta |
| `grilling` ([mattpocock/skills](https://github.com/mattpocock/skills), de Matt Pocock, MIT) | Skill | Instalada, en `skills/productivity/grilling` del repo de origen | Pasar la puerta: no consta su revisión |

## Fallos reales

Antes de crear skills miramos qué falla de verdad. El 2026-11-07 revisamos commits de
arreglo y 14 días de conversaciones, y salieron **88 casos**: 60 de git, 18 de
correcciones humanas y 10 errores admitidos por el modelo. Las skills tocan unos 14.
Casi todo lo demás lo cubren `reviewer`, reglas, hooks y CI, o no lo arregla una skill.

| Tema | Casos | Qué hicimos |
|---|---|---|
| Datos y validación de servidor | 13 (9 de validación, 4 de concurrencia) | [hardening-server-writes](skills/hardening-server-writes/SKILL.md) |
| Reglas de negocio | 9 | Nada aquí: van en los tests de cada proyecto |
| Integración de ramas paralelas | 7 | No es una skill: pide hook o CI |
| Estado de UI y formularios | 6 | [rules/frontend.md](rules/frontend.md) |
| Accesibilidad | 6 (3 de contraste, 3 de semántica y foco) | [web-quality-gate](skills/web-quality-gate/SKILL.md) y la misma regla |
| CI y e2e | 6 | Documentación de cada proyecto |
| Afirmaciones del modelo sin comprobar | 5 | Sin skill: la tabla de evidencia de `implementer` |
| Responsive y móvil | 4 | La misma puerta, [mobile-native](https://github.com/emilkowalski/skills) y la receta [verify](templates/verify/SKILL.md) |

Los temas de la tabla son los principales y no suman 88. Otros, como comandos
fallidos en Windows o contexto perdido entre sesiones, quedan fuera.

Hay que leerlo con cuidado:

- **Sesgo fuerte.** 338 de los 486 commits, y la mayoría de los arreglos, vienen de un
  solo repo de backend. Los 13 casos de servidor salen de ahí. Los repos de frontend
  arreglan sin etiquetar, así que el front está subcontado.
- **Clasificación ligera.** Se hizo una sola vez, a mano y leyendo el asunto de cada
  commit, sin abrir el diff. Un caso es un asunto, no una causa raíz comprobada.
- **Es una pista, no una prueba.** Los conteos justifican probar una pieza, no
  crearla. Por eso [hardening-server-writes](skills.md#prueba-de-hardening-server-writes)
  pasó una prueba con y sin ella, que no ganó en su criterio principal.

## Rechazadas

| Herramienta | Motivo | Caduca |
|---|---|---|
| [TokenRouter](https://www.tokenrouter.com/) | Gateway de pago: los prompts pasan por un tercero y no encontramos términos ni política de privacidad | 2027-01-20 |
| [Claude-Mem](https://github.com/thedotmack/claude-mem) | Se solapa con Engram. Además necesita un worker persistente, usa un observador de pago tras 30 días e incluye telemetría (`posthog-node`) | 2027-01-20 |
| [Agency Agents](https://github.com/msitarzewski/agency-agents), los 7 que admitimos | Retirados el 2026-11-07: 0 usos en 14 días, una ventana corta. Si los enlazas: el `model: sonnet` era un añadido nuestro, y `agency-reality-checker` y `agency-evidence-collector` citan un script que no existe en su repo | 2027-02-05 |
| [Superpowers](https://github.com/obra/superpowers) (como plugin global) | No por seguridad, sino porque inyecta en cada sesión un segundo proceso obligatorio que compite con el nuestro. Su coste está en [tokens.md](tokens.md). De él enlazamos `systematic-debugging`, con atribución | 2027-02-03 |

## Diferidas

| Herramienta | Por qué espera | Qué lo desbloquearía | Caduca |
|---|---|---|---|
| [Headroom (headroomlabs)](https://github.com/headroomlabs-ai/headroom) | Intercepta prompts y respuestas, telemetría activa por defecto y puede reescribir `AGENTS.md` | Un piloto en un proyecto, con telemetría desactivada | 2027-01-20 |
| [Graphify](https://github.com/Graphify-Labs/graphify) | El análisis semántico necesita API keys de pago | Un repo grande donde grep y Explore se queden cortos; sólo modo offline | 2027-01-20 |
| [Addy Osmani agent-skills](https://github.com/addyosmani/agent-skills) | 25 skills con mucho contexto que pueden contradecir nuestro proceso | Elegir 2 o 3 por proyecto tras revisar conflictos | 2027-01-20 |
| Task Observer | Escribe sus propias observaciones; aún tenemos pocas skills | Que crezca la biblioteca de skills | 2027-01-20 |
| Firecrawl (conector) | Cada URL sale a un tercero y no podemos leer el código del servidor | Sólo cuando `WebFetch` falle, nunca con URLs privadas | 2027-01-26 |
| [21st MCP](https://github.com/21st-dev/magic-mcp) | El servidor no se puede leer y la puerta lo exige. Cada búsqueda sale a un tercero, y el código de su biblioteca comunitaria entra en el proyecto con sus dependencias: riesgo de cadena de suministro y de prompt injection | Sólo por proyecto, sin `generate`, con versión fijada y revisando cada componente y sus dependencias antes de añadirlo | 2027-02-03 |

## Sólo como principio

| Herramienta | Con qué nos quedamos | Caduca |
|---|---|---|
| [Ponytail](https://github.com/dietrichgebert/ponytail) | La idea, escrita en nuestras reglas. El plugin inyecta reglas en cada turno y gasta tokens | 2027-01-20 |
| [Agent Reach](https://github.com/Panniantong/agent-reach) (v1.6.1, commit `a8ab1e9`) | Usar primero las herramientas propias, distinguir un fragmento del texto completo y parar ante un captcha o un límite en vez de reintentar. No se instala: navega con [CloakBrowser](https://github.com/CloakHQ/CloakBrowser), que se presenta como un Chromium que pasa todas las pruebas de detección de bots y cuyo binario tiene licencia propia, con todos los derechos reservados; y copia, en lectura, las cookies del sitio pedido desde tu navegador a uno propio. Lo que cubre ya lo hacen la búsqueda y la lectura web del agente, el navegador integrado y `gh` | 2027-02-20 |
| [CLI-Anything](https://github.com/HKUDS/CLI-Anything) (commit `34f5195`), de HKUDS, Apache-2.0 | Dar al agente el CLI nativo de cada programa con salida estructurada (`soffice --headless`, `gimp -b`, `ffmpeg`), que ya se llama con la shell. No se instala: `cli-hub` envía telemetría a PostHog por defecto (se apaga con `CLI_HUB_NO_ANALYTICS=1`) y descarga de un registro remoto, sin versión fija, comandos de instalación que ejecuta con `shell=True` cuando llevan pipes o `&&`, alguno con `curl … \| bash`. Su meta-skill manda a leer un catálogo alojado fuera del repo, y el plugin trae rutas fijas de Linux | 2027-02-22 |
| [ECC](https://github.com/affaan-m/ECC) (commit `4adeee6`), de affaan-m, MIT | Seis ideas, escritas en [core/AGENTS.md](core/AGENTS.md), en el adaptador de Claude Code y en `vet`: nombrar quién llama a un archivo antes de editarlo, el último intento con la capacidad más alta, un traspaso con qué funcionó, qué falló y qué falta, proponer memoria tras una corrección repetida, preguntar antes de editar la configuración de linters y buscar texto oculto al admitir herramientas. No se instala: 72 agentes, 328 skills y 28 hooks que ejecutan código en cada llamada, y uno de ellos guarda en disco la entrada y la salida de cada herramienta | 2027-02-22 |
| [founder-skill](https://github.com/Jakeschincariol/founder-skill) (commit `fd9385b`) | Que una lente resume un marco publicado y nunca habla como la persona real, escrito en [council](skills/council/SKILL.md). Sus scripts son Python de la librería estándar, sin red. No se instala: un solo commit sin historial, llama a `python3`, que en Windows suele no existir, y su panel lanza 100 subagentes que simulan compradores, lo que parece evidencia de demanda y no lo es. Sus cálculos de unit economics y precios Van Westendorp quedan a mano para cuando un proyecto fije precios | 2027-02-20 |

## Pendientes de evaluar

| Herramienta | Qué hace | Dudas antes de admitirla |
|---|---|---|
| [context-mode](https://github.com/mksglu/context-mode) | Guarda la salida de las herramientas en SQLite con búsqueda FTS5 para que no llene el contexto. Local, sin telemetría, compatible con Claude Code y OpenCode | Es Elastic License 2.0 (ELv2), de Mert Koseoglu: código disponible, no abierto. ¿Choca con Engram (memoria) y Headroom (lectura de archivos grandes)? Sus hooks interceptan las mismas llamadas |
| [crapper](https://github.com/unclebob/crapper), [dryer](https://github.com/unclebob/dryer), [mutator](https://github.com/unclebob/mutator) | Gates de CRAP (<10), duplicación (≥0.8) y mutación; detectan complejidad, copia y tests que no matan mutantes. Crean `.venv` e instalan dependencias | Leer su código, probarlos en Windows con `py` y un proyecto real, y decidir si el mantenimiento compensa. No se instalan por defecto |
