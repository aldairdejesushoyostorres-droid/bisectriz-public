# Bisectriz: caso de estudio

[Read in English](README.md) · [Ver el recorrido de 30 segundos](tour.mp4)

> **Revisión previa al lanzamiento · 27 de noviembre de 2026.** La plataforma está
> disponible en [bisectriz.com](https://bisectriz.com/). Las mediciones de esta página
> corresponden a pruebas del proyecto.

![Pantalla de inicio en computadora](home-desktop.png)

## El problema

Quienes se preparan para el SAT o para olimpiadas de matemática en Latinoamérica y
España suelen practicar con PDF y páginas sueltas. Lo bueno casi siempre está en inglés,
detrás de una suscripción, o pide una cuenta antes del primer ejercicio.

Bisectriz es gratis y bilingüe. Puedes entrar y practicar sin registrarte. Cubre SAT Math
y problemas de olimpiada desde 5.º grado hasta 5.º año.

## Quién hizo qué

Aldair Hoyos Torres es profesor de matemáticas. Aportó los primeros 473 ejercicios del
SAT, definió el público y el alcance, eligió el diseño Cuaderno y dirigió la revisión
del contenido y de la plataforma.

Claude Code desarrolló la primera versión y amplió los bancos de ejercicios bajo la
dirección de Aldair. Codex continuó la preparación para el lanzamiento, incluida la
traducción del banco del SAT, las correcciones de la práctica y la mejora del rendimiento.
Los cambios recientes se revisaron en vistas previas antes de fusionarse en GitHub.

## Qué incluye

| | |
|---|---|
| SAT Math | 1.020 ejercicios originales en español e inglés, 19 habilidades, 84 figuras, una guía por habilidad, diagnóstico y plan de estudio |
| Simulacro del SAT | Dos módulos adaptativos de 22 ejercicios y 35 minutos, con aciertos por módulo y dominio, revisión de cada ejercicio y práctica por habilidad |
| Olimpiada | 100 problemas originales de primaria y 300 de secundaria, en español e inglés |
| Examen de Olimpiada | 75 minutos, 3/4/5 puntos y penalización por error; modo estudio; práctica por año, tema y nivel |
| Además | 7 lecciones de estrategias; 12 semanas de problema de la semana, en dos niveles |
| Para todos | Repaso espaciado, uso sin conexión, temas claro y oscuro y cuentas opcionales |
| Cuentas | Acceso con Google o por enlace de correo, y sincronización del progreso entre dispositivos al confirmar la edad |

| | |
|---|---|
| ![Una respuesta incorrecta, con su solución y cuándo vuelve](wrong-answer-desktop.png) | ![El simulacro del SAT, con hoja de respuestas y reloj](mock-exam-desktop.png) |
| ![Resultados de una sesión de prueba del simulacro](mock-results-desktop.png) | ![Una guía con matemática resuelta](guide-desktop.png) |

## Diseño

La dirección elegida, "Cuaderno", trata la app como un libro de matemáticas bien
compuesto: letra serif, índice con puntos guía, cada problema en papel cuadriculado y
notas al margen. Un solo color de acento marca el siguiente paso y nada más. El dueño la
eligió entre cuatro direcciones, cada una con pantallas reales en teléfono y computadora,
en claro y oscuro.

Colores, letra y espacios viven en un solo archivo de tokens. Una prueba revisa el
contraste de cada par de colores en los dos temas.

| | | |
|---|---|---|
| ![Inicio en teléfono](home-phone.png) | ![Un problema de primaria en teléfono](primary-phone.png) | ![Un ejercicio del SAT en teléfono, tema oscuro](sat-phone-dark.png) |

## Cómo se revisaron los cambios

Cada PR tiene que pasar lint, pruebas, build y las puertas de contenido:

- **Originalidad.** Ningún ejercicio del SAT comparte 12 o más palabras seguidas con los
  exámenes oficiales de práctica. Si uno cae en el filtro, se reescribe; no se excusa.
- **Respuestas resueltas dos veces.** Cada clave nueva se resolvió a mano y se comprobó
  otra vez por separado, casi siempre con un programa, antes de entrar al banco.
- **Pruebas del banco.** La matemática debe renderizar, las respuestas deben coincidir con
  las opciones y las figuras deben existir.
- **Archivos públicos.** Una prueba revisa todo lo que se va a publicar en busca de notas
  internas y datos privados.

Las pruebas automáticas se complementaron con revisiones de Aldair en teléfono, tableta
y computadora, incluidas la práctica, las guías, el simulacro y la recuperación del
progreso al iniciar sesión en otro navegador.

## Lo que salió mal

- **Permiso negado.** El primer plan usaba los problemas de una competencia existente.
  Sus organizadores dijeron que no, así que se escribieron problemas originales y
  nada de esa competencia quedó en el producto.
- **Ejercicios imposibles de responder.** En la revisión de accesibilidad apareció que
  tres ejercicios del SAT tenían gráficas como opciones y la app nueva nunca las dibujaba.
  Ninguna prueba lo había visto.
- **Un consejo equivocado.** Las reglas del examen decían que dejar en blanco era mejor
  que adivinar. Con cinco opciones y una penalización de la cuarta parte de los puntos,
  adivinar a ciegas da cero en promedio. La revisión de textos encontró que contradecía
  una lección.
- **Páginas que saltaban.** Las guías se movían al cargar porque la letra llegaba tarde y
  los párrafos cambiaban de renglón. Cargar esa letra primero dejó el salto casi en cero.
- **Un error de privacidad antes de salir.** El código que limpia el dispositivo al
  eliminar una cuenta buscaba un prefijo viejo, así que habría dejado el progreso guardado.

## Mediciones

- **Accesibilidad:** pruebas automáticas WCAG 2.1 A y AA en 23 rutas y en los exámenes en
  curso, contraste de cada par de colores y reflujo a 320 px. Tres problemas se
  desbordaban a ese ancho y se corrigieron. Aún no se probó con un lector de pantalla real.
- **Rendimiento:** la práctica del SAT en `bisectriz.com` obtuvo una mediana de 95
  en rendimiento (94–96) y 100 en accesibilidad en tres pasadas de Lighthouse móvil.
  La medición anterior, hecha en local sobre 16 rutas, dio entre 90 y 95.
- **Seguridad:** la revisión previa al lanzamiento no identificó hallazgos altos ni
  críticos. Se ajustó el inicio de sesión para que la persona pueda confirmar qué cuenta
  conecta antes de sincronizar su progreso.

## Antes del lanzamiento

Quedan la revisión final del dominio principal y la transición desde las direcciones
anteriores. Las cuentas incompletas se eliminan a partir de los 30 días si la persona
aún no ha confirmado su edad y no hay progreso guardado en la nube.

## Tecnología

React 19, Vite, Tailwind CSS 4, KaTeX, Supabase (Postgres con seguridad por filas) y
Vercel. Para regenerar las imágenes y el video: `scripts/release/capture-case-study.mjs`.
Los resultados del simulacro corresponden a una sesión de prueba. La escala de Bisectriz
de 200 a 800 es una conversión lineal de los aciertos. No predice el puntaje oficial del SAT.
