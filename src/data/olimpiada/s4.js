// Olimpiada · 4.º año de secundaria (PLAN F4-2). Original problems: written from
// scratch for this bank, each solved by hand (explanation) and a second time
// independently (check). Format: ./schema.js.
//
// Batches 7-8 of ~10 (1-25, 26-40): geometry 12, algebra 8, numbers 8, counting 6,
// logic 4, patterns 2; 14 easy, 13 medium, 13 hard. Figures: scripts/olimpiada/secondary-figures.mjs.
// Part 2 (41-60, 2026-11-13, the year grows to 60): problems where the figure is the data;
// geometry 6, algebra 4, numbers 4, counting 3, logic 2, patterns 1; 6 easy, 7 medium, 7 hard; 4 answers per letter.

const s4 = (n, topic, difficulty, body) => ({
  id: `ol-s4-${String(n).padStart(3, '0')}`,
  stage: 'secondary',
  grade: 4,
  topic,
  difficulty,
  ...body,
  source: 'original',
});

const same = (list) => ({ es: list, en: list });

export const S4_PROBLEMS = [
  s4(1, 'numbers', 'easy', {
    question: {
      es: '¿Cuánto vale la siguiente expresión?\n$\\sqrt{2^{10} + 2^{10} + 2^{10} + 2^{10}}$',
      en: 'What is the value of the following expression?\n$\\sqrt{2^{10} + 2^{10} + 2^{10} + 2^{10}}$',
    },
    options: same(['$16$', '$32$', '$64$', '$128$', '$256$']),
    correctAnswer: 'C',
    hint: {
      es: 'Sumar cuatro veces lo mismo es multiplicar por $4 = 2^2$.',
      en: 'Adding the same number four times is multiplying by $4 = 2^2$.',
    },
    explanation: {
      es: 'Dentro de la raíz hay $4 \\cdot 2^{10} = 2^{12}$, y $\\sqrt{2^{12}} = 2^6 = 64$.',
      en: 'Inside the root we have $4 \\cdot 2^{10} = 2^{12}$, and $\\sqrt{2^{12}} = 2^6 = 64$.',
    },
    check: 'Calculé 4 · 1024 = 4096 y comprobé que 64 · 64 = 4096.',
  }),

  s4(2, 'numbers', 'medium', {
    question: {
      es: '¿Cuál de estos números es el mayor?',
      en: 'Which of these numbers is the largest?',
    },
    options: same(['$2^{30}$', '$3^{20}$', '$5^{10}$', '$6^{10}$', '$7^{10}$']),
    correctAnswer: 'B',
    hint: {
      es: 'Escribe todos con el mismo exponente $10$.',
      en: 'Write all of them with the same exponent $10$.',
    },
    explanation: {
      es: '$2^{30} = (2^3)^{10} = 8^{10}$ y $3^{20} = (3^2)^{10} = 9^{10}$. Con el mismo exponente gana la base mayor, y la mayor de $8, 9, 5, 6, 7$ es $9$.',
      en: '$2^{30} = (2^3)^{10} = 8^{10}$ and $3^{20} = (3^2)^{10} = 9^{10}$. With equal exponents the larger base wins, and the largest of $8, 9, 5, 6, 7$ is $9$.',
    },
    check: 'Calculé los cinco con enteros exactos: el mayor es 3^20 = 3486784401.',
  }),

  s4(3, 'numbers', 'medium', {
    question: {
      es: '¿Cuánto suman las cifras del número $10^{25} - 25$?',
      en: 'What is the sum of the digits of the number $10^{25} - 25$?',
    },
    options: same(['$201$', '$207$', '$213$', '$219$', '$225$']),
    correctAnswer: 'D',
    hint: {
      es: 'Prueba con exponentes pequeños: $10^4 - 25 = 9975$.',
      en: 'Try small exponents: $10^4 - 25 = 9975$.',
    },
    explanation: {
      es: 'El número tiene $25$ cifras: $23$ nueves seguidos de $75$ (como $10^4 - 25 = 9975$). La suma es $23 \\cdot 9 + 7 + 5 = 207 + 12 = 219$.',
      en: 'The number has $25$ digits: $23$ nines followed by $75$ (like $10^4 - 25 = 9975$). The sum is $23 \\cdot 9 + 7 + 5 = 207 + 12 = 219$.',
    },
    check: 'Calculé 10^25 − 25 con enteros grandes y sumé sus cifras: 219.',
  }),

  s4(4, 'numbers', 'hard', {
    question: {
      es: '¿Para cuántos enteros positivos $n$ el número $n^2 + 45$ es un cuadrado perfecto?',
      en: 'For how many positive integers $n$ is $n^2 + 45$ a perfect square?',
    },
    options: same(['$1$', '$2$', '$3$', '$4$', '$6$']),
    correctAnswer: 'C',
    hint: {
      es: 'Si $n^2 + 45 = m^2$, entonces $(m - n)(m + n) = 45$.',
      en: 'If $n^2 + 45 = m^2$, then $(m - n)(m + n) = 45$.',
    },
    explanation: {
      es: 'Con $m^2 - n^2 = 45$, los factores $m - n < m + n$ multiplican $45$: son $1 \\cdot 45$, $3 \\cdot 15$ o $5 \\cdot 9$. Se obtiene $n = 22$, $n = 6$ y $n = 2$: tres valores.',
      en: 'With $m^2 - n^2 = 45$, the factors $m - n < m + n$ multiply to $45$: they are $1 \\cdot 45$, $3 \\cdot 15$ or $5 \\cdot 9$. This gives $n = 22$, $n = 6$ and $n = 2$: three values.',
    },
    check: 'Recorrí n de 1 a 100000 (desde n = 23 dos cuadrados vecinos ya distan más de 45): n = 2, 6, 22.',
  }),

  s4(5, 'numbers', 'hard', {
    question: {
      es: '¿Cuántas parejas de enteros positivos $(x, y)$, con $x \\leq y$, cumplen la siguiente ecuación?\n$\\dfrac{1}{x} + \\dfrac{1}{y} = \\dfrac{1}{6}$',
      en: 'How many pairs of positive integers $(x, y)$, with $x \\leq y$, satisfy the following equation?\n$\\dfrac{1}{x} + \\dfrac{1}{y} = \\dfrac{1}{6}$',
    },
    options: same(['$2$', '$3$', '$4$', '$5$', '$9$']),
    correctAnswer: 'D',
    hint: {
      es: 'Quita denominadores y factoriza: $xy - 6x - 6y = 0$ se parece a $(x - 6)(y - 6)$.',
      en: 'Clear denominators and factor: $xy - 6x - 6y = 0$ looks like $(x - 6)(y - 6)$.',
    },
    explanation: {
      es: 'La ecuación equivale a $(x - 6)(y - 6) = 36$. Como $x, y > 6$ (cada fracción es menor que $\\tfrac{1}{6}$), los dos factores son positivos, y con $x \\leq y$ son $1 \\cdot 36$, $2 \\cdot 18$, $3 \\cdot 12$, $4 \\cdot 9$ o $6 \\cdot 6$: cinco parejas.',
      en: 'The equation is equivalent to $(x - 6)(y - 6) = 36$. Since $x, y > 6$ (each fraction is less than $\\tfrac{1}{6}$), both factors are positive, and with $x \\leq y$ they are $1 \\cdot 36$, $2 \\cdot 18$, $3 \\cdot 12$, $4 \\cdot 9$ or $6 \\cdot 6$: five pairs.',
    },
    check: 'Recorrí x de 7 a 12 (con x ≤ y, x no pasa de 12) con enteros exactos: (7, 42), (8, 24), (9, 18), (10, 15), (12, 12).',
  }),

  s4(6, 'algebra', 'easy', {
    question: {
      es: 'Si $f(x) = 2x - 3$, ¿cuánto vale $f(f(4))$?',
      en: 'If $f(x) = 2x - 3$, what is $f(f(4))$?',
    },
    options: same(['$5$', '$7$', '$9$', '$11$', '$13$']),
    correctAnswer: 'B',
    hint: {
      es: 'Calcula primero $f(4)$ y aplica $f$ otra vez al resultado.',
      en: 'First find $f(4)$, then apply $f$ again to the result.',
    },
    explanation: {
      es: '$f(4) = 8 - 3 = 5$, y $f(5) = 10 - 3 = 7$.',
      en: '$f(4) = 8 - 3 = 5$, and $f(5) = 10 - 3 = 7$.',
    },
    check: 'Compuse la fórmula: f(f(x)) = 4x − 9, que en x = 4 da 7.',
  }),

  s4(7, 'algebra', 'easy', {
    question: {
      es: 'Las rectas $y = 2x + 1$ e $y = -x + 7$ se cortan en el punto $(a, b)$. ¿Cuánto vale $a + b$?',
      en: 'The lines $y = 2x + 1$ and $y = -x + 7$ meet at the point $(a, b)$. What is $a + b$?',
    },
    options: same(['$4$', '$5$', '$6$', '$7$', '$8$']),
    correctAnswer: 'D',
    hint: {
      es: 'En el punto de corte las dos rectas tienen la misma $y$.',
      en: 'At the meeting point the two lines have the same $y$.',
    },
    explanation: {
      es: 'De $2x + 1 = -x + 7$ sale $x = 2$, y entonces $y = 5$. Así, $a + b = 2 + 5 = 7$.',
      en: 'From $2x + 1 = -x + 7$ we get $x = 2$, and then $y = 5$. So $a + b = 2 + 5 = 7$.',
    },
    check: 'Sustituí (2, 5) en las dos rectas: 2 · 2 + 1 = 5 y −2 + 7 = 5.',
  }),

  s4(8, 'algebra', 'medium', {
    question: {
      es: 'Las raíces de $x^2 - 7x + 5 = 0$ son $r$ y $s$. ¿Cuánto vale $\\dfrac{1}{r} + \\dfrac{1}{s}$?',
      en: 'The roots of $x^2 - 7x + 5 = 0$ are $r$ and $s$. What is $\\dfrac{1}{r} + \\dfrac{1}{s}$?',
    },
    options: same(['$\\dfrac{5}{7}$', '$\\dfrac{7}{5}$', '$2$', '$5$', '$7$']),
    correctAnswer: 'B',
    hint: {
      es: 'No hace falta hallar las raíces: suma las fracciones y usa $r + s$ y $rs$.',
      en: 'You do not need the roots themselves: add the fractions and use $r + s$ and $rs$.',
    },
    explanation: {
      es: '$\\dfrac{1}{r} + \\dfrac{1}{s} = \\dfrac{r + s}{rs}$. En la ecuación, $r + s = 7$ y $rs = 5$, así que el valor es $\\dfrac{7}{5}$.',
      en: '$\\dfrac{1}{r} + \\dfrac{1}{s} = \\dfrac{r + s}{rs}$. From the equation, $r + s = 7$ and $rs = 5$, so the value is $\\dfrac{7}{5}$.',
    },
    check: 'Calculé las raíces (7 ± √29)/2 con decimales y sumé sus inversos: 1,4.',
  }),

  s4(9, 'algebra', 'medium', {
    question: {
      es: '¿Cuántas soluciones reales tiene la siguiente ecuación?\n$|x^2 - 4x| = 3$',
      en: 'How many real solutions does the following equation have?\n$|x^2 - 4x| = 3$',
    },
    options: same(['$0$', '$1$', '$2$', '$3$', '$4$']),
    correctAnswer: 'E',
    hint: {
      es: 'Separa en dos casos: $x^2 - 4x = 3$ y $x^2 - 4x = -3$.',
      en: 'Split into two cases: $x^2 - 4x = 3$ and $x^2 - 4x = -3$.',
    },
    explanation: {
      es: 'Si $x^2 - 4x = 3$, entonces $x = 2 \\pm \\sqrt{7}$. Si $x^2 - 4x = -3$, entonces $(x - 1)(x - 3) = 0$, o sea, $x = 1$ o $x = 3$. En total son cuatro soluciones distintas.',
      en: 'If $x^2 - 4x = 3$, then $x = 2 \\pm \\sqrt{7}$. If $x^2 - 4x = -3$, then $(x - 1)(x - 3) = 0$, so $x = 1$ or $x = 3$. In total there are four different solutions.',
    },
    check: 'Conté los cambios de signo de |x² − 4x| − 3 en una malla fina de −10 a 10: 4.',
  }),

  s4(10, 'algebra', 'hard', {
    question: {
      es: 'Una función $f$ cumple la siguiente ecuación para todo número real $x$.\n$f(x) + 2f(1 - x) = 3x$\n¿Cuánto vale $f(2)$?',
      en: 'A function $f$ satisfies the following equation for every real number $x$.\n$f(x) + 2f(1 - x) = 3x$\nWhat is $f(2)$?',
    },
    options: same(['$-4$', '$-2$', '$0$', '$2$', '$4$']),
    correctAnswer: 'A',
    hint: {
      es: 'Usa $x = 2$ y luego $x = -1$: aparecen las mismas dos incógnitas.',
      en: 'Use $x = 2$ and then $x = -1$: the same two unknowns appear.',
    },
    explanation: {
      es: 'Con $x = 2$: $f(2) + 2f(-1) = 6$. Con $x = -1$: $f(-1) + 2f(2) = -3$. De la segunda, $f(-1) = -3 - 2f(2)$; al sustituir, $f(2) - 6 - 4f(2) = 6$, así que $f(2) = -4$.',
      en: 'With $x = 2$: $f(2) + 2f(-1) = 6$. With $x = -1$: $f(-1) + 2f(2) = -3$. From the second, $f(-1) = -3 - 2f(2)$; substituting, $f(2) - 6 - 4f(2) = 6$, so $f(2) = -4$.',
    },
    check: 'Otra vía: f(x) = −3x + 2 cumple la ecuación (la probé en 2001 valores de x) y da f(2) = −4.',
  }),

  s4(11, 'geometry', 'easy', {
    question: {
      es: 'Un triángulo rectángulo tiene un ángulo de $30^\\circ$ y su hipotenusa mide $10$ cm. ¿Cuánto mide el cateto opuesto a ese ángulo?',
      en: 'A right triangle has a $30^\\circ$ angle and its hypotenuse is $10$ cm long. How long is the leg opposite that angle?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-011.svg',
      alt: { es: 'Un triángulo rectángulo con hipotenusa de 10 cm y un ángulo de 30°; el cateto opuesto a ese ángulo tiene un signo de interrogación.', en: 'A right triangle with a 10 cm hypotenuse and a 30° angle; the leg opposite that angle has a question mark.' },
    },
    options: same(['$5$ cm', '$5\\sqrt{2}$ cm', '$5\\sqrt{3}$ cm', '$8$ cm', '$10$ cm']),
    correctAnswer: 'A',
    hint: {
      es: 'Un triángulo así es la mitad de un triángulo equilátero.',
      en: 'A triangle like this is half of an equilateral triangle.',
    },
    explanation: {
      es: 'Dos copias pegadas por el cateto largo forman un triángulo equilátero de lado $10$. El cateto opuesto a $30^\\circ$ es la mitad de un lado: $5$ cm.',
      en: 'Two copies glued along the long leg form an equilateral triangle with side $10$. The leg opposite $30^\\circ$ is half of a side: $5$ cm.',
    },
    check: 'Con el seno en decimales: 10 · sen 30° = 5.',
  }),

  s4(12, 'geometry', 'easy', {
    question: {
      es: 'Un ángulo agudo $\\theta$ cumple la siguiente igualdad.\n$\\text{sen}\\, \\theta = \\dfrac{3}{5}$\n¿Cuánto vale $\\tan \\theta$?',
      en: 'An acute angle $\\theta$ satisfies the following equation.\n$\\sin \\theta = \\dfrac{3}{5}$\nWhat is $\\tan \\theta$?',
    },
    options: same(['$\\dfrac{3}{5}$', '$\\dfrac{3}{4}$', '$\\dfrac{4}{5}$', '$\\dfrac{4}{3}$', '$\\dfrac{5}{3}$']),
    correctAnswer: 'B',
    hint: {
      es: 'Dibuja un triángulo rectángulo con cateto opuesto $3$ e hipotenusa $5$.',
      en: 'Draw a right triangle with opposite leg $3$ and hypotenuse $5$.',
    },
    explanation: {
      es: 'El cateto que falta mide $\\sqrt{25 - 9} = 4$, así que $\\tan \\theta = \\dfrac{3}{4}$.',
      en: 'The missing leg is $\\sqrt{25 - 9} = 4$, so $\\tan \\theta = \\dfrac{3}{4}$.',
    },
    check: 'En decimales: arcoseno de 0,6 y la tangente de ese ángulo dan 0,75.',
  }),

  s4(13, 'geometry', 'easy', {
    question: {
      es: 'El punto $M = (2, 3)$ es el punto medio del segmento $AB$, y $A = (-1, 5)$. ¿Cuál es el punto $B$?',
      en: 'The point $M = (2, 3)$ is the midpoint of segment $AB$, and $A = (-1, 5)$. What is the point $B$?',
    },
    options: same(['$(\\tfrac{1}{2}, 4)$', '$(3, -2)$', '$(3, 1)$', '$(5, -1)$', '$(5, 1)$']),
    correctAnswer: 'E',
    hint: {
      es: 'De $A$ a $M$ y de $M$ a $B$ se avanza lo mismo.',
      en: 'Going from $A$ to $M$ and from $M$ to $B$ is the same step.',
    },
    explanation: {
      es: 'De $A$ a $M$ se avanza $3$ en $x$ y $-2$ en $y$. Avanzando lo mismo desde $M$ se llega a $B = (5, 1)$.',
      en: 'From $A$ to $M$ we move $3$ in $x$ and $-2$ in $y$. Moving the same from $M$ we reach $B = (5, 1)$.',
    },
    check: 'Con la fórmula del punto medio: ((−1 + 5)/2, (5 + 1)/2) = (2, 3).',
  }),

  s4(14, 'geometry', 'medium', {
    question: {
      es: 'Un sector circular de radio $12$ cm y ángulo $120^\\circ$ se enrolla, sin solapar, para formar la superficie lateral de un cono. ¿Cuál es la altura del cono?',
      en: 'A circular sector with radius $12$ cm and angle $120^\\circ$ is rolled up, with no overlap, into the lateral surface of a cone. What is the height of the cone?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-014.svg',
      alt: { es: 'Un sector circular de radio 12 cm y ángulo de 120° que se enrolla para formar un cono; la altura del cono tiene un signo de interrogación.', en: 'A circular sector with radius 12 cm and angle 120° that is rolled into a cone; the cone\'s height has a question mark.' },
    },
    options: same(['$8$ cm', '$4\\sqrt{5}$ cm', '$10$ cm', '$8\\sqrt{2}$ cm', '$12$ cm']),
    correctAnswer: 'D',
    hint: {
      es: 'El arco del sector se convierte en la circunferencia de la base; el radio del sector, en la generatriz.',
      en: 'The arc of the sector becomes the circle of the base; the radius of the sector becomes the slant height.',
    },
    explanation: {
      es: 'El arco mide $\\dfrac{1}{3} \\cdot 2\\pi \\cdot 12 = 8\\pi$, así que la base tiene radio $4$. La generatriz mide $12$, y la altura es $\\sqrt{144 - 16} = \\sqrt{128} = 8\\sqrt{2}$ cm.',
      en: 'The arc is $\\dfrac{1}{3} \\cdot 2\\pi \\cdot 12 = 8\\pi$, so the base has radius $4$. The slant height is $12$, and the height is $\\sqrt{144 - 16} = \\sqrt{128} = 8\\sqrt{2}$ cm.',
    },
    check: 'Con áreas: el sector mide 48π y πrl = 12πr da r = 4; √(144 − 16) ≈ 11,314 = 8√2.',
  }),

  s4(15, 'geometry', 'medium', {
    question: {
      es: 'Un triángulo tiene lados de $13$ cm, $14$ cm y $15$ cm. ¿Cuánto mide la altura sobre el lado de $14$ cm?',
      en: 'A triangle has sides of $13$ cm, $14$ cm and $15$ cm. What is the height onto the $14$ cm side?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-015.svg',
      alt: { es: 'Un triángulo con lados de 13, 14 y 15 cm y la altura sobre el lado de 14 punteada, con un signo de interrogación.', en: 'A triangle with sides of 13, 14 and 15 cm and the height to the 14 cm side dashed, with a question mark.' },
    },
    options: same(['$9$ cm', '$10$ cm', '$11$ cm', '$12$ cm', '$13$ cm']),
    correctAnswer: 'D',
    hint: {
      es: 'La altura parte el lado de $14$ en dos trozos, $x$ y $14 - x$. Usa Pitágoras a cada lado.',
      en: 'The height cuts the $14$ side into two pieces, $x$ and $14 - x$. Use Pythagoras on each side.',
    },
    explanation: {
      es: 'Si la altura es $h$: $x^2 + h^2 = 169$ y $(14 - x)^2 + h^2 = 225$. Al restar, $196 - 28x = 56$, así que $x = 5$ y $h = \\sqrt{169 - 25} = 12$ cm.',
      en: 'If the height is $h$: $x^2 + h^2 = 169$ and $(14 - x)^2 + h^2 = 225$. Subtracting, $196 - 28x = 56$, so $x = 5$ and $h = \\sqrt{169 - 25} = 12$ cm.',
    },
    check: 'Con Herón: s = 21, área √(21 · 8 · 7 · 6) = 84, y h = 2 · 84 / 14 = 12.',
  }),

  s4(16, 'geometry', 'medium', {
    question: {
      es: 'En el triángulo $ABC$, $AB = 6$, $AC = 9$ y $BC = 10$. La bisectriz del ángulo $A$ corta al lado $BC$ en el punto $D$. ¿Cuánto mide $BD$?',
      en: 'In triangle $ABC$, $AB = 6$, $AC = 9$ and $BC = 10$. The bisector of angle $A$ meets side $BC$ at the point $D$. What is the length of $BD$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-016.svg',
      alt: { es: 'Un triángulo ABC con AB = 6, AC = 9 y BC = 10; la bisectriz del ángulo A llega a D sobre BC, y BD tiene un signo de interrogación.', en: 'A triangle ABC with AB = 6, AC = 9 and BC = 10; the bisector of angle A meets BC at D, and BD has a question mark.' },
    },
    options: same(['$3$', '$4$', '$\\dfrac{9}{2}$', '$5$', '$6$']),
    correctAnswer: 'B',
    hint: {
      es: 'La bisectriz divide el lado opuesto en la misma razón que los otros dos lados.',
      en: 'The bisector divides the opposite side in the same ratio as the other two sides.',
    },
    explanation: {
      es: 'Por el teorema de la bisectriz, $\\dfrac{BD}{DC} = \\dfrac{AB}{AC} = \\dfrac{2}{3}$. Como $BD + DC = 10$, resulta $BD = 4$ y $DC = 6$.',
      en: 'By the angle bisector theorem, $\\dfrac{BD}{DC} = \\dfrac{AB}{AC} = \\dfrac{2}{3}$. Since $BD + DC = 10$, we get $BD = 4$ and $DC = 6$.',
    },
    check: 'Con coordenadas (B = (0, 0), C = (10, 0)) hallé A y comprobé en decimales que los ángulos BAD y DAC son iguales con D = (4, 0).',
  }),

  s4(17, 'geometry', 'hard', {
    question: {
      es: 'Dos circunferencias de radios $1$ y $4$ son tangentes por fuera, y las dos son tangentes a una misma recta, del mismo lado. Una tercera circunferencia, más pequeña, cabe en el hueco entre las dos y la recta, tangente a las tres. ¿Cuál es su radio?',
      en: 'Two circles of radii $1$ and $4$ are externally tangent, and both are tangent to the same line, on the same side. A third, smaller circle fits in the gap between the two and the line, tangent to all three. What is its radius?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-017.svg',
      alt: { es: 'Dos circunferencias de radios 1 y 4, tangentes entre sí y a una recta; en el hueco entre ellas y la recta hay una circunferencia más pequeña, tangente a las tres, con un signo de interrogación.', en: 'Two circles with radii 1 and 4, tangent to each other and to a line; in the gap between them and the line there is a smaller circle, tangent to all three, with a question mark.' },
    },
    options: same(['$\\dfrac{1}{4}$', '$\\dfrac{1}{3}$', '$\\dfrac{4}{9}$', '$\\dfrac{1}{2}$', '$\\dfrac{2}{3}$']),
    correctAnswer: 'C',
    hint: {
      es: 'Si dos circunferencias de radios $a$ y $b$ son tangentes entre sí y a una recta, sus puntos de contacto con la recta distan $2\\sqrt{ab}$.',
      en: 'If two circles of radii $a$ and $b$ are tangent to each other and to a line, their points of contact with the line are $2\\sqrt{ab}$ apart.',
    },
    explanation: {
      es: 'Por Pitágoras, dos circunferencias de radios $a$ y $b$ tangentes entre sí y a la recta la tocan a distancia $2\\sqrt{ab}$. Entre las dos grandes hay $2\\sqrt{4} = 4$. Con radio $r$ para la pequeña: $2\\sqrt{r} + 2\\sqrt{4r} = 4$, o sea, $6\\sqrt{r} = 4$. Entonces $\\sqrt{r} = \\dfrac{2}{3}$ y $r = \\dfrac{4}{9}$.',
      en: 'By Pythagoras, two circles of radii $a$ and $b$ tangent to each other and to the line touch it $2\\sqrt{ab}$ apart. Between the two large ones that is $2\\sqrt{4} = 4$. With radius $r$ for the small one: $2\\sqrt{r} + 2\\sqrt{4r} = 4$, that is, $6\\sqrt{r} = 4$. So $\\sqrt{r} = \\dfrac{2}{3}$ and $r = \\dfrac{4}{9}$.',
    },
    check: 'Con coordenadas (centros (0, 1), (4, 4) y (x, r)) busqué x y r numéricamente, sin la fórmula: r ≈ 0,4444.',
  }),

  s4(18, 'geometry', 'hard', {
    question: {
      es: 'Un trapecio isósceles tiene bases de $6$ cm y $10$ cm, y sus diagonales son perpendiculares. ¿Cuál es su área?',
      en: 'An isosceles trapezoid has bases of $6$ cm and $10$ cm, and its diagonals are perpendicular. What is its area?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-018.svg',
      alt: { es: 'Un trapecio isósceles con bases de 6 cm y 10 cm y sus diagonales perpendiculares.', en: 'An isosceles trapezoid with bases of 6 cm and 10 cm and perpendicular diagonals.' },
    },
    options: same(['$64$ cm$^2$', '$72$ cm$^2$', '$80$ cm$^2$', '$96$ cm$^2$', '$128$ cm$^2$']),
    correctAnswer: 'A',
    hint: {
      es: 'Las diagonales forman, sobre cada base, un triángulo rectángulo isósceles. ¿Cuánto mide su altura?',
      en: 'On each base the diagonals form an isosceles right triangle. How tall is it?',
    },
    explanation: {
      es: 'Sobre cada base, las diagonales forman un triángulo rectángulo isósceles, cuya altura es la mitad de la base: $3$ y $5$. La altura del trapecio es $3 + 5 = 8$, y el área es $\\dfrac{6 + 10}{2} \\cdot 8 = 64$ cm$^2$.',
      en: 'On each base the diagonals form an isosceles right triangle, whose height is half the base: $3$ and $5$. The height of the trapezoid is $3 + 5 = 8$, and the area is $\\dfrac{6 + 10}{2} \\cdot 8 = 64$ cm$^2$.',
    },
    check: 'Con coordenadas (−5, 0), (5, 0), (3, h), (−3, h): las diagonales son perpendiculares solo con h = 8, y la fórmula de la lazada da área 64.',
  }),

  s4(19, 'counting', 'easy', {
    question: {
      es: '¿Cuántos números de tres cifras se leen igual de izquierda a derecha que de derecha a izquierda (como $474$)?',
      en: 'How many three-digit numbers read the same from left to right as from right to left (like $474$)?',
    },
    options: same(['$81$', '$90$', '$99$', '$100$', '$900$']),
    correctAnswer: 'B',
    hint: {
      es: 'La tercera cifra queda fijada por la primera.',
      en: 'The third digit is fixed by the first.',
    },
    explanation: {
      es: 'La primera cifra tiene $9$ opciones (no puede ser $0$), la del medio $10$ y la última debe repetir la primera: $9 \\cdot 10 = 90$.',
      en: 'The first digit has $9$ options (it cannot be $0$), the middle one $10$, and the last must repeat the first: $9 \\cdot 10 = 90$.',
    },
    check: 'Recorrí del 100 al 999 y conté los que coinciden con su reverso: 90.',
  }),

  s4(20, 'counting', 'medium', {
    question: {
      es: 'Se lanzan dos dados comunes. ¿Cuál es la probabilidad de que la suma de los dos sea un número primo?',
      en: 'Two standard dice are rolled. What is the probability that their sum is a prime number?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-020.svg',
      alt: { es: 'Dos dados comunes.', en: 'Two standard dice.' },
    },
    options: same(['$\\dfrac{1}{4}$', '$\\dfrac{1}{3}$', '$\\dfrac{5}{12}$', '$\\dfrac{1}{2}$', '$\\dfrac{7}{12}$']),
    correctAnswer: 'C',
    hint: {
      es: 'Hay $36$ resultados igual de probables. Las sumas primas son $2, 3, 5, 7$ y $11$.',
      en: 'There are $36$ equally likely outcomes. The prime sums are $2, 3, 5, 7$ and $11$.',
    },
    explanation: {
      es: 'Las sumas $2, 3, 5, 7$ y $11$ salen de $1, 2, 4, 6$ y $2$ maneras: $15$ de $36$. La probabilidad es $\\dfrac{15}{36} = \\dfrac{5}{12}$.',
      en: 'The sums $2, 3, 5, 7$ and $11$ come up in $1, 2, 4, 6$ and $2$ ways: $15$ out of $36$. The probability is $\\dfrac{15}{36} = \\dfrac{5}{12}$.',
    },
    check: 'Recorrí las 36 parejas de dados y conté las de suma prima: 15.',
  }),

  s4(21, 'counting', 'hard', {
    question: {
      es: 'Una hormiga va del punto $(0, 0)$ al punto $(4, 4)$ dando pasos de longitud $1$, solo hacia la derecha o hacia arriba, y no puede pasar por el punto $(2, 2)$. ¿Cuántos caminos tiene?',
      en: 'An ant goes from the point $(0, 0)$ to the point $(4, 4)$ in steps of length $1$, only to the right or up, and it cannot pass through the point $(2, 2)$. How many paths does it have?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-021.svg',
      alt: { es: 'Una cuadrícula de 4 por 4 desde (0, 0) hasta (4, 4); el punto (2, 2) está tachado.', en: 'A 4 by 4 grid from (0, 0) to (4, 4); the point (2, 2) is crossed out.' },
    },
    options: same(['$34$', '$35$', '$36$', '$40$', '$70$']),
    correctAnswer: 'A',
    hint: {
      es: 'Cuenta todos los caminos y resta los que pasan por $(2, 2)$.',
      en: 'Count all the paths and subtract those through $(2, 2)$.',
    },
    explanation: {
      es: 'Cada camino es un orden de $4$ pasos a la derecha y $4$ hacia arriba: $\\binom{8}{4} = 70$. Por $(2, 2)$ pasan $\\binom{4}{2} \\cdot \\binom{4}{2} = 36$. Quedan $70 - 36 = 34$.',
      en: 'Each path is an ordering of $4$ steps right and $4$ up: $\\binom{8}{4} = 70$. Through $(2, 2)$ there are $\\binom{4}{2} \\cdot \\binom{4}{2} = 36$. That leaves $70 - 36 = 34$.',
    },
    check: 'Sumé casilla por casilla (cada una es la suma de la de abajo y la de la izquierda) con (2, 2) en 0: 34.',
  }),

  s4(22, 'counting', 'hard', {
    question: {
      es: '¿Cuántos subconjuntos del siguiente conjunto no contienen dos números consecutivos? (El conjunto vacío cuenta.)\n$\\{1, 2, 3, \\dots, 10\\}$',
      en: 'How many subsets of the following set contain no two consecutive numbers? (The empty set counts.)\n$\\{1, 2, 3, \\dots, 10\\}$',
    },
    options: same(['$89$', '$120$', '$128$', '$144$', '$233$']),
    correctAnswer: 'D',
    hint: {
      es: 'Sea $a_n$ la respuesta para $\\{1, \\dots, n\\}$. Separa según $n$ esté o no en el subconjunto.',
      en: 'Let $a_n$ be the answer for $\\{1, \\dots, n\\}$. Split on whether $n$ is in the subset.',
    },
    explanation: {
      es: 'Sin $n$ hay $a_{n-1}$ subconjuntos; con $n$, no puede estar $n - 1$, y hay $a_{n-2}$. Así $a_n = a_{n-1} + a_{n-2}$, con $a_1 = 2$ y $a_2 = 3$: $2, 3, 5, 8, 13, 21, 34, 55, 89, 144$. Entonces $a_{10} = 144$.',
      en: 'Without $n$ there are $a_{n-1}$ subsets; with $n$, $n - 1$ cannot be in it, leaving $a_{n-2}$. So $a_n = a_{n-1} + a_{n-2}$, with $a_1 = 2$ and $a_2 = 3$: $2, 3, 5, 8, 13, 21, 34, 55, 89, 144$. Hence $a_{10} = 144$.',
    },
    check: 'Recorrí los 1024 subconjuntos y descarté los que tienen dos consecutivos: quedan 144.',
  }),

  s4(23, 'logic', 'easy', {
    question: {
      es: 'El profesor dijo: «Todos aprobaron el examen». Después se supo que eso era falso. ¿Qué es seguro?',
      en: 'The teacher said: "Everyone passed the exam." It later turned out that this was false. What is certain?',
    },
    options: {
      es: [
        'Nadie aprobó.',
        'Exactamente uno no aprobó.',
        'La mayoría no aprobó.',
        'Al menos uno aprobó.',
        'Al menos uno no aprobó.',
      ],
      en: [
        'Nobody passed.',
        'Exactly one person did not pass.',
        'Most people did not pass.',
        'At least one person passed.',
        'At least one person did not pass.',
      ],
    },
    correctAnswer: 'E',
    hint: {
      es: 'Para que «todos» sea falso, ¿cuántos hacen falta que no cumplan?',
      en: 'For "everyone" to be false, how many people have to fail it?',
    },
    explanation: {
      es: 'Lo contrario de «todos aprobaron» es «al menos uno no aprobó». Las demás opciones pueden ser falsas: por ejemplo, podría no aprobar nadie o reprobar solo uno.',
      en: 'The opposite of "everyone passed" is "at least one person did not pass". The other options can be false: for example, nobody might have passed, or just one person might have failed.',
    },
    check: 'Probé todos los resultados de un salón de 5 con alguien reprobado: la E se cumple siempre y las otras cuatro fallan en alguno.',
  }),

  s4(24, 'logic', 'hard', {
    question: {
      es: 'Cuatro equipos $A$, $B$, $C$ y $D$ juegan un torneo, todos contra todos una vez. Ganar da $3$ puntos, empatar $1$ y perder $0$. Al final, $A$ tiene $7$ puntos, $B$ tiene $5$ y $C$ tiene $3$. ¿Cuántos puntos tiene $D$?',
      en: 'Four teams $A$, $B$, $C$ and $D$ play a tournament, each team playing each other once. A win gives $3$ points, a draw $1$ and a loss $0$. In the end, $A$ has $7$ points, $B$ has $5$ and $C$ has $3$. How many points does $D$ have?',
    },
    options: same(['$0$', '$1$', '$2$', '$3$', '$4$']),
    correctAnswer: 'B',
    hint: {
      es: 'Cada equipo juega $3$ partidos. ¿De qué manera se consiguen $7$ puntos y $5$ puntos?',
      en: 'Each team plays $3$ games. How can a team get $7$ points, and $5$ points?',
    },
    explanation: {
      es: '$A$ ganó $2$ y empató $1$; $B$ ganó $1$ y empató $2$, así que $B$ no perdió. Si $C$ hubiera empatado sus tres partidos, $A$ tendría su empate con $C$ y le habría ganado a $B$, lo que es imposible. Luego $C$ ganó uno y perdió dos, sin empates. Entonces $B$ empató con $A$ y con $D$, $A$ no empató con nadie más, y $D$ solo pudo empatar con $B$. Como $C$ le ganó a alguien, y $A$ y $B$ no perdieron con él, le ganó a $D$. $A$ también le ganó a $D$: $D$ tiene $1$ punto.',
      en: '$A$ won $2$ and drew $1$; $B$ won $1$ and drew $2$, so $B$ never lost. If $C$ had drawn all three games, $A$ would have its draw with $C$ and would have beaten $B$, which is impossible. So $C$ won one and lost two, with no draws. Then $B$ drew with $A$ and with $D$, $A$ drew with nobody else, and $D$ could only have drawn with $B$. Since $C$ beat someone, and neither $A$ nor $B$ lost to it, it beat $D$. $A$ also beat $D$: $D$ has $1$ point.',
    },
    check: 'Recorrí los 3^6 = 729 resultados posibles de los 6 partidos: solo se da con D = 1 punto.',
  }),

  s4(25, 'patterns', 'easy', {
    question: {
      es: 'En una progresión geométrica, el primer término es $3$ y el cuarto es $81$. ¿Cuál es el quinto término?',
      en: 'In a geometric sequence, the first term is $3$ and the fourth is $81$. What is the fifth term?',
    },
    options: same(['$107$', '$108$', '$162$', '$189$', '$243$']),
    correctAnswer: 'E',
    hint: {
      es: 'Del primero al cuarto término se multiplica tres veces por la razón.',
      en: 'From the first to the fourth term we multiply by the ratio three times.',
    },
    explanation: {
      es: 'Si la razón es $r$, entonces $3r^3 = 81$, o sea, $r^3 = 27$ y $r = 3$. El quinto término es $81 \\cdot 3 = 243$.',
      en: 'If the ratio is $r$, then $3r^3 = 81$, so $r^3 = 27$ and $r = 3$. The fifth term is $81 \\cdot 3 = 243$.',
    },
    check: 'Escribí la sucesión multiplicando: 3, 9, 27, 81, 243.',
  }),

  s4(26, 'numbers', 'easy', {
    question: {
      es: '¿Cuál es el mayor factor primo de $2^{10} - 1$?',
      en: 'What is the largest prime factor of $2^{10} - 1$?',
    },
    options: same(['$11$', '$13$', '$23$', '$31$', '$41$']),
    correctAnswer: 'D',
    hint: {
      es: '$2^{10} = (2^5)^2$: es una diferencia de cuadrados.',
      en: '$2^{10} = (2^5)^2$: this is a difference of squares.',
    },
    explanation: {
      es: '$2^{10} - 1 = (2^5 - 1)(2^5 + 1) = 31 \\cdot 33 = 3 \\cdot 11 \\cdot 31$. El mayor factor primo es $31$.',
      en: '$2^{10} - 1 = (2^5 - 1)(2^5 + 1) = 31 \\cdot 33 = 3 \\cdot 11 \\cdot 31$. The largest prime factor is $31$.',
    },
    check: 'Factoricé 1023 por división sucesiva entre primos en un programa aparte: 3, 11, 31.',
  }),

  s4(27, 'numbers', 'medium', {
    question: {
      es: '¿Cuántos divisores positivos de $720$ son múltiplos de $12$?',
      en: 'How many positive divisors of $720$ are multiples of $12$?',
    },
    options: same(['$6$', '$8$', '$9$', '$10$', '$12$']),
    correctAnswer: 'E',
    hint: {
      es: 'Escribe cada uno como $12k$. ¿Qué condición debe cumplir $k$?',
      en: 'Write each one as $12k$. What must $k$ satisfy?',
    },
    explanation: {
      es: 'El número $12k$ divide a $720 = 12 \\cdot 60$ justo cuando $k$ divide a $60$. Como $60 = 2^2 \\cdot 3 \\cdot 5$ tiene $3 \\cdot 2 \\cdot 2 = 12$ divisores, hay $12$.',
      en: 'The number $12k$ divides $720 = 12 \\cdot 60$ exactly when $k$ divides $60$. Since $60 = 2^2 \\cdot 3 \\cdot 5$ has $3 \\cdot 2 \\cdot 2 = 12$ divisors, there are $12$.',
    },
    check: 'Recorrí del 1 al 720 contando los que dividen a 720 y son múltiplos de 12: 12.',
  }),

  s4(28, 'numbers', 'hard', {
    question: {
      es: '¿Cuántos números primos $p$ cumplen que $p^2 + 2$ también es primo?',
      en: 'How many prime numbers $p$ are there such that $p^2 + 2$ is also prime?',
    },
    options: {
      es: ['$0$', '$1$', '$2$', '$3$', 'Infinitos'],
      en: ['$0$', '$1$', '$2$', '$3$', 'Infinitely many'],
    },
    correctAnswer: 'B',
    hint: {
      es: 'Prueba con los primeros primos y mira el resto al dividir entre $3$.',
      en: 'Try the first few primes and look at the remainder on division by $3$.',
    },
    explanation: {
      es: 'Si $p = 3$, entonces $p^2 + 2 = 11$, que es primo. Si $p \\neq 3$, $p$ no es múltiplo de $3$, así que $p^2$ deja resto $1$ al dividirlo entre $3$, y $p^2 + 2$ es múltiplo de $3$ y mayor que $3$: no es primo. El único es $p = 3$.',
      en: 'If $p = 3$, then $p^2 + 2 = 11$, which is prime. If $p \\neq 3$, then $p$ is not a multiple of $3$, so $p^2$ leaves remainder $1$ on division by $3$, and $p^2 + 2$ is a multiple of $3$ greater than $3$: it is not prime. The only one is $p = 3$.',
    },
    check: 'Probé en un programa aparte todos los primos menores que 100 000: solo funciona p = 3. Los restos de p² entre 3 se comprobaron aparte: 0 o 1.',
  }),

  s4(29, 'algebra', 'easy', {
    question: {
      es: 'La parábola $y = x^2 - 6x + 11$ tiene su vértice en el punto $(h, k)$. ¿Cuánto vale $k$?',
      en: 'The parabola $y = x^2 - 6x + 11$ has its vertex at the point $(h, k)$. What is $k$?',
    },
    options: same(['$2$', '$3$', '$5$', '$9$', '$11$']),
    correctAnswer: 'A',
    hint: {
      es: 'Completa el cuadrado: $x^2 - 6x$ es casi $(x - 3)^2$.',
      en: 'Complete the square: $x^2 - 6x$ is almost $(x - 3)^2$.',
    },
    explanation: {
      es: '$y = (x - 3)^2 - 9 + 11 = (x - 3)^2 + 2$. El menor valor de $y$ es $2$, cuando $x = 3$. Así, $k = 2$.',
      en: '$y = (x - 3)^2 - 9 + 11 = (x - 3)^2 + 2$. The least value of $y$ is $2$, at $x = 3$. So $k = 2$.',
    },
    check: 'Usé h = 6/2 = 3 y evalué: 9 − 18 + 11 = 2.',
  }),

  s4(30, 'algebra', 'medium', {
    question: {
      es: 'Si $2^x = 3$ y $3^y = 16$, ¿cuánto vale $xy$?',
      en: 'If $2^x = 3$ and $3^y = 16$, what is $xy$?',
    },
    options: same(['$3$', '$4$', '$6$', '$8$', '$12$']),
    correctAnswer: 'B',
    hint: {
      es: 'Sustituye el $3$ de la segunda igualdad por $2^x$.',
      en: 'Replace the $3$ in the second equation with $2^x$.',
    },
    explanation: {
      es: '$16 = 3^y = (2^x)^y = 2^{xy}$. Como $16 = 2^4$, resulta $xy = 4$.',
      en: '$16 = 3^y = (2^x)^y = 2^{xy}$. Since $16 = 2^4$, we get $xy = 4$.',
    },
    check: 'Con logaritmos: x = log₂ 3 ≈ 1,585, y = log₃ 16 ≈ 2,524, y su producto da 4.',
  }),

  s4(31, 'algebra', 'hard', {
    question: {
      es: 'Un polinomio $P$ de grado $3$ cumple $P(1) = 1$, $P(2) = 2$, $P(3) = 3$ y $P(4) = 10$. ¿Cuánto vale $P(5)$?',
      en: 'A polynomial $P$ of degree $3$ satisfies $P(1) = 1$, $P(2) = 2$, $P(3) = 3$ and $P(4) = 10$. What is $P(5)$?',
    },
    options: same(['$24$', '$25$', '$26$', '$28$', '$29$']),
    correctAnswer: 'E',
    hint: {
      es: 'Mira el polinomio $P(x) - x$. ¿Dónde vale $0$?',
      en: 'Look at the polynomial $P(x) - x$. Where is it $0$?',
    },
    explanation: {
      es: '$P(x) - x$ tiene grado $3$ y raíces $1$, $2$ y $3$, así que $P(x) - x = c(x - 1)(x - 2)(x - 3)$. Con $x = 4$: $10 - 4 = 6c$, de donde $c = 1$. Con $x = 5$: $P(5) = 5 + 4 \\cdot 3 \\cdot 2 = 29$.',
      en: '$P(x) - x$ has degree $3$ and roots $1$, $2$ and $3$, so $P(x) - x = c(x - 1)(x - 2)(x - 3)$. With $x = 4$: $10 - 4 = 6c$, so $c = 1$. With $x = 5$: $P(5) = 5 + 4 \\cdot 3 \\cdot 2 = 29$.',
    },
    check: 'Interpolé con diferencias finitas: en 1, 2, 3, 10 la tercera diferencia es 6 y constante; el siguiente valor es 29.',
  }),

  s4(32, 'geometry', 'easy', {
    question: {
      es: 'La diagonal de una cara de un cubo mide $6\\sqrt{2}$ cm. ¿Cuál es el volumen del cubo?',
      en: 'The diagonal of one face of a cube is $6\\sqrt{2}$ cm long. What is the volume of the cube?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-032.svg',
      alt: { es: 'Un cubo con la diagonal de una de sus caras marcada: 6√2 cm.', en: 'A cube with the diagonal of one face marked: 6√2 cm.' },
    },
    options: same(['$36$ cm$^3$', '$72$ cm$^3$', '$108$ cm$^3$', '$216$ cm$^3$', '$432$ cm$^3$']),
    correctAnswer: 'D',
    hint: {
      es: 'La diagonal de un cuadrado de lado $a$ mide $a\\sqrt{2}$.',
      en: 'The diagonal of a square with side $a$ is $a\\sqrt{2}$.',
    },
    explanation: {
      es: 'De $a\\sqrt{2} = 6\\sqrt{2}$ sale $a = 6$. El volumen es $6^3 = 216$ cm$^3$.',
      en: 'From $a\\sqrt{2} = 6\\sqrt{2}$ we get $a = 6$. The volume is $6^3 = 216$ cm$^3$.',
    },
    check: 'Por Pitágoras: a² + a² = 72, a² = 36, a = 6, y 6 · 6 · 6 = 216.',
  }),

  s4(33, 'geometry', 'medium', {
    question: {
      es: 'Dos lados de un triángulo miden $8$ cm y $15$ cm, y el ángulo entre ellos mide $60^\\circ$. ¿Cuánto mide el tercer lado?',
      en: 'Two sides of a triangle are $8$ cm and $15$ cm long, and the angle between them is $60^\\circ$. How long is the third side?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-033.svg',
      alt: { es: 'Un triángulo con dos lados de 8 cm y 15 cm y un ángulo de 60° entre ellos; el tercer lado tiene un signo de interrogación.', en: 'A triangle with two sides of 8 cm and 15 cm and a 60° angle between them; the third side has a question mark.' },
    },
    options: same(['$11$ cm', '$12$ cm', '$13$ cm', '$14$ cm', '$17$ cm']),
    correctAnswer: 'C',
    hint: {
      es: 'Usa el teorema del coseno, o traza una altura para formar triángulos rectángulos.',
      en: 'Use the law of cosines, or draw an altitude to get right triangles.',
    },
    explanation: {
      es: 'Por el teorema del coseno, el tercer lado $c$ cumple $c^2 = 8^2 + 15^2 - 2 \\cdot 8 \\cdot 15 \\cdot \\cos 60^\\circ = 64 + 225 - 120 = 169$. Entonces $c = 13$ cm.',
      en: 'By the law of cosines, the third side $c$ satisfies $c^2 = 8^2 + 15^2 - 2 \\cdot 8 \\cdot 15 \\cdot \\cos 60^\\circ = 64 + 225 - 120 = 169$. So $c = 13$ cm.',
    },
    check: 'Con coordenadas: (0, 0), (15, 0) y (8 cos 60°, 8 sen 60°) = (4, 4√3). La distancia es √(121 + 48) = 13.',
  }),

  s4(34, 'geometry', 'hard', {
    question: {
      es: 'Una circunferencia pasa por dos vértices consecutivos de un cuadrado de lado $4$ y es tangente al lado opuesto al que une esos vértices. ¿Cuál es su radio?',
      en: 'A circle passes through two adjacent vertices of a square with side $4$ and is tangent to the side opposite the one joining those vertices. What is its radius?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-034.svg',
      alt: { es: 'Un cuadrado de lado 4 y una circunferencia que pasa por dos vértices consecutivos y toca el lado opuesto; su radio tiene un signo de interrogación.', en: 'A square with side 4 and a circle through two consecutive vertices that touches the opposite side; its radius has a question mark.' },
    },
    options: same(['$2$', '$\\dfrac{9}{4}$', '$\\dfrac{5}{2}$', '$2\\sqrt{2}$', '$3$']),
    correctAnswer: 'C',
    hint: {
      es: 'El centro está en el eje de simetría del cuadrado. Pon coordenadas y usa Pitágoras.',
      en: 'The center is on the axis of symmetry of the square. Use coordinates and the Pythagorean theorem.',
    },
    explanation: {
      es: 'Pon los vértices en $(0, 0)$ y $(4, 0)$, y el lado opuesto en $y = 4$. El centro es $(2, 4 - r)$, porque está a distancia $r$ de ese lado. La distancia a $(0, 0)$ también es $r$: $4 + (4 - r)^2 = r^2$, o sea, $20 - 8r = 0$, y $r = \\dfrac{5}{2}$.',
      en: 'Put the vertices at $(0, 0)$ and $(4, 0)$, and the opposite side on $y = 4$. The center is $(2, 4 - r)$, since it is at distance $r$ from that side. Its distance to $(0, 0)$ is also $r$: $4 + (4 - r)^2 = r^2$, so $20 - 8r = 0$ and $r = \\dfrac{5}{2}$.',
    },
    check: 'Búsqueda numérica del centro sobre el eje en un programa aparte: r = 2,5, con centro (2; 1,5).',
  }),

  s4(35, 'geometry', 'hard', {
    question: {
      es: 'En el triángulo $ABC$, $BC = 6$ y $AC = 8$. Las medianas que salen de $A$ y de $B$ son perpendiculares. ¿Cuánto mide $AB$?',
      en: 'In triangle $ABC$, $BC = 6$ and $AC = 8$. The medians from $A$ and from $B$ are perpendicular. What is the length of $AB$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-035.svg',
      alt: { es: 'Un triángulo ABC con BC = 6 y AC = 8; las medianas que salen de A y de B se cortan en ángulo recto, y AB tiene un signo de interrogación.', en: 'A triangle ABC with BC = 6 and AC = 8; the medians from A and B meet at a right angle, and AB has a question mark.' },
    },
    options: same(['$4$', '$2\\sqrt{5}$', '$5$', '$2\\sqrt{7}$', '$6$']),
    correctAnswer: 'B',
    hint: {
      es: 'Las medianas se cortan en un punto $G$ que divide a cada una en razón $2 : 1$. Busca triángulos rectángulos con vértice en $G$.',
      en: 'The medians meet at a point $G$ that divides each one in the ratio $2 : 1$. Look for right triangles with a vertex at $G$.',
    },
    explanation: {
      es: 'Sean $M$ y $N$ los puntos medios de $BC$ y $AC$, y $GM = x$, $GN = y$; entonces $GA = 2x$ y $GB = 2y$. Por Pitágoras en $GBM$: $x^2 + 4y^2 = 9$. En $GAN$: $4x^2 + y^2 = 16$. Al sumar, $5(x^2 + y^2) = 25$, así que $x^2 + y^2 = 5$. Finalmente, $AB^2 = 4x^2 + 4y^2 = 20$, y $AB = 2\\sqrt{5}$.',
      en: 'Let $M$ and $N$ be the midpoints of $BC$ and $AC$, with $GM = x$ and $GN = y$; then $GA = 2x$ and $GB = 2y$. By the Pythagorean theorem in $GBM$: $x^2 + 4y^2 = 9$. In $GAN$: $4x^2 + y^2 = 16$. Adding, $5(x^2 + y^2) = 25$, so $x^2 + y^2 = 5$. Finally, $AB^2 = 4x^2 + 4y^2 = 20$, and $AB = 2\\sqrt{5}$.',
    },
    check: 'Coloqué C = (0, 0), B = (6, 0), A a distancia 8 de C, y busqué numéricamente la posición que hace perpendiculares las medianas: AB ≈ 4,472',
  }),

  s4(36, 'counting', 'easy', {
    question: {
      es: 'Se lanzan tres monedas al aire. ¿Cuál es la probabilidad de que salgan exactamente dos caras?',
      en: 'Three coins are tossed. What is the probability of getting exactly two heads?',
    },
    options: same(['$\\dfrac{1}{8}$', '$\\dfrac{1}{4}$', '$\\dfrac{3}{8}$', '$\\dfrac{1}{2}$', '$\\dfrac{3}{4}$']),
    correctAnswer: 'C',
    hint: {
      es: 'Hay $8$ resultados igual de probables. ¿En cuántos hay dos caras?',
      en: 'There are $8$ equally likely outcomes. How many have two heads?',
    },
    explanation: {
      es: 'Cada moneda tiene $2$ resultados: en total, $2^3 = 8$. Hay dos caras cuando la cruz sale en la primera, en la segunda o en la tercera moneda: $3$ casos. La probabilidad es $\\dfrac{3}{8}$.',
      en: 'Each coin has $2$ outcomes: $2^3 = 8$ in all. There are two heads when the tails is on the first, second or third coin: $3$ cases. The probability is $\\dfrac{3}{8}$.',
    },
    check: 'Enumeré los 8 resultados en un programa aparte: 3 tienen exactamente dos caras.',
  }),

  s4(37, 'counting', 'medium', {
    question: {
      es: 'En una bolsa hay $4$ bolas rojas y $3$ azules. Se sacan dos bolas al azar, sin devolver la primera. ¿Cuál es la probabilidad de que sean del mismo color?',
      en: 'A bag holds $4$ red balls and $3$ blue balls. Two balls are drawn at random, without putting the first one back. What is the probability that they are the same color?',
    },
    options: same(['$\\dfrac{1}{3}$', '$\\dfrac{3}{7}$', '$\\dfrac{1}{2}$', '$\\dfrac{4}{7}$', '$\\dfrac{2}{3}$']),
    correctAnswer: 'B',
    hint: {
      es: 'Cuenta las parejas de bolas: todas, las de dos rojas y las de dos azules.',
      en: 'Count pairs of balls: all of them, the two-red pairs and the two-blue pairs.',
    },
    explanation: {
      es: 'Hay $\\dfrac{7 \\cdot 6}{2} = 21$ parejas de bolas. De ellas, $6$ son de dos rojas y $3$ de dos azules. La probabilidad es $\\dfrac{6 + 3}{21} = \\dfrac{3}{7}$.',
      en: 'There are $\\dfrac{7 \\cdot 6}{2} = 21$ pairs of balls. Of these, $6$ are two reds and $3$ are two blues. The probability is $\\dfrac{6 + 3}{21} = \\dfrac{3}{7}$.',
    },
    check: 'Paso a paso: 4/7 · 3/6 + 3/7 · 2/6 = 12/42 + 6/42 = 18/42 = 3/7.',
  }),

  s4(38, 'logic', 'easy', {
    question: {
      es: 'Sobre un número entero $n$ se dicen cuatro frases: «$n$ es mayor que $3$», «$n$ es mayor que $5$», «$n$ es mayor que $7$» y «$n$ es mayor que $9$». Exactamente dos de ellas son verdaderas. ¿Cuál puede ser $n$?',
      en: 'Four statements are made about an integer $n$: "$n$ is greater than $3$", "$n$ is greater than $5$", "$n$ is greater than $7$" and "$n$ is greater than $9$". Exactly two of them are true. Which could $n$ be?',
    },
    options: same(['$2$', '$5$', '$7$', '$8$', '$10$']),
    correctAnswer: 'C',
    hint: {
      es: 'Si una frase es verdadera, las que tienen un número menor también lo son.',
      en: 'If a statement is true, those with a smaller number are true as well.',
    },
    explanation: {
      es: 'Si $n$ es mayor que un número, también es mayor que los números más pequeños. Por eso las dos verdaderas son «mayor que $3$» y «mayor que $5$», y la de $7$ es falsa. Entonces $n$ es $6$ o $7$; de las opciones, $7$.',
      en: 'If $n$ is greater than a number, it is also greater than the smaller numbers. So the two true statements are "greater than $3$" and "greater than $5$", and the one about $7$ is false. Then $n$ is $6$ or $7$; among the choices, $7$.',
    },
    check: 'Conté las frases verdaderas para cada opción: 2 da 0, 5 da 1, 7 da 2, 8 da 3 y 10 da 4.',
  }),

  s4(39, 'logic', 'hard', {
    question: {
      es: 'A una fiesta van cuatro parejas ($8$ personas), entre ellas Ana. Algunos se dan la mano, una sola vez como máximo, y nadie se la da a su propia pareja. Al final, Ana pregunta a las otras $7$ personas cuántas manos dio cada una y recibe $7$ respuestas distintas. ¿Cuántas manos dio Ana?',
      en: 'Four couples ($8$ people) go to a party, Ana among them. Some people shake hands, at most once, and nobody shakes hands with their own partner. At the end, Ana asks the other $7$ people how many hands each one shook and gets $7$ different answers. How many hands did Ana shake?',
    },
    options: same(['$3$', '$4$', '$5$', '$6$', '$7$']),
    correctAnswer: 'A',
    hint: {
      es: 'Las respuestas son $0, 1, \\dots, 6$. ¿Quién puede ser la pareja del que dio $6$ manos?',
      en: 'The answers are $0, 1, \\dots, 6$. Who can be the partner of the person who shook $6$ hands?',
    },
    explanation: {
      es: 'Nadie puede dar más de $6$ manos, así que las respuestas son $0, 1, 2, 3, 4, 5, 6$. Quien dio $6$ saludó a todos menos a su pareja, así que todos los demás dieron al menos una mano; por eso su pareja es quien dio $0$. Si quitamos a esas dos personas, a cada una de las otras le baja $1$ el conteo, y el mismo argumento muestra que $5$ y $1$ son pareja, y luego $4$ y $2$. Queda quien dio $3$, que es la pareja de Ana. Después de quitar esas tres parejas, ellos dos no se saludaron y ya no queda nadie más: Ana dio una mano a cada una de las tres personas que dieron $6$, $5$ y $4$, y a nadie más. Son $3$.',
      en: 'Nobody can shake more than $6$ hands, so the answers are $0, 1, 2, 3, 4, 5, 6$. Whoever shook $6$ greeted everyone except their partner, so all the others shook at least one hand; that is why their partner is the person who shook $0$. Removing those two lowers everyone else\'s count by $1$, and the same argument shows that $5$ and $1$ are partners, then $4$ and $2$. That leaves the person who shook $3$, who is Ana\'s partner. Once those three couples are removed, these two did not shake hands and nobody else is left: Ana shook hands once with each of the three people who shook $6$, $5$ and $4$, and with nobody else. That makes $3$.',
    },
    check: 'Recorrí en un programa aparte las 2^24 formas posibles de saludarse (24 parejas de personas permitidas): en todas las que dan 7 respuestas distintas, Ana dio 3 manos.',
  }),

  s4(40, 'patterns', 'medium', {
    question: {
      es: '¿Qué cifra ocupa el lugar $2026$ después de la coma en la expresión decimal de $\\dfrac{1}{7}$?',
      en: 'Which digit is in place $2026$ after the decimal point in the decimal expansion of $\\dfrac{1}{7}$?',
    },
    options: same(['$1$', '$2$', '$4$', '$5$', '$8$']),
    correctAnswer: 'E',
    hint: {
      es: 'Divide $1$ entre $7$ hasta que las cifras se repitan.',
      en: 'Divide $1$ by $7$ until the digits repeat.',
    },
    explanation: {
      es: '$\\dfrac{1}{7} = 0{,}\\overline{142857}$: el bloque tiene $6$ cifras. Como $2026 = 6 \\cdot 337 + 4$, la cifra es la cuarta del bloque: $8$.',
      en: '$\\dfrac{1}{7} = 0.\\overline{142857}$: the block has $6$ digits. Since $2026 = 6 \\cdot 337 + 4$, the digit is the fourth in the block: $8$.',
    },
    check: 'Hice la división larga de 1 entre 7 en un programa aparte hasta la cifra 2026: es un 8.',
  }),
  // ---------- Part 2 (41–60): the figure is the data ----------
  s4(41, 'geometry', 'easy', {
    question: {
      es: 'El rectángulo de la figura mide $6$ por $8$, y sus cuatro vértices están sobre la circunferencia. ¿Cuál es el área del círculo?',
      en: 'The rectangle in the figure is $6$ by $8$, and its four vertices lie on the circle. What is the area of the circle?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-041.svg',
      alt: { es: 'Un rectángulo de 6 por 8 dibujado dentro de una circunferencia que pasa por sus cuatro vértices.', en: 'A 6 by 8 rectangle drawn inside a circle that passes through its four vertices.' },
    },
    options: same(['$9\\pi$', '$12\\pi$', '$16\\pi$', '$20\\pi$', '$25\\pi$']),
    correctAnswer: 'E',
    hint: {
      es: 'La diagonal del rectángulo es un diámetro de la circunferencia.',
      en: 'The diagonal of the rectangle is a diameter of the circle.',
    },
    explanation: {
      es: 'El ángulo recto del rectángulo está inscrito en la circunferencia, así que la diagonal es un diámetro: mide $\\sqrt{6^2 + 8^2} = 10$. El radio es $5$ y el área, $25\\pi$.',
      en: 'The right angle of the rectangle is inscribed in the circle, so the diagonal is a diameter: it is $\\sqrt{6^2 + 8^2} = 10$. The radius is $5$ and the area is $25\\pi$.',
    },
    check: 'Con el centro del rectángulo en el origen, el vértice (4, 3) está a √(16 + 9) = 5 del centro: radio 5, área 25π.',
  }),

  s4(42, 'geometry', 'medium', {
    question: {
      es: 'Las dos circunferencias de la figura tienen el mismo centro. La cuerda de la grande mide $10$ cm y toca a la pequeña en un solo punto. ¿Cuál es el área del anillo sombreado?',
      en: 'The two circles in the figure have the same center. The chord of the big circle is $10$ cm long and touches the small circle at a single point. What is the area of the shaded ring?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-042.svg',
      alt: { es: 'Dos circunferencias con el mismo centro; el anillo entre ellas está sombreado. Una cuerda de la circunferencia grande, de 10 cm, toca a la pequeña en un solo punto.', en: 'Two circles with the same center; the ring between them is shaded. A 10 cm chord of the big circle touches the small one at a single point.' },
    },
    options: same(['$16\\pi$ cm²', '$20\\pi$ cm²', '$25\\pi$ cm²', '$50\\pi$ cm²', '$100\\pi$ cm²']),
    correctAnswer: 'C',
    hint: {
      es: 'El radio que va al punto de tangencia es perpendicular a la cuerda y la parte por la mitad.',
      en: 'The radius to the point of tangency is perpendicular to the chord and cuts it in half.',
    },
    explanation: {
      es: 'Sean $R$ y $r$ los radios. El radio pequeño, la mitad de la cuerda ($5$) y el radio grande forman un triángulo rectángulo: $R^2 = r^2 + 25$. El anillo mide $\\pi R^2 - \\pi r^2 = 25\\pi$ cm², sin necesidad de conocer los radios.',
      en: 'Let $R$ and $r$ be the radii. The small radius, half the chord ($5$) and the big radius form a right triangle: $R^2 = r^2 + 25$. The ring is $\\pi R^2 - \\pi r^2 = 25\\pi$ cm², with no need to know the radii.',
    },
    check: 'Caso extremo: si la circunferencia pequeña se encoge hasta un punto, la cuerda de 10 cm es un diámetro y el anillo es un círculo de radio 5: 25π cm².',
  }),

  s4(43, 'geometry', 'hard', {
    question: {
      es: 'En el cuadrado $ABCD$ de $10$ cm de lado, $E$ es el punto medio de $DC$, y los segmentos $AE$ y $BD$ se cortan en $F$. ¿Cuál es el área del triángulo sombreado $DEF$?',
      en: 'In square $ABCD$ with $10$ cm sides, $E$ is the midpoint of $DC$, and segments $AE$ and $BD$ meet at $F$. What is the area of the shaded triangle $DEF$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-043.svg',
      alt: { es: 'Un cuadrado ABCD de 10 cm de lado, con A abajo a la izquierda y D arriba a la izquierda. E es el punto medio del lado DC. Los segmentos AE y BD se cortan en F, y el triángulo DEF está sombreado.', en: 'A square ABCD with 10 cm sides, with A at the bottom left and D at the top left. E is the midpoint of side DC. Segments AE and BD meet at F, and triangle DEF is shaded.' },
    },
    options: same(['$\\frac{25}{3}$ cm²', '$10$ cm²', '$\\frac{25}{2}$ cm²', '$\\frac{50}{3}$ cm²', '$25$ cm²']),
    correctAnswer: 'A',
    hint: {
      es: 'Los triángulos $DEF$ y $BAF$ son semejantes, y $DE$ es la mitad de $AB$.',
      en: 'Triangles $DEF$ and $BAF$ are similar, and $DE$ is half of $AB$.',
    },
    explanation: {
      es: '$DE \\parallel AB$ y $DE = \\frac{AB}{2}$, así que los triángulos $DEF$ y $BAF$ son semejantes con razón $\\frac{1}{2}$: la altura de $DEF$ (desde $F$ hasta $DC$) es la mitad de la de $BAF$. Como entre las dos suman $10$, la de $DEF$ es $\\frac{10}{3}$. Área: $\\frac{1}{2} \\cdot 5 \\cdot \\frac{10}{3} = \\frac{25}{3}$ cm².',
      en: '$DE \\parallel AB$ and $DE = \\frac{AB}{2}$, so triangles $DEF$ and $BAF$ are similar with ratio $\\frac{1}{2}$: the height of $DEF$ (from $F$ to $DC$) is half that of $BAF$. Since they add up to $10$, the height of $DEF$ is $\\frac{10}{3}$. Area: $\\frac{1}{2} \\cdot 5 \\cdot \\frac{10}{3} = \\frac{25}{3}$ cm².',
    },
    check: 'Con coordenadas A = (0, 0), B = (10, 0), D = (0, 10), E = (5, 10): AE y BD se cortan en F = (10/3, 20/3), y el triángulo D, E, F tiene área 5 · (10 − 20/3) / 2 = 25/3.',
  }),

  s4(44, 'geometry', 'medium', {
    question: {
      es: 'En la circunferencia de centro $O$, el ángulo central $AOB$ mide $110^\\circ$ y $C$ está en el arco grande. ¿Cuánto mide el ángulo $ACB$?',
      en: 'In the circle with center $O$, the central angle $AOB$ is $110^\\circ$ and $C$ is on the major arc. What is the size of angle $ACB$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-044.svg',
      alt: { es: 'Una circunferencia de centro O con tres puntos A, B y C sobre ella. El ángulo central AOB mide 110°. C está en el arco grande, y el ángulo ACB tiene un signo de interrogación.', en: 'A circle with center O and three points A, B and C on it. The central angle AOB is 110°. C is on the major arc, and angle ACB has a question mark.' },
    },
    options: same(['$40^\\circ$', '$45^\\circ$', '$50^\\circ$', '$55^\\circ$', '$70^\\circ$']),
    correctAnswer: 'D',
    hint: {
      es: 'Un ángulo inscrito mide la mitad del ángulo central que abarca el mismo arco.',
      en: 'An inscribed angle is half the central angle on the same arc.',
    },
    explanation: {
      es: 'El ángulo $ACB$ está inscrito y abarca el mismo arco $AB$ que el ángulo central de $110^\\circ$: mide $\\frac{110^\\circ}{2} = 55^\\circ$.',
      en: 'Angle $ACB$ is inscribed and stands on the same arc $AB$ as the $110^\\circ$ central angle: it is $\\frac{110^\\circ}{2} = 55^\\circ$.',
    },
    check: 'Otra vía: OA = OB = OC, así que los triángulos OAC y OBC son isósceles; sumando sus ángulos se ve que el ángulo en C es la mitad del ángulo central: 55°. Medido con las coordenadas de la figura también da 55°.',
  }),

  s4(45, 'geometry', 'hard', {
    question: {
      es: 'Las rectas $PA$ y $PB$ son tangentes a la circunferencia de centro $O$, y el ángulo $APB$ mide $40^\\circ$. Si $C$ está en el arco grande $AB$, ¿cuánto mide el ángulo $ACB$?',
      en: 'Lines $PA$ and $PB$ are tangent to the circle with center $O$, and angle $APB$ is $40^\\circ$. If $C$ is on the major arc $AB$, what is the size of angle $ACB$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-045.svg',
      alt: { es: 'Desde un punto P fuera de una circunferencia de centro O salen dos rectas tangentes que la tocan en A y en B; el ángulo APB mide 40°. C es un punto del arco grande AB, y el ángulo ACB tiene un signo de interrogación.', en: 'From a point P outside a circle with center O, two tangent lines touch it at A and B; angle APB is 40°. C is a point on the major arc AB, and angle ACB has a question mark.' },
    },
    options: same(['$60^\\circ$', '$70^\\circ$', '$80^\\circ$', '$100^\\circ$', '$140^\\circ$']),
    correctAnswer: 'B',
    hint: {
      es: 'Los radios $OA$ y $OB$ son perpendiculares a las tangentes. Mira el cuadrilátero $PAOB$.',
      en: 'Radii $OA$ and $OB$ are perpendicular to the tangents. Look at quadrilateral $PAOB$.',
    },
    explanation: {
      es: 'En el cuadrilátero $PAOB$ hay dos ángulos rectos (en $A$ y en $B$) y uno de $40^\\circ$ en $P$, así que $\\angle AOB = 360^\\circ - 90^\\circ - 90^\\circ - 40^\\circ = 140^\\circ$. El ángulo inscrito $ACB$ abarca el arco $AB$ pequeño: mide $70^\\circ$.',
      en: 'Quadrilateral $PAOB$ has two right angles (at $A$ and $B$) and a $40^\\circ$ angle at $P$, so $\\angle AOB = 360^\\circ - 90^\\circ - 90^\\circ - 40^\\circ = 140^\\circ$. The inscribed angle $ACB$ stands on the minor arc $AB$: it is $70^\\circ$.',
    },
    check: 'Otra vía: el ángulo entre la tangente PA y la cuerda AB es igual al ángulo inscrito ACB. El triángulo PAB es isósceles con ángulos (180° − 40°)/2 = 70° en A y en B, así que ACB = 70°. Con coordenadas también da 70°.',
  }),

  s4(46, 'geometry', 'easy', {
    question: {
      es: 'En el triángulo rectángulo de la figura, ¿cuánto vale $\\cos \\theta$?',
      en: 'In the right triangle in the figure, what is $\\cos \\theta$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-046.svg',
      alt: { es: 'Un triángulo rectángulo con catetos de 5 y 12; el ángulo θ está en el vértice que no es recto y que queda al lado del cateto de 12.', en: 'A right triangle with legs 5 and 12; angle θ is at the non-right vertex next to the leg of 12.' },
    },
    options: same(['$\\frac{12}{13}$', '$\\frac{5}{12}$', '$\\frac{5}{13}$', '$\\frac{13}{12}$', '$\\frac{12}{5}$']),
    correctAnswer: 'A',
    hint: {
      es: 'Primero calcula la hipotenusa. El coseno es cateto contiguo entre hipotenusa.',
      en: 'First find the hypotenuse. Cosine is adjacent leg over hypotenuse.',
    },
    explanation: {
      es: 'La hipotenusa mide $\\sqrt{5^2 + 12^2} = 13$. El cateto contiguo a $\\theta$ mide $12$: $\\cos \\theta = \\frac{12}{13}$.',
      en: 'The hypotenuse is $\\sqrt{5^2 + 12^2} = 13$. The leg next to $\\theta$ is $12$: $\\cos \\theta = \\frac{12}{13}$.',
    },
    check: 'Comprobación: sen θ = 5/13 y (5/13)² + (12/13)² = (25 + 144)/169 = 1. Las otras opciones son la tangente, el seno y fracciones mayores que 1, imposibles para un coseno.',
  }),

  s4(47, 'algebra', 'easy', {
    question: {
      es: 'La recta de la figura es la gráfica de una función $f$. ¿Cuánto vale $f(5)$?',
      en: 'The line in the figure is the graph of a function $f$. What is $f(5)$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-047.svg',
      alt: { es: 'Un plano cartesiano con una recta que pasa por los puntos marcados (0, −1) y (2, 3).', en: 'A coordinate plane with a line through the marked points (0, −1) and (2, 3).' },
    },
    options: same(['$5$', '$6$', '$7$', '$8$', '$9$']),
    correctAnswer: 'E',
    hint: {
      es: 'Desde $(0, -1)$ hasta $(2, 3)$, ¿cuánto sube la recta por cada unidad que avanza?',
      en: 'From $(0, -1)$ to $(2, 3)$, how much does the line rise for each unit it moves right?',
    },
    explanation: {
      es: 'La recta sube $4$ en $2$ unidades: su pendiente es $2$, y corta al eje $y$ en $-1$. Así $f(x) = 2x - 1$ y $f(5) = 9$.',
      en: 'The line rises $4$ over $2$ units: its slope is $2$, and it crosses the $y$-axis at $-1$. So $f(x) = 2x - 1$ and $f(5) = 9$.',
    },
    check: 'Avanzando desde (2, 3) de a una unidad y subiendo 2 cada vez: (3, 5), (4, 7), (5, 9).',
  }),

  s4(48, 'algebra', 'medium', {
    question: {
      es: 'La parábola de la figura tiene su vértice en $(2, -1)$ y pasa por $(0, 3)$. ¿Cuánto vale $y$ cuando $x = 5$?',
      en: 'The parabola in the figure has its vertex at $(2, -1)$ and passes through $(0, 3)$. What is $y$ when $x = 5$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-048.svg',
      alt: { es: 'Una parábola con vértice en el punto marcado (2, −1) que pasa por el punto marcado (0, 3).', en: 'A parabola with its vertex at the marked point (2, −1), passing through the marked point (0, 3).' },
    },
    options: same(['$7$', '$8$', '$9$', '$10$', '$11$']),
    correctAnswer: 'B',
    hint: {
      es: 'Escribe la parábola como $y = a(x - 2)^2 - 1$ y usa el punto $(0, 3)$.',
      en: 'Write the parabola as $y = a(x - 2)^2 - 1$ and use the point $(0, 3)$.',
    },
    explanation: {
      es: 'Con el vértice, $y = a(x - 2)^2 - 1$. El punto $(0, 3)$ da $4a - 1 = 3$, o sea $a = 1$. Para $x = 5$: $y = 3^2 - 1 = 8$.',
      en: 'With the vertex, $y = a(x - 2)^2 - 1$. The point $(0, 3)$ gives $4a - 1 = 3$, so $a = 1$. For $x = 5$: $y = 3^2 - 1 = 8$.',
    },
    check: 'Por simetría respecto de x = 2, el punto (4, 3) también está en la parábola; y = x² − 4x + 3 pasa por (0, 3), (2, −1) y (4, 3), y en x = 5 da 25 − 20 + 3 = 8.',
  }),

  s4(49, 'algebra', 'hard', {
    question: {
      es: 'La figura muestra la gráfica de una función $f$, formada por segmentos. ¿Cuánto vale $f(f(f(1)))$?',
      en: 'The figure shows the graph of a function $f$ made of segments. What is $f(f(f(1)))$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-049.svg',
      alt: { es: 'La gráfica de una función f hecha de segmentos: pasa por los puntos (−3, 0), (−1, 3), (1, −1), (3, 2) y (5, 2), sobre una cuadrícula.', en: 'The graph of a function f made of segments: it goes through the points (−3, 0), (−1, 3), (1, −1), (3, 2) and (5, 2), on a grid.' },
    },
    options: same(['$-1$', '$0$', '$1$', '$2$', '$3$']),
    correctAnswer: 'D',
    hint: {
      es: 'Trabaja de adentro hacia afuera: primero $f(1)$, luego $f$ de ese valor, y así.',
      en: 'Work from the inside out: first $f(1)$, then $f$ of that value, and so on.',
    },
    explanation: {
      es: 'En la gráfica, $f(1) = -1$, $f(-1) = 3$ y $f(3) = 2$. Así, $f(f(f(1))) = f(f(-1)) = f(3) = 2$.',
      en: 'From the graph, $f(1) = -1$, $f(-1) = 3$ and $f(3) = 2$. So $f(f(f(1))) = f(f(-1)) = f(3) = 2$.',
    },
    check: 'Escribí f en código como la poligonal por (−3, 0), (−1, 3), (1, −1), (3, 2) y (5, 2) y calculé f(1) = −1, f(−1) = 3, f(3) = 2.',
  }),

  s4(50, 'algebra', 'medium', {
    question: {
      es: 'En la figura, un cuadrado de lado $x$ está en la esquina de un cuadrado de lado $x + 2$. La parte sombreada, en forma de L, tiene un área de $32$. ¿Cuánto vale $x$?',
      en: 'In the figure, a square with side $x$ sits in the corner of a square with side $x + 2$. The shaded L-shaped part has an area of $32$. What is $x$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-050.svg',
      alt: { es: 'Un cuadrado de lado x dentro de un cuadrado más grande, en la esquina de abajo a la izquierda; el cuadrado grande sobresale 2 por arriba y 2 por la derecha, y la parte en forma de L que sobra está sombreada.', en: 'A square with side x inside a larger square, in the bottom-left corner; the larger square sticks out 2 at the top and 2 on the right, and the L-shaped part left over is shaded.' },
    },
    options: same(['$5$', '$6$', '$7$', '$8$', '$9$']),
    correctAnswer: 'C',
    hint: {
      es: 'La parte sombreada es la diferencia de las áreas de los dos cuadrados.',
      en: 'The shaded part is the difference of the areas of the two squares.',
    },
    explanation: {
      es: '$(x + 2)^2 - x^2 = 4x + 4 = 32$, así que $4x = 28$ y $x = 7$.',
      en: '$(x + 2)^2 - x^2 = 4x + 4 = 32$, so $4x = 28$ and $x = 7$.',
    },
    check: 'Por piezas: la L son dos rectángulos de 2 por x y un cuadradito de 2 por 2: 2 · 7 + 2 · 7 + 4 = 32. También 9² − 7² = 81 − 49 = 32.',
  }),

  s4(51, 'numbers', 'easy', {
    question: {
      es: 'El diagrama muestra cuántos estudiantes de un salón están en los clubes $A$, $B$ y $C$. ¿Cuántos estudiantes están en al menos dos clubes?',
      en: 'The diagram shows how many students of a class are in clubs $A$, $B$ and $C$. How many students are in at least two clubs?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-051.svg',
      alt: { es: 'Un diagrama con tres círculos A, B y C que se cortan, dentro de un rectángulo. Solo en A hay 5; solo en B, 6; solo en C, 4; en A y B pero no en C, 3; en B y C pero no en A, 2; en A y C pero no en B, 1; en los tres, 2; fuera de los círculos, 7.', en: 'A diagram with three overlapping circles A, B and C inside a rectangle. Only in A there are 5; only in B, 6; only in C, 4; in A and B but not C, 3; in B and C but not A, 2; in A and C but not B, 1; in all three, 2; outside the circles, 7.' },
    },
    options: same(['$4$', '$5$', '$6$', '$7$', '$8$']),
    correctAnswer: 'E',
    hint: {
      es: 'Suma las regiones donde se cruzan dos o tres círculos.',
      en: 'Add the regions where two or three circles overlap.',
    },
    explanation: {
      es: 'Están en exactamente dos clubes $3 + 2 + 1 = 6$ estudiantes, y en los tres, $2$. En al menos dos: $6 + 2 = 8$.',
      en: 'Exactly two clubs: $3 + 2 + 1 = 6$ students, and all three: $2$. At least two: $6 + 2 = 8$.',
    },
    check: 'Por complemento: en los círculos hay 5 + 6 + 4 + 3 + 2 + 1 + 2 = 23 estudiantes, de los que 5 + 6 + 4 = 15 están en un solo club; 23 − 15 = 8.',
  }),

  s4(52, 'numbers', 'medium', {
    question: {
      es: 'El reloj de la figura marca una hora en punto. ¿Qué hora marcará dentro de exactamente $100$ horas?',
      en: 'The clock in the figure shows a time on the hour. What time will it show in exactly $100$ hours?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-052.svg',
      alt: { es: 'Un reloj de agujas que marca las 9 en punto.', en: 'An analog clock showing 9 o’clock.' },
    },
    options: {
      es: ['La $1$', 'Las $4$', 'Las $5$', 'Las $7$', 'Las $9$'],
      en: ['$1$ o’clock', '$4$ o’clock', '$5$ o’clock', '$7$ o’clock', '$9$ o’clock'],
    },
    correctAnswer: 'A',
    hint: {
      es: 'Cada $12$ horas las agujas vuelven a la misma posición.',
      en: 'Every $12$ hours the hands return to the same position.',
    },
    explanation: {
      es: 'El reloj marca las $9$. Como $100 = 8 \\cdot 12 + 4$, dentro de $100$ horas las agujas estarán como dentro de $4$ horas: $9 + 4 = 13$, que en el reloj es la $1$.',
      en: 'The clock shows $9$. Since $100 = 8 \\cdot 12 + 4$, in $100$ hours the hands will be as they are in $4$ hours: $9 + 4 = 13$, which on the clock is $1$.',
    },
    check: 'En código: (9 + 100) mod 12 = 109 mod 12 = 1.',
  }),

  s4(53, 'numbers', 'hard', {
    question: {
      es: 'La máquina de la figura recibe un número $n$: si es par lo divide entre $2$, y si es impar lo convierte en $3n + 1$; el resultado vuelve a entrar. Empezando con $7$, ¿cuántos pasos hacen falta para llegar a $1$?',
      en: 'The machine in the figure takes a number $n$: if it is even it divides it by $2$, and if it is odd it turns it into $3n + 1$; the result goes back in. Starting from $7$, how many steps does it take to reach $1$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-053.svg',
      alt: { es: 'Una máquina: a un número n se le aplica n/2 si es de la forma 2k, o 3n + 1 si es de la forma 2k + 1, y el resultado vuelve a entrar. Debajo, el comienzo de la cadena que empieza en 7: 7, 22, 11, …', en: 'A machine: a number n becomes n/2 if it has the form 2k, or 3n + 1 if it has the form 2k + 1, and the result goes back in. Below, the start of the chain beginning at 7: 7, 22, 11, …' },
    },
    options: same(['$15$', '$16$', '$17$', '$18$', '$20$']),
    correctAnswer: 'B',
    hint: {
      es: 'Escribe la cadena con cuidado y cuenta las flechas, no los números.',
      en: 'Write out the chain carefully and count the arrows, not the numbers.',
    },
    explanation: {
      es: 'La cadena es $7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1$. Tiene $17$ números, así que hay $16$ pasos.',
      en: 'The chain is $7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1$. It has $17$ numbers, so there are $16$ steps.',
    },
    check: 'Lo simulé en código contando cada aplicación de la regla desde 7 hasta llegar a 1: 16 pasos.',
  }),

  s4(54, 'numbers', 'medium', {
    question: {
      es: 'El gráfico muestra las notas (del $1$ al $5$) de los $20$ estudiantes de un curso. ¿Cuál es la mediana de las notas?',
      en: 'The chart shows the grades (from $1$ to $5$) of the $20$ students in a class. What is the median grade?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-054.svg',
      alt: { es: 'Un gráfico de barras de las notas de 20 estudiantes: nota 1, 2 estudiantes; nota 2, 3; nota 3, 5; nota 4, 6; nota 5, 4.', en: 'A bar chart of the grades of 20 students: grade 1, 2 students; grade 2, 3; grade 3, 5; grade 4, 6; grade 5, 4.' },
    },
    options: {
      es: ['$3$', '$3{,}25$', '$3{,}5$', '$3{,}75$', '$4$'],
      en: ['$3$', '$3.25$', '$3.5$', '$3.75$', '$4$'],
    },
    correctAnswer: 'C',
    hint: {
      es: 'Con $20$ datos ordenados, la mediana es el promedio de los lugares $10$ y $11$.',
      en: 'With $20$ ordered values, the median is the average of positions $10$ and $11$.',
    },
    explanation: {
      es: 'Ordenadas, las notas $1$ ocupan los lugares $1$ y $2$, las $2$ del $3$ al $5$, las $3$ del $6$ al $10$ y las $4$ del $11$ al $16$. El lugar $10$ es un $3$ y el $11$ es un $4$: la mediana es $3{,}5$.',
      en: 'In order, the $1$s take positions $1$ and $2$, the $2$s positions $3$ to $5$, the $3$s positions $6$ to $10$ and the $4$s positions $11$ to $16$. Position $10$ is a $3$ and position $11$ is a $4$: the median is $3.5$.',
    },
    check: 'En código armé la lista 1,1,2,2,2,3,3,3,3,3,4,4,4,4,4,4,5,5,5,5 y su mediana es (3 + 4)/2 = 3,5.',
  }),

  s4(55, 'counting', 'easy', {
    question: {
      es: 'Se gira la ruleta de la figura, dividida en $8$ sectores iguales. ¿Cuál es la probabilidad de que la flecha se detenga en un número primo?',
      en: 'The spinner in the figure, split into $8$ equal sectors, is spun. What is the probability that the arrow stops on a prime number?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-055.svg',
      alt: { es: 'Una ruleta dividida en 8 sectores iguales, numerados del 1 al 8, con una flecha en el centro.', en: 'A spinner split into 8 equal sectors, numbered 1 to 8, with an arrow in the center.' },
    },
    options: same(['$\\frac{1}{8}$', '$\\frac{1}{4}$', '$\\frac{3}{8}$', '$\\frac{1}{2}$', '$\\frac{5}{8}$']),
    correctAnswer: 'D',
    hint: {
      es: 'Recuerda que el $1$ no es primo.',
      en: 'Remember that $1$ is not prime.',
    },
    explanation: {
      es: 'Del $1$ al $8$, los primos son $2$, $3$, $5$ y $7$: $4$ de $8$ sectores. La probabilidad es $\\frac{4}{8} = \\frac{1}{2}$.',
      en: 'From $1$ to $8$ the primes are $2$, $3$, $5$ and $7$: $4$ of $8$ sectors. The probability is $\\frac{4}{8} = \\frac{1}{2}$.',
    },
    check: 'Por complemento: los no primos son 1, 4, 6 y 8, también 4 de 8; 1 − 4/8 = 1/2.',
  }),

  s4(56, 'counting', 'medium', {
    question: {
      es: 'Se giran las dos ruletas de la figura, cada una dividida en sectores iguales, y se multiplican los dos números que salen. ¿Cuál es la probabilidad de que el producto sea par?',
      en: 'Both spinners in the figure, each split into equal sectors, are spun, and the two numbers are multiplied. What is the probability that the product is even?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-056.svg',
      alt: { es: 'Dos ruletas: la primera dividida en 3 sectores iguales con 1, 2 y 3; la segunda en 4 sectores iguales con 1, 2, 3 y 4.', en: 'Two spinners: the first split into 3 equal sectors with 1, 2 and 3; the second into 4 equal sectors with 1, 2, 3 and 4.' },
    },
    options: same(['$\\frac{1}{3}$', '$\\frac{1}{2}$', '$\\frac{7}{12}$', '$\\frac{5}{8}$', '$\\frac{2}{3}$']),
    correctAnswer: 'E',
    hint: {
      es: 'Un producto es impar solo si los dos números son impares.',
      en: 'A product is odd only if both numbers are odd.',
    },
    explanation: {
      es: 'La primera ruleta da impar con probabilidad $\\frac{2}{3}$ ($1$ o $3$) y la segunda con $\\frac{2}{4} = \\frac{1}{2}$ ($1$ o $3$). El producto es impar con probabilidad $\\frac{2}{3} \\cdot \\frac{1}{2} = \\frac{1}{3}$, y par con $1 - \\frac{1}{3} = \\frac{2}{3}$.',
      en: 'The first spinner gives an odd number with probability $\\frac{2}{3}$ ($1$ or $3$) and the second with $\\frac{2}{4} = \\frac{1}{2}$ ($1$ or $3$). The product is odd with probability $\\frac{2}{3} \\cdot \\frac{1}{2} = \\frac{1}{3}$, and even with $1 - \\frac{1}{3} = \\frac{2}{3}$.',
    },
    check: 'Contando las 3 · 4 = 12 parejas igualmente probables, 8 dan producto par: 8/12 = 2/3.',
  }),

  s4(57, 'counting', 'hard', {
    question: {
      es: '¿Cuántos cuadrados tienen sus cuatro vértices entre los $16$ puntos de la figura? Cuentan también los inclinados, como el del ejemplo.',
      en: 'How many squares have all four vertices among the $16$ dots in the figure? Tilted ones count too, like the example.',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-057.svg',
      alt: { es: 'Una cuadrícula de 4 por 4 puntos. Como ejemplo hay dos cuadrados dibujados: uno con lados horizontales y verticales, y otro inclinado.', en: 'A 4 by 4 grid of dots. Two example squares are drawn: one with horizontal and vertical sides, and one tilted.' },
    },
    options: same(['$20$', '$22$', '$24$', '$26$', '$30$']),
    correctAnswer: 'A',
    hint: {
      es: 'Cada cuadrado inclinado cabe justo dentro de un cuadrado derecho, con un vértice en cada lado.',
      en: 'Each tilted square fits exactly inside an upright square, with one vertex on each side.',
    },
    explanation: {
      es: 'Derechos: $9$ de lado $1$, $4$ de lado $2$ y $1$ de lado $3$, o sea $14$. Cada cuadrado derecho de lado $k$ contiene $k - 1$ inclinados con los vértices sobre sus lados: los de lado $2$ aportan $1$ cada uno ($4$) y el de lado $3$ aporta $2$. Total: $14 + 4 + 2 = 20$.',
      en: 'Upright: $9$ of side $1$, $4$ of side $2$ and $1$ of side $3$, that is $14$. Each upright square of side $k$ holds $k - 1$ tilted ones with vertices on its sides: those of side $2$ give $1$ each ($4$) and the one of side $3$ gives $2$. Total: $14 + 4 + 2 = 20$.',
    },
    check: 'En código recorrí todos los pares de puntos como lado de un cuadrado y conté los cuadrados distintos con los 4 vértices en la cuadrícula: 20.',
  }),

  s4(58, 'logic', 'easy', {
    question: {
      es: 'En el circuito de la figura, cada interruptor puede estar abierto o cerrado. ¿En cuántas de las $8$ combinaciones posibles se enciende la bombilla?',
      en: 'In the circuit in the figure, each switch can be open or closed. In how many of the $8$ possible combinations does the bulb light up?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-058.svg',
      alt: { es: 'Un circuito con una pila, una bombilla y tres interruptores: S1 está en serie, y después vienen S2 y S3 en paralelo; los tres están abiertos.', en: 'A circuit with a battery, a light bulb and three switches: S1 is in series, followed by S2 and S3 in parallel; all three are open.' },
    },
    options: same(['$1$', '$2$', '$3$', '$4$', '$5$']),
    correctAnswer: 'C',
    hint: {
      es: 'La corriente debe pasar por $S1$ y luego por al menos uno de $S2$ o $S3$.',
      en: 'The current must go through $S1$ and then through at least one of $S2$ or $S3$.',
    },
    explanation: {
      es: '$S1$ tiene que estar cerrado. De las $4$ combinaciones de $S2$ y $S3$, solo falla la de los dos abiertos. Quedan $3$.',
      en: '$S1$ must be closed. Of the $4$ combinations of $S2$ and $S3$, only both open fails. That leaves $3$.',
    },
    check: 'Listadas (S1, S2, S3): cerrado-cerrado-cerrado, cerrado-cerrado-abierto y cerrado-abierto-cerrado. Con S1 abierto (4 casos) nunca se enciende.',
  }),

  s4(59, 'logic', 'hard', {
    question: {
      es: 'Hay que pintar casillas de la cuadrícula. Los números de cada fila y de cada columna dicen, en orden, cuántas casillas pintadas seguidas hay en ella; entre dos grupos hay al menos una casilla en blanco. ¿Qué casillas de la fila $2$ se pintan?',
      en: 'Some squares of the grid must be painted. The numbers for each row and each column give, in order, how many painted squares in a row it has; between two groups there is at least one blank square. Which squares of row $2$ are painted?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-059.svg',
      alt: { es: 'Una cuadrícula de 4 por 4 vacía con pistas. A la izquierda de las filas, de arriba abajo: «1 2», «1 1», «2» y «1». Encima de las columnas, de izquierda a derecha: «1 2», «2», «1» y «2».', en: 'An empty 4 by 4 grid with clues. Left of the rows, top to bottom: “1 2”, “1 1”, “2” and “1”. Above the columns, left to right: “1 2”, “2”, “1” and “2”.' },
    },
    options: {
      es: ['Las columnas $1$ y $3$', 'Las columnas $1$ y $4$', 'Las columnas $2$ y $3$', 'Las columnas $2$ y $4$', 'Las columnas $3$ y $4$'],
      en: ['Columns $1$ and $3$', 'Columns $1$ and $4$', 'Columns $2$ and $3$', 'Columns $2$ and $4$', 'Columns $3$ and $4$'],
    },
    correctAnswer: 'D',
    hint: {
      es: 'La columna $1$ («$1$ $2$») ocupa sus cuatro casillas justas: solo cabe de una manera.',
      en: 'Column $1$ (“$1$ $2$”) fills its four squares exactly: it fits in only one way.',
    },
    explanation: {
      es: 'La columna $1$ solo puede ser pintada, blanca, pintada, pintada. La fila $4$ («$1$») ya tiene su casilla en la columna $1$. La fila $3$ («$2$») empieza en la columna $1$, así que pinta también la $2$. La columna $2$ («$2$») tiene pintada la fila $3$ y no la $4$: pinta la fila $2$. La fila $1$ («$1$ $2$») tiene pintada la columna $1$ y blanca la $2$, así que su grupo de $2$ son las columnas $3$ y $4$. Por último, la fila $2$ («$1$ $1$») tiene blanca la columna $1$ y pintada la $2$; su segundo grupo no puede estar en la $3$ (quedaría pegado), así que es la $4$. Fila $2$: columnas $2$ y $4$.',
      en: 'Column $1$ can only be painted, blank, painted, painted. Row $4$ (“$1$”) already has its square in column $1$. Row $3$ (“$2$”) starts in column $1$, so it also paints column $2$. Column $2$ (“$2$”) has row $3$ painted and row $4$ blank: it paints row $2$. Row $1$ (“$1$ $2$”) has column $1$ painted and column $2$ blank, so its group of $2$ is columns $3$ and $4$. Finally, row $2$ (“$1$ $1$”) has column $1$ blank and column $2$ painted; its second group cannot be in column $3$ (it would touch), so it is column $4$. Row $2$: columns $2$ and $4$.',
    },
    check: 'Probé en código las 2¹⁶ maneras de pintar la cuadrícula: solo una cumple las 8 pistas, y su fila 2 tiene pintadas las columnas 2 y 4.',
  }),

  s4(60, 'patterns', 'hard', {
    question: {
      es: 'El cuadrado grande de la figura mide $8$ cm de lado. Uniendo los puntos medios de sus lados se forma otro cuadrado, con ese otro, y así sin fin. ¿Cuánto suman las áreas de todos los cuadrados, incluido el grande?',
      en: 'The large square in the figure has $8$ cm sides. Joining the midpoints of its sides makes another square, that one makes another, and so on forever. What is the total area of all the squares, the large one included?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s4-060.svg',
      alt: { es: 'Un cuadrado de 8 cm de lado; uniendo los puntos medios de sus lados se forma un segundo cuadrado, con el segundo un tercero, y así hasta cuatro cuadrados.', en: 'A square with 8 cm sides; joining the midpoints of its sides makes a second square, the second makes a third, and so on up to four squares.' },
    },
    options: same(['$96$ cm²', '$128$ cm²', '$144$ cm²', '$192$ cm²', '$256$ cm²']),
    correctAnswer: 'B',
    hint: {
      es: 'Cada cuadrado tiene la mitad del área del anterior.',
      en: 'Each square has half the area of the one before.',
    },
    explanation: {
      es: 'El cuadrado de los puntos medios tiene la mitad del área: las áreas son $64, 32, 16, 8, \\dots$ Su suma es $64 \\left(1 + \\frac{1}{2} + \\frac{1}{4} + \\dots\\right) = 64 \\cdot 2 = 128$ cm².',
      en: 'The midpoint square has half the area: the areas are $64, 32, 16, 8, \\dots$ Their sum is $64 \\left(1 + \\frac{1}{2} + \\frac{1}{4} + \\dots\\right) = 64 \\cdot 2 = 128$ cm².',
    },
    check: 'Por qué la mitad: el cuadrado de adentro deja cuatro triángulos esquineros que, doblados hacia dentro, lo cubren justo. Y la suma 64 + 32 + 16 + … se acerca a 128 sin pasarlo: tras n términos falta exactamente el último término sumado.',
  }),
];
