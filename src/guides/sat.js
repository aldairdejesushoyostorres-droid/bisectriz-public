// SAT guides (PLAN F3-6): test strategies and one short guide per Digital SAT skill,
// in Spanish and English. Original text (never copied from the College Board).
// Math in MathText ($...$). Each guide:
//
//   {
//     id,                          route segment (/sat/guias/<id>); a skill guide uses its skill id
//     skill: skillId | null,       the skill it teaches (links to its practice)
//     alsoSkills?: [skillId],      other skills it covers (inference also covers study design)
//     title, summary: { es, en },
//     sections: [{ heading, body: { es: [paragraph], en: [paragraph] },
//                  figures?: [{ after, src, alt }] }]   a figure after paragraph `after`
//     example: { statement, steps: [step], answer } in { es, en } | null
//     exampleFigure?: { src, alt }  drawn under the example's statement
//     key: [{ label: { es, en }, tex }]  formulas to keep at hand (tex may be { es, en })
//   }
//
// House rules (owner's review, 2026-11-12): a formula that is the point of a sentence
// goes on its own line ("…the formula:\n$…$"), centered; one equation per line, never
// two side by side; a step is a short sentence, then its equations, one per line.
// Figures: public/guide-images, drawn by scripts/guides/geometry-figures.mjs (src may
// be { es, en } when the figure has words).

export const SAT_GUIDES = [
  {
    id: 'estrategias',
    skill: null,
    title: { es: 'Estrategias para el examen', en: 'Test strategies' },
    summary: {
      es: 'Cómo es la sección de matemática, cómo repartir el tiempo y cómo sacar provecho de las opciones, de la calculadora y de las reglas de la respuesta escrita.',
      en: 'What the math section looks like, how to spend your time, and how to make the most of the choices, the calculator and the rules for typed answers.',
    },
    sections: [
      {
        heading: { es: 'Cómo es la sección', en: 'What the section looks like' },
        body: {
          es: [
            'La matemática del SAT digital son 2 módulos de 22 preguntas, con 35 minutos cada uno: unos 95 segundos por pregunta. El segundo módulo es más fácil o más difícil según cómo te fue en el primero, así que el primero cuenta doble: cuida cada punto.',
            'Más o menos tres de cada cuatro preguntas son de opción múltiple; las demás piden escribir la respuesta. Puedes usar la calculadora en todo el examen y tienes una hoja de fórmulas de referencia.',
          ],
          en: [
            'Digital SAT math is 2 modules of 22 questions, 35 minutes each: about 95 seconds per question. The second module is easier or harder depending on how the first went, so the first one counts twice: protect every point.',
            'Roughly three in four questions are multiple choice; the rest ask you to type the answer. The calculator is allowed for the whole test, and there is a reference sheet of formulas.',
          ],
        },
      },
      {
        heading: { es: 'Reparte el tiempo', en: 'Spend your time well' },
        body: {
          es: [
            'Haz una primera pasada respondiendo lo que sale rápido. Si una pregunta te lleva más de 2 minutos sin avanzar, marca una respuesta provisional, márcala para revisar y sigue: al final vuelves con la cabeza fresca.',
            'Dentro de cada módulo las preguntas tienden a ir de más fáciles a más difíciles. No te asustes si las últimas cuestan: valen lo mismo que las primeras, y las primeras son las que no puedes regalar.',
          ],
          en: [
            'Make a first pass answering what comes quickly. If a question takes more than 2 minutes without progress, pick a provisional answer, mark it for review and move on: you come back at the end with a fresh head.',
            'Within each module the questions tend to go from easier to harder. Don’t panic if the last ones are tough: they are worth the same as the first ones, and the first ones are the points you can’t give away.',
          ],
        },
      },
      {
        heading: { es: 'Nunca dejes nada en blanco', en: 'Never leave anything blank' },
        body: {
          es: [
            'Un error no resta puntos: una pregunta en blanco y una incorrecta valen lo mismo, cero. Antes de que se acabe el tiempo, responde todas, aunque sea descartando y eligiendo entre las que quedan.',
          ],
          en: [
            'A wrong answer costs nothing extra: a blank question and a wrong one are both worth zero. Before time runs out, answer everything, even if it means eliminating and choosing among what is left.',
          ],
        },
      },
      {
        heading: { es: 'Usa las opciones', en: 'Use the answer choices' },
        body: {
          es: [
            'Probar las opciones: si piden un valor de $x$, sustituye cada opción en la ecuación; empieza por una intermedia, porque si es demasiado grande o pequeña te dice hacia dónde ir.',
            'Elegir números: si las opciones son expresiones (con letras), da valores sencillos a las variables, por ejemplo $x = 2$, calcula lo que pide el enunciado y quédate con la opción que da lo mismo.',
            'Estimar y descartar: antes de calcular, piensa si la respuesta debe ser positiva, mayor que 100 o menor que la mitad. Muchas veces eso ya elimina dos opciones.',
          ],
          en: [
            'Test the choices: if they ask for a value of $x$, substitute each choice into the equation; start with a middle one, because if it is too big or too small it tells you which way to go.',
            'Pick numbers: if the choices are expressions (with letters), give the variables simple values, say $x = 2$, compute what the question asks and keep the choice that gives the same result.',
            'Estimate and eliminate: before calculating, ask whether the answer must be positive, more than 100 or less than half. That often removes two choices already.',
          ],
        },
      },
      {
        heading: { es: 'La respuesta escrita', en: 'Typed answers' },
        body: {
          es: [
            'Escribe un número: entero, decimal o fracción (por ejemplo $3/4$ o $0.75$; usa punto decimal, no coma). No uses fracciones mixtas: $1\\tfrac{1}{2}$ se escribe $3/2$ o $1.5$.',
            'Caben hasta 5 caracteres para una respuesta positiva y 6 si es negativa (el signo cuenta). Si un decimal es largo, escribe todos los dígitos que quepan, como $0.6666$ o $0.6667$ para $2/3$; $0.67$ no basta.',
            'Si hay varias respuestas correctas, escribe solo una. No escribas unidades ni símbolos como \\$ o \\%.',
          ],
          en: [
            'Type a number: a whole number, a decimal or a fraction (such as $3/4$ or $0.75$). Don’t use mixed numbers: $1\\tfrac{1}{2}$ is typed $3/2$ or $1.5$.',
            'Up to 5 characters fit for a positive answer and 6 for a negative one (the sign counts). If a decimal is long, type as many digits as fit, such as $0.6666$ or $0.6667$ for $2/3$; $0.67$ is not enough.',
            'If several answers are correct, type just one. Don’t type units or symbols such as \\$ or \\%.',
          ],
        },
      },
      {
        heading: { es: 'La calculadora, con criterio', en: 'The calculator, wisely' },
        body: {
          es: [
            'La calculadora gráfica resuelve rápido los sistemas (dónde se cortan dos gráficas), las raíces de una función (dónde corta el eje $x$) y los vértices. Para un despeje de dos pasos suele ser más rápido hacerlo a mano.',
            'Úsala también para comprobar: sustituye tu respuesta en la ecuación original antes de seguir.',
          ],
          en: [
            'The graphing calculator quickly solves systems (where two graphs cross), the zeros of a function (where it crosses the $x$-axis) and vertices. For a two-step equation, working by hand is usually faster.',
            'Use it to check as well: substitute your answer into the original equation before moving on.',
          ],
        },
      },
      {
        heading: { es: 'Lee la última línea', en: 'Read the last line' },
        body: {
          es: [
            'Muchas preguntas piden algo distinto de lo que despejas: el valor de $2x + 1$ y no de $x$, o la respuesta en minutos y no en horas. Antes de marcar, vuelve a leer qué se pide exactamente.',
          ],
          en: [
            'Many questions ask for something other than what you solve for: the value of $2x + 1$ rather than $x$, or the answer in minutes rather than hours. Before you answer, reread exactly what is asked.',
          ],
        },
      },
    ],
    example: null,
    key: [],
  },
  {
    id: 'linear-one-var',
    skill: 'linear-one-var',
    title: { es: 'Ecuaciones lineales con una variable', en: 'Linear equations in one variable' },
    summary: {
      es: 'Despejar una incógnita que aparece sin potencias, también con fracciones y paréntesis, y saber cuándo hay una, ninguna o infinitas soluciones.',
      en: 'Solving for an unknown that appears without powers, with fractions and parentheses too, and knowing when there is one solution, none, or infinitely many.',
    },
    sections: [
      {
        heading: { es: 'Qué es', en: 'What it is' },
        body: {
          es: [
            'Una ecuación en la que la incógnita aparece a la primera potencia, como la siguiente:\n$5x - 7 = 2x + 8$\nEn el SAT suele venir dentro de un contexto (un precio, una distancia) que primero hay que traducir a la ecuación.',
          ],
          en: [
            'An equation in which the unknown appears to the first power, such as the following:\n$5x - 7 = 2x + 8$\nOn the SAT it often comes inside a context (a price, a distance) that you first translate into the equation.',
          ],
        },
      },
      {
        heading: { es: 'Cómo se resuelve', en: 'How to solve it' },
        body: {
          es: [
            'Quita los paréntesis, y si hay fracciones multiplica toda la ecuación por el mínimo común denominador. Luego pasa los términos con $x$ a un lado y los números al otro, y divide por el coeficiente.',
            'Al simplificar puede pasar algo especial. Si queda una igualdad que se cumple siempre, toda $x$ funciona y hay infinitas soluciones; si queda una que no se cumple nunca, no hay ninguna:\n$3x + 4 = 3x + 4 \\quad\\text{(infinitas)}$\n$3x + 4 = 3x + 1 \\quad\\text{(ninguna)}$\nPor eso, cuando piden que no haya solución, los coeficientes de $x$ deben ser iguales y los números distintos.',
          ],
          en: [
            'Remove the parentheses, and if there are fractions multiply the whole equation by the least common denominator. Then move the $x$ terms to one side and the numbers to the other, and divide by the coefficient.',
            'Simplifying can end in a special case. If what is left is always true, every $x$ works and there are infinitely many solutions; if it is never true, there are none:\n$3x + 4 = 3x + 4 \\quad\\text{(infinitely many)}$\n$3x + 4 = 3x + 1 \\quad\\text{(none)}$\nSo when a question asks for no solution, the $x$ coefficients must match and the constants must differ.',
          ],
        },
      },
      {
        heading: { es: 'Errores frecuentes', en: 'Common slips' },
        body: {
          es: [
            'Distribuir mal un signo menos: $-2(x - 3) = -2x + 6$, no $-2x - 6$. Multiplicar por el denominador solo un término en vez de todos. Responder $x$ cuando piden otra expresión, como $x - 1$.',
          ],
          en: [
            'Distributing a minus sign wrongly: $-2(x - 3) = -2x + 6$, not $-2x - 6$. Multiplying only one term by the denominator instead of all of them. Answering $x$ when another expression, such as $x - 1$, is asked.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'Resuelve la siguiente ecuación.\n$\\dfrac{x}{3} + 2 = \\dfrac{x - 1}{2}$',
        steps: [
          'El mínimo común denominador es 6. Multiplica cada término por 6:\n$2x + 12 = 3(x - 1)$',
          'Distribuye el 3:\n$2x + 12 = 3x - 3$',
          'Pasa las $x$ a la derecha y los números a la izquierda:\n$12 + 3 = 3x - 2x$\n$x = 15$',
          'Comprueba en la ecuación original: los dos lados valen 7.\n$\\dfrac{15}{3} + 2 = 7$\n$\\dfrac{15 - 1}{2} = 7$',
        ],
        answer: '$x = 15$',
      },
      en: {
        statement: 'Solve the following equation.\n$\\dfrac{x}{3} + 2 = \\dfrac{x - 1}{2}$',
        steps: [
          'The least common denominator is 6. Multiply every term by 6:\n$2x + 12 = 3(x - 1)$',
          'Distribute the 3:\n$2x + 12 = 3x - 3$',
          'Move the $x$ terms right and the numbers left:\n$12 + 3 = 3x - 2x$\n$x = 15$',
          'Check in the original equation: both sides are 7.\n$\\dfrac{15}{3} + 2 = 7$\n$\\dfrac{15 - 1}{2} = 7$',
        ],
        answer: '$x = 15$',
      },
    },
    key: [
      {
        label: { es: 'Sin solución', en: 'No solution' },
        tex: 'ax + b = ax + c,\\; b \\ne c',
      },
      {
        label: { es: 'Infinitas soluciones', en: 'Infinitely many' },
        tex: 'ax + b = ax + b',
      },
    ],
  },
  {
    id: 'linear-functions',
    skill: 'linear-functions',
    title: { es: 'Funciones lineales', en: 'Linear functions' },
    summary: {
      es: 'Funciones de la forma $f(x) = mx + b$: leer la pendiente como una razón de cambio y el corte con el eje $y$ como el valor inicial, y construirlas desde dos datos.',
      en: 'Functions of the form $f(x) = mx + b$: reading the slope as a rate of change and the $y$-intercept as the starting value, and building them from two facts.',
    },
    sections: [
      {
        heading: { es: 'Qué es', en: 'What it is' },
        body: {
          es: [
            'Una función lineal tiene la forma siguiente:\n$f(x) = mx + b$\nLa pendiente $m$ dice cuánto cambia $f(x)$ cuando $x$ aumenta en 1, y $b = f(0)$ es el valor cuando $x = 0$. Su gráfica es una recta.',
          ],
          en: [
            'A linear function has the following form:\n$f(x) = mx + b$\nThe slope $m$ tells how much $f(x)$ changes when $x$ increases by 1, and $b = f(0)$ is the value when $x = 0$. Its graph is a line.',
          ],
        },
      },
      {
        heading: { es: 'Cómo se resuelve', en: 'How to solve it' },
        body: {
          es: [
            'Con dos puntos $(x_1, y_1)$ y $(x_2, y_2)$, la pendiente es:\n$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$\nLuego sustituye uno de los puntos en $y = mx + b$ para hallar $b$.',
            'En un contexto, pregúntate: ¿qué cantidad hay al principio? (eso es $b$) ¿cuánto cambia por cada unidad? (eso es $m$, con signo negativo si disminuye).',
          ],
          en: [
            'With two points $(x_1, y_1)$ and $(x_2, y_2)$, the slope is:\n$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$\nThen substitute one of the points into $y = mx + b$ to find $b$.',
            'In a context, ask: what is there at the start? (that is $b$) How much does it change per unit? (that is $m$, negative if it decreases).',
          ],
        },
      },
      {
        heading: { es: 'Errores frecuentes', en: 'Common slips' },
        body: {
          es: [
            'Restar las coordenadas en distinto orden arriba y abajo de la fracción. Confundir la pendiente con el valor inicial al interpretar un modelo. Olvidar que una cantidad que baja tiene pendiente negativa.',
          ],
          en: [
            'Subtracting the coordinates in a different order on top and bottom of the fraction. Mixing up the slope and the starting value when interpreting a model. Forgetting that a decreasing quantity has a negative slope.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'Un tanque tiene 40 litros de agua y pierde 2.5 litros por minuto. Escribe el volumen $V$ después de $t$ minutos. ¿Cuándo queda vacío?',
        steps: [
          'Al principio hay 40 litros y cada minuto se pierden 2.5:\n$b = 40$\n$m = -2.5$',
          'El modelo es:\n$V(t) = 40 - 2.5t$',
          'Vacío significa $V = 0$:\n$40 - 2.5t = 0$\n$t = \\dfrac{40}{2.5} = 16$',
        ],
        answer: '$V(t) = 40 - 2.5t$; queda vacío a los 16 minutos.',
      },
      en: {
        statement: 'A tank holds 40 liters of water and loses 2.5 liters per minute. Write the volume $V$ after $t$ minutes. When is it empty?',
        steps: [
          'At the start there are 40 liters, and 2.5 are lost each minute:\n$b = 40$\n$m = -2.5$',
          'The model is:\n$V(t) = 40 - 2.5t$',
          'Empty means $V = 0$:\n$40 - 2.5t = 0$\n$t = \\dfrac{40}{2.5} = 16$',
        ],
        answer: '$V(t) = 40 - 2.5t$; it is empty after 16 minutes.',
      },
    },
    key: [
      {
        label: { es: 'Forma pendiente-ordenada', en: 'Slope-intercept form' },
        tex: 'f(x) = mx + b',
      },
      {
        label: { es: 'Pendiente', en: 'Slope' },
        tex: 'm = \\dfrac{y_2 - y_1}{x_2 - x_1}',
      },
    ],
  },
  {
    id: 'linear-two-var',
    skill: 'linear-two-var',
    title: { es: 'Ecuaciones lineales con dos variables', en: 'Linear equations in two variables' },
    summary: {
      es: 'Ecuaciones como $ax + by = c$: sus soluciones son pares de números, su gráfica es una recta, y en un contexto describen todas las combinaciones posibles.',
      en: 'Equations such as $ax + by = c$: their solutions are pairs of numbers, their graph is a line, and in a context they describe every possible combination.',
    },
    sections: [
      {
        heading: { es: 'Qué es', en: 'What it is' },
        body: {
          es: [
            'Una ecuación con dos incógnitas no tiene una sola solución: cada par $(x, y)$ que la cumple es un punto de la recta. Típico del SAT: "boletos de dos precios que suman un total".',
          ],
          en: [
            'An equation with two unknowns has no single solution: each pair $(x, y)$ that satisfies it is a point on the line. A classic SAT setting: "tickets at two prices that add up to a total".',
          ],
        },
      },
      {
        heading: { es: 'Cómo se resuelve', en: 'How to solve it' },
        body: {
          es: [
            'Para ver la recta, despeja $y$:\n$ax + by = c$\n$y = -\\dfrac{a}{b}x + \\dfrac{c}{b}$\nLa pendiente es $-\\dfrac{a}{b}$. Los cortes con los ejes salen de poner $x = 0$ o $y = 0$.',
            'Si te dan el valor de una variable, sustitúyelo y despeja la otra. Para saber si un punto está en la recta, sustitúyelo y mira si la igualdad se cumple.',
          ],
          en: [
            'To see the line, solve for $y$:\n$ax + by = c$\n$y = -\\dfrac{a}{b}x + \\dfrac{c}{b}$\nThe slope is $-\\dfrac{a}{b}$. The intercepts come from setting $x = 0$ or $y = 0$.',
            'If you are given one variable, substitute it and solve for the other. To tell whether a point is on the line, substitute it and see whether the equation holds.',
          ],
        },
      },
      {
        heading: { es: 'Errores frecuentes', en: 'Common slips' },
        body: {
          es: [
            'Olvidar el signo de la pendiente $-\\dfrac{a}{b}$. Intercambiar qué variable representa qué en el contexto. Dar una solución con valores imposibles para la situación (por ejemplo, medio boleto).',
          ],
          en: [
            'Dropping the sign of the slope $-\\dfrac{a}{b}$. Swapping which variable stands for what in the context. Giving a solution that is impossible in the situation (half a ticket, say).',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'Una función de teatro vende entradas de adulto a \\$8 y de niño a \\$5, y recauda \\$120. Si se vendieron 10 de adulto, ¿cuántas de niño?',
        steps: [
          'Con $a$ entradas de adulto y $c$ de niño, la recaudación es:\n$8a + 5c = 120$',
          'Sustituye $a = 10$ y despeja:\n$80 + 5c = 120$\n$5c = 40$',
          'Entonces $c = 8$. Comprueba:\n$8 \\cdot 10 + 5 \\cdot 8 = 120$',
        ],
        answer: '8 entradas de niño.',
      },
      en: {
        statement: 'A play sells adult tickets for \\$8 and child tickets for \\$5, and takes in \\$120. If 10 adult tickets were sold, how many child tickets were sold?',
        steps: [
          'With $a$ adult tickets and $c$ child tickets, the takings are:\n$8a + 5c = 120$',
          'Substitute $a = 10$ and solve:\n$80 + 5c = 120$\n$5c = 40$',
          'So $c = 8$. Check:\n$8 \\cdot 10 + 5 \\cdot 8 = 120$',
        ],
        answer: '8 child tickets.',
      },
    },
    key: [
      {
        label: { es: 'Pendiente de ax + by = c', en: 'Slope of ax + by = c' },
        tex: 'm = -\\dfrac{a}{b}',
      },
    ],
  },
  {
    id: 'linear-systems',
    skill: 'linear-systems',
    title: { es: 'Sistemas de ecuaciones lineales', en: 'Systems of linear equations' },
    summary: {
      es: 'Dos ecuaciones lineales a la vez: resolverlas por sustitución o eliminación, y decidir si tienen una solución, ninguna o infinitas.',
      en: 'Two linear equations at once: solving them by substitution or elimination, and deciding whether they have one solution, none, or infinitely many.',
    },
    sections: [
      {
        heading: { es: 'Qué es', en: 'What it is' },
        body: {
          es: [
            'La solución de un sistema es el punto donde se cortan las dos rectas: el par $(x, y)$ que cumple ambas ecuaciones.',
          ],
          en: [
            'The solution of a system is the point where the two lines cross: the pair $(x, y)$ that satisfies both equations.',
          ],
        },
      },
      {
        heading: { es: 'Cómo se resuelve', en: 'How to solve it' },
        body: {
          es: [
            'Sustitución: despeja una variable en la ecuación más sencilla y reemplázala en la otra. Eliminación: multiplica las ecuaciones para que una variable tenga coeficientes opuestos y súmalas.',
            'Cuántas soluciones: pendientes distintas, una solución; pendientes iguales y cortes distintos (rectas paralelas), ninguna; la misma recta, infinitas.',
          ],
          en: [
            'Substitution: solve the simpler equation for one variable and replace it in the other. Elimination: scale the equations so one variable has opposite coefficients, then add them.',
            'How many solutions: different slopes, one; equal slopes and different intercepts (parallel lines), none; the same line, infinitely many.',
          ],
        },
      },
      {
        heading: { es: 'Errores frecuentes', en: 'Common slips' },
        body: {
          es: [
            'Multiplicar solo un lado de una ecuación al preparar la eliminación. Hallar $x$ y olvidar $y$ (o al revés) cuando piden las dos, o su suma. Para "ninguna solución", olvidar comprobar que los cortes sean distintos.',
          ],
          en: [
            'Scaling only one side of an equation when setting up elimination. Finding $x$ and forgetting $y$ (or the other way round) when both, or their sum, are asked. For "no solution", forgetting to check that the intercepts differ.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'Resuelve el siguiente sistema.\n$\\begin{aligned}2x + 3y &= 12\\\\ x - y &= 1\\end{aligned}$',
        steps: [
          'De la segunda ecuación:\n$x = y + 1$',
          'Sustituye en la primera y despeja:\n$2(y + 1) + 3y = 12$\n$5y + 2 = 12$\n$y = 2$',
          'Entonces $x = 2 + 1 = 3$. Comprueba en las dos ecuaciones:\n$2 \\cdot 3 + 3 \\cdot 2 = 12$\n$3 - 2 = 1$',
        ],
        answer: '$(x, y) = (3, 2)$',
      },
      en: {
        statement: 'Solve the following system.\n$\\begin{aligned}2x + 3y &= 12\\\\ x - y &= 1\\end{aligned}$',
        steps: [
          'From the second equation:\n$x = y + 1$',
          'Substitute into the first and solve:\n$2(y + 1) + 3y = 12$\n$5y + 2 = 12$\n$y = 2$',
          'So $x = 2 + 1 = 3$. Check in both equations:\n$2 \\cdot 3 + 3 \\cdot 2 = 12$\n$3 - 2 = 1$',
        ],
        answer: '$(x, y) = (3, 2)$',
      },
    },
    key: [
      {
        label: { es: 'Sin solución (rectas paralelas)', en: 'No solution (parallel lines)' },
        tex: '\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} \\ne \\dfrac{c_1}{c_2}',
      },
      {
        label: { es: 'Infinitas soluciones (la misma recta)', en: 'Infinitely many (the same line)' },
        tex: '\\dfrac{a_1}{a_2} = \\dfrac{b_1}{b_2} = \\dfrac{c_1}{c_2}',
      },
    ],
  },
  {
    id: 'linear-inequalities',
    skill: 'linear-inequalities',
    title: { es: 'Desigualdades lineales', en: 'Linear inequalities' },
    summary: {
      es: 'Desigualdades como $3 - 2x \\le 11$ y sistemas de desigualdades: resolverlas, traducir "como mínimo" y "como máximo", y leer regiones en una gráfica.',
      en: 'Inequalities such as $3 - 2x \\le 11$ and systems of them: solving them, translating "at least" and "at most", and reading regions on a graph.',
    },
    sections: [
      {
        heading: { es: 'Qué es', en: 'What it is' },
        body: {
          es: [
            'Una desigualdad describe todos los valores que cumplen una condición: un intervalo en la recta numérica o, con dos variables, una región del plano limitada por una recta.',
          ],
          en: [
            'An inequality describes every value that meets a condition: an interval on the number line or, with two variables, a region of the plane bounded by a line.',
          ],
        },
      },
      {
        heading: { es: 'Cómo se resuelve', en: 'How to solve it' },
        body: {
          es: [
            'Se resuelve como una ecuación, con una regla más: si multiplicas o divides por un número negativo, el signo de la desigualdad se invierte.',
            '"Como mínimo" es $\\ge$, "como máximo" o "no más de" es $\\le$. Para saber qué lado de una recta es la región, prueba un punto fácil, como $(0, 0)$.',
          ],
          en: [
            'Solve it like an equation, with one more rule: if you multiply or divide by a negative number, the inequality sign flips.',
            '"At least" is $\\ge$; "at most" or "no more than" is $\\le$. To find which side of a line is the region, test an easy point such as $(0, 0)$.',
          ],
        },
      },
      {
        heading: { es: 'Errores frecuentes', en: 'Common slips' },
        body: {
          es: [
            'No invertir el signo al dividir por un negativo. Confundir $<$ con $\\le$ en un contexto ("más de 3" no incluye el 3). En problemas con dinero o personas, olvidar que la respuesta debe ser un número entero.',
          ],
          en: [
            'Not flipping the sign when dividing by a negative. Mixing up $<$ and $\\le$ in a context ("more than 3" does not include 3). In problems about money or people, forgetting that the answer must be a whole number.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'Un plan de teléfono cuesta \\$20 al mes más \\$0.10 por minuto. ¿Cuántos minutos como máximo se pueden usar sin pasar de \\$35?',
        steps: [
          'Con $m$ minutos, el costo no puede pasar de 35:\n$20 + 0.10m \\le 35$',
          'Resta 20 en los dos lados:\n$0.10m \\le 15$',
          'Divide por 0.10. Es positivo, así que el signo no cambia:\n$m \\le 150$',
        ],
        answer: '150 minutos como máximo.',
      },
      en: {
        statement: 'A phone plan costs \\$20 a month plus \\$0.10 per minute. What is the greatest number of minutes that can be used without going over \\$35?',
        steps: [
          'With $m$ minutes, the cost cannot go over 35:\n$20 + 0.10m \\le 35$',
          'Subtract 20 from both sides:\n$0.10m \\le 15$',
          'Divide by 0.10. It is positive, so the sign does not change:\n$m \\le 150$',
        ],
        answer: 'At most 150 minutes.',
      },
    },
    key: [
      {
        label: {
          es: 'Al multiplicar o dividir por un negativo, el signo se invierte',
          en: 'Multiplying or dividing by a negative flips the sign',
        },
        tex: '-2x < 6 \\;\\Rightarrow\\; x > -3',
      },
    ],
  },
  {
    id: 'equivalent-expressions',
    skill: 'equivalent-expressions',
    title: { es: 'Expresiones equivalentes', en: 'Equivalent expressions' },
    summary: {
      es: 'Reescribir una expresión sin cambiar su valor: desarrollar, factorizar, simplificar fracciones algebraicas y usar las leyes de los exponentes.',
      en: 'Rewriting an expression without changing its value: expanding, factoring, simplifying algebraic fractions and using the laws of exponents.',
    },
    sections: [
      {
        heading: { es: 'Qué es', en: 'What it is' },
        body: {
          es: [
            'Dos expresiones son equivalentes si dan el mismo valor para todo $x$ permitido, como $(x + 2)^2$ y $x^2 + 4x + 4$. El SAT pide elegir la forma equivalente o hallar una constante que las haga iguales.',
          ],
          en: [
            'Two expressions are equivalent if they give the same value for every allowed $x$, such as $(x + 2)^2$ and $x^2 + 4x + 4$. The SAT asks you to pick the equivalent form or to find a constant that makes them equal.',
          ],
        },
      },
      {
        heading: { es: 'Cómo se resuelve', en: 'How to solve it' },
        body: {
          es: [
            'Desarrolla con cuidado y agrupa términos semejantes. Ten a mano tres productos:\n$(a + b)^2 = a^2 + 2ab + b^2$\n$(a - b)^2 = a^2 - 2ab + b^2$\n$(a + b)(a - b) = a^2 - b^2$',
            'Y las leyes de los exponentes:\n$x^a \\cdot x^b = x^{a + b}$\n$(x^a)^b = x^{ab}$\n$x^{-a} = \\dfrac{1}{x^a}$\n$x^{1/n} = \\sqrt[n]{x}$',
            'Si dos polinomios son iguales para todo $x$, sus coeficientes son iguales término a término; así se hallan las constantes. Y si dudas entre opciones, prueba con un número como $x = 2$.',
          ],
          en: [
            'Expand carefully and collect like terms. Keep three products at hand:\n$(a + b)^2 = a^2 + 2ab + b^2$\n$(a - b)^2 = a^2 - 2ab + b^2$\n$(a + b)(a - b) = a^2 - b^2$',
            'And the laws of exponents:\n$x^a \\cdot x^b = x^{a + b}$\n$(x^a)^b = x^{ab}$\n$x^{-a} = \\dfrac{1}{x^a}$\n$x^{1/n} = \\sqrt[n]{x}$',
            'If two polynomials are equal for every $x$, their coefficients match term by term; that is how you find the constants. And if you are unsure between choices, try a number such as $x = 2$.',
          ],
        },
      },
      {
        heading: { es: 'Errores frecuentes', en: 'Common slips' },
        body: {
          es: [
            'Escribir $(x + 3)^2 = x^2 + 9$ (falta el término $6x$). Restar un paréntesis sin cambiar el signo de cada término. Simplificar sumandos en una fracción: en $\\dfrac{x + 6}{3}$ no se puede tachar el 3 con el 6 solo.',
          ],
          en: [
            'Writing $(x + 3)^2 = x^2 + 9$ (the $6x$ term is missing). Subtracting a parenthesis without changing the sign of every term. Cancelling across a sum in a fraction: in $\\dfrac{x + 6}{3}$ you cannot cancel the 3 against the 6 alone.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'Escribe la siguiente expresión en la forma $ax^2 + bx + c$.\n$(2x - 3)^2 - (x + 1)(x - 1)$',
        steps: [
          'Desarrolla el cuadrado:\n$(2x - 3)^2 = 4x^2 - 12x + 9$',
          'El otro producto es una diferencia de cuadrados:\n$(x + 1)(x - 1) = x^2 - 1$',
          'Resta, cambiando el signo de cada término del segundo:\n$4x^2 - 12x + 9 - x^2 + 1$\n$= 3x^2 - 12x + 10$',
          'Comprueba con $x = 1$: la expresión original y el resultado valen 1.\n$(-1)^2 - 0 = 1$\n$3 - 12 + 10 = 1$',
        ],
        answer: '$3x^2 - 12x + 10$',
      },
      en: {
        statement: 'Write the following expression in the form $ax^2 + bx + c$.\n$(2x - 3)^2 - (x + 1)(x - 1)$',
        steps: [
          'Expand the square:\n$(2x - 3)^2 = 4x^2 - 12x + 9$',
          'The other product is a difference of squares:\n$(x + 1)(x - 1) = x^2 - 1$',
          'Subtract, changing the sign of each term of the second:\n$4x^2 - 12x + 9 - x^2 + 1$\n$= 3x^2 - 12x + 10$',
          'Check with $x = 1$: the original expression and the result are both 1.\n$(-1)^2 - 0 = 1$\n$3 - 12 + 10 = 1$',
        ],
        answer: '$3x^2 - 12x + 10$',
      },
    },
    key: [
      {
        label: { es: 'Cuadrado de una suma', en: 'Square of a sum' },
        tex: '(a + b)^2 = a^2 + 2ab + b^2',
      },
      {
        label: { es: 'Diferencia de cuadrados', en: 'Difference of squares' },
        tex: '(a + b)(a - b) = a^2 - b^2',
      },
      {
        label: { es: 'Exponentes', en: 'Exponents' },
        tex: 'x^a \\cdot x^b = x^{a + b}',
      },
    ],
  },
  {
    id: 'nonlinear-equations',
    skill: 'nonlinear-equations',
    title: { es: 'Ecuaciones no lineales y sistemas', en: 'Nonlinear equations and systems' },
    summary: {
      es: 'Ecuaciones cuadráticas, con raíces o con fracciones, y sistemas de una recta con una parábola: resolverlas y contar sus soluciones.',
      en: 'Quadratic, radical and rational equations, and systems of a line with a parabola: solving them and counting their solutions.',
    },
    sections: [
      {
        heading: { es: 'Qué es', en: 'What it is' },
        body: {
          es: [
            'Aquí la incógnita aparece al cuadrado, dentro de una raíz o en un denominador. Puede haber dos soluciones, una o ninguna, y a veces una solución "aparente" que no sirve.',
          ],
          en: [
            'Here the unknown appears squared, under a root or in a denominator. There may be two solutions, one or none, and sometimes an "apparent" solution that does not work.',
          ],
        },
      },
      {
        heading: { es: 'Cómo se resuelve', en: 'How to solve it' },
        body: {
          es: [
            'Una cuadrática $ax^2 + bx + c = 0$ se factoriza si se puede. Si no, usa la fórmula cuadrática:\n$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$\nEl número bajo la raíz, el discriminante $b^2 - 4ac$, dice cuántas soluciones reales hay: si es positivo, dos; si es cero, una; si es negativo, ninguna.',
            'Con raíces, aísla la raíz y eleva al cuadrado; con fracciones, multiplica por el denominador. En los dos casos, comprueba cada resultado en la ecuación original.',
            'En un sistema recta–parábola, iguala las dos expresiones de $y$: queda una cuadrática cuyas soluciones son las $x$ de los puntos de corte.',
          ],
          en: [
            'Factor a quadratic $ax^2 + bx + c = 0$ if you can. If not, use the quadratic formula:\n$x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$\nThe number under the root, the discriminant $b^2 - 4ac$, tells how many real solutions there are: positive, two; zero, one; negative, none.',
            'With roots, isolate the root and square both sides; with fractions, multiply by the denominator. Either way, check every result in the original equation.',
            'In a line–parabola system, set the two expressions for $y$ equal: you get a quadratic whose solutions are the $x$-values of the crossing points.',
          ],
        },
      },
      {
        heading: { es: 'Errores frecuentes', en: 'Common slips' },
        body: {
          es: [
            'Dividir entre $x$ y perder la solución $x = 0$. Olvidar el $\\pm$ al sacar raíz cuadrada. Quedarse con una solución que anula un denominador o que no cumple la ecuación con raíz.',
          ],
          en: [
            'Dividing by $x$ and losing the solution $x = 0$. Forgetting the $\\pm$ when taking a square root. Keeping a solution that makes a denominator zero or fails the radical equation.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: '¿En qué puntos se cortan la parábola y la recta siguientes?\n$\\begin{aligned}y &= x^2 - 1\\\\ y &= x + 1\\end{aligned}$',
        steps: [
          'Iguala las dos expresiones de $y$ y pasa todo a un lado:\n$x^2 - 1 = x + 1$\n$x^2 - x - 2 = 0$',
          'Factoriza y anula cada factor:\n$(x - 2)(x + 1) = 0$\n$x = 2 \\;\\text{ o }\\; x = -1$',
          'Halla cada $y$ con la recta:\n$y = 2 + 1 = 3$\n$y = -1 + 1 = 0$',
          'Comprueba en la parábola:\n$2^2 - 1 = 3$\n$(-1)^2 - 1 = 0$',
        ],
        answer: '$(2, 3)$ y $(-1, 0)$',
      },
      en: {
        statement: 'Where do the following parabola and line cross?\n$\\begin{aligned}y &= x^2 - 1\\\\ y &= x + 1\\end{aligned}$',
        steps: [
          'Set the two expressions for $y$ equal and move everything to one side:\n$x^2 - 1 = x + 1$\n$x^2 - x - 2 = 0$',
          'Factor and set each factor to zero:\n$(x - 2)(x + 1) = 0$\n$x = 2 \\;\\text{ or }\\; x = -1$',
          'Find each $y$ from the line:\n$y = 2 + 1 = 3$\n$y = -1 + 1 = 0$',
          'Check on the parabola:\n$2^2 - 1 = 3$\n$(-1)^2 - 1 = 0$',
        ],
        answer: '$(2, 3)$ and $(-1, 0)$',
      },
    },
    key: [
      {
        label: { es: 'Fórmula cuadrática', en: 'Quadratic formula' },
        tex: 'x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
      },
      {
        label: { es: 'Discriminante', en: 'Discriminant' },
        tex: '\\Delta = b^2 - 4ac',
      },
    ],
  },
  {
    id: 'nonlinear-functions',
    skill: 'nonlinear-functions',
    title: { es: 'Funciones no lineales', en: 'Nonlinear functions' },
    summary: {
      es: 'Funciones cuadráticas, exponenciales y polinómicas: leer el vértice, los ceros y la razón de crecimiento, y pasar de un contexto al modelo.',
      en: 'Quadratic, exponential and polynomial functions: reading the vertex, the zeros and the growth factor, and going from a context to the model.',
    },
    sections: [
      {
        heading: { es: 'Qué es', en: 'What it is' },
        body: {
          es: [
            'Una cuadrática en forma de vértice y una exponencial se escriben así:\n$f(x) = a(x - h)^2 + k$\n$f(t) = a \\cdot b^t$\nLa cuadrática tiene su vértice en $(h, k)$. La exponencial empieza en $a$ y se multiplica por $b$ en cada unidad de tiempo: crece si $b > 1$ y decrece si $0 < b < 1$.',
          ],
          en: [
            'A quadratic in vertex form and an exponential are written like this:\n$f(x) = a(x - h)^2 + k$\n$f(t) = a \\cdot b^t$\nThe quadratic has its vertex at $(h, k)$. The exponential starts at $a$ and is multiplied by $b$ each unit of time: it grows if $b > 1$ and decays if $0 < b < 1$.',
          ],
        },
      },
      {
        heading: { es: 'Cómo se resuelve', en: 'How to solve it' },
        body: {
          es: [
            'Cada forma de una cuadrática muestra algo: la factorizada $a(x - r)(x - s)$, los ceros $r$ y $s$; la de vértice, el máximo o el mínimo; la estándar $ax^2 + bx + c$, el corte con el eje $y$, que es $c$. El vértice está en:\n$x = -\\dfrac{b}{2a}$',
            'Un aumento del 6 \\% por año es $b = 1.06$; una disminución del 6 \\% es $b = 0.94$. Si algo se duplica cada 3 horas, el modelo es $a \\cdot 2^{t/3}$.',
            'Si $r$ es un cero de un polinomio, $(x - r)$ es uno de sus factores, y al revés.',
          ],
          en: [
            'Each form of a quadratic shows something: factored $a(x - r)(x - s)$, the zeros $r$ and $s$; vertex form, the maximum or minimum; standard $ax^2 + bx + c$, the $y$-intercept $c$. The vertex is at:\n$x = -\\dfrac{b}{2a}$',
            'A 6 \\% increase per year is $b = 1.06$; a 6 \\% decrease is $b = 0.94$. If something doubles every 3 hours, the model is $a \\cdot 2^{t/3}$.',
            'If $r$ is a zero of a polynomial, $(x - r)$ is one of its factors, and the other way round.',
          ],
        },
      },
      {
        heading: { es: 'Errores frecuentes', en: 'Common slips' },
        body: {
          es: [
            'Leer el vértice de $(x + 3)^2$ como $x = 3$ (es $x = -3$). Usar $b = 0.06$ en lugar de $1.06$. Confundir crecimiento lineal (se suma lo mismo) con exponencial (se multiplica por lo mismo).',
          ],
          en: [
            'Reading the vertex of $(x + 3)^2$ as $x = 3$ (it is $x = -3$). Using $b = 0.06$ instead of $1.06$. Confusing linear growth (the same amount is added) with exponential growth (the same factor multiplies).',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'Un cultivo empieza con 500 bacterias y se duplica cada 3 horas. ¿Cuántas habrá a las 9 horas?',
        steps: [
          'Empieza en 500 y se duplica cada 3 horas, así que el modelo es:\n$P(t) = 500 \\cdot 2^{t/3}$',
          'En 9 horas hay $\\tfrac{9}{3} = 3$ duplicaciones:\n$P(9) = 500 \\cdot 2^3 = 500 \\cdot 8 = 4000$',
          'Comprueba paso a paso: 1000 a las 3 horas, 2000 a las 6 y 4000 a las 9.',
        ],
        answer: '4000 bacterias.',
      },
      en: {
        statement: 'A culture starts with 500 bacteria and doubles every 3 hours. How many are there after 9 hours?',
        steps: [
          'It starts at 500 and doubles every 3 hours, so the model is:\n$P(t) = 500 \\cdot 2^{t/3}$',
          'In 9 hours there are $\\tfrac{9}{3} = 3$ doublings:\n$P(9) = 500 \\cdot 2^3 = 500 \\cdot 8 = 4000$',
          'Check step by step: 1000 at 3 hours, 2000 at 6 and 4000 at 9.',
        ],
        answer: '4000 bacteria.',
      },
    },
    key: [
      {
        label: { es: 'Vértice', en: 'Vertex' },
        tex: 'x = -\\dfrac{b}{2a}',
      },
      {
        label: { es: 'Forma de vértice', en: 'Vertex form' },
        tex: 'f(x) = a(x - h)^2 + k',
      },
      {
        label: { es: 'Exponencial', en: 'Exponential' },
        tex: 'f(t) = a \\cdot b^t',
      },
    ],
  },
  {
    id: 'ratios-rates',
    skill: 'ratios-rates',
    title: { es: 'Razones, tasas, proporciones y unidades', en: 'Ratios, rates, proportions and units' },
    summary: {
      es: 'Comparar cantidades con razones, plantear proporciones y convertir unidades sin perderse.',
      en: 'Comparing quantities with ratios, setting up proportions and converting units without getting lost.',
    },
    sections: [
      {
        heading: { es: 'Qué es', en: 'What it is' },
        body: {
          es: [
            'Una razón compara dos cantidades ($3 : 5$); una tasa compara cantidades de distinta unidad (kilómetros por hora, dólares por kilo); una proporción iguala dos razones.',
          ],
          en: [
            'A ratio compares two quantities ($3 : 5$); a rate compares quantities in different units (miles per hour, dollars per pound); a proportion sets two ratios equal.',
          ],
        },
      },
      {
        heading: { es: 'Cómo se resuelve', en: 'How to solve it' },
        body: {
          es: [
            'Para una proporción, escribe las dos razones con las mismas unidades en el mismo lugar y multiplica en cruz.',
            'Para convertir unidades, multiplica por fracciones que valen 1, como $\\dfrac{1000 \\text{ m}}{1 \\text{ km}}$, y tacha las unidades que se repiten arriba y abajo hasta que solo queden las que pide la pregunta.',
          ],
          en: [
            'For a proportion, write both ratios with the same units in the same places and cross-multiply.',
            'To convert units, multiply by fractions worth 1, such as $\\dfrac{1000 \\text{ m}}{1 \\text{ km}}$, and cancel units that appear on top and bottom until only the ones the question asks for remain.',
          ],
        },
      },
      {
        heading: { es: 'Errores frecuentes', en: 'Common slips' },
        body: {
          es: [
            'Invertir una razón (pedir niñas a niños y dar niños a niñas). Convertir unidades al cuadrado o al cubo con el factor sin elevar: $1 \\text{ m}^2 = 10\\,000 \\text{ cm}^2$, no 100.',
          ],
          en: [
            'Flipping a ratio (asked for girls to boys, giving boys to girls). Converting square or cubic units with an unsquared factor: $1 \\text{ m}^2 = 10{,}000 \\text{ cm}^2$, not 100.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'Un auto va a 72 kilómetros por hora. ¿Cuántos metros recorre por segundo?',
        steps: [
          'Multiplica la tasa por fracciones que valen 1, para pasar de kilómetros a metros y de horas a segundos:\n$72\\,\\dfrac{\\text{km}}{\\text{h}} \\cdot \\dfrac{1000\\text{ m}}{1\\text{ km}} \\cdot \\dfrac{1\\text{ h}}{3600\\text{ s}}$',
          'Se tachan los kilómetros y las horas, y queda:\n$\\dfrac{72 \\cdot 1000}{3600} = 20\\;\\dfrac{\\text{m}}{\\text{s}}$',
        ],
        answer: '20 metros por segundo.',
      },
      en: {
        statement: 'A car travels at 72 kilometers per hour. How many meters does it cover per second?',
        steps: [
          'Multiply the rate by fractions equal to 1, to go from kilometers to meters and from hours to seconds:\n$72\\,\\dfrac{\\text{km}}{\\text{h}} \\cdot \\dfrac{1000\\text{ m}}{1\\text{ km}} \\cdot \\dfrac{1\\text{ h}}{3600\\text{ s}}$',
          'Kilometers and hours cancel, which leaves:\n$\\dfrac{72 \\cdot 1000}{3600} = 20\\;\\dfrac{\\text{m}}{\\text{s}}$',
        ],
        answer: '20 meters per second.',
      },
    },
    key: [
      {
        label: { es: 'Proporción: multiplica en cruz', en: 'Proportion: cross-multiply' },
        tex: '\\dfrac{a}{b} = \\dfrac{c}{d} \\;\\Rightarrow\\; ad = bc',
      },
    ],
  },
  {
    id: 'percentages',
    skill: 'percentages',
    title: { es: 'Porcentajes', en: 'Percentages' },
    summary: {
      es: 'Calcular un porcentaje de una cantidad, aumentos y descuentos, cambios sucesivos y hallar el valor original.',
      en: 'Finding a percent of a quantity, increases and discounts, successive changes, and recovering the original value.',
    },
    sections: [
      {
        heading: { es: 'Qué es', en: 'What it is' },
        body: {
          es: [
            '"Por ciento" significa "de cada 100": el 30 \\% de 250 es $0.30 \\cdot 250 = 75$.',
          ],
          en: [
            '"Percent" means "per 100": 30 \\% of 250 is $0.30 \\cdot 250 = 75$.',
          ],
        },
      },
      {
        heading: { es: 'Cómo se resuelve', en: 'How to solve it' },
        body: {
          es: [
            'Usa multiplicadores: subir un 25 \\% es multiplicar por 1.25; bajar un 20 \\%, por 0.80. Los cambios sucesivos se multiplican, no se suman.',
            'Para el valor original, divide: si tras un aumento del 25 \\% el precio es 100, el original era $100 \\div 1.25 = 80$. El cambio porcentual es:\n$\\dfrac{\\text{nuevo} - \\text{original}}{\\text{original}} \\cdot 100$',
          ],
          en: [
            'Use multipliers: a 25 \\% increase means multiplying by 1.25; a 20 \\% decrease, by 0.80. Successive changes multiply; they don’t add.',
            'For the original value, divide: if after a 25 \\% increase the price is 100, the original was $100 \\div 1.25 = 80$. The percent change is:\n$\\dfrac{\\text{new} - \\text{original}}{\\text{original}} \\cdot 100$',
          ],
        },
      },
      {
        heading: { es: 'Errores frecuentes', en: 'Common slips' },
        body: {
          es: [
            'Sumar porcentajes sucesivos ("+25 \\% y −20 \\% es +5 \\%"). Calcular el cambio sobre el valor nuevo en lugar del original. Confundir "puntos porcentuales" con porcentaje.',
          ],
          en: [
            'Adding successive percents ("+25 \\% and −20 \\% is +5 \\%"). Computing the change relative to the new value instead of the original. Confusing "percentage points" with percent.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'Un artículo de \\$80 sube un 25 \\% y luego baja un 20 \\%. ¿Cuál es el precio final?',
        steps: [
          'Tras la subida del 25 \\%:\n$80 \\cdot 1.25 = 100$',
          'Tras la bajada del 20 \\%:\n$100 \\cdot 0.80 = 80$',
          'De una vez, los cambios se multiplican; el cambio neto es 0 \\%, no +5 \\%.\n$80 \\cdot 1.25 \\cdot 0.80 = 80$',
        ],
        answer: '\\$80',
      },
      en: {
        statement: 'An \\$80 item goes up 25 \\% and then down 20 \\%. What is the final price?',
        steps: [
          'After the 25 \\% increase:\n$80 \\cdot 1.25 = 100$',
          'After the 20 \\% decrease:\n$100 \\cdot 0.80 = 80$',
          'In one go, the changes multiply; the net change is 0 \\%, not +5 \\%.\n$80 \\cdot 1.25 \\cdot 0.80 = 80$',
        ],
        answer: '\\$80',
      },
    },
    key: [
      {
        label: { es: 'Subir p %', en: 'Increase by p %' },
        tex: '\\times\\left(1 + \\dfrac{p}{100}\\right)',
      },
      {
        label: { es: 'Bajar p %', en: 'Decrease by p %' },
        tex: '\\times\\left(1 - \\dfrac{p}{100}\\right)',
      },
    ],
  },
  {
    id: 'one-var-data',
    skill: 'one-var-data',
    title: { es: 'Datos de una variable', en: 'One-variable data' },
    summary: {
      es: 'Media, mediana, moda, rango y desviación estándar: calcularlos, leerlos en gráficos y saber cómo cambian con un dato atípico.',
      en: 'Mean, median, mode, range and standard deviation: computing them, reading them from charts, and knowing how an outlier changes them.',
    },
    sections: [
      {
        heading: { es: 'Qué es', en: 'What it is' },
        body: {
          es: [
            'El centro de unos datos se mide con la media (suma entre cantidad) o la mediana (el valor del medio al ordenarlos); la dispersión, con el rango o la desviación estándar.',
          ],
          en: [
            'The center of a data set is measured by the mean (sum divided by count) or the median (the middle value once sorted); the spread, by the range or the standard deviation.',
          ],
        },
      },
      {
        heading: { es: 'Cómo se resuelve', en: 'How to solve it' },
        body: {
          es: [
            'Ordena los datos antes de buscar la mediana; con una cantidad par, es el promedio de los dos del medio. En una tabla de frecuencias, cuenta acumulando hasta llegar a la posición del medio.',
            'Un dato atípico mueve mucho la media y casi nada la mediana. Si piden comparar dispersiones, no hace falta calcular la desviación estándar: basta ver qué datos están más lejos de su centro.',
          ],
          en: [
            'Sort the data before finding the median; with an even count, it is the average of the two middle values. In a frequency table, count up cumulatively to the middle position.',
            'An outlier moves the mean a lot and the median hardly at all. When comparing spreads you rarely need to compute a standard deviation: just see which data sit farther from their center.',
          ],
        },
      },
      {
        heading: { es: 'Errores frecuentes', en: 'Common slips' },
        body: {
          es: [
            'Buscar la mediana sin ordenar. En una tabla de frecuencias, tomar la mediana de los valores en lugar de la de todas las observaciones. Creer que más datos implica más dispersión.',
          ],
          en: [
            'Taking the median without sorting. In a frequency table, taking the median of the listed values instead of all the observations. Thinking that more data means more spread.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'Los datos son 3, 5, 7, 7 y 8. Si se agrega el valor 30, ¿qué pasa con la media y con la mediana?',
        steps: [
          'Antes, la suma es 30 con 5 datos, y la mediana es el tercer valor, 7:\n$\\text{media} = \\dfrac{30}{5} = 6$',
          'Después, la suma es 60 con 6 datos:\n$\\text{media} = \\dfrac{60}{6} = 10$',
          'Ordenados, 3, 5, 7, 7, 8, 30, los dos del medio son 7 y 7:\n$\\text{mediana} = \\dfrac{7 + 7}{2} = 7$',
        ],
        answer: 'La media sube de 6 a 10; la mediana sigue en 7.',
      },
      en: {
        statement: 'The data are 3, 5, 7, 7 and 8. If the value 30 is added, what happens to the mean and to the median?',
        steps: [
          'Before, the sum is 30 with 5 values, and the median is the third value, 7:\n$\\text{mean} = \\dfrac{30}{5} = 6$',
          'After, the sum is 60 with 6 values:\n$\\text{mean} = \\dfrac{60}{6} = 10$',
          'In order, 3, 5, 7, 7, 8, 30, the two middle values are 7 and 7:\n$\\text{median} = \\dfrac{7 + 7}{2} = 7$',
        ],
        answer: 'The mean rises from 6 to 10; the median stays at 7.',
      },
    },
    key: [
      {
        label: { es: 'Media', en: 'Mean' },
        tex: { es: '\\text{media} = \\dfrac{\\text{suma}}{n}', en: '\\text{mean} = \\dfrac{\\text{sum}}{n}' },
      },
    ],
  },
  {
    id: 'two-var-data',
    skill: 'two-var-data',
    title: { es: 'Datos de dos variables', en: 'Two-variable data' },
    summary: {
      es: 'Diagramas de dispersión, rectas y curvas de ajuste: interpretar la pendiente, predecir y leer residuos.',
      en: 'Scatterplots and lines or curves of best fit: interpreting the slope, predicting, and reading residuals.',
    },
    sections: [
      {
        heading: { es: 'Qué es', en: 'What it is' },
        body: {
          es: [
            'Un diagrama de dispersión muestra pares de datos; un modelo (una recta, una exponencial) resume la tendencia y permite predecir.',
          ],
          en: [
            'A scatterplot shows pairs of data; a model (a line, an exponential) sums up the trend and lets you predict.',
          ],
        },
      },
      {
        heading: { es: 'Cómo se resuelve', en: 'How to solve it' },
        body: {
          es: [
            'En un modelo lineal $y = mx + b$, la pendiente es el cambio predicho en $y$ por cada unidad de $x$, y $b$ el valor predicho para $x = 0$. Para predecir, sustituye $x$.',
            'El residuo es el valor real menos el predicho: positivo si el punto queda por encima de la recta, negativo si queda por debajo.',
          ],
          en: [
            'In a linear model $y = mx + b$, the slope is the predicted change in $y$ per unit of $x$, and $b$ the predicted value at $x = 0$. To predict, substitute $x$.',
            'The residual is actual minus predicted: positive if the point is above the line, negative if it is below.',
          ],
        },
      },
      {
        heading: { es: 'Errores frecuentes', en: 'Common slips' },
        body: {
          es: [
            'Hablar de valores exactos cuando el modelo solo predice ("aumenta en promedio"). Restar el residuo al revés. Predecir muy fuera del rango de los datos.',
          ],
          en: [
            'Speaking of exact values when the model only predicts ("increases on average"). Subtracting the residual the wrong way round. Predicting far outside the range of the data.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'El siguiente modelo predice la nota $y$ de un quiz según las horas de estudio $x$. Una estudiante que estudió 4 horas sacó 23. ¿Cuál es su residuo?\n$y = 2.5x + 10$',
        steps: [
          'Valor predicho para $x = 4$:\n$2.5 \\cdot 4 + 10 = 20$',
          'Residuo: el valor real menos el predicho.\n$23 - 20 = 3$',
          'Es positivo: su punto queda 3 unidades por encima de la recta.',
        ],
        answer: '3',
      },
      en: {
        statement: 'The following model predicts the quiz score $y$ from the hours of study $x$. A student who studied 4 hours scored 23. What is her residual?\n$y = 2.5x + 10$',
        steps: [
          'Predicted value for $x = 4$:\n$2.5 \\cdot 4 + 10 = 20$',
          'Residual: the actual value minus the predicted one.\n$23 - 20 = 3$',
          'It is positive: her point lies 3 units above the line.',
        ],
        answer: '3',
      },
    },
    key: [
      {
        label: { es: 'Residuo', en: 'Residual' },
        tex: { es: '\\text{real} - \\text{predicho}', en: '\\text{actual} - \\text{predicted}' },
      },
    ],
  },
  {
    id: 'probability',
    skill: 'probability',
    title: { es: 'Probabilidad y probabilidad condicional', en: 'Probability and conditional probability' },
    summary: {
      es: 'Probabilidades a partir de conteos y de tablas de doble entrada, incluidas las condicionales ("si ya se sabe que...").',
      en: 'Probabilities from counts and two-way tables, including conditional ones ("given that...").',
    },
    sections: [
      {
        heading: { es: 'Qué es', en: 'What it is' },
        body: {
          es: [
            'La probabilidad de un suceso es un número entre 0 y 1:\n$P = \\dfrac{\\text{casos favorables}}{\\text{casos posibles}}$\nUna probabilidad condicional se calcula solo dentro del grupo que ya se conoce.',
          ],
          en: [
            'The probability of an event is a number from 0 to 1:\n$P = \\dfrac{\\text{favorable outcomes}}{\\text{possible outcomes}}$\nA conditional probability is computed only within the group that is already known.',
          ],
        },
      },
      {
        heading: { es: 'Cómo se resuelve', en: 'How to solve it' },
        body: {
          es: [
            'En una tabla de doble entrada, identifica primero el total que va abajo: si dice "de los que practican deporte", el denominador es el total de la fila o columna de deporte, no el total general.',
            'Para sucesos independientes, $P(A \\text{ y } B) = P(A) \\cdot P(B)$.',
          ],
          en: [
            'In a two-way table, first identify the total that goes on the bottom: if it says "of those who play a sport", the denominator is the total of the sport row or column, not the grand total.',
            'For independent events, $P(A \\text{ and } B) = P(A) \\cdot P(B)$.',
          ],
        },
      },
      {
        heading: { es: 'Errores frecuentes', en: 'Common slips' },
        body: {
          es: [
            'Usar el total general como denominador de una probabilidad condicional. Confundir $P(A \\mid B)$ con $P(B \\mid A)$. Contar dos veces las celdas que están en dos grupos.',
          ],
          en: [
            'Using the grand total as the denominator of a conditional probability. Confusing $P(A \\mid B)$ with $P(B \\mid A)$. Counting cells that belong to two groups twice.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'De 50 estudiantes, 30 practican deporte, y 18 de esos 30 también tocan en la banda. Si se elige al azar a uno que practica deporte, ¿qué probabilidad hay de que toque en la banda?',
        steps: [
          'Ya se sabe que practica deporte: el grupo son los 30, no los 50.',
          'De esos 30, 18 tocan en la banda:\n$P = \\dfrac{18}{30} = \\dfrac{3}{5} = 0.6$',
        ],
        answer: '$\\dfrac{3}{5}$, es decir, 0.6',
      },
      en: {
        statement: 'Of 50 students, 30 play a sport, and 18 of those 30 are also in the band. If one of the sport players is chosen at random, what is the probability that this student is in the band?',
        steps: [
          'We already know the student plays a sport: the group is the 30, not the 50.',
          'Of those 30, 18 play in the band:\n$P = \\dfrac{18}{30} = \\dfrac{3}{5} = 0.6$',
        ],
        answer: '$\\dfrac{3}{5}$, that is, 0.6',
      },
    },
    key: [
      {
        label: { es: 'Condicional', en: 'Conditional' },
        tex: { es: 'P(A \\mid B) = \\dfrac{n(A \\text{ y } B)}{n(B)}', en: 'P(A \\mid B) = \\dfrac{n(A \\text{ and } B)}{n(B)}' },
      },
      {
        label: { es: 'Sucesos independientes', en: 'Independent events' },
        tex: { es: 'P(A \\text{ y } B) = P(A) \\cdot P(B)', en: 'P(A \\text{ and } B) = P(A) \\cdot P(B)' },
      },
    ],
  },
  {
    id: 'inference',
    skill: 'inference',
    alsoSkills: [
      'study-design',
    ],
    title: { es: 'Inferencia y margen de error', en: 'Inference and margin of error' },
    summary: {
      es: 'Estimar algo de una población a partir de una muestra aleatoria, y leer qué dice (y qué no) el margen de error.',
      en: 'Estimating something about a population from a random sample, and reading what the margin of error says (and does not say).',
    },
    sections: [
      {
        heading: { es: 'Qué es', en: 'What it is' },
        body: {
          es: [
            'Si una muestra es aleatoria, su proporción o su media sirven para estimar las de toda la población. El margen de error da un intervalo plausible para el valor verdadero.',
          ],
          en: [
            'If a sample is random, its proportion or mean can estimate the population’s. The margin of error gives a plausible interval for the true value.',
          ],
        },
      },
      {
        heading: { es: 'Cómo se resuelve', en: 'How to solve it' },
        body: {
          es: [
            'Estimación: aplica la proporción de la muestra al tamaño de la población. Intervalo: estimación menos y más el margen de error.',
            'Con una muestra más grande (y del mismo tipo), el margen de error suele ser menor. Las conclusiones solo valen para la población de la que se tomó la muestra.',
          ],
          en: [
            'Estimate: apply the sample proportion to the size of the population. Interval: the estimate minus and plus the margin of error.',
            'A larger sample (of the same kind) usually gives a smaller margin of error. Conclusions only apply to the population the sample was drawn from.',
          ],
        },
      },
      {
        heading: { es: 'Muestras y estudios', en: 'Samples and studies' },
        body: {
          es: [
            'Para generalizar, la muestra debe elegirse al azar de la población: así sus resultados valen para esa población, y solo para ella. Una muestra de voluntarios, o de un solo lugar, puede estar sesgada.',
            'Para hablar de causa hace falta un experimento con asignación aleatoria: el investigador reparte al azar quién recibe cada tratamiento. Si solo se observa lo que ya pasa, se habla de asociación, no de causa.',
          ],
          en: [
            'To generalize, the sample must be chosen at random from the population: then its results hold for that population, and only for it. A sample of volunteers, or from a single place, may be biased.',
            'To speak of cause you need an experiment with random assignment: the researcher decides at random who gets each treatment. If you only observe what already happens, you can speak of association, not cause.',
          ],
        },
      },
      {
        heading: { es: 'Errores frecuentes', en: 'Common slips' },
        body: {
          es: [
            'Tratar la estimación como un valor exacto. Pensar que todos los valores del intervalo son seguros o que fuera de él es imposible. Generalizar a otra población distinta de la muestreada.',
          ],
          en: [
            'Treating the estimate as exact. Thinking every value in the interval is certain, or that values outside it are impossible. Generalizing to a population other than the one sampled.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'En una muestra aleatoria de 200 de los 5000 estudiantes de una universidad, 46 prefieren clases en línea. El margen de error es de 4 puntos porcentuales. Estima cuántos estudiantes de la universidad las prefieren.',
        steps: [
          'Proporción de la muestra:\n$\\dfrac{46}{200} = 0.23$',
          'Aplícala a toda la universidad:\n$0.23 \\cdot 5000 = 1150$',
          'Con el margen de 4 puntos, la proporción va de 0.19 a 0.27:\n$0.19 \\cdot 5000 = 950$\n$0.27 \\cdot 5000 = 1350$',
        ],
        answer: 'Unos 1150 (plausiblemente entre 950 y 1350).',
      },
      en: {
        statement: 'In a random sample of 200 of a university’s 5000 students, 46 prefer online classes. The margin of error is 4 percentage points. Estimate how many of the university’s students prefer them.',
        steps: [
          'Sample proportion:\n$\\dfrac{46}{200} = 0.23$',
          'Apply it to the whole university:\n$0.23 \\cdot 5000 = 1150$',
          'With the 4-point margin, the proportion runs from 0.19 to 0.27:\n$0.19 \\cdot 5000 = 950$\n$0.27 \\cdot 5000 = 1350$',
        ],
        answer: 'About 1150 (plausibly between 950 and 1350).',
      },
    },
    key: [
      {
        label: { es: 'Intervalo plausible', en: 'Plausible interval' },
        tex: { es: '\\hat{p} - m \\;\\text{ a }\\; \\hat{p} + m', en: '\\hat{p} - m \\;\\text{ to }\\; \\hat{p} + m' },
      },
    ],
  },
  {
    id: 'area-volume',
    skill: 'area-volume',
    title: { es: 'Área y volumen', en: 'Area and volume' },
    summary: {
      es: 'Áreas de figuras planas y volúmenes de sólidos, con la hoja de fórmulas, y cómo cambian al escalar las medidas.',
      en: 'Areas of plane figures and volumes of solids, with the reference sheet, and how they change when the measurements are scaled.',
    },
    sections: [
      {
        heading: { es: 'Qué es', en: 'What it is' },
        body: {
          es: [
            'El área mide la superficie (unidades al cuadrado) y el volumen, el espacio que ocupa un sólido (unidades al cubo). La hoja de referencia del examen trae las fórmulas de rectángulo, triángulo, círculo, prisma, cilindro, esfera, cono y pirámide.',
          ],
          en: [
            'Area measures surface (square units) and volume the space a solid takes up (cubic units). The test’s reference sheet gives the formulas for rectangles, triangles, circles, prisms, cylinders, spheres, cones and pyramids.',
          ],
        },
        figures: [
          {
            after: 0,
            src: '/guide-images/area-solids.svg',
            alt: {
              es: 'Un prisma de largo ℓ, ancho w y alto h; un cilindro y un cono de radio r y altura h.',
              en: 'A prism of length ℓ, width w and height h; a cylinder and a cone of radius r and height h.',
            },
          },
        ],
      },
      {
        heading: { es: 'Cómo se resuelve', en: 'How to solve it' },
        body: {
          es: [
            'Divide una figura compuesta en piezas conocidas, o resta una pieza a una figura mayor.',
            'Si todas las longitudes se multiplican por $k$, el área y el volumen cambian así:\n$\\text{área} \\times k^2$\n$\\text{volumen} \\times k^3$',
          ],
          en: [
            'Split a composite figure into known pieces, or subtract a piece from a bigger figure.',
            'If every length is multiplied by $k$, area and volume change like this:\n$\\text{area} \\times k^2$\n$\\text{volume} \\times k^3$',
          ],
        },
        figures: [
          {
            after: 0,
            src: '/guide-images/area-composite.svg',
            alt: {
              es: 'Una figura en forma de L de 8 por 6, partida con una línea punteada en dos rectángulos, A₁ de 4 por 3 y A₂ de 8 por 3.',
              en: 'An L-shaped figure 8 by 6, split by a dashed line into two rectangles, A₁ 4 by 3 and A₂ 8 by 3.',
            },
          },
          {
            after: 1,
            src: '/guide-images/area-scale.svg',
            alt: {
              es: 'Un cubo de arista a y otro de arista 2a, hecho de 8 cubos como el primero.',
              en: 'A cube with edge a and another with edge 2a, made of 8 cubes like the first.',
            },
          },
        ],
      },
      {
        heading: { es: 'Errores frecuentes', en: 'Common slips' },
        body: {
          es: [
            'Usar el diámetro como radio. Olvidar el $\\tfrac{1}{3}$ del cono y la pirámide. Al duplicar las medidas, duplicar también el volumen (se multiplica por 8).',
          ],
          en: [
            'Using the diameter as the radius. Forgetting the $\\tfrac{1}{3}$ for cones and pyramids. Doubling the volume when the measurements double (it is multiplied by 8).',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'Un cilindro tiene radio 3 y altura 5. ¿Cuál es su volumen? ¿Y el de otro con el doble de radio y el doble de altura?',
        steps: [
          'El volumen de un cilindro es el área de la base por la altura:\n$V = \\pi r^2 h = \\pi \\cdot 3^2 \\cdot 5 = 45\\pi$',
          'Con el doble de radio y de altura:\n$V = \\pi \\cdot 6^2 \\cdot 10 = 360\\pi$',
          'Comprueba con la escala: las medidas se multiplican por 2, así que el volumen se multiplica por $2^3 = 8$.\n$45\\pi \\cdot 8 = 360\\pi$',
        ],
        answer: '$45\\pi$ y $360\\pi$',
      },
      en: {
        statement: 'A cylinder has radius 3 and height 5. What is its volume? And that of one with twice the radius and twice the height?',
        steps: [
          'The volume of a cylinder is the base area times the height:\n$V = \\pi r^2 h = \\pi \\cdot 3^2 \\cdot 5 = 45\\pi$',
          'With twice the radius and twice the height:\n$V = \\pi \\cdot 6^2 \\cdot 10 = 360\\pi$',
          'Check with the scale: the lengths are multiplied by 2, so the volume is multiplied by $2^3 = 8$.\n$45\\pi \\cdot 8 = 360\\pi$',
        ],
        answer: '$45\\pi$ and $360\\pi$',
      },
    },
    exampleFigure: {
      src: '/guide-images/area-example.svg',
      alt: { es: 'Un cilindro de radio 3 y altura 5.', en: 'A cylinder with radius 3 and height 5.' },
    },
    key: [
      {
        label: { es: 'Cilindro', en: 'Cylinder' },
        tex: 'V = \\pi r^2 h',
      },
      {
        label: { es: 'Cono y pirámide', en: 'Cone and pyramid' },
        tex: 'V = \\tfrac{1}{3}Bh',
      },
      {
        label: { es: 'Esfera', en: 'Sphere' },
        tex: 'V = \\tfrac{4}{3}\\pi r^3',
      },
    ],
  },
  {
    id: 'lines-angles-triangles',
    skill: 'lines-angles-triangles',
    title: { es: 'Rectas, ángulos y triángulos', en: 'Lines, angles and triangles' },
    summary: {
      es: 'Ángulos entre rectas paralelas, la suma de los ángulos de un triángulo, triángulos isósceles, congruentes y semejantes.',
      en: 'Angles formed by parallel lines, the angle sum of a triangle, and isosceles, congruent and similar triangles.',
    },
    sections: [
      {
        heading: { es: 'Qué es', en: 'What it is' },
        body: {
          es: [
            'Los ángulos de un triángulo suman $180^\\circ$, y los de una recta también. Cuando una recta corta dos paralelas, los ángulos correspondientes y los alternos son iguales.',
          ],
          en: [
            'The angles of a triangle add up to $180^\\circ$, and so do the angles on a straight line. When a line crosses two parallel lines, corresponding and alternate angles are equal.',
          ],
        },
        figures: [
          {
            after: 0,
            src: '/guide-images/lines-parallel.svg',
            alt: {
              es: 'Dos rectas paralelas cortadas por una transversal: los ángulos marcados con α son iguales, y α y β suman 180°.',
              en: 'Two parallel lines cut by a transversal: the angles marked α are equal, and α and β add up to 180°.',
            },
          },
        ],
      },
      {
        heading: { es: 'Cómo se resuelve', en: 'How to solve it' },
        body: {
          es: [
            'Marca en la figura cada ángulo que vayas conociendo; casi siempre se llega por cadenas cortas de "suma 180" y "son iguales". Un ángulo exterior de un triángulo es igual a la suma de los dos interiores que no están junto a él.',
            'En triángulos semejantes los ángulos son iguales y los lados correspondientes son proporcionales: plantea la proporción con los lados opuestos a los ángulos iguales.',
          ],
          en: [
            'Mark each angle on the figure as you learn it; you usually get there with short chains of "adds to 180" and "are equal". An exterior angle of a triangle equals the sum of the two interior angles not next to it.',
            'In similar triangles the angles are equal and corresponding sides are proportional: set up the proportion with the sides opposite equal angles.',
          ],
        },
        figures: [
          {
            after: 0,
            src: '/guide-images/lines-exterior.svg',
            alt: {
              es: 'Un triángulo ABC con ángulos a y b; el ángulo exterior en B mide a + b.',
              en: 'A triangle ABC with angles a and b; the exterior angle at B measures a + b.',
            },
          },
          {
            after: 1,
            src: '/guide-images/lines-similar.svg',
            alt: {
              es: 'Dos triángulos semejantes, de lados 2, 3, 4 y 4, 6, 8, con los ángulos iguales marcados.',
              en: 'Two similar triangles, with sides 2, 3, 4 and 4, 6, 8, and the equal angles marked.',
            },
          },
        ],
      },
      {
        heading: { es: 'Errores frecuentes', en: 'Common slips' },
        body: {
          es: [
            'Emparejar lados que no se corresponden en triángulos semejantes. Suponer que una figura está a escala (en el SAT no siempre lo está). Dar por paralelas rectas que el enunciado no dice que lo sean.',
          ],
          en: [
            'Pairing sides that do not correspond in similar triangles. Assuming a figure is drawn to scale (on the SAT it may not be). Treating lines as parallel when the question does not say they are.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'Un triángulo tiene ángulos de $50^\\circ$ y $65^\\circ$. ¿Cuánto mide el tercero, y cuánto el ángulo exterior junto a él?',
        steps: [
          'Los ángulos del triángulo suman $180^\\circ$:\n$180^\\circ - 50^\\circ - 65^\\circ = 65^\\circ$\nHay dos ángulos iguales: el triángulo es isósceles.',
          'El ángulo exterior y el tercer ángulo forman una recta:\n$180^\\circ - 65^\\circ = 115^\\circ$',
          'Comprueba: el ángulo exterior es la suma de los otros dos interiores.\n$50^\\circ + 65^\\circ = 115^\\circ$',
        ],
        answer: '$65^\\circ$ y $115^\\circ$',
      },
      en: {
        statement: 'A triangle has angles of $50^\\circ$ and $65^\\circ$. What is the third angle, and the exterior angle next to it?',
        steps: [
          'The angles of the triangle add up to $180^\\circ$:\n$180^\\circ - 50^\\circ - 65^\\circ = 65^\\circ$\nTwo angles are equal: the triangle is isosceles.',
          'The exterior angle and the third angle form a straight line:\n$180^\\circ - 65^\\circ = 115^\\circ$',
          'Check: the exterior angle is the sum of the other two interior angles.\n$50^\\circ + 65^\\circ = 115^\\circ$',
        ],
        answer: '$65^\\circ$ and $115^\\circ$',
      },
    },
    exampleFigure: {
      src: '/guide-images/lines-example.svg',
      alt: {
        es: 'Un triángulo con ángulos de 50° y 65°; el tercer ángulo y el ángulo exterior junto a él tienen un signo de interrogación.',
        en: 'A triangle with angles of 50° and 65°; the third angle and the exterior angle beside it have a question mark.',
      },
    },
    key: [
      {
        label: { es: 'Ángulos de un triángulo', en: 'Angles of a triangle' },
        tex: 'a + b + c = 180^\\circ',
      },
      {
        label: { es: 'Ángulo exterior', en: 'Exterior angle' },
        tex: 'e = a + b',
      },
      {
        label: { es: 'Semejanza', en: 'Similarity' },
        tex: '\\dfrac{a}{a\'} = \\dfrac{b}{b\'} = \\dfrac{c}{c\'}',
      },
    ],
  },
  {
    id: 'right-triangles-trig',
    skill: 'right-triangles-trig',
    title: { es: 'Triángulos rectángulos y trigonometría', en: 'Right triangles and trigonometry' },
    summary: {
      es: 'El teorema de Pitágoras, los triángulos especiales, seno, coseno y tangente, y los radianes.',
      en: 'The Pythagorean theorem, special right triangles, sine, cosine and tangent, and radians.',
    },
    sections: [
      {
        heading: { es: 'Qué es', en: 'What it is' },
        body: {
          es: [
            'En un triángulo rectángulo, con $c$ la hipotenusa, se cumple el teorema de Pitágoras:\n$a^2 + b^2 = c^2$',
            'Respecto de un ángulo agudo $\\theta$, las razones trigonométricas son:\n$\\sin\\theta = \\dfrac{\\text{opuesto}}{\\text{hipotenusa}}$\n$\\cos\\theta = \\dfrac{\\text{adyacente}}{\\text{hipotenusa}}$\n$\\tan\\theta = \\dfrac{\\text{opuesto}}{\\text{adyacente}}$',
          ],
          en: [
            'In a right triangle, with $c$ the hypotenuse, the Pythagorean theorem holds:\n$a^2 + b^2 = c^2$',
            'For an acute angle $\\theta$, the trigonometric ratios are:\n$\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$\n$\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$\n$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$',
          ],
        },
        figures: [
          {
            after: 0,
            src: '/guide-images/trig-pythagoras.svg',
            alt: {
              es: 'Un triángulo rectángulo con catetos a y b e hipotenusa c.',
              en: 'A right triangle with legs a and b and hypotenuse c.',
            },
          },
          {
            after: 1,
            src: { es: '/guide-images/trig-ratios-es.svg', en: '/guide-images/trig-ratios-en.svg' },
            alt: {
              es: 'Un triángulo rectángulo con un ángulo θ: el cateto opuesto, el adyacente y la hipotenusa.',
              en: 'A right triangle with an angle θ: the opposite leg, the adjacent leg and the hypotenuse.',
            },
          },
        ],
      },
      {
        heading: { es: 'Cómo se resuelve', en: 'How to solve it' },
        body: {
          es: [
            'Los dos triángulos especiales vienen en la hoja de referencia. En el de $30^\\circ$-$60^\\circ$-$90^\\circ$ los lados son $1 : \\sqrt{3} : 2$, y en el de $45^\\circ$-$45^\\circ$-$90^\\circ$, $1 : 1 : \\sqrt{2}$.',
            'Los dos ángulos agudos son complementarios, así que el seno de uno es el coseno del otro:\n$\\sin x^\\circ = \\cos(90 - x)^\\circ$\nPara pasar de grados a radianes, multiplica por $\\dfrac{\\pi}{180}$.',
          ],
          en: [
            'The two special triangles are on the reference sheet. In the $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle the sides are $1 : \\sqrt{3} : 2$, and in the $45^\\circ$-$45^\\circ$-$90^\\circ$ triangle, $1 : 1 : \\sqrt{2}$.',
            'The two acute angles are complementary, so the sine of one is the cosine of the other:\n$\\sin x^\\circ = \\cos(90 - x)^\\circ$\nTo turn degrees into radians, multiply by $\\dfrac{\\pi}{180}$.',
          ],
        },
        figures: [
          {
            after: 0,
            src: '/guide-images/trig-special.svg',
            alt: {
              es: 'Los triángulos especiales: 45°-45°-90° con lados 1, 1 y √2, y 30°-60°-90° con lados 1, √3 y 2.',
              en: 'The special triangles: 45°-45°-90° with sides 1, 1 and √2, and 30°-60°-90° with sides 1, √3 and 2.',
            },
          },
          {
            after: 1,
            src: '/guide-images/trig-complement.svg',
            alt: {
              es: 'Un triángulo rectángulo con ángulos agudos x° y (90 − x)°; el lado a es opuesto al primero y adyacente al segundo.',
              en: 'A right triangle with acute angles x° and (90 − x)°; side a is opposite the first and adjacent to the second.',
            },
          },
        ],
      },
      {
        heading: { es: 'Errores frecuentes', en: 'Common slips' },
        body: {
          es: [
            'Tomar un cateto como hipotenusa. Confundir opuesto y adyacente al cambiar de ángulo. En el $30$-$60$-$90$, poner $\\sqrt{3}$ frente al ángulo de $30^\\circ$ (va frente al de $60^\\circ$).',
          ],
          en: [
            'Taking a leg as the hypotenuse. Mixing up opposite and adjacent when switching angles. In the $30$-$60$-$90$ triangle, putting $\\sqrt{3}$ opposite the $30^\\circ$ angle (it goes opposite $60^\\circ$).',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'Un triángulo rectángulo tiene hipotenusa 10 y un ángulo de $30^\\circ$. ¿Cuánto miden los catetos?',
        steps: [
          'El cateto opuesto al ángulo de $30^\\circ$:\n$10 \\sin 30^\\circ = 10 \\cdot \\dfrac{1}{2} = 5$',
          'El cateto adyacente:\n$10 \\cos 30^\\circ = 10 \\cdot \\dfrac{\\sqrt{3}}{2} = 5\\sqrt{3}$',
          'Comprueba con Pitágoras:\n$5^2 + (5\\sqrt{3})^2 = 25 + 75$\n$= 100 = 10^2$',
        ],
        answer: '$5$ y $5\\sqrt{3}$',
      },
      en: {
        statement: 'A right triangle has hypotenuse 10 and a $30^\\circ$ angle. How long are the legs?',
        steps: [
          'The leg opposite the $30^\\circ$ angle:\n$10 \\sin 30^\\circ = 10 \\cdot \\dfrac{1}{2} = 5$',
          'The adjacent leg:\n$10 \\cos 30^\\circ = 10 \\cdot \\dfrac{\\sqrt{3}}{2} = 5\\sqrt{3}$',
          'Check with the Pythagorean theorem:\n$5^2 + (5\\sqrt{3})^2 = 25 + 75$\n$= 100 = 10^2$',
        ],
        answer: '$5$ and $5\\sqrt{3}$',
      },
    },
    exampleFigure: {
      src: '/guide-images/trig-example.svg',
      alt: {
        es: 'Un triángulo rectángulo con hipotenusa 10 y un ángulo de 30°; los dos catetos tienen un signo de interrogación.',
        en: 'A right triangle with hypotenuse 10 and a 30° angle; both legs have a question mark.',
      },
    },
    key: [
      {
        label: { es: 'Pitágoras', en: 'Pythagorean theorem' },
        tex: 'a^2 + b^2 = c^2',
      },
      {
        label: { es: 'Seno', en: 'Sine' },
        tex: { es: '\\sin\\theta = \\dfrac{\\text{op.}}{\\text{hip.}}', en: '\\sin\\theta = \\dfrac{\\text{opp.}}{\\text{hyp.}}' },
      },
      {
        label: { es: 'Coseno', en: 'Cosine' },
        tex: { es: '\\cos\\theta = \\dfrac{\\text{ady.}}{\\text{hip.}}', en: '\\cos\\theta = \\dfrac{\\text{adj.}}{\\text{hyp.}}' },
      },
      {
        label: { es: 'Complementarios', en: 'Complementary' },
        tex: '\\sin x^\\circ = \\cos(90 - x)^\\circ',
      },
    ],
  },
  {
    id: 'circles',
    skill: 'circles',
    title: { es: 'Circunferencias', en: 'Circles' },
    summary: {
      es: 'Longitud, área, arcos y sectores, ángulos en la circunferencia, tangentes y la ecuación de una circunferencia.',
      en: 'Circumference, area, arcs and sectors, angles in a circle, tangents, and the equation of a circle.',
    },
    sections: [
      {
        heading: { es: 'Qué es', en: 'What it is' },
        body: {
          es: [
            'Con radio $r$, la longitud de la circunferencia es $2\\pi r$ y el área del círculo, $\\pi r^2$. Un arco o un sector de ángulo central $\\theta$ es esta fracción de la longitud o del área:\n$\\dfrac{\\theta}{360^\\circ}$',
            'La circunferencia de centro $(h, k)$ y radio $r$ tiene esta ecuación:\n$(x - h)^2 + (y - k)^2 = r^2$',
          ],
          en: [
            'With radius $r$, the circumference is $2\\pi r$ and the area is $\\pi r^2$. An arc or a sector with central angle $\\theta$ is this fraction of the circumference or of the area:\n$\\dfrac{\\theta}{360^\\circ}$',
            'The circle with center $(h, k)$ and radius $r$ has this equation:\n$(x - h)^2 + (y - k)^2 = r^2$',
          ],
        },
        figures: [
          {
            after: 0,
            src: '/guide-images/circle-sector.svg',
            alt: {
              es: 'Un círculo de radio r con un sector sombreado de ángulo central θ y su arco marcado.',
              en: 'A circle of radius r with a shaded sector of central angle θ and its arc marked.',
            },
          },
          {
            after: 1,
            src: '/guide-images/circle-equation.svg',
            alt: {
              es: 'Una circunferencia en el plano xy, con centro (h, k) y radio r.',
              en: 'A circle in the xy-plane, with center (h, k) and radius r.',
            },
          },
        ],
      },
      {
        heading: { es: 'Cómo se resuelve', en: 'How to solve it' },
        body: {
          es: [
            'Un ángulo inscrito mide la mitad del ángulo central que abarca el mismo arco.',
            'Una tangente es perpendicular al radio en el punto de contacto, lo que suele formar un triángulo rectángulo.',
            'Si la ecuación viene desarrollada, completa el cuadrado en $x$ y en $y$ para leer el centro y el radio.',
          ],
          en: [
            'An inscribed angle is half the central angle that spans the same arc.',
            'A tangent line is perpendicular to the radius at the point of contact, which often gives a right triangle.',
            'If the equation comes expanded, complete the square in $x$ and in $y$ to read the center and the radius.',
          ],
        },
        figures: [
          {
            after: 0,
            src: '/guide-images/circle-inscribed.svg',
            alt: {
              es: 'Una circunferencia de centro O: el ángulo central que abarca un arco mide 2θ y el ángulo inscrito que abarca el mismo arco mide θ.',
              en: 'A circle with center O: the central angle spanning an arc measures 2θ and the inscribed angle spanning the same arc measures θ.',
            },
          },
          {
            after: 1,
            src: '/guide-images/circle-tangent.svg',
            alt: {
              es: 'Una circunferencia de centro O y una recta tangente en el punto T, perpendicular al radio r.',
              en: 'A circle with center O and a tangent line at point T, perpendicular to the radius r.',
            },
          },
        ],
      },
      {
        heading: { es: 'Errores frecuentes', en: 'Common slips' },
        body: {
          es: [
            'Leer el centro de $(x + 3)^2$ como $x = 3$ (es $-3$). Dar $r^2$ como radio. Al completar el cuadrado, sumar a un solo lado de la ecuación.',
          ],
          en: [
            'Reading the center from $(x + 3)^2$ as $x = 3$ (it is $-3$). Giving $r^2$ as the radius. Adding to only one side of the equation when completing the square.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'Halla el centro y el radio de la siguiente circunferencia.\n$x^2 + y^2 - 6x + 4y - 3 = 0$',
        steps: [
          'Agrupa los términos en $x$ y en $y$:\n$(x^2 - 6x) + (y^2 + 4y) = 3$',
          'Completa los cuadrados sumando 9 y 4 a los dos lados:\n$(x - 3)^2 + (y + 2)^2 = 16$',
          'Lee el centro y el radio, que es la raíz de 16:\n$(h, k) = (3, -2)$\n$r = \\sqrt{16} = 4$',
        ],
        answer: 'Centro $(3, -2)$, radio 4.',
      },
      en: {
        statement: 'Find the center and radius of the following circle.\n$x^2 + y^2 - 6x + 4y - 3 = 0$',
        steps: [
          'Group the $x$ terms and the $y$ terms:\n$(x^2 - 6x) + (y^2 + 4y) = 3$',
          'Complete the squares by adding 9 and 4 to both sides:\n$(x - 3)^2 + (y + 2)^2 = 16$',
          'Read the center and the radius, the square root of 16:\n$(h, k) = (3, -2)$\n$r = \\sqrt{16} = 4$',
        ],
        answer: 'Center $(3, -2)$, radius 4.',
      },
    },
    key: [
      {
        label: { es: 'Ecuación', en: 'Equation' },
        tex: '(x - h)^2 + (y - k)^2 = r^2',
      },
      {
        label: { es: 'Arco', en: 'Arc length' },
        tex: '\\dfrac{\\theta}{360^\\circ} \\cdot 2\\pi r',
      },
      {
        label: { es: 'Sector', en: 'Sector area' },
        tex: '\\dfrac{\\theta}{360^\\circ} \\cdot \\pi r^2',
      },
    ],
  },
];

/** The guide with this id, or null. */
export const guideById = (id) => SAT_GUIDES.find((g) => g.id === id) ?? null;

/** The guide that teaches a skill (its own, or one that also covers it), or null. */
export const guideForSkill = (skillId) => SAT_GUIDES.find((g) => g.skill === skillId || g.alsoSkills?.includes(skillId)) ?? null;

/** Route of a guide. */
export const guideTo = (id) => `/sat/guias/${encodeURIComponent(id)}`;
