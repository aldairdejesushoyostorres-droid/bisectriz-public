// Olimpiada · 3.er año de secundaria (PLAN F4-2). Original problems: written from
// scratch for this bank, each solved by hand (explanation) and a second time
// independently (check). Format: ./schema.js.
//
// Batch 5/8 (1-25): geometry 6, numbers 5, algebra 4, counting 4, logic 4, patterns 2;
// 9 easy, 8 medium, 8 hard. Figures: scripts/olimpiada/secondary-figures.mjs.
// Part 2 (41-60, 2026-11-13, the year grows to 60): problems where the figure is the data;
// geometry 5, numbers 4, logic 3, counting 3, algebra 3, patterns 2; 6 easy, 7 medium, 7 hard.

const s3 = (n, topic, difficulty, body) => ({
  id: `ol-s3-${String(n).padStart(3, '0')}`,
  stage: 'secondary',
  grade: 3,
  topic,
  difficulty,
  ...body,
  source: 'original',
});

const same = (list) => ({ es: list, en: list });

export const S3_PROBLEMS = [
  s3(1, 'numbers', 'easy', {
    question: {
      es: '¿Cuánto vale la siguiente expresión?\n$0{,}25 \\cdot 12 + \\dfrac{2}{5} \\cdot 10$',
      en: 'What is the value of the following expression?\n$0.25 \\cdot 12 + \\dfrac{2}{5} \\cdot 10$',
    },
    options: same(['$7$', '$8$', '$9$', '$10$', '$12$']),
    correctAnswer: 'A',
    hint: {
      es: '$0{,}25$ es la cuarta parte.',
      en: '$0.25$ is one quarter.',
    },
    explanation: {
      es: '$0{,}25 \\cdot 12 = 3$ y $\\dfrac{2}{5} \\cdot 10 = 4$, así que el resultado es $3 + 4 = 7$.',
      en: '$0.25 \\cdot 12 = 3$ and $\\dfrac{2}{5} \\cdot 10 = 4$, so the result is $3 + 4 = 7$.',
    },
    check: 'Calculé la expresión con fracciones exactas en código: 7.',
  }),

  s3(2, 'numbers', 'easy', {
    question: {
      es: '¿Cuánto vale la siguiente expresión?\n$\\dfrac{2^5 \\cdot 3^5}{6^4}$',
      en: 'What is the value of the following expression?\n$\\dfrac{2^5 \\cdot 3^5}{6^4}$',
    },
    options: same(['$1$', '$2$', '$3$', '$5$', '$6$']),
    correctAnswer: 'E',
    hint: {
      es: '$2^5 \\cdot 3^5 = (2 \\cdot 3)^5$.',
      en: '$2^5 \\cdot 3^5 = (2 \\cdot 3)^5$.',
    },
    explanation: {
      es: '$2^5 \\cdot 3^5 = 6^5$, y $\\dfrac{6^5}{6^4} = 6$.',
      en: '$2^5 \\cdot 3^5 = 6^5$, and $\\dfrac{6^5}{6^4} = 6$.',
    },
    check: 'Calculé 32 · 243 = 7776 y lo dividí entre 1296: 6.',
  }),

  s3(3, 'numbers', 'medium', {
    question: {
      es: 'La suma de dos números primos es $999$. ¿Cuál es el mayor de los dos?',
      en: 'The sum of two prime numbers is $999$. What is the larger of the two?',
    },
    options: same(['$499$', '$503$', '$887$', '$991$', '$997$']),
    correctAnswer: 'E',
    hint: {
      es: '$999$ es impar. ¿Qué pasa con la suma de dos números impares?',
      en: '$999$ is odd. What happens when you add two odd numbers?',
    },
    explanation: {
      es: 'Dos impares suman un par, así que uno de los primos es par, y el único primo par es $2$. El otro es $999 - 2 = 997$, que es primo.',
      en: 'Two odd numbers add up to an even number, so one of the primes is even, and the only even prime is $2$. The other is $999 - 2 = 997$, which is prime.',
    },
    check: 'Recorrí todos los pares de primos que suman 999: solo 2 + 997.',
  }),

  s3(4, 'numbers', 'hard', {
    question: {
      es: 'Dos enteros positivos $a < b$ tienen producto $360$ y máximo común divisor $6$. ¿Cuántas parejas $(a, b)$ cumplen esto?',
      en: 'Two positive integers $a < b$ have product $360$ and greatest common divisor $6$. How many pairs $(a, b)$ satisfy this?',
    },
    options: same(['$1$', '$2$', '$3$', '$4$', '$6$']),
    correctAnswer: 'B',
    hint: {
      es: 'Escribe $a = 6x$ y $b = 6y$, con $x$ e $y$ sin divisores comunes.',
      en: 'Write $a = 6x$ and $b = 6y$, where $x$ and $y$ share no common divisor.',
    },
    explanation: {
      es: 'Si $a = 6x$ y $b = 6y$, entonces $36xy = 360$, o sea $xy = 10$, con $x < y$ sin divisores comunes. Sirven $(1, 10)$ y $(2, 5)$, que dan las parejas $(6, 60)$ y $(12, 30)$.',
      en: 'If $a = 6x$ and $b = 6y$, then $36xy = 360$, so $xy = 10$, with $x < y$ sharing no divisor. Both $(1, 10)$ and $(2, 5)$ work, giving the pairs $(6, 60)$ and $(12, 30)$.',
    },
    check: 'Recorrí los divisores a de 360 con a < b = 360/a y calculé el MCD: solo (6, 60) y (12, 30).',
  }),

  s3(5, 'numbers', 'hard', {
    question: {
      es: 'El número de cuatro cifras $7a2b$ (donde $a$ y $b$ son cifras) es múltiplo de $72$. ¿Cuál es el mayor valor posible de ese número?',
      en: 'The four-digit number $7a2b$ (where $a$ and $b$ are digits) is a multiple of $72$. What is the largest possible value of that number?',
    },
    options: same(['$7128$', '$7320$', '$7524$', '$7728$', '$7920$']),
    correctAnswer: 'E',
    hint: {
      es: 'Un múltiplo de $72$ es múltiplo de $8$ y de $9$ a la vez.',
      en: 'A multiple of $72$ is a multiple of both $8$ and $9$.',
    },
    explanation: {
      es: 'Por el $9$: $7 + a + 2 + b$ es múltiplo de $9$, así que $a + b = 0$, $9$ o $18$. Por el $8$: el número formado por $a2b$ es múltiplo de $8$, y para eso $2b$ debe ser múltiplo de $4$ y $b$ par. Si $a = 9$ entonces $b = 0$ y $920 = 8 \\cdot 115$ sirve: el número es $7920 = 72 \\cdot 110$, y es el mayor porque $a$ no puede ser más que $9$ (con $a = 9$, $b = 9$ daría un impar).',
      en: 'For $9$: $7 + a + 2 + b$ is a multiple of $9$, so $a + b = 0$, $9$ or $18$. For $8$: the number $a2b$ is a multiple of $8$, which needs $2b$ to be a multiple of $4$ and $b$ even. If $a = 9$ then $b = 0$ and $920 = 8 \\cdot 115$ works: the number is $7920 = 72 \\cdot 110$, and it is the largest because $a$ cannot exceed $9$ (with $a = 9$, $b = 9$ would be odd).',
    },
    check: 'Recorrí los múltiplos de 72 entre 7000 y 7999 buscando decenas 2: solo 7128 y 7920.',
  }),

  s3(6, 'algebra', 'easy', {
    question: {
      es: 'Simplifica la siguiente expresión.\n$(x + 3)^2 - (x - 3)^2$',
      en: 'Simplify the following expression.\n$(x + 3)^2 - (x - 3)^2$',
    },
    options: same(['$0$', '$18$', '$6x$', '$12x$', '$2x^2 + 18$']),
    correctAnswer: 'D',
    hint: {
      es: 'Desarrolla cada cuadrado: $(x + 3)^2 = x^2 + 6x + 9$.',
      en: 'Expand each square: $(x + 3)^2 = x^2 + 6x + 9$.',
    },
    explanation: {
      es: '$(x^2 + 6x + 9) - (x^2 - 6x + 9) = 12x$. La opción $2x^2 + 18$ suma los cuadrados en vez de restarlos.',
      en: '$(x^2 + 6x + 9) - (x^2 - 6x + 9) = 12x$. The choice $2x^2 + 18$ adds the squares instead of subtracting them.',
    },
    check: 'Evalué las dos expresiones para x de −10 a 10 en código: coinciden con 12x siempre.',
  }),

  s3(7, 'algebra', 'easy', {
    question: {
      es: 'Si $a + b = 7$ y $ab = 10$, ¿cuánto vale $a^2 + b^2$?',
      en: 'If $a + b = 7$ and $ab = 10$, what is the value of $a^2 + b^2$?',
    },
    options: same(['$17$', '$29$', '$39$', '$49$', '$59$']),
    correctAnswer: 'B',
    hint: {
      es: 'Eleva al cuadrado $a + b = 7$.',
      en: 'Square both sides of $a + b = 7$.',
    },
    explanation: {
      es: '$(a + b)^2 = a^2 + 2ab + b^2$, así que $49 = a^2 + b^2 + 20$ y $a^2 + b^2 = 29$. También: $a$ y $b$ son $2$ y $5$, y $4 + 25 = 29$.',
      en: '$(a + b)^2 = a^2 + 2ab + b^2$, so $49 = a^2 + b^2 + 20$ and $a^2 + b^2 = 29$. Or: $a$ and $b$ are $2$ and $5$, and $4 + 25 = 29$.',
    },
    check: 'Busqué a y b enteros con suma 7 y producto 10 (2 y 5) y calculé 4 + 25 = 29.',
  }),

  s3(8, 'algebra', 'medium', {
    question: {
      es: 'Dos números suman $20$ y la diferencia de sus cuadrados es $80$. ¿Cuál es el mayor de los dos?',
      en: 'Two numbers add up to $20$, and the difference of their squares is $80$. What is the larger of the two?',
    },
    options: same(['$12$', '$14$', '$15$', '$16$', '$18$']),
    correctAnswer: 'A',
    hint: {
      es: '$a^2 - b^2 = (a + b)(a - b)$.',
      en: '$a^2 - b^2 = (a + b)(a - b)$.',
    },
    explanation: {
      es: '$80 = (a + b)(a - b) = 20(a - b)$, así que $a - b = 4$. Con $a + b = 20$ resulta $a = 12$ y $b = 8$. Comprobación: $144 - 64 = 80$.',
      en: '$80 = (a + b)(a - b) = 20(a - b)$, so $a - b = 4$. With $a + b = 20$ we get $a = 12$ and $b = 8$. Check: $144 - 64 = 80$.',
    },
    check: 'Probé cada opción como a, con b = 20 − a: solo 12 da a² − b² = 80.',
  }),

  s3(9, 'algebra', 'hard', {
    question: {
      es: 'Los números reales $x$ e $y$ cumplen la siguiente ecuación.\n$x^2 + y^2 = 2x + 4y - 5$\n¿Cuánto vale $x + y$?',
      en: 'The real numbers $x$ and $y$ satisfy the following equation.\n$x^2 + y^2 = 2x + 4y - 5$\nWhat is the value of $x + y$?',
    },
    options: same(['$2$', '$3$', '$4$', '$5$', '$6$']),
    correctAnswer: 'B',
    hint: {
      es: 'Pasa todo a la izquierda y completa dos cuadrados.',
      en: 'Move everything to the left side and complete two squares.',
    },
    explanation: {
      es: 'La ecuación equivale a $(x^2 - 2x + 1) + (y^2 - 4y + 4) = 0$, o sea $(x - 1)^2 + (y - 2)^2 = 0$. Dos cuadrados suman $0$ solo si ambos son $0$: $x = 1$, $y = 2$, y $x + y = 3$.',
      en: 'The equation is the same as $(x^2 - 2x + 1) + (y^2 - 4y + 4) = 0$, that is, $(x - 1)^2 + (y - 2)^2 = 0$. Two squares add up to $0$ only if both are $0$: $x = 1$, $y = 2$, and $x + y = 3$.',
    },
    check: 'Busqué en una malla fina de x e y entre −10 y 10 (paso 0,05): solo (1, 2) cumple la ecuación.',
  }),

  s3(10, 'geometry', 'easy', {
    question: {
      es: 'Una circunferencia mide $10\\pi$ cm de largo. ¿Cuál es el área del círculo?',
      en: 'A circle has a circumference of $10\\pi$ cm. What is its area?',
    },
    options: same(['$5\\pi$ cm$^2$', '$10\\pi$ cm$^2$', '$20\\pi$ cm$^2$', '$25\\pi$ cm$^2$', '$100\\pi$ cm$^2$']),
    correctAnswer: 'D',
    hint: {
      es: 'De $2\\pi r = 10\\pi$ sale el radio.',
      en: 'From $2\\pi r = 10\\pi$ you get the radius.',
    },
    explanation: {
      es: '$2\\pi r = 10\\pi$ da $r = 5$ cm, y el área es $\\pi r^2 = 25\\pi$ cm$^2$. La opción $100\\pi$ usa el diámetro como si fuera el radio.',
      en: '$2\\pi r = 10\\pi$ gives $r = 5$ cm, and the area is $\\pi r^2 = 25\\pi$ cm$^2$. The choice $100\\pi$ uses the diameter as if it were the radius.',
    },
    check: 'Probé radios de 1 a 20 con 2r = 10: solo r = 5, y r² = 25.',
  }),

  s3(11, 'geometry', 'easy', {
    question: {
      es: 'Un poste de $6$ m proyecta una sombra de $4$ m. A la misma hora, un árbol cercano proyecta una sombra de $10$ m. ¿Cuánto mide el árbol?',
      en: 'A $6$ m pole casts a $4$ m shadow. At the same time, a nearby tree casts a $10$ m shadow. How tall is the tree?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-011.svg',
      alt: { es: 'Un poste de 6 m con una sombra de 4 m y, al lado, un árbol con una sombra de 10 m; la altura del árbol tiene un signo de interrogación.', en: 'A 6 m pole with a 4 m shadow and, beside it, a tree with a 10 m shadow; the tree\'s height has a question mark.' },
    },
    options: same(['$10$ m', '$12$ m', '$15$ m', '$18$ m', '$20$ m']),
    correctAnswer: 'C',
    hint: {
      es: 'A la misma hora, altura y sombra están en la misma razón para los dos.',
      en: 'At the same time, height and shadow are in the same ratio for both.',
    },
    explanation: {
      es: 'Los triángulos son semejantes: $\\dfrac{6}{4} = \\dfrac{h}{10}$, así que $h = 15$ m. La opción $12$ m suma los $6$ m de diferencia entre sombras al poste, y eso no respeta la razón.',
      en: 'The triangles are similar: $\\dfrac{6}{4} = \\dfrac{h}{10}$, so $h = 15$ m. The choice $12$ m adds the $6$ m difference in shadows to the pole, which ignores the ratio.',
    },
    check: 'Calculé la razón altura/sombra del poste (1,5) y la multipliqué por 10: 15.',
  }),

  s3(12, 'geometry', 'medium', {
    question: {
      es: 'El área total de un cubo es $54$ cm$^2$. ¿Cuál es su volumen?',
      en: 'The total surface area of a cube is $54$ cm$^2$. What is its volume?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-012.svg',
      alt: { es: 'Un cubo.', en: 'A cube.' },
    },
    options: same(['$27$ cm$^3$', '$36$ cm$^3$', '$54$ cm$^3$', '$64$ cm$^3$', '$81$ cm$^3$']),
    correctAnswer: 'A',
    hint: {
      es: 'Un cubo tiene $6$ caras cuadradas iguales.',
      en: 'A cube has $6$ equal square faces.',
    },
    explanation: {
      es: 'Cada cara tiene $54 \\div 6 = 9$ cm$^2$, así que la arista mide $3$ cm y el volumen es $3^3 = 27$ cm$^3$.',
      en: 'Each face has area $54 \\div 6 = 9$ cm$^2$, so the edge is $3$ cm and the volume is $3^3 = 27$ cm$^3$.',
    },
    check: 'Probé aristas de 1 a 20: solo 3 da 6a² = 54, y 3³ = 27.',
  }),

  s3(13, 'geometry', 'medium', {
    question: {
      es: 'En un círculo de radio $13$ cm, una cuerda mide $24$ cm. ¿A qué distancia del centro está la cuerda?',
      en: 'In a circle of radius $13$ cm, a chord is $24$ cm long. How far is the chord from the center?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-013.svg',
      alt: { es: 'Un círculo de radio 13 con una cuerda de 24; la distancia del centro a la cuerda está punteada y tiene un signo de interrogación.', en: 'A circle of radius 13 with a chord of 24; the distance from the center to the chord is dashed and has a question mark.' },
    },
    options: same(['$5$ cm', '$6$ cm', '$8$ cm', '$10$ cm', '$12$ cm']),
    correctAnswer: 'A',
    hint: {
      es: 'La perpendicular desde el centro corta la cuerda por la mitad.',
      en: 'The perpendicular from the center cuts the chord in half.',
    },
    explanation: {
      es: 'La perpendicular desde el centro forma un triángulo rectángulo con hipotenusa $13$ (el radio) y un cateto de $12$ (media cuerda). La distancia es $\\sqrt{169 - 144} = 5$ cm.',
      en: 'The perpendicular from the center forms a right triangle with hypotenuse $13$ (the radius) and one leg of $12$ (half the chord). The distance is $\\sqrt{169 - 144} = 5$ cm.',
    },
    check: 'Puse el centro en (0, 0) y la cuerda en y = 5: corta el círculo en x = ±12, y la cuerda mide 24.',
  }),

  s3(14, 'geometry', 'hard', {
    question: {
      es: 'En el cuadrado $ABCD$ de lado $12$ cm, $M$ es el punto medio de $BC$ y $N$ es el punto medio de $CD$. ¿Cuál es el área del triángulo $AMN$?',
      en: 'In square $ABCD$ with side $12$ cm, $M$ is the midpoint of $BC$ and $N$ is the midpoint of $CD$. What is the area of triangle $AMN$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-014.svg',
      alt: { es: 'Un cuadrado ABCD de 12 cm de lado; M es el punto medio de BC, N el de CD, y el triángulo AMN está sombreado.', en: 'A square ABCD with 12 cm sides; M is the midpoint of BC, N that of CD, and triangle AMN is shaded.' },
    },
    options: same(['$36$ cm$^2$', '$42$ cm$^2$', '$48$ cm$^2$', '$54$ cm$^2$', '$60$ cm$^2$']),
    correctAnswer: 'D',
    hint: {
      es: 'Réstale al cuadrado los tres triángulos rectángulos que quedan fuera de $AMN$.',
      en: 'Subtract from the square the three right triangles outside $AMN$.',
    },
    explanation: {
      es: 'Fuera de $AMN$ quedan $ABM$ (catetos $12$ y $6$, área $36$), $ADN$ (también $36$) y $CMN$ (catetos $6$ y $6$, área $18$). El área pedida es $144 - 36 - 36 - 18 = 54$ cm$^2$.',
      en: 'Outside $AMN$ are $ABM$ (legs $12$ and $6$, area $36$), $ADN$ (also $36$) and $CMN$ (legs $6$ and $6$, area $18$). The area is $144 - 36 - 36 - 18 = 54$ cm$^2$.',
    },
    check: 'Con coordenadas A(0, 0), M(12, 6), N(6, 12) la fórmula del determinante da 54.',
  }),

  s3(15, 'geometry', 'hard', {
    question: {
      es: 'Un trapecio isósceles tiene bases de $10$ cm y $22$ cm, y sus lados no paralelos miden $10$ cm cada uno. ¿Cuál es su área?',
      en: 'An isosceles trapezoid has bases of $10$ cm and $22$ cm, and its two non-parallel sides measure $10$ cm each. What is its area?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-015.svg',
      alt: { es: 'Un trapecio isósceles con bases de 10 cm y 22 cm y lados no paralelos de 10 cm.', en: 'An isosceles trapezoid with bases of 10 cm and 22 cm and non-parallel sides of 10 cm.' },
    },
    options: same(['$96$ cm$^2$', '$128$ cm$^2$', '$160$ cm$^2$', '$176$ cm$^2$', '$220$ cm$^2$']),
    correctAnswer: 'B',
    hint: {
      es: 'Traza las dos alturas desde la base menor. ¿Cuánto mide lo que sobra a cada lado de la base mayor?',
      en: 'Draw the two heights from the shorter base. How long is what remains on each side of the longer base?',
    },
    explanation: {
      es: 'Las alturas dejan a cada lado un trozo de $(22 - 10) \\div 2 = 6$ cm, y forman triángulos rectángulos con hipotenusa $10$: la altura mide $\\sqrt{100 - 36} = 8$ cm. Área: $\\dfrac{10 + 22}{2} \\cdot 8 = 128$ cm$^2$.',
      en: 'The heights leave a piece of $(22 - 10) \\div 2 = 6$ cm on each side, forming right triangles with hypotenuse $10$: the height is $\\sqrt{100 - 36} = 8$ cm. Area: $\\dfrac{10 + 22}{2} \\cdot 8 = 128$ cm$^2$.',
    },
    check: 'Con vértices (0, 0), (22, 0), (16, 8), (6, 8) comprobé los lados (10 y 10) y la fórmula de Gauss dio 128.',
  }),

  s3(16, 'counting', 'easy', {
    question: {
      es: 'Un código tiene dos vocales distintas seguidas de una cifra par (el $0$ cuenta como par). ¿Cuántos códigos hay?',
      en: 'A code has two different vowels followed by an even digit ($0$ counts as even). How many codes are there?',
    },
    options: same(['$25$', '$50$', '$75$', '$100$', '$125$']),
    correctAnswer: 'D',
    hint: {
      es: 'Hay $5$ vocales y $5$ cifras pares.',
      en: 'There are $5$ vowels and $5$ even digits.',
    },
    explanation: {
      es: 'Primera vocal: $5$ opciones; segunda, distinta: $4$; cifra par ($0, 2, 4, 6, 8$): $5$. Total: $5 \\cdot 4 \\cdot 5 = 100$.',
      en: 'First vowel: $5$ choices; second, different: $4$; even digit ($0, 2, 4, 6, 8$): $5$. Total: $5 \\cdot 4 \\cdot 5 = 100$.',
    },
    check: 'Generé en código todas las combinaciones de vocal, vocal distinta y cifra par: 100.',
  }),

  s3(17, 'counting', 'medium', {
    question: {
      es: 'De un grupo de $5$ chicas y $4$ chicos se quiere elegir una comisión de $2$ chicas y $2$ chicos. ¿De cuántas formas se puede hacer?',
      en: 'From a group of $5$ girls and $4$ boys, a committee of $2$ girls and $2$ boys is to be chosen. In how many ways can this be done?',
    },
    options: same(['$36$', '$60$', '$120$', '$126$', '$240$']),
    correctAnswer: 'B',
    hint: {
      es: 'Cuenta aparte las parejas de chicas y las parejas de chicos.',
      en: 'Count the pairs of girls and the pairs of boys separately.',
    },
    explanation: {
      es: 'Parejas de chicas: $\\dfrac{5 \\cdot 4}{2} = 10$. Parejas de chicos: $\\dfrac{4 \\cdot 3}{2} = 6$. Cada pareja de chicas va con cada pareja de chicos: $10 \\cdot 6 = 60$. La opción $126$ elige $4$ personas cualesquiera, sin fijarse en cuántas son chicas.',
      en: 'Pairs of girls: $\\dfrac{5 \\cdot 4}{2} = 10$. Pairs of boys: $\\dfrac{4 \\cdot 3}{2} = 6$. Each pair of girls goes with each pair of boys: $10 \\cdot 6 = 60$. The choice $126$ picks any $4$ people, without looking at how many are girls.',
    },
    check: 'Recorrí todos los grupos de 4 de las 9 personas y conté los que tienen exactamente 2 chicas: 60.',
  }),

  s3(18, 'counting', 'medium', {
    question: {
      es: '¿Cuántas ordenaciones distintas se pueden formar con las letras de la palabra PAPAS?',
      en: 'How many different arrangements can be made with the letters of the word PAPAS?',
    },
    options: same(['$15$', '$20$', '$24$', '$30$', '$60$']),
    correctAnswer: 'D',
    hint: {
      es: 'Hay dos letras P iguales y dos letras A iguales: cambiarlas entre sí no da nada nuevo.',
      en: 'There are two identical Ps and two identical As: swapping them gives nothing new.',
    },
    explanation: {
      es: 'Con cinco letras distintas habría $5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$ órdenes. Cada palabra se repite $2$ veces por las P y $2$ por las A: $120 \\div 4 = 30$. La opción $60$ solo tiene en cuenta una de las dos letras repetidas.',
      en: 'With five different letters there would be $5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$ orders. Each word repeats $2$ times for the Ps and $2$ for the As: $120 \\div 4 = 30$. The choice $60$ accounts for only one of the two repeated letters.',
    },
    check: 'Generé las 120 permutaciones y guardé las distintas en un conjunto: 30.',
  }),

  s3(19, 'counting', 'hard', {
    question: {
      es: '¿Cuántos números de cuatro cifras tienen cifras que suman $4$?',
      en: 'How many four-digit numbers have digits that add up to $4$?',
    },
    options: same(['$10$', '$15$', '$20$', '$24$', '$35$']),
    correctAnswer: 'C',
    hint: {
      es: 'Separa por la primera cifra, que no puede ser $0$: $1$, $2$, $3$ o $4$.',
      en: 'Split by the first digit, which cannot be $0$: it is $1$, $2$, $3$ or $4$.',
    },
    explanation: {
      es: 'Si la primera cifra es $4$, las otras tres suman $0$: $1$ número. Si es $3$, suman $1$: $3$ números. Si es $2$, suman $2$: $6$ números ($200$ en $3$ órdenes y $110$ en $3$). Si es $1$, suman $3$: $10$ números ($300$ en $3$ órdenes, $210$ en $6$ y $111$). Total: $1 + 3 + 6 + 10 = 20$.',
      en: 'If the first digit is $4$, the other three add up to $0$: $1$ number. If it is $3$, they add up to $1$: $3$ numbers. If it is $2$, they add up to $2$: $6$ numbers ($200$ in $3$ orders and $110$ in $3$). If it is $1$, they add up to $3$: $10$ numbers ($300$ in $3$ orders, $210$ in $6$ and $111$). Total: $1 + 3 + 6 + 10 = 20$.',
    },
    check: 'Recorrí del 1000 al 9999 sumando las cifras: 20 suman 4.',
  }),

  s3(20, 'logic', 'easy', {
    question: {
      es: 'Se sabe que si llueve, el partido se suspende. Hoy el partido no se suspendió. ¿Qué es seguro?',
      en: 'It is known that if it rains, the game is called off. Today the game was not called off. What is certain?',
    },
    options: {
      es: ['Llovió', 'Hizo sol', 'No llovió', 'Nadie fue al partido', 'No se puede saber si llovió'],
      en: ['It rained', 'It was sunny', 'It did not rain', 'Nobody went to the game', 'We cannot tell whether it rained'],
    },
    correctAnswer: 'C',
    hint: {
      es: 'Imagina que sí llovió. ¿Qué habría pasado con el partido?',
      en: 'Imagine it did rain. What would have happened to the game?',
    },
    explanation: {
      es: 'Si hubiera llovido, el partido se habría suspendido, y no se suspendió: entonces no llovió. Eso no significa que hiciera sol: pudo estar nublado.',
      en: 'If it had rained, the game would have been called off, and it was not: so it did not rain. That does not mean it was sunny: it could have been cloudy.',
    },
    check: 'Revisé los 4 casos de llueve/suspendido: el único compatible con las dos frases es no llueve, no suspendido.',
  }),

  s3(21, 'logic', 'medium', {
    question: {
      es: 'Tienes una jarra de $3$ litros, una de $5$ litros y una llave de agua. Cada paso es llenar una jarra, vaciar una jarra o pasar agua de una a otra hasta que la primera se vacíe o la otra se llene. ¿Cuál es el menor número de pasos para que una jarra tenga exactamente $4$ litros?',
      en: 'You have a $3$-liter jug, a $5$-liter jug and a tap. Each step is to fill a jug, empty a jug, or pour from one jug to the other until the first is empty or the other is full. What is the smallest number of steps to get exactly $4$ liters in one jug?',
    },
    options: same(['$6$', '$7$', '$8$', '$9$', '$10$']),
    correctAnswer: 'A',
    hint: {
      es: 'Empieza llenando la de $5$ litros. Al pasarla a la de $3$ litros quedan $2$ litros.',
      en: 'Start by filling the $5$-liter jug. Pouring it into the $3$-liter jug leaves $2$ liters.',
    },
    explanation: {
      es: 'Llena la de $5$, pasa a la de $3$ (quedan $2$), vacía la de $3$, pasa los $2$ a la de $3$, llena la de $5$ y pasa a la de $3$ hasta llenarla (le cabe $1$): quedan $4$ litros. Son $6$ pasos. Empezar por la de $3$ lleva $8$ pasos.',
      en: 'Fill the $5$, pour into the $3$ (leaving $2$), empty the $3$, pour the $2$ into the $3$, fill the $5$ and pour into the $3$ until full (it takes $1$): $4$ liters remain. That is $6$ steps. Starting with the $3$ takes $8$ steps.',
    },
    check: 'Hice una búsqueda por anchura sobre todos los estados (a, b) de las jarras: la distancia a un estado con 4 litros es 6.',
  }),

  s3(22, 'logic', 'medium', {
    question: {
      es: 'Pienso un número de dos cifras. Es múltiplo de $7$, es impar y al sumarle $1$ se obtiene un múltiplo de $5$. ¿Cuánto suman sus cifras?',
      en: 'I am thinking of a two-digit number. It is a multiple of $7$, it is odd, and adding $1$ to it gives a multiple of $5$. What is the sum of its digits?',
    },
    options: same(['$5$', '$9$', '$11$', '$12$', '$13$']),
    correctAnswer: 'E',
    hint: {
      es: 'Si al sumarle $1$ da un múltiplo de $5$, ¿en qué cifra termina el número?',
      en: 'If adding $1$ gives a multiple of $5$, what digit does the number end in?',
    },
    explanation: {
      es: 'Al sumarle $1$ termina en $0$ o en $5$, así que el número termina en $9$ o en $4$; como es impar, termina en $9$. El único múltiplo de $7$ de dos cifras que termina en $9$ es $49$, y sus cifras suman $13$.',
      en: 'Adding $1$ makes it end in $0$ or $5$, so the number ends in $9$ or $4$; since it is odd, it ends in $9$. The only two-digit multiple of $7$ ending in $9$ is $49$, and its digits add up to $13$.',
    },
    check: 'Recorrí del 10 al 99 con las tres condiciones: solo 49.',
  }),

  s3(23, 'logic', 'hard', {
    question: {
      es: 'En un tablero están escritos los números del $1$ al $10$. En cada paso se borran dos números y se escribe su diferencia (el mayor menos el menor). Se repite hasta que queda un solo número. ¿Cuál de estos NO puede ser ese número?',
      en: 'The numbers $1$ to $10$ are written on a board. In each step two numbers are erased and their difference (larger minus smaller) is written. This repeats until a single number is left. Which of these can NOT be that number?',
    },
    options: same(['$1$', '$3$', '$5$', '$7$', '$8$']),
    correctAnswer: 'E',
    hint: {
      es: '¿Qué le pasa a la suma de todos los números en cada paso: cambia si es par o impar?',
      en: 'What happens to the sum of all the numbers in each step: does it change between even and odd?',
    },
    explanation: {
      es: 'Si se cambian $a$ y $b$ por $a - b$, la suma baja $2b$: sigue siendo par o impar igual que antes. Al principio la suma es $55$, impar, así que el último número es impar. Por eso $8$ no puede quedar. Los otros cuatro sí se pueden obtener.',
      en: 'Replacing $a$ and $b$ with $a - b$ lowers the sum by $2b$: it stays even or odd as it was. The sum starts at $55$, which is odd, so the last number is odd. That is why $8$ cannot be left. The other four can all be reached.',
    },
    check: 'Recorrí con memoria todos los estados del tablero desde {1, …, 10}: los finales posibles son los impares del 1 al 9; 1, 3, 5 y 7 se alcanzan y 8 no.',
  }),

  s3(24, 'patterns', 'easy', {
    question: {
      es: 'Con puntos se forman triángulos: el primero tiene $1$ punto, el segundo $3$, el tercero $6$, el cuarto $10$. ¿Cuántos puntos tiene el décimo?',
      en: 'Triangles are formed with dots: the first has $1$ dot, the second $3$, the third $6$, the fourth $10$. How many dots does the tenth have?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-024.svg',
      alt: { es: 'Los primeros números triangulares hechos con puntos: 1, 3, 6 y 10 puntos.', en: 'The first triangular numbers made of dots: 1, 3, 6 and 10 dots.' },
    },
    options: same(['$45$', '$50$', '$55$', '$60$', '$66$']),
    correctAnswer: 'C',
    hint: {
      es: 'Cada triángulo agrega una fila más larga que la anterior: $1 + 2 + 3 + \\dots$',
      en: 'Each triangle adds a row longer than the last: $1 + 2 + 3 + \\dots$',
    },
    explanation: {
      es: 'El décimo tiene $1 + 2 + \\dots + 10 = \\dfrac{10 \\cdot 11}{2} = 55$ puntos. La opción $45$ corresponde al noveno.',
      en: 'The tenth has $1 + 2 + \\dots + 10 = \\dfrac{10 \\cdot 11}{2} = 55$ dots. The choice $45$ is the ninth.',
    },
    check: 'Sumé en un bucle del 1 al 10: 55.',
  }),

  s3(25, 'patterns', 'hard', {
    question: {
      es: 'Una sucesión empieza en $a_1 = 2$, y cada término se obtiene del anterior así:\n$a_{n+1} = 1 - \\dfrac{1}{a_n}$\n¿Cuánto suman los primeros $100$ términos?',
      en: 'A sequence starts with $a_1 = 2$, and each term comes from the previous one like this:\n$a_{n+1} = 1 - \\dfrac{1}{a_n}$\nWhat is the sum of the first $100$ terms?',
    },
    options: same(['$\\dfrac{99}{2}$', '$50$', '$\\dfrac{103}{2}$', '$52$', '$\\dfrac{105}{2}$']),
    correctAnswer: 'C',
    hint: {
      es: 'Calcula los primeros términos: pronto se repiten.',
      en: 'Compute the first few terms: they soon repeat.',
    },
    explanation: {
      es: 'Los términos son $2$, $\\dfrac{1}{2}$, $-1$, $2$, $\\dfrac{1}{2}$, $-1$, …: se repiten cada $3$, y cada grupo suma $\\dfrac{3}{2}$. Hay $33$ grupos completos en $99$ términos, que suman $\\dfrac{99}{2}$, y el término $100$ es $2$. Total: $\\dfrac{99}{2} + 2 = \\dfrac{103}{2}$.',
      en: 'The terms are $2$, $\\dfrac{1}{2}$, $-1$, $2$, $\\dfrac{1}{2}$, $-1$, …: they repeat every $3$, and each group adds up to $\\dfrac{3}{2}$. There are $33$ full groups in $99$ terms, adding up to $\\dfrac{99}{2}$, and term $100$ is $2$. Total: $\\dfrac{99}{2} + 2 = \\dfrac{103}{2}$.',
    },
    check: 'Calculé 100 términos con fracciones exactas y los sumé: 103/2.',
  }),

  // Batch 6/8 (15): geometry 4, numbers 3, algebra 2, counting 2, logic 2, patterns 2;
  // 5 easy, 5 medium, 5 hard. Figures: scripts/olimpiada/secondary-figures.mjs. Closes the year: 40 of 40.
  s3(26, 'numbers', 'easy', {
    question: {
      es: '¿Qué número está exactamente a mitad de camino entre $\\dfrac{1}{3}$ y $\\dfrac{1}{2}$?',
      en: 'Which number is exactly halfway between $\\dfrac{1}{3}$ and $\\dfrac{1}{2}$?',
    },
    options: same(['$\\dfrac{1}{6}$', '$\\dfrac{2}{5}$', '$\\dfrac{5}{12}$', '$\\dfrac{3}{7}$', '$\\dfrac{5}{6}$']),
    correctAnswer: 'C',
    hint: {
      es: 'El punto medio de dos números es su promedio.',
      en: 'The midpoint of two numbers is their average.',
    },
    explanation: {
      es: '$\\dfrac{1}{3} + \\dfrac{1}{2} = \\dfrac{5}{6}$, y la mitad de eso es $\\dfrac{5}{12}$. En doceavos se ve mejor: entre $\\dfrac{4}{12}$ y $\\dfrac{6}{12}$ está $\\dfrac{5}{12}$.',
      en: '$\\dfrac{1}{3} + \\dfrac{1}{2} = \\dfrac{5}{6}$, and half of that is $\\dfrac{5}{12}$. In twelfths it is easier to see: between $\\dfrac{4}{12}$ and $\\dfrac{6}{12}$ lies $\\dfrac{5}{12}$.',
    },
    check: 'Calculé con fracciones exactas la distancia de cada opción a 1/3 y a 1/2: solo 5/12 queda a la misma distancia.',
  }),

  s3(27, 'numbers', 'medium', {
    question: {
      es: '¿Cuántos divisores positivos de $360$ son múltiplos de $6$?',
      en: 'How many positive divisors of $360$ are multiples of $6$?',
    },
    options: same(['$6$', '$8$', '$10$', '$12$', '$15$']),
    correctAnswer: 'D',
    hint: {
      es: 'Escribe cada uno de esos divisores como $6k$. ¿Qué debe cumplir $k$?',
      en: 'Write each of those divisors as $6k$. What must be true of $k$?',
    },
    explanation: {
      es: 'Un divisor de $360$ múltiplo de $6$ es $6k$, donde $k$ divide a $360 \\div 6 = 60$. Como $60 = 2^2 \\cdot 3 \\cdot 5$, tiene $3 \\cdot 2 \\cdot 2 = 12$ divisores, y cada uno da un número distinto.',
      en: 'A divisor of $360$ that is a multiple of $6$ is $6k$, where $k$ divides $360 \\div 6 = 60$. Since $60 = 2^2 \\cdot 3 \\cdot 5$, it has $3 \\cdot 2 \\cdot 2 = 12$ divisors, and each one gives a different number.',
    },
    check: 'Recorrí del 1 al 360 en código y conté los d que dividen a 360 y son múltiplos de 6: 12.',
  }),

  s3(28, 'numbers', 'hard', {
    question: {
      es: '¿Para cuántos enteros positivos $n$, con $n \\neq 3$, el siguiente número es entero (positivo o negativo)?\n$\\dfrac{n + 12}{n - 3}$',
      en: 'For how many positive integers $n$, with $n \\neq 3$, is the following number an integer (positive or negative)?\n$\\dfrac{n + 12}{n - 3}$',
    },
    options: same(['$2$', '$3$', '$4$', '$5$', '$8$']),
    correctAnswer: 'D',
    hint: {
      es: 'Escribe $n + 12 = (n - 3) + 15$ y separa la fracción.',
      en: 'Write $n + 12 = (n - 3) + 15$ and split the fraction.',
    },
    explanation: {
      es: '$\\dfrac{n + 12}{n - 3} = 1 + \\dfrac{15}{n - 3}$, así que $n - 3$ debe dividir a $15$: vale $\\pm 1$, $\\pm 3$, $\\pm 5$ o $\\pm 15$. Eso da $n = 4, 2, 6, 0, 8, -2, 18, -12$. Los positivos son $2, 4, 6, 8, 18$: cinco valores. Si solo se miran los divisores positivos de $15$ se pierde el $n = 2$.',
      en: '$\\dfrac{n + 12}{n - 3} = 1 + \\dfrac{15}{n - 3}$, so $n - 3$ must divide $15$: it is $\\pm 1$, $\\pm 3$, $\\pm 5$ or $\\pm 15$. That gives $n = 4, 2, 6, 0, 8, -2, 18, -12$. The positive ones are $2, 4, 6, 8, 18$: five values. Looking only at the positive divisors of $15$ misses $n = 2$.',
    },
    check: 'Probé todos los n del 1 al 100000 (n ≠ 3) en código: exactamente 2, 4, 6, 8 y 18.',
  }),

  s3(29, 'algebra', 'medium', {
    question: {
      es: 'Un envase tiene $40$ litros de una mezcla con $25\\,\\%$ de jugo y el resto agua. ¿Cuántos litros de jugo puro hay que añadir para que la mezcla tenga $40\\,\\%$ de jugo?',
      en: 'A container holds $40$ liters of a mix that is $25\\,\\%$ juice and the rest water. How many liters of pure juice must be added so that the mix is $40\\,\\%$ juice?',
    },
    options: same(['$10$', '$12$', '$15$', '$18$', '$20$']),
    correctAnswer: 'A',
    hint: {
      es: 'El agua no cambia: siguen siendo $30$ litros.',
      en: 'The water does not change: it is still $30$ liters.',
    },
    explanation: {
      es: 'Hay $30$ litros de agua y $10$ de jugo. Al final el agua debe ser el $60\\,\\%$ del total, así que el total es $30 \\div 0{,}6 = 50$ litros. Hay que añadir $50 - 40 = 10$ litros. Comprobación: $\\dfrac{20}{50} = 40\\,\\%$.',
      en: 'There are $30$ liters of water and $10$ of juice. In the end the water must be $60\\,\\%$ of the total, so the total is $30 \\div 0.6 = 50$ liters. We must add $50 - 40 = 10$ liters. Check: $\\dfrac{20}{50} = 40\\,\\%$.',
    },
    check: 'Probé cada opción con fracciones exactas: (10 + x)/(40 + x) = 2/5 solo con x = 10.',
  }),

  s3(30, 'algebra', 'hard', {
    question: {
      es: 'Si $a - b = 2$ y $a^3 - b^3 = 26$, ¿cuánto vale $ab$?',
      en: 'If $a - b = 2$ and $a^3 - b^3 = 26$, what is the value of $ab$?',
    },
    options: same(['$1$', '$3$', '$4$', '$6$', '$9$']),
    correctAnswer: 'B',
    hint: {
      es: 'Factoriza $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.',
      en: 'Factor $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.',
    },
    explanation: {
      es: 'De $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ sale $a^2 + ab + b^2 = 13$. Además $(a - b)^2 = a^2 - 2ab + b^2 = 4$. Restando las dos igualdades: $3ab = 9$, así que $ab = 3$.',
      en: 'From $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ we get $a^2 + ab + b^2 = 13$. Also $(a - b)^2 = a^2 - 2ab + b^2 = 4$. Subtracting the two equations: $3ab = 9$, so $ab = 3$.',
    },
    check: 'Sustituí a = b + 2 y resolví 6b² + 12b + 8 = 26: b = 1 o b = −3; en ambos casos ab = 3 (pares 3, 1 y −1, −3).',
  }),

  s3(31, 'geometry', 'easy', {
    question: {
      es: 'Un triángulo tiene lados de $7$ cm, $24$ cm y $25$ cm. ¿Cuál es su área?',
      en: 'A triangle has sides of $7$ cm, $24$ cm and $25$ cm. What is its area?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-031.svg',
      alt: { es: 'Un triángulo con lados de 7 cm, 24 cm y 25 cm.', en: 'A triangle with sides of 7 cm, 24 cm and 25 cm.' },
    },
    options: same(['$28$ cm$^2$', '$56$ cm$^2$', '$60$ cm$^2$', '$84$ cm$^2$', '$168$ cm$^2$']),
    correctAnswer: 'D',
    hint: {
      es: 'Compara $7^2 + 24^2$ con $25^2$.',
      en: 'Compare $7^2 + 24^2$ with $25^2$.',
    },
    explanation: {
      es: '$7^2 + 24^2 = 49 + 576 = 625 = 25^2$, así que es un triángulo rectángulo con catetos $7$ y $24$. Su área es $\\dfrac{7 \\cdot 24}{2} = 84$ cm$^2$. La opción $168$ olvida dividir entre $2$.',
      en: '$7^2 + 24^2 = 49 + 576 = 625 = 25^2$, so it is a right triangle with legs $7$ and $24$. Its area is $\\dfrac{7 \\cdot 24}{2} = 84$ cm$^2$. The choice $168$ forgets to divide by $2$.',
    },
    check: 'Fórmula de Herón en código con s = 28: raíz de 28 · 21 · 4 · 3 = 84.',
  }),

  s3(32, 'geometry', 'medium', {
    question: {
      es: 'Un vaso cilíndrico de radio $3$ cm tiene agua hasta una altura de $10$ cm. Toda el agua se vierte en otro cilindro de radio $6$ cm. ¿Qué altura alcanza el agua?',
      en: 'A cylindrical glass of radius $3$ cm holds water up to a height of $10$ cm. All the water is poured into another cylinder of radius $6$ cm. How high does the water reach?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-032.svg',
      alt: { es: 'Un vaso cilíndrico de radio 3 con agua hasta 10, y otro cilindro de radio 6 donde se vierte el agua; la nueva altura tiene un signo de interrogación.', en: 'A cylindrical glass of radius 3 with water up to 10, and another cylinder of radius 6 where the water is poured; the new height has a question mark.' },
    },
    options: {
      es: ['$2{,}5$ cm', '$3$ cm', '$4$ cm', '$5$ cm', '$6$ cm'],
      en: ['$2.5$ cm', '$3$ cm', '$4$ cm', '$5$ cm', '$6$ cm'],
    },
    correctAnswer: 'A',
    hint: {
      es: 'El volumen no cambia. Si el radio se duplica, ¿cuánto crece el área de la base?',
      en: 'The volume does not change. If the radius doubles, how much does the area of the base grow?',
    },
    explanation: {
      es: 'El volumen es $\\pi \\cdot 3^2 \\cdot 10 = 90\\pi$ cm$^3$. En el otro cilindro, $\\pi \\cdot 6^2 \\cdot h = 90\\pi$, así que $h = \\dfrac{90}{36} = 2{,}5$ cm. La base es $4$ veces mayor, no $2$: por eso la opción $5$ cm es un error.',
      en: 'The volume is $\\pi \\cdot 3^2 \\cdot 10 = 90\\pi$ cm$^3$. In the other cylinder, $\\pi \\cdot 6^2 \\cdot h = 90\\pi$, so $h = \\dfrac{90}{36} = 2.5$ cm. The base is $4$ times larger, not $2$: that is why the choice $5$ cm is a mistake.',
    },
    check: 'Razón de áreas de las bases: (6/3)² = 4, y 10 ÷ 4 = 2,5.',
  }),

  s3(33, 'geometry', 'medium', {
    question: {
      es: 'Los lados de un triángulo miden $7$ cm, $12$ cm y $x$ cm, donde $x$ es un número entero. ¿Cuál es la diferencia entre el mayor y el menor perímetro posible?',
      en: 'The sides of a triangle measure $7$ cm, $12$ cm and $x$ cm, where $x$ is a whole number. What is the difference between the largest and the smallest possible perimeter?',
    },
    options: same(['$6$ cm', '$8$ cm', '$10$ cm', '$11$ cm', '$12$ cm']),
    correctAnswer: 'E',
    hint: {
      es: 'Cada lado debe ser menor que la suma de los otros dos. ¿Entre qué valores está $x$?',
      en: 'Each side must be less than the sum of the other two. Between which values does $x$ lie?',
    },
    explanation: {
      es: 'Debe cumplirse $12 - 7 < x < 12 + 7$, es decir, $5 < x < 19$. Entonces $x$ va del $6$ al $18$. Los perímetros son $25$ y $37$ cm, y la diferencia es $12$ cm. Con $x = 5$ o $x = 19$ el triángulo queda aplastado sobre una recta.',
      en: 'We need $12 - 7 < x < 12 + 7$, that is, $5 < x < 19$. So $x$ runs from $6$ to $18$. The perimeters are $25$ and $37$ cm, and the difference is $12$ cm. With $x = 5$ or $x = 19$ the triangle is flattened onto a line.',
    },
    check: 'Probé en código x del 1 al 50 con las tres desigualdades triangulares: perímetros de 25 a 37, diferencia 12.',
  }),

  s3(34, 'geometry', 'hard', {
    question: {
      es: 'El punto $P$ está dentro del rectángulo $ABCD$ y cumple $PA = 3$, $PB = 4$ y $PC = 5$. ¿Cuánto mide $PD$?',
      en: 'Point $P$ lies inside rectangle $ABCD$, with $PA = 3$, $PB = 4$ and $PC = 5$. What is $PD$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-034.svg',
      alt: { es: 'Un rectángulo ABCD con un punto P dentro: PA = 3, PB = 4, PC = 5, y PD tiene un signo de interrogación.', en: 'A rectangle ABCD with a point P inside: PA = 3, PB = 4, PC = 5, and PD has a question mark.' },
    },
    options: same(['$3\\sqrt{2}$', '$2\\sqrt{5}$', '$3\\sqrt{3}$', '$\\sqrt{34}$', '$6$']),
    correctAnswer: 'A',
    hint: {
      es: 'Traza por $P$ paralelas a los lados y usa Pitágoras cuatro veces. Compara $PA^2 + PC^2$ con $PB^2 + PD^2$.',
      en: 'Draw lines through $P$ parallel to the sides and use Pythagoras four times. Compare $PA^2 + PC^2$ with $PB^2 + PD^2$.',
    },
    explanation: {
      es: 'Sean $a$ y $b$ las distancias de $P$ a los lados $AD$ y $BC$, y $c$ y $d$ las distancias a $AB$ y $CD$. Por Pitágoras, $PA^2 = a^2 + c^2$, $PB^2 = b^2 + c^2$, $PC^2 = b^2 + d^2$ y $PD^2 = a^2 + d^2$. Por eso $PA^2 + PC^2 = PB^2 + PD^2$, es decir, $9 + 25 = 16 + PD^2$. Entonces $PD^2 = 18$ y $PD = 3\\sqrt{2}$.',
      en: 'Let $a$ and $b$ be the distances from $P$ to sides $AD$ and $BC$, and $c$ and $d$ the distances to $AB$ and $CD$. By Pythagoras, $PA^2 = a^2 + c^2$, $PB^2 = b^2 + c^2$, $PC^2 = b^2 + d^2$ and $PD^2 = a^2 + d^2$. So $PA^2 + PC^2 = PB^2 + PD^2$, that is, $9 + 25 = 16 + PD^2$. Then $PD^2 = 18$ and $PD = 3\\sqrt{2}$.',
    },
    check: 'Un rectángulo concreto: a² = 8, b² = 15, c² = 1, d² = 10 da PA = 3, PB = 4, PC = 5; lo medí en coordenadas y PD² = 18.',
  }),

  s3(35, 'counting', 'easy', {
    question: {
      es: 'Una bandera tiene $3$ franjas horizontales y hay $4$ colores disponibles. Dos franjas vecinas no pueden ser del mismo color, pero la de arriba y la de abajo sí pueden coincidir. ¿Cuántas banderas distintas se pueden hacer?',
      en: 'A flag has $3$ horizontal stripes and there are $4$ colors available. Two neighboring stripes cannot be the same color, but the top and bottom stripes may match. How many different flags can be made?',
    },
    options: same(['$12$', '$24$', '$36$', '$48$', '$64$']),
    correctAnswer: 'C',
    hint: {
      es: 'Pinta de arriba abajo. ¿Cuántos colores puedes usar en cada franja?',
      en: 'Paint from top to bottom. How many colors can you use for each stripe?',
    },
    explanation: {
      es: 'La franja de arriba tiene $4$ colores posibles. La del medio, $3$ (todos menos el de arriba). La de abajo, $3$ (todos menos el del medio). Total: $4 \\cdot 3 \\cdot 3 = 36$.',
      en: 'The top stripe has $4$ possible colors. The middle one has $3$ (all but the top color). The bottom one has $3$ (all but the middle color). Total: $4 \\cdot 3 \\cdot 3 = 36$.',
    },
    check: 'Generé en código las 64 combinaciones de 3 colores y conté las válidas: 36.',
  }),

  s3(36, 'counting', 'hard', {
    question: {
      es: 'En una fila de $7$ sillas se van a sentar $3$ personas distintas, de modo que no queden dos personas en sillas vecinas. ¿De cuántas maneras pueden sentarse?',
      en: 'Three different people will sit in a row of $7$ chairs so that no two of them are in neighboring chairs. In how many ways can they sit?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-036.svg',
      alt: { es: 'Una fila de 7 sillas vacías.', en: 'A row of 7 empty chairs.' },
    },
    options: same(['$10$', '$24$', '$30$', '$35$', '$60$']),
    correctAnswer: 'E',
    hint: {
      es: 'Coloca primero las $4$ sillas vacías. ¿En cuántos huecos pueden ir las sillas ocupadas?',
      en: 'First place the $4$ empty chairs. How many gaps can the occupied chairs go in?',
    },
    explanation: {
      es: 'Las $4$ sillas vacías en fila dejan $5$ huecos (entre ellas y en los extremos). Las $3$ sillas ocupadas van en huecos distintos: $\\dfrac{5 \\cdot 4 \\cdot 3}{6} = 10$ formas de elegirlos. Las $3$ personas se ordenan de $3 \\cdot 2 \\cdot 1 = 6$ maneras. Total: $10 \\cdot 6 = 60$. La opción $10$ olvida que las personas son distintas.',
      en: 'The $4$ empty chairs in a row leave $5$ gaps (between them and at the ends). The $3$ occupied chairs go in different gaps: $\\dfrac{5 \\cdot 4 \\cdot 3}{6} = 10$ ways to choose them. The $3$ people can be ordered in $3 \\cdot 2 \\cdot 1 = 6$ ways. Total: $10 \\cdot 6 = 60$. The choice $10$ forgets that the people are different.',
    },
    check: 'Recorrí en código todas las formas de asignar 3 personas a 7 sillas (210) y conté las que no tienen vecinos: 60.',
  }),

  s3(37, 'logic', 'easy', {
    question: {
      es: '¿Cuántas personas tiene que haber como mínimo en una sala para estar seguros de que al menos $3$ de ellas cumplen años en el mismo mes?',
      en: 'What is the smallest number of people that must be in a room to be sure that at least $3$ of them have birthdays in the same month?',
    },
    options: same(['$24$', '$25$', '$26$', '$36$', '$37$']),
    correctAnswer: 'B',
    hint: {
      es: 'Piensa en el peor caso: ¿cuántas personas caben sin que ningún mes llegue a $3$?',
      en: 'Think of the worst case: how many people fit without any month reaching $3$?',
    },
    explanation: {
      es: 'Con $24$ personas puede haber exactamente $2$ por mes, y ningún mes llega a $3$. Con $25$, al repartirlas en $12$ meses, algún mes tiene que recibir una tercera persona. La respuesta es $25$.',
      en: 'With $24$ people there can be exactly $2$ per month, and no month reaches $3$. With $25$, sharing them among $12$ months, some month must get a third person. The answer is $25$.',
    },
    check: 'El máximo sin repetir tres veces un mes es 2 · 12 = 24 (lo construí en código), así que el mínimo seguro es 25.',
  }),

  s3(38, 'logic', 'hard', {
    question: {
      es: 'Cuatro amigos deben cruzar un puente de noche. Cada uno tarda $1$, $2$, $7$ y $10$ minutos en cruzarlo. Pueden pasar como máximo dos a la vez, al paso del más lento, y tienen una sola linterna, que debe ir siempre con quien cruza. ¿Cuál es el menor tiempo, en minutos, para que crucen los cuatro?',
      en: 'Four friends must cross a bridge at night. They take $1$, $2$, $7$ and $10$ minutes to cross it. At most two can walk at a time, at the pace of the slower one, and they have a single flashlight, which must always go with whoever is crossing. What is the shortest time, in minutes, for all four to get across?',
    },
    options: same(['$13$', '$15$', '$16$', '$17$', '$21$']),
    correctAnswer: 'D',
    hint: {
      es: '¿Y si los dos más lentos cruzan juntos?',
      en: 'What if the two slowest cross together?',
    },
    explanation: {
      es: 'Un plan: cruzan $1$ y $2$ ($2$ min), vuelve $1$ ($1$), cruzan $7$ y $10$ ($10$), vuelve $2$ ($2$) y cruzan $1$ y $2$ ($2$). Total: $17$. Menos no se puede: hacen falta $3$ idas y $2$ vueltas. Si $7$ y $10$ van por separado, esas idas suman $17$ y aún falta otra ida y las vueltas, $21$ como mínimo. Si van juntos, ese viaje cuesta $10$, las otras dos idas cuestan al menos $2$ cada una, y las vueltas, al menos $1 + 2$: el de $1$ minuto no puede hacer las dos, porque tendría que ir en las tres idas y no va en la de $7$ y $10$. Total: al menos $17$.',
      en: 'One plan: $1$ and $2$ cross ($2$ min), $1$ returns ($1$), $7$ and $10$ cross ($10$), $2$ returns ($2$), and $1$ and $2$ cross ($2$). Total: $17$. Less is impossible: it takes $3$ trips over and $2$ back. If $7$ and $10$ go separately, those trips add up to $17$ and another trip over and the returns are still missing, so at least $21$. If they go together, that trip costs $10$, the other two trips over cost at least $2$ each, and the returns at least $1 + 2$: the $1$-minute friend cannot make both, because that friend would have to be on all three trips over and is not on the one with $7$ and $10$. Total: at least $17$.',
    },
    check: 'Dijkstra en código sobre todos los estados (quién está en cada orilla y dónde está la linterna): el mínimo es 17.',
  }),

  s3(39, 'patterns', 'easy', {
    question: {
      es: 'Con palillos se forma una fila de cuadrados pegados: $1$ cuadrado usa $4$ palillos, $2$ cuadrados usan $7$ y $3$ cuadrados usan $10$. ¿Cuántos palillos usa una fila de $20$ cuadrados?',
      en: 'A row of joined squares is built with toothpicks: $1$ square uses $4$ toothpicks, $2$ squares use $7$ and $3$ squares use $10$. How many toothpicks does a row of $20$ squares use?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-039.svg',
      alt: { es: 'Cuadrados hechos con palillos: 1 cuadrado con 4 palillos, 2 con 7 y 3 con 10.', en: 'Squares made of sticks: 1 square with 4 sticks, 2 with 7 and 3 with 10.' },
    },
    options: same(['$60$', '$61$', '$63$', '$64$', '$80$']),
    correctAnswer: 'B',
    hint: {
      es: 'Cada cuadrado nuevo agrega $3$ palillos. ¿Cuántos palillos tiene la fila antes del primer cuadrado completo?',
      en: 'Each new square adds $3$ toothpicks. How many toothpicks are there before the first full square?',
    },
    explanation: {
      es: 'Empezamos con $1$ palillo vertical y cada cuadrado agrega $3$. Con $n$ cuadrados son $3n + 1$ palillos, y con $20$ son $3 \\cdot 20 + 1 = 61$.',
      en: 'We start with $1$ vertical toothpick and each square adds $3$. With $n$ squares that makes $3n + 1$ toothpicks, and with $20$ it is $3 \\cdot 20 + 1 = 61$.',
    },
    check: 'Conté aparte: 21 palillos verticales y 2 · 20 = 40 horizontales, 61 en total.',
  }),

  s3(40, 'patterns', 'medium', {
    question: {
      es: '¿Cuánto vale la siguiente suma?\n$\\dfrac{1}{1 \\cdot 2} + \\dfrac{1}{2 \\cdot 3} + \\dfrac{1}{3 \\cdot 4} + \\dots + \\dfrac{1}{9 \\cdot 10}$',
      en: 'What is the value of the following sum?\n$\\dfrac{1}{1 \\cdot 2} + \\dfrac{1}{2 \\cdot 3} + \\dfrac{1}{3 \\cdot 4} + \\dots + \\dfrac{1}{9 \\cdot 10}$',
    },
    options: same(['$\\dfrac{1}{2}$', '$\\dfrac{8}{9}$', '$\\dfrac{9}{10}$', '$\\dfrac{10}{11}$', '$1$']),
    correctAnswer: 'C',
    hint: {
      es: 'Observa que $\\dfrac{1}{2 \\cdot 3} = \\dfrac{1}{2} - \\dfrac{1}{3}$.',
      en: 'Notice that $\\dfrac{1}{2 \\cdot 3} = \\dfrac{1}{2} - \\dfrac{1}{3}$.',
    },
    explanation: {
      es: 'Cada término es una resta: $\\dfrac{1}{n(n + 1)} = \\dfrac{1}{n} - \\dfrac{1}{n + 1}$. Al sumar, casi todo se cancela: $\\left(1 - \\dfrac{1}{2}\\right) + \\left(\\dfrac{1}{2} - \\dfrac{1}{3}\\right) + \\dots + \\left(\\dfrac{1}{9} - \\dfrac{1}{10}\\right) = 1 - \\dfrac{1}{10} = \\dfrac{9}{10}$.',
      en: 'Each term is a difference: $\\dfrac{1}{n(n + 1)} = \\dfrac{1}{n} - \\dfrac{1}{n + 1}$. When we add, almost everything cancels: $\\left(1 - \\dfrac{1}{2}\\right) + \\left(\\dfrac{1}{2} - \\dfrac{1}{3}\\right) + \\dots + \\left(\\dfrac{1}{9} - \\dfrac{1}{10}\\right) = 1 - \\dfrac{1}{10} = \\dfrac{9}{10}$.',
    },
    check: 'Sumé los nueve términos con fracciones exactas en código: 9/10.',
  }),
  // ---------- Part 2 (41–60): the figure is the data ----------
  s3(41, 'geometry', 'easy', {
    question: {
      es: 'El cuadrado de la figura mide $4$ cm de lado. El arco es un cuarto de circunferencia con centro en la esquina marcada. ¿Cuál es el área de la parte sombreada?',
      en: 'The square in the figure has $4$ cm sides. The arc is a quarter of a circle centered at the marked corner. What is the area of the shaded part?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-041.svg',
      alt: { es: 'Un cuadrado de 4 cm de lado con un cuarto de círculo de radio 4 cm con centro en la esquina de abajo a la izquierda; está sombreada la parte del cuadrado que queda fuera del cuarto de círculo.', en: 'A square with 4 cm sides and a quarter circle of radius 4 cm centered at the bottom-left corner; the part of the square outside the quarter circle is shaded.' },
    },
    options: same(['$4\\pi$ cm²', '$16 - 2\\pi$ cm²', '$8\\pi - 16$ cm²', '$16 - \\pi$ cm²', '$16 - 4\\pi$ cm²']),
    correctAnswer: 'E',
    hint: {
      es: 'La parte sombreada es el cuadrado menos el cuarto de círculo.',
      en: 'The shaded part is the square minus the quarter circle.',
    },
    explanation: {
      es: 'El cuadrado tiene $16$ cm². El cuarto de círculo de radio $4$ tiene $\\frac{\\pi \\cdot 4^2}{4} = 4\\pi$ cm². La parte sombreada mide $16 - 4\\pi$ cm².',
      en: 'The square has $16$ cm². The quarter circle of radius $4$ has $\\frac{\\pi \\cdot 4^2}{4} = 4\\pi$ cm². The shaded part is $16 - 4\\pi$ cm².',
    },
    check: 'En números: 16 − 4π ≈ 3,43 cm², un poco más de la quinta parte del cuadrado, como se ve en la figura; las demás opciones dan unos 12,6, 9,7, 9,1 y 12,9 cm².',
  }),

  s3(42, 'geometry', 'medium', {
    question: {
      es: 'El rectángulo $ABCD$ mide $8$ por $6$. Desde $B$ se traza el segmento $BH$, perpendicular a la diagonal $AC$. ¿Cuánto mide $BH$?',
      en: 'Rectangle $ABCD$ is $8$ by $6$. From $B$, segment $BH$ is drawn perpendicular to diagonal $AC$. How long is $BH$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-042.svg',
      alt: { es: 'Un rectángulo ABCD de 8 por 6 con la diagonal AC; desde B baja un segmento perpendicular a AC que llega al punto H, y su longitud tiene un signo de interrogación.', en: 'A rectangle ABCD, 8 by 6, with diagonal AC; from B a segment perpendicular to AC reaches point H, and its length has a question mark.' },
    },
    options: { es: ['$4{,}8$', '$5$', '$5{,}2$', '$5{,}6$', '$6$'], en: ['$4.8$', '$5$', '$5.2$', '$5.6$', '$6$'] },
    correctAnswer: 'A',
    hint: {
      es: 'Calcula el área del triángulo $ABC$ de dos maneras.',
      en: 'Work out the area of triangle $ABC$ in two ways.',
    },
    explanation: {
      es: 'La diagonal mide $\\sqrt{8^2 + 6^2} = 10$. El triángulo $ABC$ tiene área $\\frac{8 \\cdot 6}{2} = 24$, y también $\\frac{AC \\cdot BH}{2} = 5 \\cdot BH$. Así, $BH = \\frac{24}{5} = 4{,}8$.',
      en: 'The diagonal is $\\sqrt{8^2 + 6^2} = 10$. Triangle $ABC$ has area $\\frac{8 \\cdot 6}{2} = 24$, and also $\\frac{AC \\cdot BH}{2} = 5 \\cdot BH$. So $BH = \\frac{24}{5} = 4.8$.',
    },
    check: 'Con coordenadas A = (0, 0), B = (8, 0), C = (8, 6): la recta AC es 6x − 8y = 0 y la distancia de B a ella es 48/10 = 4,8.',
  }),

  s3(43, 'geometry', 'hard', {
    question: {
      es: 'En el cuadrado $ABCD$ se dibujó, por dentro, el triángulo equilátero $ABE$. ¿Cuánto mide el ángulo $DEC$?',
      en: 'Inside square $ABCD$, the equilateral triangle $ABE$ has been drawn. What is the size of angle $DEC$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-043.svg',
      alt: { es: 'Un cuadrado ABCD con un triángulo equilátero ABE dibujado dentro, sobre el lado AB; el punto E está unido a C y a D, y el ángulo DEC tiene un signo de interrogación.', en: 'A square ABCD with an equilateral triangle ABE drawn inside, on side AB; point E is joined to C and D, and angle DEC has a question mark.' },
    },
    options: same(['$120^\\circ$', '$150^\\circ$', '$155^\\circ$', '$160^\\circ$', '$165^\\circ$']),
    correctAnswer: 'B',
    hint: {
      es: '$AE = AB = AD$: el triángulo $ADE$ es isósceles.',
      en: '$AE = AB = AD$: triangle $ADE$ is isosceles.',
    },
    explanation: {
      es: 'El ángulo $DAE$ mide $90^\\circ - 60^\\circ = 30^\\circ$, y como $AD = AE$, los otros dos ángulos del triángulo $ADE$ miden $\\frac{180^\\circ - 30^\\circ}{2} = 75^\\circ$. Igual pasa del otro lado: $\\angle BEC = 75^\\circ$. Alrededor de $E$ los ángulos suman $360^\\circ$: $\\angle DEC = 360^\\circ - 60^\\circ - 75^\\circ - 75^\\circ = 150^\\circ$.',
      en: 'Angle $DAE$ is $90^\\circ - 60^\\circ = 30^\\circ$, and since $AD = AE$, the other two angles of triangle $ADE$ are $\\frac{180^\\circ - 30^\\circ}{2} = 75^\\circ$. The same happens on the other side: $\\angle BEC = 75^\\circ$. The angles around $E$ add up to $360^\\circ$: $\\angle DEC = 360^\\circ - 60^\\circ - 75^\\circ - 75^\\circ = 150^\\circ$.',
    },
    check: 'Otra vía: en el triángulo DEC, ∠EDC = 90° − 75° = 15° y ∠ECD = 15°, así que ∠DEC = 180° − 30° = 150°. Con coordenadas también da 150°.',
  }),

  s3(44, 'geometry', 'medium', {
    question: {
      es: 'En la figura, una circunferencia toca los cuatro lados del cuadrado y la otra pasa por sus cuatro vértices. ¿Cuántas veces cabe el área del círculo pequeño en la del grande?',
      en: 'In the figure, one circle touches the four sides of the square and the other passes through its four vertices. How many times larger is the area of the big circle than that of the small one?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-044.svg',
      alt: { es: 'Un cuadrado con una circunferencia dentro que toca sus cuatro lados y otra circunferencia fuera que pasa por sus cuatro vértices.', en: 'A square with a circle inside touching its four sides and another circle outside passing through its four vertices.' },
    },
    options: same(['$\\sqrt{2}$', '$\\frac{3}{2}$', '$\\frac{\\pi}{2}$', '$\\sqrt{3}$', '$2$']),
    correctAnswer: 'E',
    hint: {
      es: 'Si el cuadrado mide $2$ de lado, el radio pequeño es la mitad del lado y el grande, la mitad de la diagonal.',
      en: 'If the square has side $2$, the small radius is half the side and the big one is half the diagonal.',
    },
    explanation: {
      es: 'Con lado $2$, el radio pequeño es $1$ y el grande es $\\frac{2\\sqrt{2}}{2} = \\sqrt{2}$. Las áreas son $\\pi$ y $2\\pi$: el grande es $2$ veces el pequeño.',
      en: 'With side $2$, the small radius is $1$ and the big one is $\\frac{2\\sqrt{2}}{2} = \\sqrt{2}$. The areas are $\\pi$ and $2\\pi$: the big one is $2$ times the small one.',
    },
    check: 'Otra vía: el radio grande es la hipotenusa de un triángulo rectángulo isósceles cuyos catetos son el radio pequeño, así que R² = r² + r² = 2r², y las áreas están en razón 2.',
  }),

  s3(45, 'geometry', 'hard', {
    question: {
      es: 'Las áreas de tres caras de la caja de la figura son $12$, $15$ y $20$ cm². ¿Cuál es el volumen de la caja?',
      en: 'The areas of three faces of the box in the figure are $12$, $15$ and $20$ cm². What is the volume of the box?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-045.svg',
      alt: { es: 'Una caja con forma de prisma rectangular; sobre tres caras que comparten un vértice están escritas sus áreas: 12 cm² arriba, 20 cm² en la cara de la izquierda y 15 cm² en la de la derecha.', en: 'A box shaped like a rectangular prism; its areas are written on three faces that share a vertex: 12 cm² on top, 20 cm² on the left face and 15 cm² on the right face.' },
    },
    options: same(['$47$ cm³', '$54$ cm³', '$60$ cm³', '$72$ cm³', '$120$ cm³']),
    correctAnswer: 'C',
    hint: {
      es: 'Si las aristas son $a$, $b$ y $c$, multiplica las tres áreas.',
      en: 'If the edges are $a$, $b$ and $c$, multiply the three areas.',
    },
    explanation: {
      es: 'Las caras miden $ab = 12$, $bc = 15$ y $ca = 20$. Su producto es $(abc)^2 = 12 \\cdot 15 \\cdot 20 = 3600$, así que el volumen es $abc = \\sqrt{3600} = 60$ cm³.',
      en: 'The faces are $ab = 12$, $bc = 15$ and $ca = 20$. Their product is $(abc)^2 = 12 \\cdot 15 \\cdot 20 = 3600$, so the volume is $abc = \\sqrt{3600} = 60$ cm³.',
    },
    check: 'Aristas concretas: 4, 3 y 5 cm dan caras de 4 · 3 = 12, 3 · 5 = 15 y 5 · 4 = 20, y volumen 4 · 3 · 5 = 60.',
  }),

  s3(46, 'numbers', 'easy', {
    question: {
      es: 'La figura es un trozo de la tabla de los números del $1$ al $100$, escrita en filas de $10$ (del $1$ al $10$ en la primera fila, del $11$ al $20$ en la segunda, y así). ¿Qué número va en la casilla sombreada?',
      en: 'The figure is a piece of the table of the numbers $1$ to $100$, written in rows of $10$ ($1$ to $10$ in the first row, $11$ to $20$ in the second, and so on). Which number goes in the shaded square?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-046.svg',
      alt: { es: 'Un trozo de 3 por 3 casillas de la tabla de números del 1 al 100. En la casilla del medio de la fila de arriba está el 37; la esquina de abajo a la derecha está sombreada y tiene un signo de interrogación.', en: 'A 3 by 3 piece of the table of numbers from 1 to 100. The middle square of the top row has 37; the bottom-right corner is shaded and has a question mark.' },
    },
    options: same(['$47$', '$48$', '$57$', '$58$', '$68$']),
    correctAnswer: 'D',
    hint: {
      es: 'Bajar una fila suma $10$; moverse una casilla a la derecha suma $1$.',
      en: 'Going down a row adds $10$; moving one square right adds $1$.',
    },
    explanation: {
      es: 'La casilla sombreada está dos filas más abajo y una columna más a la derecha que el $37$: $37 + 2 \\cdot 10 + 1 = 58$.',
      en: 'The shaded square is two rows down and one column right of $37$: $37 + 2 \\cdot 10 + 1 = 58$.',
    },
    check: 'Casilla por casilla: a la derecha del 37 va el 38; debajo, el 48; y debajo de ese, el 58.',
  }),

  s3(47, 'numbers', 'easy', {
    question: {
      es: 'El indicador de un tanque de gasolina marcaba lo que muestra la primera figura. Después de echar $30$ litros, marca lo que muestra la segunda. ¿Cuántos litros caben en el tanque lleno?',
      en: 'A fuel tank gauge showed what the first picture shows. After adding $30$ liters, it shows what the second picture shows. How many liters does the full tank hold?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-047.svg',
      alt: { es: 'Dos indicadores de gasolina con 8 divisiones, unidos por una flecha con el texto +30 L. En el primero la aguja marca 3 de 8 divisiones; en el segundo, 6 de 8.', en: 'Two fuel gauges with 8 divisions, joined by an arrow labeled +30 L. On the first the needle points at 3 of 8 divisions; on the second, at 6 of 8.' },
    },
    options: same(['$80$ L', '$90$ L', '$100$ L', '$120$ L', '$160$ L']),
    correctAnswer: 'A',
    hint: {
      es: 'Cada indicador tiene $8$ divisiones. ¿Cuántas divisiones subió la aguja?',
      en: 'Each gauge has $8$ divisions. How many divisions did the needle go up?',
    },
    explanation: {
      es: 'La aguja pasó de $\\frac{3}{8}$ a $\\frac{6}{8}$: subió $\\frac{3}{8}$ del tanque, que son $30$ litros. Cada octavo son $10$ litros y el tanque lleno, $80$ litros.',
      en: 'The needle went from $\\frac{3}{8}$ to $\\frac{6}{8}$: it rose by $\\frac{3}{8}$ of the tank, which is $30$ liters. Each eighth is $10$ liters and the full tank holds $80$ liters.',
    },
    check: 'Con 80 L: al principio había 3/8 · 80 = 30 L; con 30 L más hay 60 L, que es 6/8 de 80.',
  }),

  s3(48, 'numbers', 'hard', {
    question: {
      es: 'En la suma de la figura, $A$ y $B$ son cifras, y $AB$ y $BA$ son números de dos cifras. ¿Cuántos números $AB$ distintos cumplen la suma?',
      en: 'In the addition in the figure, $A$ and $B$ are digits, and $AB$ and $BA$ are two-digit numbers. How many different numbers $AB$ make the addition true?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-048.svg',
      alt: { es: 'Una suma en columna: el número AB más el número BA da 121; A y B son cifras.', en: 'A column addition: the number AB plus the number BA makes 121; A and B are digits.' },
    },
    options: same(['$4$', '$5$', '$6$', '$7$', '$8$']),
    correctAnswer: 'E',
    hint: {
      es: '$AB + BA = (10A + B) + (10B + A)$.',
      en: '$AB + BA = (10A + B) + (10B + A)$.',
    },
    explanation: {
      es: '$AB + BA = 11(A + B) = 121$, así que $A + B = 11$. Como $AB$ y $BA$ tienen dos cifras, ni $A$ ni $B$ es $0$: $A$ puede ser $2, 3, \\dots, 9$ (con $B = 11 - A$). Son $8$ números: $29, 38, 47, 56, 65, 74, 83, 92$.',
      en: '$AB + BA = 11(A + B) = 121$, so $A + B = 11$. Since $AB$ and $BA$ have two digits, neither $A$ nor $B$ is $0$: $A$ can be $2, 3, \\dots, 9$ (with $B = 11 - A$). That is $8$ numbers: $29, 38, 47, 56, 65, 74, 83, 92$.',
    },
    check: 'Recorrí en código las cifras A y B de 1 a 9: exactamente 8 parejas cumplen AB + BA = 121.',
  }),

  s3(49, 'numbers', 'medium', {
    question: {
      es: '¿Cuánto mide el ángulo menor entre las dos agujas del reloj de la figura?',
      en: 'What is the smaller angle between the two hands of the clock in the figure?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-049.svg',
      alt: { es: 'Un reloj de agujas que marca las 4:20.', en: 'An analog clock showing 4:20.' },
    },
    options: same(['$10^\\circ$', '$15^\\circ$', '$20^\\circ$', '$25^\\circ$', '$30^\\circ$']),
    correctAnswer: 'A',
    hint: {
      es: 'A las $4{:}20$ la aguja corta ya no está sobre el $4$: avanzó un tercio de hora.',
      en: 'At $4{:}20$ the short hand is no longer on the $4$: it has moved a third of an hour.',
    },
    explanation: {
      es: 'El reloj marca las $4{:}20$. La aguja larga está sobre el $4$, a $120^\\circ$ del $12$. La corta avanza $30^\\circ$ por hora, así que está a $4 \\cdot 30^\\circ + \\frac{1}{3} \\cdot 30^\\circ = 130^\\circ$. La diferencia es $10^\\circ$.',
      en: 'The clock shows $4{:}20$. The long hand is on the $4$, $120^\\circ$ from the $12$. The short hand moves $30^\\circ$ per hour, so it is at $4 \\cdot 30^\\circ + \\frac{1}{3} \\cdot 30^\\circ = 130^\\circ$. The difference is $10^\\circ$.',
    },
    check: 'Con la fórmula |30h − 5,5m| para h = 4 y m = 20: |120 − 110| = 10°.',
  }),

  s3(50, 'logic', 'easy', {
    question: {
      es: 'La figura muestra dos vistas del mismo cubo, con un número distinto del $1$ al $6$ en cada cara. ¿Qué número está en la cara opuesta al $1$?',
      en: 'The figure shows two views of the same cube, with a different number from $1$ to $6$ on each face. Which number is on the face opposite the $1$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-050.svg',
      alt: { es: 'Dos vistas del mismo cubo. En la primera se ven el 1 arriba, el 2 en la cara de la izquierda y el 3 en la de la derecha. En la segunda se ven el 1 arriba, el 6 a la izquierda y el 5 a la derecha.', en: 'Two views of the same cube. The first shows 1 on top, 2 on the left face and 3 on the right face. The second shows 1 on top, 6 on the left and 5 on the right.' },
    },
    options: same(['$2$', '$3$', '$4$', '$5$', '$6$']),
    correctAnswer: 'C',
    hint: {
      es: 'Las caras que se ven junto al $1$ no pueden ser su opuesta.',
      en: 'The faces seen next to the $1$ cannot be its opposite.',
    },
    explanation: {
      es: 'En las dos vistas, el $1$ aparece junto al $2$, al $3$, al $6$ y al $5$. Esas cuatro caras rodean al $1$, así que su cara opuesta es la que falta: el $4$.',
      en: 'In the two views, $1$ appears next to $2$, $3$, $6$ and $5$. Those four faces surround the $1$, so its opposite face is the one left over: $4$.',
    },
    check: 'Coherencia de las vistas: la segunda es la primera girada media vuelta alrededor del 1, así que el 6 es opuesto al 2 y el 5 al 3; queda el par 1 y 4.',
  }),

  s3(51, 'logic', 'medium', {
    question: {
      es: 'De las $9$ monedas de la figura, una es falsa y pesa un poco menos que las demás, que pesan todas igual. Con la balanza de dos platos, ¿cuántas pesadas hacen falta, como mínimo, para estar seguros de encontrar la falsa?',
      en: 'Of the $9$ coins in the figure, one is fake and weighs a little less than the others, which all weigh the same. With the two-pan balance, what is the least number of weighings that guarantees finding the fake one?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-051.svg',
      alt: { es: 'Nueve monedas iguales en fila y una balanza de dos platos vacía.', en: 'Nine identical coins in a row and an empty two-pan balance.' },
    },
    options: same(['$1$', '$2$', '$3$', '$4$', '$5$']),
    correctAnswer: 'B',
    hint: {
      es: 'Cada pesada tiene $3$ resultados posibles: baja la izquierda, baja la derecha o quedan iguales.',
      en: 'Each weighing has $3$ possible results: left goes down, right goes down, or they balance.',
    },
    explanation: {
      es: 'Con $2$ basta: se pesan $3$ monedas contra $3$. Si un lado sube, la falsa está ahí; si quedan iguales, está entre las $3$ que no se pesaron. Luego se pesa $1$ contra $1$ de ese grupo de la misma manera. Con $1$ pesada no alcanza: solo hay $3$ resultados posibles y la falsa puede ser cualquiera de $9$.',
      en: '$2$ are enough: weigh $3$ coins against $3$. If one side goes up, the fake is there; if they balance, it is among the $3$ not weighed. Then weigh $1$ against $1$ from that group in the same way. $1$ weighing is not enough: there are only $3$ possible results and the fake could be any of $9$.',
    },
    check: 'Simulé en código la estrategia 3 contra 3 y luego 1 contra 1 para cada una de las 9 monedas falsas posibles: siempre la encuentra en 2 pesadas.',
  }),

  s3(52, 'logic', 'hard', {
    question: {
      es: 'En cada casilla de la cuadrícula hay un edificio de altura $1$, $2$, $3$ o $4$, y cada fila y cada columna tiene una de cada altura. Un número fuera de la cuadrícula dice cuántos edificios se ven desde ahí, mirando a lo largo de esa fila o columna: los más bajos quedan tapados por los más altos que tienen delante. ¿Qué altura tiene el edificio de la casilla marcada?',
      en: 'Each square of the grid has a building of height $1$, $2$, $3$ or $4$, and each row and each column has one of each height. A number outside the grid tells how many buildings can be seen from there, looking along that row or column: lower ones are hidden behind taller ones in front of them. What is the height of the building in the marked square?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-052.svg',
      alt: { es: 'Una cuadrícula de 4 por 4 vacía con números fuera: a la izquierda de la fila 1 hay un 4; a la derecha de la fila 3 hay un 4; debajo de la columna 3 hay un 1 y debajo de la columna 4 hay un 3. La primera casilla de la fila 2 está sombreada y tiene un signo de interrogación.', en: 'An empty 4 by 4 grid with numbers outside: left of row 1 there is a 4; right of row 3 there is a 4; below column 3 there is a 1 and below column 4 there is a 3. The first square of row 2 is shaded and has a question mark.' },
    },
    options: {
      es: ['$1$', '$2$', '$3$', '$4$', 'No se puede saber'],
      en: ['$1$', '$2$', '$3$', '$4$', 'It cannot be known'],
    },
    correctAnswer: 'B',
    hint: {
      es: 'Si se ven $4$ edificios, están en orden de menor a mayor. Si se ve $1$, el más alto está delante.',
      en: 'If $4$ buildings can be seen, they are in order from lowest to tallest. If $1$ can be seen, the tallest is in front.',
    },
    explanation: {
      es: 'La fila $1$ es $1, 2, 3, 4$ y la fila $3$ es $4, 3, 2, 1$. Debajo de la columna $3$ se ve $1$ edificio: abajo hay un $4$. En cada columna faltan dos alturas para las filas $2$ y $4$: columna $1$, $\\{2, 3\\}$; columna $2$, $\\{1, 4\\}$; columna $3$, $\\{1, 4\\}$; columna $4$, $\\{2, 3\\}$. Como la fila $4$ tiene el $4$ en la columna $3$, tiene el $1$ en la columna $2$. Desde abajo de la columna $4$ se ven $3$: si abajo hubiera un $3$, después vendrían $1$, $2$ y $4$ y se verían solo $2$; así que abajo hay un $2$ y la fila $4$ es $3, 1, 4, 2$. La fila $2$ es $2, 4, 1, 3$: la casilla marcada tiene altura $2$.',
      en: 'Row $1$ is $1, 2, 3, 4$ and row $3$ is $4, 3, 2, 1$. Below column $3$, $1$ building can be seen: there is a $4$ at the bottom. Each column is missing two heights for rows $2$ and $4$: column $1$, $\\{2, 3\\}$; column $2$, $\\{1, 4\\}$; column $3$, $\\{1, 4\\}$; column $4$, $\\{2, 3\\}$. Since row $4$ has the $4$ in column $3$, it has the $1$ in column $2$. From below column $4$, $3$ can be seen: with a $3$ at the bottom, the column would go on $1$, $2$, $4$ and only $2$ would be seen; so there is a $2$ at the bottom and row $4$ is $3, 1, 4, 2$. Row $2$ is $2, 4, 1, 3$: the marked square has height $2$.',
    },
    check: 'Probé en código los 576 cuadrados de 4 por 4 con alturas 1 a 4 sin repetir en filas ni columnas: solo uno cumple los cuatro números de fuera, y en la casilla marcada tiene un 2.',
  }),

  s3(53, 'counting', 'easy', {
    question: {
      es: 'Siguiendo siempre la dirección de las flechas, ¿cuántos caminos distintos llevan de $A$ a $B$?',
      en: 'Always following the direction of the arrows, how many different routes lead from $A$ to $B$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-053.svg',
      alt: { es: 'Un diagrama de flechas: de A salen dos flechas a dos puntos; del de arriba salen tres flechas a tres puntos de la columna siguiente, y del de abajo, dos flechas a los dos puntos de abajo de esa columna; de esos tres puntos sale una flecha a B.', en: 'An arrow diagram: two arrows leave A for two points; from the upper one, three arrows go to the three points of the next column, and from the lower one, two arrows go to the two lower points of that column; one arrow goes from each of those three points to B.' },
    },
    options: same(['$2$', '$3$', '$4$', '$5$', '$6$']),
    correctAnswer: 'D',
    hint: {
      es: 'Separa los caminos según el primer punto al que van desde $A$.',
      en: 'Split the routes by the first point they go to from $A$.',
    },
    explanation: {
      es: 'Por el punto de arriba hay $3$ caminos (uno por cada punto de la columna siguiente) y por el de abajo hay $2$. Total: $3 + 2 = 5$.',
      en: 'Through the upper point there are $3$ routes (one for each point in the next column) and through the lower point there are $2$. Total: $3 + 2 = 5$.',
    },
    check: 'Contando hacia atrás: cada punto de la última columna tiene 1 camino a B; el punto de arriba llega a los tres (3) y el de abajo a dos (2); A suma 3 + 2 = 5.',
  }),

  s3(54, 'counting', 'medium', {
    question: {
      es: 'El cubo grande de la figura, formado por $27$ cubitos iguales, se pinta por fuera y luego se separa en sus cubitos. ¿Cuántos cubitos tienen exactamente dos caras pintadas?',
      en: 'The large cube in the figure, made of $27$ equal small cubes, is painted on the outside and then taken apart into its small cubes. How many small cubes have exactly two painted faces?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-054.svg',
      alt: { es: 'Un cubo grande pintado por fuera, formado por 3 por 3 por 3 cubitos.', en: 'A large cube painted on the outside, made of 3 by 3 by 3 small cubes.' },
    },
    options: same(['$6$', '$8$', '$12$', '$18$', '$24$']),
    correctAnswer: 'C',
    hint: {
      es: 'Los cubitos con dos caras pintadas están en las aristas, pero no en las esquinas.',
      en: 'The small cubes with two painted faces are on the edges, but not at the corners.',
    },
    explanation: {
      es: 'Cada arista del cubo grande tiene $3$ cubitos: los $2$ de las puntas son esquinas (tres caras pintadas) y el del medio tiene exactamente dos. El cubo tiene $12$ aristas: $12$ cubitos.',
      en: 'Each edge of the large cube has $3$ small cubes: the $2$ at the ends are corners (three painted faces) and the middle one has exactly two. The cube has $12$ edges: $12$ small cubes.',
    },
    check: 'Contando todos: 8 esquinas (3 caras), 12 de arista (2), 6 centros de cara (1) y 1 en el centro (0): 8 + 12 + 6 + 1 = 27.',
  }),

  s3(55, 'counting', 'hard', {
    question: {
      es: 'Hay que ir de $A$ a $B$ por las líneas de la cuadrícula, avanzando solo hacia la derecha o hacia arriba, sin pasar por el punto donde está el charco. ¿Cuántos caminos hay?',
      en: 'You must go from $A$ to $B$ along the lines of the grid, moving only right or up, without passing through the point with the puddle. How many routes are there?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-055.svg',
      alt: { es: 'Una cuadrícula de 4 cuadritos de ancho y 3 de alto, con A en la esquina de abajo a la izquierda y B en la de arriba a la derecha. Hay un charco en el punto que está 2 cuadritos a la derecha y 1 hacia arriba de A.', en: 'A grid 4 squares wide and 3 high, with A at the bottom-left corner and B at the top-right corner. There is a puddle at the point 2 squares right of A and 1 up.' },
    },
    options: same(['$17$', '$18$', '$20$', '$30$', '$35$']),
    correctAnswer: 'A',
    hint: {
      es: 'Cuenta todos los caminos y resta los que pasan por el charco.',
      en: 'Count all the routes and subtract those through the puddle.',
    },
    explanation: {
      es: 'Cada camino tiene $4$ pasos a la derecha y $3$ hacia arriba: hay $\\frac{7!}{4! \\, 3!} = 35$. Hasta el charco ($2$ a la derecha y $1$ arriba) hay $3$ caminos, y desde el charco hasta $B$ ($2$ a la derecha y $2$ arriba) hay $6$: pasan por el charco $3 \\cdot 6 = 18$. Quedan $35 - 18 = 17$.',
      en: 'Each route has $4$ steps right and $3$ up: there are $\\frac{7!}{4! \\, 3!} = 35$. To the puddle ($2$ right and $1$ up) there are $3$ routes, and from the puddle to $B$ ($2$ right and $2$ up) there are $6$: $3 \\cdot 6 = 18$ go through the puddle. That leaves $35 - 18 = 17$.',
    },
    check: 'Escribí en cada punto de la cuadrícula cuántos caminos llegan a él (la suma del de la izquierda y el de abajo, con 0 en el charco): en B sale 17. En código da lo mismo.',
  }),

  s3(56, 'algebra', 'easy', {
    question: {
      es: 'La balanza de la figura está en equilibrio y las cuatro bolsas pesan lo mismo. ¿Cuánto pesa cada bolsa?',
      en: 'The scale in the figure is balanced and all four bags weigh the same. How much does each bag weigh?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-056.svg',
      alt: { es: 'Una balanza en equilibrio. A la izquierda hay 3 bolsas iguales y una pesa de 2 kg; a la derecha, 1 bolsa igual y una pesa de 10 kg.', en: 'A balanced scale. On the left there are 3 equal bags and a 2 kg weight; on the right, 1 equal bag and a 10 kg weight.' },
    },
    options: { es: ['$2$ kg', '$2{,}5$ kg', '$3$ kg', '$3{,}5$ kg', '$4$ kg'], en: ['$2$ kg', '$2.5$ kg', '$3$ kg', '$3.5$ kg', '$4$ kg'] },
    correctAnswer: 'E',
    hint: {
      es: 'Quita una bolsa de cada lado: la balanza sigue en equilibrio.',
      en: 'Take one bag off each side: the scale stays balanced.',
    },
    explanation: {
      es: 'Si cada bolsa pesa $x$ kg: $3x + 2 = x + 10$. Quitando una bolsa de cada lado, $2x + 2 = 10$, así que $2x = 8$ y $x = 4$ kg.',
      en: 'If each bag weighs $x$ kg: $3x + 2 = x + 10$. Taking one bag off each side, $2x + 2 = 10$, so $2x = 8$ and $x = 4$ kg.',
    },
    check: 'Comprobación: izquierda 3 · 4 + 2 = 14 kg, derecha 4 + 10 = 14 kg.',
  }),

  s3(57, 'algebra', 'medium', {
    question: {
      es: 'El rectángulo de la figura tiene un área de $40$ cm², y sus lados miden $x$ y $x + 3$ cm. ¿Cuál es su perímetro?',
      en: 'The rectangle in the figure has an area of $40$ cm², and its sides are $x$ and $x + 3$ cm. What is its perimeter?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-057.svg',
      alt: { es: 'Un rectángulo con lados marcados x y x + 3, y con 40 cm² escrito dentro.', en: 'A rectangle with sides marked x and x + 3, and 40 cm² written inside.' },
    },
    options: same(['$24$ cm', '$26$ cm', '$28$ cm', '$30$ cm', '$32$ cm']),
    correctAnswer: 'B',
    hint: {
      es: 'Busca dos números que se diferencien en $3$ y cuyo producto sea $40$.',
      en: 'Look for two numbers that differ by $3$ and multiply to $40$.',
    },
    explanation: {
      es: '$x(x + 3) = 40$ da $x^2 + 3x - 40 = 0$, o sea $(x + 8)(x - 5) = 0$. Como $x$ es una longitud, $x = 5$: los lados miden $5$ y $8$ cm, y el perímetro es $2(5 + 8) = 26$ cm.',
      en: '$x(x + 3) = 40$ gives $x^2 + 3x - 40 = 0$, that is $(x + 8)(x - 5) = 0$. Since $x$ is a length, $x = 5$: the sides are $5$ and $8$ cm, and the perimeter is $2(5 + 8) = 26$ cm.',
    },
    check: 'Probando lados enteros: 1 · 4, 2 · 5, 3 · 6, 4 · 7 dan áreas 4, 10, 18 y 28; 5 · 8 = 40. Perímetro 26.',
  }),

  s3(58, 'algebra', 'hard', {
    question: {
      es: 'Una recta pasa por los puntos $(0, 2)$ y $(4, 4)$, y otra por $(0, 8)$ y $(4, 0)$. ¿Cuál es el área del triángulo sombreado, formado por las dos rectas y el eje $y$?',
      en: 'One line goes through the points $(0, 2)$ and $(4, 4)$, and another through $(0, 8)$ and $(4, 0)$. What is the area of the shaded triangle, formed by the two lines and the $y$-axis?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-058.svg',
      alt: { es: 'Un plano cartesiano con dos rectas: una pasa por los puntos (0, 2) y (4, 4); la otra, por (0, 8) y (4, 0). Está sombreado el triángulo que forman las dos rectas con el eje y.', en: 'A coordinate plane with two lines: one goes through (0, 2) and (4, 4); the other, through (0, 8) and (4, 0). The triangle that the two lines form with the y-axis is shaded.' },
    },
    options: { es: ['$4{,}8$', '$6$', '$6{,}4$', '$7{,}2$', '$8$'], en: ['$4.8$', '$6$', '$6.4$', '$7.2$', '$8$'] },
    correctAnswer: 'D',
    hint: {
      es: 'La base del triángulo está sobre el eje $y$; la altura es la $x$ del punto donde se cortan las rectas.',
      en: 'The base of the triangle lies on the $y$-axis; the height is the $x$ of the point where the lines meet.',
    },
    explanation: {
      es: 'Las rectas son $y = 2 + \\frac{x}{2}$ e $y = 8 - 2x$. Se cortan cuando $2 + \\frac{x}{2} = 8 - 2x$, o sea $\\frac{5x}{2} = 6$ y $x = 2{,}4$. La base mide $8 - 2 = 6$ y la altura $2{,}4$: el área es $\\frac{6 \\cdot 2{,}4}{2} = 7{,}2$.',
      en: 'The lines are $y = 2 + \\frac{x}{2}$ and $y = 8 - 2x$. They meet when $2 + \\frac{x}{2} = 8 - 2x$, that is $\\frac{5x}{2} = 6$ and $x = 2.4$. The base is $8 - 2 = 6$ and the height is $2.4$: the area is $\\frac{6 \\cdot 2.4}{2} = 7.2$.',
    },
    check: 'Con la fórmula de coordenadas para (0, 2), (0, 8) y (2,4; 3,2): área = |0 · (8 − 3,2) + 0 · (3,2 − 2) + 2,4 · (2 − 8)| / 2 = 14,4 / 2 = 7,2.',
  }),

  s3(59, 'patterns', 'medium', {
    question: {
      es: 'Las figuras de la sucesión están hechas de hexágonos: cada figura agrega una vuelta completa de hexágonos alrededor de la anterior. ¿Cuántos hexágonos tiene la figura $5$?',
      en: 'The figures in the sequence are made of hexagons: each figure adds a full ring of hexagons around the previous one. How many hexagons does figure $5$ have?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-059.svg',
      alt: { es: 'Tres figuras hechas de hexágonos: la figura 1 es un hexágono; la figura 2 tiene 7 (uno en el centro rodeado por 6); la figura 3 tiene 19 (otra vuelta de 12 alrededor).', en: 'Three figures made of hexagons: figure 1 is one hexagon; figure 2 has 7 (one in the center surrounded by 6); figure 3 has 19 (another ring of 12 around them).' },
    },
    options: same(['$49$', '$55$', '$61$', '$67$', '$91$']),
    correctAnswer: 'C',
    hint: {
      es: 'Las vueltas tienen $6$, $12$, $18$, … hexágonos.',
      en: 'The rings have $6$, $12$, $18$, … hexagons.',
    },
    explanation: {
      es: 'La figura $1$ tiene $1$ hexágono y cada vuelta tiene $6$ más que la anterior: $6$, $12$, $18$ y $24$. La figura $5$ tiene $1 + 6 + 12 + 18 + 24 = 61$.',
      en: 'Figure $1$ has $1$ hexagon and each ring has $6$ more than the one before: $6$, $12$, $18$ and $24$. Figure $5$ has $1 + 6 + 12 + 18 + 24 = 61$.',
    },
    check: 'La figura n tiene 1 + 6(1 + 2 + … + (n − 1)) = 3n(n − 1) + 1; da 1, 7, 19 para n = 1, 2, 3 (como en la figura) y 61 para n = 5.',
  }),

  s3(60, 'patterns', 'hard', {
    question: {
      es: 'Los números se escriben en la tabla de la figura, en zigzag: la fila $1$ de izquierda a derecha, la fila $2$ de derecha a izquierda, y así. ¿En qué columna queda el número $2027$?',
      en: 'The numbers are written in the table in the figure in a zigzag: row $1$ from left to right, row $2$ from right to left, and so on. In which column is the number $2027$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s3-060.svg',
      alt: { es: 'Una tabla de 5 columnas, A a E. Fila 1: 1, 2, 3, 4, 5. Fila 2: 10, 9, 8, 7, 6. Fila 3: 11, 12, 13, 14, 15. Debajo, puntos suspensivos.', en: 'A table with 5 columns, A to E. Row 1: 1, 2, 3, 4, 5. Row 2: 10, 9, 8, 7, 6. Row 3: 11, 12, 13, 14, 15. Below, an ellipsis.' },
    },
    options: same(['$A$', '$B$', '$C$', '$D$', '$E$']),
    correctAnswer: 'D',
    hint: {
      es: 'Cada dos filas (diez números) el patrón se repite.',
      en: 'Every two rows (ten numbers) the pattern repeats.',
    },
    explanation: {
      es: 'Las filas $1$ y $2$ tienen los números $1$ a $10$, y el patrón se repite cada $10$ números. $2027$ deja resto $7$ al dividirlo entre $10$, así que va en la misma columna que el $7$: la columna $D$.',
      en: 'Rows $1$ and $2$ hold the numbers $1$ to $10$, and the pattern repeats every $10$ numbers. $2027$ leaves remainder $7$ when divided by $10$, so it goes in the same column as $7$: column $D$.',
    },
    check: 'Otra cuenta: 2027 = 5 · 405 + 2 es el segundo número de la fila 406. Las filas pares van de derecha a izquierda (E, D, …), así que queda en D. En código da lo mismo.',
  }),
];
