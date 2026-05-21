---
name: Slate & Violet Minimalist
colors:
  surface: "#0b1326"
  surface-dim: "#0b1326"
  surface-bright: "#31394d"
  surface-container-lowest: "#060e20"
  surface-container-low: "#131b2e"
  surface-container: "#171f33"
  surface-container-high: "#222a3d"
  surface-container-highest: "#2d3449"
  on-surface: "#dae2fd"
  on-surface-variant: "#c5c6cb"
  inverse-surface: "#dae2fd"
  inverse-on-surface: "#283044"
  outline: "#8e9195"
  outline-variant: "#44474a"
  surface-tint: "#c1c7cf"
  primary: "#ffffff"
  on-primary: "#2b3137"
  primary-container: "#dde3eb"
  on-primary-container: "#5f656c"
  inverse-primary: "#595f66"
  secondary: "#b9c8de"
  on-secondary: "#233143"
  secondary-container: "#39485a"
  on-secondary-container: "#a7b6cc"
  tertiary: "#B18AFF"
  on-tertiary: "#180047"
  tertiary-container: "#EEE6FF"
  on-tertiary-container: "#3600A3"
  error: "#ffb4ab"
  on-error: "#690005"
  error-container: "#93000a"
  on-error-container: "#ffdad6"
  primary-fixed: "#dde3eb"
  primary-fixed-dim: "#c1c7cf"
  on-primary-fixed: "#161c22"
  on-primary-fixed-variant: "#41474e"
  secondary-fixed: "#d4e4fa"
  secondary-fixed-dim: "#b9c8de"
  on-secondary-fixed: "#0d1c2d"
  on-secondary-fixed-variant: "#39485a"
  tertiary-fixed: "#EEE6FF"
  tertiary-fixed-dim: "#CFB8FF"
  on-tertiary-fixed: "#08001A"
  on-tertiary-fixed-variant: "#3600A3"
  background: "#0b1326"
  on-background: "#dae2fd"
  surface-variant: "#2d3449"
typography:
  display:
    fontFamily: Inter
    fontSize: 80px
    fontWeight: "700"
    lineHeight: "1.1"
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: "600"
    lineHeight: "1.2"
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: "600"
    lineHeight: "1.2"
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: "600"
    lineHeight: "1.3"
  body-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: "400"
    lineHeight: "1.6"
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: "400"
    lineHeight: "1.6"
  label-md:
    fontFamily: Fira Sans
    fontSize: 14px
    fontWeight: "400"
    lineHeight: "1.5"
    letterSpacing: 0.1em
  code:
    fontFamily: Fira Sans
    fontSize: 13px
    fontWeight: "400"
    lineHeight: "1.5"
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  xs: 0.5rem
  sm: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 4rem
  2xl: 8rem
  gutter: 24px
  margin-mobile: 24px
  margin-desktop: 100px
  max-width: 1600px
---

## Marca y estilo

Este sistema de diseno esta creado para portfolios de desarrolladores de alto
rendimiento y productos SaaS tecnicos. Prioriza la claridad, la legibilidad y
una estetica sofisticada en modo oscuro. El estilo se inspira fuertemente en el
minimalismo con un matiz modern-tech, utilizando un fondo neutro profundo tipo
pizarra contrastado con blancos apagados de alta claridad y acentos violetas
vibrantes.

La respuesta emocional buscada es de competencia profesional, dominio tecnico y
calma enfocada. Esto se logra mediante un uso generoso del espacio en blanco,
una paleta de colores comedida y transiciones interactivas sutiles que
recompensan la exploracion sin distraer del contenido.

## Colores

La paleta gira hacia una base sofisticada de pizarra fria. Esto crea un entorno
de baja fatiga visual donde los elementos principales en gris claro ofrecen
maxima legibilidad sobre el fondo oscuro.

- **Primario (`#e2e8f0`)**: blanco pizarra brillante para texto principal y acciones.
- **Secundario (`#94a3b8`)**: gris azulado atenuado para UI secundaria.
- **Terciario (`#B18AFF`)**: acento violeta para foco, hover y resaltados.
- **Neutral (`#0f172a`)**: lienzo global, profundo y profesional.
- **Variantes de superficie**: usar derivaciones mas claras del neutral para
  tarjetas y divisores, evitando sombras pesadas.

## Tipografia

El sistema utiliza **Inter** para toda la comunicacion primaria debido a su alta
legibilidad y construccion geometrica moderna. **Fira Sans** se introduce para
etiquetas y elementos de estilo code para aportar una sensacion tecnica que
diferencie datos o microcopys del texto narrativo.

Los titulares deben usar un espaciado de letra ajustado para sentirse
contundentes. El texto de cuerpo requiere una altura de linea generosa de 1.6
para mantener la legibilidad sobre el fondo oscuro. El estilo `label-md` en
mayusculas debe reservarse para encabezados pequenos y categorias.

## Diseno y espaciado

Este sistema emplea una filosofia de grid fijo para pantallas grandes y un
modelo fluido para vistas pequenas.

- **Desktop**: grid de 12 columnas, ancho maximo de 1600px y margenes de 100px.
- **Tablet**: grid de 8 columnas con margenes de 40px.
- **Mobile**: grid de 4 columnas con margenes de 24px.

El ritmo vertical se basa en una base de 4px. Los componentes deberian usar
generalmente `xl` (4rem) o `2xl` (8rem) entre secciones principales para
reforzar la estetica minimalista.

## Elevacion y profundidad

La profundidad se transmite mediante capas tonales en lugar de sombras
tradicionales. Debido a que el fondo es oscuro, se prefieren sutiles variaciones
de luminosidad.

- **Nivel 0 (Base)**: la base neutral mas oscura (`#0f172a`).
- **Nivel 1 (Tarjetas / Superficie)**: una variante ligeramente mas clara para
  elementos por encima de la base.
- **Interacciones**: al pasar el cursor sobre un elemento de nivel 1, debe
  elevarse levemente y aclarar un poco su fondo.
- **Contornos**: usar bordes solidos de 1px con el color secundario a muy baja
  opacidad para definir limites sin anadir ruido visual.

## Formas

El lenguaje de formas es suave. Se usa un radio base de 4px (`0.25rem`) para
botones y componentes pequenos, manteniendo una sensacion precisa pero amable.

- **Botones**: radio de 4px.
- **Tarjetas**: radio de 4px a 8px.
- **Entradas**: radio de 4px.

## Componentes

### Botones

- **Primario**: estilo outline, borde de 1px con `#e2e8f0`, texto en `#e2e8f0`
  y sin relleno.
- **Hover**: anadir un tinte de fondo sutil del primario al 10% de opacidad.
- **Focus / Activo**: usar `#B18AFF` como acento de feedback sin volver el
  boton terciario por defecto.
- **Tamanos**: usar `label-md` para el texto.

### Tarjetas

- **Estilo**: fondo de superficie neutral sin sombra.
- **Hover**: transicion hacia el color terciario en titulos, enlaces o texto
  destacado y elevacion leve del contenedor.

### Campos de entrada y text fields

- **Estilo**: fondo ligeramente mas oscuro que el nivel de tarjeta con borde de
  1px usando el tono secundario variante.
- **Focus**: el borde debe transicionar a `#B18AFF`.

### Chips / Etiquetas

- **Estilo**: tipografia `code`, fondo `rgba(177, 138, 255, 0.1)`, texto en
  `#B18AFF` y esquinas redondeadas de 4px.

### Listas

- **Estilo**: usar marcadores personalizados en el color terciario para reforzar
  el tono tecnico.

### Enlaces de navegacion

- **Estilo**: combinar un numero en color terciario y tipografia `code`,
  seguido del nombre del enlace.
- **Hover**: el nombre del enlace cambia al color principal.

### Enlaces sociales

- **Estilo**: iconos o texto en color base para mantener una presencia sobria.
- **Hover / Focus-visible**: transicion hacia `#B18AFF` para reforzar el
  lenguaje interactivo sin competir con la accion principal.
