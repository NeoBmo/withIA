---
name: context-ledger
description: Mantiene el contexto vivo de un proyecto con estado, decisiones y siguiente tarea, para que cualquier agente sepa qué se hace y qué toca. Usar al empezar o cerrar una sesión, al retomar un proyecto, o cuando digan "contexto", "dónde vamos", "qué toca", "context ledger".
---

# Contexto vivo

Esta skill mantiene el estado compartido del proyecto. No sustituye la spec ni el
`tasks.md`: los enlaza y resume lo que un agente nuevo necesita para no improvisar.

## 1. Dónde vive

- Si el proyecto ya tiene un sistema de planificación, escribe ahí y en su formato.
- Si no, crea `CONTEXT.md` en la raíz. Si el proyecto usa `docs/`, usa
  `docs/CONTEXT.md`.
- Si el proyecto es pequeño y no tiene docs, `CONTEXT.md` en la raíz basta.

## 2. Qué guarda

| Sección | Responde | Límite |
|---|---|---|
| Norte | Por qué existe y qué significa terminado | 3-5 líneas |
| Estado | Qué está hecho, en curso, bloqueado y siguiente | Una lista corta |
| Decisiones | Qué se decidió, cuándo y por qué | Fecha, motivo y alternativa descartada |
| Hilos abiertos | Qué falta decidir o probar | Preguntas concretas |
| Siguiente tarea | Una sola tarea con criterio y evidencia | No es un roadmap |
| Glosario | Sólo términos que cambian la ejecución | 5-10 entradas |

Plantilla:

```markdown
# Contexto: <proyecto>

Actualizado: YYYY-MM-DD
Fuentes: <spec>, <tasks>, <repo>

## Norte
<Por qué existe. Qué es y qué no es.>

## Estado
- Hecho:
- En curso:
- Bloqueado:
- Siguiente:

## Decisiones
| Fecha | Decisión | Por qué | Descartado |
|---|---|---|---|

## Hilos abiertos
- [ ] <Pregunta o riesgo>

## Siguiente tarea
<Una tarea. Criterio de terminado. Evidencia que la prueba.>

## Glosario
- <Término>: <definición que cambia la ejecución>
```

## 3. Cómo se actualiza

1. **Al empezar**: lee el norte, el estado y la siguiente tarea. Verifica el estado
   contra el repo (`git status`, tests, `tasks.md`). Si el contexto tiene más de una
   semana o el código cambió, no lo des por bueno.
2. **Al delegar**: entrega sólo el corte que la tarea necesita. El implementador no
   necesita la línea de tiempo completa; el revisor sí necesita la spec y el diff.
3. **Al cerrar**: actualiza estado, decisiones, hilos y siguiente tarea. Anota lo que
   falló y lo que se descartó. La sesión siguiente no reconstruye: continúa.

## 4. Reglas

- Un hecho vive en un solo sitio. Si está en la spec, se enlaza; no se copia.
- El contexto se actualiza al cerrar, no al empezar.
- La siguiente tarea es una, no una lista.
- Una decisión sin motivo no es una decisión: es una costumbre.
- Si el archivo pasa de 120 líneas, mueve el detalle a `docs/` y deja el enlace.
- Lo que se descartó también se escribe: evita volver a discutirlo.

## 5. Evidencia

- `CONTEXT.md` existe y tiene fecha.
- La siguiente tarea se puede comprobar por alguien que no estuvo en la sesión.
- No hay contradicciones entre el estado y el repo.
- Un agente nuevo puede leer el norte, el estado y la tarea, y empezar sin preguntar.

## 6. Límites

- No es un diario ni un changelog.
- No sustituye la spec, el plan ni `tasks.md`.
- No guarda secretos, rutas privadas ni datos personales.
- Si el proyecto tiene su propio sistema, no crees un segundo.
