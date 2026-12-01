// Olimpiada · 2.º año de secundaria (PLAN F4-2). Original problems: written from
// scratch for this bank, each solved by hand (explanation) and a second time
// independently (check). Format: ./schema.js.
//
// Batch 3/8 (25): numbers 6, logic 5, geometry 5, counting 4, patterns 3, algebra 2;
// 9 easy, 8 medium, 8 hard. Batch 4/8 (15): numbers 4, logic 3, geometry 3, counting 2,
// algebra 2, patterns 1; 5 per level. Grade complete: 40. Figures: scripts/olimpiada/secondary-figures.mjs.
// Part 2 (41-60, 2026-11-13, the year grows to 60): problems where the figure is the data;
// numbers 5, logic 4, geometry 4, counting 3, patterns 2, algebra 2; 6 easy, 7 medium, 7 hard.

const s2 = (n, topic, difficulty, body) => ({
  id: `ol-s2-${String(n).padStart(3, '0')}`,
  stage: 'secondary',
  grade: 2,
  topic,
  difficulty,
  ...body,
  source: 'original',
});

const same = (list) => ({ es: list, en: list });

export const S2_PROBLEMS = [
  s2(1, 'numbers', 'easy', {
    question: {
      es: '¿Cuánto vale la siguiente suma?\n$\\dfrac{1}{2} + \\dfrac{1}{3} + \\dfrac{1}{6}$',
      en: 'What is the value of the following sum?\n$\\dfrac{1}{2} + \\dfrac{1}{3} + \\dfrac{1}{6}$',
    },
    options: same(['$\\dfrac{3}{11}$', '$\\dfrac{1}{2}$', '$\\dfrac{5}{6}$', '$1$', '$\\dfrac{7}{6}$']),
    correctAnswer: 'D',
    hint: {
      es: 'Escribe las tres fracciones con denominador $6$.',
      en: 'Write all three fractions with denominator $6$.',
    },
    explanation: {
      es: '$\\dfrac{3}{6} + \\dfrac{2}{6} + \\dfrac{1}{6} = \\dfrac{6}{6} = 1$. La opción $\\dfrac{3}{11}$ sale de sumar numeradores y denominadores, que no se hace.',
      en: '$\\dfrac{3}{6} + \\dfrac{2}{6} + \\dfrac{1}{6} = \\dfrac{6}{6} = 1$. The choice $\\dfrac{3}{11}$ comes from adding numerators and denominators, which is not how fractions add.',
    },
    check: 'Sumé las fracciones con números exactos en código: 1.',
  }),

  s2(2, 'numbers', 'easy', {
    question: {
      es: '¿Cuál de estos números es primo?',
      en: 'Which of these numbers is prime?',
    },
    options: same(['$51$', '$57$', '$87$', '$91$', '$97$']),
    correctAnswer: 'E',
    hint: {
      es: 'Suma las cifras para ver si son múltiplos de $3$, y prueba también con $7$.',
      en: 'Add the digits to test for $3$, and try $7$ as well.',
    },
    explanation: {
      es: '$51 = 3 \\cdot 17$, $57 = 3 \\cdot 19$, $87 = 3 \\cdot 29$ y $91 = 7 \\cdot 13$. $97$ no es múltiplo de $2$, $3$, $5$ ni $7$, y como $10 \\cdot 10 > 97$ no hace falta probar más: es primo.',
      en: '$51 = 3 \\cdot 17$, $57 = 3 \\cdot 19$, $87 = 3 \\cdot 29$ and $91 = 7 \\cdot 13$. $97$ is not a multiple of $2$, $3$, $5$ or $7$, and since $10 \\cdot 10 > 97$ there is nothing more to test: it is prime.',
    },
    check: 'Probé divisores de 2 hasta la raíz de cada opción: solo 97 no tiene ninguno.',
  }),

  s2(3, 'numbers', 'medium', {
    question: {
      es: '¿Cuántas cifras tiene el número $2^{10} \\cdot 5^{7}$?',
      en: 'How many digits does the number $2^{10} \\cdot 5^{7}$ have?',
    },
    options: same(['$7$', '$8$', '$9$', '$10$', '$17$']),
    correctAnswer: 'B',
    hint: {
      es: 'Junta cada $5$ con un $2$: $2 \\cdot 5 = 10$.',
      en: 'Pair each $5$ with a $2$: $2 \\cdot 5 = 10$.',
    },
    explanation: {
      es: '$2^{10} \\cdot 5^{7} = 2^{3} \\cdot (2 \\cdot 5)^{7} = 8 \\cdot 10^{7} = 80\\,000\\,000$: un $8$ seguido de siete ceros, $8$ cifras.',
      en: '$2^{10} \\cdot 5^{7} = 2^{3} \\cdot (2 \\cdot 5)^{7} = 8 \\cdot 10^{7} = 80{,}000{,}000$: an $8$ followed by seven zeros, $8$ digits.',
    },
    check: 'Calculé el producto con enteros grandes y conté sus cifras: 8.',
  }),

  s2(4, 'numbers', 'hard', {
    question: {
      es: '¿Cuál es el menor entero positivo $n$ tal que $360 \\cdot n$ es un cubo perfecto (el cubo de un número entero)?',
      en: 'What is the smallest positive integer $n$ such that $360 \\cdot n$ is a perfect cube (the cube of a whole number)?',
    },
    options: same(['$15$', '$45$', '$75$', '$150$', '$225$']),
    correctAnswer: 'C',
    hint: {
      es: 'Descompón $360$ en factores primos. En un cubo, cada exponente es múltiplo de $3$.',
      en: 'Write $360$ as a product of primes. In a cube, every exponent is a multiple of $3$.',
    },
    explanation: {
      es: '$360 = 2^{3} \\cdot 3^{2} \\cdot 5$. Al $3^{2}$ le falta un $3$ y al $5$ le faltan dos $5$: $n = 3 \\cdot 5^{2} = 75$. Así $360 \\cdot 75 = 27\\,000 = 30^{3}$.',
      en: '$360 = 2^{3} \\cdot 3^{2} \\cdot 5$. The $3^{2}$ needs one more $3$ and the $5$ needs two more $5$s: $n = 3 \\cdot 5^{2} = 75$. Then $360 \\cdot 75 = 27{,}000 = 30^{3}$.',
    },
    check: 'Probé n = 1, 2, 3, … hasta que 360n fuera un cubo exacto: el primero es 75.',
  }),

  s2(5, 'numbers', 'hard', {
    question: {
      es: 'El número $30!$ es el producto $1 \\cdot 2 \\cdot 3 \\cdots 30$. ¿Con cuántos ceros termina?',
      en: 'The number $30!$ is the product $1 \\cdot 2 \\cdot 3 \\cdots 30$. How many zeros does it end with?',
    },
    options: same(['$3$', '$6$', '$7$', '$8$', '$10$']),
    correctAnswer: 'C',
    hint: {
      es: 'Cada cero final viene de un $10 = 2 \\cdot 5$, y hay muchos más doses que cincos. Cuenta los cincos, sin olvidar el $25$.',
      en: 'Each final zero comes from a $10 = 2 \\cdot 5$, and there are far more twos than fives. Count the fives, and do not forget $25$.',
    },
    explanation: {
      es: 'Los múltiplos de $5$ hasta $30$ son $5, 10, 15, 20, 25, 30$: seis, pero $25 = 5 \\cdot 5$ aporta un cinco más. Hay $7$ cincos y doses de sobra, así que $30!$ termina en $7$ ceros.',
      en: 'The multiples of $5$ up to $30$ are $5, 10, 15, 20, 25, 30$: six of them, but $25 = 5 \\cdot 5$ gives one extra five. There are $7$ fives and plenty of twos, so $30!$ ends in $7$ zeros.',
    },
    check: 'Calculé 30! con enteros grandes y conté los ceros del final: 7.',
  }),

  s2(6, 'numbers', 'hard', {
    question: {
      es: 'La suma de cinco números enteros positivos consecutivos es un cuadrado perfecto, y el número del medio es menor que $50$. ¿Cuál es el mayor valor posible del número del medio?',
      en: 'The sum of five consecutive positive integers is a perfect square, and the middle number is less than $50$. What is the largest possible value of the middle number?',
    },
    options: same(['$20$', '$25$', '$36$', '$45$', '$49$']),
    correctAnswer: 'D',
    hint: {
      es: 'Si el del medio es $m$, los cinco números suman $5m$.',
      en: 'If the middle number is $m$, the five numbers add up to $5m$.',
    },
    explanation: {
      es: 'La suma es $(m-2) + (m-1) + m + (m+1) + (m+2) = 5m$. Para que $5m$ sea un cuadrado, $m$ debe ser $5$ por un cuadrado: $5$, $20$, $45$, $80$, … El mayor menor que $50$ es $45$ (suma $225 = 15^2$).',
      en: 'The sum is $(m-2) + (m-1) + m + (m+1) + (m+2) = 5m$. For $5m$ to be a square, $m$ must be $5$ times a square: $5$, $20$, $45$, $80$, … The largest below $50$ is $45$ (sum $225 = 15^2$).',
    },
    check: 'Recorrí m de 3 a 49 comprobando si 5m es un cuadrado: valen 5, 20 y 45; el mayor es 45.',
  }),

  s2(7, 'algebra', 'easy', {
    question: {
      es: 'Si $a - b = 3$ y $a + b = 11$, ¿cuánto vale $a^2 - b^2$?',
      en: 'If $a - b = 3$ and $a + b = 11$, what is the value of $a^2 - b^2$?',
    },
    options: same(['$14$', '$24$', '$33$', '$64$', '$121$']),
    correctAnswer: 'C',
    hint: {
      es: '$a^2 - b^2 = (a - b)(a + b)$.',
      en: '$a^2 - b^2 = (a - b)(a + b)$.',
    },
    explanation: {
      es: '$a^2 - b^2 = (a - b)(a + b) = 3 \\cdot 11 = 33$. También: $a = 7$ y $b = 4$, y $49 - 16 = 33$.',
      en: '$a^2 - b^2 = (a - b)(a + b) = 3 \\cdot 11 = 33$. Or: $a = 7$ and $b = 4$, and $49 - 16 = 33$.',
    },
    check: 'Resolví el sistema (a = 7, b = 4) y calculé 49 − 16 = 33.',
  }),

  s2(8, 'algebra', 'hard', {
    question: {
      es: 'Un número de dos cifras es igual a $4$ veces la suma de sus cifras. Si se escriben sus cifras al revés, el número aumenta en $27$. ¿Cuál es el número?',
      en: 'A two-digit number equals $4$ times the sum of its digits. If its digits are written in reverse order, the number increases by $27$. What is the number?',
    },
    options: same(['$18$', '$24$', '$27$', '$36$', '$48$']),
    correctAnswer: 'D',
    hint: {
      es: 'Si las cifras son $a$ (decenas) y $b$ (unidades), el número es $10a + b$ y al revés es $10b + a$.',
      en: 'If the digits are $a$ (tens) and $b$ (units), the number is $10a + b$, and reversed it is $10b + a$.',
    },
    explanation: {
      es: '$10a + b = 4(a + b)$ da $6a = 3b$, o sea $b = 2a$. Y $(10b + a) - (10a + b) = 9(b - a) = 27$ da $b - a = 3$. Entonces $a = 3$, $b = 6$: el número es $36$ ($36 = 4 \\cdot 9$ y $63 - 36 = 27$).',
      en: '$10a + b = 4(a + b)$ gives $6a = 3b$, so $b = 2a$. And $(10b + a) - (10a + b) = 9(b - a) = 27$ gives $b - a = 3$. So $a = 3$ and $b = 6$: the number is $36$ ($36 = 4 \\cdot 9$ and $63 - 36 = 27$).',
    },
    check: 'Recorrí del 10 al 99 probando las dos condiciones: solo 36 las cumple.',
  }),

  s2(9, 'logic', 'easy', {
    question: {
      es: 'Marta es mayor que Luis, Luis es mayor que Nora, Pablo es menor que Nora y Olga es mayor que Marta. ¿Quién es el segundo de mayor edad?',
      en: 'Marta is older than Luis, Luis is older than Nora, Pablo is younger than Nora, and Olga is older than Marta. Who is the second oldest?',
    },
    options: same(['Luis', 'Marta', 'Nora', 'Olga', 'Pablo']),
    correctAnswer: 'B',
    hint: {
      es: 'Ordena a los cinco en una fila, del mayor al menor.',
      en: 'Put all five in a line, from oldest to youngest.',
    },
    explanation: {
      es: 'Del mayor al menor: Olga, Marta, Luis, Nora, Pablo. La segunda es Marta.',
      en: 'From oldest to youngest: Olga, Marta, Luis, Nora, Pablo. The second is Marta.',
    },
    check: 'Probé los 120 órdenes posibles: solo uno cumple las cuatro frases, y en él Marta es la segunda.',
  }),

  s2(10, 'logic', 'easy', {
    question: {
      es: 'En cierto año, el $1$ de marzo es lunes. ¿Qué día de la semana es el $1$ de abril de ese año? (Marzo tiene $31$ días).',
      en: 'In a certain year, March $1$ is a Monday. What day of the week is April $1$ of that year? (March has $31$ days.)',
    },
    options: {
      es: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
      en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    },
    correctAnswer: 'D',
    hint: {
      es: 'Cada $7$ días se repite el día de la semana. ¿Cuántos días pasan del $1$ de marzo al $1$ de abril?',
      en: 'The day of the week repeats every $7$ days. How many days pass from March $1$ to April $1$?',
    },
    explanation: {
      es: 'Del $1$ de marzo al $1$ de abril pasan $31$ días, y $31 = 4 \\cdot 7 + 3$. Tres días después del lunes es jueves.',
      en: 'From March $1$ to April $1$ there are $31$ days, and $31 = 4 \\cdot 7 + 3$. Three days after Monday is Thursday.',
    },
    check: 'Avancé 31 días desde el lunes, uno por uno, en un programa: jueves.',
  }),

  s2(11, 'logic', 'medium', {
    question: {
      es: 'Un caracol está al pie de un poste de $10$ m. Cada día sube $3$ m y cada noche resbala $2$ m. ¿En qué día llega por primera vez a la punta del poste?',
      en: 'A snail is at the bottom of a $10$ m pole. Each day it climbs $3$ m, and each night it slides back $2$ m. On which day does it first reach the top of the pole?',
    },
    options: {
      es: ['El día $4$', 'El día $5$', 'El día $6$', 'El día $7$', 'El día $8$'],
      en: ['Day $4$', 'Day $5$', 'Day $6$', 'Day $7$', 'Day $8$'],
    },
    correctAnswer: 'E',
    hint: {
      es: 'Cuidado: el día en que llega arriba ya no resbala.',
      en: 'Careful: on the day it reaches the top, it does not slide back.',
    },
    explanation: {
      es: 'Cada día completo (subir y resbalar) gana $1$ m. Al terminar el día $7$ (con su noche) está a $7$ m, y el día $8$ sube $3$ m y llega a $10$ m. La respuesta $10$ olvida que el último día no resbala.',
      en: 'Each full day (climb and slide) gains $1$ m. After day $7$ and its night it is at $7$ m, and on day $8$ it climbs $3$ m and reaches $10$ m. The answer $10$ forgets that it does not slide on the last day.',
    },
    check: 'Simulé día por día (sube 3, ¿llegó?, resbala 2): llega el día 8.',
  }),

  s2(12, 'logic', 'medium', {
    question: {
      es: 'En un torneo de tenis con $37$ jugadores, cada partido lo juegan dos jugadores y el que pierde queda eliminado (no hay empates). El torneo termina cuando queda un solo jugador. ¿Cuántos partidos se juegan?',
      en: 'In a tennis tournament with $37$ players, each match is played by two players and the loser is eliminated (there are no draws). The tournament ends when only one player is left. How many matches are played?',
    },
    options: same(['$36$', '$37$', '$48$', '$64$', '$72$']),
    correctAnswer: 'A',
    hint: {
      es: 'No hace falta armar el cuadro: ¿cuántos jugadores elimina cada partido?',
      en: 'There is no need to draw the bracket: how many players does each match eliminate?',
    },
    explanation: {
      es: 'Cada partido elimina exactamente a un jugador, y al final deben quedar eliminados $37 - 1 = 36$. Por eso se juegan $36$ partidos, sin importar cómo se organice el cuadro.',
      en: 'Each match eliminates exactly one player, and in the end $37 - 1 = 36$ must be eliminated. So $36$ matches are played, however the bracket is arranged.',
    },
    check: 'Simulé rondas (emparejar a todos los posibles; si sobra uno, pasa): 18 + 9 + 5 + 2 + 1 + 1 = 36.',
  }),

  s2(13, 'logic', 'hard', {
    question: {
      es: 'En un pasillo hay $100$ lámparas apagadas, numeradas del $1$ al $100$. Pasan $100$ personas, una tras otra; la persona número $k$ cambia (enciende o apaga) todas las lámparas cuyo número es múltiplo de $k$. Al final, ¿cuántas lámparas quedan encendidas?',
      en: 'A hallway has $100$ lamps, all off, numbered $1$ to $100$. Then $100$ people walk by, one after another; person number $k$ switches (on or off) every lamp whose number is a multiple of $k$. In the end, how many lamps are on?',
    },
    options: same(['$10$', '$20$', '$25$', '$50$', '$100$']),
    correctAnswer: 'A',
    hint: {
      es: 'La lámpara $n$ cambia una vez por cada divisor de $n$. ¿Qué números tienen una cantidad impar de divisores?',
      en: 'Lamp $n$ is switched once for each divisor of $n$. Which numbers have an odd number of divisors?',
    },
    explanation: {
      es: 'Una lámpara queda encendida si cambia un número impar de veces, o sea, si su número tiene una cantidad impar de divisores. Los divisores van en parejas ($d$ y $n/d$), salvo cuando $d = n/d$: solo los cuadrados perfectos tienen una cantidad impar. Del $1$ al $100$ hay $10$ cuadrados ($1, 4, \\dots, 100$).',
      en: 'A lamp ends up on if it is switched an odd number of times, that is, if its number has an odd number of divisors. Divisors come in pairs ($d$ and $n/d$) except when $d = n/d$: only perfect squares have an odd count. From $1$ to $100$ there are $10$ squares ($1, 4, \\dots, 100$).',
    },
    check: 'Simulé las 100 personas sobre un arreglo de 100 lámparas: quedan 10 encendidas.',
  }),

  s2(14, 'geometry', 'easy', {
    question: {
      es: 'El suplemento de un ángulo mide $4$ veces lo que mide el ángulo. ¿Cuánto mide el ángulo?',
      en: 'The supplement of an angle is $4$ times as large as the angle. What is the measure of the angle?',
    },
    options: same(['$30^\\circ$', '$36^\\circ$', '$45^\\circ$', '$60^\\circ$', '$144^\\circ$']),
    correctAnswer: 'B',
    hint: {
      es: 'Un ángulo y su suplemento suman $180^\\circ$.',
      en: 'An angle and its supplement add up to $180^\\circ$.',
    },
    explanation: {
      es: 'Si el ángulo mide $x$, entonces $x + 4x = 180^\\circ$, así que $x = 36^\\circ$ (y su suplemento, $144^\\circ$).',
      en: 'If the angle is $x$, then $x + 4x = 180^\\circ$, so $x = 36^\\circ$ (and its supplement is $144^\\circ$).',
    },
    check: 'Probé x de 1° a 179°: solo 36° cumple 180 − x = 4x.',
  }),

  s2(15, 'geometry', 'easy', {
    question: {
      es: 'Un triángulo rectángulo tiene catetos de $6$ cm y $8$ cm. ¿Cuál es su perímetro?',
      en: 'A right triangle has legs of $6$ cm and $8$ cm. What is its perimeter?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-015.svg',
      alt: { es: 'Un triángulo rectángulo con catetos de 6 cm y 8 cm.', en: 'A right triangle with legs of 6 cm and 8 cm.' },
    },
    options: same(['$24$ cm', '$28$ cm', '$30$ cm', '$36$ cm', '$48$ cm']),
    correctAnswer: 'A',
    hint: {
      es: 'Halla la hipotenusa con el teorema de Pitágoras.',
      en: 'Find the hypotenuse with the Pythagorean theorem.',
    },
    explanation: {
      es: 'La hipotenusa mide $\\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$ cm. El perímetro es $6 + 8 + 10 = 24$ cm. ($48$ es el doble del área, no el perímetro).',
      en: 'The hypotenuse is $\\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$ cm. The perimeter is $6 + 8 + 10 = 24$ cm. ($48$ is twice the area, not the perimeter.)',
    },
    check: 'Calculé la hipotenusa con hypot(6, 8) = 10 y sumé los tres lados: 24.',
  }),

  s2(16, 'geometry', 'medium', {
    question: {
      es: 'Cada ángulo interior de un polígono regular mide $140^\\circ$. ¿Cuántos lados tiene el polígono?',
      en: 'Each interior angle of a regular polygon measures $140^\\circ$. How many sides does the polygon have?',
    },
    options: same(['$7$', '$8$', '$9$', '$10$', '$12$']),
    correctAnswer: 'C',
    hint: {
      es: 'Mira los ángulos exteriores: miden $180^\\circ - 140^\\circ$ y entre todos suman $360^\\circ$.',
      en: 'Look at the exterior angles: each is $180^\\circ - 140^\\circ$, and together they add up to $360^\\circ$.',
    },
    explanation: {
      es: 'Cada ángulo exterior mide $180^\\circ - 140^\\circ = 40^\\circ$, y los exteriores suman $360^\\circ$: hay $360 \\div 40 = 9$ lados.',
      en: 'Each exterior angle is $180^\\circ - 140^\\circ = 40^\\circ$, and the exterior angles add up to $360^\\circ$: there are $360 \\div 40 = 9$ sides.',
    },
    check: 'Calculé (n − 2)·180/n para n de 3 a 50: solo n = 9 da 140.',
  }),

  s2(17, 'geometry', 'medium', {
    question: {
      es: 'El largo de un rectángulo aumenta un $20\\,\\%$ y su ancho disminuye un $20\\,\\%$. ¿Qué le pasa a su área?',
      en: 'The length of a rectangle increases by $20\\%$ and its width decreases by $20\\%$. What happens to its area?',
    },
    options: {
      es: ['No cambia', 'Aumenta un $4\\,\\%$', 'Disminuye un $2\\,\\%$', 'Aumenta un $2\\,\\%$', 'Disminuye un $4\\,\\%$'],
      en: ['It does not change', 'It increases by $4\\%$', 'It decreases by $2\\%$', 'It increases by $2\\%$', 'It decreases by $4\\%$'],
    },
    correctAnswer: 'E',
    hint: {
      es: 'El área nueva es $1{,}2$ por el largo, por $0{,}8$ por el ancho.',
      en: 'The new area is $1.2$ times the length, times $0.8$ times the width.',
    },
    explanation: {
      es: 'El área nueva es $1{,}2 \\cdot 0{,}8 = 0{,}96$ veces la vieja: disminuye un $4\\,\\%$. Por ejemplo, $10 \\times 10 = 100$ pasa a $12 \\times 8 = 96$.',
      en: 'The new area is $1.2 \\cdot 0.8 = 0.96$ times the old one: it decreases by $4\\%$. For example, $10 \\times 10 = 100$ becomes $12 \\times 8 = 96$.',
    },
    check: 'Lo probé con un rectángulo de 10 por 10: 12 · 8 = 96, un 4 % menos.',
  }),

  s2(18, 'geometry', 'hard', {
    question: {
      es: 'Las diagonales de un rombo miden $10$ cm y $24$ cm. ¿Cuál es el perímetro del rombo?',
      en: 'The diagonals of a rhombus measure $10$ cm and $24$ cm. What is the perimeter of the rhombus?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-018.svg',
      alt: { es: 'Un rombo con sus diagonales de 10 cm y 24 cm, que se cortan en ángulo recto.', en: 'A rhombus with diagonals of 10 cm and 24 cm, crossing at a right angle.' },
    },
    options: same(['$34$ cm', '$40$ cm', '$44$ cm', '$48$ cm', '$52$ cm']),
    correctAnswer: 'E',
    hint: {
      es: 'Las diagonales de un rombo se cortan por la mitad y en ángulo recto.',
      en: 'The diagonals of a rhombus bisect each other at right angles.',
    },
    explanation: {
      es: 'Las diagonales dividen el rombo en cuatro triángulos rectángulos de catetos $5$ y $12$ cm. Cada lado es la hipotenusa: $\\sqrt{25 + 144} = 13$ cm. Perímetro: $4 \\cdot 13 = 52$ cm.',
      en: 'The diagonals split the rhombus into four right triangles with legs $5$ and $12$ cm. Each side is a hypotenuse: $\\sqrt{25 + 144} = 13$ cm. Perimeter: $4 \\cdot 13 = 52$ cm.',
    },
    check: 'Puse los vértices en (±12, 0) y (0, ±5), medí un lado (13) y multipliqué por 4: 52.',
  }),

  s2(19, 'counting', 'easy', {
    question: {
      es: 'Un candado tiene un código de $3$ cifras, cada una del $0$ al $9$. ¿Cuántos códigos tienen las tres cifras distintas?',
      en: 'A lock has a $3$-digit code, each digit from $0$ to $9$. How many codes have three different digits?',
    },
    options: same(['$504$', '$720$', '$810$', '$900$', '$1000$']),
    correctAnswer: 'B',
    hint: {
      es: '¿Cuántas opciones hay para la primera cifra? ¿Y para la segunda, si no puede repetir la primera?',
      en: 'How many choices are there for the first digit? And for the second, if it cannot repeat the first?',
    },
    explanation: {
      es: 'La primera cifra tiene $10$ opciones, la segunda $9$ y la tercera $8$: $10 \\cdot 9 \\cdot 8 = 720$. (Aquí el $0$ puede ir primero, porque es un código y no un número).',
      en: 'The first digit has $10$ choices, the second $9$ and the third $8$: $10 \\cdot 9 \\cdot 8 = 720$. (Here $0$ may come first, because it is a code, not a number.)',
    },
    check: 'Recorrí los 1000 códigos del 000 al 999 y conté los de cifras distintas: 720.',
  }),

  s2(20, 'counting', 'medium', {
    question: {
      es: 'Se marcan $6$ puntos sobre una circunferencia. ¿Cuántos triángulos distintos tienen sus tres vértices entre esos puntos?',
      en: 'Six points are marked on a circle. How many different triangles have all three vertices among those points?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-020.svg',
      alt: { es: 'Una circunferencia con 6 puntos marcados.', en: 'A circle with 6 points marked on it.' },
    },
    options: same(['$12$', '$15$', '$18$', '$20$', '$24$']),
    correctAnswer: 'D',
    hint: {
      es: 'Tres puntos de una circunferencia nunca están alineados: cada grupo de $3$ da un triángulo.',
      en: 'Three points on a circle are never in a line: every group of $3$ gives a triangle.',
    },
    explanation: {
      es: 'Hay que elegir $3$ de los $6$ puntos sin importar el orden. En orden habría $6 \\cdot 5 \\cdot 4 = 120$ elecciones, y cada triángulo aparece $3 \\cdot 2 \\cdot 1 = 6$ veces: $120 \\div 6 = 20$.',
      en: 'We choose $3$ of the $6$ points, with order not mattering. In order there are $6 \\cdot 5 \\cdot 4 = 120$ choices, and each triangle appears $3 \\cdot 2 \\cdot 1 = 6$ times: $120 \\div 6 = 20$.',
    },
    check: 'Listé en código todos los tríos a < b < c de 6 puntos: 20.',
  }),

  s2(21, 'counting', 'medium', {
    question: {
      es: 'Una hormiga camina por las líneas de una cuadrícula de $4$ cuadritos de ancho y $2$ de alto, desde la esquina de abajo a la izquierda hasta la de arriba a la derecha. Solo avanza hacia la derecha o hacia arriba, de un cruce al siguiente. ¿Cuántos caminos distintos puede seguir?',
      en: 'An ant walks along the lines of a grid $4$ squares wide and $2$ squares tall, from the bottom-left corner to the top-right corner. It only moves right or up, from one crossing to the next. How many different paths can it take?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-021.svg',
      alt: { es: 'Una cuadrícula de 4 cuadritos de ancho y 2 de alto; la hormiga sale de la esquina de abajo a la izquierda y llega a la de arriba a la derecha.', en: 'A grid 4 squares wide and 2 high; the ant starts at the bottom-left corner and ends at the top-right one.' },
    },
    options: same(['$12$', '$15$', '$18$', '$20$', '$24$']),
    correctAnswer: 'B',
    hint: {
      es: 'Todo camino tiene $6$ pasos: $4$ a la derecha y $2$ hacia arriba. Solo hay que decidir cuáles son hacia arriba.',
      en: 'Every path has $6$ steps: $4$ right and $2$ up. You only need to decide which ones go up.',
    },
    explanation: {
      es: 'Un camino queda decidido al elegir cuáles $2$ de los $6$ pasos son hacia arriba: $\\dfrac{6 \\cdot 5}{2} = 15$ caminos.',
      en: 'A path is fixed by choosing which $2$ of the $6$ steps go up: $\\dfrac{6 \\cdot 5}{2} = 15$ paths.',
    },
    check: 'Conté con una tabla: cada cruce suma los caminos que llegan desde la izquierda y desde abajo; en la esquina final, 15.',
  }),

  s2(22, 'counting', 'hard', {
    question: {
      es: '¿Cuántos números de tres cifras tienen sus cifras en orden estrictamente creciente de izquierda a derecha (como $147$)?',
      en: 'How many three-digit numbers have their digits in strictly increasing order from left to right (like $147$)?',
    },
    options: same(['$84$', '$120$', '$126$', '$168$', '$504$']),
    correctAnswer: 'A',
    hint: {
      es: 'Si eliges tres cifras distintas, solo hay una forma de ordenarlas de menor a mayor. ¿Puede aparecer el $0$?',
      en: 'If you pick three different digits, there is only one way to put them in increasing order. Can $0$ appear?',
    },
    explanation: {
      es: 'El $0$ no puede estar: tendría que ir primero. Cada grupo de $3$ cifras distintas del $1$ al $9$ da exactamente un número: $\\dfrac{9 \\cdot 8 \\cdot 7}{3 \\cdot 2 \\cdot 1} = 84$. ($120$ incluye por error grupos con el $0$).',
      en: 'The $0$ cannot appear: it would have to come first. Each group of $3$ different digits from $1$ to $9$ gives exactly one number: $\\dfrac{9 \\cdot 8 \\cdot 7}{3 \\cdot 2 \\cdot 1} = 84$. ($120$ wrongly includes groups with $0$.)',
    },
    check: 'Recorrí del 100 al 999 y conté los de cifras estrictamente crecientes: 84.',
  }),

  s2(23, 'patterns', 'easy', {
    question: {
      es: '¿Qué número sigue en la siguiente sucesión?\n$2, 6, 12, 20, 30, \\dots$',
      en: 'What number comes next in the following sequence?\n$2, 6, 12, 20, 30, \\dots$',
    },
    options: same(['$42$', '$44$', '$45$', '$48$', '$50$']),
    correctAnswer: 'A',
    hint: {
      es: 'Mira las diferencias entre términos seguidos.',
      en: 'Look at the differences between consecutive terms.',
    },
    explanation: {
      es: 'Las diferencias son $4, 6, 8, 10$, así que la siguiente es $12$: $30 + 12 = 42$. También: los términos son $1 \\cdot 2, 2 \\cdot 3, 3 \\cdot 4, 4 \\cdot 5, 5 \\cdot 6$, y sigue $6 \\cdot 7 = 42$.',
      en: 'The differences are $4, 6, 8, 10$, so the next is $12$: $30 + 12 = 42$. Also: the terms are $1 \\cdot 2, 2 \\cdot 3, 3 \\cdot 4, 4 \\cdot 5, 5 \\cdot 6$, and next comes $6 \\cdot 7 = 42$.',
    },
    check: 'Generé k(k + 1) para k = 1 a 6: el sexto término es 42.',
  }),

  s2(24, 'patterns', 'medium', {
    question: {
      es: 'Una sucesión empieza en $3$, y cada término es el doble del anterior menos $1$: $3, 5, 9, 17, \\dots$ ¿Cuál es el término número $10$?',
      en: 'A sequence starts at $3$, and each term is twice the previous one minus $1$: $3, 5, 9, 17, \\dots$ What is the $10$th term?',
    },
    options: same(['$513$', '$1023$', '$1025$', '$1027$', '$2049$']),
    correctAnswer: 'C',
    hint: {
      es: 'Réstale $1$ a cada término: $2, 4, 8, 16, \\dots$',
      en: 'Subtract $1$ from each term: $2, 4, 8, 16, \\dots$',
    },
    explanation: {
      es: 'Cada término es una potencia de $2$ más $1$: el término $n$ es $2^n + 1$ ($3 = 2 + 1$, $5 = 4 + 1$, $9 = 8 + 1$, …). El décimo es $2^{10} + 1 = 1025$.',
      en: 'Each term is a power of $2$ plus $1$: term $n$ is $2^n + 1$ ($3 = 2 + 1$, $5 = 4 + 1$, $9 = 8 + 1$, …). The tenth is $2^{10} + 1 = 1025$.',
    },
    check: 'Apliqué la regla (doble menos 1) nueve veces desde 3: 3, 5, 9, 17, 33, 65, 129, 257, 513, 1025.',
  }),

  s2(25, 'patterns', 'hard', {
    question: {
      es: 'Los números impares se escriben en filas: la fila $1$ tiene el $1$; la fila $2$, el $3$ y el $5$; la fila $3$, el $7$, el $9$ y el $11$; y así, cada fila con un número más que la anterior. ¿Cuánto suman los números de la fila $10$?',
      en: 'The odd numbers are written in rows: row $1$ has $1$; row $2$ has $3$ and $5$; row $3$ has $7$, $9$ and $11$; and so on, each row with one more number than the one before. What is the sum of the numbers in row $10$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-025.svg',
      alt: { es: 'Los números impares en filas que crecen: 1; 3 y 5; 7, 9 y 11; 13, 15, 17 y 19; y así sigue.', en: 'The odd numbers in growing rows: 1; 3 and 5; 7, 9 and 11; 13, 15, 17 and 19; and so on.' },
    },
    options: same(['$100$', '$500$', '$729$', '$900$', '$1000$']),
    correctAnswer: 'E',
    hint: {
      es: 'Suma las primeras filas: $1$, $3 + 5$, $7 + 9 + 11$, … ¿Reconoces esos resultados?',
      en: 'Add up the first rows: $1$, $3 + 5$, $7 + 9 + 11$, … Do you recognize the results?',
    },
    explanation: {
      es: 'Las sumas son $1, 8, 27, 64, \\dots$: los cubos. Para comprobarlo en la fila $10$: antes de ella hay $1 + 2 + \\dots + 9 = 45$ impares, así que tiene los impares número $46$ a $55$, del $91$ al $109$. Son $10$ números de promedio $100$: suman $1000 = 10^3$.',
      en: 'The sums are $1, 8, 27, 64, \\dots$: the cubes. To confirm it for row $10$: before it come $1 + 2 + \\dots + 9 = 45$ odd numbers, so it holds the $46$th to $55$th odd numbers, $91$ to $109$. That is $10$ numbers averaging $100$: their sum is $1000 = 10^3$.',
    },
    check: 'Generé los primeros 55 impares, tomé del 46.º al 55.º y los sumé: 1000.',
  }),

  s2(26, 'numbers', 'easy', {
    question: {
      es: 'Una maestra reparte $84$ lápices y $126$ borradores en paquetes iguales, sin que le sobre nada. ¿Cuál es el mayor número de paquetes que puede armar?',
      en: 'A teacher shares out $84$ pencils and $126$ erasers into identical packs, with nothing left over. What is the largest number of packs she can make?',
    },
    options: same(['$6$', '$14$', '$21$', '$42$', '$84$']),
    correctAnswer: 'D',
    hint: {
      es: 'El número de paquetes tiene que dividir a $84$ y también a $126$.',
      en: 'The number of packs must divide both $84$ and $126$.',
    },
    explanation: {
      es: 'Buscamos el máximo común divisor. $84 = 2^2 \\cdot 3 \\cdot 7$ y $126 = 2 \\cdot 3^2 \\cdot 7$, así que el MCD es $2 \\cdot 3 \\cdot 7 = 42$. Cada paquete lleva $2$ lápices y $3$ borradores.',
      en: 'We want the greatest common divisor. $84 = 2^2 \\cdot 3 \\cdot 7$ and $126 = 2 \\cdot 3^2 \\cdot 7$, so the GCD is $2 \\cdot 3 \\cdot 7 = 42$. Each pack holds $2$ pencils and $3$ erasers.',
    },
    check: 'Probé en código cada número de paquetes de 84 hacia abajo: el primero que divide a los dos es 42.',
  }),

  s2(27, 'numbers', 'medium', {
    question: {
      es: '¿Cuál es el resto al dividir $3^{50}$ entre $8$?',
      en: 'What is the remainder when $3^{50}$ is divided by $8$?',
    },
    options: same(['$1$', '$2$', '$3$', '$5$', '$7$']),
    correctAnswer: 'A',
    hint: {
      es: 'Calcula los restos de $3^1$, $3^2$, $3^3$, $3^4$ entre $8$. ¿Qué observas?',
      en: 'Find the remainders of $3^1$, $3^2$, $3^3$, $3^4$ when divided by $8$. What do you notice?',
    },
    explanation: {
      es: '$3^2 = 9$ deja resto $1$ al dividir entre $8$. Como $3^{50} = (3^2)^{25}$, es un producto de $25$ factores que dejan resto $1$, y por eso deja resto $1$.',
      en: '$3^2 = 9$ leaves remainder $1$ when divided by $8$. Since $3^{50} = (3^2)^{25}$, it is a product of $25$ factors that each leave remainder $1$, so it leaves remainder $1$.',
    },
    check: 'Calculé 3^50 con enteros grandes y tomé el resto entre 8: 1.',
  }),

  s2(28, 'numbers', 'medium', {
    question: {
      es: '¿Cuántos múltiplos de $7$ hay entre $100$ y $300$?',
      en: 'How many multiples of $7$ are there between $100$ and $300$?',
    },
    options: same(['$25$', '$26$', '$27$', '$28$', '$30$']),
    correctAnswer: 'D',
    hint: {
      es: 'Halla el primer múltiplo mayor que $100$ y el último menor que $300$.',
      en: 'Find the first multiple above $100$ and the last one below $300$.',
    },
    explanation: {
      es: 'El primero es $105 = 7 \\cdot 15$ y el último es $294 = 7 \\cdot 42$. Hay tantos como números del $15$ al $42$: $42 - 15 + 1 = 28$. La opción $27$ olvida sumar ese $1$.',
      en: 'The first is $105 = 7 \\cdot 15$ and the last is $294 = 7 \\cdot 42$. There are as many as there are numbers from $15$ to $42$: $42 - 15 + 1 = 28$. The choice $27$ forgets to add that $1$.',
    },
    check: 'Recorrí del 100 al 300 contando los múltiplos de 7: 28.',
  }),

  s2(29, 'numbers', 'hard', {
    question: {
      es: '¿Cuál es el menor entero positivo $n$ tal que $\\dfrac{n}{2}$ es un cuadrado perfecto y $\\dfrac{n}{3}$ es un cubo perfecto?',
      en: 'What is the smallest positive integer $n$ such that $\\dfrac{n}{2}$ is a perfect square and $\\dfrac{n}{3}$ is a perfect cube?',
    },
    options: same(['$216$', '$648$', '$972$', '$1296$', '$1944$']),
    correctAnswer: 'B',
    hint: {
      es: 'Escribe $n = 2^a \\cdot 3^b$. ¿Qué deben cumplir los exponentes $a$ y $b$?',
      en: 'Write $n = 2^a \\cdot 3^b$. What must the exponents $a$ and $b$ satisfy?',
    },
    explanation: {
      es: 'Sea $n = 2^a \\cdot 3^b$. En $\\dfrac{n}{2}$ los exponentes $a - 1$ y $b$ son pares; en $\\dfrac{n}{3}$, $a$ y $b - 1$ son múltiplos de $3$. El menor $a$ impar y múltiplo de $3$ es $3$; el menor $b$ par con $b - 1$ múltiplo de $3$ es $4$. Así, $n = 8 \\cdot 81 = 648$: $\\dfrac{648}{2} = 324 = 18^2$ y $\\dfrac{648}{3} = 216 = 6^3$.',
      en: 'Let $n = 2^a \\cdot 3^b$. In $\\dfrac{n}{2}$ the exponents $a - 1$ and $b$ are even; in $\\dfrac{n}{3}$, $a$ and $b - 1$ are multiples of $3$. The smallest odd multiple of $3$ for $a$ is $3$; the smallest even $b$ with $b - 1$ a multiple of $3$ is $4$. So $n = 8 \\cdot 81 = 648$: $\\dfrac{648}{2} = 324 = 18^2$ and $\\dfrac{648}{3} = 216 = 6^3$.',
    },
    check: 'Probé n = 6, 12, 18, … comprobando las dos condiciones: el primero que las cumple es 648.',
  }),

  s2(30, 'algebra', 'easy', {
    question: {
      es: 'Un número aumentado en su tercera parte da $48$. ¿Cuál es el número?',
      en: 'A number increased by one third of itself gives $48$. What is the number?',
    },
    options: same(['$16$', '$24$', '$30$', '$32$', '$36$']),
    correctAnswer: 'E',
    hint: {
      es: 'Si el número es $x$, entonces $x + \\dfrac{x}{3} = 48$.',
      en: 'If the number is $x$, then $x + \\dfrac{x}{3} = 48$.',
    },
    explanation: {
      es: '$x + \\dfrac{x}{3} = \\dfrac{4x}{3} = 48$, así que $x = 48 \\cdot \\dfrac{3}{4} = 36$. Comprobación: $36 + 12 = 48$. La opción $32$ le quita a $48$ su tercera parte, que no es lo mismo.',
      en: '$x + \\dfrac{x}{3} = \\dfrac{4x}{3} = 48$, so $x = 48 \\cdot \\dfrac{3}{4} = 36$. Check: $36 + 12 = 48$. The choice $32$ takes one third off $48$, which is not the same thing.',
    },
    check: 'Probé cada opción sumándole su tercera parte: solo 36 + 12 da 48.',
  }),

  s2(31, 'algebra', 'hard', {
    question: {
      es: 'El costo de una excursión se reparte por igual entre los que van. Si fueran $2$ personas más, cada una pagaría $1$ dólar menos; si fueran $2$ personas menos, cada una pagaría $2$ dólares más. ¿Cuál es el costo total de la excursión, en dólares?',
      en: 'The cost of a field trip is shared equally among those who go. With $2$ more people, each would pay $1$ dollar less; with $2$ fewer people, each would pay $2$ dollars more. What is the total cost of the trip, in dollars?',
    },
    options: same(['$12$', '$18$', '$24$', '$30$', '$36$']),
    correctAnswer: 'C',
    hint: {
      es: 'Llama $n$ a las personas y $p$ a lo que paga cada una. El costo total es $np$ en los tres casos.',
      en: 'Let $n$ be the number of people and $p$ what each one pays. The total is $np$ in all three cases.',
    },
    explanation: {
      es: '$(n + 2)(p - 1) = np$ da $2p - n = 2$. $(n - 2)(p + 2) = np$ da $2n - 2p = 4$. Sumando las dos, $n = 6$; entonces $p = 4$ y el costo es $6 \\cdot 4 = 24$ dólares. Comprobación: $8 \\cdot 3 = 24$ y $4 \\cdot 6 = 24$.',
      en: '$(n + 2)(p - 1) = np$ gives $2p - n = 2$. $(n - 2)(p + 2) = np$ gives $2n - 2p = 4$. Adding them, $n = 6$; then $p = 4$ and the cost is $6 \\cdot 4 = 24$ dollars. Check: $8 \\cdot 3 = 24$ and $4 \\cdot 6 = 24$.',
    },
    check: 'Recorrí n de 3 a 100 y p de 2 a 100 probando las dos condiciones: solo n = 6, p = 4, costo 24.',
  }),

  s2(32, 'geometry', 'easy', {
    question: {
      es: 'En un triángulo isósceles, el ángulo entre los dos lados iguales mide $40^\\circ$. ¿Cuánto mide cada uno de los otros dos ángulos?',
      en: 'In an isosceles triangle, the angle between the two equal sides measures $40^\\circ$. What does each of the other two angles measure?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-032.svg',
      alt: { es: 'Un triángulo isósceles con los dos lados iguales marcados y un ángulo de 40° entre ellos; los otros dos ángulos tienen un signo de interrogación.', en: 'An isosceles triangle with the two equal sides marked and a 40° angle between them; the other two angles have a question mark.' },
    },
    options: same(['$40^\\circ$', '$50^\\circ$', '$70^\\circ$', '$80^\\circ$', '$140^\\circ$']),
    correctAnswer: 'C',
    hint: {
      es: 'Los otros dos ángulos son iguales, y los tres suman $180^\\circ$.',
      en: 'The other two angles are equal, and all three add up to $180^\\circ$.',
    },
    explanation: {
      es: 'Los dos ángulos iguales suman $180^\\circ - 40^\\circ = 140^\\circ$, así que cada uno mide $70^\\circ$. La opción $140^\\circ$ es la suma de los dos, no cada uno.',
      en: 'The two equal angles add up to $180^\\circ - 40^\\circ = 140^\\circ$, so each measures $70^\\circ$. The choice $140^\\circ$ is the sum of the two, not each one.',
    },
    check: 'Probé x de 1° a 179°: solo 70° cumple 40 + 2x = 180.',
  }),

  s2(33, 'geometry', 'medium', {
    question: {
      es: 'El área de un cuadrado es $50$ cm$^2$. ¿Cuánto mide su diagonal?',
      en: 'The area of a square is $50$ cm$^2$. How long is its diagonal?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-033.svg',
      alt: { es: 'Un cuadrado de 50 cm² de área con su diagonal punteada, marcada con un signo de interrogación.', en: 'A square with an area of 50 cm² and its dashed diagonal, marked with a question mark.' },
    },
    options: same(['$5$ cm', '$5\\sqrt{2}$ cm', '$10$ cm', '$10\\sqrt{2}$ cm', '$25$ cm']),
    correctAnswer: 'C',
    hint: {
      es: 'No hace falta hallar el lado: aplica Pitágoras en la mitad del cuadrado y usa que $\\ell^2 = 50$.',
      en: 'You do not need the side: use the Pythagorean theorem on half the square, with $s^2 = 50$.',
    },
    explanation: {
      es: 'La diagonal $d$ es la hipotenusa de un triángulo rectángulo con dos lados del cuadrado como catetos: $d^2 = \\ell^2 + \\ell^2 = 2 \\cdot 50 = 100$, así que $d = 10$ cm. La opción $5\\sqrt{2}$ cm es el lado, no la diagonal.',
      en: 'The diagonal $d$ is the hypotenuse of a right triangle whose legs are two sides of the square: $d^2 = s^2 + s^2 = 2 \\cdot 50 = 100$, so $d = 10$ cm. The choice $5\\sqrt{2}$ cm is the side, not the diagonal.',
    },
    check: 'Con el lado √50 calculé hypot(√50, √50) en código: 10 (y la fórmula área = d²/2 da lo mismo).',
  }),

  s2(34, 'geometry', 'hard', {
    question: {
      es: 'En el triángulo $ABC$, el punto $D$ está sobre el lado $BC$ y cumple $BD = AD = AC$. Si el ángulo $DAC$ mide $20^\\circ$, ¿cuánto mide el ángulo $ABC$?',
      en: 'In triangle $ABC$, point $D$ lies on side $BC$ and $BD = AD = AC$. If angle $DAC$ measures $20^\\circ$, what is the measure of angle $ABC$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-034.svg',
      alt: { es: 'Un triángulo ABC con D sobre el lado BC; BD, AD y AC están marcados como iguales, el ángulo DAC mide 20° y el ángulo ABC tiene un signo de interrogación.', en: 'A triangle ABC with D on side BC; BD, AD and AC are marked as equal, angle DAC is 20° and angle ABC has a question mark.' },
    },
    options: same(['$35^\\circ$', '$40^\\circ$', '$45^\\circ$', '$50^\\circ$', '$60^\\circ$']),
    correctAnswer: 'B',
    hint: {
      es: 'Hay dos triángulos isósceles: $ADC$ y $ABD$. Empieza por el que tiene un ángulo conocido.',
      en: 'There are two isosceles triangles: $ADC$ and $ABD$. Start with the one that has a known angle.',
    },
    explanation: {
      es: 'En $ADC$, con $AD = AC$, los ángulos en $D$ y en $C$ miden $(180^\\circ - 20^\\circ) \\div 2 = 80^\\circ$. Entonces el ángulo $ADB$ mide $180^\\circ - 80^\\circ = 100^\\circ$. En $ABD$, con $BD = AD$, los ángulos en $A$ y en $B$ son iguales y miden $(180^\\circ - 100^\\circ) \\div 2 = 40^\\circ$.',
      en: 'In $ADC$, with $AD = AC$, the angles at $D$ and $C$ measure $(180^\\circ - 20^\\circ) \\div 2 = 80^\\circ$. So angle $ADB$ measures $180^\\circ - 80^\\circ = 100^\\circ$. In $ABD$, with $BD = AD$, the angles at $A$ and $B$ are equal and measure $(180^\\circ - 100^\\circ) \\div 2 = 40^\\circ$.',
    },
    check: 'Construí el triángulo con coordenadas (B = 40°, C = 80°), ubiqué D con BD = AD y medí: AC = AD y el ángulo DAC = 20°.',
  }),

  s2(35, 'counting', 'medium', {
    question: {
      es: 'Cinco amigos se ponen en fila para una foto, y Ana y Beto quieren quedar uno al lado del otro. ¿De cuántas formas pueden colocarse?',
      en: 'Five friends line up for a photo, and Ana and Beto want to stand next to each other. In how many ways can they line up?',
    },
    options: same(['$24$', '$48$', '$60$', '$96$', '$120$']),
    correctAnswer: 'B',
    hint: {
      es: 'Piensa en Ana y Beto como si fueran un solo bloque. ¿Cuántas cosas hay que ordenar?',
      en: 'Think of Ana and Beto as a single block. How many things do you need to arrange?',
    },
    explanation: {
      es: 'Con el bloque Ana-Beto hay $4$ cosas que ordenar: $4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$ formas. Dentro del bloque hay $2$ órdenes (Ana-Beto o Beto-Ana): $24 \\cdot 2 = 48$. La opción $24$ olvida esos dos órdenes.',
      en: 'With the Ana-Beto block there are $4$ things to arrange: $4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$ ways. Inside the block there are $2$ orders (Ana-Beto or Beto-Ana): $24 \\cdot 2 = 48$. The choice $24$ forgets those two orders.',
    },
    check: 'Generé las 120 filas posibles y conté aquellas con Ana y Beto en lugares seguidos: 48.',
  }),

  s2(36, 'counting', 'hard', {
    question: {
      es: '¿Cuántos números del $1$ al $1000$ no son múltiplos de $2$, ni de $3$, ni de $5$?',
      en: 'How many numbers from $1$ to $1000$ are not multiples of $2$, of $3$ or of $5$?',
    },
    options: same(['$134$', '$166$', '$200$', '$234$', '$266$']),
    correctAnswer: 'E',
    hint: {
      es: 'Cuenta en los primeros $30$ números cuántos sirven: el patrón se repite cada $30$.',
      en: 'Count how many of the first $30$ numbers work: the pattern repeats every $30$.',
    },
    explanation: {
      es: 'Del $1$ al $30$ sirven $8$ números: $1, 7, 11, 13, 17, 19, 23, 29$, y el patrón se repite cada $30$. Como $1000 = 33 \\cdot 30 + 10$, hay $33 \\cdot 8 = 264$ en los bloques completos, más los de $991$ a $1000$, que se comportan como del $1$ al $10$: el $1$ y el $7$ ($991$ y $997$). Total: $264 + 2 = 266$.',
      en: 'From $1$ to $30$ there are $8$ such numbers: $1, 7, 11, 13, 17, 19, 23, 29$, and the pattern repeats every $30$. Since $1000 = 33 \\cdot 30 + 10$, the full blocks give $33 \\cdot 8 = 264$, plus those from $991$ to $1000$, which behave like $1$ to $10$: $1$ and $7$ ($991$ and $997$). Total: $264 + 2 = 266$.',
    },
    check: 'Recorrí del 1 al 1000 descartando múltiplos de 2, 3 y 5: 266. Por inclusión y exclusión: 1000 − 734 = 266.',
  }),

  s2(37, 'logic', 'easy', {
    question: {
      es: 'Rosa, Sofía, Tomás y Uriel corrieron una carrera. Sofía llegó justo después de Uriel, Rosa llegó antes que Uriel y Tomás no llegó de último. ¿Quién llegó de último?',
      en: 'Rosa, Sofía, Tomás and Uriel ran a race. Sofía finished right after Uriel, Rosa finished before Uriel, and Tomás did not finish last. Who finished last?',
    },
    options: {
      es: ['Sofía', 'Rosa', 'Tomás', 'Uriel', 'No se puede saber'],
      en: ['Sofía', 'Rosa', 'Tomás', 'Uriel', 'It cannot be determined'],
    },
    correctAnswer: 'A',
    hint: {
      es: '¿Quiénes no pueden ser el último, según las frases?',
      en: 'According to the sentences, who cannot be last?',
    },
    explanation: {
      es: 'Uriel no es último porque Sofía llega después; Rosa tampoco, porque llega antes que Uriel; Tomás tampoco, por la última frase. Queda Sofía. (Hay dos órdenes posibles, Rosa-Tomás-Uriel-Sofía y Tomás-Rosa-Uriel-Sofía, pero en ambos ella es la última).',
      en: 'Uriel is not last because Sofía finishes after that runner; Rosa is not, because Rosa finishes before Uriel; nor is Tomás, by the last sentence. That leaves Sofía. (Two orders are possible, Rosa-Tomás-Uriel-Sofía and Tomás-Rosa-Uriel-Sofía, but Sofía is last in both.)',
    },
    check: 'Probé los 24 órdenes: cumplen dos, y en los dos Sofía es la última.',
  }),

  s2(38, 'logic', 'medium', {
    question: {
      es: 'Tres cajas tienen las etiquetas «Manzanas», «Naranjas» y «Mezcla». Una caja tiene solo manzanas, otra solo naranjas y otra de las dos frutas, pero las tres etiquetas están equivocadas. Sacas una fruta de la caja «Mezcla» y es una naranja. ¿Qué hay en la caja con la etiqueta «Manzanas»?',
      en: 'Three boxes are labeled "Apples", "Oranges" and "Mixed". One box holds only apples, another only oranges and another both fruits, but all three labels are wrong. You take a fruit from the box labeled "Mixed" and it is an orange. What is in the box labeled "Apples"?',
    },
    options: {
      es: ['Solo manzanas', 'Solo naranjas', 'No se puede saber', 'Está vacía', 'Manzanas y naranjas'],
      en: ['Only apples', 'Only oranges', 'It cannot be determined', 'It is empty', 'Apples and oranges'],
    },
    correctAnswer: 'E',
    hint: {
      es: 'La caja «Mezcla» no tiene las dos frutas, porque su etiqueta está mal. Entonces, ¿qué tiene?',
      en: 'The box labeled "Mixed" does not hold both fruits, because its label is wrong. So what does it hold?',
    },
    explanation: {
      es: 'La caja «Mezcla» no tiene las dos frutas y de ella salió una naranja: tiene solo naranjas. La caja «Manzanas» no puede tener solo manzanas (su etiqueta está mal) ni solo naranjas (ya están en la otra), así que tiene las dos frutas. La caja «Naranjas» tiene solo manzanas.',
      en: 'The box labeled "Mixed" does not hold both fruits, and an orange came out of it: it holds only oranges. The box labeled "Apples" cannot hold only apples (its label is wrong) or only oranges (those are in the other box), so it holds both fruits. The box labeled "Oranges" holds only apples.',
    },
    check: 'Probé los 6 repartos de contenidos entre cajas: solo uno cumple las etiquetas falsas y la naranja, y en él «Manzanas» tiene las dos frutas.',
  }),

  s2(39, 'logic', 'hard', {
    question: {
      es: 'Seis personas están numeradas del $1$ al $6$, y cada una siempre dice la verdad o siempre miente. La persona número $k$ dice: «Al menos $k$ de nosotros seis mentimos». ¿Cuántas de ellas dicen la verdad?',
      en: 'Six people are numbered $1$ to $6$, and each one either always tells the truth or always lies. Person number $k$ says: "At least $k$ of the six of us are liars." How many of them tell the truth?',
    },
    options: same(['$0$', '$1$', '$2$', '$3$', '$4$']),
    correctAnswer: 'D',
    hint: {
      es: 'Supón que hay exactamente $m$ mentirosos. ¿Qué personas dicen entonces la verdad?',
      en: 'Suppose there are exactly $m$ liars. Which people are then telling the truth?',
    },
    explanation: {
      es: 'Si hay exactamente $m$ mentirosos, la frase de la persona $k$ es cierta justo cuando $k \\le m$. Así, dicen la verdad las personas $1, 2, \\dots, m$: son $m$. Y las demás, $6 - m$, mienten. Entonces $m = 6 - m$, o sea $m = 3$: las personas $1$, $2$ y $3$ dicen la verdad.',
      en: 'If there are exactly $m$ liars, the statement of person $k$ is true exactly when $k \\le m$. So persons $1, 2, \\dots, m$ tell the truth: that is $m$ people. The others, $6 - m$ of them, lie. So $m = 6 - m$, that is, $m = 3$: persons $1$, $2$ and $3$ tell the truth.',
    },
    check: 'Probé las 64 asignaciones de verdad y mentira: solo una es coherente, con 3 que dicen la verdad.',
  }),

  s2(40, 'patterns', 'easy', {
    question: {
      es: 'Se escribe la palabra OLIMPIADA una y otra vez, sin espacios: OLIMPIADAOLIMPIADAOLIMPIADA… ¿Qué letra ocupa el lugar $100$?',
      en: 'The word OLIMPIADA is written over and over with no spaces: OLIMPIADAOLIMPIADAOLIMPIADA… Which letter is in position $100$?',
    },
    options: same(['O', 'L', 'I', 'M', 'P']),
    correctAnswer: 'A',
    hint: {
      es: 'La palabra tiene $9$ letras. ¿Cuántas veces cabe completa en $100$ letras?',
      en: 'The word has $9$ letters. How many complete times does it fit in $100$ letters?',
    },
    explanation: {
      es: '$100 = 11 \\cdot 9 + 1$: después de $11$ palabras completas ($99$ letras), el lugar $100$ es la primera letra de la palabra siguiente, la O.',
      en: '$100 = 11 \\cdot 9 + 1$: after $11$ complete words ($99$ letters), position $100$ is the first letter of the next word, O.',
    },
    check: 'Repetí la palabra en código hasta 100 letras y leí la última: O.',
  }),
  // ---------- Part 2 (41–60): the figure is the data ----------
  s2(41, 'geometry', 'easy', {
    question: {
      es: 'El cuadrado de la figura mide $10$ cm de lado. La base del triángulo sombreado es el lado de abajo y su otro vértice está sobre el lado de arriba. ¿Cuál es el área sombreada?',
      en: 'The square in the figure has $10$ cm sides. The base of the shaded triangle is the bottom side and its other vertex lies on the top side. What is the shaded area?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-041.svg',
      alt: { es: 'Un cuadrado de 10 cm de lado con un triángulo sombreado: su base es el lado de abajo y su vértice superior está sobre el lado de arriba.', en: 'A square with 10 cm sides and a shaded triangle: its base is the bottom side and its top vertex lies on the top side.' },
    },
    options: same(['$50$ cm²', '$60$ cm²', '$75$ cm²', '$80$ cm²', '$100$ cm²']),
    correctAnswer: 'A',
    hint: {
      es: 'La altura del triángulo es la distancia entre el lado de arriba y el de abajo.',
      en: 'The height of the triangle is the distance between the top side and the bottom side.',
    },
    explanation: {
      es: 'El triángulo tiene base $10$ cm y altura $10$ cm, sin importar dónde esté el vértice de arriba: su área es $\\frac{10 \\cdot 10}{2} = 50$ cm².',
      en: 'The triangle has base $10$ cm and height $10$ cm, wherever the top vertex is: its area is $\\frac{10 \\cdot 10}{2} = 50$ cm².',
    },
    check: 'Otra vía: una vertical por el vértice de arriba parte el cuadrado en dos rectángulos, y el triángulo ocupa justo la mitad de cada uno; en total, la mitad de 100 cm², o sea 50 cm².',
  }),

  s2(42, 'geometry', 'medium', {
    question: {
      es: 'En la figura, los tres ángulos marcados están sobre una recta. ¿Cuánto mide el mayor de los tres?',
      en: 'In the figure, the three marked angles lie along a straight line. What is the size of the largest of the three?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-042.svg',
      alt: { es: 'Una recta con un punto O y dos rayos que salen de O hacia arriba, formando tres ángulos seguidos marcados x + 10°, 2x y 3x − 40°.', en: 'A straight line with a point O and two rays going up from O, making three angles in a row marked x + 10°, 2x and 3x − 40°.' },
    },
    options: same(['$45^\\circ$', '$60^\\circ$', '$65^\\circ$', '$70^\\circ$', '$75^\\circ$']),
    correctAnswer: 'D',
    hint: {
      es: 'Los tres ángulos juntos forman un ángulo llano: suman $180^\\circ$.',
      en: 'Together the three angles make a straight angle: they add up to $180^\\circ$.',
    },
    explanation: {
      es: '$(x + 10^\\circ) + 2x + (3x - 40^\\circ) = 180^\\circ$, o sea $6x - 30^\\circ = 180^\\circ$ y $x = 35^\\circ$. Los ángulos miden $45^\\circ$, $70^\\circ$ y $65^\\circ$; el mayor es $70^\\circ$.',
      en: '$(x + 10^\\circ) + 2x + (3x - 40^\\circ) = 180^\\circ$, so $6x - 30^\\circ = 180^\\circ$ and $x = 35^\\circ$. The angles are $45^\\circ$, $70^\\circ$ and $65^\\circ$; the largest is $70^\\circ$.',
    },
    check: 'Comprobación: 45° + 70° + 65° = 180°. Y como la suma 6x − 30 crece con x, x = 35 es el único valor posible.',
  }),

  s2(43, 'geometry', 'hard', {
    question: {
      es: 'El rectángulo de la figura mide $12$ cm por $8$ cm, y el punto $P$ está unido a sus cuatro vértices. ¿Cuál es el área total de los dos triángulos sombreados?',
      en: 'The rectangle in the figure is $12$ cm by $8$ cm, and point $P$ is joined to its four vertices. What is the total area of the two shaded triangles?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-043.svg',
      alt: { es: 'Un rectángulo de 12 cm por 8 cm con un punto P en su interior unido a los cuatro vértices; están sombreados el triángulo de arriba y el de abajo.', en: 'A 12 cm by 8 cm rectangle with a point P inside joined to the four vertices; the top and bottom triangles are shaded.' },
    },
    options: same(['$36$ cm²', '$40$ cm²', '$42$ cm²', '$44$ cm²', '$48$ cm²']),
    correctAnswer: 'E',
    hint: {
      es: 'Los dos triángulos sombreados tienen base $12$ cm. ¿Cuánto suman sus alturas?',
      en: 'Both shaded triangles have a $12$ cm base. What do their heights add up to?',
    },
    explanation: {
      es: 'Si $P$ está a $a$ cm del lado de arriba y a $b$ cm del de abajo, entonces $a + b = 8$. Las áreas sombreadas son $\\frac{12a}{2}$ y $\\frac{12b}{2}$, que suman $6(a + b) = 48$ cm²: la mitad del rectángulo, esté donde esté $P$.',
      en: 'If $P$ is $a$ cm from the top side and $b$ cm from the bottom side, then $a + b = 8$. The shaded areas are $\\frac{12a}{2}$ and $\\frac{12b}{2}$, which add up to $6(a + b) = 48$ cm²: half the rectangle, wherever $P$ is.',
    },
    check: 'Caso particular: con P en el centro, cada triángulo sombreado tiene base 12 y altura 4, o sea 24 cm²; juntos, 48 cm².',
  }),

  s2(44, 'geometry', 'hard', {
    question: {
      es: 'Los dos cuadrados de la figura miden $6$ cm de lado, y un vértice del segundo está en el centro del primero. ¿Qué área cubren entre los dos?',
      en: 'Both squares in the figure have $6$ cm sides, and one vertex of the second is at the center of the first. What area do they cover together?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-044.svg',
      alt: { es: 'Dos cuadrados iguales de 6 cm de lado que se superponen: un vértice del segundo cuadrado está en el centro del primero, y el segundo está girado.', en: 'Two equal squares with 6 cm sides that overlap: one vertex of the second square is at the center of the first, and the second is turned.' },
    },
    options: same(['$54$ cm²', '$60$ cm²', '$63$ cm²', '$64$ cm²', '$72$ cm²']),
    correctAnswer: 'C',
    hint: {
      es: 'La parte común no cambia al girar el segundo cuadrado alrededor del centro del primero.',
      en: 'The shared part does not change when the second square is turned around the center of the first.',
    },
    explanation: {
      es: 'Desde el centro del primer cuadrado, los dos lados del segundo forman un ángulo recto y cortan al primero en dos triángulos iguales: uno que se gana y otro que se pierde al girar. Así, la parte común es siempre un cuarto del primer cuadrado: $9$ cm². Entre los dos cubren $36 + 36 - 9 = 63$ cm².',
      en: 'From the center of the first square, the two sides of the second make a right angle and cut the first into two equal triangles: one gained and one lost as it turns. So the shared part is always a quarter of the first square: $9$ cm². Together they cover $36 + 36 - 9 = 63$ cm².',
    },
    check: 'Caso particular: si el segundo cuadrado no está girado, la parte común es un cuadrado de 3 por 3, de 9 cm², y de nuevo 36 + 36 − 9 = 63.',
  }),

  s2(45, 'counting', 'easy', {
    question: {
      es: 'La escalera de la figura está hecha de cubos iguales y no tiene huecos escondidos: cada columna llega hasta el suelo. ¿Cuántos cubos tiene?',
      en: 'The staircase in the figure is made of equal cubes and has no hidden gaps: every column reaches the floor. How many cubes does it have?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-045.svg',
      alt: { es: 'Una escalera de cubos iguales, de dos cubos de fondo: la columna de la izquierda tiene 3 cubos de alto, la del medio 2 y la de la derecha 1.', en: 'A staircase of equal cubes, two cubes deep: the left column is 3 cubes high, the middle one 2 and the right one 1.' },
    },
    options: same(['$6$', '$9$', '$10$', '$12$', '$18$']),
    correctAnswer: 'D',
    hint: {
      es: 'La escalera tiene dos cubos de fondo.',
      en: 'The staircase is two cubes deep.',
    },
    explanation: {
      es: 'De frente se ven columnas de $3$, $2$ y $1$ cubos, o sea $6$ cubos, y detrás hay otra capa igual: $6 \\cdot 2 = 12$.',
      en: 'From the front you see columns of $3$, $2$ and $1$ cubes, that is $6$ cubes, and behind there is an equal layer: $6 \\cdot 2 = 12$.',
    },
    check: 'Contado por pisos: abajo 3 · 2 = 6, en el medio 2 · 2 = 4, arriba 1 · 2 = 2; total 12.',
  }),

  s2(46, 'counting', 'medium', {
    question: {
      es: 'Se pinta cada una de las $4$ regiones de la figura con uno de $3$ colores, de modo que dos regiones con un borde común tengan colores distintos. ¿De cuántas maneras se puede hacer?',
      en: 'Each of the $4$ regions in the figure is painted with one of $3$ colors, so that two regions sharing a border have different colors. In how many ways can it be done?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-046.svg',
      alt: { es: 'Un cuadrado dividido en 4 regiones: una franja vertical a la izquierda, de arriba abajo, y tres franjas horizontales a su derecha, una encima de otra.', en: 'A square split into 4 regions: a vertical strip on the left, from top to bottom, and three horizontal strips to its right, one above the other.' },
    },
    options: same(['$3$', '$6$', '$9$', '$12$', '$18$']),
    correctAnswer: 'B',
    hint: {
      es: 'La franja de la izquierda toca a las otras tres regiones.',
      en: 'The strip on the left touches the other three regions.',
    },
    explanation: {
      es: 'La franja de la izquierda se pinta de $3$ maneras. Las otras tres la tocan, así que solo pueden usar los $2$ colores restantes, y la del medio debe ser distinta de la de arriba y de la de abajo: arriba y abajo van de un color y el medio del otro, $2$ maneras. Total: $3 \\cdot 2 = 6$.',
      en: 'The strip on the left can be painted in $3$ ways. The other three touch it, so they can only use the $2$ remaining colors, and the middle one must differ from the top and the bottom: top and bottom get one color and the middle the other, $2$ ways. Total: $3 \\cdot 2 = 6$.',
    },
    check: 'Probé en código las 3⁴ = 81 maneras de pintar las cuatro regiones: solo 6 cumplen la regla.',
  }),

  s2(47, 'counting', 'hard', {
    question: {
      es: 'En el cuadrado de la figura se trazaron las dos diagonales y la línea vertical que une los puntos medios de dos lados. ¿Cuántos triángulos hay en total?',
      en: 'In the square in the figure, both diagonals and the vertical line joining the midpoints of two sides have been drawn. How many triangles are there in all?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-047.svg',
      alt: { es: 'Un cuadrado con sus dos diagonales y una línea vertical que une los puntos medios del lado de arriba y del de abajo.', en: 'A square with both diagonals and a vertical line joining the midpoints of the top and bottom sides.' },
    },
    options: same(['$8$', '$9$', '$10$', '$11$', '$12$']),
    correctAnswer: 'E',
    hint: {
      es: 'Cuenta por tamaños: los más pequeños, los formados por dos piezas, y las mitades del cuadrado.',
      en: 'Count by size: the smallest ones, those made of two pieces, and the halves of the square.',
    },
    explanation: {
      es: 'Hay $6$ triángulos pequeños: $4$ arriba y abajo (la línea vertical parte en dos los triángulos de arriba y de abajo) y $2$ a los lados. Juntando dos pequeños salen $2$ más: el de arriba y el de abajo enteros. Y cada diagonal parte el cuadrado en dos triángulos: $4$ más. Total: $6 + 2 + 4 = 12$.',
      en: 'There are $6$ small triangles: $4$ at the top and bottom (the vertical line splits the top and bottom triangles in two) and $2$ at the sides. Joining two small ones gives $2$ more: the whole top and bottom triangles. And each diagonal splits the square into two triangles: $4$ more. Total: $6 + 2 + 4 = 12$.',
    },
    check: 'En código: tomé los 7 puntos de la figura y conté los tríos no alineados cuyos tres lados están sobre líneas dibujadas: 12.',
  }),

  s2(48, 'numbers', 'easy', {
    question: {
      es: 'En un cuadrado mágico, las tres filas, las tres columnas y las dos diagonales suman lo mismo. ¿Qué número va en la casilla de la $X$?',
      en: 'In a magic square, the three rows, the three columns and the two diagonals all have the same sum. Which number goes in the square marked $X$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-048.svg',
      alt: { es: 'Un cuadrado mágico de 3 por 3. La fila de arriba tiene 2, 7 y 6; la casilla de la izquierda de la fila del medio tiene un 9; la esquina de abajo a la derecha tiene un 8; la casilla del centro tiene una X y las demás están vacías.', en: 'A 3 by 3 magic square. The top row has 2, 7 and 6; the left square of the middle row has a 9; the bottom-right corner has an 8; the center square has an X and the rest are empty.' },
    },
    options: same(['$5$', '$6$', '$7$', '$8$', '$9$']),
    correctAnswer: 'A',
    hint: {
      es: 'La fila de arriba está completa: ya sabes cuánto suma cada línea.',
      en: 'The top row is complete: you already know what each line adds up to.',
    },
    explanation: {
      es: 'La fila de arriba suma $2 + 7 + 6 = 15$. La diagonal que pasa por el $2$, la $X$ y el $8$ también suma $15$: $X = 15 - 2 - 8 = 5$.',
      en: 'The top row adds up to $2 + 7 + 6 = 15$. The diagonal through $2$, $X$ and $8$ also adds up to $15$: $X = 15 - 2 - 8 = 5$.',
    },
    check: 'El cuadrado completo es 2 7 6 / 9 5 1 / 4 3 8; comprobé que sus 8 líneas suman 15.',
  }),

  s2(49, 'numbers', 'medium', {
    question: {
      es: 'A $240$ estudiantes se les preguntó por su deporte favorito, y el gráfico muestra las respuestas: cada sector es una opción. ¿Cuántos estudiantes eligieron la opción $D$?',
      en: '$240$ students were asked about their favorite sport, and the chart shows the answers: each sector is one choice. How many students chose option $D$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-049.svg',
      alt: { es: 'Un gráfico circular con cuatro sectores A, B, C y D. A mide 150°, B mide 90° y C mide 72°; el ángulo de D no está marcado.', en: 'A pie chart with four sectors A, B, C and D. A is 150°, B is 90° and C is 72°; the angle of D is not marked.' },
    },
    options: same(['$28$', '$32$', '$36$', '$40$', '$48$']),
    correctAnswer: 'B',
    hint: {
      es: 'Todo el círculo, $360^\\circ$, son los $240$ estudiantes.',
      en: 'The whole circle, $360^\\circ$, is all $240$ students.',
    },
    explanation: {
      es: 'El sector $D$ mide $360^\\circ - 150^\\circ - 90^\\circ - 72^\\circ = 48^\\circ$, que es $\\frac{48}{360} = \\frac{2}{15}$ del círculo. Los estudiantes de $D$ son $\\frac{2}{15} \\cdot 240 = 32$.',
      en: 'Sector $D$ is $360^\\circ - 150^\\circ - 90^\\circ - 72^\\circ = 48^\\circ$, which is $\\frac{48}{360} = \\frac{2}{15}$ of the circle. The students in $D$ are $\\frac{2}{15} \\cdot 240 = 32$.',
    },
    check: 'Cada grado son 240/360 = 2/3 de estudiante: A tiene 100, B 60 y C 48, que suman 208; quedan 240 − 208 = 32.',
  }),

  s2(50, 'numbers', 'hard', {
    question: {
      es: 'La figura muestra cómo se escribe cada cifra con palitos. Usando exactamente $12$ palitos, ¿cuál es el mayor número que se puede escribir?',
      en: 'The figure shows how each digit is written with sticks. Using exactly $12$ sticks, what is the largest number you can write?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-050.svg',
      alt: { es: 'Las cifras del 0 al 9 escritas con palitos, como en una pantalla digital.', en: 'The digits 0 to 9 written with sticks, as on a digital display.' },
    },
    options: same(['$9711$', '$71111$', '$111111$', '$711111$', '$1111111$']),
    correctAnswer: 'C',
    hint: {
      es: 'Un número con más cifras es mayor. ¿Qué cifra usa menos palitos?',
      en: 'A number with more digits is larger. Which digit uses the fewest sticks?',
    },
    explanation: {
      es: 'El $1$ usa $2$ palitos y todas las demás cifras usan $3$ o más, así que con $12$ palitos caben a lo sumo $6$ cifras, y solo si todas son $1$: el número $111111$. Cualquier número de $5$ cifras o menos es menor.',
      en: 'The $1$ uses $2$ sticks and every other digit uses $3$ or more, so $12$ sticks allow at most $6$ digits, and only if they are all $1$: the number $111111$. Any number with $5$ digits or fewer is smaller.',
    },
    check: 'Recorrí en código todos los números que usan exactamente 12 palitos (contando 6, 2, 5, 5, 4, 5, 6, 3, 7, 6 para las cifras 0 a 9): el mayor es 111111. Las otras opciones usan 13, 11, 13 y 14 palitos.',
  }),

  s2(51, 'numbers', 'medium', {
    question: {
      es: 'En cada círculo de la figura hay un número escondido, y el número de cada lado es la suma de los dos círculos de ese lado. ¿Cuál es el mayor de los tres números escondidos?',
      en: 'Each circle in the figure hides a number, and the number on each side is the sum of the two circles on that side. What is the largest of the three hidden numbers?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-051.svg',
      alt: { es: 'Un triángulo con un círculo vacío en cada vértice y un número en el medio de cada lado: 13 en el lado izquierdo, 17 en el de abajo y 20 en el derecho.', en: 'A triangle with an empty circle at each vertex and a number in the middle of each side: 13 on the left side, 17 on the bottom and 20 on the right.' },
    },
    options: same(['$8$', '$9$', '$10$', '$11$', '$12$']),
    correctAnswer: 'E',
    hint: {
      es: 'Al sumar los tres lados, cada círculo se cuenta dos veces.',
      en: 'When you add the three sides, each circle is counted twice.',
    },
    explanation: {
      es: '$13 + 17 + 20 = 50$ es el doble de la suma de los tres círculos, que suman $25$. El círculo que no está en el lado del $13$ vale $25 - 13 = 12$, y los otros $25 - 17 = 8$ y $25 - 20 = 5$. El mayor es $12$.',
      en: '$13 + 17 + 20 = 50$ is twice the sum of the three circles, which add up to $25$. The circle not on the $13$ side is $25 - 13 = 12$, and the others are $25 - 17 = 8$ and $25 - 20 = 5$. The largest is $12$.',
    },
    check: 'Los círculos 8 (arriba), 5 (abajo a la izquierda) y 12 (abajo a la derecha) dan 8 + 5 = 13, 5 + 12 = 17 y 12 + 8 = 20, como en la figura.',
  }),

  s2(52, 'numbers', 'easy', {
    question: {
      es: 'Se apilan tres dados iguales como en la figura. En un dado, las caras opuestas suman $7$. ¿Cuánto suman los puntos de las $5$ caras horizontales que no se ven: las $4$ donde se tocan los dados y la que toca la mesa?',
      en: 'Three equal dice are stacked as in the figure. On a die, opposite faces add up to $7$. What is the total number of dots on the $5$ hidden horizontal faces: the $4$ where the dice touch and the one touching the table?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-052.svg',
      alt: { es: 'Una torre de tres dados iguales apilados; en la cara de arriba del dado superior se ven 5 puntos.', en: 'A tower of three equal dice stacked up; the top face of the top die shows 5 dots.' },
    },
    options: same(['$13$', '$14$', '$15$', '$16$', '$18$']),
    correctAnswer: 'D',
    hint: {
      es: 'La cara de arriba y la de abajo de un mismo dado son opuestas.',
      en: 'The top and bottom faces of the same die are opposite faces.',
    },
    explanation: {
      es: 'El dado de arriba tiene abajo $7 - 5 = 2$. El del medio y el de abajo tienen sus dos caras horizontales ocultas, que suman $7$ cada par. Total: $2 + 7 + 7 = 16$.',
      en: 'The top die has $7 - 5 = 2$ on its bottom. The middle and bottom dice have both horizontal faces hidden, and each pair adds up to $7$. Total: $2 + 7 + 7 = 16$.',
    },
    check: 'Las 6 caras horizontales de los tres dados son tres pares opuestos: suman 3 · 7 = 21. Solo se ve el 5 de arriba: 21 − 5 = 16.',
  }),

  s2(53, 'logic', 'medium', {
    question: {
      es: 'La figura muestra un reloj digital visto en un espejo. ¿Qué hora marca el reloj?',
      en: 'The figure shows a digital clock seen in a mirror. What time does the clock show?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-053.svg',
      alt: { es: 'Un reloj digital visto en un espejo: la imagen reflejada parece decir 82:01.', en: 'A digital clock seen in a mirror: the reflected image seems to say 82:01.' },
    },
    options: same(['$10{:}28$', '$10{:}58$', '$12{:}01$', '$15{:}01$', '$18{:}20$']),
    correctAnswer: 'B',
    hint: {
      es: 'El espejo invierte el orden de las cifras y voltea cada una de izquierda a derecha.',
      en: 'The mirror reverses the order of the digits and flips each one left to right.',
    },
    explanation: {
      es: 'Leyendo la imagen de derecha a izquierda y volteando cada cifra: el $1$ volteado sigue siendo $1$, el $0$ es $0$, lo que parece un $2$ es un $5$ volteado y el $8$ es $8$. El reloj marca $10{:}58$.',
      en: 'Reading the image from right to left and flipping each digit: a flipped $1$ is still $1$, $0$ is $0$, what looks like a $2$ is a flipped $5$, and $8$ is $8$. The clock shows $10{:}58$.',
    },
    check: 'Al revés: la figura se dibujó en código reflejando la pantalla de 10:58, y coincide. En cambio, 10:28 reflejado se vería 85:01, no 82:01.',
  }),

  s2(54, 'logic', 'easy', {
    question: {
      es: 'En cada balanza de la figura, el lado que pesa más queda más abajo. ¿Cuál de las cuatro cajas es la más pesada?',
      en: 'On each scale in the figure, the heavier side is lower. Which of the four boxes is the heaviest?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-054.svg',
      alt: { es: 'Tres balanzas. En la primera, la caja A pesa más que la caja B. En la segunda, la caja C pesa más que la A. En la tercera, la caja B pesa más que la D. El lado que pesa más está más abajo.', en: 'Three scales. On the first, box A is heavier than box B. On the second, box C is heavier than A. On the third, box B is heavier than D. The heavier side is lower.' },
    },
    options: {
      es: ['$A$', '$B$', '$C$', '$D$', 'No se puede saber'],
      en: ['$A$', '$B$', '$C$', '$D$', 'It cannot be known'],
    },
    correctAnswer: 'C',
    hint: {
      es: 'Ordena las cajas de la más ligera a la más pesada.',
      en: 'Order the boxes from lightest to heaviest.',
    },
    explanation: {
      es: 'Las balanzas dicen: $A$ pesa más que $B$, $C$ más que $A$ y $B$ más que $D$. En orden: $D < B < A < C$. La más pesada es $C$.',
      en: 'The scales say: $A$ is heavier than $B$, $C$ is heavier than $A$ and $B$ is heavier than $D$. In order: $D < B < A < C$. The heaviest is $C$.',
    },
    check: 'Por descarte: A pierde contra C, B pierde contra A y D pierde contra B; la única caja que nunca queda arriba es C.',
  }),

  s2(55, 'logic', 'hard', {
    question: {
      es: 'En algunas casillas vacías de la cuadrícula hay minas escondidas; las casillas con número no tienen mina. Cada número dice cuántas minas hay en las casillas que lo rodean, contando las diagonales. ¿Cuántas minas hay en total?',
      en: 'Some empty squares of the grid hide mines; the squares with a number have no mine. Each number tells how many mines are in the squares around it, diagonals included. How many mines are there in all?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-055.svg',
      alt: { es: 'Una cuadrícula de 4 por 4. Fila 1: 1, vacía, vacía, 1. Fila 2: vacía, 2, 2, vacía. Fila 3: vacía, vacía, 2, 2. Fila 4: vacía, 2, vacía, 1.', en: 'A 4 by 4 grid. Row 1: 1, empty, empty, 1. Row 2: empty, 2, 2, empty. Row 3: empty, empty, 2, 2. Row 4: empty, 2, empty, 1.' },
    },
    options: same(['$4$', '$5$', '$6$', '$7$', '$8$']),
    correctAnswer: 'A',
    hint: {
      es: 'Empieza por el $1$ de la esquina de abajo a la derecha: solo tiene una casilla vacía cerca.',
      en: 'Start with the $1$ in the bottom-right corner: it has only one empty square nearby.',
    },
    explanation: {
      es: 'El $1$ de abajo a la derecha solo toca una casilla vacía: ahí hay mina (fila $4$, columna $3$). El $2$ de la fila $3$, columna $4$, ya tiene esa mina y le falta otra: está en la fila $2$, columna $4$. Entonces el $1$ de arriba a la derecha ya está completo, y el $2$ de la fila $3$, columna $3$, también, así que sus otras vecinas vacías son seguras. El $2$ de la fila $2$, columna $3$, tiene la mina de la fila $2$, columna $4$, y su otra mina solo puede estar en la fila $1$, columna $2$. Con eso el $1$ de arriba a la izquierda está completo, y el $2$ de la fila $2$, columna $2$, necesita otra mina: la fila $3$, columna $1$. El $2$ de la fila $4$ ya tiene dos. En total, $4$ minas.',
      en: 'The $1$ in the bottom-right corner touches only one empty square: there is a mine there (row $4$, column $3$). The $2$ in row $3$, column $4$ already has that mine and needs one more: it is in row $2$, column $4$. Then the $1$ in the top-right corner is complete, and so is the $2$ in row $3$, column $3$, so its other empty neighbors are safe. The $2$ in row $2$, column $3$ has the mine in row $2$, column $4$, and its other mine can only be in row $1$, column $2$. That completes the $1$ in the top-left corner, and the $2$ in row $2$, column $2$ needs one more mine: row $3$, column $1$. The $2$ in row $4$ already has two. In all, $4$ mines.',
    },
    check: 'Probé en código las 2⁸ = 256 maneras de poner minas en las 8 casillas vacías: solo una cumple los 8 números, y tiene 4 minas.',
  }),

  s2(56, 'logic', 'medium', {
    question: {
      es: 'Cada lámpara de la figura tiene un botón. Al presionarlo, cambian (de encendida a apagada o al revés) esa lámpara y sus vecinas de al lado. ¿Cuántos botones, como mínimo, hay que presionar para apagar todas las lámparas?',
      en: 'Each lamp in the figure has a button. Pressing it switches (on to off or the other way round) that lamp and the lamps right next to it. What is the least number of buttons you must press to turn all the lamps off?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-056.svg',
      alt: { es: 'Seis lámparas en fila. Están encendidas la primera, la segunda, la cuarta y la sexta; la tercera y la quinta están apagadas.', en: 'Six lamps in a row. The first, second, fourth and sixth are on; the third and fifth are off.' },
    },
    options: same(['$2$', '$3$', '$4$', '$5$', '$6$']),
    correctAnswer: 'B',
    hint: {
      es: 'El orden de los botones no importa, y presionar dos veces el mismo es como no presionarlo.',
      en: 'The order of the buttons does not matter, and pressing the same one twice is like not pressing it.',
    },
    explanation: {
      es: 'Con $3$ basta: el botón $2$ deja encendidas la $3$, la $4$ y la $6$; el $4$ deja la $5$ y la $6$; el $6$ las apaga. Con $2$ no se puede: la lámpara $1$ solo cambia con los botones $1$ y $2$, y la $6$ solo con el $5$ y el $6$, así que se usaría uno de cada pareja. Pero la $4$ también tiene que cambiar, y entre esos botones solo el $5$ la toca; con el $5$ la lámpara $5$ se enciende y nada la vuelve a apagar.',
      en: '$3$ are enough: button $2$ leaves lamps $3$, $4$ and $6$ on; button $4$ leaves $5$ and $6$; button $6$ turns them off. $2$ are not enough: lamp $1$ only changes with buttons $1$ and $2$, and lamp $6$ only with $5$ and $6$, so one button from each pair would be used. But lamp $4$ must change too, and among those buttons only $5$ touches it; button $5$ turns lamp $5$ on and nothing turns it off again.',
    },
    check: 'Probé en código los 2⁶ = 64 grupos de botones: los que apagan todo tienen al menos 3 botones, y el único de 3 es {2, 4, 6}.',
  }),

  s2(57, 'patterns', 'easy', {
    question: {
      es: 'Las figuras de la sucesión son cuadrados huecos hechos de puntos, y cada una tiene un punto más por lado que la anterior. ¿Cuántos puntos tiene la figura $10$?',
      en: 'The figures in the sequence are hollow squares made of dots, and each has one more dot per side than the one before. How many dots does figure $10$ have?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-057.svg',
      alt: { es: 'Tres figuras de puntos con forma de cuadrado hueco: la figura 1 tiene 4 puntos (2 por lado), la figura 2 tiene 8 (3 por lado) y la figura 3 tiene 12 (4 por lado).', en: 'Three dot figures shaped like hollow squares: figure 1 has 4 dots (2 per side), figure 2 has 8 (3 per side) and figure 3 has 12 (4 per side).' },
    },
    options: same(['$30$', '$32$', '$36$', '$40$', '$44$']),
    correctAnswer: 'D',
    hint: {
      es: 'Las figuras tienen $4, 8, 12, \\dots$ puntos.',
      en: 'The figures have $4, 8, 12, \\dots$ dots.',
    },
    explanation: {
      es: 'Cada figura tiene $4$ puntos más que la anterior: la figura $n$ tiene $4n$ puntos. La figura $10$ tiene $40$.',
      en: 'Each figure has $4$ more dots than the one before: figure $n$ has $4n$ dots. Figure $10$ has $40$.',
    },
    check: 'La figura 10 tiene 11 puntos por lado: 4 lados de 11 son 44, pero las 4 esquinas se contaron dos veces: 44 − 4 = 40.',
  }),

  s2(58, 'patterns', 'hard', {
    question: {
      es: 'Los números $1, 2, 3, \\dots$ se escriben en espiral, como en la figura. El $1$, el $9$ y el $25$ quedan en una misma diagonal (sombreada). Si la espiral sigue, ¿cuál es el sexto número de esa diagonal, contando el $1$?',
      en: 'The numbers $1, 2, 3, \\dots$ are written in a spiral, as in the figure. $1$, $9$ and $25$ lie on the same diagonal (shaded). If the spiral goes on, what is the sixth number on that diagonal, counting the $1$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-058.svg',
      alt: { es: 'Los números del 1 al 25 escritos en espiral en una cuadrícula de 5 por 5: el 1 en el centro, el 2 a su derecha, el 3 arriba del 2, y así girando hacia la izquierda. Están sombreadas las casillas del 1, del 9 y del 25, que forman una diagonal hacia abajo a la derecha.', en: 'The numbers 1 to 25 written in a spiral on a 5 by 5 grid: 1 in the center, 2 to its right, 3 above the 2, and so on turning left. The squares of 1, 9 and 25 are shaded; they form a diagonal going down to the right.' },
    },
    options: same(['$49$', '$64$', '$81$', '$100$', '$121$']),
    correctAnswer: 'E',
    hint: {
      es: '$1$, $9$ y $25$ son los cuadrados de $1$, $3$ y $5$.',
      en: '$1$, $9$ and $25$ are the squares of $1$, $3$ and $5$.',
    },
    explanation: {
      es: 'Cada vuelta completa de la espiral termina en esa esquina y deja lleno un cuadrado de lado impar: $3 \\times 3$ termina en $9$, $5 \\times 5$ en $25$, $7 \\times 7$ en $49$, $9 \\times 9$ en $81$ y $11 \\times 11$ en $121$. El sexto número es $121$.',
      en: 'Each full turn of the spiral ends at that corner and fills a square with an odd side: $3 \\times 3$ ends at $9$, $5 \\times 5$ at $25$, $7 \\times 7$ at $49$, $9 \\times 9$ at $81$ and $11 \\times 11$ at $121$. The sixth number is $121$.',
    },
    check: 'Simulé la espiral en código hasta el 121: los números en esa diagonal son 1, 9, 25, 49, 81 y 121.',
  }),

  s2(59, 'algebra', 'medium', {
    question: {
      es: 'Cada figura representa un número, y figuras iguales valen lo mismo. ¿Cuánto vale el triángulo?',
      en: 'Each shape stands for a number, and equal shapes have equal values. What is the triangle worth?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-059.svg',
      alt: { es: 'Tres filas de figuras con su suma: círculo, círculo y triángulo suman 16; círculo, triángulo y cuadrado suman 15; cuadrado, cuadrado y cuadrado suman 12.', en: 'Three rows of shapes with their sums: circle, circle and triangle add up to 16; circle, triangle and square add up to 15; square, square and square add up to 12.' },
    },
    options: same(['$6$', '$7$', '$8$', '$9$', '$10$']),
    correctAnswer: 'A',
    hint: {
      es: 'Empieza por la fila de abajo: tiene un solo tipo de figura.',
      en: 'Start with the bottom row: it has only one kind of shape.',
    },
    explanation: {
      es: 'Tres cuadrados suman $12$: el cuadrado vale $4$. En la fila del medio, círculo $+$ triángulo $= 15 - 4 = 11$. En la de arriba, dos círculos $+$ triángulo $= 16$, así que el círculo vale $16 - 11 = 5$ y el triángulo $11 - 5 = 6$.',
      en: 'Three squares make $12$: the square is $4$. In the middle row, circle $+$ triangle $= 15 - 4 = 11$. In the top row, two circles $+$ triangle $= 16$, so the circle is $16 - 11 = 5$ and the triangle is $11 - 5 = 6$.',
    },
    check: 'Comprobación con círculo 5, triángulo 6 y cuadrado 4: 5 + 5 + 6 = 16, 5 + 6 + 4 = 15, 4 + 4 + 4 = 12. En código, es la única solución entera.',
  }),

  s2(60, 'algebra', 'hard', {
    question: {
      es: 'El rectángulo de la figura está formado por $5$ rectángulos iguales y su perímetro es $66$ cm. ¿Cuál es el área de cada rectángulo pequeño?',
      en: 'The rectangle in the figure is made of $5$ equal rectangles and its perimeter is $66$ cm. What is the area of each small rectangle?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s2-060.svg',
      alt: { es: 'Un rectángulo formado por 5 rectángulos iguales: arriba, tres de pie uno al lado del otro; abajo, dos acostados uno al lado del otro.', en: 'A rectangle made of 5 equal rectangles: on top, three standing side by side; below, two lying side by side.' },
    },
    options: same(['$36$ cm²', '$48$ cm²', '$54$ cm²', '$60$ cm²', '$72$ cm²']),
    correctAnswer: 'C',
    hint: {
      es: 'Arriba, el ancho son tres lados cortos; abajo, dos lados largos.',
      en: 'On top, the width is three short sides; at the bottom, two long sides.',
    },
    explanation: {
      es: 'Si los lados de cada rectángulo pequeño son $a$ (corto) y $b$ (largo), el ancho es $3a = 2b$, así que $b = \\frac{3a}{2}$. El alto es $b + a = \\frac{5a}{2}$. El perímetro es $2\\left(3a + \\frac{5a}{2}\\right) = 11a = 66$, de donde $a = 6$, $b = 9$ y el área es $54$ cm².',
      en: 'If the sides of each small rectangle are $a$ (short) and $b$ (long), the width is $3a = 2b$, so $b = \\frac{3a}{2}$. The height is $b + a = \\frac{5a}{2}$. The perimeter is $2\\left(3a + \\frac{5a}{2}\\right) = 11a = 66$, so $a = 6$, $b = 9$ and the area is $54$ cm².',
    },
    check: 'Con lados 6 y 9: el grande mide 18 por 15, perímetro 2 · 33 = 66 y área 270 = 5 · 54.',
  }),
];
