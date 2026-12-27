---
name: delegate
description: Escribe un brief autocontenido para delegar una tarea a un subagente, con objetivo, contexto mínimo, archivos, límites, criterio de terminado, evidencia e intento. Usar al repartir trabajo, lanzar un subagente, o cuando digan "delega", "brief", "pásalo a un agente", "subagente".
---

# Delegar con un brief

Delegar no es repartir tareas. Es transferir una responsabilidad con un contrato.
Un subagente empieza sin la conversación: si el brief no se sostiene solo, el
agente inventa o vuelve a preguntar.

## 1. Cuándo

- Cualquier tarea que lances a un subagente.
- Una tarea que no cabe en una sesión.
- Una revisión o una investigación que necesita contexto limpio.
- No para un cambio trivial de un archivo: ahí basta la tarea.

## 2. El brief

| Parte | Qué responde | Ejemplo |
|---|---|---|
| Rol | Quién es y qué misión tiene | «Eres el implementer. Ejecuta una tarea y devuelve evidencia.» |
| Objetivo | Qué debe ser verdad al final | «El formulario rechaza un envío doble.» |
| Contexto | Qué necesita saber | Enlace a `CONTEXT.md`, spec y archivos |
| Archivos | Qué leer y qué tocar | «Lee `src/form.ts`; sólo edita ese archivo.» |
| Límites | Qué no puede hacer | «No cambies el contrato de la API.» |
| Terminado | Cómo se comprueba | «Test de envío doble en verde y captura a 375 px.» |
| Evidencia | Qué debe devolver | Comandos, salida, diff, captura |
| Intento | Cuántos van | `intento 1/3` y qué falló antes |
| Entrega | Cómo cierra | `HECHO` o `BLOQUEADO`, con lo que falta |

## 3. Plantilla

```text
Rol: <coordinator | planner | implementer | reviewer | writer | designer | goldfish>
Misión: <una frase>

Objetivo:
<Qué debe ser verdad al terminar.>

Contexto mínimo:
- <enlace a CONTEXT.md, spec o tasks>
- <archivo que debe leer>

Archivos:
- Lee: <rutas>
- Edita: <rutas>
- No toques: <rutas o contratos>

Límites:
- <permisos, estilo, dependencias, riesgo>

Criterio de terminado:
- <verificable por alguien que no estuvo en la conversación>

Evidencia que debes devolver:
- <comando y salida>
- <diff, captura o test>

Intento: <N/3>. Antes falló: <qué y por qué>.

Entrega:
- `HECHO`: <qué quedó y qué evidencia lo prueba>
- `BLOQUEADO`: <qué impide terminar y qué decisión necesitas>
```

## 4. Reglas

- Un brief, una tarea. Si hay dos, son dos briefs.
- No pegues la conversación entera: el brief es el contrato, no el historial.
- El contexto se enlaza, no se copia. Si algo no está escrito, escríbelo antes.
- El agente que implementa no valida su trabajo; el que revisa no edita.
- El contador de intentos es del coordinador. El implementador informa; no lo cambia.
- Si no puedes escribir el criterio de terminado, todavía no entiendes la tarea.
- Si el brief no cabe en una pantalla, probablemente estás delegando una decisión.

## 5. Evidencia

- El brief se entiende sin la conversación.
- El criterio de terminado se puede comprobar con un comando, un test o una captura.
- La entrega usa `HECHO` o `BLOQUEADO`, no «creo que sí».
- El intento y lo que falló antes están escritos.

## 6. Límites

- No sustituye la spec ni el plan.
- No es para decisiones de arquitectura, dinero o datos: esas las toma la persona.
- No es para un cambio de una línea sin lógica.
- No inventes contexto que no está en el repo o en el brief.
