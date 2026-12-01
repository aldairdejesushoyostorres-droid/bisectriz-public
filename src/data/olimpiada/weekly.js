// Problem of the week (PLAN F4-5, spec §3.4): one original problem a week at two
// levels, primary (5.º and 6.º grado, no algebra) and secondary. Same fields as the
// bank (./schema.js), without grade. Every key is solved by hand here and
// again by a program in src/practice/__tests__/weekly.test.jsx.

const same = (list) => ({ es: list, en: list });
const problem = (id, topic, difficulty, body) => ({ id, topic, difficulty, ...body, source: 'original' });
const week = (n, primary, secondary) => {
  const tag = String(n).padStart(2, '0');
  return {
    week: n,
    primary: { ...problem(`ol-w${tag}-p`, ...primary), stage: 'primary' },
    secondary: { ...problem(`ol-w${tag}-s`, ...secondary), stage: 'secondary' },
  };
};

export const WEEKLY_PROBLEMS = [
  week(1, ['numbers', 'easy', {
    question: {
      es: '¿Cuántos números de dos cifras tienen cifras que suman $7$?',
      en: 'How many two-digit numbers have digits that add up to $7$?',
    },
    options: same(['$5$', '$6$', '$7$', '$8$', '$9$']),
    correctAnswer: 'C',
    hint: { es: 'Empieza por la cifra de las decenas: $1$, $2$, $3$…', en: 'Start with the tens digit: $1$, $2$, $3$…' },
    explanation: {
      es: 'La cifra de las decenas puede ser $1, 2, \\dots, 7$, y cada una decide la otra: $16, 25, 34, 43, 52, 61, 70$. Son $7$ números. El $0$ no puede ir primero.',
      en: 'The tens digit can be $1, 2, \\dots, 7$, and each one settles the other digit: $16, 25, 34, 43, 52, 61, 70$. That makes $7$ numbers. The $0$ cannot go first.',
    },
  }], ['numbers', 'medium', {
    question: {
      es: '¿Cuántos divisores positivos tiene $360$?',
      en: 'How many positive divisors does $360$ have?',
    },
    options: same(['$12$', '$18$', '$20$', '$24$', '$36$']),
    correctAnswer: 'D',
    hint: { es: 'Descompón $360$ en factores primos y mira cuántas veces puede entrar cada primo en un divisor.', en: 'Factor $360$ into primes and see how many times each prime can appear in a divisor.' },
    explanation: {
      es: '$360 = 2^3 \\cdot 3^2 \\cdot 5$. Un divisor usa el $2$ entre $0$ y $3$ veces ($4$ formas), el $3$ entre $0$ y $2$ veces ($3$ formas) y el $5$ $0$ o $1$ vez ($2$ formas). Son $4 \\cdot 3 \\cdot 2 = 24$.',
      en: '$360 = 2^3 \\cdot 3^2 \\cdot 5$. A divisor uses $2$ from $0$ to $3$ times ($4$ ways), $3$ from $0$ to $2$ times ($3$ ways) and $5$ either $0$ or $1$ time ($2$ ways). That makes $4 \\cdot 3 \\cdot 2 = 24$.',
    },
  }]),

  week(2, ['logic', 'easy', {
    question: {
      es: 'Eva, Flor y Gala tienen cada una una mascota distinta: un gato, un perro y un pez. Eva no tiene el gato, Flor no tiene el perro y Gala tiene el pez. ¿Quién tiene el gato?',
      en: 'Eva, Flor and Gala each have a different pet: a cat, a dog and a fish. Eva does not have the cat, Flor does not have the dog and Gala has the fish. Who has the cat?',
    },
    options: {
      es: ['Eva', 'Flor', 'Gala', 'Nadie', 'No se puede saber'],
      en: ['Eva', 'Flor', 'Gala', 'Nobody', 'It cannot be known'],
    },
    correctAnswer: 'B',
    hint: { es: 'Si Gala tiene el pez, solo quedan dos mascotas para Eva y Flor.', en: 'If Gala has the fish, only two pets are left for Eva and Flor.' },
    explanation: {
      es: 'Gala tiene el pez, así que Eva y Flor se reparten el gato y el perro. Eva no tiene el gato, luego tiene el perro, y a Flor le queda el gato.',
      en: 'Gala has the fish, so Eva and Flor share the cat and the dog. Eva does not have the cat, so she has the dog, which leaves the cat for Flor.',
    },
  }], ['algebra', 'easy', {
    question: {
      es: 'Si $a + b = 7$ y $ab = 10$, ¿cuánto vale $a^2 + b^2$?',
      en: 'If $a + b = 7$ and $ab = 10$, what is the value of $a^2 + b^2$?',
    },
    options: same(['$9$', '$29$', '$39$', '$49$', '$69$']),
    correctAnswer: 'B',
    hint: { es: 'Eleva al cuadrado $a + b$.', en: 'Square $a + b$.' },
    explanation: {
      es: '$(a + b)^2 = a^2 + 2ab + b^2$, así que $49 = a^2 + b^2 + 20$ y $a^2 + b^2 = 29$.',
      en: '$(a + b)^2 = a^2 + 2ab + b^2$, so $49 = a^2 + b^2 + 20$ and $a^2 + b^2 = 29$.',
    },
  }]),

  week(3, ['geometry', 'medium', {
    question: {
      es: 'Un rectángulo tiene un perímetro de $20$ cm, y su largo mide $4$ cm más que su ancho. ¿Cuál es su área?',
      en: 'A rectangle has a perimeter of $20$ cm, and its length is $4$ cm more than its width. What is its area?',
    },
    options: same(['$16$ cm²', '$21$ cm²', '$24$ cm²', '$25$ cm²', '$40$ cm²']),
    correctAnswer: 'B',
    hint: { es: 'Largo y ancho juntos suman la mitad del perímetro.', en: 'Length and width together add up to half the perimeter.' },
    explanation: {
      es: 'Largo más ancho suman $10$ cm. Si el largo tiene $4$ cm más, quitando esos $4$ quedan $6$ cm para repartir por igual: el ancho mide $3$ cm y el largo $7$ cm. El área es $3 \\cdot 7 = 21$ cm².',
      en: 'Length plus width add up to $10$ cm. If the length has $4$ cm more, taking those $4$ away leaves $6$ cm to share equally: the width is $3$ cm and the length is $7$ cm. The area is $3 \\cdot 7 = 21$ cm².',
    },
  }], ['geometry', 'medium', {
    question: {
      es: 'Un triángulo rectángulo tiene catetos de $9$ y $12$. ¿Cuánto mide la altura sobre la hipotenusa?',
      en: 'A right triangle has legs of $9$ and $12$. What is the length of the altitude to the hypotenuse?',
    },
    options: {
      es: ['$6$', '$7{,}2$', '$7{,}5$', '$8$', '$9$'],
      en: ['$6$', '$7.2$', '$7.5$', '$8$', '$9$'],
    },
    correctAnswer: 'B',
    hint: { es: 'Calcula el área de dos maneras.', en: 'Work out the area in two ways.' },
    explanation: {
      es: 'La hipotenusa mide $\\sqrt{81 + 144} = 15$. El área es $\\dfrac{9 \\cdot 12}{2} = 54$, y también $\\dfrac{15h}{2}$. Entonces $15h = 108$ y $h = 7{,}2$.',
      en: 'The hypotenuse is $\\sqrt{81 + 144} = 15$. The area is $\\dfrac{9 \\cdot 12}{2} = 54$, and also $\\dfrac{15h}{2}$. So $15h = 108$ and $h = 7.2$.',
    },
  }]),

  week(4, ['patterns', 'easy', {
    question: {
      es: 'Con fichas se hace una serie de figuras. La primera tiene $3$ fichas y cada figura tiene $4$ fichas más que la anterior. ¿Cuántas fichas tiene la figura número $20$?',
      en: 'A series of figures is made with tiles. The first has $3$ tiles and each figure has $4$ more tiles than the one before. How many tiles does figure number $20$ have?',
    },
    options: same(['$76$', '$79$', '$80$', '$83$', '$87$']),
    correctAnswer: 'B',
    hint: { es: 'De la figura $1$ a la $20$ hay $19$ pasos.', en: 'From figure $1$ to figure $20$ there are $19$ steps.' },
    explanation: {
      es: 'De la figura $1$ a la $20$ hay $19$ pasos, y cada paso añade $4$ fichas: $3 + 19 \\cdot 4 = 79$.',
      en: 'From figure $1$ to figure $20$ there are $19$ steps, and each step adds $4$ tiles: $3 + 19 \\cdot 4 = 79$.',
    },
  }], ['logic', 'hard', {
    question: {
      es: 'Un candado se abre con un código de $3$ cifras distintas, todas del $1$ al $6$. Las cifras $1$, $4$ y $5$ no aparecen en el código. Si se prueba $632$ o $326$, ninguna cifra queda en su lugar. ¿Cuál es el código?',
      en: 'A lock opens with a code of $3$ different digits, all from $1$ to $6$. The digits $1$, $4$ and $5$ are not in the code. Trying $632$ or $326$, no digit is in its right place. What is the code?',
    },
    options: same(['$236$', '$263$', '$362$', '$623$', '$632$']),
    correctAnswer: 'B',
    hint: { es: 'Las cifras son $2$, $3$ y $6$ en algún orden. Mira qué puede ir en el primer lugar.', en: 'The digits are $2$, $3$ and $6$ in some order. See what can go in the first place.' },
    explanation: {
      es: 'Las cifras son $2$, $3$ y $6$. El primer lugar no es $6$ (por $632$) ni $3$ (por $326$), así que es $2$. El segundo lugar no es $3$ (por $632$), así que es $6$, y el tercero es $3$. El código $263$ cumple las dos pruebas.',
      en: 'The digits are $2$, $3$ and $6$. The first place is not $6$ (from $632$) or $3$ (from $326$), so it is $2$. The second place is not $3$ (from $632$), so it is $6$, and the third is $3$. The code $263$ fits both tries.',
    },
  }]),

  week(5, ['counting', 'easy', {
    question: {
      es: 'Para ir a la fiesta, Leo elige una de sus $4$ camisas y uno de sus $3$ pantalones, y decide si lleva gorra o no. ¿De cuántas maneras puede vestirse?',
      en: 'To go to the party, Leo chooses one of his $4$ shirts and one of his $3$ pairs of pants, and decides whether to wear a cap or not. In how many ways can he dress?',
    },
    options: same(['$7$', '$9$', '$12$', '$24$', '$36$']),
    correctAnswer: 'D',
    hint: { es: 'Cada camisa se combina con cada pantalón, y cada combinación puede llevar gorra o no.', en: 'Each shirt goes with each pair of pants, and each combination can have a cap or not.' },
    explanation: {
      es: 'Hay $4 \\cdot 3 = 12$ combinaciones de camisa y pantalón, y cada una se puede llevar de $2$ formas: $12 \\cdot 2 = 24$.',
      en: 'There are $4 \\cdot 3 = 12$ combinations of shirt and pants, and each can be worn in $2$ ways: $12 \\cdot 2 = 24$.',
    },
  }], ['geometry', 'easy', {
    question: {
      es: 'Un cuadrado está inscrito en una circunferencia de radio $5$. ¿Cuál es el área del cuadrado?',
      en: 'A square is inscribed in a circle of radius $5$. What is the area of the square?',
    },
    options: same(['$25$', '$50$', '$75$', '$100$', '$25\\pi$']),
    correctAnswer: 'B',
    hint: { es: 'La diagonal del cuadrado es un diámetro.', en: 'The diagonal of the square is a diameter.' },
    explanation: {
      es: 'La diagonal del cuadrado es un diámetro y mide $10$. Si el lado es $l$, entonces $l^2 + l^2 = 100$, así que el área es $l^2 = 50$.',
      en: 'The diagonal of the square is a diameter, so it is $10$. If the side is $s$, then $s^2 + s^2 = 100$, so the area is $s^2 = 50$.',
    },
  }]),

  week(6, ['numbers', 'hard', {
    question: {
      es: 'Solo tienes monedas de $3$ y de $5$, y muchas de cada una. ¿Cuál es el mayor monto que NO puedes pagar exacto?',
      en: 'You only have coins of $3$ and of $5$, and many of each. What is the largest amount you can NOT pay exactly?',
    },
    options: same(['$4$', '$7$', '$8$', '$11$', '$13$']),
    correctAnswer: 'B',
    hint: { es: 'Prueba los montos uno por uno, desde el $1$. Cuando consigas tres seguidos, sumar monedas de $3$ te da todos los demás.', en: 'Try the amounts one by one, from $1$. Once you get three in a row, adding $3$-coins gives you all the others.' },
    explanation: {
      es: 'El $7$ no se puede: con una moneda de $5$ faltan $2$, y sin ella no es múltiplo de $3$. Pero $8 = 5 + 3$, $9 = 3 + 3 + 3$ y $10 = 5 + 5$, y desde ahí basta sumar monedas de $3$ para llegar a cualquier monto mayor. El mayor imposible es $7$.',
      en: '$7$ cannot be paid: with one $5$-coin, $2$ is missing, and without it, $7$ is not a multiple of $3$. But $8 = 5 + 3$, $9 = 3 + 3 + 3$ and $10 = 5 + 5$, and from there adding $3$-coins reaches any larger amount. The largest impossible one is $7$.',
    },
  }], ['numbers', 'hard', {
    question: {
      es: '¿En cuántos ceros termina el número $100!$ (el producto de todos los enteros del $1$ al $100$)?',
      en: 'How many zeros does the number $100!$ (the product of all the integers from $1$ to $100$) end in?',
    },
    options: same(['$10$', '$11$', '$20$', '$24$', '$25$']),
    correctAnswer: 'D',
    hint: { es: 'Cada cero viene de un $2$ y un $5$. Hay muchos más $2$ que $5$: cuenta los $5$.', en: 'Each zero comes from a $2$ and a $5$. There are many more $2$s than $5$s: count the $5$s.' },
    explanation: {
      es: 'Los múltiplos de $5$ hasta $100$ son $20$, y cada uno aporta un $5$. Los múltiplos de $25$ ($25, 50, 75, 100$) aportan uno más: $4$. En total hay $24$ factores $5$ y suficientes $2$, así que termina en $24$ ceros.',
      en: 'There are $20$ multiples of $5$ up to $100$, each giving one $5$. The multiples of $25$ ($25, 50, 75, 100$) give one more: $4$. In total there are $24$ factors of $5$ and enough $2$s, so it ends in $24$ zeros.',
    },
  }]),

  week(7, ['logic', 'easy', {
    question: {
      es: 'Hoy, las edades de Tomás y de su hermana suman $20$ años. ¿Cuánto sumarán dentro de $5$ años?',
      en: 'Today, the ages of Tomás and his sister add up to $20$ years. What will they add up to in $5$ years?',
    },
    options: same(['$20$', '$25$', '$30$', '$35$', '$40$']),
    correctAnswer: 'C',
    hint: { es: 'En esos $5$ años, cumplen años los dos.', en: 'Over those $5$ years, both of them get older.' },
    explanation: {
      es: 'Cada uno tendrá $5$ años más, así que la suma crece $5 + 5 = 10$: $20 + 10 = 30$.',
      en: 'Each will be $5$ years older, so the sum grows by $5 + 5 = 10$: $20 + 10 = 30$.',
    },
  }], ['algebra', 'easy', {
    question: {
      es: 'Si $\\dfrac{x}{y} = \\dfrac{3}{4}$ y $\\dfrac{y}{z} = \\dfrac{2}{5}$, ¿cuánto vale $\\dfrac{x}{z}$?',
      en: 'If $\\dfrac{x}{y} = \\dfrac{3}{4}$ and $\\dfrac{y}{z} = \\dfrac{2}{5}$, what is the value of $\\dfrac{x}{z}$?',
    },
    options: same(['$\\dfrac{3}{10}$', '$\\dfrac{5}{9}$', '$\\dfrac{8}{15}$', '$\\dfrac{5}{6}$', '$\\dfrac{15}{8}$']),
    correctAnswer: 'A',
    hint: { es: 'Multiplica las dos fracciones: la $y$ se cancela.', en: 'Multiply the two fractions: the $y$ cancels.' },
    explanation: {
      es: '$\\dfrac{x}{z} = \\dfrac{x}{y} \\cdot \\dfrac{y}{z} = \\dfrac{3}{4} \\cdot \\dfrac{2}{5} = \\dfrac{6}{20} = \\dfrac{3}{10}$.',
      en: '$\\dfrac{x}{z} = \\dfrac{x}{y} \\cdot \\dfrac{y}{z} = \\dfrac{3}{4} \\cdot \\dfrac{2}{5} = \\dfrac{6}{20} = \\dfrac{3}{10}$.',
    },
  }]),

  week(8, ['geometry', 'easy', {
    question: {
      es: 'Un cuadrado de $8$ cm de lado se corta por sus dos diagonales en $4$ triángulos iguales. ¿Cuál es el área de cada triángulo?',
      en: 'A square with sides of $8$ cm is cut along its two diagonals into $4$ equal triangles. What is the area of each triangle?',
    },
    options: same(['$8$ cm²', '$12$ cm²', '$16$ cm²', '$24$ cm²', '$32$ cm²']),
    correctAnswer: 'C',
    hint: { es: 'Calcula primero el área del cuadrado.', en: 'First work out the area of the square.' },
    explanation: {
      es: 'El cuadrado tiene un área de $8 \\cdot 8 = 64$ cm². Repartida en $4$ triángulos iguales, cada uno tiene $64 \\div 4 = 16$ cm².',
      en: 'The square has an area of $8 \\cdot 8 = 64$ cm². Shared among $4$ equal triangles, each has $64 \\div 4 = 16$ cm².',
    },
  }], ['counting', 'easy', {
    question: {
      es: 'En un torneo de eliminación directa juegan $64$ personas: quien pierde queda fuera y no hay empates. ¿Cuántos partidos hay en total?',
      en: 'In a knockout tournament, $64$ people play: whoever loses is out and there are no draws. How many matches are there in total?',
    },
    options: same(['$32$', '$48$', '$63$', '$64$', '$126$']),
    correctAnswer: 'C',
    hint: { es: 'Cada partido elimina exactamente a una persona. ¿Cuántas deben quedar fuera?', en: 'Each match knocks out exactly one person. How many must go out?' },
    explanation: {
      es: 'Cada partido elimina a una persona, y al final solo queda el campeón. Deben quedar fuera $63$ personas, así que hay $63$ partidos.',
      en: 'Each match knocks out one person, and in the end only the champion remains. $63$ people must go out, so there are $63$ matches.',
    },
  }]),

  week(9, ['numbers', 'medium', {
    question: {
      es: 'Una cantidad de caramelos se puede repartir en partes iguales entre $4$ niños y también entre $6$, sin que sobre ninguno. Hay más de $30$ caramelos. ¿Cuál es la menor cantidad posible?',
      en: 'A number of candies can be shared equally among $4$ children and also among $6$, with none left over. There are more than $30$ candies. What is the smallest possible number?',
    },
    options: same(['$32$', '$34$', '$36$', '$40$', '$48$']),
    correctAnswer: 'C',
    hint: { es: 'Busca múltiplos comunes de $4$ y $6$.', en: 'Look for common multiples of $4$ and $6$.' },
    explanation: {
      es: 'Los múltiplos comunes de $4$ y $6$ son los múltiplos de $12$: $12, 24, 36, \\dots$ El primero mayor que $30$ es $36$.',
      en: 'The common multiples of $4$ and $6$ are the multiples of $12$: $12, 24, 36, \\dots$ The first one above $30$ is $36$.',
    },
  }], ['patterns', 'medium', {
    question: {
      es: 'Una sucesión empieza con $2$ y $5$, y cada término es la suma de los dos anteriores: $2, 5, 7, 12, 19, \\dots$ ¿Cuántos de los primeros $30$ términos son pares?',
      en: 'A sequence starts with $2$ and $5$, and each term is the sum of the two before it: $2, 5, 7, 12, 19, \\dots$ How many of the first $30$ terms are even?',
    },
    options: same(['$5$', '$10$', '$15$', '$20$', '$25$']),
    correctAnswer: 'B',
    hint: { es: 'No calcules los términos: mira solo si son pares o impares.', en: 'Do not compute the terms: just look at whether they are even or odd.' },
    explanation: {
      es: 'Los términos siguen el ritmo par, impar, impar, par, impar, impar…, porque impar más impar da par. Cada bloque de $3$ tiene un par, y en $30$ términos hay $10$ bloques: $10$ pares.',
      en: 'The terms follow the rhythm even, odd, odd, even, odd, odd…, because odd plus odd is even. Each block of $3$ has one even term, and $30$ terms make $10$ blocks: $10$ even terms.',
    },
  }]),

  week(10, ['patterns', 'easy', {
    question: {
      es: 'Hoy es lunes. ¿Qué día de la semana será dentro de $100$ días?',
      en: 'Today is Monday. What day of the week will it be in $100$ days?',
    },
    options: {
      es: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
      en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    },
    correctAnswer: 'C',
    hint: { es: 'Cada $7$ días vuelve a ser lunes.', en: 'Every $7$ days it is Monday again.' },
    explanation: {
      es: '$100 = 7 \\cdot 14 + 2$. Después de $14$ semanas completas vuelve a ser lunes, y faltan $2$ días: miércoles.',
      en: '$100 = 7 \\cdot 14 + 2$. After $14$ full weeks it is Monday again, and $2$ days remain: Wednesday.',
    },
  }], ['geometry', 'medium', {
    question: {
      es: 'Las diagonales de un rectángulo miden $10$ cm y se cortan formando un ángulo de $60^\\circ$. ¿Cuánto mide el lado más corto?',
      en: 'The diagonals of a rectangle are $10$ cm long and cross at an angle of $60^\\circ$. How long is the shorter side?',
    },
    options: same(['$4$ cm', '$5$ cm', '$5\\sqrt{2}$ cm', '$5\\sqrt{3}$ cm', '$6$ cm']),
    correctAnswer: 'B',
    hint: { es: 'Las diagonales de un rectángulo son iguales y se cortan por la mitad.', en: 'The diagonals of a rectangle are equal and bisect each other.' },
    explanation: {
      es: 'Las mitades de las diagonales miden $5$ cm. Con el ángulo de $60^\\circ$ forman un triángulo equilátero, cuyo tercer lado es el lado corto: $5$ cm.',
      en: 'Half of each diagonal is $5$ cm. With the $60^\\circ$ angle they form an equilateral triangle, whose third side is the shorter side: $5$ cm.',
    },
  }]),

  week(11, ['counting', 'medium', {
    question: {
      es: '¿Cuántos rectángulos distintos de área $24$ tienen lados de medida entera? ($2$ por $12$ y $12$ por $2$ cuentan como el mismo.)',
      en: 'How many different rectangles of area $24$ have whole-number sides? ($2$ by $12$ and $12$ by $2$ count as the same one.)',
    },
    options: same(['$3$', '$4$', '$6$', '$8$', '$12$']),
    correctAnswer: 'B',
    hint: { es: 'Busca parejas de números cuyo producto sea $24$, de forma ordenada.', en: 'Look for pairs of numbers whose product is $24$, in an orderly way.' },
    explanation: {
      es: 'Las parejas son $1 \\cdot 24$, $2 \\cdot 12$, $3 \\cdot 8$ y $4 \\cdot 6$. Después del $4$ se repetirían. Son $4$ rectángulos.',
      en: 'The pairs are $1 \\cdot 24$, $2 \\cdot 12$, $3 \\cdot 8$ and $4 \\cdot 6$. After $4$ they would repeat. That makes $4$ rectangles.',
    },
  }], ['counting', 'medium', {
    question: {
      es: 'Se lanzan dos dados normales. ¿Cuál es la probabilidad de que la suma sea múltiplo de $4$?',
      en: 'Two standard dice are rolled. What is the probability that the sum is a multiple of $4$?',
    },
    options: same(['$\\dfrac{1}{6}$', '$\\dfrac{2}{9}$', '$\\dfrac{1}{4}$', '$\\dfrac{1}{3}$', '$\\dfrac{5}{12}$']),
    correctAnswer: 'C',
    hint: { es: 'Las sumas posibles que son múltiplos de $4$ son $4$, $8$ y $12$.', en: 'The possible sums that are multiples of $4$ are $4$, $8$ and $12$.' },
    explanation: {
      es: 'De los $36$ resultados, la suma $4$ sale de $3$ formas, la $8$ de $5$ y la $12$ de $1$. Son $9$ de $36$, o sea, $\\dfrac{1}{4}$.',
      en: 'Of the $36$ outcomes, a sum of $4$ comes up in $3$ ways, $8$ in $5$ and $12$ in $1$. That is $9$ out of $36$, or $\\dfrac{1}{4}$.',
    },
  }]),

  week(12, ['logic', 'medium', {
    question: {
      es: 'En una balanza, $3$ manzanas pesan lo mismo que $2$ peras, y $1$ pera pesa lo mismo que $6$ uvas. ¿Cuántas uvas pesan lo mismo que $9$ manzanas?',
      en: 'On a balance, $3$ apples weigh the same as $2$ pears, and $1$ pear weighs the same as $6$ grapes. How many grapes weigh the same as $9$ apples?',
    },
    options: same(['$12$', '$18$', '$27$', '$36$', '$54$']),
    correctAnswer: 'D',
    hint: { es: 'Pasa primero de manzanas a peras: $9$ manzanas son $3$ grupos de $3$.', en: 'First go from apples to pears: $9$ apples are $3$ groups of $3$.' },
    explanation: {
      es: '$9$ manzanas son $3$ grupos de $3$, así que pesan como $3 \\cdot 2 = 6$ peras. Y $6$ peras pesan como $6 \\cdot 6 = 36$ uvas.',
      en: '$9$ apples are $3$ groups of $3$, so they weigh as much as $3 \\cdot 2 = 6$ pears. And $6$ pears weigh as much as $6 \\cdot 6 = 36$ grapes.',
    },
  }], ['algebra', 'medium', {
    question: {
      es: 'Un recipiente tiene $20$ litros de una mezcla con $30\\%$ de jugo; el resto es agua. ¿Cuántos litros de agua hay que añadir para que el jugo sea el $20\\%$?',
      en: 'A container has $20$ liters of a mix that is $30\\%$ juice; the rest is water. How many liters of water must be added for the juice to be $20\\%$?',
    },
    options: same(['$5$', '$8$', '$10$', '$12$', '$20$']),
    correctAnswer: 'C',
    hint: { es: 'Al añadir agua, la cantidad de jugo no cambia.', en: 'Adding water does not change the amount of juice.' },
    explanation: {
      es: 'Hay $0{,}3 \\cdot 20 = 6$ litros de jugo, y siguen siendo $6$. Si son el $20\\%$ del total, el total es $6 \\div 0{,}2 = 30$ litros. Hay que añadir $10$ litros.',
      en: 'There are $0.3 \\cdot 20 = 6$ liters of juice, and it stays $6$. If that is $20\\%$ of the total, the total is $6 \\div 0.2 = 30$ liters. So $10$ liters must be added.',
    },
  }]),
];
