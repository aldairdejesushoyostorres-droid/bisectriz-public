// Olimpiada · 5.º año de secundaria (PLAN F4-2). Original problems: written from
// scratch for this bank, each solved by hand (explanation) and a second time
// independently (check). Format: ./schema.js.
//
// Batches 9-10 of ~10 (1-25, 26-40): geometry 12, algebra 8, numbers 8, counting 6,
// logic 4, patterns 2; 14 easy, 13 medium, 13 hard. Figures: scripts/olimpiada/secondary-figures.mjs.
// Part 2 (41-60, 2026-11-13, the year grows to 60): problems where the figure is the data;
// geometry 6, algebra 4, numbers 4, counting 3, logic 2, patterns 1; 6 easy, 7 medium, 7 hard; 4 answers per letter.

const s5 = (n, topic, difficulty, body) => ({
  id: `ol-s5-${String(n).padStart(3, '0')}`,
  stage: 'secondary',
  grade: 5,
  topic,
  difficulty,
  ...body,
  source: 'original',
});

const same = (list) => ({ es: list, en: list });

export const S5_PROBLEMS = [
  s5(1, 'numbers', 'easy', {
    question: {
      es: '¿Cuántas cifras tiene el número $2^{10} \\cdot 5^{13}$?',
      en: 'How many digits does the number $2^{10} \\cdot 5^{13}$ have?',
    },
    options: same(['$10$', '$12$', '$13$', '$14$', '$23$']),
    correctAnswer: 'C',
    hint: {
      es: 'Cada pareja $2 \\cdot 5$ es un $10$.',
      en: 'Each pair $2 \\cdot 5$ makes a $10$.',
    },
    explanation: {
      es: '$2^{10} \\cdot 5^{13} = (2 \\cdot 5)^{10} \\cdot 5^3 = 125 \\cdot 10^{10}$: las tres cifras de $125$ seguidas de $10$ ceros. Son $13$ cifras.',
      en: '$2^{10} \\cdot 5^{13} = (2 \\cdot 5)^{10} \\cdot 5^3 = 125 \\cdot 10^{10}$: the three digits of $125$ followed by $10$ zeros. That makes $13$ digits.',
    },
    check: 'Calculé el producto con enteros exactos en un programa aparte: 1250000000000 tiene 13 cifras.',
  }),

  s5(2, 'numbers', 'easy', {
    question: {
      es: '¿Cuál es el menor entero positivo $n$ tal que $60n$ es un cuadrado perfecto?',
      en: 'What is the smallest positive integer $n$ such that $60n$ is a perfect square?',
    },
    options: same(['$3$', '$5$', '$10$', '$15$', '$60$']),
    correctAnswer: 'D',
    hint: {
      es: 'Descompón $60$ en factores primos: en un cuadrado, cada primo tiene exponente par.',
      en: 'Factor $60$ into primes: in a square, every prime has an even exponent.',
    },
    explanation: {
      es: '$60 = 2^2 \\cdot 3 \\cdot 5$. Al $3$ y al $5$ les falta un factor cada uno, así que $n = 3 \\cdot 5 = 15$, y $60 \\cdot 15 = 900 = 30^2$.',
      en: '$60 = 2^2 \\cdot 3 \\cdot 5$. The $3$ and the $5$ each need one more factor, so $n = 3 \\cdot 5 = 15$, and $60 \\cdot 15 = 900 = 30^2$.',
    },
    check: 'Probé n = 1, 2, 3, … en un programa aparte: el primero que da un cuadrado es 15.',
  }),

  s5(3, 'numbers', 'medium', {
    question: {
      es: '¿A qué es igual $\\sqrt{7 + 4\\sqrt{3}}$?',
      en: 'What is $\\sqrt{7 + 4\\sqrt{3}}$ equal to?',
    },
    options: same(['$2 + \\sqrt{3}$', '$1 + 2\\sqrt{3}$', '$3 + \\sqrt{2}$', '$2 + \\sqrt{7}$', '$\\sqrt{7} + \\sqrt{3}$']),
    correctAnswer: 'A',
    hint: {
      es: 'Busca dos números tales que el cuadrado de su suma dé $7 + 4\\sqrt{3}$: $(a + b)^2 = a^2 + b^2 + 2ab$.',
      en: 'Look for two numbers whose sum squared gives $7 + 4\\sqrt{3}$: $(a + b)^2 = a^2 + b^2 + 2ab$.',
    },
    explanation: {
      es: 'Queremos $a^2 + b^2 = 7$ y $2ab = 4\\sqrt{3}$. Sirven $a = 2$ y $b = \\sqrt{3}$: $(2 + \\sqrt{3})^2 = 4 + 3 + 4\\sqrt{3} = 7 + 4\\sqrt{3}$. Como $2 + \\sqrt{3}$ es positivo, es la raíz buscada.',
      en: 'We want $a^2 + b^2 = 7$ and $2ab = 4\\sqrt{3}$. Taking $a = 2$ and $b = \\sqrt{3}$ works: $(2 + \\sqrt{3})^2 = 4 + 3 + 4\\sqrt{3} = 7 + 4\\sqrt{3}$. Since $2 + \\sqrt{3}$ is positive, it is the root we want.',
    },
    check: 'Comparé numéricamente: la raíz vale 3,7320508… y solo 2 + √3 coincide entre las cinco opciones.',
  }),

  s5(4, 'numbers', 'hard', {
    question: {
      es: '¿Cuáles son las dos últimas cifras de $3^{2026}$?',
      en: 'What are the last two digits of $3^{2026}$?',
    },
    options: same(['$01$', '$09$', '$29$', '$49$', '$81$']),
    correctAnswer: 'C',
    hint: {
      es: 'Calcula $3^{10}$ y $3^{20}$ quedándote solo con las dos últimas cifras.',
      en: 'Work out $3^{10}$ and $3^{20}$, keeping only the last two digits.',
    },
    explanation: {
      es: '$3^{10} = 59049$ termina en $49$, y $49^2 = 2401$, así que $3^{20}$ termina en $01$. Como $2026 = 20 \\cdot 101 + 6$, las potencias de $3^{20}$ siguen terminando en $01$ y queda $3^6 = 729$. Termina en $29$.',
      en: '$3^{10} = 59049$ ends in $49$, and $49^2 = 2401$, so $3^{20}$ ends in $01$. Since $2026 = 20 \\cdot 101 + 6$, the powers of $3^{20}$ keep ending in $01$ and we are left with $3^6 = 729$. It ends in $29$.',
    },
    check: 'Calculé 3^2026 con enteros exactos en un programa aparte y tomé el resto entre 100: 29.',
  }),

  s5(5, 'numbers', 'hard', {
    question: {
      es: '¿Cuál es el máximo común divisor de $2^{30} - 1$ y $2^{18} - 1$?',
      en: 'What is the greatest common divisor of $2^{30} - 1$ and $2^{18} - 1$?',
    },
    options: same(['$7$', '$21$', '$63$', '$4095$', '$2^{12} + 1$']),
    correctAnswer: 'C',
    hint: {
      es: 'Aplica el algoritmo de Euclides: resta $2^{12}$ veces el menor del mayor.',
      en: 'Use the Euclidean algorithm: subtract $2^{12}$ times the smaller from the larger.',
    },
    explanation: {
      es: '$(2^{30} - 1) - 2^{12}(2^{18} - 1) = 2^{12} - 1$, así que el mcd es el mismo que el de $2^{18} - 1$ y $2^{12} - 1$. Repitiendo se llega a $2^{6} - 1$, y como $6$ divide a $12$ y $18$, ese número divide a los dos. El mcd es $63$.',
      en: '$(2^{30} - 1) - 2^{12}(2^{18} - 1) = 2^{12} - 1$, so the gcd is the same as that of $2^{18} - 1$ and $2^{12} - 1$. Repeating gives $2^{6} - 1$, and since $6$ divides $12$ and $18$, that number divides both. The gcd is $63$.',
    },
    check: 'Calculé el mcd de 1073741823 y 262143 con enteros exactos en un programa aparte: 63.',
  }),

  s5(6, 'algebra', 'easy', {
    question: {
      es: '¿Cuánto vale $\\log_2 32 - \\log_3 27$?',
      en: 'What is the value of $\\log_2 32 - \\log_3 27$?',
    },
    options: same(['$1$', '$2$', '$3$', '$5$', '$8$']),
    correctAnswer: 'B',
    hint: {
      es: '$\\log_2 32$ es el exponente al que hay que elevar $2$ para obtener $32$.',
      en: '$\\log_2 32$ is the exponent you raise $2$ to in order to get $32$.',
    },
    explanation: {
      es: '$32 = 2^5$, así que $\\log_2 32 = 5$. $27 = 3^3$, así que $\\log_3 27 = 3$. La diferencia es $5 - 3 = 2$.',
      en: '$32 = 2^5$, so $\\log_2 32 = 5$. $27 = 3^3$, so $\\log_3 27 = 3$. The difference is $5 - 3 = 2$.',
    },
    check: 'Calculé los dos logaritmos con la fórmula de cambio de base en un programa aparte: 5 − 3 = 2.',
  }),

  s5(7, 'algebra', 'easy', {
    question: {
      es: 'Si $9^x = 27$, ¿cuánto vale $x$?',
      en: 'If $9^x = 27$, what is the value of $x$?',
    },
    options: same(['$\\dfrac{2}{3}$', '$1$', '$\\dfrac{3}{2}$', '$2$', '$3$']),
    correctAnswer: 'C',
    hint: {
      es: 'Escribe $9$ y $27$ como potencias de $3$.',
      en: 'Write $9$ and $27$ as powers of $3$.',
    },
    explanation: {
      es: '$9^x = 3^{2x}$ y $27 = 3^3$, así que $2x = 3$ y $x = \\dfrac{3}{2}$.',
      en: '$9^x = 3^{2x}$ and $27 = 3^3$, so $2x = 3$ and $x = \\dfrac{3}{2}$.',
    },
    check: 'Sustituí: 9^(3/2) = (√9)³ = 3³ = 27.',
  }),

  s5(8, 'algebra', 'medium', {
    question: {
      es: '¿Qué valores de $x$ cumplen la siguiente ecuación?\n$\\log_2 x + \\log_2 (x - 2) = 3$',
      en: 'Which values of $x$ satisfy the following equation?\n$\\log_2 x + \\log_2 (x - 2) = 3$',
    },
    options: {
      es: ['Solo $2$', 'Solo $4$', 'Solo $6$', 'Solo $8$', '$-2$ y $4$'],
      en: ['Only $2$', 'Only $4$', 'Only $6$', 'Only $8$', '$-2$ and $4$'],
    },
    correctAnswer: 'B',
    hint: {
      es: 'La suma de logaritmos es el logaritmo del producto. Y no olvides comprobar: un logaritmo solo existe para números positivos.',
      en: 'A sum of logarithms is the logarithm of the product. And remember to check: a logarithm only exists for positive numbers.',
    },
    explanation: {
      es: 'La ecuación equivale a $x(x - 2) = 2^3 = 8$, es decir, $x^2 - 2x - 8 = (x - 4)(x + 2) = 0$. Pero con $x = -2$ los logaritmos no existen, así que solo queda $x = 4$.',
      en: 'The equation is equivalent to $x(x - 2) = 2^3 = 8$, that is, $x^2 - 2x - 8 = (x - 4)(x + 2) = 0$. But with $x = -2$ the logarithms do not exist, so only $x = 4$ is left.',
    },
    check: 'Sustituí x = 4: log₂ 4 + log₂ 2 = 2 + 1 = 3. Un barrido numérico de x > 2 en un programa aparte encontró solo esa solución.',
  }),

  s5(9, 'algebra', 'medium', {
    question: {
      es: 'Si se cumple la siguiente igualdad, ¿cuánto vale $x^4 + \\dfrac{1}{x^4}$?\n$x + \\dfrac{1}{x} = 3$',
      en: 'If the following equation holds, what is the value of $x^4 + \\dfrac{1}{x^4}$?\n$x + \\dfrac{1}{x} = 3$',
    },
    options: same(['$5$', '$7$', '$27$', '$45$', '$47$']),
    correctAnswer: 'E',
    hint: {
      es: 'Eleva al cuadrado dos veces.',
      en: 'Square twice.',
    },
    explanation: {
      es: 'Al elevar al cuadrado, $x^2 + 2 + \\dfrac{1}{x^2} = 9$, así que $x^2 + \\dfrac{1}{x^2} = 7$. Otra vez: $x^4 + 2 + \\dfrac{1}{x^4} = 49$, y queda $47$.',
      en: 'Squaring gives $x^2 + 2 + \\dfrac{1}{x^2} = 9$, so $x^2 + \\dfrac{1}{x^2} = 7$. Again: $x^4 + 2 + \\dfrac{1}{x^4} = 49$, which leaves $47$.',
    },
    check: 'Tomé x = (3 + √5)/2, que cumple x + 1/x = 3, y calculé numéricamente x⁴ + 1/x⁴ = 47.',
  }),

  s5(10, 'algebra', 'hard', {
    question: {
      es: 'Las raíces de la siguiente ecuación son $r$ y $s$, donde $k$ es un número real.\n$x^2 - (k - 2)x - (k + 3) = 0$\n¿Cuál es el menor valor posible de $r^2 + s^2$?',
      en: 'The roots of the following equation are $r$ and $s$, where $k$ is a real number.\n$x^2 - (k - 2)x - (k + 3) = 0$\nWhat is the smallest possible value of $r^2 + s^2$?',
    },
    options: same(['$1$', '$4$', '$8$', '$9$', '$10$']),
    correctAnswer: 'D',
    hint: {
      es: 'Escribe $r^2 + s^2$ con la suma y el producto de las raíces.',
      en: 'Write $r^2 + s^2$ using the sum and the product of the roots.',
    },
    explanation: {
      es: 'Con $r + s = k - 2$ y $rs = -(k + 3)$: $r^2 + s^2 = (r + s)^2 - 2rs = (k - 2)^2 + 2(k + 3) = k^2 - 2k + 10 = (k - 1)^2 + 9$. El mínimo es $9$, con $k = 1$. Las raíces siempre son reales: el discriminante es $(k - 2)^2 + 4(k + 3) = k^2 + 16 > 0$.',
      en: 'With $r + s = k - 2$ and $rs = -(k + 3)$: $r^2 + s^2 = (r + s)^2 - 2rs = (k - 2)^2 + 2(k + 3) = k^2 - 2k + 10 = (k - 1)^2 + 9$. The minimum is $9$, at $k = 1$. The roots are always real: the discriminant is $(k - 2)^2 + 4(k + 3) = k^2 + 16 > 0$.',
    },
    check: 'En un programa aparte recorrí k de −20 a 20 en pasos de 0,001 y calculé las raíces con la fórmula general: el mínimo de r² + s² es 9, en k = 1.',
  }),

  s5(11, 'geometry', 'easy', {
    question: {
      es: '¿Cuánto vale la siguiente suma?\n$\\text{sen}\\, 30^\\circ + \\cos 60^\\circ$\n$+ \\tan 45^\\circ + \\cos 0^\\circ$',
      en: 'What is the value of the following sum?\n$\\sin 30^\\circ + \\cos 60^\\circ$\n$+ \\tan 45^\\circ + \\cos 0^\\circ$',
    },
    options: same(['$1$', '$\\dfrac{3}{2}$', '$2$', '$\\dfrac{5}{2}$', '$3$']),
    correctAnswer: 'E',
    hint: {
      es: 'Dos de los valores son $\\dfrac{1}{2}$ y dos son $1$.',
      en: 'Two of the values are $\\dfrac{1}{2}$ and two are $1$.',
    },
    explanation: {
      es: '$\\dfrac{1}{2} + \\dfrac{1}{2} + 1 + 1 = 3$.',
      en: '$\\dfrac{1}{2} + \\dfrac{1}{2} + 1 + 1 = 3$.',
    },
    check: 'Lo calculé numéricamente con las funciones trigonométricas de un programa aparte: 3.',
  }),

  s5(12, 'geometry', 'easy', {
    question: {
      es: '¿Cuál es el radio de la siguiente circunferencia?\n$x^2 + y^2 - 6x + 8y = 0$',
      en: 'What is the radius of the following circle?\n$x^2 + y^2 - 6x + 8y = 0$',
    },
    options: same(['$3$', '$4$', '$5$', '$7$', '$25$']),
    correctAnswer: 'C',
    hint: {
      es: 'Completa cuadrados en $x$ y en $y$.',
      en: 'Complete the square in $x$ and in $y$.',
    },
    explanation: {
      es: '$(x - 3)^2 + (y + 4)^2 = 9 + 16 = 25$. El centro es $(3, -4)$ y el radio es $5$.',
      en: '$(x - 3)^2 + (y + 4)^2 = 9 + 16 = 25$. The center is $(3, -4)$ and the radius is $5$.',
    },
    check: 'Pasa por el origen, así que el radio es la distancia de (0, 0) al centro (3, −4): √(9 + 16) = 5.',
  }),

  s5(13, 'geometry', 'easy', {
    question: {
      es: '¿Cuál es la pendiente de una recta perpendicular a la recta $2x + 3y = 6$?',
      en: 'What is the slope of a line perpendicular to the line $2x + 3y = 6$?',
    },
    options: same(['$-\\dfrac{3}{2}$', '$-\\dfrac{2}{3}$', '$\\dfrac{2}{3}$', '$\\dfrac{3}{2}$', '$2$']),
    correctAnswer: 'D',
    hint: {
      es: 'Despeja $y$ para ver la pendiente. Dos rectas perpendiculares tienen pendientes cuyo producto es $-1$.',
      en: 'Solve for $y$ to see the slope. Two perpendicular lines have slopes whose product is $-1$.',
    },
    explanation: {
      es: '$y = -\\dfrac{2}{3}x + 2$ tiene pendiente $-\\dfrac{2}{3}$. La perpendicular tiene pendiente $\\dfrac{3}{2}$, porque $-\\dfrac{2}{3} \\cdot \\dfrac{3}{2} = -1$.',
      en: '$y = -\\dfrac{2}{3}x + 2$ has slope $-\\dfrac{2}{3}$. The perpendicular has slope $\\dfrac{3}{2}$, because $-\\dfrac{2}{3} \\cdot \\dfrac{3}{2} = -1$.',
    },
    check: 'Con vectores: la recta tiene dirección (3, −2) y (2, 3) es perpendicular a ella (producto punto 0); su pendiente es 3/2.',
  }),

  s5(14, 'geometry', 'medium', {
    question: {
      es: 'En el triángulo $ABC$, el ángulo $A$ mide $30^\\circ$, el ángulo $B$ mide $45^\\circ$ y $BC = 6$. ¿Cuánto mide $AC$?',
      en: 'In triangle $ABC$, angle $A$ measures $30^\\circ$, angle $B$ measures $45^\\circ$ and $BC = 6$. What is the length of $AC$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-014.svg',
      alt: { es: 'Un triángulo ABC con el ángulo A de 30°, el ángulo B de 45° y BC = 6; AC tiene un signo de interrogación.', en: 'A triangle ABC with angle A of 30°, angle B of 45° and BC = 6; AC has a question mark.' },
    },
    options: same(['$6\\sqrt{2}$', '$9$', '$6\\sqrt{3}$', '$10$', '$12$']),
    correctAnswer: 'A',
    hint: {
      es: 'Usa el teorema del seno: cada lado es proporcional al seno del ángulo opuesto.',
      en: 'Use the law of sines: each side is proportional to the sine of the opposite angle.',
    },
    explanation: {
      es: '$BC$ es opuesto a $A$ y $AC$ es opuesto a $B$: $\\dfrac{AC}{\\text{sen}\\, 45^\\circ} = \\dfrac{6}{\\text{sen}\\, 30^\\circ} = 12$. Entonces $AC = 12 \\cdot \\dfrac{\\sqrt{2}}{2} = 6\\sqrt{2}$.',
      en: '$BC$ is opposite $A$ and $AC$ is opposite $B$: $\\dfrac{AC}{\\sin 45^\\circ} = \\dfrac{6}{\\sin 30^\\circ} = 12$. So $AC = 12 \\cdot \\dfrac{\\sqrt{2}}{2} = 6\\sqrt{2}$.',
    },
    check: 'Con coordenadas en un programa aparte: A = (0, 0), B en el eje x, C con los dos ángulos dados y BC = 6; la distancia AC da 8,485… = 6√2.',
  }),

  s5(15, 'geometry', 'medium', {
    question: {
      es: '¿Cuál es la distancia entre las rectas paralelas $y = 2x + 1$ e $y = 2x + 6$?',
      en: 'What is the distance between the parallel lines $y = 2x + 1$ and $y = 2x + 6$?',
    },
    options: same(['$1$', '$\\sqrt{5}$', '$\\dfrac{5}{2}$', '$2\\sqrt{5}$', '$5$']),
    correctAnswer: 'B',
    hint: {
      es: 'Toma un punto de una recta y calcula su distancia a la otra. Cuidado: $5$ es la separación vertical, no la distancia.',
      en: 'Take a point on one line and find its distance to the other. Careful: $5$ is the vertical gap, not the distance.',
    },
    explanation: {
      es: 'El punto $(0, 1)$ está en la primera. La segunda es $2x - y + 6 = 0$, y la distancia es $\\dfrac{|0 - 1 + 6|}{\\sqrt{2^2 + 1^2}} = \\dfrac{5}{\\sqrt{5}} = \\sqrt{5}$.',
      en: 'The point $(0, 1)$ is on the first line. The second is $2x - y + 6 = 0$, and the distance is $\\dfrac{|0 - 1 + 6|}{\\sqrt{2^2 + 1^2}} = \\dfrac{5}{\\sqrt{5}} = \\sqrt{5}$.',
    },
    check: 'Sin fórmula: la perpendicular por (0, 1) es y = −x/2 + 1, corta a la otra recta en (−2, 2), y la distancia entre esos puntos es √(4 + 1) = √5.',
  }),

  s5(16, 'geometry', 'hard', {
    question: {
      es: 'Un triángulo rectángulo tiene lados $5$, $12$ y $13$. ¿Cuál es la distancia entre el centro de su circunferencia inscrita y el centro de su circunferencia circunscrita?',
      en: 'A right triangle has sides $5$, $12$ and $13$. What is the distance between the center of its inscribed circle and the center of its circumscribed circle?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-016.svg',
      alt: { es: 'Un triángulo rectángulo de lados 5, 12 y 13 con su circunferencia inscrita y su circunferencia circunscrita, y los dos centros marcados.', en: 'A right triangle with sides 5, 12 and 13 with its inscribed circle and its circumscribed circle, and both centers marked.' },
    },
    options: same(['$3$', '$\\sqrt{13}$', '$4$', '$\\dfrac{\\sqrt{65}}{2}$', '$\\dfrac{9}{2}$']),
    correctAnswer: 'D',
    hint: {
      es: 'Pon el ángulo recto en el origen. El centro de la circunscrita es el punto medio de la hipotenusa.',
      en: 'Put the right angle at the origin. The center of the circumscribed circle is the midpoint of the hypotenuse.',
    },
    explanation: {
      es: 'Sean los vértices $(0, 0)$, $(5, 0)$ y $(0, 12)$. El radio inscrito es $\\dfrac{5 + 12 - 13}{2} = 2$, así que el incentro es $(2, 2)$. El circuncentro es el punto medio de la hipotenusa, $\\left(\\dfrac{5}{2}, 6\\right)$. La distancia es $\\sqrt{\\dfrac{1}{4} + 16} = \\dfrac{\\sqrt{65}}{2}$.',
      en: 'Let the vertices be $(0, 0)$, $(5, 0)$ and $(0, 12)$. The inradius is $\\dfrac{5 + 12 - 13}{2} = 2$, so the incenter is $(2, 2)$. The circumcenter is the midpoint of the hypotenuse, $\\left(\\dfrac{5}{2}, 6\\right)$. The distance is $\\sqrt{\\dfrac{1}{4} + 16} = \\dfrac{\\sqrt{65}}{2}$.',
    },
    check: 'Con la fórmula de Euler, d² = R(R − 2r) = 6,5 · 2,5 = 16,25 = 65/4. En un programa aparte calculé además el incentro como promedio de vértices pesado por los lados: igual resultado.',
  }),

  s5(17, 'geometry', 'hard', {
    question: {
      es: '¿Cuánto vale el siguiente producto?\n$\\cos 20^\\circ \\cdot \\cos 40^\\circ \\cdot \\cos 80^\\circ$',
      en: 'What is the value of the following product?\n$\\cos 20^\\circ \\cdot \\cos 40^\\circ \\cdot \\cos 80^\\circ$',
    },
    options: same(['$\\dfrac{1}{16}$', '$\\dfrac{1}{8}$', '$\\dfrac{1}{4}$', '$\\dfrac{\\sqrt{3}}{8}$', '$\\dfrac{1}{2}$']),
    correctAnswer: 'B',
    hint: {
      es: 'Multiplica y divide por $\\text{sen}\\, 20^\\circ$ y usa varias veces $2\\,\\text{sen}\\, a \\cos a = \\text{sen}\\, 2a$.',
      en: 'Multiply and divide by $\\sin 20^\\circ$ and use $2 \\sin a \\cos a = \\sin 2a$ several times.',
    },
    explanation: {
      es: 'Sea $P$ el producto. Entonces $8\\,\\text{sen}\\, 20^\\circ \\cdot P = 4\\,\\text{sen}\\, 40^\\circ \\cos 40^\\circ \\cos 80^\\circ = 2\\,\\text{sen}\\, 80^\\circ \\cos 80^\\circ = \\text{sen}\\, 160^\\circ = \\text{sen}\\, 20^\\circ$. Por tanto $P = \\dfrac{1}{8}$.',
      en: 'Let $P$ be the product. Then $8 \\sin 20^\\circ \\cdot P = 4 \\sin 40^\\circ \\cos 40^\\circ \\cos 80^\\circ = 2 \\sin 80^\\circ \\cos 80^\\circ = \\sin 160^\\circ = \\sin 20^\\circ$. So $P = \\dfrac{1}{8}$.',
    },
    check: 'Lo calculé numéricamente en un programa aparte: 0,125.',
  }),

  s5(18, 'geometry', 'hard', {
    question: {
      es: 'Un cono tiene radio de la base $5$ y altura $12$. Dentro de él hay una esfera tangente a la base y a la superficie lateral del cono. ¿Cuál es el radio de la esfera?',
      en: 'A cone has base radius $5$ and height $12$. Inside it is a sphere tangent to the base and to the lateral surface of the cone. What is the radius of the sphere?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-018.svg',
      alt: { es: 'El corte de un cono de radio 5 y altura 12 con una esfera dentro, tangente a la base y a los lados; su radio tiene un signo de interrogación.', en: 'A cross-section of a cone with radius 5 and height 12 with a sphere inside, tangent to the base and the sides; its radius has a question mark.' },
    },
    options: same(['$3$', '$\\dfrac{10}{3}$', '$\\dfrac{7}{2}$', '$\\dfrac{15}{4}$', '$4$']),
    correctAnswer: 'B',
    hint: {
      es: 'Corta el cono por un plano que pase por el eje: la esfera se ve como el círculo inscrito en un triángulo.',
      en: 'Cut the cone with a plane through its axis: the sphere appears as the circle inscribed in a triangle.',
    },
    explanation: {
      es: 'El corte es un triángulo isósceles de base $10$, altura $12$ y lados $13$. Su área es $60$ y su semiperímetro es $18$, así que el radio inscrito es $\\dfrac{60}{18} = \\dfrac{10}{3}$.',
      en: 'The cross section is an isosceles triangle with base $10$, height $12$ and sides $13$. Its area is $60$ and its semiperimeter is $18$, so the inradius is $\\dfrac{60}{18} = \\dfrac{10}{3}$.',
    },
    check: 'Con coordenadas: el lado del corte es la recta 12x + 5y = 60 y el centro es (0, r). De |5r − 60|/13 = r sale 60 − 5r = 13r, o sea, r = 10/3.',
  }),

  s5(19, 'counting', 'easy', {
    question: {
      es: '¿Cuántos triángulos tienen sus tres vértices entre los $8$ vértices de un octágono regular?',
      en: 'How many triangles have all three vertices among the $8$ vertices of a regular octagon?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-019.svg',
      alt: { es: 'Un octágono regular con sus 8 vértices marcados.', en: 'A regular octagon with its 8 vertices marked.' },
    },
    options: same(['$28$', '$56$', '$64$', '$84$', '$336$']),
    correctAnswer: 'B',
    hint: {
      es: 'Tres vértices de un octágono nunca están alineados, y el orden en que se eligen no importa.',
      en: 'Three vertices of an octagon are never in a line, and the order you choose them in does not matter.',
    },
    explanation: {
      es: 'Cada grupo de $3$ vértices da un triángulo: $\\dbinom{8}{3} = \\dfrac{8 \\cdot 7 \\cdot 6}{6} = 56$.',
      en: 'Each group of $3$ vertices gives a triangle: $\\dbinom{8}{3} = \\dfrac{8 \\cdot 7 \\cdot 6}{6} = 56$.',
    },
    check: 'Enumeré en un programa aparte todos los tríos de vértices y comprobé que ninguno está alineado: 56.',
  }),

  s5(20, 'counting', 'medium', {
    question: {
      es: '¿Cuál es el coeficiente de $x^3$ al desarrollar $(2x + 1)^5$?',
      en: 'What is the coefficient of $x^3$ in the expansion of $(2x + 1)^5$?',
    },
    options: same(['$8$', '$10$', '$32$', '$40$', '$80$']),
    correctAnswer: 'E',
    hint: {
      es: 'Por el binomio de Newton, el término con $x^3$ usa $(2x)^3$. No olvides el $2^3$.',
      en: 'By the binomial theorem, the term with $x^3$ uses $(2x)^3$. Do not forget the $2^3$.',
    },
    explanation: {
      es: 'El término es $\\dbinom{5}{3}(2x)^3 \\cdot 1^2 = 10 \\cdot 8x^3 = 80x^3$.',
      en: 'The term is $\\dbinom{5}{3}(2x)^3 \\cdot 1^2 = 10 \\cdot 8x^3 = 80x^3$.',
    },
    check: 'Multipliqué los polinomios cinco veces en un programa aparte: 32x⁵ + 80x⁴ + 80x³ + 40x² + 10x + 1.',
  }),

  s5(21, 'counting', 'medium', {
    question: {
      es: 'Cinco amigos, entre ellos Ana y Bruno, se sientan al azar en cinco sillas en fila. ¿Cuál es la probabilidad de que Ana y Bruno queden juntos?',
      en: 'Five friends, including Ana and Bruno, sit at random on five chairs in a row. What is the probability that Ana and Bruno end up next to each other?',
    },
    options: same(['$\\dfrac{1}{5}$', '$\\dfrac{1}{4}$', '$\\dfrac{2}{5}$', '$\\dfrac{1}{2}$', '$\\dfrac{3}{5}$']),
    correctAnswer: 'C',
    hint: {
      es: 'Cuenta primero cuántas parejas de sillas son vecinas.',
      en: 'First count how many pairs of chairs are next to each other.',
    },
    explanation: {
      es: 'De las $\\dbinom{5}{2} = 10$ parejas de sillas que pueden ocupar los dos, $4$ son vecinas. La probabilidad es $\\dfrac{4}{10} = \\dfrac{2}{5}$.',
      en: 'Of the $\\dbinom{5}{2} = 10$ pairs of chairs the two can take, $4$ are next to each other. The probability is $\\dfrac{4}{10} = \\dfrac{2}{5}$.',
    },
    check: 'Recorrí en un programa aparte las 120 ordenaciones: en 48 quedan juntos, y 48/120 = 2/5.',
  }),

  s5(22, 'counting', 'hard', {
    question: {
      es: 'Cinco amigos escriben cada uno su nombre en un papel y los papeles se reparten al azar, uno por persona. ¿De cuántas maneras se pueden repartir de modo que nadie reciba su propio nombre?',
      en: 'Five friends each write their name on a slip of paper, and the slips are handed out at random, one per person. In how many ways can they be handed out so that nobody gets their own name?',
    },
    options: same(['$30$', '$36$', '$40$', '$44$', '$60$']),
    correctAnswer: 'D',
    hint: {
      es: 'Cuenta los repartos en los que alguien recibe su nombre con el principio de inclusión-exclusión.',
      en: 'Count the ways in which someone gets their own name with the inclusion-exclusion principle.',
    },
    explanation: {
      es: 'Por inclusión-exclusión: $5! - \\dbinom{5}{1}4! + \\dbinom{5}{2}3! - \\dbinom{5}{3}2! + \\dbinom{5}{4}1! - \\dbinom{5}{5}0! = 120 - 120 + 60 - 20 + 5 - 1 = 44$.',
      en: 'By inclusion-exclusion: $5! - \\dbinom{5}{1}4! + \\dbinom{5}{2}3! - \\dbinom{5}{3}2! + \\dbinom{5}{4}1! - \\dbinom{5}{5}0! = 120 - 120 + 60 - 20 + 5 - 1 = 44$.',
    },
    check: 'Recorrí en un programa aparte las 120 permutaciones: 44 no dejan a nadie con su nombre.',
  }),

  s5(23, 'logic', 'easy', {
    question: {
      es: 'Cada tarjeta tiene una letra de un lado y un número del otro. Regla: «Si un lado tiene una vocal, el otro lado tiene un número par». Sobre la mesa se ven $A$, $K$, $4$ y $7$. ¿Qué tarjetas hay que voltear, como mínimo, para saber con certeza si la regla se cumple?',
      en: 'Each card has a letter on one side and a number on the other. Rule: "If one side has a vowel, the other side has an even number." On the table you see $A$, $K$, $4$ and $7$. Which cards must you turn over, at the very least, to know for certain whether the rule holds?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-023.svg',
      alt: { es: 'Cuatro tarjetas sobre la mesa: A, K, 4 y 7.', en: 'Four cards on the table: A, K, 4 and 7.' },
    },
    options: {
      es: ['Solo $A$', '$A$ y $4$', '$A$ y $7$', '$A$, $4$ y $7$', 'Las cuatro'],
      en: ['Only $A$', '$A$ and $4$', '$A$ and $7$', '$A$, $4$ and $7$', 'All four'],
    },
    correctAnswer: 'C',
    hint: {
      es: 'Una tarjeta solo rompe la regla si tiene una vocal y un número impar.',
      en: 'A card breaks the rule only if it has a vowel and an odd number.',
    },
    explanation: {
      es: 'Hay que voltear $A$ (podría tener un impar detrás) y $7$ (podría tener una vocal detrás). $K$ no importa, porque la regla no dice nada de las consonantes, y el $4$ tampoco: detrás puede haber cualquier letra sin romper la regla.',
      en: 'You must turn over $A$ (it could have an odd number behind it) and $7$ (it could have a vowel behind it). $K$ does not matter, since the rule says nothing about consonants, and neither does the $4$: any letter behind it leaves the rule intact.',
    },
    check: 'Para cada tarjeta probé en un programa aparte todos los reversos posibles: solo A y 7 tienen alguno que rompe la regla.',
  }),

  s5(24, 'logic', 'hard', {
    question: {
      es: 'Ana, Bruno y Carla están en fila, mirando al frente: Carla ve a Bruno y a Ana, Bruno ve solo a Ana y Ana no ve a nadie. De una caja con $3$ sombreros blancos y $2$ negros, cada uno recibe uno sin ver el suyo. Carla dice: «No sé de qué color es el mío». Luego Bruno dice: «Yo tampoco». ¿Qué es seguro?',
      en: 'Ana, Bruno and Carla stand in a line, facing forward: Carla sees Bruno and Ana, Bruno sees only Ana, and Ana sees nobody. From a box with $3$ white hats and $2$ black hats, each gets one without seeing their own. Carla says: "I do not know the color of mine." Then Bruno says: "Neither do I." What is certain?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-024.svg',
      alt: { es: 'Ana, Bruno y Carla en fila mirando al frente: Carla detrás ve a Bruno y a Ana, Bruno ve solo a Ana, y Ana no ve a nadie. Cada uno lleva un sombrero cuyo color no se ve.', en: 'Ana, Bruno and Carla in a line facing forward: Carla, at the back, sees Bruno and Ana, Bruno sees only Ana, and Ana sees no one. Each wears a hat whose color is hidden.' },
    },
    options: {
      es: ['Bruno lleva blanco', 'Carla lleva blanco', 'Ana lleva negro', 'Ana lleva blanco', 'Bruno y Carla llevan colores distintos'],
      en: ['Bruno wears white', 'Carla wears white', 'Ana wears black', 'Ana wears white', 'Bruno and Carla wear different colors'],
    },
    correctAnswer: 'D',
    hint: {
      es: '¿Qué tendría que ver Carla para saber su color? ¿Y qué deduce Bruno de que ella no lo sepa?',
      en: 'What would Carla have to see in order to know her color? And what does Bruno deduce from the fact that she does not?',
    },
    explanation: {
      es: 'Si Carla viera dos sombreros negros, sabría que el suyo es blanco. Como no lo sabe, Bruno y Ana no llevan negro los dos, y Bruno también lo deduce. Si Ana llevara negro, Bruno sabría entonces que el suyo es blanco. Como tampoco lo sabe, Ana lleva blanco. Del resto no se sabe nada: con Ana de blanco, cualquier combinación de Bruno y Carla es posible.',
      en: 'If Carla saw two black hats, she would know hers is white. Since she does not know, Bruno and Ana are not both in black, and Bruno deduces this too. If Ana wore black, Bruno would then know his is white. Since he does not know either, Ana wears white. Nothing else follows: with Ana in white, any combination for Bruno and Carla is possible.',
    },
    check: 'En un programa aparte enumeré los 7 repartos posibles y fui eliminando los que contradicen cada frase: quedan 4, Ana lleva blanco en todos y ninguna otra opción se cumple en los 4.',
  }),

  s5(25, 'patterns', 'medium', {
    question: {
      es: 'Una sucesión empieza con $a_1 = 1$ y $a_2 = 3$, y cumple la siguiente regla.\n$a_{n+2} = a_{n+1} - a_n$\n¿Cuánto vale $a_{2026}$?',
      en: 'A sequence starts with $a_1 = 1$ and $a_2 = 3$, and follows this rule.\n$a_{n+2} = a_{n+1} - a_n$\nWhat is the value of $a_{2026}$?',
    },
    options: same(['$-2$', '$-1$', '$1$', '$2$', '$3$']),
    correctAnswer: 'B',
    hint: {
      es: 'Escribe los primeros términos hasta que vuelvan a aparecer $1$ y $3$.',
      en: 'Write out the first terms until $1$ and $3$ come back.',
    },
    explanation: {
      es: 'Los términos son $1, 3, 2, -1, -3, -2, 1, 3, \\dots$: se repiten cada $6$. Como $2026 = 6 \\cdot 337 + 4$, $a_{2026}$ es igual a $a_4 = -1$.',
      en: 'The terms are $1, 3, 2, -1, -3, -2, 1, 3, \\dots$: they repeat every $6$. Since $2026 = 6 \\cdot 337 + 4$, $a_{2026}$ equals $a_4 = -1$.',
    },
    check: 'Calculé en un programa aparte los 2026 términos con la regla: el último es −1.',
  }),

  // Batch 10 (15): geometry 4, numbers 3, algebra 3, counting 2, logic 2, patterns 1;
  // 5 easy, 5 medium, 5 hard. Figures: scripts/olimpiada/secondary-figures.mjs. Closes the year: 40 of 40.
  s5(26, 'numbers', 'easy', {
    question: {
      es: '¿Qué fracción es igual al número decimal periódico $0{,}272727\\dots$?',
      en: 'Which fraction is equal to the repeating decimal $0.272727\\dots$?',
    },
    options: same(['$\\dfrac{1}{4}$', '$\\dfrac{27}{100}$', '$\\dfrac{3}{11}$', '$\\dfrac{2}{7}$', '$\\dfrac{3}{10}$']),
    correctAnswer: 'C',
    hint: {
      es: 'Si $x$ es el número, compara $100x$ con $x$.',
      en: 'If $x$ is the number, compare $100x$ with $x$.',
    },
    explanation: {
      es: 'Sea $x = 0{,}2727\\dots$ Entonces $100x = 27{,}2727\\dots$, y restando, $99x = 27$. Así $x = \\dfrac{27}{99} = \\dfrac{3}{11}$.',
      en: 'Let $x = 0.2727\\dots$ Then $100x = 27.2727\\dots$, and subtracting, $99x = 27$. So $x = \\dfrac{27}{99} = \\dfrac{3}{11}$.',
    },
    check: 'Hice en un programa la división larga de 3 entre 11: las cifras son 2, 7, 2, 7, … sin fin.',
  }),

  s5(27, 'numbers', 'medium', {
    question: {
      es: '¿Qué resto deja la siguiente suma al dividirla entre $15$?\n$1! + 2! + 3! + \\dots + 100!$',
      en: 'What is the remainder when the following sum is divided by $15$?\n$1! + 2! + 3! + \\dots + 100!$',
    },
    options: same(['$0$', '$3$', '$5$', '$8$', '$9$']),
    correctAnswer: 'B',
    hint: {
      es: '¿A partir de qué factorial son todos múltiplos de $15$?',
      en: 'From which factorial on are they all multiples of $15$?',
    },
    explanation: {
      es: 'Desde $5! = 120$, cada factorial contiene los factores $3$ y $5$, así que es múltiplo de $15$. Solo cuentan los cuatro primeros: $1 + 2 + 6 + 24 = 33 = 2 \\cdot 15 + 3$. El resto es $3$.',
      en: 'From $5! = 120$ on, every factorial contains the factors $3$ and $5$, so it is a multiple of $15$. Only the first four count: $1 + 2 + 6 + 24 = 33 = 2 \\cdot 15 + 3$. The remainder is $3$.',
    },
    check: 'Calculé la suma completa con enteros exactos en un programa aparte y la dividí entre 15: el resto es 3.',
  }),

  s5(28, 'numbers', 'hard', {
    question: {
      es: '¿Cuántas parejas de enteros positivos $(x, y)$ cumplen la siguiente ecuación?\n$x^2 - y^2 = 2025$',
      en: 'How many pairs of positive integers $(x, y)$ satisfy the following equation?\n$x^2 - y^2 = 2025$',
    },
    options: same(['$5$', '$6$', '$7$', '$8$', '$15$']),
    correctAnswer: 'C',
    hint: {
      es: 'Factoriza la diferencia de cuadrados y cuenta los divisores de $2025 = 3^4 \\cdot 5^2$.',
      en: 'Factor the difference of squares and count the divisors of $2025 = 3^4 \\cdot 5^2$.',
    },
    explanation: {
      es: '$(x - y)(x + y) = 2025$ con $x - y < x + y$. Como $2025$ es impar, sus dos factores también lo son, así que $x$ e $y$ siempre salen enteros. $2025 = 3^4 \\cdot 5^2$ tiene $5 \\cdot 3 = 15$ divisores. Quitando $45 \\cdot 45$, que daría $y = 0$, quedan $14$, que forman $7$ parejas de factores.',
      en: '$(x - y)(x + y) = 2025$ with $x - y < x + y$. Since $2025$ is odd, both factors are odd too, so $x$ and $y$ always come out as integers. $2025 = 3^4 \\cdot 5^2$ has $5 \\cdot 3 = 15$ divisors. Removing $45 \\cdot 45$, which would give $y = 0$, leaves $14$, which form $7$ pairs of factors.',
    },
    check: 'Recorrí por programa todos los y de 1 a 2999 (con y mayor, x² − y² ya supera 2025): salen exactamente 7 soluciones.',
  }),

  s5(29, 'algebra', 'easy', {
    question: {
      es: 'La función $f$ está definida así:\n$f(x) = \\dfrac{2x - 1}{3}$\n¿Cuánto vale $f^{-1}(3)$?',
      en: 'The function $f$ is defined as follows:\n$f(x) = \\dfrac{2x - 1}{3}$\nWhat is the value of $f^{-1}(3)$?',
    },
    options: same(['$1$', '$\\dfrac{5}{3}$', '$3$', '$4$', '$5$']),
    correctAnswer: 'E',
    hint: {
      es: '$f^{-1}(3)$ es el número cuya imagen por $f$ es $3$.',
      en: '$f^{-1}(3)$ is the number that $f$ sends to $3$.',
    },
    explanation: {
      es: 'Buscamos $x$ con $f(x) = 3$: $\\dfrac{2x - 1}{3} = 3$, luego $2x - 1 = 9$ y $x = 5$.',
      en: 'We want $x$ with $f(x) = 3$: $\\dfrac{2x - 1}{3} = 3$, so $2x - 1 = 9$ and $x = 5$.',
    },
    check: 'Evalué f por programa de −50 a 50 en pasos de 0,5: solo f(5) da 3.',
  }),

  s5(30, 'algebra', 'medium', {
    question: {
      es: 'Los números $a$, $b$ y $c$ son las tres raíces reales de la siguiente ecuación.\n$x^3 - 4x^2 + x + 5 = 0$\n¿Cuánto vale $\\dfrac{1}{a} + \\dfrac{1}{b} + \\dfrac{1}{c}$?',
      en: 'The numbers $a$, $b$ and $c$ are the three real roots of the following equation.\n$x^3 - 4x^2 + x + 5 = 0$\nWhat is the value of $\\dfrac{1}{a} + \\dfrac{1}{b} + \\dfrac{1}{c}$?',
    },
    options: same(['$-\\dfrac{4}{5}$', '$-\\dfrac{1}{5}$', '$\\dfrac{1}{5}$', '$\\dfrac{1}{4}$', '$\\dfrac{4}{5}$']),
    correctAnswer: 'B',
    hint: {
      es: 'No hace falta hallar las raíces: suma las fracciones y usa las relaciones entre raíces y coeficientes.',
      en: 'There is no need to find the roots: add the fractions and use the relations between roots and coefficients.',
    },
    explanation: {
      es: 'Por las fórmulas de Vieta, $ab + bc + ca = 1$ y $abc = -5$. Entonces $\\dfrac{1}{a} + \\dfrac{1}{b} + \\dfrac{1}{c} = \\dfrac{ab + bc + ca}{abc} = -\\dfrac{1}{5}$.',
      en: 'By Vieta\'s formulas, $ab + bc + ca = 1$ and $abc = -5$. Then $\\dfrac{1}{a} + \\dfrac{1}{b} + \\dfrac{1}{c} = \\dfrac{ab + bc + ca}{abc} = -\\dfrac{1}{5}$.',
    },
    check: 'Hallé las tres raíces reales por bisección en un programa aparte (−0,912…, 1,714… y 3,199…) y sumé sus inversos: −0,2.',
  }),

  s5(31, 'algebra', 'hard', {
    question: {
      es: 'Una función cumple la siguiente ecuación para todo $x \\neq 0$.\n$f(x) + 2f\\left(\\dfrac{1}{x}\\right) = 3x$\n¿Cuánto vale $f(2)$?',
      en: 'A function satisfies the following equation for every $x \\neq 0$.\n$f(x) + 2f\\left(\\dfrac{1}{x}\\right) = 3x$\nWhat is the value of $f(2)$?',
    },
    options: same(['$-1$', '$0$', '$1$', '$2$', '$3$']),
    correctAnswer: 'A',
    hint: {
      es: 'Escribe la igualdad para $x = 2$ y también para $x = \\dfrac{1}{2}$.',
      en: 'Write the equation for $x = 2$ and also for $x = \\dfrac{1}{2}$.',
    },
    explanation: {
      es: 'Con $x = 2$: $f(2) + 2f\\left(\\dfrac{1}{2}\\right) = 6$. Con $x = \\dfrac{1}{2}$: $f\\left(\\dfrac{1}{2}\\right) + 2f(2) = \\dfrac{3}{2}$. Multiplicando la segunda por $2$ y restando la primera: $3f(2) = -3$, así que $f(2) = -1$.',
      en: 'With $x = 2$: $f(2) + 2f\\left(\\dfrac{1}{2}\\right) = 6$. With $x = \\dfrac{1}{2}$: $f\\left(\\dfrac{1}{2}\\right) + 2f(2) = \\dfrac{3}{2}$. Multiplying the second by $2$ and subtracting the first: $3f(2) = -3$, so $f(2) = -1$.',
    },
    check: 'La función es f(x) = 2/x − x; comprobé por programa que cumple la igualdad en varios valores de x y da f(2) = −1.',
  }),

  s5(32, 'geometry', 'easy', {
    question: {
      es: 'Un triángulo tiene dos lados de $6$ y $8$, y el ángulo entre ellos mide $150^\\circ$. ¿Cuál es su área?',
      en: 'A triangle has two sides of lengths $6$ and $8$, and the angle between them measures $150^\\circ$. What is its area?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-032.svg',
      alt: { es: 'Un triángulo con dos lados de 6 y 8 y un ángulo de 150° entre ellos.', en: 'A triangle with two sides of 6 and 8 and a 150° angle between them.' },
    },
    options: same(['$6$', '$12$', '$12\\sqrt{2}$', '$12\\sqrt{3}$', '$24$']),
    correctAnswer: 'B',
    hint: {
      es: 'El área es $\\dfrac{1}{2}ab\\,\\text{sen}\\,C$, y $\\text{sen}\\,150^\\circ = \\text{sen}\\,30^\\circ$.',
      en: 'The area is $\\dfrac{1}{2}ab\\sin C$, and $\\sin 150^\\circ = \\sin 30^\\circ$.',
    },
    explanation: {
      es: 'Área $= \\dfrac{1}{2} \\cdot 6 \\cdot 8 \\cdot \\text{sen}\\,150^\\circ = 24 \\cdot \\dfrac{1}{2} = 12$.',
      en: 'Area $= \\dfrac{1}{2} \\cdot 6 \\cdot 8 \\cdot \\sin 150^\\circ = 24 \\cdot \\dfrac{1}{2} = 12$.',
    },
    check: 'Puse el triángulo en coordenadas en un programa aparte y calculé el área con el producto cruzado: 12.',
  }),

  s5(33, 'geometry', 'medium', {
    question: {
      es: 'La recta $y = x + k$, con $k > 0$, es tangente a la circunferencia $x^2 + y^2 = 8$. ¿Cuánto vale $k$?',
      en: 'The line $y = x + k$, with $k > 0$, is tangent to the circle $x^2 + y^2 = 8$. What is the value of $k$?',
    },
    options: same(['$2$', '$2\\sqrt{2}$', '$3$', '$4$', '$8$']),
    correctAnswer: 'D',
    hint: {
      es: 'La distancia del centro a una recta tangente es igual al radio.',
      en: 'The distance from the center to a tangent line equals the radius.',
    },
    explanation: {
      es: 'El radio es $\\sqrt{8} = 2\\sqrt{2}$, y la distancia de $(0, 0)$ a $x - y + k = 0$ es $\\dfrac{k}{\\sqrt{2}}$. Igualando: $k = 2\\sqrt{2} \\cdot \\sqrt{2} = 4$.',
      en: 'The radius is $\\sqrt{8} = 2\\sqrt{2}$, and the distance from $(0, 0)$ to $x - y + k = 0$ is $\\dfrac{k}{\\sqrt{2}}$. Setting them equal: $k = 2\\sqrt{2} \\cdot \\sqrt{2} = 4$.',
    },
    check: 'Otro método: sustituí y = x + k en la circunferencia y busqué por programa el k > 0 con discriminante 0: solo k = 4.',
  }),

  s5(34, 'geometry', 'medium', {
    question: {
      es: 'Si se cumple la siguiente igualdad, ¿cuánto vale $\\text{sen}\\,2x$?\n$\\text{sen}\\,x + \\cos x = \\dfrac{1}{2}$',
      en: 'If the following equation holds, what is the value of $\\sin 2x$?\n$\\sin x + \\cos x = \\dfrac{1}{2}$',
    },
    options: same(['$-\\dfrac{3}{4}$', '$-\\dfrac{1}{2}$', '$\\dfrac{1}{4}$', '$\\dfrac{1}{2}$', '$\\dfrac{3}{4}$']),
    correctAnswer: 'A',
    hint: {
      es: 'Eleva al cuadrado los dos lados.',
      en: 'Square both sides.',
    },
    explanation: {
      es: 'Al elevar al cuadrado: $\\text{sen}^2 x + 2\\,\\text{sen}\\,x\\cos x + \\cos^2 x = \\dfrac{1}{4}$, es decir, $1 + \\text{sen}\\,2x = \\dfrac{1}{4}$. Entonces $\\text{sen}\\,2x = -\\dfrac{3}{4}$.',
      en: 'Squaring: $\\sin^2 x + 2\\sin x\\cos x + \\cos^2 x = \\dfrac{1}{4}$, that is, $1 + \\sin 2x = \\dfrac{1}{4}$. Then $\\sin 2x = -\\dfrac{3}{4}$.',
    },
    check: 'Hallé por bisección en un programa aparte un x que cumple la igualdad y calculé sen 2x: −0,75.',
  }),

  s5(35, 'geometry', 'hard', {
    question: {
      es: 'En el triángulo $ABC$, $AB = 6$, $AC = 3$ y el ángulo $A$ mide $120^\\circ$. La bisectriz del ángulo $A$ corta a $BC$ en $D$. ¿Cuánto mide $AD$?',
      en: 'In triangle $ABC$, $AB = 6$, $AC = 3$ and angle $A$ measures $120^\\circ$. The bisector of angle $A$ meets $BC$ at $D$. What is the length of $AD$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-035.svg',
      alt: { es: 'Un triángulo ABC con AB = 6, AC = 3 y el ángulo A de 120°; la bisectriz de A llega a D sobre BC, y AD tiene un signo de interrogación.', en: 'A triangle ABC with AB = 6, AC = 3 and angle A of 120°; the bisector of A meets BC at D, and AD has a question mark.' },
    },
    options: same(['$\\dfrac{3}{2}$', '$\\sqrt{3}$', '$2$', '$\\dfrac{9}{4}$', '$3$']),
    correctAnswer: 'C',
    hint: {
      es: 'La bisectriz parte el triángulo en dos con ángulos de $60^\\circ$ en $A$: compara las áreas.',
      en: 'The bisector splits the triangle in two, with angles of $60^\\circ$ at $A$: compare the areas.',
    },
    explanation: {
      es: 'Sea $AD = t$. El área de $ABC$ es la suma de las de $ABD$ y $ACD$: $\\dfrac{1}{2} \\cdot 6 \\cdot 3 \\cdot \\text{sen}\\,120^\\circ = \\dfrac{1}{2} \\cdot 6t \\cdot \\text{sen}\\,60^\\circ + \\dfrac{1}{2} \\cdot 3t \\cdot \\text{sen}\\,60^\\circ$. Como $\\text{sen}\\,120^\\circ = \\text{sen}\\,60^\\circ$, queda $18 = 9t$, así que $t = 2$.',
      en: 'Let $AD = t$. The area of $ABC$ is the sum of those of $ABD$ and $ACD$: $\\dfrac{1}{2} \\cdot 6 \\cdot 3 \\cdot \\sin 120^\\circ = \\dfrac{1}{2} \\cdot 6t \\cdot \\sin 60^\\circ + \\dfrac{1}{2} \\cdot 3t \\cdot \\sin 60^\\circ$. Since $\\sin 120^\\circ = \\sin 60^\\circ$, this gives $18 = 9t$, so $t = 2$.',
    },
    check: 'En coordenadas, por programa: situé D con BD : DC = 2 : 1 (teorema de la bisectriz) y salió AD = 2 con el ángulo BAD de 60°.',
  }),

  s5(36, 'counting', 'easy', {
    question: {
      es: 'Un club tiene $7$ miembros y debe elegir un comité de $3$, sin cargos: solo importa quiénes están. ¿De cuántas maneras puede hacerlo?',
      en: 'A club has $7$ members and must choose a committee of $3$, with no special roles: all that matters is who is on it. In how many ways can it do this?',
    },
    options: same(['$21$', '$35$', '$42$', '$120$', '$210$']),
    correctAnswer: 'B',
    hint: {
      es: 'Si importara el orden habría $7 \\cdot 6 \\cdot 5$ maneras. ¿Cuántas veces se cuenta cada comité?',
      en: 'If order mattered there would be $7 \\cdot 6 \\cdot 5$ ways. How many times is each committee counted?',
    },
    explanation: {
      es: 'En orden hay $7 \\cdot 6 \\cdot 5 = 210$ elecciones, y cada comité aparece $3! = 6$ veces. Son $\\dfrac{210}{6} = 35$ comités.',
      en: 'In order there are $7 \\cdot 6 \\cdot 5 = 210$ choices, and each committee appears $3! = 6$ times. That makes $\\dfrac{210}{6} = 35$ committees.',
    },
    check: 'Recorrí por programa los 128 subconjuntos de 7 personas: 35 tienen exactamente 3.',
  }),

  s5(37, 'counting', 'hard', {
    question: {
      es: 'Una hormiga camina de $(0, 0)$ a $(5, 5)$ con pasos de una unidad, hacia la derecha o hacia arriba. Puede tocar la recta $y = x$, pero nunca pasar por encima de ella. ¿Cuántos recorridos distintos puede hacer?',
      en: 'An ant walks from $(0, 0)$ to $(5, 5)$ in steps of one unit, to the right or up. It may touch the line $y = x$, but it may never go above it. How many different routes can it take?',
    },
    options: same(['$14$', '$30$', '$36$', '$42$', '$126$']),
    correctAnswer: 'D',
    hint: {
      es: 'Cuenta todos los recorridos y resta los malos. Un recorrido malo toca la recta $y = x + 1$: refleja en ella lo que falta del camino.',
      en: 'Count all the routes and subtract the bad ones. A bad route touches the line $y = x + 1$: reflect the rest of the route across it.',
    },
    explanation: {
      es: 'Hay $\\dbinom{10}{5} = 252$ recorridos en total. Los malos tocan $y = x + 1$. Reflejando en esa recta la parte posterior al primer toque, cada recorrido malo corresponde a uno solo de $(0, 0)$ a $(4, 6)$, y hay $\\dbinom{10}{4} = 210$. Quedan $252 - 210 = 42$.',
      en: 'There are $\\dbinom{10}{5} = 252$ routes in total. The bad ones touch $y = x + 1$. Reflecting across that line the part after the first touch, each bad route matches exactly one route from $(0, 0)$ to $(4, 6)$, and there are $\\dbinom{10}{4} = 210$ of those. That leaves $252 - 210 = 42$.',
    },
    check: 'Recorrí por programa las 1024 sucesiones de 10 pasos y conté las que acaban en (5, 5) sin tener nunca y > x: 42.',
  }),

  s5(38, 'logic', 'easy', {
    question: {
      es: 'Sea $n$ un entero positivo. ¿Cuál de estas condiciones es necesaria, pero no suficiente, para que $n$ sea múltiplo de $6$?',
      en: 'Let $n$ be a positive integer. Which of these conditions is necessary, but not sufficient, for $n$ to be a multiple of $6$?',
    },
    options: {
      es: ['$n$ es múltiplo de $12$', '$n$ es múltiplo de $2$ y de $3$', '$n$ termina en $6$', '$n$ es múltiplo de $9$', '$n$ es múltiplo de $3$'],
      en: ['$n$ is a multiple of $12$', '$n$ is a multiple of both $2$ and $3$', '$n$ ends in $6$', '$n$ is a multiple of $9$', '$n$ is a multiple of $3$'],
    },
    correctAnswer: 'E',
    hint: {
      es: 'Necesaria: todos los múltiplos de $6$ la cumplen. Suficiente: cumplirla ya garantiza ser múltiplo de $6$.',
      en: 'Necessary: every multiple of $6$ satisfies it. Sufficient: satisfying it already guarantees being a multiple of $6$.',
    },
    explanation: {
      es: 'Todo múltiplo de $6$ es múltiplo de $3$, y $9$ muestra que no basta: es múltiplo de $3$, pero no de $6$. Las demás fallan: «múltiplo de $12$» basta, pero $6$ no la cumple; «de $2$ y de $3$» es equivalente, luego también suficiente; «termina en $6$» y «múltiplo de $9$» no son necesarias ($12$ no cumple ninguna) ni suficientes ($16$ y $9$).',
      en: 'Every multiple of $6$ is a multiple of $3$, and $9$ shows it is not enough: it is a multiple of $3$ but not of $6$. The others fail: "multiple of $12$" is enough, but $6$ does not satisfy it; "of both $2$ and $3$" is equivalent, so it is sufficient too; "ends in $6$" and "multiple of $9$" are neither necessary ($12$ satisfies neither) nor sufficient ($16$ and $9$).',
    },
    check: 'Probé por programa las cinco condiciones en los enteros del 1 al 120000: solo «múltiplo de 3» es necesaria y no suficiente.',
  }),

  s5(39, 'logic', 'hard', {
    question: {
      es: 'Una lista tiene seis frases, numeradas del $1$ al $6$. La frase número $k$ dice: «Al menos $k$ de estas seis frases son falsas». ¿Cuántas de las seis son verdaderas?',
      en: 'A list has six statements, numbered $1$ to $6$. Statement number $k$ says: "At least $k$ of these six statements are false." How many of the six are true?',
    },
    options: same(['$0$', '$1$', '$2$', '$3$', '$6$']),
    correctAnswer: 'D',
    hint: {
      es: 'Llama $f$ al número de frases falsas. ¿Cuáles son verdaderas, según $f$?',
      en: 'Let $f$ be the number of false statements. Which ones are true, given $f$?',
    },
    explanation: {
      es: 'Si hay $f$ frases falsas, la frase $k$ es verdadera justo cuando $k \\leq f$. Son verdaderas las $f$ primeras, así que hay $f$ verdaderas y $f$ falsas: $2f = 6$ y $f = 3$. Las frases $1$, $2$ y $3$ son verdaderas.',
      en: 'If $f$ statements are false, statement $k$ is true exactly when $k \\leq f$. The first $f$ are the true ones, so there are $f$ true and $f$ false: $2f = 6$ and $f = 3$. Statements $1$, $2$ and $3$ are true.',
    },
    check: 'Recorrí por programa las 64 asignaciones de verdadero y falso: solo una es coherente, con las frases 1, 2 y 3 verdaderas.',
  }),

  s5(40, 'patterns', 'medium', {
    question: {
      es: '¿Cuánto vale la siguiente suma?\n$\\dfrac{1}{\\sqrt{1} + \\sqrt{2}} + \\dfrac{1}{\\sqrt{2} + \\sqrt{3}}$\n$+ \\dots + \\dfrac{1}{\\sqrt{99} + \\sqrt{100}}$',
      en: 'What is the value of the following sum?\n$\\dfrac{1}{\\sqrt{1} + \\sqrt{2}} + \\dfrac{1}{\\sqrt{2} + \\sqrt{3}}$\n$+ \\dots + \\dfrac{1}{\\sqrt{99} + \\sqrt{100}}$',
    },
    options: same(['$3$', '$9$', '$\\sqrt{99}$', '$10$', '$99$']),
    correctAnswer: 'B',
    hint: {
      es: 'Racionaliza cada fracción y mira qué pasa al sumar.',
      en: 'Rationalize each fraction and see what happens when you add them.',
    },
    explanation: {
      es: 'Al racionalizar, $\\dfrac{1}{\\sqrt{k} + \\sqrt{k + 1}} = \\sqrt{k + 1} - \\sqrt{k}$. Al sumar, casi todo se cancela y queda $\\sqrt{100} - \\sqrt{1} = 9$.',
      en: 'Rationalizing, $\\dfrac{1}{\\sqrt{k} + \\sqrt{k + 1}} = \\sqrt{k + 1} - \\sqrt{k}$. When added, almost everything cancels and $\\sqrt{100} - \\sqrt{1} = 9$ is left.',
    },
    check: 'Sumé numéricamente los 99 términos en un programa aparte: 9,000000.',
  }),
  // ---------- Part 2 (41–60): the figure is the data ----------
  s5(41, 'geometry', 'easy', {
    question: {
      es: 'El punto $P$ está sobre la circunferencia de radio $1$ centrada en el origen, y el radio $OP$ forma un ángulo de $150^\\circ$ con el eje $x$ positivo. ¿Cuál es la coordenada $x$ de $P$?',
      en: 'Point $P$ lies on the circle of radius $1$ centered at the origin, and radius $OP$ makes a $150^\\circ$ angle with the positive $x$-axis. What is the $x$-coordinate of $P$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-041.svg',
      alt: { es: 'Una circunferencia de radio 1 con centro en el origen y un punto P sobre ella; el ángulo entre el eje x positivo y el radio OP mide 150°.', en: 'A circle of radius 1 centered at the origin and a point P on it; the angle from the positive x-axis to radius OP is 150°.' },
    },
    options: same(['$-1$', '$-\\frac{\\sqrt{3}}{2}$', '$-\\frac{1}{2}$', '$\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$']),
    correctAnswer: 'B',
    hint: {
      es: 'La coordenada $x$ de $P$ es $\\cos 150^\\circ$.',
      en: 'The $x$-coordinate of $P$ is $\\cos 150^\\circ$.',
    },
    explanation: {
      es: 'En la circunferencia de radio $1$, $P = (\\cos 150^\\circ, \\text{sen}\\, 150^\\circ)$. Como $150^\\circ = 180^\\circ - 30^\\circ$, $\\cos 150^\\circ = -\\cos 30^\\circ = -\\frac{\\sqrt{3}}{2}$.',
      en: 'On the circle of radius $1$, $P = (\\cos 150^\\circ, \\sin 150^\\circ)$. Since $150^\\circ = 180^\\circ - 30^\\circ$, $\\cos 150^\\circ = -\\cos 30^\\circ = -\\frac{\\sqrt{3}}{2}$.',
    },
    check: 'Con la línea punteada se forma un triángulo rectángulo con ángulo de 30° en O e hipotenusa 1: el cateto horizontal mide √3/2, hacia la izquierda, así que x = −√3/2 ≈ −0,87.',
  }),

  s5(42, 'geometry', 'medium', {
    question: {
      es: 'En el triángulo de la figura, dos lados miden $5$ y $8$ y el ángulo entre ellos mide $60^\\circ$. ¿Cuánto mide el tercer lado?',
      en: 'In the triangle in the figure, two sides are $5$ and $8$ and the angle between them is $60^\\circ$. How long is the third side?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-042.svg',
      alt: { es: 'Un triángulo con dos lados de 5 y 8 y un ángulo de 60° entre ellos; el tercer lado tiene un signo de interrogación.', en: 'A triangle with two sides of 5 and 8 and a 60° angle between them; the third side has a question mark.' },
    },
    options: same(['$\\sqrt{29}$', '$6$', '$\\sqrt{43}$', '$7$', '$\\sqrt{89}$']),
    correctAnswer: 'D',
    hint: {
      es: 'Usa el teorema del coseno: $c^2 = a^2 + b^2 - 2ab \\cos C$.',
      en: 'Use the law of cosines: $c^2 = a^2 + b^2 - 2ab \\cos C$.',
    },
    explanation: {
      es: '$c^2 = 5^2 + 8^2 - 2 \\cdot 5 \\cdot 8 \\cdot \\cos 60^\\circ = 25 + 64 - 40 = 49$, así que $c = 7$.',
      en: '$c^2 = 5^2 + 8^2 - 2 \\cdot 5 \\cdot 8 \\cdot \\cos 60^\\circ = 25 + 64 - 40 = 49$, so $c = 7$.',
    },
    check: 'Sin la fórmula: la altura desde el vértice de arriba cae a 5 · cos 60° = 2,5 del ángulo y mide 5 · sen 60° = 5√3/2. El tercer lado es √((8 − 2,5)² + 75/4) = √(30,25 + 18,75) = √49 = 7.',
  }),

  s5(43, 'geometry', 'hard', {
    question: {
      es: 'Las dos circunferencias de la figura tienen radio $4$, y cada una pasa por el centro de la otra. ¿Cuál es el área de la región común sombreada?',
      en: 'Both circles in the figure have radius $4$, and each passes through the center of the other. What is the area of the shaded shared region?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-043.svg',
      alt: { es: 'Dos circunferencias de radio 4; cada una pasa por el centro de la otra. La región común, con forma de lente, está sombreada.', en: 'Two circles of radius 4; each passes through the center of the other. The shared lens-shaped region is shaded.' },
    },
    options: same(['$\\frac{32\\pi}{3} - 8\\sqrt{3}$', '$\\frac{16\\pi}{3} - 4\\sqrt{3}$', '$8\\pi - 8\\sqrt{3}$', '$\\frac{32\\pi}{3} - 4\\sqrt{3}$', '$\\frac{16\\pi}{3}$']),
    correctAnswer: 'A',
    hint: {
      es: 'Los dos centros y un punto de corte forman un triángulo equilátero. La lente son dos segmentos circulares de $120^\\circ$.',
      en: 'The two centers and an intersection point form an equilateral triangle. The lens is two $120^\\circ$ circular segments.',
    },
    explanation: {
      es: 'Los centros y los dos puntos de corte forman dos triángulos equiláteros de lado $4$, así que cada circunferencia ve la cuerda común con un ángulo de $120^\\circ$. Cada mitad de la lente es un sector de $120^\\circ$ menos un triángulo de lados $4$, $4$ y ángulo $120^\\circ$: $\\frac{16\\pi}{3} - \\frac{1}{2} \\cdot 16 \\cdot \\text{sen}\\, 120^\\circ = \\frac{16\\pi}{3} - 4\\sqrt{3}$. La lente mide el doble: $\\frac{32\\pi}{3} - 8\\sqrt{3}$.',
      en: 'The centers and the two intersection points form two equilateral triangles with side $4$, so each circle sees the common chord at a $120^\\circ$ angle. Each half of the lens is a $120^\\circ$ sector minus a triangle with sides $4$, $4$ and a $120^\\circ$ angle: $\\frac{16\\pi}{3} - \\frac{1}{2} \\cdot 16 \\cdot \\sin 120^\\circ = \\frac{16\\pi}{3} - 4\\sqrt{3}$. The lens is twice that: $\\frac{32\\pi}{3} - 8\\sqrt{3}$.',
    },
    check: 'En números da unos 19,65; lo comparé con una integración numérica de la región común en código y coincide. Es menos de la mitad del círculo (unos 50,3), como se ve en la figura.',
  }),

  s5(44, 'geometry', 'hard', {
    question: {
      es: 'El cubo de la figura tiene arista $2$. El triángulo sombreado une los tres vértices vecinos a una esquina, y sus lados son diagonales de las caras. ¿Cuál es su área?',
      en: 'The cube in the figure has edge $2$. The shaded triangle joins the three vertices next to one corner, and its sides are face diagonals. What is its area?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-044.svg',
      alt: { es: 'Un cubo de arista 2. En una esquina, los tres vértices vecinos a ella están unidos formando un triángulo sombreado, cuyos lados son diagonales de las caras.', en: 'A cube with edge 2. At one corner, the three vertices next to it are joined into a shaded triangle whose sides are face diagonals.' },
    },
    options: same(['$\\sqrt{2}$', '$\\sqrt{3}$', '$2$', '$2\\sqrt{2}$', '$2\\sqrt{3}$']),
    correctAnswer: 'E',
    hint: {
      es: 'Los tres lados son diagonales de caras iguales: el triángulo es equilátero.',
      en: 'The three sides are diagonals of equal faces: the triangle is equilateral.',
    },
    explanation: {
      es: 'Cada lado es la diagonal de un cuadrado de lado $2$: mide $2\\sqrt{2}$. Un triángulo equilátero de lado $\\ell$ tiene área $\\frac{\\sqrt{3}}{4}\\ell^2 = \\frac{\\sqrt{3}}{4} \\cdot 8 = 2\\sqrt{3}$.',
      en: 'Each side is the diagonal of a square with side $2$: it is $2\\sqrt{2}$. An equilateral triangle with side $\\ell$ has area $\\frac{\\sqrt{3}}{4}\\ell^2 = \\frac{\\sqrt{3}}{4} \\cdot 8 = 2\\sqrt{3}$.',
    },
    check: 'Con vectores: vértices (2, 0, 0), (0, 2, 0) y (0, 0, 2); el producto vectorial de dos lados es (4, 4, 4), de longitud 4√3, y el área es la mitad: 2√3.',
  }),

  s5(45, 'geometry', 'hard', {
    question: {
      es: 'En la semicircunferencia de radio $5$ de la figura hay un cuadrado con un lado sobre el diámetro y los otros dos vértices sobre el arco. ¿Cuál es el área del cuadrado?',
      en: 'In the semicircle of radius $5$ in the figure there is a square with one side on the diameter and the other two vertices on the arc. What is the area of the square?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-045.svg',
      alt: { es: 'Una semicircunferencia de radio 5 con un cuadrado dentro: un lado del cuadrado está sobre el diámetro y los dos vértices de arriba tocan el arco. El cuadrado está sombreado.', en: 'A semicircle of radius 5 with a square inside: one side of the square lies on the diameter and the two top vertices touch the arc. The square is shaded.' },
    },
    options: same(['$16$', '$18$', '$20$', '$24$', '$25$']),
    correctAnswer: 'C',
    hint: {
      es: 'Por simetría, el centro de la semicircunferencia es el punto medio del lado de abajo del cuadrado.',
      en: 'By symmetry, the center of the semicircle is the midpoint of the bottom side of the square.',
    },
    explanation: {
      es: 'Si el lado es $s$, un vértice de arriba está a $\\frac{s}{2}$ del centro en horizontal y a $s$ en vertical, y a distancia $5$ del centro: $\\frac{s^2}{4} + s^2 = 25$, así que $\\frac{5s^2}{4} = 25$ y el área es $s^2 = 20$.',
      en: 'If the side is $s$, a top vertex is $\\frac{s}{2}$ from the center horizontally and $s$ vertically, at distance $5$ from the center: $\\frac{s^2}{4} + s^2 = 25$, so $\\frac{5s^2}{4} = 25$ and the area is $s^2 = 20$.',
    },
    check: 'Con s = √20 ≈ 4,47: el vértice (2,236; 4,472) está a √(5 + 20) = 5 del centro. Un cuadrado de área 25 (lado 5) ya se saldría: su vértice estaría a √(6,25 + 25) > 5.',
  }),

  s5(46, 'geometry', 'easy', {
    question: {
      es: '¿Cuál es el volumen del cilindro de la figura?',
      en: 'What is the volume of the cylinder in the figure?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-046.svg',
      alt: { es: 'Un cilindro de radio 3 cm y altura 4 cm.', en: 'A cylinder with radius 3 cm and height 4 cm.' },
    },
    options: same(['$36\\pi$ cm³', '$48\\pi$ cm³', '$72\\pi$ cm³', '$96\\pi$ cm³', '$144\\pi$ cm³']),
    correctAnswer: 'A',
    hint: {
      es: 'Volumen = área de la base × altura.',
      en: 'Volume = base area × height.',
    },
    explanation: {
      es: 'La base es un círculo de radio $3$: $9\\pi$ cm². Por la altura de $4$ cm, el volumen es $36\\pi$ cm³.',
      en: 'The base is a circle of radius $3$: $9\\pi$ cm². Times the height of $4$ cm, the volume is $36\\pi$ cm³.',
    },
    check: 'Con la fórmula V = πr²h: π · 9 · 4 = 36π ≈ 113 cm³. Las opciones 72π y 144π salen de usar el diámetro en lugar del radio.',
  }),

  s5(47, 'algebra', 'easy', {
    question: {
      es: 'La curva de la figura es la gráfica de $y = a \\cdot b^x$, y pasa por $(0, 3)$ y $(1, 6)$. ¿Cuánto vale $y$ cuando $x = 3$?',
      en: 'The curve in the figure is the graph of $y = a \\cdot b^x$, and it goes through $(0, 3)$ and $(1, 6)$. What is $y$ when $x = 3$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-047.svg',
      alt: { es: 'La gráfica de una función exponencial y = a · b^x que pasa por los puntos marcados (0, 3) y (1, 6).', en: 'The graph of an exponential function y = a · b^x through the marked points (0, 3) and (1, 6).' },
    },
    options: same(['$12$', '$18$', '$21$', '$24$', '$27$']),
    correctAnswer: 'D',
    hint: {
      es: 'En $x = 0$ se lee $a$; al pasar de $x = 0$ a $x = 1$, $y$ se multiplica por $b$.',
      en: 'At $x = 0$ you read $a$; going from $x = 0$ to $x = 1$, $y$ is multiplied by $b$.',
    },
    explanation: {
      es: '$a = 3$ y $b = \\frac{6}{3} = 2$, así que $y = 3 \\cdot 2^x$ y en $x = 3$: $3 \\cdot 8 = 24$.',
      en: '$a = 3$ and $b = \\frac{6}{3} = 2$, so $y = 3 \\cdot 2^x$ and at $x = 3$: $3 \\cdot 8 = 24$.',
    },
    check: 'Duplicando paso a paso desde (1, 6): (2, 12) y (3, 24). La opción 12 es la de una recta (sumar 3 cada vez da 12).',
  }),

  s5(48, 'algebra', 'medium', {
    question: {
      es: 'La figura muestra las gráficas de $y = |x - 2| - 1$ y de $y = 2$. ¿Cuánto suman las soluciones de la ecuación $|x - 2| - 1 = 2$?',
      en: 'The figure shows the graphs of $y = |x - 2| - 1$ and $y = 2$. What is the sum of the solutions of the equation $|x - 2| - 1 = 2$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-048.svg',
      alt: { es: 'Las gráficas de y = |x − 2| − 1 (una V con vértice en (2, −1)) y de la recta horizontal y = 2, en un plano cartesiano.', en: 'The graphs of y = |x − 2| − 1 (a V with vertex at (2, −1)) and of the horizontal line y = 2, on a coordinate plane.' },
    },
    options: same(['$0$', '$1$', '$2$', '$3$', '$4$']),
    correctAnswer: 'E',
    hint: {
      es: 'Las soluciones son las $x$ de los puntos donde se cortan las dos gráficas.',
      en: 'The solutions are the $x$-values where the two graphs meet.',
    },
    explanation: {
      es: '$|x - 2| = 3$ da $x - 2 = 3$ o $x - 2 = -3$, o sea $x = 5$ o $x = -1$. Suman $4$.',
      en: '$|x - 2| = 3$ gives $x - 2 = 3$ or $x - 2 = -3$, so $x = 5$ or $x = -1$. They add up to $4$.',
    },
    check: 'Por simetría: la V es simétrica respecto de x = 2, así que los dos cortes están a la misma distancia de 2 y su promedio es 2; la suma es 4.',
  }),

  s5(49, 'algebra', 'hard', {
    question: {
      es: 'La figura muestra la gráfica de un polinomio $P$ de grado $3$, que corta al eje $x$ en $-2$, $1$ y $3$, y al eje $y$ en $6$. ¿Cuánto vale $P(4)$?',
      en: 'The figure shows the graph of a degree-$3$ polynomial $P$, which crosses the $x$-axis at $-2$, $1$ and $3$, and the $y$-axis at $6$. What is $P(4)$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-049.svg',
      alt: { es: 'La gráfica de un polinomio de grado 3 que corta al eje x en −2, 1 y 3, y al eje y en 6.', en: 'The graph of a degree-3 polynomial that crosses the x-axis at −2, 1 and 3, and the y-axis at 6.' },
    },
    options: same(['$12$', '$18$', '$24$', '$30$', '$36$']),
    correctAnswer: 'B',
    hint: {
      es: 'Escribe $P(x) = a(x + 2)(x - 1)(x - 3)$ y usa $P(0) = 6$.',
      en: 'Write $P(x) = a(x + 2)(x - 1)(x - 3)$ and use $P(0) = 6$.',
    },
    explanation: {
      es: 'Con esas raíces, $P(x) = a(x + 2)(x - 1)(x - 3)$. Entonces $P(0) = a \\cdot 2 \\cdot (-1) \\cdot (-3) = 6a = 6$, así que $a = 1$. Y $P(4) = 6 \\cdot 3 \\cdot 1 = 18$.',
      en: 'With those roots, $P(x) = a(x + 2)(x - 1)(x - 3)$. Then $P(0) = a \\cdot 2 \\cdot (-1) \\cdot (-3) = 6a = 6$, so $a = 1$. And $P(4) = 6 \\cdot 3 \\cdot 1 = 18$.',
    },
    check: 'Desarrollado: P(x) = x³ − 2x² − 5x + 6. Comprobé P(−2) = P(1) = P(3) = 0, P(0) = 6 y P(4) = 64 − 32 − 20 + 6 = 18.',
  }),

  s5(50, 'algebra', 'medium', {
    question: {
      es: 'La recta de la figura pasa por $(-1, 5)$ y $(3, -3)$. ¿En qué valor de $x$ corta al eje $x$?',
      en: 'The line in the figure goes through $(-1, 5)$ and $(3, -3)$. At what value of $x$ does it cross the $x$-axis?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-050.svg',
      alt: { es: 'Una recta que pasa por los puntos marcados (−1, 5) y (3, −3), en un plano cartesiano.', en: 'A line through the marked points (−1, 5) and (3, −3), on a coordinate plane.' },
    },
    options: {
      es: ['$1$', '$1{,}25$', '$1{,}5$', '$2$', '$3$'],
      en: ['$1$', '$1.25$', '$1.5$', '$2$', '$3$'],
    },
    correctAnswer: 'C',
    hint: {
      es: 'Calcula la pendiente y luego busca dónde $y = 0$.',
      en: 'Find the slope, then look for where $y = 0$.',
    },
    explanation: {
      es: 'La pendiente es $\\frac{-3 - 5}{3 - (-1)} = -2$. Desde $(-1, 5)$, la recta es $y = 5 - 2(x + 1) = 3 - 2x$, que vale $0$ en $x = 1{,}5$.',
      en: 'The slope is $\\frac{-3 - 5}{3 - (-1)} = -2$. From $(-1, 5)$, the line is $y = 5 - 2(x + 1) = 3 - 2x$, which is $0$ at $x = 1.5$.',
    },
    check: 'Por proporción: de y = 5 a y = −3 hay 8 unidades y x avanza 4; para bajar de 5 a 0 (5 unidades) avanza 4 · 5/8 = 2,5, desde −1 hasta 1,5.',
  }),

  s5(51, 'numbers', 'easy', {
    question: {
      es: 'En la pirámide de la figura, cada ladrillo lleva el producto de los dos ladrillos que tiene debajo. ¿Qué número va arriba?',
      en: 'In the pyramid in the figure, each brick holds the product of the two bricks right below it. Which number goes on top?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-051.svg',
      alt: { es: 'Una pirámide de tres filas de ladrillos. Abajo: 2, 4 y 8; la fila del medio está vacía; el ladrillo de arriba tiene un signo de interrogación.', en: 'A three-row brick pyramid. Bottom: 2, 4 and 8; the middle row is empty; the top brick has a question mark.' },
    },
    options: same(['$32$', '$64$', '$128$', '$192$', '$256$']),
    correctAnswer: 'E',
    hint: {
      es: 'Escribe $2$, $4$ y $8$ como potencias de $2$: los exponentes se suman.',
      en: 'Write $2$, $4$ and $8$ as powers of $2$: the exponents add up.',
    },
    explanation: {
      es: 'La fila del medio es $2 \\cdot 4 = 8$ y $4 \\cdot 8 = 32$. Arriba: $8 \\cdot 32 = 256$.',
      en: 'The middle row is $2 \\cdot 4 = 8$ and $4 \\cdot 8 = 32$. On top: $8 \\cdot 32 = 256$.',
    },
    check: 'Con exponentes: abajo 2¹, 2², 2³; en el medio 2³ y 2⁵; arriba 2⁸ = 256.',
  }),

  s5(52, 'numbers', 'medium', {
    question: {
      es: 'El piso rectangular de la figura, de $120$ cm por $84$ cm, se cubre con baldosas cuadradas iguales, sin cortar ninguna y sin que sobre espacio. Si las baldosas son lo más grandes posible, ¿cuántas se usan?',
      en: 'The rectangular floor in the figure, $120$ cm by $84$ cm, is covered with equal square tiles, without cutting any and leaving no gaps. If the tiles are as large as possible, how many are used?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-052.svg',
      alt: { es: 'Un rectángulo de 120 cm por 84 cm; en una esquina hay un cuadrado punteado que representa una baldosa.', en: 'A 120 cm by 84 cm rectangle; in one corner there is a dashed square standing for a tile.' },
    },
    options: same(['$35$', '$70$', '$84$', '$120$', '$140$']),
    correctAnswer: 'B',
    hint: {
      es: 'El lado de la baldosa debe dividir a $120$ y a $84$.',
      en: 'The side of the tile must divide both $120$ and $84$.',
    },
    explanation: {
      es: 'El lado más grande posible es $\\text{mcd}(120, 84) = 12$ cm. Caben $120 \\div 12 = 10$ baldosas a lo largo y $84 \\div 12 = 7$ a lo ancho: $70$ baldosas.',
      en: 'The largest possible side is $\\gcd(120, 84) = 12$ cm. $120 \\div 12 = 10$ tiles fit along and $84 \\div 12 = 7$ across: $70$ tiles.',
    },
    check: 'Por áreas: 120 · 84 = 10080 cm², y cada baldosa de 12 cm tiene 144 cm²; 10080 / 144 = 70.',
  }),

  s5(53, 'numbers', 'hard', {
    question: {
      es: 'Las seis lámparas de la figura muestran un número en binario: cada lámpara encendida vale lo que dice debajo, y el número es la suma de las encendidas. Si al número se le suma $19$ y se muestra el resultado, ¿cuántas lámparas quedan encendidas?',
      en: 'The six lamps in the figure show a number in binary: each lamp that is on is worth the value under it, and the number is the sum of the lamps that are on. If $19$ is added to the number and the result is shown, how many lamps are on?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-053.svg',
      alt: { es: 'Seis lámparas en fila: de izquierda a derecha, encendida, apagada, encendida, encendida, apagada, encendida.', en: 'Six lamps in a row: from left to right, on, off, on, on, off, on.' },
    },
    options: same(['$1$', '$2$', '$3$', '$4$', '$5$']),
    correctAnswer: 'A',
    hint: {
      es: 'Primero lee el número: suma los valores de las lámparas encendidas.',
      en: 'First read the number: add the values of the lamps that are on.',
    },
    explanation: {
      es: 'Están encendidas las de $32$, $8$, $4$ y $1$: el número es $45$. Al sumar $19$ queda $64$, que en binario es $1000000$: una sola lámpara encendida (y hace falta una séptima lámpara, la de $64$).',
      en: 'The lamps for $32$, $8$, $4$ and $1$ are on: the number is $45$. Adding $19$ gives $64$, which in binary is $1000000$: a single lamp on (and a seventh lamp, worth $64$, is needed).',
    },
    check: 'En código: 45 + 19 = 64 y 64.toString(2) = "1000000", con un solo 1. Las seis lámparas de la figura solo llegan hasta 63, por eso hace falta la séptima.',
  }),

  s5(54, 'numbers', 'medium', {
    question: {
      es: 'El diagrama muestra las notas de $10$ estudiantes (cada punto es un estudiante). Si se quitan la nota más alta y la más baja, ¿cuál es el promedio de las demás?',
      en: 'The diagram shows the scores of $10$ students (each dot is a student). If the highest and the lowest scores are removed, what is the average of the rest?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-054.svg',
      alt: { es: 'Un diagrama de puntos de 10 notas sobre una recta del 4 al 10: un punto en 4, dos en 5, tres en 6, dos en 7, uno en 8 y uno en 10.', en: 'A dot plot of 10 scores on a line from 4 to 10: one dot at 4, two at 5, three at 6, two at 7, one at 8 and one at 10.' },
    },
    options: {
      es: ['$5{,}75$', '$6$', '$6{,}2$', '$6{,}25$', '$6{,}4$'],
      en: ['$5.75$', '$6$', '$6.2$', '$6.25$', '$6.4$'],
    },
    correctAnswer: 'D',
    hint: {
      es: 'Quedan $8$ notas. Suma todas y resta la más alta y la más baja.',
      en: '$8$ scores are left. Add them all and subtract the highest and the lowest.',
    },
    explanation: {
      es: 'Las $10$ notas suman $4 + 5 \\cdot 2 + 6 \\cdot 3 + 7 \\cdot 2 + 8 + 10 = 64$. Sin el $4$ y el $10$ quedan $50$ en $8$ notas: el promedio es $\\frac{50}{8} = 6{,}25$.',
      en: 'The $10$ scores add up to $4 + 5 \\cdot 2 + 6 \\cdot 3 + 7 \\cdot 2 + 8 + 10 = 64$. Without the $4$ and the $10$, $50$ is left over $8$ scores: the average is $\\frac{50}{8} = 6.25$.',
    },
    check: 'Comparando con 6: las ocho notas que quedan (5, 5, 6, 6, 6, 7, 7, 8) se apartan −1, −1, 0, 0, 0, +1, +1, +2; suman +2, así que el promedio es 6 + 2/8 = 6,25.',
  }),

  s5(55, 'counting', 'easy', {
    question: {
      es: 'La tabla muestra todas las sumas posibles al lanzar dos dados. ¿Cuál es la probabilidad de que la suma sea $10$ o más?',
      en: 'The table shows every possible sum when two dice are rolled. What is the probability that the sum is $10$ or more?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-055.svg',
      alt: { es: 'Una tabla de 6 por 6 con las sumas de dos dados: las filas son el primer dado (1 a 6), las columnas el segundo (1 a 6), y cada casilla tiene la suma.', en: 'A 6 by 6 table of the sums of two dice: rows are the first die (1 to 6), columns the second (1 to 6), and each square holds the sum.' },
    },
    options: same(['$\\frac{1}{12}$', '$\\frac{1}{9}$', '$\\frac{1}{6}$', '$\\frac{1}{4}$', '$\\frac{1}{3}$']),
    correctAnswer: 'C',
    hint: {
      es: 'Las $36$ casillas son igual de probables. Cuenta las que tienen $10$, $11$ o $12$.',
      en: 'The $36$ squares are equally likely. Count those with $10$, $11$ or $12$.',
    },
    explanation: {
      es: 'Hay $3$ casillas con $10$, $2$ con $11$ y $1$ con $12$: $6$ de $36$. La probabilidad es $\\frac{6}{36} = \\frac{1}{6}$.',
      en: 'There are $3$ squares with $10$, $2$ with $11$ and $1$ with $12$: $6$ of $36$. The probability is $\\frac{6}{36} = \\frac{1}{6}$.',
    },
    check: 'Listadas: (4, 6), (5, 5), (6, 4), (5, 6), (6, 5), (6, 6). En código, 6 de las 36 parejas suman 10 o más.',
  }),

  s5(56, 'counting', 'medium', {
    question: {
      es: 'Una hormiga camina por las aristas del cubo de la figura, desde el vértice $A$ hasta el vértice opuesto $B$, recorriendo solo $3$ aristas. ¿Cuántos caminos distintos puede seguir?',
      en: 'An ant walks along the edges of the cube in the figure, from vertex $A$ to the opposite vertex $B$, using only $3$ edges. How many different routes can it take?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-056.svg',
      alt: { es: 'Un cubo con dos vértices opuestos marcados: A abajo a la izquierda en la cara de adelante y B arriba a la derecha en la cara de atrás, en los extremos de una diagonal del cubo.', en: 'A cube with two opposite vertices marked: A at the bottom left of the front face and B at the top right of the back face, at the ends of a diagonal of the cube.' },
    },
    options: same(['$3$', '$6$', '$8$', '$9$', '$12$']),
    correctAnswer: 'B',
    hint: {
      es: 'Cada camino usa una arista de cada dirección: ancho, alto y fondo.',
      en: 'Each route uses one edge in each direction: width, height and depth.',
    },
    explanation: {
      es: 'Para llegar en $3$ aristas hay que avanzar una vez a lo ancho, una a lo alto y una hacia el fondo, en cualquier orden: $3 \\cdot 2 \\cdot 1 = 6$ caminos.',
      en: 'To arrive in $3$ edges the ant must move once across, once up and once back, in any order: $3 \\cdot 2 \\cdot 1 = 6$ routes.',
    },
    check: 'Contando por pasos: desde A hay 3 aristas para empezar; desde cada vecino, 2 que acercan a B; y luego 1. En código, recorriendo el grafo del cubo, salen 6 caminos de longitud 3.',
  }),

  s5(57, 'counting', 'hard', {
    question: {
      es: 'En el hexágono convexo de la figura se trazaron todas las diagonales, y nunca pasan tres por un mismo punto. ¿En cuántos puntos se cortan las diagonales dentro del hexágono?',
      en: 'In the convex hexagon in the figure all the diagonals have been drawn, and no three of them pass through the same point. At how many points do the diagonals cross inside the hexagon?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-057.svg',
      alt: { es: 'Un hexágono convexo irregular con todas sus diagonales trazadas.', en: 'An irregular convex hexagon with all its diagonals drawn.' },
    },
    options: same(['$9$', '$12$', '$13$', '$15$', '$20$']),
    correctAnswer: 'D',
    hint: {
      es: 'Cada cruce lo forman las dos diagonales de un cuadrilátero con vértices en el hexágono.',
      en: 'Each crossing comes from the two diagonals of a quadrilateral with vertices on the hexagon.',
    },
    explanation: {
      es: 'Elegir $4$ vértices del hexágono da un cuadrilátero convexo cuyas dos diagonales se cortan una vez dentro; y cada cruce viene de exactamente una elección así. Hay $\\binom{6}{4} = 15$ maneras de elegir $4$ vértices: $15$ cruces.',
      en: 'Choosing $4$ vertices of the hexagon gives a convex quadrilateral whose two diagonals cross once inside; and each crossing comes from exactly one such choice. There are $\\binom{6}{4} = 15$ ways to choose $4$ vertices: $15$ crossings.',
    },
    check: 'En código, con las coordenadas del hexágono de la figura, calculé los cortes de las 9 diagonales dos a dos: hay 15 puntos de corte interiores, todos distintos.',
  }),

  s5(58, 'logic', 'easy', {
    question: {
      es: 'Las cinco ruedas de la figura están engranadas en fila. Si la primera gira en el sentido de las agujas del reloj, ¿cómo gira la quinta?',
      en: 'The five gears in the figure mesh in a row. If the first one turns clockwise, how does the fifth one turn?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-058.svg',
      alt: { es: 'Cinco ruedas dentadas en fila, cada una engranada con la siguiente; la primera, a la izquierda, gira en el sentido de las agujas del reloj (flecha).', en: 'Five gears in a row, each meshing with the next; the first one, on the left, turns clockwise (arrow).' },
    },
    options: {
      es: ['En el sentido de las agujas del reloj', 'En sentido contrario a las agujas del reloj', 'No gira', 'Depende del tamaño de las ruedas', 'No se puede saber'],
      en: ['Clockwise', 'Counterclockwise', 'It does not turn', 'It depends on the size of the gears', 'It cannot be known'],
    },
    correctAnswer: 'A',
    hint: {
      es: 'Dos ruedas engranadas giran en sentidos opuestos.',
      en: 'Two meshing gears turn in opposite directions.',
    },
    explanation: {
      es: 'Cada rueda gira al revés que la anterior: la $1$, la $3$ y la $5$ giran igual que la primera, en el sentido de las agujas del reloj; la $2$ y la $4$, al revés.',
      en: 'Each gear turns opposite to the one before: gears $1$, $3$ and $5$ turn like the first, clockwise; gears $2$ and $4$ the other way.',
    },
    check: 'Por paridad: entre la primera y la quinta hay 4 engranajes de contacto, un número par de cambios de sentido, así que la quinta gira igual que la primera.',
  }),

  s5(59, 'logic', 'hard', {
    question: {
      es: 'Hay que completar la cuadrícula con los números del $1$ al $4$, sin repetir en ninguna fila ni columna. Los signos $<$ y $>$ entre dos casillas vecinas dicen cuál es mayor (la punta señala la menor). ¿Qué número va en la casilla marcada?',
      en: 'The grid must be filled with the numbers $1$ to $4$, with no repeats in any row or column. The $<$ and $>$ signs between two neighboring squares tell which is greater (the point faces the smaller one). Which number goes in the marked square?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-059.svg',
      alt: { es: 'Una cuadrícula de 4 por 4. La esquina de arriba a la derecha tiene un 2. Hay tres signos de desigualdad: en la columna 3, la casilla de la fila 3 es mayor que la de la fila 4; en la fila 4, la casilla de la columna 2 es menor que la de la columna 3, y la de la columna 3 es mayor que la de la columna 4. La esquina de arriba a la izquierda está sombreada con un signo de interrogación.', en: 'A 4 by 4 grid. The top-right corner has a 2. There are three inequality signs: in column 3, the square in row 3 is greater than the one in row 4; in row 4, the square in column 2 is less than the one in column 3, and the one in column 3 is greater than the one in column 4. The top-left corner is shaded with a question mark.' },
    },
    options: {
      es: ['$1$', '$2$', '$3$', '$4$', 'No se puede saber'],
      en: ['$1$', '$2$', '$3$', '$4$', 'It cannot be known'],
    },
    correctAnswer: 'C',
    hint: {
      es: 'Mira la casilla de la fila $4$, columna $3$: es mayor que sus dos vecinas de la fila y menor que la de arriba.',
      en: 'Look at the square in row $4$, column $3$: it is greater than both neighbors in its row and smaller than the one above.',
    },
    explanation: {
      es: 'La casilla de la fila $4$, columna $3$ es mayor que dos casillas y menor que otra, así que no puede ser $1$, $2$ ni $4$: es $3$, y la de arriba (fila $3$) es $4$. En la fila $4$, las vecinas del $3$ son menores, o sea $1$ y $2$, así que la columna $1$ de esa fila es $4$. En la columna $3$ ya están el $4$ y el $3$, así que las filas $1$ y $2$ llevan $1$ y $2$; la fila $1$ ya tiene el $2$ (columna $4$), así que su columna $3$ es $1$. A la fila $1$ le faltan el $3$ y el $4$ para las columnas $1$ y $2$, y la columna $1$ ya tiene un $4$ abajo: la casilla marcada es $3$.',
      en: 'The square in row $4$, column $3$ is greater than two squares and smaller than another, so it cannot be $1$, $2$ or $4$: it is $3$, and the one above it (row $3$) is $4$. In row $4$, the neighbors of the $3$ are smaller, that is $1$ and $2$, so column $1$ of that row is $4$. Column $3$ already has $4$ and $3$, so rows $1$ and $2$ get $1$ and $2$; row $1$ already has a $2$ (column $4$), so its column $3$ is $1$. Row $1$ is missing $3$ and $4$ for columns $1$ and $2$, and column $1$ already has a $4$ at the bottom: the marked square is $3$.',
    },
    check: 'Probé en código los 576 cuadrados latinos de 4 por 4: solo uno cumple el 2 dado y los tres signos (3412 / 1324 / 2143 / 4231), y su esquina de arriba a la izquierda es 3.',
  }),

  s5(60, 'patterns', 'medium', {
    question: {
      es: 'La figura muestra las cinco primeras filas del triángulo de Pascal, donde cada número es la suma de los dos que tiene encima. ¿Cuánto suman los números de la fila $11$?',
      en: 'The figure shows the first five rows of Pascal’s triangle, where each number is the sum of the two above it. What is the sum of the numbers in row $11$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s5-060.svg',
      alt: { es: 'Las cinco primeras filas del triángulo de Pascal: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1. Cada número es la suma de los dos que tiene encima.', en: 'The first five rows of Pascal’s triangle: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1. Each number is the sum of the two above it.' },
    },
    options: same(['$100$', '$512$', '$1000$', '$1023$', '$1024$']),
    correctAnswer: 'E',
    hint: {
      es: 'Suma las filas que ves: $1, 2, 4, 8, 16, \\dots$',
      en: 'Add up the rows you can see: $1, 2, 4, 8, 16, \\dots$',
    },
    explanation: {
      es: 'Cada número de una fila se usa dos veces para formar la siguiente, así que la suma se duplica en cada fila: la fila $n$ suma $2^{n - 1}$. La fila $11$ suma $2^{10} = 1024$.',
      en: 'Each number in a row is used twice to build the next, so the sum doubles from row to row: row $n$ adds up to $2^{n - 1}$. Row $11$ adds up to $2^{10} = 1024$.',
    },
    check: 'Construí en código las 11 primeras filas del triángulo: la última es 1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1, que suma 1024.',
  }),
];
