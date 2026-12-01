// Olimpiada problem-solving strategies (PLAN F4-4): short lessons in Spanish and
// English, each with an original worked example, solved twice. Same format and house
// rules as the SAT guides (./sat.js), without a skill. Routes: /olimpiada/estrategias/<id>
// and /primaria/estrategias/<id>.

export const OLIMPIADA_STRATEGIES = [
  {
    id: 'examen',
    title: { es: 'Cómo enfrentar el examen', en: 'How to approach the exam' },
    summary: {
      es: 'Cómo repartir el tiempo y cuándo conviene responder aunque no estés seguro.',
      en: 'How to spend your time, and when it pays to answer even if you are not sure.',
    },
    sections: [
      {
        heading: { es: 'Reparte el tiempo', en: 'Spend your time well' },
        body: {
          es: [
            'El examen tiene $30$ problemas en $75$ minutos: $2{,}5$ minutos por problema. Los fáciles salen en menos, y ese tiempo es el que gastas en los difíciles.',
            'Haz una primera pasada con lo que ves claro y marca el resto para revisar. Un problema de $3$ puntos que sabes hacer vale más que uno de $5$ que no sabes empezar.',
          ],
          en: [
            'The exam has $30$ problems in $75$ minutes: $2.5$ minutes per problem. The easy ones take less, and that is the time you spend on the hard ones.',
            'Make a first pass with what you see clearly and mark the rest for review. A $3$-point problem you can do is worth more than a $5$-point one you cannot begin.',
          ],
        },
      },
      {
        heading: { es: '¿Adivinar o dejar en blanco?', en: 'Guess or leave it blank?' },
        body: {
          es: [
            'Un error resta la cuarta parte de lo que vale el problema. Con cinco opciones, adivinar a ciegas no gana ni pierde en promedio: aciertas una de cada cinco veces, y eso compensa justo los cuatro errores.',
            'Pero si descartas aunque sea una opción, responder ya conviene: entre cuatro, ganas en promedio un dieciseisavo de lo que vale el problema. Si no puedes descartar ninguna, déjalo en blanco.',
          ],
          en: [
            'A wrong answer loses a quarter of what the problem is worth. With five choices, a blind guess neither gains nor loses on average: you are right one time in five, and that exactly makes up for the four misses.',
            'But if you can eliminate even one choice, answering pays: among four, you gain on average a sixteenth of what the problem is worth. If you cannot eliminate any, leave it blank.',
          ],
        },
      },
    ],
    example: null,
  },
  {
    id: 'hacia-atras',
    title: { es: 'Trabajar hacia atrás', en: 'Work backwards' },
    summary: {
      es: 'Cuando conoces el final de una historia, deshaz los pasos desde allí.',
      en: 'When you know how a story ends, undo the steps from there.',
    },
    sections: [
      {
        heading: { es: 'Cuándo usarla', en: 'When to use it' },
        body: {
          es: [
            'El enunciado describe una serie de pasos y te da el resultado final, pero pregunta por el comienzo. Plantear la ecuación se complica; deshacer los pasos, no.',
          ],
          en: [
            'The problem describes a series of steps and gives you the final result, but asks about the start. Writing the equation gets messy; undoing the steps does not.',
          ],
        },
      },
      {
        heading: { es: 'Cómo se hace', en: 'How it works' },
        body: {
          es: [
            'Empieza por el último paso y aplica la operación contraria: lo que se sumó se resta, lo que se dividió se multiplica. Sigue el orden inverso y, al terminar, comprueba tu respuesta hacia adelante.',
          ],
          en: [
            'Start from the last step and apply the opposite operation: what was added is subtracted, what was divided is multiplied. Go in reverse order and, when you finish, check your answer going forward.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'Ana entra en tres tiendas. En cada una gasta la mitad del dinero que lleva y $1$ dólar más. Al salir de la tercera le quedan $2$ dólares. ¿Con cuánto dinero empezó?',
        steps: [
          'En cada tienda queda la mitad del dinero menos $1$. Para deshacerlo, se suma $1$ y se multiplica por $2$.',
          'Antes de la tercera tienda tenía:\n$(2 + 1) \\cdot 2 = 6$',
          'Antes de la segunda:\n$(6 + 1) \\cdot 2 = 14$',
          'Antes de la primera:\n$(14 + 1) \\cdot 2 = 30$',
          'Comprueba hacia adelante: de $30$ gasta $16$ y quedan $14$; gasta $8$ y quedan $6$; gasta $4$ y quedan $2$.',
        ],
        answer: '$30$ dólares.',
      },
      en: {
        statement: 'Ana goes into three shops. In each one she spends half the money she has plus $1$ more dollar. When she leaves the third she has $2$ dollars left. How much money did she start with?',
        steps: [
          'In each shop, what is left is half the money minus $1$. To undo it, add $1$ and multiply by $2$.',
          'Before the third shop she had:\n$(2 + 1) \\cdot 2 = 6$',
          'Before the second:\n$(6 + 1) \\cdot 2 = 14$',
          'Before the first:\n$(14 + 1) \\cdot 2 = 30$',
          'Check forward: from $30$ she spends $16$ and $14$ are left; she spends $8$ and $6$ are left; she spends $4$ and $2$ are left.',
        ],
        answer: '$30$ dollars.',
      },
    },
  },
  {
    id: 'descartar',
    title: { es: 'Descartar opciones', en: 'Eliminate choices' },
    summary: {
      es: 'Las opciones también son información: muchas caen sin hacer toda la cuenta.',
      en: 'The choices are information too: many fall without doing the whole calculation.',
    },
    sections: [
      {
        heading: { es: 'Cuándo usarla', en: 'When to use it' },
        body: {
          es: [
            'Siempre que la cuenta completa sea larga, o cuando no veas el camino. Y recuerda: con una sola opción descartada, responder ya conviene.',
          ],
          en: [
            'Whenever the full calculation is long, or when you cannot see the way. And remember: with a single choice eliminated, answering already pays.',
          ],
        },
      },
      {
        heading: { es: 'Qué mirar', en: 'What to look at' },
        body: {
          es: [
            'La última cifra, si es par o impar, si es múltiplo de $3$ o de $9$, el signo y el tamaño aproximado. Si piden un valor, también puedes probar cada opción en el enunciado.',
          ],
          en: [
            'The last digit, whether it is even or odd, whether it is a multiple of $3$ or $9$, the sign and the rough size. If they ask for a value, you can also try each choice in the problem.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: '¿Cuál de estos números es igual al siguiente producto?\n$347 \\cdot 26$\n$\\begin{array}{ll}\\text{(A) } 6022 & \\text{(B) } 9022\\\\ \\text{(C) } 9023 & \\text{(D) } 9026\\\\ \\text{(E) } 90\\,022 & \\end{array}$',
        steps: [
          'Mira la última cifra. Como $7 \\cdot 6 = 42$, el producto termina en $2$: quedan (A), (B) y (E).',
          'Mira el tamaño. El producto se parece a este otro:\n$350 \\cdot 25 = 8750$\nEso descarta (A), que es demasiado pequeña, y (E), que es demasiado grande.',
        ],
        answer: '(B) $9022$, sin hacer la multiplicación.',
      },
      en: {
        statement: 'Which of these numbers equals the following product?\n$347 \\cdot 26$\n$\\begin{array}{ll}\\text{(A) } 6022 & \\text{(B) } 9022\\\\ \\text{(C) } 9023 & \\text{(D) } 9026\\\\ \\text{(E) } 90\\,022 & \\end{array}$',
        steps: [
          'Look at the last digit. Since $7 \\cdot 6 = 42$, the product ends in $2$: (A), (B) and (E) are left.',
          'Look at the size. The product is close to this one:\n$350 \\cdot 25 = 8750$\nThat rules out (A), which is too small, and (E), which is too large.',
        ],
        answer: '(B) $9022$, without doing the multiplication.',
      },
    },
  },
  {
    id: 'patrones',
    title: { es: 'Buscar patrones', en: 'Look for patterns' },
    summary: {
      es: 'Si algo se repite, el lugar número 100 o 2026 deja de ser un problema.',
      en: 'If something repeats, place number 100 or 2026 stops being a problem.',
    },
    sections: [
      {
        heading: { es: 'Cuándo usarla', en: 'When to use it' },
        body: {
          es: [
            'Piden un término muy lejano, la última cifra de una potencia enorme o algo que pasa una y otra vez. Nadie espera que lo calcules todo: espera que encuentres el ciclo.',
          ],
          en: [
            'They ask for a very distant term, the last digit of a huge power, or something that happens over and over. Nobody expects you to compute it all: they expect you to find the cycle.',
          ],
        },
      },
      {
        heading: { es: 'Cómo se hace', en: 'How it works' },
        body: {
          es: [
            'Escribe los primeros casos hasta que algo se repita y cuenta cuánto mide el ciclo. Luego divide el lugar que te piden entre esa medida: el resto dice en qué punto del ciclo caes. Si el resto es $0$, caes en el último.',
          ],
          en: [
            'Write the first cases until something repeats and count how long the cycle is. Then divide the place they ask for by that length: the remainder tells you where in the cycle you land. If the remainder is $0$, you land on the last one.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'Sabiendo el siguiente desarrollo decimal, ¿qué cifra ocupa el lugar $100$ después de la coma?\n$\\dfrac{1}{7} = 0{,}142857\\,142857\\dots$',
        steps: [
          'El bloque $142857$ se repite, y mide $6$ cifras.',
          'Divide el lugar entre la medida del ciclo:\n$100 = 6 \\cdot 16 + 4$\nDespués de $16$ bloques completos faltan $4$ cifras.',
          'La cuarta cifra del bloque $1, 4, 2, 8, 5, 7$ es $8$.',
        ],
        answer: 'La cifra $8$.',
      },
      en: {
        statement: 'Given the following decimal expansion, which digit is in place $100$ after the decimal point?\n$\\dfrac{1}{7} = 0.142857\\,142857\\dots$',
        steps: [
          'The block $142857$ repeats, and it is $6$ digits long.',
          'Divide the place by the length of the cycle:\n$100 = 6 \\cdot 16 + 4$\nAfter $16$ whole blocks, $4$ more digits are needed.',
          'The fourth digit of the block $1, 4, 2, 8, 5, 7$ is $8$.',
        ],
        answer: 'The digit $8$.',
      },
    },
  },
  {
    id: 'dibujar',
    title: { es: 'Hacer un dibujo', en: 'Draw a picture' },
    summary: {
      es: 'Un dibujo rápido convierte un enunciado largo en algo que se ve.',
      en: 'A quick sketch turns a long statement into something you can see.',
    },
    sections: [
      {
        heading: { es: 'Cuándo usarla', en: 'When to use it' },
        body: {
          es: [
            'En geometría, siempre; pero también en problemas de distancias, de orden, de personas en fila o de grupos que se cruzan. Si el enunciado no trae figura, hazla tú.',
          ],
          en: [
            'In geometry, always; but also in problems about distances, order, people in a line or overlapping groups. If the problem has no figure, draw your own.',
          ],
        },
      },
      {
        heading: { es: 'Cómo se hace', en: 'How it works' },
        body: {
          es: [
            'No tiene que ser bonito, solo correcto. Pon sobre el dibujo todos los datos y llama con una letra a lo que no conoces. Muchas veces una figura difícil es la resta de dos fáciles.',
          ],
          en: [
            'It does not need to be pretty, only correct. Put all the data on the sketch and name what you do not know with a letter. Often a hard shape is the difference of two easy ones.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'Un jardín rectangular de $6$ m por $4$ m está rodeado por un camino de $1$ m de ancho. ¿Cuál es el área del camino?',
        steps: [
          'Dibuja el jardín y, alrededor, el borde exterior del camino. El camino añade $1$ m a cada lado, así que el rectángulo grande mide $8$ m por $6$ m.',
          'El camino es el rectángulo grande menos el jardín:\n$8 \\cdot 6 - 6 \\cdot 4 = 48 - 24 = 24$',
        ],
        answer: '$24$ m².',
      },
      en: {
        statement: 'A rectangular garden measuring $6$ m by $4$ m is surrounded by a path $1$ m wide. What is the area of the path?',
        steps: [
          'Draw the garden and, around it, the outer edge of the path. The path adds $1$ m on each side, so the large rectangle is $8$ m by $6$ m.',
          'The path is the large rectangle minus the garden:\n$8 \\cdot 6 - 6 \\cdot 4 = 48 - 24 = 24$',
        ],
        answer: '$24$ m².',
      },
    },
    exampleFigure: {
      src: '/guide-images/strategy-garden.svg',
      alt: {
        es: 'El jardín de 6 por 4, en verde, dentro de un rectángulo de 8 por 6; el camino de 1 m de ancho lo rodea.',
        en: 'The 6 by 4 garden, in green, inside an 8 by 6 rectangle; the 1 m wide path goes around it.',
      },
    },
  },
  {
    id: 'casos-pequenos',
    title: { es: 'Probar casos pequeños', en: 'Try small cases' },
    summary: {
      es: 'Si el número del problema asusta, resuelve primero el mismo problema con números pequeños.',
      en: 'If the number in the problem is scary, first solve the same problem with small numbers.',
    },
    sections: [
      {
        heading: { es: 'Cuándo usarla', en: 'When to use it' },
        body: {
          es: [
            'El enunciado habla de $50$ números, $100$ personas o $2026$ pasos. El tamaño es lo de menos: la idea es la misma con $2$, $3$ o $4$.',
          ],
          en: [
            'The problem talks about $50$ numbers, $100$ people or $2026$ steps. The size hardly matters: the idea is the same with $2$, $3$ or $4$.',
          ],
        },
      },
      {
        heading: { es: 'Cómo se hace', en: 'How it works' },
        body: {
          es: [
            'Resuelve los casos $1$, $2$, $3$ y $4$, y ponlos en una lista ordenada. Busca la regla que los une, compruébala con un caso más y entonces aplícala al número grande.',
          ],
          en: [
            'Solve the cases $1$, $2$, $3$ and $4$, and put them in an ordered list. Look for the rule that links them, test it with one more case, and then apply it to the large number.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: '¿Cuánto suman los primeros $50$ números impares?\n$1 + 3 + 5 + \\dots + 99$',
        steps: [
          'Resuelve los primeros casos:\n$1 = 1$\n$1 + 3 = 4$\n$1 + 3 + 5 = 9$\n$1 + 3 + 5 + 7 = 16$',
          'Salen los cuadrados perfectos: con $n$ números, la suma parece ser $n^2$.',
          'Compruébalo con un caso más:\n$16 + 9 = 25 = 5^2$',
          'Con $50$ números:\n$50^2 = 2500$',
        ],
        answer: '$2500$.',
      },
      en: {
        statement: 'What is the sum of the first $50$ odd numbers?\n$1 + 3 + 5 + \\dots + 99$',
        steps: [
          'Work out the first cases:\n$1 = 1$\n$1 + 3 = 4$\n$1 + 3 + 5 = 9$\n$1 + 3 + 5 + 7 = 16$',
          'They are the perfect squares: with $n$ numbers, the sum seems to be $n^2$.',
          'Check it with one more case:\n$16 + 9 = 25 = 5^2$',
          'With $50$ numbers:\n$50^2 = 2500$',
        ],
        answer: '$2500$.',
      },
    },
  },
  {
    id: 'paridad',
    title: { es: 'Pensar en pares e impares', en: 'Think about even and odd' },
    summary: {
      es: 'A veces lo que no cambia responde la pregunta sin probar ningún caso.',
      en: 'Sometimes what never changes answers the question without trying a single case.',
    },
    sections: [
      {
        heading: { es: 'Cuándo usarla', en: 'When to use it' },
        body: {
          es: [
            'Te preguntan si algo es posible, o qué valores puede tomar el resultado, y hay demasiados caminos para probarlos todos.',
          ],
          en: [
            'You are asked whether something is possible, or which values a result can take, and there are too many paths to try them all.',
          ],
        },
      },
      {
        heading: { es: 'Cómo se hace', en: 'How it works' },
        body: {
          es: [
            'Busca algo que no cambie con cada paso, como si un total es par o impar. Sumar o restar un mismo número da siempre un resultado de la misma paridad. Si el final que piden tiene otra paridad, es imposible.',
          ],
          en: [
            'Look for something each step leaves unchanged, such as whether a total is even or odd. Adding or subtracting the same number always gives a result of the same parity. If the end they ask for has the other parity, it is impossible.',
          ],
        },
      },
    ],
    example: {
      es: {
        statement: 'Una rana empieza en el $0$ de la recta numérica y da $6$ saltos: de $1$, $2$, $3$, $4$, $5$ y $6$ unidades, en ese orden, cada uno a la izquierda o a la derecha, como quiera. ¿Puede terminar en el $0$?',
        steps: [
          'Cambiar la dirección de un salto de $k$ unidades cambia el final en $2k$, un número par. Así que todos los finales posibles tienen la misma paridad.',
          'Si salta siempre a la derecha, termina en un número impar:\n$1 + 2 + 3 + 4 + 5 + 6 = 21$',
          'Entonces siempre termina en un número impar, y $0$ es par.',
        ],
        answer: 'No puede.',
      },
      en: {
        statement: 'A frog starts at $0$ on the number line and makes $6$ jumps: of $1$, $2$, $3$, $4$, $5$ and $6$ units, in that order, each to the left or to the right, as it likes. Can it finish at $0$?',
        steps: [
          'Turning a jump of $k$ units the other way changes the end point by $2k$, an even number. So every possible end point has the same parity.',
          'If it always jumps right, it ends on an odd number:\n$1 + 2 + 3 + 4 + 5 + 6 = 21$',
          'So it always ends on an odd number, and $0$ is even.',
        ],
        answer: 'It cannot.',
      },
    },
  },
];

/** The lesson with this id, or null. */
export const strategyById = (id) => OLIMPIADA_STRATEGIES.find((s) => s.id === id) ?? null;

/** Route of a lesson under a path (`base` = /olimpiada or /primaria); no id = the list. */
export const strategyTo = (id, base = '/olimpiada') => (id ? `${base}/estrategias/${encodeURIComponent(id)}` : `${base}/estrategias`);
