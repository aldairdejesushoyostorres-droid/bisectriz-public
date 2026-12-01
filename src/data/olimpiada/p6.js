// Olimpiada · 6.º grado de primaria (PLAN F5-1). Original problems: written from
// scratch for this bank, each solved by hand (explanation) and a second time
// independently (check). Format: ./schema.js. No algebra at this level.
//
// Batches 3-4 of ~4 (1-25, 26-50): numbers 15, logic 12, geometry 10, patterns 8,
// counting 5; 17 easy, 17 medium, 16 hard. Figures: scripts/olimpiada/primary-figures.mjs.

const p6 = (n, topic, difficulty, body) => ({
  id: `ol-p6-${String(n).padStart(3, '0')}`,
  stage: 'primary',
  grade: 6,
  topic,
  difficulty,
  ...body,
  source: 'original',
});

const same = (list) => ({ es: list, en: list });

export const P6_PROBLEMS = [
  p6(1, 'numbers', 'easy', {
    question: {
      es: '¿Cuánto es el $25\\%$ de $80$?',
      en: 'What is $25\\%$ of $80$?',
    },
    options: same(['$16$', '$20$', '$25$', '$40$', '$55$']),
    correctAnswer: 'B',
    hint: { es: 'El $25\\%$ es la cuarta parte.', en: '$25\\%$ is a quarter.' },
    explanation: {
      es: 'El $25\\%$ es la cuarta parte, y $80 \\div 4 = 20$.',
      en: '$25\\%$ is a quarter, and $80 \\div 4 = 20$.',
    },
    check: 'Calculé por programa 80 · 25 / 100 = 20.',
  }),

  p6(2, 'numbers', 'easy', {
    question: {
      es: '¿Cuál es el primer número primo mayor que $23$?',
      en: 'What is the first prime number greater than $23$?',
    },
    options: same(['$29$', '$27$', '$25$', '$31$', '$33$']),
    correctAnswer: 'A',
    hint: { es: 'Prueba si $25$ y $27$ se pueden dividir entre algún número.', en: 'Check whether $25$ and $27$ can be divided by some number.' },
    explanation: {
      es: '$25 = 5 \\cdot 5$ y $27 = 3 \\cdot 9$ no son primos; los pares tampoco. $29$ solo se divide entre $1$ y $29$.',
      en: '$25 = 5 \\cdot 5$ and $27 = 3 \\cdot 9$ are not prime; neither are even numbers. $29$ is divisible only by $1$ and $29$.',
    },
    check: 'Busqué por programa desde el 24, probando divisores: el primero sin divisores es 29.',
  }),

  p6(3, 'numbers', 'easy', {
    question: {
      es: 'Una camisa cuesta $40$ dólares y tiene un descuento del $10\\%$. ¿Cuánto se paga?',
      en: 'A shirt costs $40$ dollars and has a $10\\%$ discount. How much do you pay?',
    },
    options: {
      es: ['$30$ dólares', '$34$ dólares', '$36$ dólares', '$38$ dólares', '$44$ dólares'],
      en: ['$30$ dollars', '$34$ dollars', '$36$ dollars', '$38$ dollars', '$44$ dollars'],
    },
    correctAnswer: 'C',
    hint: { es: 'El $10\\%$ de $40$ es la décima parte.', en: '$10\\%$ of $40$ is a tenth.' },
    explanation: {
      es: 'El descuento es $40 \\div 10 = 4$ dólares, y se paga $40 - 4 = 36$ dólares.',
      en: 'The discount is $40 \\div 10 = 4$ dollars, and you pay $40 - 4 = 36$ dollars.',
    },
    check: 'Calculé por programa 40 · 0,9 = 36.',
  }),

  p6(4, 'numbers', 'medium', {
    question: {
      es: 'El promedio de cuatro notas es $12$. Tres de ellas son $8$, $10$ y $15$. ¿Cuál es la cuarta?',
      en: 'The average of four grades is $12$. Three of them are $8$, $10$ and $15$. What is the fourth?',
    },
    options: same(['$11$', '$12$', '$13$', '$14$', '$15$']),
    correctAnswer: 'E',
    hint: { es: 'Si el promedio de cuatro es $12$, ¿cuánto suman las cuatro?', en: 'If the average of four is $12$, what do the four add up to?' },
    explanation: {
      es: 'Las cuatro suman $4 \\cdot 12 = 48$. Las tres conocidas suman $33$, así que la cuarta es $48 - 33 = 15$.',
      en: 'The four add up to $4 \\cdot 12 = 48$. The three known ones add up to $33$, so the fourth is $48 - 33 = 15$.',
    },
    check: 'Probé por programa cuartas notas del 0 al 20: solo con 15 el promedio es 12.',
  }),

  p6(5, 'numbers', 'medium', {
    question: {
      es: 'Dos cintas miden $48$ cm y $72$ cm. Se cortan en trozos todos iguales, lo más largos posible y sin que sobre nada. ¿Cuánto mide cada trozo?',
      en: 'Two ribbons measure $48$ cm and $72$ cm. They are cut into pieces that are all equal, as long as possible, with nothing left over. How long is each piece?',
    },
    options: same(['$6$ cm', '$8$ cm', '$12$ cm', '$24$ cm', '$36$ cm']),
    correctAnswer: 'D',
    hint: { es: 'Busca el mayor número que divida a $48$ y a $72$.', en: 'Look for the largest number that divides both $48$ and $72$.' },
    explanation: {
      es: 'El trozo debe dividir exactamente las dos medidas, y ser lo más grande posible: el máximo común divisor de $48$ y $72$ es $24$.',
      en: 'The piece must divide both lengths exactly and be as large as possible: the greatest common divisor of $48$ and $72$ is $24$.',
    },
    check: 'Probé por programa medidas de 72 hacia abajo: la primera que divide a las dos es 24.',
  }),

  p6(6, 'numbers', 'medium', {
    question: {
      es: 'Un pintor pinta los $\\dfrac{3}{5}$ de una pared en $6$ horas. Trabajando igual, ¿cuántas horas tarda en pintar la pared completa?',
      en: 'A painter paints $\\dfrac{3}{5}$ of a wall in $6$ hours. Working at the same pace, how many hours does it take to paint the whole wall?',
    },
    options: same(['$8$', '$9$', '$15$', '$12$', '$10$']),
    correctAnswer: 'E',
    hint: { es: '¿Cuánto tarda en pintar $\\dfrac{1}{5}$ de la pared?', en: 'How long does it take to paint $\\dfrac{1}{5}$ of the wall?' },
    explanation: {
      es: 'Cada quinto le lleva $6 \\div 3 = 2$ horas, y la pared completa son $5$ quintos: $5 \\cdot 2 = 10$ horas.',
      en: 'Each fifth takes $6 \\div 3 = 2$ hours, and the whole wall is $5$ fifths: $5 \\cdot 2 = 10$ hours.',
    },
    check: 'Calculé por programa con fracciones exactas 6 ÷ (3/5) = 10.',
  }),

  p6(7, 'numbers', 'hard', {
    question: {
      es: '¿Cuántos números de dos cifras son iguales a $4$ veces la suma de sus cifras?',
      en: 'How many two-digit numbers are equal to $4$ times the sum of their digits?',
    },
    options: same(['$1$', '$2$', '$3$', '$4$', '$6$']),
    correctAnswer: 'D',
    hint: { es: 'Tiene que ser múltiplo de $4$: pruébalos, o mira qué relación hay entre las dos cifras.', en: 'It must be a multiple of $4$: try them, or see how the two digits are related.' },
    explanation: {
      es: 'Si las cifras son $a$ y $b$, el número es $10a + b$ y debe ser $4a + 4b$. Eso pasa cuando $6a = 3b$, o sea, cuando $b$ es el doble de $a$: $12$, $24$, $36$ y $48$. Son $4$.',
      en: 'If the digits are $a$ and $b$, the number is $10a + b$ and it must equal $4a + 4b$. That happens when $6a = 3b$, that is, when $b$ is double $a$: $12$, $24$, $36$ and $48$. That makes $4$.',
    },
    check: 'Recorrí por programa los números del 10 al 99: cumplen 12, 24, 36 y 48.',
  }),

  p6(8, 'numbers', 'hard', {
    question: {
      es: 'Un grifo llena un balde en $6$ minutos y otro grifo lo llena en $3$ minutos. Si se abren los dos a la vez, ¿en cuántos minutos se llena el balde?',
      en: 'One tap fills a bucket in $6$ minutes and another tap fills it in $3$ minutes. If both are turned on at once, how many minutes does it take to fill the bucket?',
    },
    options: same(['$1$', '$2$', '$3$', '$4$', '$9$']),
    correctAnswer: 'B',
    hint: { es: '¿Qué parte del balde llena cada grifo en un minuto?', en: 'What fraction of the bucket does each tap fill in one minute?' },
    explanation: {
      es: 'En un minuto, uno llena $\\dfrac{1}{6}$ y el otro $\\dfrac{2}{6}$: juntos, $\\dfrac{3}{6} = \\dfrac{1}{2}$ del balde. El balde se llena en $2$ minutos.',
      en: 'In one minute, one fills $\\dfrac{1}{6}$ and the other $\\dfrac{2}{6}$: together, $\\dfrac{3}{6} = \\dfrac{1}{2}$ of the bucket. It fills in $2$ minutes.',
    },
    check: 'Simulé por programa, con un balde de 6 litros, 1 y 2 litros por minuto: se llena en 2 minutos.',
  }),

  p6(9, 'logic', 'easy', {
    question: {
      es: 'En una fila hay $9$ niños. Ana tiene $3$ niños delante. ¿Cuántos tiene detrás?',
      en: 'There are $9$ children in a line. Ana has $3$ children in front of her. How many are behind her?',
    },
    options: same(['$5$', '$4$', '$3$', '$6$', '$8$']),
    correctAnswer: 'A',
    hint: { es: 'No olvides contar a Ana.', en: 'Do not forget to count Ana.' },
    explanation: {
      es: 'Delante hay $3$ y Ana es $1$. Quedan $9 - 3 - 1 = 5$ detrás.',
      en: 'There are $3$ in front and Ana makes $1$. That leaves $9 - 3 - 1 = 5$ behind.',
    },
    check: 'Coloqué a Ana por programa en el lugar 4 de 9: quedan 5 detrás.',
  }),

  p6(10, 'logic', 'easy', {
    question: {
      es: 'Pedro tiene más canicas que Juan, y Juan tiene las mismas que Luis. ¿Qué es seguro?',
      en: 'Pedro has more marbles than Juan, and Juan has the same number as Luis. What is certain?',
    },
    options: {
      es: ['Luis tiene más que Pedro', 'Pedro tiene más que Luis', 'Pedro tiene el doble que Juan', 'Los tres tienen las mismas', 'Luis no tiene canicas'],
      en: ['Luis has more than Pedro', 'Pedro has more than Luis', 'Pedro has double what Juan has', 'All three have the same', 'Luis has no marbles'],
    },
    correctAnswer: 'B',
    hint: { es: 'Luis y Juan son iguales: cambia uno por otro.', en: 'Luis and Juan are equal: swap one for the other.' },
    explanation: {
      es: 'Como Luis tiene lo mismo que Juan, y Pedro tiene más que Juan, Pedro tiene más que Luis.',
      en: 'Since Luis has the same as Juan, and Pedro has more than Juan, Pedro has more than Luis.',
    },
    check: 'Probé por programa todas las cantidades de 0 a 20 que cumplen las frases: solo la segunda opción se cumple siempre.',
  }),

  p6(11, 'logic', 'medium', {
    question: {
      es: 'Dos dados normales están apilados sobre una mesa, y la cara de arriba muestra $4$. En un dado, las caras opuestas suman $7$. ¿Cuánto suman los puntos de las tres caras horizontales que no se ven?',
      en: 'Two standard dice are stacked on a table, and the top face shows $4$. On a die, opposite faces add up to $7$. What is the total of the three horizontal faces that cannot be seen?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p6-011.svg',
      alt: { es: 'Dos dados apilados sobre una mesa; la cara de arriba muestra 4 puntos.', en: 'Two dice stacked on a table; the top face shows 4 dots.' },
    },
    options: same(['$3$', '$7$', '$14$', '$11$', '$10$']),
    correctAnswer: 'E',
    hint: { es: 'El dado de abajo tiene una cara arriba y otra abajo, y son opuestas.', en: 'The lower die has one face up and one down, and they are opposite.' },
    explanation: {
      es: 'Debajo del $4$ está el $3$, en el dado de arriba. En el dado de abajo, las caras de arriba y de abajo son opuestas: suman $7$. En total, $3 + 7 = 10$.',
      en: 'Under the $4$ is the $3$, on the top die. On the lower die, the top and bottom faces are opposite: they add up to $7$. In total, $3 + 7 = 10$.',
    },
    check: 'Probé por programa las 6 posiciones del dado de abajo: la suma siempre es 10.',
  }),

  p6(12, 'logic', 'medium', {
    question: {
      es: 'Un reloj se atrasa $2$ minutos cada hora. A las $8{:}00$ se pone en hora. ¿Qué hora marca cuando en realidad son las $11{:}00$?',
      en: 'A clock loses $2$ minutes every hour. At $8{:}00$ it is set to the right time. What does it show when it is really $11{:}00$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p6-012.svg',
      alt: { es: 'Un reloj de agujas que marca las 8:00.', en: 'An analog clock showing 8:00.' },
    },
    options: same(['$10{:}52$', '$10{:}54$', '$10{:}56$', '$10{:}58$', '$11{:}06$']),
    correctAnswer: 'B',
    hint: { es: '¿Cuántas horas pasan? ¿Cuánto se atrasa en total?', en: 'How many hours go by? How much does it lose in total?' },
    explanation: {
      es: 'Pasan $3$ horas, y se atrasa $3 \\cdot 2 = 6$ minutos. Marca $6$ minutos antes de las $11{:}00$: las $10{:}54$.',
      en: '$3$ hours go by, and it loses $3 \\cdot 2 = 6$ minutes. It shows $6$ minutes before $11{:}00$: $10{:}54$.',
    },
    check: 'Calculé por programa en minutos: 660 − 3·2 = 654, que son las 10:54.',
  }),

  p6(13, 'logic', 'hard', {
    question: {
      es: 'Ana, Bea, Caro y Dani se sientan en una mesa cuadrada, uno en cada lado. Ana está frente a Bea, y Caro está a la derecha de Ana. ¿Quién está a la derecha de Bea?',
      en: 'Ana, Bea, Caro and Dani sit at a square table, one on each side. Ana is opposite Bea, and Caro is to Ana\'s right. Who is to Bea\'s right?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p6-013.svg',
      alt: { es: 'Una mesa cuadrada vista desde arriba, con Ana en un lado y Bea en el lado de enfrente; los otros dos lugares tienen un signo de interrogación.', en: 'A square table seen from above, with Ana on one side and Bea on the opposite side; the other two seats have a question mark.' },
    },
    options: {
      es: ['Ana', 'Caro', 'Dani', 'Nadie', 'No se puede saber'],
      en: ['Ana', 'Caro', 'Dani', 'Nobody', 'It cannot be known'],
    },
    correctAnswer: 'C',
    hint: { es: 'Haz un dibujo. Bea mira hacia el lado contrario que Ana, así que su derecha es la izquierda de Ana.', en: 'Draw it. Bea faces the opposite way from Ana, so her right is on Ana\'s left.' },
    explanation: {
      es: 'Caro está a la derecha de Ana, así que Dani está a su izquierda. Bea mira hacia Ana, así que la derecha de Bea queda al mismo lado que la izquierda de Ana: allí está Dani.',
      en: 'Caro is to Ana\'s right, so Dani is to her left. Bea faces Ana, so Bea\'s right is on the same side as Ana\'s left: Dani is there.',
    },
    check: 'Coloqué por programa a los cuatro en los lados, numerados en el sentido de las agujas, y comprobé las condiciones en las 24 ordenaciones: siempre es Dani.',
  }),

  p6(14, 'logic', 'hard', {
    question: {
      es: 'Sobre un número del $1$ al $9$ se dicen tres frases: «es par», «es múltiplo de $3$» y «es mayor que $5$». Exactamente dos de ellas son verdaderas. ¿Cuántos números pueden ser?',
      en: 'Three statements are made about a number from $1$ to $9$: "it is even", "it is a multiple of $3$" and "it is greater than $5$". Exactly two of them are true. How many numbers can it be?',
    },
    options: same(['$1$', '$2$', '$3$', '$4$', '$5$']),
    correctAnswer: 'B',
    hint: { es: 'Prueba los nueve números y cuenta cuántas frases cumple cada uno.', en: 'Try the nine numbers and count how many statements each one satisfies.' },
    explanation: {
      es: 'El $6$ cumple las tres. El $8$ cumple «par» y «mayor que $5$». El $9$ cumple «múltiplo de $3$» y «mayor que $5$». Los demás cumplen una o ninguna. Son $2$ números.',
      en: '$6$ satisfies all three. $8$ satisfies "even" and "greater than $5$". $9$ satisfies "multiple of $3$" and "greater than $5$". The others satisfy one or none. That makes $2$ numbers.',
    },
    check: 'Evalué por programa las tres frases para los números del 1 al 9: solo 8 y 9 cumplen exactamente dos.',
  }),

  p6(15, 'geometry', 'easy', {
    question: {
      es: 'Un triángulo tiene una base de $10$ cm y una altura de $6$ cm. ¿Cuál es su área?',
      en: 'A triangle has a base of $10$ cm and a height of $6$ cm. What is its area?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p6-015.svg',
      alt: { es: 'Un triángulo con una base de 10 cm y una altura de 6 cm, dibujada punteada.', en: 'A triangle with a 10 cm base and a 6 cm height, drawn as a dashed line.' },
    },
    options: same(['$16$ cm²', '$30$ cm²', '$32$ cm²', '$60$ cm²', '$120$ cm²']),
    correctAnswer: 'B',
    hint: { es: 'Un triángulo es la mitad de un rectángulo de esa base y esa altura.', en: 'A triangle is half of a rectangle with that base and height.' },
    explanation: {
      es: 'El área es $\\dfrac{10 \\cdot 6}{2} = 30$ cm².',
      en: 'The area is $\\dfrac{10 \\cdot 6}{2} = 30$ cm².',
    },
    check: 'Calculé por programa el área con las coordenadas de los vértices: 30.',
  }),

  p6(16, 'geometry', 'easy', {
    question: {
      es: 'Dos ángulos de un triángulo miden $50^\\circ$ y $60^\\circ$. ¿Cuánto mide el tercero?',
      en: 'Two angles of a triangle measure $50^\\circ$ and $60^\\circ$. What does the third measure?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p6-016.svg',
      alt: { es: 'Un triángulo con dos ángulos marcados, de 50° y 60°; el tercero tiene un signo de interrogación.', en: 'A triangle with two angles marked, 50° and 60°; the third has a question mark.' },
    },
    options: same(['$50^\\circ$', '$60^\\circ$', '$110^\\circ$', '$70^\\circ$', '$80^\\circ$']),
    correctAnswer: 'D',
    hint: { es: 'Los tres ángulos suman $180^\\circ$.', en: 'The three angles add up to $180^\\circ$.' },
    explanation: {
      es: 'Los ángulos de un triángulo suman $180^\\circ$: $180^\\circ - 50^\\circ - 60^\\circ = 70^\\circ$.',
      en: 'The angles of a triangle add up to $180^\\circ$: $180^\\circ - 50^\\circ - 60^\\circ = 70^\\circ$.',
    },
    check: 'Calculé por programa 180 − 50 − 60 = 70.',
  }),

  p6(17, 'geometry', 'medium', {
    question: {
      es: 'Un cuadrado de $6$ cm de lado tiene la misma área que un rectángulo de $4$ cm de ancho. ¿Cuánto mide el largo del rectángulo?',
      en: 'A square with sides of $6$ cm has the same area as a rectangle $4$ cm wide. How long is the rectangle?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p6-017.svg',
      alt: { es: 'Un cuadrado de 6 cm de lado y un rectángulo de 4 cm de ancho cuyo largo tiene un signo de interrogación.', en: 'A square with 6 cm sides and a rectangle 4 cm wide whose length has a question mark.' },
    },
    options: same(['$9$ cm', '$8$ cm', '$6$ cm', '$10$ cm', '$12$ cm']),
    correctAnswer: 'A',
    hint: { es: 'Calcula primero el área del cuadrado.', en: 'First work out the area of the square.' },
    explanation: {
      es: 'El cuadrado tiene $6 \\cdot 6 = 36$ cm². El largo del rectángulo es $36 \\div 4 = 9$ cm.',
      en: 'The square has $6 \\cdot 6 = 36$ cm². The length of the rectangle is $36 \\div 4 = 9$ cm.',
    },
    check: 'Probé por programa largos de 1 a 20: solo con 9 las áreas coinciden.',
  }),

  p6(18, 'geometry', 'medium', {
    question: {
      es: 'Una rueda tiene un radio de $5$ cm. Usando $\\pi \\approx 3{,}14$, ¿cuánto avanza al dar una vuelta completa?',
      en: 'A wheel has a radius of $5$ cm. Using $\\pi \\approx 3.14$, how far does it travel in one full turn?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p6-018.svg',
      alt: { es: 'Una rueda con su radio de 5 cm marcado.', en: 'A wheel with its 5 cm radius marked.' },
    },
    options: {
      es: ['$15{,}7$ cm', '$25$ cm', '$31{,}4$ cm', '$78{,}5$ cm', '$10$ cm'],
      en: ['$15.7$ cm', '$25$ cm', '$31.4$ cm', '$78.5$ cm', '$10$ cm'],
    },
    correctAnswer: 'C',
    hint: { es: 'En una vuelta avanza lo que mide la circunferencia.', en: 'In one turn it travels the length of the circumference.' },
    explanation: {
      es: 'La circunferencia mide $2 \\cdot 3{,}14 \\cdot 5 = 31{,}4$ cm.',
      en: 'The circumference is $2 \\cdot 3.14 \\cdot 5 = 31.4$ cm.',
    },
    check: 'Calculé por programa 2 · 3,14 · 5 = 31,4.',
  }),

  p6(19, 'geometry', 'hard', {
    question: {
      es: 'Una caja sin tapa mide $5$ cm de largo, $4$ cm de ancho y $3$ cm de alto. ¿Cuánto cartón se necesita para hacerla?',
      en: 'A box with no lid is $5$ cm long, $4$ cm wide and $3$ cm high. How much cardboard is needed to make it?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p6-019.svg',
      alt: { es: 'Una caja abierta, sin tapa, de 5 cm de largo, 4 cm de ancho y 3 cm de alto.', en: 'An open box with no lid, 5 cm long, 4 cm wide and 3 cm high.' },
    },
    options: same(['$47$ cm²', '$60$ cm²', '$74$ cm²', '$94$ cm²', '$114$ cm²']),
    correctAnswer: 'C',
    hint: { es: 'Son $5$ caras: el fondo y cuatro lados.', en: 'There are $5$ faces: the bottom and four sides.' },
    explanation: {
      es: 'El fondo mide $5 \\cdot 4 = 20$, dos lados miden $5 \\cdot 3 = 15$ cada uno y los otros dos $4 \\cdot 3 = 12$ cada uno. En total, $20 + 30 + 24 = 74$ cm².',
      en: 'The bottom is $5 \\cdot 4 = 20$, two sides are $5 \\cdot 3 = 15$ each and the other two are $4 \\cdot 3 = 12$ each. In total, $20 + 30 + 24 = 74$ cm².',
    },
    check: 'Conté por programa las caras exteriores de una caja de cubitos sin contar la de arriba: 74.',
  }),

  p6(20, 'patterns', 'easy', {
    question: {
      es: 'En la serie $81, 27, 9, 3, \\dots$, ¿qué número sigue?',
      en: 'In the series $81, 27, 9, 3, \\dots$, which number comes next?',
    },
    options: same(['$0$', '$1$', '$2$', '$\\dfrac{1}{3}$', '$-3$']),
    correctAnswer: 'B',
    hint: { es: '¿Entre cuánto se divide cada número?', en: 'What is each number divided by?' },
    explanation: {
      es: 'Cada número es la tercera parte del anterior: $3 \\div 3 = 1$.',
      en: 'Each number is a third of the one before: $3 \\div 3 = 1$.',
    },
    check: 'Generé por programa la serie dividiendo entre 3: 81, 27, 9, 3, 1.',
  }),

  p6(21, 'patterns', 'medium', {
    question: {
      es: 'En la siguiente serie, ¿qué número sigue?\n$2, 6, 12, 20, 30, \\dots$',
      en: 'In the following series, which number comes next?\n$2, 6, 12, 20, 30, \\dots$',
    },
    options: same(['$36$', '$40$', '$48$', '$44$', '$42$']),
    correctAnswer: 'E',
    hint: { es: 'Mira cuánto se suma cada vez, o fíjate en que $6 = 2 \\cdot 3$ y $12 = 3 \\cdot 4$.', en: 'Look at how much is added each time, or notice that $6 = 2 \\cdot 3$ and $12 = 3 \\cdot 4$.' },
    explanation: {
      es: 'Se suma $4$, $6$, $8$, $10$, y ahora toca $12$: $30 + 12 = 42$. También: $1 \\cdot 2$, $2 \\cdot 3$, $3 \\cdot 4$… hasta $6 \\cdot 7 = 42$.',
      en: 'It adds $4$, $6$, $8$, $10$, and now $12$: $30 + 12 = 42$. Also: $1 \\cdot 2$, $2 \\cdot 3$, $3 \\cdot 4$… up to $6 \\cdot 7 = 42$.',
    },
    check: 'Generé por programa los productos n·(n + 1): el sexto es 42.',
  }),

  p6(22, 'patterns', 'hard', {
    question: {
      es: 'Unas mesas cuadradas se juntan en una fila larga. En $1$ mesa se sientan $4$ personas, en $2$ mesas juntas $6$ y en $3$ mesas juntas $8$. ¿Cuántas mesas hacen falta para sentar a $30$ personas?',
      en: 'Square tables are pushed together in a long row. $1$ table seats $4$ people, $2$ tables together seat $6$ and $3$ tables together seat $8$. How many tables are needed to seat $30$ people?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p6-022.svg',
      alt: { es: 'Mesas cuadradas en fila con personas alrededor: 1 mesa con 4 personas, 2 mesas con 6 y 3 mesas con 8.', en: 'Square tables in a row with people around them: 1 table with 4 people, 2 tables with 6 and 3 tables with 8.' },
    },
    options: same(['$7$', '$13$', '$14$', '$15$', '$28$']),
    correctAnswer: 'C',
    hint: { es: 'Cada mesa nueva añade $2$ puestos.', en: 'Each new table adds $2$ seats.' },
    explanation: {
      es: 'Siempre hay una persona en cada extremo y $2$ por mesa: $2$ más $2$ por el número de mesas. Para $30$ personas: $(30 - 2) \\div 2 = 14$ mesas.',
      en: 'There is always one person at each end and $2$ per table: $2$ plus $2$ times the number of tables. For $30$ people: $(30 - 2) \\div 2 = 14$ tables.',
    },
    check: 'Simulé por programa añadir mesas una a una: con 14 mesas hay 30 puestos.',
  }),

  p6(23, 'patterns', 'hard', {
    question: {
      es: '¿Cuánto vale la siguiente suma?\n$1 + 2 - 3 + 4 + 5 - 6$\n$+ 7 + 8 - 9 + \\dots$\n$+ 28 + 29 - 30$',
      en: 'What is the value of the following sum?\n$1 + 2 - 3 + 4 + 5 - 6$\n$+ 7 + 8 - 9 + \\dots$\n$+ 28 + 29 - 30$',
    },
    options: same(['$0$', '$45$', '$90$', '$135$', '$465$']),
    correctAnswer: 'D',
    hint: { es: 'Agrupa de tres en tres y mira qué da cada grupo.', en: 'Group them in threes and see what each group gives.' },
    explanation: {
      es: 'Los grupos dan $0$, $3$, $6$, $9$, …, y hay $10$ grupos. El último es $28 + 29 - 30 = 27$. La suma es $3 \\cdot (0 + 1 + \\dots + 9) = 3 \\cdot 45 = 135$.',
      en: 'The groups give $0$, $3$, $6$, $9$, …, and there are $10$ groups. The last is $28 + 29 - 30 = 27$. The sum is $3 \\cdot (0 + 1 + \\dots + 9) = 3 \\cdot 45 = 135$.',
    },
    check: 'Sumé por programa los 30 términos con sus signos: 135.',
  }),

  p6(24, 'counting', 'easy', {
    question: {
      es: 'Una heladería tiene $4$ sabores y quieres una copa con $2$ sabores distintos. ¿Cuántas parejas de sabores puedes elegir?',
      en: 'An ice cream shop has $4$ flavors and you want a cup with $2$ different flavors. How many pairs of flavors can you choose?',
    },
    options: same(['$4$', '$6$', '$8$', '$12$', '$16$']),
    correctAnswer: 'B',
    hint: { es: 'Llámalos $A$, $B$, $C$ y $D$, y escribe las parejas sin repetir.', en: 'Call them $A$, $B$, $C$ and $D$, and write out the pairs without repeating.' },
    explanation: {
      es: 'Las parejas son $AB$, $AC$, $AD$, $BC$, $BD$ y $CD$: $6$ en total.',
      en: 'The pairs are $AB$, $AC$, $AD$, $BC$, $BD$ and $CD$: $6$ in total.',
    },
    check: 'Generé por programa los subconjuntos de 2 sabores: 6.',
  }),

  p6(25, 'counting', 'hard', {
    question: {
      es: 'Las calles de una ciudad forman una cuadrícula. Para ir de la casa a la escuela hay que andar $3$ cuadras al este y $2$ al norte, en cualquier orden. ¿Cuántos caminos distintos hay?',
      en: 'The streets of a city form a grid. To get from home to school you walk $3$ blocks east and $2$ north, in any order. How many different routes are there?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p6-025.svg',
      alt: { es: 'Calles en cuadrícula: la casa está en la esquina de abajo a la izquierda y la escuela, 3 cuadras al este y 2 al norte. Una flecha señala el norte.', en: 'Streets in a grid: home is at the bottom-left corner and the school is 3 blocks east and 2 north. An arrow points north.' },
    },
    options: same(['$10$', '$6$', '$5$', '$12$', '$20$']),
    correctAnswer: 'A',
    hint: { es: 'Un camino son $5$ pasos. Decide en cuáles dos vas al norte.', en: 'A route is $5$ steps. Decide on which two you go north.' },
    explanation: {
      es: 'Cada camino son $5$ cuadras, y basta elegir cuáles dos van al norte. Las parejas de lugares entre $5$ son $\\dfrac{5 \\cdot 4}{2} = 10$.',
      en: 'Each route is $5$ blocks, and you only need to choose which two go north. The pairs of places among $5$ are $\\dfrac{5 \\cdot 4}{2} = 10$.',
    },
    check: 'Recorrí por programa las 32 sucesiones de 5 pasos: 10 tienen 3 al este y 2 al norte.',
  }),

  // Batch 4 of ~4 (25): numbers 7, logic 6, geometry 5, patterns 4, counting 3;
  // 8 easy, 9 medium, 8 hard. Closes the grade: 50 of 50.
  p6(26, 'numbers', 'easy', {
    question: {
      es: '¿Cuánto es $0{,}25 + 0{,}5$?',
      en: 'What is $0.25 + 0.5$?',
    },
    options: {
      es: ['$0{,}75$', '$0{,}3$', '$0{,}7$', '$0{,}55$', '$1$'],
      en: ['$0.75$', '$0.3$', '$0.7$', '$0.55$', '$1$'],
    },
    correctAnswer: 'A',
    hint: { es: '$0{,}5$ es lo mismo que $0{,}50$.', en: '$0.5$ is the same as $0.50$.' },
    explanation: {
      es: 'Como $0{,}5 = 0{,}50$, la suma es $0{,}25 + 0{,}50 = 0{,}75$.',
      en: 'Since $0.5 = 0.50$, the sum is $0.25 + 0.50 = 0.75$.',
    },
    check: 'Sumé por programa como fracciones exactas: 1/4 + 1/2 = 3/4.',
  }),

  p6(27, 'numbers', 'easy', {
    question: {
      es: '¿Cuánto son los $\\dfrac{3}{4}$ de $60$?',
      en: 'What is $\\dfrac{3}{4}$ of $60$?',
    },
    options: same(['$15$', '$30$', '$40$', '$45$', '$80$']),
    correctAnswer: 'D',
    hint: { es: 'Calcula primero la cuarta parte de $60$.', en: 'First work out a quarter of $60$.' },
    explanation: {
      es: 'La cuarta parte de $60$ es $15$, y tres cuartas partes son $3 \\cdot 15 = 45$.',
      en: 'A quarter of $60$ is $15$, and three quarters are $3 \\cdot 15 = 45$.',
    },
    check: 'Calculé por programa 60 · 3 / 4 = 45.',
  }),

  p6(28, 'numbers', 'easy', {
    question: {
      es: '¿Cuál es el menor número que es múltiplo de $6$ y también de $9$?',
      en: 'What is the smallest number that is a multiple of both $6$ and $9$?',
    },
    options: same(['$15$', '$18$', '$27$', '$36$', '$54$']),
    correctAnswer: 'B',
    hint: { es: 'Escribe los múltiplos de $9$ y mira cuál es múltiplo de $6$.', en: 'Write the multiples of $9$ and see which is a multiple of $6$.' },
    explanation: {
      es: 'Los múltiplos de $9$ son $9, 18, 27, \\dots$, y el primero que se divide entre $6$ es $18$.',
      en: 'The multiples of $9$ are $9, 18, 27, \\dots$, and the first one divisible by $6$ is $18$.',
    },
    check: 'Busqué por programa desde el 1 el primer número divisible entre 6 y entre 9: 18.',
  }),

  p6(29, 'numbers', 'medium', {
    question: {
      es: 'Una receta usa $2$ tazas de harina por cada $3$ tazas de leche. Si se usan $12$ tazas de harina, ¿cuántas tazas de leche hacen falta?',
      en: 'A recipe uses $2$ cups of flour for every $3$ cups of milk. If $12$ cups of flour are used, how many cups of milk are needed?',
    },
    options: same(['$8$', '$13$', '$15$', '$24$', '$18$']),
    correctAnswer: 'E',
    hint: { es: '¿Cuántas veces cabe $2$ en $12$?', en: 'How many times does $2$ go into $12$?' },
    explanation: {
      es: 'Las $12$ tazas de harina son $6$ veces las $2$ de la receta, así que la leche también se multiplica por $6$: $3 \\cdot 6 = 18$.',
      en: 'The $12$ cups of flour are $6$ times the recipe\'s $2$, so the milk is multiplied by $6$ too: $3 \\cdot 6 = 18$.',
    },
    check: 'Calculé por programa la proporción con fracciones exactas: 12 · 3 / 2 = 18.',
  }),

  p6(30, 'numbers', 'medium', {
    question: {
      es: 'Un auto recorre $150$ km en $2$ horas y media, siempre a la misma velocidad. ¿Cuántos kilómetros recorre en una hora?',
      en: 'A car travels $150$ km in $2$ and a half hours, always at the same speed. How many kilometers does it travel in one hour?',
    },
    options: same(['$50$', '$60$', '$65$', '$75$', '$100$']),
    correctAnswer: 'B',
    hint: { es: 'En $5$ medias horas recorre $150$ km.', en: 'It covers $150$ km in $5$ half hours.' },
    explanation: {
      es: 'Dos horas y media son $5$ medias horas: cada media hora recorre $150 \\div 5 = 30$ km, y en una hora $60$ km.',
      en: 'Two and a half hours are $5$ half hours: each half hour it covers $150 \\div 5 = 30$ km, and in one hour $60$ km.',
    },
    check: 'Calculé por programa 150 ÷ 2,5 = 60.',
  }),

  p6(31, 'numbers', 'hard', {
    question: {
      es: 'Ana gastó $\\dfrac{1}{3}$ de su dinero en un libro y $\\dfrac{1}{4}$ de lo que le quedaba en una revista. Le quedaron $30$ dólares. ¿Cuánto tenía al principio?',
      en: 'Ana spent $\\dfrac{1}{3}$ of her money on a book and $\\dfrac{1}{4}$ of what she had left on a magazine. She was left with $30$ dollars. How much did she have at first?',
    },
    options: {
      es: ['$45$ dólares', '$50$ dólares', '$72$ dólares', '$60$ dólares', '$90$ dólares'],
      en: ['$45$ dollars', '$50$ dollars', '$72$ dollars', '$60$ dollars', '$90$ dollars'],
    },
    correctAnswer: 'D',
    hint: { es: 'Trabaja hacia atrás desde los $30$ dólares.', en: 'Work backwards from the $30$ dollars.' },
    explanation: {
      es: 'Los $30$ dólares son los $\\dfrac{3}{4}$ de lo que tenía antes de la revista: $40$ dólares. Y esos $40$ son los $\\dfrac{2}{3}$ del dinero inicial: $60$ dólares.',
      en: 'The $30$ dollars are $\\dfrac{3}{4}$ of what she had before the magazine: $40$ dollars. And those $40$ are $\\dfrac{2}{3}$ of the starting money: $60$ dollars.',
    },
    check: 'Probé por programa cantidades iniciales de 1 a 200 con fracciones exactas: solo con 60 quedan 30.',
  }),

  p6(32, 'numbers', 'hard', {
    question: {
      es: '¿Cuántos números del $1$ al $30$ tienen exactamente $3$ divisores?',
      en: 'How many numbers from $1$ to $30$ have exactly $3$ divisors?',
    },
    options: same(['$3$', '$2$', '$4$', '$5$', '$10$']),
    correctAnswer: 'A',
    hint: { es: 'Mira los divisores de $4$ y de $9$. ¿Qué tienen en común?', en: 'Look at the divisors of $4$ and $9$. What do they have in common?' },
    explanation: {
      es: 'Solo tienen $3$ divisores los cuadrados de números primos: $4$ (divisores $1, 2, 4$), $9$ y $25$. El siguiente sería $49$. Son $3$.',
      en: 'Only the squares of primes have $3$ divisors: $4$ (divisors $1, 2, 4$), $9$ and $25$. The next would be $49$. That makes $3$.',
    },
    check: 'Conté por programa los divisores de cada número del 1 al 30: solo 4, 9 y 25 tienen 3.',
  }),

  p6(33, 'logic', 'easy', {
    question: {
      es: 'Mi edad es un número par. Tengo más de $10$ años y menos de $13$. ¿Cuántos años tengo?',
      en: 'My age is an even number. I am more than $10$ and less than $13$ years old. How old am I?',
    },
    options: same(['$10$', '$11$', '$12$', '$13$', '$14$']),
    correctAnswer: 'C',
    hint: { es: 'Entre $10$ y $13$ solo hay dos números.', en: 'There are only two numbers between $10$ and $13$.' },
    explanation: {
      es: 'Entre $10$ y $13$ están $11$ y $12$, y el par es $12$.',
      en: 'Between $10$ and $13$ are $11$ and $12$, and the even one is $12$.',
    },
    check: 'Filtré por programa los números del 1 al 30 con las dos condiciones: solo queda 12.',
  }),

  p6(34, 'logic', 'easy', {
    question: {
      es: 'Una moneda normal se lanza tres veces y sale cara las tres. ¿Qué es cierto sobre el cuarto lanzamiento?',
      en: 'A fair coin is tossed three times and lands heads all three times. What is true about the fourth toss?',
    },
    options: {
      es: ['Tiene que salir cara', 'Tiene que salir sello', 'Es más probable sello', 'Es más probable cara', 'Cara y sello son igual de probables'],
      en: ['It must be heads', 'It must be tails', 'Tails is more likely', 'Heads is more likely', 'Heads and tails are equally likely'],
    },
    correctAnswer: 'E',
    hint: { es: '¿La moneda recuerda lo que pasó antes?', en: 'Does the coin remember what happened before?' },
    explanation: {
      es: 'Cada lanzamiento es independiente: la moneda no recuerda. Cara y sello tienen siempre la misma probabilidad.',
      en: 'Each toss is independent: the coin does not remember. Heads and tails always have the same probability.',
    },
    check: 'Simulé por programa las 16 sucesiones de cuatro lanzamientos: de las que empiezan con tres caras, una acaba en cara y otra en sello.',
  }),

  p6(35, 'logic', 'medium', {
    question: {
      es: 'Si $5$ gatos atrapan $5$ ratones en $5$ minutos, ¿cuántos minutos tarda $1$ gato en atrapar $1$ ratón?',
      en: 'If $5$ cats catch $5$ mice in $5$ minutes, how many minutes does $1$ cat take to catch $1$ mouse?',
    },
    options: same(['$1$', '$5$', '$10$', '$20$', '$25$']),
    correctAnswer: 'B',
    hint: { es: 'Piensa en lo que hace cada gato durante esos $5$ minutos.', en: 'Think about what each cat does during those $5$ minutes.' },
    explanation: {
      es: 'En esos $5$ minutos, cada uno de los $5$ gatos atrapa $1$ ratón. Así que $1$ gato tarda $5$ minutos en atrapar $1$ ratón.',
      en: 'In those $5$ minutes, each of the $5$ cats catches $1$ mouse. So $1$ cat takes $5$ minutes to catch $1$ mouse.',
    },
    check: 'Calculé por programa la rapidez: 5 ratones / (5 gatos · 5 min) = 1/5 por gato y minuto, o sea, 5 minutos.',
  }),

  p6(36, 'logic', 'medium', {
    question: {
      es: 'En un edificio, subir del piso $1$ al piso $3$ por la escalera toma $30$ segundos. A ese ritmo, ¿cuántos segundos toma subir del piso $1$ al piso $7$?',
      en: 'In a building, climbing the stairs from floor $1$ to floor $3$ takes $30$ seconds. At that pace, how many seconds does it take to climb from floor $1$ to floor $7$?',
    },
    options: same(['$60$', '$70$', '$75$', '$105$', '$90$']),
    correctAnswer: 'E',
    hint: { es: '¿Cuántos tramos de escalera hay del piso $1$ al $3$?', en: 'How many flights of stairs are there from floor $1$ to floor $3$?' },
    explanation: {
      es: 'Del piso $1$ al $3$ hay $2$ tramos, así que cada tramo toma $15$ segundos. Del $1$ al $7$ hay $6$ tramos: $6 \\cdot 15 = 90$ segundos.',
      en: 'From floor $1$ to floor $3$ there are $2$ flights, so each flight takes $15$ seconds. From $1$ to $7$ there are $6$ flights: $6 \\cdot 15 = 90$ seconds.',
    },
    check: 'Calculé por programa los tramos como diferencia de pisos: 30/2 · 6 = 90.',
  }),

  p6(37, 'logic', 'hard', {
    question: {
      es: 'Un vendedor compra un reloj por $7$ dólares y lo vende por $8$. Luego lo recompra por $9$ y lo vende por $10$. ¿Cuánto gana en total?',
      en: 'A seller buys a watch for $7$ dollars and sells it for $8$. Then he buys it back for $9$ and sells it for $10$. How much does he make in total?',
    },
    options: {
      es: ['$1$ dólar', '$3$ dólares', '$2$ dólares', '$4$ dólares', 'No gana nada'],
      en: ['$1$ dollar', '$3$ dollars', '$2$ dollars', '$4$ dollars', 'He makes nothing'],
    },
    correctAnswer: 'C',
    hint: { es: 'Cuenta todo lo que paga y todo lo que cobra.', en: 'Count everything he pays and everything he gets.' },
    explanation: {
      es: 'Paga $7 + 9 = 16$ dólares y cobra $8 + 10 = 18$. Gana $18 - 16 = 2$ dólares: $1$ en cada venta.',
      en: 'He pays $7 + 9 = 16$ dollars and gets $8 + 10 = 18$. He makes $18 - 16 = 2$ dollars: $1$ on each sale.',
    },
    check: 'Simulé por programa la caja del vendedor, operación por operación: termina con 2 dólares más.',
  }),

  p6(38, 'logic', 'hard', {
    question: {
      es: 'Dos padres y dos hijos comieron $3$ huevos, uno cada uno, y ninguno se quedó sin comer. ¿Cuántas personas había?',
      en: 'Two fathers and two sons ate $3$ eggs, one each, and nobody went without. How many people were there?',
    },
    options: same(['$2$', '$3$', '$4$', '$5$', '$6$']),
    correctAnswer: 'B',
    hint: { es: 'Una misma persona puede ser padre e hijo a la vez.', en: 'One person can be both a father and a son.' },
    explanation: {
      es: 'Había $3$ personas: un abuelo, su hijo y su nieto. El hijo es padre e hijo a la vez, así que hay dos padres y dos hijos.',
      en: 'There were $3$ people: a grandfather, his son and his grandson. The son is both father and son, so there are two fathers and two sons.',
    },
    check: 'Comprobé por programa la cadena abuelo → padre → hijo: tiene 2 padres, 2 hijos y 3 personas.',
  }),

  p6(39, 'geometry', 'easy', {
    question: {
      es: 'Un rombo tiene lados de $7$ cm. ¿Cuál es su perímetro?',
      en: 'A rhombus has sides of $7$ cm. What is its perimeter?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p6-039.svg',
      alt: { es: 'Un rombo con uno de sus lados marcado: 7 cm.', en: 'A rhombus with one of its sides marked: 7 cm.' },
    },
    options: same(['$14$ cm', '$21$ cm', '$28$ cm', '$35$ cm', '$49$ cm']),
    correctAnswer: 'C',
    hint: { es: 'Un rombo tiene cuatro lados iguales.', en: 'A rhombus has four equal sides.' },
    explanation: {
      es: 'Sus $4$ lados son iguales: $4 \\cdot 7 = 28$ cm.',
      en: 'Its $4$ sides are equal: $4 \\cdot 7 = 28$ cm.',
    },
    check: 'Calculé por programa 4 · 7 = 28.',
  }),

  p6(40, 'geometry', 'easy', {
    question: {
      es: '¿Cuál es el volumen de un cubo de $3$ cm de arista?',
      en: 'What is the volume of a cube with edges of $3$ cm?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p6-040.svg',
      alt: { es: 'Un cubo con una de sus aristas marcada: 3 cm.', en: 'A cube with one of its edges marked: 3 cm.' },
    },
    options: same(['$9$ cm³', '$12$ cm³', '$18$ cm³', '$27$ cm³', '$54$ cm³']),
    correctAnswer: 'D',
    hint: { es: 'Multiplica las tres medidas del cubo.', en: 'Multiply the three measurements of the cube.' },
    explanation: {
      es: 'El volumen es $3 \\cdot 3 \\cdot 3 = 27$ cm³.',
      en: 'The volume is $3 \\cdot 3 \\cdot 3 = 27$ cm³.',
    },
    check: 'Conté por programa los cubitos de 1 cm de un cubo de 3 por 3 por 3: 27.',
  }),

  p6(41, 'geometry', 'medium', {
    question: {
      es: 'Tres ángulos de un cuadrilátero miden $90^\\circ$, $100^\\circ$ y $80^\\circ$. ¿Cuánto mide el cuarto?',
      en: 'Three angles of a quadrilateral measure $90^\\circ$, $100^\\circ$ and $80^\\circ$. What does the fourth measure?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p6-041.svg',
      alt: { es: 'Un cuadrilátero con tres ángulos marcados, de 90°, 100° y 80°; el cuarto tiene un signo de interrogación.', en: 'A quadrilateral with three angles marked, 90°, 100° and 80°; the fourth has a question mark.' },
    },
    options: same(['$90^\\circ$', '$80^\\circ$', '$100^\\circ$', '$110^\\circ$', '$180^\\circ$']),
    correctAnswer: 'A',
    hint: { es: 'Un cuadrilátero se parte en dos triángulos.', en: 'A quadrilateral splits into two triangles.' },
    explanation: {
      es: 'Un cuadrilátero son dos triángulos, así que sus ángulos suman $360^\\circ$. Los tres conocidos suman $270^\\circ$, y el cuarto mide $90^\\circ$.',
      en: 'A quadrilateral is two triangles, so its angles add up to $360^\\circ$. The three known ones add up to $270^\\circ$, and the fourth is $90^\\circ$.',
    },
    check: 'Calculé por programa 2·180 − 90 − 100 − 80 = 90.',
  }),

  p6(42, 'geometry', 'medium', {
    question: {
      es: 'En un mapa, $1$ cm representa $5$ km. Dos pueblos están a $3{,}5$ cm en el mapa. ¿Cuál es la distancia real?',
      en: 'On a map, $1$ cm represents $5$ km. Two towns are $3.5$ cm apart on the map. What is the real distance?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p6-042.svg',
      alt: { es: 'Un mapa con dos pueblos unidos por una línea punteada con un signo de interrogación, y una escala en la que 1 cm equivale a 5 km.', en: 'A map with two towns joined by a dashed line with a question mark, and a scale where 1 cm stands for 5 km.' },
    },
    options: {
      es: ['$8{,}5$ km', '$15$ km', '$20$ km', '$17{,}5$ km', '$35$ km'],
      en: ['$8.5$ km', '$15$ km', '$20$ km', '$17.5$ km', '$35$ km'],
    },
    correctAnswer: 'D',
    hint: { es: 'Multiplica los centímetros por $5$.', en: 'Multiply the centimeters by $5$.' },
    explanation: {
      es: 'Cada centímetro son $5$ km: $3{,}5 \\cdot 5 = 17{,}5$ km.',
      en: 'Each centimeter is $5$ km: $3.5 \\cdot 5 = 17.5$ km.',
    },
    check: 'Calculé por programa 3,5 · 5 = 17,5.',
  }),

  p6(43, 'geometry', 'hard', {
    question: {
      es: 'Un rectángulo se parte en dos cuadrados iguales. El perímetro del rectángulo es $36$ cm. ¿Cuál es su área?',
      en: 'A rectangle is split into two equal squares. The perimeter of the rectangle is $36$ cm. What is its area?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p6-043.svg',
      alt: { es: 'Un rectángulo partido por una línea punteada en dos cuadrados iguales.', en: 'A rectangle split by a dashed line into two equal squares.' },
    },
    options: same(['$36$ cm²', '$54$ cm²', '$72$ cm²', '$81$ cm²', '$144$ cm²']),
    correctAnswer: 'C',
    hint: { es: 'Si el cuadrado tiene lado $L$, el rectángulo mide $2L$ por $L$.', en: 'If the square has side $L$, the rectangle measures $2L$ by $L$.' },
    explanation: {
      es: 'El perímetro del rectángulo son $6$ lados de cuadrado, así que cada lado mide $36 \\div 6 = 6$ cm. El rectángulo mide $12$ por $6$ cm: $72$ cm².',
      en: 'The perimeter of the rectangle is $6$ square sides, so each side is $36 \\div 6 = 6$ cm. The rectangle measures $12$ by $6$ cm: $72$ cm².',
    },
    check: 'Probé por programa lados del 1 al 20: solo con 6 el perímetro es 36, y el área es 72.',
  }),

  p6(44, 'patterns', 'easy', {
    question: {
      es: 'En la serie $5, 8, 11, 14, \\dots$, ¿qué número sigue?',
      en: 'In the series $5, 8, 11, 14, \\dots$, which number comes next?',
    },
    options: same(['$15$', '$16$', '$18$', '$17$', '$28$']),
    correctAnswer: 'D',
    hint: { es: '¿Cuánto se suma cada vez?', en: 'How much is added each time?' },
    explanation: {
      es: 'Cada número es $3$ más que el anterior: $14 + 3 = 17$.',
      en: 'Each number is $3$ more than the one before: $14 + 3 = 17$.',
    },
    check: 'Generé por programa la serie sumando 3: 5, 8, 11, 14, 17.',
  }),

  p6(45, 'patterns', 'medium', {
    question: {
      es: 'En la siguiente serie, ¿qué número sigue?\n$1, 3, 7, 15, 31, \\dots$',
      en: 'In the following series, which number comes next?\n$1, 3, 7, 15, 31, \\dots$',
    },
    options: same(['$47$', '$62$', '$63$', '$64$', '$93$']),
    correctAnswer: 'C',
    hint: { es: 'Mira las diferencias, o prueba a doblar cada número.', en: 'Look at the differences, or try doubling each number.' },
    explanation: {
      es: 'Cada número es el doble del anterior más $1$: $31 \\cdot 2 + 1 = 63$. Las diferencias lo confirman: $2, 4, 8, 16, 32$.',
      en: 'Each number is double the one before plus $1$: $31 \\cdot 2 + 1 = 63$. The differences confirm it: $2, 4, 8, 16, 32$.',
    },
    check: 'Generé por programa la serie sumando las potencias de 2: el sexto término es 63.',
  }),

  p6(46, 'patterns', 'medium', {
    question: {
      es: 'En un collar, las cuentas siguen el orden rojo, azul, azul, verde, y se repite. ¿Cuántas cuentas azules hay entre las primeras $30$?',
      en: 'On a necklace, the beads follow the order red, blue, blue, green, repeating. How many blue beads are there among the first $30$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p6-046.svg',
      alt: { es: 'Un collar de cuentas en el orden rojo, azul, azul, verde, que se repite.', en: 'A necklace of beads in the order red, blue, blue, green, repeating.' },
    },
    options: same(['$14$', '$10$', '$16$', '$20$', '$15$']),
    correctAnswer: 'E',
    hint: { es: 'Cada bloque de $4$ tiene $2$ azules. Fíjate bien en las que sobran.', en: 'Each block of $4$ has $2$ blue beads. Look carefully at the ones left over.' },
    explanation: {
      es: 'Las primeras $28$ cuentas forman $7$ bloques, con $14$ azules. Quedan dos cuentas: roja y azul. En total, $15$.',
      en: 'The first $28$ beads form $7$ blocks, with $14$ blue ones. Two beads remain: red and blue. In total, $15$.',
    },
    check: 'Generé por programa las 30 cuentas y conté las azules: 15.',
  }),

  p6(47, 'patterns', 'hard', {
    question: {
      es: '¿Cuánto vale la siguiente suma?\n$\\dfrac{1}{2} + \\dfrac{1}{6} + \\dfrac{1}{12} + \\dfrac{1}{20}$',
      en: 'What is the value of the following sum?\n$\\dfrac{1}{2} + \\dfrac{1}{6} + \\dfrac{1}{12} + \\dfrac{1}{20}$',
    },
    options: same(['$\\dfrac{3}{5}$', '$\\dfrac{4}{5}$', '$\\dfrac{2}{3}$', '$\\dfrac{3}{4}$', '$\\dfrac{5}{6}$']),
    correctAnswer: 'B',
    hint: { es: 'Fíjate: $\\dfrac{1}{6} = \\dfrac{1}{2} - \\dfrac{1}{3}$.', en: 'Notice: $\\dfrac{1}{6} = \\dfrac{1}{2} - \\dfrac{1}{3}$.' },
    explanation: {
      es: 'Cada fracción es una resta: $1 - \\dfrac{1}{2}$, $\\dfrac{1}{2} - \\dfrac{1}{3}$, $\\dfrac{1}{3} - \\dfrac{1}{4}$, $\\dfrac{1}{4} - \\dfrac{1}{5}$. Al sumar se cancela casi todo y queda $1 - \\dfrac{1}{5} = \\dfrac{4}{5}$.',
      en: 'Each fraction is a difference: $1 - \\dfrac{1}{2}$, $\\dfrac{1}{2} - \\dfrac{1}{3}$, $\\dfrac{1}{3} - \\dfrac{1}{4}$, $\\dfrac{1}{4} - \\dfrac{1}{5}$. When added, almost everything cancels and $1 - \\dfrac{1}{5} = \\dfrac{4}{5}$ is left.',
    },
    check: 'Sumé por programa con denominador común 60: 30 + 10 + 5 + 3 = 48, y 48/60 = 4/5.',
  }),

  p6(48, 'counting', 'hard', {
    question: {
      es: '¿Cuántos números de tres cifras distintas se pueden escribir con las cifras $0$, $1$, $2$ y $3$?',
      en: 'How many three-digit numbers with different digits can be written using the digits $0$, $1$, $2$ and $3$?',
    },
    options: same(['$24$', '$12$', '$18$', '$27$', '$48$']),
    correctAnswer: 'C',
    hint: { es: 'El $0$ no puede ir primero.', en: '$0$ cannot go first.' },
    explanation: {
      es: 'La primera cifra puede ser $1$, $2$ o $3$: $3$ opciones. La segunda, cualquiera de las $3$ restantes, y la tercera, una de las $2$ que quedan: $3 \\cdot 3 \\cdot 2 = 18$.',
      en: 'The first digit can be $1$, $2$ or $3$: $3$ choices. The second, any of the remaining $3$, and the third, one of the $2$ left: $3 \\cdot 3 \\cdot 2 = 18$.',
    },
    check: 'Recorrí por programa los números del 100 al 999 y conté los que cumplen: 18.',
  }),

  p6(49, 'counting', 'medium', {
    question: {
      es: 'Una bandera tiene $3$ franjas horizontales. Hay $4$ colores disponibles y cada franja debe ser de un color distinto. ¿Cuántas banderas se pueden hacer?',
      en: 'A flag has $3$ horizontal stripes. There are $4$ colors available and each stripe must be a different color. How many flags can be made?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p6-049.svg',
      alt: { es: 'Una bandera con tres franjas horizontales en blanco, para colorear.', en: 'A flag with three blank horizontal stripes, to be colored.' },
    },
    options: same(['$12$', '$16$', '$64$', '$24$', '$81$']),
    correctAnswer: 'D',
    hint: { es: '¿Cuántas opciones hay para la primera franja? ¿Y para la segunda?', en: 'How many choices are there for the first stripe? And for the second?' },
    explanation: {
      es: 'La franja de arriba puede ser de $4$ colores, la del medio de $3$ y la de abajo de $2$: $4 \\cdot 3 \\cdot 2 = 24$.',
      en: 'The top stripe can be any of $4$ colors, the middle one $3$ and the bottom one $2$: $4 \\cdot 3 \\cdot 2 = 24$.',
    },
    check: 'Generé por programa todas las banderas con tres colores distintos: 24.',
  }),

  p6(50, 'counting', 'hard', {
    question: {
      es: 'Tienes monedas de $1$, de $2$ y de $5$, y muchas de cada una. ¿De cuántas maneras distintas puedes pagar exactamente $10$? (El orden no importa.)',
      en: 'You have coins of $1$, $2$ and $5$, and many of each. In how many different ways can you pay exactly $10$? (Order does not matter.)',
    },
    options: same(['$10$', '$6$', '$8$', '$12$', '$15$']),
    correctAnswer: 'A',
    hint: { es: 'Separa los casos según cuántas monedas de $5$ uses.', en: 'Split into cases by how many $5$ coins you use.' },
    explanation: {
      es: 'Con dos monedas de $5$ hay $1$ manera. Con una, faltan $5$: de $0$ a $2$ monedas de $2$, $3$ maneras. Con ninguna, faltan $10$: de $0$ a $5$ monedas de $2$, $6$ maneras. En total, $1 + 3 + 6 = 10$.',
      en: 'With two $5$ coins there is $1$ way. With one, $5$ are missing: from $0$ to $2$ coins of $2$, $3$ ways. With none, $10$ are missing: from $0$ to $5$ coins of $2$, $6$ ways. In total, $1 + 3 + 6 = 10$.',
    },
    check: 'Recorrí por programa todas las combinaciones de monedas que suman 10: 10.',
  }),
];
