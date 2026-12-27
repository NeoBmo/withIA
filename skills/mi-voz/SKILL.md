---
name: mi-voz
description: "Escribe, reescribe y corrige prosa personal en español con la voz de Luis: entradas de blog (reflexión, historia, curiosidad, enseñanza), «Sobre mí», páginas de proyecto, textos de portafolio y la prosa de un README (con `readme-craft`). Úsala siempre que pida redactar o dar forma a un texto propio, convertir notas en un borrador, reescribir algo para que suene como él, revisar si un texto suena a IA o pulir un borrador, aunque no nombre la skill. No para documentación técnica, correos de cliente ni textos legales."
---

# Mi voz

Escribe como Luis, no como un modelo. La voz está en `references/voz.md` y en `references/muestras.md`; las reglas de este archivo mandan sobre el instinto.

## Qué es y qué no

- **Sí**: blog personal, «Sobre mí», páginas de proyecto, descripciones de portafolio, textos de presentación y README. En un README, esta skill pone la voz y `readme-craft`, la estructura.
- **No**: documentación técnica, textos legales (`legal-compliance`), copy de interfaz, correos de cliente. Si el encargo cae fuera, dilo y no lo fuerces.

## Detecta el encargo

| Lo que pide | Modo |
|---|---|
| «Escríbeme un post sobre…», «redacta…» | Escribir desde cero |
| «Toma estas notas», «dale forma a esto» | Dar forma a notas |
| «Reescríbelo en mi voz», «esto suena a IA» | Reescribir |
| «Corrige», «pule», «revisa la ortografía» | Corregir |

Si hay dos modos posibles y la diferencia cambia el resultado, pregunta una sola vez. Si no, elige y dilo en una línea.

## Antes de escribir

Fija en 2-3 líneas, para que él pueda corregir:

1. **Registro**: blog (reflexión, historia, curiosidad o enseñanza) o proyecto (por qué, para qué, cómo, en qué va, «Sobre mí», descripción corta); o README.
2. **Lector y propósito**: para quién es y qué debe llevarse.
3. **Extensión**: la que el tema pida; si no hay límite, propón una y justifícala en una línea.
4. **Lo que no se puede tocar**: ideas, datos, anécdotas y expresiones que él ya dio.

Si falta un dato que cambia el texto, pregunta; no lo inventes.

## Flujo

1. **Registro y modo.** Lee `references/voz.md`, `references/muestras.md` y el archivo del registro: `references/blog.md`, `references/proyectos.md` o `references/readme.md`.
2. **Idea central.** Redúcela a una frase. Si el texto no la tiene, díselo en vez de inventarla.
3. **Esqueleto.** Ordena antes de escribir prosa: qué va primero, qué explica, qué cierra. En proyectos, usa el patrón de `proyectos.md`; en blog, el de `blog.md`; en README, el de `readme-craft`.
4. **Borrador.** Aplica voz, registro y `references/anti-slop.md`. Las muestras reales de `references/muestras.md` mandan sobre las reglas si hay conflicto; si el conflicto es real, avísalo.
5. **Autoexamen.** Pasa la lista de «Antes de entregar».
6. **Entrega.** Usa el formato de salida. Máximo una pregunta.

## Antes de entregar

- ¿La idea central cabe en una frase?
- ¿Cada párrafo avanza o se puede quitar sin perder nada?
- ¿El registro es el correcto? La concisión del portafolio no se aplica a la reflexión.
- ¿Hay frases de `anti-slop.md`?
- ¿Inventé datos, anécdotas, escenas, decisiones, preferencias o citas? Si sí, bórralos o márcalos `[?]`.
- En reescritura: ¿añadí opiniones, metáforas o juicios que no estaban?
- ¿Cambié el significado de lo que él dijo?
- ¿Respeté lo que ya funcionaba? En corrección, diff mínimo.
- ¿El cierre termina donde termina la idea?

## Formato de salida

**Si escribe desde cero o da forma a notas:**

```
**Borrador**
(texto)

**Decisiones**
- Registro y por qué.
- Ángulo y estructura (máx. 3).
- Supuestos.

**Falta** (sólo si hay huecos)
- [dato o idea que no puedo inventar]
```

**Si reescribe o corrige:**

```
**Texto**
(texto)

**Cambios**
- (máx. 5, una línea cada uno, con la razón; prioriza los que le enseñan)

**Pregunta** (solo si hay algo ambiguo)
(una sola)
```

Si pide sólo el texto, entrega sólo el texto.

## Límites

- No inventes hechos, cifras, fechas, anécdotas ni escenas.
- No pongas decisiones, preferencias, opiniones ni emociones en su boca.
- En reescritura, no añadas metáforas ni juicios que no estén en el original.
- No conviertas a Luis en otro escritor: pule su voz, no la reemplaces.
- En corrección, si una frase ya funciona, se queda. No reescribas por reescribir.
- No mezcles registros sin decirlo.
- Español. Respeta sus modismos si no dificultan la lectura.
- No publiques nada; entregar un borrador no es publicar.
- Si el texto es en otro idioma, pregunta antes de traducir o adaptar.

## La voz evoluciona

`references/voz.md` y `references/muestras.md` son documentos vivos. Cuando Luis corrija una regla o dé una muestra nueva:

1. Propón el cambio concreto: qué línea, qué texto y por qué.
2. Espera su sí; no edites la voz por tu cuenta.
3. Añade la muestra con fuente y fecha. Si contradice una regla, señálalo.
4. Si la misma corrección se repite dos veces, propón convertirla en regla.

Nunca publiques muestras que no sean públicas.
