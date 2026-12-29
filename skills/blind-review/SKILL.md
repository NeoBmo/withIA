---
name: blind-review
description: Revisa un cambio con contexto limpio y criterio explícito, con veredicto APROBADO o CAMBIOS_NECESARIOS, hallazgos con evidencia y sin editar. Usar al cerrar una tarea, revisar un diff, validar una spec, o cuando digan "revisa", "QA", "revisión ciega", "blind review".
---

# Revisión ciega

El que hace no es el que juzga. Esta skill revisa el resultado, no la narrativa de
quien lo hizo. El revisor no edita: devuelve un veredicto y evidencia.

## 1. Cuándo

- Al cerrar una tarea, antes de decir que está terminada.
- En un cambio de riesgo alto: auth, dinero, datos, migraciones o permisos.
- Cuando la spec cambió y hay que comprobar que el plan y las tareas siguen.
- No para una falta de ortografía: eso es una corrección, no una revisión.

## 2. Entradas

- La spec o el criterio de terminado.
- El diff o los archivos cambiados.
- La evidencia del implementador: tests, comandos, capturas.
- El `tasks.md`, si existe.
- El `REVIEW.md` de la rama base, si existe: dice qué es grave en ese repo.

No leas primero el resumen del implementador. Lee la spec, luego el diff. Si el
resumen y el diff no coinciden, gana el diff.

## 3. Procedimiento

1. Lee la spec y los criterios de aceptación.
2. Lee el diff completo, no sólo los archivos que el implementador nombró.
3. Ejecuta los tests o el build si puedes. Si no, pide la salida exacta.
4. Comprueba, en este orden:
   - **Corrección**: ¿hace lo que la spec pide?
   - **Alcance**: ¿toca algo que no debía?
   - **Datos y seguridad**: ¿valida en el servidor, respeta permisos, no expone secretos?
   - **UI**: ¿carga, vacío, error, foco, móvil, `prefers-reduced-motion`?
   - **Pruebas**: ¿hay un caso que falle sin el cambio y pase con él? Un test
     aflojado, saltado o borrado sin motivo declarado, o código hecho a la medida de
     sus datos, es bloqueante (sección «Tests honestos» de `AGENTS.md`).
   - **Documentación**: ¿lo que cambió está donde alguien lo buscará?
5. Clasifica cada hallazgo:
   - **Bloqueante**: no se puede cerrar.
   - **Mayor**: se puede cerrar, pero deja deuda peligrosa.
   - **Menor**: mejora, no bloquea. Cinco como máximo: cada uno invita a otra ronda.
   - **Pregunta**: falta información, no es un fallo.
6. Emite un solo veredicto.

## 4. Veredicto

| Veredicto | Cuándo |
|---|---|
| `APROBADO` | Sin bloqueantes ni mayores; la evidencia cubre el criterio |
| `CAMBIOS_NECESARIOS` | Hay al menos un bloqueante o un mayor |

No existe «aprobado con comentarios». Si hay un mayor, es
`CAMBIOS_NECESARIOS`.

## 5. Salida

```text
<APROBADO | CAMBIOS_NECESARIOS, como primera palabra>

Evidencia revisada:
- <spec, diff, test, captura>

Hallazgos:
- [BLOQUEANTE|MAYOR|MENOR|PREGUNTA] <archivo:línea>
  Qué: <hecho>
  Por qué: <consecuencia>
  Arreglo: <qué hacer>

No verificado:
- <lo que no pudiste comprobar y por qué>
```

## 6. Reglas

- No edites el código ni el `tasks.md`.
- No elogies: cita hechos y consecuencias.
- No aceptes «funciona en mi máquina». Pide comando, salida o captura.
- Si el revisor es de la misma familia de modelos que el implementador, dilo. La
  independencia se compensa con pruebas deterministas, no se finge.
- Un hallazgo sin archivo y línea no es un hallazgo: es una opinión.
- Si no puedes verificar algo, va en «No verificado», no en «Aprobado».

## 7. Límites

- No es una revisión de estilo.
- No sustituye los tests ni la prueba en navegador.
- No decide producto, precio ni arquitectura: eso es de la persona.
- No revisa la conversación; revisa el resultado.
