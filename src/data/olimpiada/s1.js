// Olimpiada · 1.º año de secundaria (PLAN F4-2). Original problems: written from
// scratch for this bank, each solved by hand (explanation) and a second time
// independently (check). Format: ./schema.js.
//
// Batch 1/8 (25): numbers 6, logic 5, geometry 5, counting 4, patterns 3, algebra 2;
// 9 easy, 8 medium, 8 hard. Figures: scripts/olimpiada/secondary-figures.mjs.
// Batch 2/8 (15, completes the year at 40): numbers 4, logic 3, geometry 3,
// counting 2, algebra 2, patterns 1; 5 easy, 5 medium, 5 hard. Figures: scripts/olimpiada/secondary-figures.mjs.
// Part 2 (20, 2026-11-13, the year grows to 60): problems where the figure is the data;
// numbers 5, logic 4, geometry 4, counting 3, patterns 2, algebra 2; 6 easy, 7 medium, 7 hard.

const s1 = (n, topic, difficulty, body) => ({
  id: `ol-s1-${String(n).padStart(3, '0')}`,
  stage: 'secondary',
  grade: 1,
  topic,
  difficulty,
  ...body,
  source: 'original',
});

const same = (list) => ({ es: list, en: list });

export const S1_PROBLEMS = [
  s1(1, 'numbers', 'easy', {
    question: {
      es: '¿Cuánto vale la siguiente expresión?\n$2 + 0 + 2 + 6 + 2 \\times 0 \\times 2 \\times 6$',
      en: 'What is the value of the following expression?\n$2 + 0 + 2 + 6 + 2 \\times 0 \\times 2 \\times 6$',
    },
    options: same(['$0$', '$10$', '$20$', '$96$', '$106$']),
    correctAnswer: 'B',
    hint: {
      es: 'Las multiplicaciones se hacen antes que las sumas.',
      en: 'Multiplications come before additions.',
    },
    explanation: {
      es: 'El producto $2 \\times 0 \\times 2 \\times 6$ vale $0$ porque tiene un factor $0$. Queda $2 + 0 + 2 + 6 + 0 = 10$.',
      en: 'The product $2 \\times 0 \\times 2 \\times 6$ is $0$ because one factor is $0$. That leaves $2 + 0 + 2 + 6 + 0 = 10$.',
    },
    check: 'Evaluado en código con la precedencia normal: 10.',
  }),

  s1(2, 'numbers', 'easy', {
    question: {
      es: 'Un número de tres cifras tiene las tres cifras distintas y sus cifras suman $6$. ¿Cuál es el mayor número posible?',
      en: 'A three-digit number has three different digits, and its digits add up to $6$. What is the largest such number?',
    },
    options: same(['$321$', '$420$', '$501$', '$510$', '$600$']),
    correctAnswer: 'D',
    hint: {
      es: 'Pon la cifra más grande posible en las centenas, pero sin repetir cifras.',
      en: 'Put the largest possible digit in the hundreds place, without repeating digits.',
    },
    explanation: {
      es: 'Con $6$ en las centenas las otras dos cifras serían $0$ y $0$, que se repiten. Con $5$ quedan $1$ y $0$, y el mayor orden es $510$.',
      en: 'With $6$ in the hundreds place the other two digits would be $0$ and $0$, which repeat. With $5$ the others are $1$ and $0$, and the largest order is $510$.',
    },
    check: 'Recorrí del 999 al 100 buscando cifras distintas que sumen 6: el primero es 510.',
  }),

  s1(3, 'numbers', 'medium', {
    question: {
      es: '¿Cuántos números del $1$ al $100$ son múltiplos de $3$ o de $5$, pero no de los dos a la vez?',
      en: 'How many of the numbers from $1$ to $100$ are multiples of $3$ or of $5$, but not of both?',
    },
    options: same(['$35$', '$39$', '$41$', '$47$', '$53$']),
    correctAnswer: 'C',
    hint: {
      es: 'Cuenta los múltiplos de $3$, los de $5$ y los de $15$ por separado.',
      en: 'Count the multiples of $3$, of $5$ and of $15$ separately.',
    },
    explanation: {
      es: 'Hay $33$ múltiplos de $3$, $20$ de $5$ y $6$ de $15$ (los de los dos a la vez). Solo de $3$: $33 - 6 = 27$; solo de $5$: $20 - 6 = 14$. Total: $27 + 14 = 41$.',
      en: 'There are $33$ multiples of $3$, $20$ of $5$ and $6$ of $15$ (those of both). Only of $3$: $33 - 6 = 27$; only of $5$: $20 - 6 = 14$. Total: $27 + 14 = 41$.',
    },
    check: 'Conté del 1 al 100 los n con (n%3==0) distinto de (n%5==0): 41.',
  }),

  s1(4, 'numbers', 'medium', {
    question: {
      es: 'El producto de tres números enteros positivos consecutivos es $210$. ¿Cuánto suman esos tres números?',
      en: 'The product of three consecutive positive integers is $210$. What is their sum?',
    },
    options: same(['$15$', '$18$', '$21$', '$24$', '$30$']),
    correctAnswer: 'B',
    hint: {
      es: 'Descompón $210$ en factores primos.',
      en: 'Write $210$ as a product of primes.',
    },
    explanation: {
      es: '$210 = 2 \\cdot 3 \\cdot 5 \\cdot 7 = 5 \\cdot 6 \\cdot 7$. Los números son $5$, $6$ y $7$, y suman $18$.',
      en: '$210 = 2 \\cdot 3 \\cdot 5 \\cdot 7 = 5 \\cdot 6 \\cdot 7$. The numbers are $5$, $6$ and $7$, and they add up to $18$.',
    },
    check: 'Probé n(n+1)(n+2) para n de 1 a 20: solo n = 5 da 210; 5+6+7 = 18.',
  }),

  s1(5, 'numbers', 'hard', {
    question: {
      es: '¿Cuál es la cifra de las unidades de $7^{2026}$?',
      en: 'What is the units digit of $7^{2026}$?',
    },
    options: same(['$1$', '$3$', '$5$', '$7$', '$9$']),
    correctAnswer: 'E',
    hint: {
      es: 'Mira la última cifra de $7^1$, $7^2$, $7^3$, $7^4$, $7^5$… y busca la repetición.',
      en: 'Look at the last digit of $7^1$, $7^2$, $7^3$, $7^4$, $7^5$… and find the repeat.',
    },
    explanation: {
      es: 'Las últimas cifras de las potencias de $7$ son $7, 9, 3, 1$ y luego se repiten cada $4$. Como $2026 = 4 \\cdot 506 + 2$, la cifra es la segunda del ciclo: $9$.',
      en: 'The last digits of the powers of $7$ are $7, 9, 3, 1$, and then they repeat every $4$. Since $2026 = 4 \\cdot 506 + 2$, the digit is the second in the cycle: $9$.',
    },
    check: 'Calculé 7^2026 mod 10 con exponenciación modular: 9.',
  }),

  s1(6, 'numbers', 'hard', {
    question: {
      es: '¿Cuál es el menor entero positivo que deja resto $1$ al dividirlo entre $2$, entre $3$, entre $4$, entre $5$ y entre $6$, y además es múltiplo de $7$?',
      en: 'What is the smallest positive integer that leaves a remainder of $1$ when divided by $2$, by $3$, by $4$, by $5$ and by $6$, and is also a multiple of $7$?',
    },
    options: same(['$121$', '$181$', '$241$', '$301$', '$361$']),
    correctAnswer: 'D',
    hint: {
      es: 'Si le restas $1$, el número es múltiplo de $2$, $3$, $4$, $5$ y $6$ a la vez.',
      en: 'Subtract $1$: the result is a multiple of $2$, $3$, $4$, $5$ and $6$ at once.',
    },
    explanation: {
      es: 'El número menos $1$ es múltiplo de $60$ (el mínimo común múltiplo de $2$ a $6$), así que el número es $61$, $121$, $181$, $241$, $301$, … Dividiendo entre $7$, el primero exacto es $301 = 7 \\cdot 43$.',
      en: 'The number minus $1$ is a multiple of $60$ (the least common multiple of $2$ through $6$), so the number is $61$, $121$, $181$, $241$, $301$, … Dividing by $7$, the first exact one is $301 = 7 \\cdot 43$.',
    },
    check: 'Busqué desde 1 hacia arriba el primer n con n%2..n%6 = 1 y n%7 = 0: 301.',
  }),

  s1(7, 'algebra', 'easy', {
    question: {
      es: 'Si $3x + 5 = 20$, ¿cuánto vale $6x - 1$?',
      en: 'If $3x + 5 = 20$, what is the value of $6x - 1$?',
    },
    options: same(['$9$', '$19$', '$29$', '$39$', '$41$']),
    correctAnswer: 'C',
    hint: {
      es: 'Halla $x$ primero, o fíjate en que $6x$ es el doble de $3x$.',
      en: 'Find $x$ first, or notice that $6x$ is twice $3x$.',
    },
    explanation: {
      es: '$3x = 15$, así que $x = 5$ y $6x - 1 = 30 - 1 = 29$.',
      en: '$3x = 15$, so $x = 5$ and $6x - 1 = 30 - 1 = 29$.',
    },
    check: 'Sin despejar: 6x = 2·3x = 2·15 = 30, y 30 − 1 = 29.',
  }),

  s1(8, 'algebra', 'medium', {
    question: {
      es: 'Lucía y Pedro tienen juntos $48$ lápices. Si Lucía le diera $6$ lápices a Pedro, los dos tendrían la misma cantidad. ¿Cuántos lápices tiene Lucía?',
      en: 'Lucía and Pedro have $48$ pencils together. If Lucía gave $6$ pencils to Pedro, they would both have the same number. How many pencils does Lucía have?',
    },
    options: same(['$24$', '$27$', '$30$', '$32$', '$36$']),
    correctAnswer: 'C',
    hint: {
      es: 'Después del regalo el total sigue siendo $48$.',
      en: 'After the gift the total is still $48$.',
    },
    explanation: {
      es: 'Después del regalo cada uno tendría $48 \\div 2 = 24$. Lucía tenía $6$ más: $30$ (y Pedro, $18$).',
      en: 'After the gift each would have $48 \\div 2 = 24$. Lucía had $6$ more: $30$ (and Pedro had $18$).',
    },
    check: 'Probé L de 0 a 48 con P = 48 − L y L − 6 = P + 6: solo L = 30.',
  }),

  s1(9, 'logic', 'easy', {
    question: {
      es: 'Ana, Beto, Carla, Diego y Eva están en una fila. Carla está justo en el medio, Beto está en un extremo, Ana está a la izquierda de Beto y Diego está al lado de Ana. ¿Quién está al lado de Beto?',
      en: 'Ana, Beto, Carla, Diego and Eva stand in a row. Carla is exactly in the middle, Beto is at one end, Ana is to the left of Beto, and Diego is next to Ana. Who is next to Beto?',
    },
    options: {
      es: ['Ana', 'Carla', 'Diego', 'Eva', 'No se puede saber'],
      en: ['Ana', 'Carla', 'Diego', 'Eva', 'It cannot be determined'],
    },
    correctAnswer: 'D',
    hint: {
      es: 'Si Ana está a la izquierda de Beto, ¿en qué extremo está Beto?',
      en: 'If Ana is to the left of Beto, which end is Beto at?',
    },
    explanation: {
      es: 'Beto está en el extremo derecho (puesto 5) y Carla en el puesto 3. Ana y Diego tienen que estar juntos, y los únicos dos puestos libres juntos son el 1 y el 2. Queda Eva en el puesto 4, al lado de Beto.',
      en: 'Beto is at the right end (place 5) and Carla in place 3. Ana and Diego must be side by side, and the only two free places next to each other are 1 and 2. That leaves Eva in place 4, next to Beto.',
    },
    check: 'Probé las 120 filas posibles: las 2 que cumplen todo tienen a Eva en el puesto 4.',
  }),

  s1(10, 'logic', 'easy', {
    question: {
      es: 'Cinco amigos corren una carrera sin empates. Raúl llegó antes que Sofía pero después de Tomás. Úrsula llegó justo después de Sofía. Vicente no ganó ni llegó último. ¿Quién ganó la carrera?',
      en: 'Five friends run a race with no ties. Raúl finished before Sofía but after Tomás. Úrsula finished right after Sofía. Vicente neither won nor finished last. Who won the race?',
    },
    options: same(['Raúl', 'Sofía', 'Tomás', 'Úrsula', 'Vicente']),
    correctAnswer: 'C',
    hint: {
      es: 'Escribe el orden Tomás, Raúl, Sofía, Úrsula y decide dónde puede ir Vicente.',
      en: 'Write the order Tomás, Raúl, Sofía, Úrsula and decide where Vicente can go.',
    },
    explanation: {
      es: 'Tomás llegó antes que Raúl, Raúl antes que Sofía y Úrsula justo después de Sofía. Vicente no fue primero, así que el primero es el que no tiene a nadie delante entre los otros cuatro: Tomás.',
      en: 'Tomás finished before Raúl, Raúl before Sofía, and Úrsula right after Sofía. Vicente was not first, so the winner is the one with nobody ahead among the other four: Tomás.',
    },
    check: 'Probé los 120 órdenes: los 2 válidos (T R V S U y T V R S U) empiezan con Tomás.',
  }),

  s1(11, 'logic', 'medium', {
    question: {
      es: 'En una isla, cada habitante es caballero (siempre dice la verdad) o mentiroso (siempre miente). Tres habitantes dicen: A: «Exactamente uno de nosotros tres es mentiroso». B: «Exactamente dos de nosotros tres son mentirosos». C: «Los tres somos mentirosos». ¿Cuántos caballeros hay entre los tres?',
      en: 'On an island, each inhabitant is a knight (always tells the truth) or a liar (always lies). Three inhabitants say: A: “Exactly one of us three is a liar.” B: “Exactly two of us three are liars.” C: “All three of us are liars.” How many knights are among the three?',
    },
    options: {
      es: ['$0$', '$1$', '$2$', '$3$', 'No se puede saber'],
      en: ['$0$', '$1$', '$2$', '$3$', 'It cannot be determined'],
    },
    correctAnswer: 'B',
    hint: {
      es: 'Las tres frases dicen cosas distintas: ¿cuántas pueden ser verdad a la vez?',
      en: 'The three sentences say different things: how many can be true at once?',
    },
    explanation: {
      es: 'Las frases se contradicen entre sí, así que a lo sumo una es verdad. Si ninguna lo fuera, los tres serían mentirosos y la frase de C sería verdad: imposible. Entonces hay exactamente un caballero y dos mentirosos, que es justo lo que dice B.',
      en: 'The sentences contradict each other, so at most one is true. If none were true, all three would be liars and C’s sentence would be true: impossible. So there is exactly one knight and two liars, which is exactly what B says.',
    },
    check: 'Probé las 8 combinaciones de caballero/mentiroso: solo B caballero, A y C mentirosos es coherente.',
  }),

  s1(12, 'logic', 'hard', {
    question: {
      es: 'Hay $9$ monedas que se ven iguales; una pesa un poco más que las demás, que pesan todas lo mismo. Con una balanza de dos platillos (sin pesas), ¿cuál es el menor número de pesadas que asegura encontrar la moneda más pesada?',
      en: 'There are $9$ coins that look the same; one is slightly heavier than the others, which all weigh the same. With a two-pan balance (no weights), what is the smallest number of weighings that guarantees finding the heavier coin?',
    },
    options: same(['$1$', '$2$', '$3$', '$4$', '$5$']),
    correctAnswer: 'B',
    hint: {
      es: 'Una pesada tiene tres resultados posibles: izquierda, derecha o equilibrio.',
      en: 'One weighing has three possible results: left, right or balanced.',
    },
    explanation: {
      es: 'Con $2$ basta: pon $3$ y $3$ en los platillos y deja $3$ fuera; así sabes en qué grupo de $3$ está. Repite con ese grupo, una contra una. Con $1$ no basta: solo hay $3$ resultados para $9$ posibilidades.',
      en: 'Two are enough: put $3$ against $3$ and leave $3$ aside; that tells you which group of $3$ has it. Repeat with that group, one against one. One is not enough: there are only $3$ results for $9$ possibilities.',
    },
    check: 'Simulé la estrategia 3-3-3 y luego 1-1-1 con la moneda pesada en cada uno de los 9 lugares: siempre la encuentra en 2; y 3 resultados < 9 casos descarta 1.',
  }),

  s1(13, 'logic', 'hard', {
    question: {
      es: 'Alguien se comió el pastel: fue uno solo de Ana, Bruno, Carla y Daniel. Ana dice: «Fue Bruno». Bruno dice: «Fue Daniel». Carla dice: «Yo no fui». Daniel dice: «Bruno miente». Si exactamente uno de los cuatro dice la verdad, ¿quién se comió el pastel?',
      en: 'Someone ate the cake: exactly one of Ana, Bruno, Carla and Daniel. Ana says: “It was Bruno.” Bruno says: “It was Daniel.” Carla says: “It wasn’t me.” Daniel says: “Bruno is lying.” If exactly one of the four tells the truth, who ate the cake?',
    },
    options: {
      es: ['Ana', 'Bruno', 'Carla', 'Daniel', 'No se puede saber'],
      en: ['Ana', 'Bruno', 'Carla', 'Daniel', 'It cannot be determined'],
    },
    correctAnswer: 'C',
    hint: {
      es: 'Bruno y Daniel no pueden mentir los dos ni decir la verdad los dos.',
      en: 'Bruno and Daniel cannot both lie, and cannot both tell the truth.',
    },
    explanation: {
      es: 'Daniel dice lo contrario que Bruno, así que uno de los dos dice la verdad. Entonces Ana y Carla mienten. Si Carla miente, fue Carla. Comprobación: Ana miente, Bruno miente, Carla miente y Daniel dice la verdad.',
      en: 'Daniel says the opposite of Bruno, so one of those two tells the truth. Then Ana and Carla both lie. If Carla lies, it was Carla. Check: Ana lies, Bruno lies, Carla lies and Daniel tells the truth.',
    },
    check: 'Probé los 4 culpables contando frases verdaderas: Ana 2, Bruno 3, Carla 1, Daniel 2.',
  }),

  s1(14, 'geometry', 'easy', {
    question: {
      es: 'Un rectángulo tiene un perímetro de $30$ cm y uno de sus lados mide $6$ cm. ¿Cuál es su área?',
      en: 'A rectangle has a perimeter of $30$ cm, and one of its sides is $6$ cm long. What is its area?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-014.svg',
      alt: { es: 'Un rectángulo con un lado de 6 cm; el otro lado tiene un signo de interrogación.', en: 'A rectangle with one side of 6 cm; the other side has a question mark.' },
    },
    options: same(['$45$ cm²', '$54$ cm²', '$60$ cm²', '$72$ cm²', '$90$ cm²']),
    correctAnswer: 'B',
    hint: {
      es: 'Dos lados distintos suman la mitad del perímetro.',
      en: 'Two different sides add up to half the perimeter.',
    },
    explanation: {
      es: 'Un lado más el otro es $30 \\div 2 = 15$ cm, así que el otro lado mide $9$ cm. Área: $6 \\cdot 9 = 54$ cm².',
      en: 'One side plus the other is $30 \\div 2 = 15$ cm, so the other side is $9$ cm. Area: $6 \\cdot 9 = 54$ cm².',
    },
    check: 'Con lados 6 y b: 2(6 + b) = 30 da b = 9; perímetro de 6×9 = 30 y área 54.',
  }),

  s1(15, 'geometry', 'easy', {
    question: {
      es: 'Los ángulos de un triángulo están en la razón $2 : 3 : 4$. ¿Cuánto mide el ángulo mayor?',
      en: 'The angles of a triangle are in the ratio $2 : 3 : 4$. What is the measure of the largest angle?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-015.svg',
      alt: { es: 'Un triángulo con sus ángulos marcados 2x, 3x y 4x.', en: 'A triangle with its angles marked 2x, 3x and 4x.' },
    },
    options: same(['$20^\\circ$', '$40^\\circ$', '$60^\\circ$', '$80^\\circ$', '$100^\\circ$']),
    correctAnswer: 'D',
    hint: {
      es: 'Los ángulos de un triángulo suman $180^\\circ$; reparte en $2 + 3 + 4$ partes.',
      en: 'The angles of a triangle add up to $180^\\circ$; split it into $2 + 3 + 4$ parts.',
    },
    explanation: {
      es: 'Hay $9$ partes iguales de $180^\\circ \\div 9 = 20^\\circ$. Los ángulos son $40^\\circ$, $60^\\circ$ y $80^\\circ$; el mayor mide $80^\\circ$.',
      en: 'There are $9$ equal parts of $180^\\circ \\div 9 = 20^\\circ$. The angles are $40^\\circ$, $60^\\circ$ and $80^\\circ$; the largest is $80^\\circ$.',
    },
    check: 'Comprobé 40 + 60 + 80 = 180 y 40 : 60 : 80 = 2 : 3 : 4.',
  }),

  s1(16, 'geometry', 'medium', {
    question: {
      es: 'Un cuadrado de $10$ cm de lado se corta en $4$ rectángulos iguales con cortes paralelos a uno de sus lados. ¿Cuál es el perímetro de cada rectángulo?',
      en: 'A square with sides of $10$ cm is cut into $4$ equal rectangles with cuts parallel to one of its sides. What is the perimeter of each rectangle?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-016.svg',
      alt: { es: 'Un cuadrado de 10 cm de lado cortado en 4 rectángulos iguales por líneas punteadas paralelas.', en: 'A 10 cm square cut into 4 equal rectangles by parallel dashed lines.' },
    },
    options: same(['$20$ cm', '$25$ cm', '$30$ cm', '$35$ cm', '$40$ cm']),
    correctAnswer: 'B',
    hint: {
      es: 'Cada rectángulo es una tira: un lado mide $10$ cm. ¿Y el otro?',
      en: 'Each rectangle is a strip: one side is $10$ cm. What about the other?',
    },
    explanation: {
      es: 'Las tiras miden $10$ cm por $10 \\div 4 = 2{,}5$ cm. Perímetro: $2 \\cdot (10 + 2{,}5) = 25$ cm.',
      en: 'The strips are $10$ cm by $10 \\div 4 = 2.5$ cm. Perimeter: $2 \\cdot (10 + 2.5) = 25$ cm.',
    },
    check: 'Otra forma: los 4 perímetros suman el del cuadrado (40) más 2 veces los 3 cortes de 10 (60) = 100; 100 ÷ 4 = 25.',
  }),

  s1(17, 'geometry', 'hard', {
    question: {
      es: 'Los ángulos interiores de un polígono convexo suman $1440^\\circ$. ¿Cuántas diagonales tiene el polígono?',
      en: 'The interior angles of a convex polygon add up to $1440^\\circ$. How many diagonals does the polygon have?',
    },
    options: same(['$20$', '$27$', '$35$', '$40$', '$45$']),
    correctAnswer: 'C',
    hint: {
      es: 'Un polígono de $n$ lados se parte en $n - 2$ triángulos desde un vértice.',
      en: 'A polygon with $n$ sides splits into $n - 2$ triangles from one vertex.',
    },
    explanation: {
      es: '$(n - 2) \\cdot 180^\\circ = 1440^\\circ$ da $n - 2 = 8$, así que $n = 10$. Desde cada vértice salen $10 - 3 = 7$ diagonales y cada una se cuenta dos veces: $10 \\cdot 7 \\div 2 = 35$.',
      en: '$(n - 2) \\cdot 180^\\circ = 1440^\\circ$ gives $n - 2 = 8$, so $n = 10$. Each vertex has $10 - 3 = 7$ diagonals, and each one is counted twice: $10 \\cdot 7 \\div 2 = 35$.',
    },
    check: 'Conté en código los pares de vértices no vecinos de un decágono: C(10,2) − 10 = 35.',
  }),

  s1(18, 'geometry', 'hard', {
    question: {
      es: 'Un triángulo isósceles tiene un ángulo de $40^\\circ$. Según dónde esté ese ángulo, el ángulo mayor del triángulo puede tomar distintos valores. ¿Cuánto suman todos esos valores posibles?',
      en: 'An isosceles triangle has a $40^\\circ$ angle. Depending on where that angle is, the largest angle of the triangle can take different values. What is the sum of all those possible values?',
    },
    options: same(['$100^\\circ$', '$110^\\circ$', '$140^\\circ$', '$160^\\circ$', '$170^\\circ$']),
    correctAnswer: 'E',
    hint: {
      es: 'El ángulo de $40^\\circ$ puede ser el desigual o uno de los dos iguales.',
      en: 'The $40^\\circ$ angle can be the different one or one of the two equal ones.',
    },
    explanation: {
      es: 'Si $40^\\circ$ es el ángulo desigual, los otros dos miden $70^\\circ$ y el mayor es $70^\\circ$. Si es uno de los iguales, los ángulos son $40^\\circ$, $40^\\circ$ y $100^\\circ$, y el mayor es $100^\\circ$. Suma: $170^\\circ$.',
      en: 'If $40^\\circ$ is the different angle, the other two are $70^\\circ$ each and the largest is $70^\\circ$. If it is one of the equal ones, the angles are $40^\\circ$, $40^\\circ$ and $100^\\circ$, and the largest is $100^\\circ$. Sum: $170^\\circ$.',
    },
    check: 'Recorrí en código todos los triángulos isósceles con ángulos enteros que tienen un ángulo de 40: los mayores posibles son {70, 100}, suma 170.',
  }),

  s1(19, 'counting', 'easy', {
    question: {
      es: 'En una reunión hay $6$ personas y cada una le da la mano una vez a cada una de las demás. ¿Cuántos apretones de manos hay en total?',
      en: 'There are $6$ people at a meeting, and each shakes hands once with each of the others. How many handshakes are there in total?',
    },
    options: same(['$6$', '$12$', '$15$', '$30$', '$36$']),
    correctAnswer: 'C',
    hint: {
      es: 'Cada persona da $5$ apretones, pero cada apretón tiene dos personas.',
      en: 'Each person gives $5$ handshakes, but each handshake involves two people.',
    },
    explanation: {
      es: '$6 \\cdot 5 = 30$ cuenta cada apretón dos veces (una por cada mano), así que hay $30 \\div 2 = 15$.',
      en: '$6 \\cdot 5 = 30$ counts each handshake twice (once for each person), so there are $30 \\div 2 = 15$.',
    },
    check: 'Sumando por turnos: el primero saluda a 5 nuevos, el segundo a 4, … 5+4+3+2+1 = 15.',
  }),

  s1(20, 'counting', 'medium', {
    question: {
      es: 'Con las cifras $1$, $2$, $3$, $4$ y $5$, sin repetir ninguna, ¿cuántos números de tres cifras mayores que $400$ se pueden formar?',
      en: 'Using the digits $1$, $2$, $3$, $4$ and $5$, without repeating any, how many three-digit numbers greater than $400$ can be formed?',
    },
    options: same(['$6$', '$12$', '$18$', '$24$', '$48$']),
    correctAnswer: 'D',
    hint: {
      es: '¿Qué cifras puede tener en las centenas?',
      en: 'Which digits can go in the hundreds place?',
    },
    explanation: {
      es: 'Las centenas son $4$ o $5$ ($2$ formas). Quedan $4$ cifras para las decenas y $3$ para las unidades: $2 \\cdot 4 \\cdot 3 = 24$.',
      en: 'The hundreds digit is $4$ or $5$ ($2$ ways). That leaves $4$ digits for the tens and $3$ for the units: $2 \\cdot 4 \\cdot 3 = 24$.',
    },
    check: 'Listé en código las 60 permutaciones de 3 cifras de {1..5}: 24 son mayores que 400.',
  }),

  s1(21, 'counting', 'medium', {
    question: {
      es: '¿Cuántos números de dos cifras tienen la cifra de las decenas mayor que la de las unidades?',
      en: 'How many two-digit numbers have a tens digit greater than the units digit?',
    },
    options: same(['$45$', '$50$', '$54$', '$72$', '$81$']),
    correctAnswer: 'A',
    hint: {
      es: 'Si la cifra de las decenas es $d$, ¿cuántas cifras de unidades sirven?',
      en: 'If the tens digit is $d$, how many units digits work?',
    },
    explanation: {
      es: 'Con decenas $d$, las unidades pueden ser $0, 1, …, d - 1$: son $d$ opciones. Total: $1 + 2 + \\dots + 9 = 45$.',
      en: 'With tens digit $d$, the units digit can be $0, 1, …, d - 1$: that is $d$ choices. Total: $1 + 2 + \\dots + 9 = 45$.',
    },
    check: 'Conté del 10 al 99 en código: 45. Por simetría: de los 100 pares de cifras 00–99, 10 tienen cifras iguales y la mitad de los otros 90 tiene decenas mayor (nunca empiezan con 0): 45.',
  }),

  s1(22, 'counting', 'hard', {
    question: {
      es: '¿De cuántas maneras se pueden ordenar las cuatro letras de la palabra ROMA de modo que la R y la M no queden una al lado de la otra?',
      en: 'In how many ways can the four letters of the word ROMA be arranged so that R and M are not next to each other?',
    },
    options: same(['$12$', '$14$', '$16$', '$18$', '$20$']),
    correctAnswer: 'A',
    hint: {
      es: 'Cuenta todos los órdenes y resta aquellos en que R y M van juntas.',
      en: 'Count all the orders and subtract those where R and M are together.',
    },
    explanation: {
      es: 'Hay $4! = 24$ órdenes. Si R y M van juntas, se tratan como un bloque: $3! = 6$ órdenes, por $2$ (RM o MR) $= 12$. Quedan $24 - 12 = 12$.',
      en: 'There are $4! = 24$ orders. If R and M are together, treat them as one block: $3! = 6$ orders, times $2$ (RM or MR) $= 12$. That leaves $24 - 12 = 12$.',
    },
    check: 'Generé las 24 permutaciones de R, O, M, A y conté las que no tienen R y M en posiciones vecinas: 12.',
  }),

  s1(23, 'patterns', 'easy', {
    question: {
      es: 'La sucesión $2, 5, 8, 11, \\dots$ aumenta de $3$ en $3$. ¿Cuál es su término número $50$?',
      en: 'The sequence $2, 5, 8, 11, \\dots$ goes up by $3$ each time. What is its $50$th term?',
    },
    options: same(['$147$', '$149$', '$150$', '$152$', '$153$']),
    correctAnswer: 'B',
    hint: {
      es: 'Del primer término al quincuagésimo hay $49$ saltos.',
      en: 'From the first term to the 50th there are $49$ jumps.',
    },
    explanation: {
      es: 'Del término $1$ al término $50$ hay $49$ saltos de $3$: $2 + 49 \\cdot 3 = 2 + 147 = 149$.',
      en: 'From term $1$ to term $50$ there are $49$ jumps of $3$: $2 + 49 \\cdot 3 = 2 + 147 = 149$.',
    },
    check: 'Otra forma: el término n es 3n − 1; con n = 50, 150 − 1 = 149. También lo generé en código.',
  }),

  s1(24, 'patterns', 'medium', {
    question: {
      es: 'La siguiente sucesión sube y baja siempre de la misma forma.\n$1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 3, 2, 1, \\dots$\n¿Cuánto suman sus primeros $100$ términos?',
      en: 'The following sequence goes up and down the same way over and over.\n$1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 3, 2, 1, \\dots$\nWhat is the sum of its first $100$ terms?',
    },
    options: same(['$240$', '$246$', '$250$', '$255$', '$260$']),
    correctAnswer: 'C',
    hint: {
      es: 'El bloque que se repite es $1, 2, 3, 4, 3, 2$.',
      en: 'The repeating block is $1, 2, 3, 4, 3, 2$.',
    },
    explanation: {
      es: 'El bloque $1, 2, 3, 4, 3, 2$ tiene $6$ términos y suma $15$. Como $100 = 16 \\cdot 6 + 4$, hay $16$ bloques completos ($240$) y luego $1 + 2 + 3 + 4 = 10$. Total: $250$.',
      en: 'The block $1, 2, 3, 4, 3, 2$ has $6$ terms and adds up to $15$. Since $100 = 16 \\cdot 6 + 4$, there are $16$ full blocks ($240$) and then $1 + 2 + 3 + 4 = 10$. Total: $250$.',
    },
    check: 'Generé los 100 primeros términos en código y los sumé: 250.',
  }),

  s1(25, 'patterns', 'hard', {
    question: {
      es: 'En la siguiente sucesión, cada término a partir del tercero es la suma de los dos anteriores.\n$1, 1, 2, 3, 5, 8, 13, \\dots$\n¿Cuántos de sus primeros $100$ términos son pares?',
      en: 'In the following sequence, each term from the third on is the sum of the two before it.\n$1, 1, 2, 3, 5, 8, 13, \\dots$\nHow many of its first $100$ terms are even?',
    },
    options: same(['$25$', '$33$', '$34$', '$50$', '$66$']),
    correctAnswer: 'B',
    hint: {
      es: 'No calcules los números: escribe solo si cada uno es par o impar.',
      en: 'Don’t compute the numbers: just write whether each one is even or odd.',
    },
    explanation: {
      es: 'Las paridades son impar, impar, par, impar, impar, par, … (impar + impar = par, impar + par = impar). Los pares son los términos $3, 6, 9, \\dots, 99$: hay $33$.',
      en: 'The parities go odd, odd, even, odd, odd, even, … (odd + odd = even, odd + even = odd). The even terms are terms $3, 6, 9, \\dots, 99$: there are $33$.',
    },
    check: 'Generé los 100 términos con enteros grandes (BigInt) y conté los pares: 33.',
  }),

  // Batch 2/8.
  s1(26, 'numbers', 'easy', {
    question: {
      es: 'Una botella tiene $1{,}5$ litros de agua. ¿Cuántos vasos de $250$ mililitros se llenan con el agua de $4$ botellas?',
      en: 'A bottle holds $1.5$ liters of water. How many $250$-milliliter glasses can be filled with the water from $4$ bottles?',
    },
    options: same(['$16$', '$20$', '$24$', '$30$', '$36$']),
    correctAnswer: 'C',
    hint: {
      es: 'Un litro tiene $1000$ mililitros.',
      en: 'One liter is $1000$ milliliters.',
    },
    explanation: {
      es: 'Cuatro botellas tienen $4 \\cdot 1500 = 6000$ ml, y $6000 \\div 250 = 24$ vasos.',
      en: 'Four bottles hold $4 \\cdot 1500 = 6000$ mL, and $6000 \\div 250 = 24$ glasses.',
    },
    check: 'Otra forma: cada botella llena 1500 ÷ 250 = 6 vasos, y 4 · 6 = 24.',
  }),

  s1(27, 'numbers', 'medium', {
    question: {
      es: '¿Cuántos divisores positivos tiene $72$?',
      en: 'How many positive divisors does $72$ have?',
    },
    options: same(['$8$', '$9$', '$10$', '$12$', '$16$']),
    correctAnswer: 'D',
    hint: {
      es: 'Escribe $72$ como producto de primos.',
      en: 'Write $72$ as a product of primes.',
    },
    explanation: {
      es: '$72 = 2^3 \\cdot 3^2$. Un divisor elige el exponente del $2$ entre $0$ y $3$ ($4$ formas) y el del $3$ entre $0$ y $2$ ($3$ formas): $4 \\cdot 3 = 12$.',
      en: '$72 = 2^3 \\cdot 3^2$. A divisor picks the exponent of $2$ from $0$ to $3$ ($4$ ways) and that of $3$ from $0$ to $2$ ($3$ ways): $4 \\cdot 3 = 12$.',
    },
    check: 'Los listé en parejas: 1·72, 2·36, 3·24, 4·18, 6·12, 8·9; son 12. También en código.',
  }),

  s1(28, 'numbers', 'hard', {
    question: {
      es: '¿Cuánto suman las cifras del número $10^{20} - 20$?',
      en: 'What is the sum of the digits of the number $10^{20} - 20$?',
    },
    options: same(['$162$', '$170$', '$171$', '$172$', '$180$']),
    correctAnswer: 'B',
    hint: {
      es: 'Prueba primero con potencias pequeñas: $10^3 - 20$, $10^4 - 20$, …',
      en: 'Try small powers first: $10^3 - 20$, $10^4 - 20$, …',
    },
    explanation: {
      es: '$10^4 - 20 = 9980$ y, en general, $10^{n} - 20$ es $n - 2$ nueves seguidos de $80$. Para $n = 20$: $18$ nueves, un $8$ y un $0$. Suma: $18 \\cdot 9 + 8 = 170$.',
      en: '$10^4 - 20 = 9980$ and, in general, $10^{n} - 20$ is $n - 2$ nines followed by $80$. For $n = 20$: $18$ nines, an $8$ and a $0$. Sum: $18 \\cdot 9 + 8 = 170$.',
    },
    check: 'Calculé 10^20 − 20 con enteros grandes (BigInt) y sumé sus cifras: 170.',
  }),

  s1(29, 'numbers', 'medium', {
    question: {
      es: 'El promedio de cinco números es $12$. Si se quita uno de ellos, el promedio de los otros cuatro es $10$. ¿Qué número se quitó?',
      en: 'The average of five numbers is $12$. If one of them is removed, the average of the other four is $10$. Which number was removed?',
    },
    options: same(['$2$', '$10$', '$12$', '$18$', '$20$']),
    correctAnswer: 'E',
    hint: {
      es: 'Pasa de promedios a sumas.',
      en: 'Turn the averages into sums.',
    },
    explanation: {
      es: 'Los cinco suman $5 \\cdot 12 = 60$ y los cuatro que quedan suman $4 \\cdot 10 = 40$. El que se quitó es $60 - 40 = 20$.',
      en: 'The five add up to $5 \\cdot 12 = 60$ and the remaining four add up to $4 \\cdot 10 = 40$. The removed number is $60 - 40 = 20$.',
    },
    check: 'Ejemplo concreto: 10, 10, 10, 10 y 20 tienen promedio 12; sin el 20, promedio 10.',
  }),

  s1(30, 'logic', 'easy', {
    question: {
      es: 'En un salón de $30$ estudiantes, $18$ juegan fútbol, $15$ juegan voleibol y $5$ no juegan ninguno de los dos. ¿Cuántos juegan los dos deportes?',
      en: 'In a class of $30$ students, $18$ play soccer, $15$ play volleyball and $5$ play neither. How many play both sports?',
    },
    options: same(['$8$', '$10$', '$13$', '$15$', '$23$']),
    correctAnswer: 'A',
    hint: {
      es: '¿Cuántos juegan al menos un deporte?',
      en: 'How many play at least one sport?',
    },
    explanation: {
      es: 'Juegan al menos uno $30 - 5 = 25$. Al sumar $18 + 15 = 33$ los que juegan los dos se cuentan dos veces, así que son $33 - 25 = 8$.',
      en: 'At least one sport: $30 - 5 = 25$. Adding $18 + 15 = 33$ counts those who play both twice, so there are $33 - 25 = 8$.',
    },
    check: 'Con 8 en los dos: solo fútbol 10, solo voleibol 7, ninguno 5; 10 + 7 + 8 + 5 = 30.',
  }),

  s1(31, 'logic', 'medium', {
    question: {
      es: 'En un cajón a oscuras hay $6$ medias rojas, $4$ azules y $2$ verdes. ¿Cuántas medias hay que sacar, como mínimo, para estar seguros de tener dos azules?',
      en: 'A drawer in the dark holds $6$ red socks, $4$ blue ones and $2$ green ones. What is the least number of socks you must take out to be sure of having two blue ones?',
    },
    options: same(['$8$', '$9$', '$10$', '$11$', '$12$']),
    correctAnswer: 'C',
    hint: {
      es: 'Piensa en la peor suerte posible: ¿qué sale primero?',
      en: 'Think of the worst possible luck: what comes out first?',
    },
    explanation: {
      es: 'Con la peor suerte salen primero las $6$ rojas y las $2$ verdes; luego las dos siguientes son azules: $6 + 2 + 2 = 10$. Con $9$ no basta: podrías tener $8$ que no son azules y una sola azul.',
      en: 'With the worst luck the $6$ red and $2$ green come out first; then the next two are blue: $6 + 2 + 2 = 10$. Nine is not enough: you could have $8$ non-blue socks and only one blue.',
    },
    check: 'Otra forma: lo que no son azules son 8; para dos azules hacen falta 8 + 2 = 10.',
  }),

  s1(32, 'logic', 'hard', {
    question: {
      es: 'Seis personas tienen que cruzar un río en una barca donde caben como máximo $2$ personas. La barca no cruza sola, así que alguien debe traerla de vuelta cada vez. ¿Cuál es el menor número de cruces (contando idas y vueltas)?',
      en: 'Six people must cross a river in a boat that holds at most $2$ people. The boat cannot cross by itself, so someone must bring it back each time. What is the least number of crossings (counting trips there and back)?',
    },
    options: same(['$5$', '$6$', '$7$', '$8$', '$9$']),
    correctAnswer: 'E',
    hint: {
      es: 'Cada ida lleva como mucho $2$ y cada vuelta trae al menos $1$.',
      en: 'Each trip across carries at most $2$, and each trip back brings at least $1$.',
    },
    explanation: {
      es: 'Si hay $k$ idas, hay $k - 1$ vueltas, y al final quedan cruzadas a lo sumo $2k - (k - 1) = k + 1$ personas. Para $6$ hace falta $k \\geq 5$, es decir, $5 + 4 = 9$ cruces. Se logra: van dos, vuelve uno, y así cuatro veces; en la quinta ida cruzan los dos últimos.',
      en: 'With $k$ trips across there are $k - 1$ trips back, so at most $2k - (k - 1) = k + 1$ people end up across. For $6$ we need $k \\geq 5$, that is, $5 + 4 = 9$ crossings. It works: two go, one returns, four times over; on the fifth trip the last two cross.',
    },
    check: 'Búsqueda en anchura en código sobre (personas al otro lado, lado de la barca): 9 cruces.',
  }),

  s1(33, 'geometry', 'easy', {
    question: {
      es: 'Un cuadrado tiene el mismo perímetro que un rectángulo de $10$ cm por $6$ cm. ¿Cuál es el área del cuadrado?',
      en: 'A square has the same perimeter as a $10$ cm by $6$ cm rectangle. What is the area of the square?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-033.svg',
      alt: { es: 'Un rectángulo de 10 cm por 6 cm y, al lado, un cuadrado con el mismo perímetro, de lado desconocido.', en: 'A 10 cm by 6 cm rectangle and, beside it, a square with the same perimeter and an unknown side.' },
    },
    options: same(['$64$ cm²', '$72$ cm²', '$81$ cm²', '$96$ cm²', '$100$ cm²']),
    correctAnswer: 'A',
    hint: {
      es: 'Halla el perímetro del rectángulo y repártelo en cuatro lados iguales.',
      en: 'Find the perimeter of the rectangle and share it among four equal sides.',
    },
    explanation: {
      es: 'El perímetro del rectángulo es $2 \\cdot (10 + 6) = 32$ cm, así que el lado del cuadrado mide $32 \\div 4 = 8$ cm y su área es $8 \\cdot 8 = 64$ cm².',
      en: 'The rectangle’s perimeter is $2 \\cdot (10 + 6) = 32$ cm, so the square’s side is $32 \\div 4 = 8$ cm and its area is $8 \\cdot 8 = 64$ cm².',
    },
    check: 'El lado del cuadrado es el promedio de 10 y 6, que es 8; 8² = 64.',
  }),

  s1(34, 'geometry', 'medium', {
    question: {
      es: '¿Qué ángulo forman las agujas de un reloj a las $3{:}30$? (Da el menor de los dos ángulos).',
      en: 'What angle do the hands of a clock make at $3{:}30$? (Give the smaller of the two angles.)',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-034.svg',
      alt: { es: 'Un reloj de agujas que marca las 3:30.', en: 'An analog clock showing 3:30.' },
    },
    options: same(['$60^\\circ$', '$75^\\circ$', '$80^\\circ$', '$90^\\circ$', '$105^\\circ$']),
    correctAnswer: 'B',
    hint: {
      es: 'A las $3{:}30$ la aguja corta no está sobre el $3$: ya avanzó media hora.',
      en: 'At $3{:}30$ the short hand is not on the $3$: it has moved for half an hour.',
    },
    explanation: {
      es: 'Entre dos números del reloj hay $30^\\circ$. La aguja larga está en el $6$ y la corta, a mitad de camino entre el $3$ y el $4$. Entre ellas hay dos espacios y medio: $2{,}5 \\cdot 30^\\circ = 75^\\circ$.',
      en: 'Two neighboring numbers on a clock are $30^\\circ$ apart. The long hand is on the $6$ and the short one halfway between the $3$ and the $4$. That is two and a half spaces: $2.5 \\cdot 30^\\circ = 75^\\circ$.',
    },
    check: 'Con fórmulas: la corta está en 3·30 + 30·0,5 = 105° y la larga en 180°; 180 − 105 = 75°.',
  }),

  s1(35, 'geometry', 'hard', {
    question: {
      es: 'En el triángulo $ABC$ el ángulo $A$ mide $50^\\circ$. Las bisectrices de los ángulos $B$ y $C$ se cortan en el punto $I$. ¿Cuánto mide el ángulo $BIC$?',
      en: 'In triangle $ABC$, angle $A$ measures $50^\\circ$. The bisectors of angles $B$ and $C$ meet at point $I$. What is the measure of angle $BIC$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-035.svg',
      alt: { es: 'Un triángulo ABC con el ángulo A de 50°; las bisectrices de B y de C se cortan en I, y el ángulo BIC tiene un signo de interrogación.', en: 'A triangle ABC with angle A of 50°; the bisectors from B and C meet at I, and angle BIC has a question mark.' },
    },
    options: same(['$115^\\circ$', '$120^\\circ$', '$125^\\circ$', '$130^\\circ$', '$140^\\circ$']),
    correctAnswer: 'A',
    hint: {
      es: 'No necesitas $B$ ni $C$ por separado: basta con su suma.',
      en: 'You don’t need $B$ and $C$ separately: their sum is enough.',
    },
    explanation: {
      es: '$B + C = 180^\\circ - 50^\\circ = 130^\\circ$, así que sus mitades suman $65^\\circ$. En el triángulo $BIC$: $\\angle BIC = 180^\\circ - 65^\\circ = 115^\\circ$.',
      en: '$B + C = 180^\\circ - 50^\\circ = 130^\\circ$, so their halves add up to $65^\\circ$. In triangle $BIC$: $\\angle BIC = 180^\\circ - 65^\\circ = 115^\\circ$.',
    },
    check: 'Con casos concretos (B = 70°, C = 60° y B = 30°, C = 100°): 180 − B/2 − C/2 da 115° en todos.',
  }),

  s1(36, 'counting', 'easy', {
    question: {
      es: 'Una heladería tiene $4$ sabores y $3$ tipos de cono. Cada helado lleva un sabor y un cono. ¿Cuántos helados distintos se pueden pedir?',
      en: 'An ice-cream shop has $4$ flavors and $3$ kinds of cone. Each ice cream has one flavor and one cone. How many different ice creams can be ordered?',
    },
    options: same(['$7$', '$12$', '$16$', '$24$', '$64$']),
    correctAnswer: 'B',
    hint: {
      es: 'Para cada sabor, ¿cuántos conos puedes elegir?',
      en: 'For each flavor, how many cones can you choose?',
    },
    explanation: {
      es: 'Cada uno de los $4$ sabores va con cualquiera de los $3$ conos: $4 \\cdot 3 = 12$ helados.',
      en: 'Each of the $4$ flavors goes with any of the $3$ cones: $4 \\cdot 3 = 12$ ice creams.',
    },
    check: 'Escribí la tabla de 4 filas (sabores) por 3 columnas (conos): 12 casillas.',
  }),

  s1(37, 'counting', 'hard', {
    question: {
      es: '¿Cuántos números del $1$ al $1000$ tienen al menos una cifra $7$?',
      en: 'How many of the numbers from $1$ to $1000$ have at least one digit $7$?',
    },
    options: same(['$229$', '$243$', '$252$', '$261$', '$271$']),
    correctAnswer: 'E',
    hint: {
      es: 'Es más fácil contar los que no tienen ningún $7$.',
      en: 'It is easier to count the numbers with no $7$ at all.',
    },
    explanation: {
      es: 'Escribe del $000$ al $999$ con tres cifras: sin ningún $7$ hay $9 \\cdot 9 \\cdot 9 = 729$. Quitando el $000$ y añadiendo el $1000$ (que no tiene $7$), siguen siendo $729$ sin siete del $1$ al $1000$. Con al menos un $7$: $1000 - 729 = 271$.',
      en: 'Write $000$ to $999$ with three digits: $9 \\cdot 9 \\cdot 9 = 729$ have no $7$. Dropping $000$ and adding $1000$ (which has no $7$) still leaves $729$ without a seven from $1$ to $1000$. With at least one $7$: $1000 - 729 = 271$.',
    },
    check: 'Recorrí del 1 al 1000 en código contando los que contienen un 7: 271.',
  }),

  s1(38, 'algebra', 'easy', {
    question: {
      es: 'Pienso un número, lo multiplico por $4$ y al resultado le sumo $7$. Obtengo $43$. ¿Qué número pensé?',
      en: 'I think of a number, multiply it by $4$ and add $7$ to the result. I get $43$. What number did I think of?',
    },
    options: same(['$6$', '$7$', '$8$', '$9$', '$10$']),
    correctAnswer: 'D',
    hint: {
      es: 'Deshaz los pasos en orden inverso.',
      en: 'Undo the steps in reverse order.',
    },
    explanation: {
      es: 'Antes de sumar $7$ tenía $43 - 7 = 36$, y antes de multiplicar por $4$, $36 \\div 4 = 9$.',
      en: 'Before adding $7$ I had $43 - 7 = 36$, and before multiplying by $4$, $36 \\div 4 = 9$.',
    },
    check: 'Comprobación directa: 4 · 9 + 7 = 43.',
  }),

  s1(39, 'algebra', 'hard', {
    question: {
      es: 'Un examen tiene $20$ preguntas. Cada respuesta correcta suma $5$ puntos y cada incorrecta resta $2$. Juan respondió todas las preguntas y obtuvo $51$ puntos. ¿Cuántas respondió bien?',
      en: 'A test has $20$ questions. Each correct answer earns $5$ points and each wrong one loses $2$. Juan answered every question and scored $51$ points. How many did he get right?',
    },
    options: same(['$11$', '$12$', '$13$', '$14$', '$15$']),
    correctAnswer: 'C',
    hint: {
      es: 'Cambiar una respuesta de mal a bien suma $5 + 2 = 7$ puntos.',
      en: 'Turning one wrong answer into a right one adds $5 + 2 = 7$ points.',
    },
    explanation: {
      es: 'Si acertó $c$, falló $20 - c$: $5c - 2(20 - c) = 51$, o sea $7c - 40 = 51$ y $c = 13$. Comprobación: $13 \\cdot 5 - 7 \\cdot 2 = 65 - 14 = 51$.',
      en: 'If he got $c$ right, he got $20 - c$ wrong: $5c - 2(20 - c) = 51$, so $7c - 40 = 51$ and $c = 13$. Check: $13 \\cdot 5 - 7 \\cdot 2 = 65 - 14 = 51$.',
    },
    check: 'Probé en código c = 0..20 en 5c − 2(20 − c): solo c = 13 da 51.',
  }),

  s1(40, 'patterns', 'medium', {
    question: {
      es: 'Se escriben los números naturales uno detrás de otro, sin espacios:\n$123456789101112131415\\dots$\n¿Qué cifra ocupa el lugar $100$?',
      en: 'The counting numbers are written one after another with no spaces:\n$123456789101112131415\\dots$\nWhich digit is in position $100$?',
    },
    options: same(['$0$', '$1$', '$4$', '$5$', '$6$']),
    correctAnswer: 'D',
    hint: {
      es: 'Los números de una cifra ocupan los primeros $9$ lugares; desde ahí, cada número ocupa $2$.',
      en: 'The one-digit numbers take the first $9$ positions; after that, each number takes $2$.',
    },
    explanation: {
      es: 'Después del $9$ quedan $100 - 9 = 91$ lugares. Los números $10, 11, \\dots, 54$ son $45$ y ocupan $90$ lugares (hasta el $99$). El lugar $100$ es la primera cifra del $55$: un $5$.',
      en: 'After the $9$ there are $100 - 9 = 91$ positions left. The numbers $10, 11, \\dots, 54$ are $45$ numbers taking $90$ positions (up to $99$). Position $100$ is the first digit of $55$: a $5$.',
    },
    check: 'Construí la cadena en código hasta 100 cifras y leí la cifra 100: 5.',
  }),
  // ---------- Part 2 (41–60): the figure is the data ----------
  s1(41, 'geometry', 'easy', {
    question: {
      es: 'En la cuadrícula de $5 \\times 5$ de la figura se sombreó una escalera. ¿Qué fracción de la cuadrícula está sombreada?',
      en: 'A staircase has been shaded in the $5 \\times 5$ grid in the figure. What fraction of the grid is shaded?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-041.svg',
      alt: { es: 'Una cuadrícula de 5 por 5 con una escalera sombreada: la primera columna tiene 1 casilla sombreada abajo, la segunda 2, la tercera 3, la cuarta 4 y la quinta 5.', en: 'A 5 by 5 grid with a shaded staircase: the first column has 1 shaded square at the bottom, the second 2, the third 3, the fourth 4 and the fifth 5.' },
    },
    options: same(['$\\frac{1}{2}$', '$\\frac{3}{5}$', '$\\frac{2}{3}$', '$\\frac{3}{4}$', '$\\frac{7}{10}$']),
    correctAnswer: 'B',
    hint: {
      es: 'Cuenta las casillas sombreadas columna por columna.',
      en: 'Count the shaded squares column by column.',
    },
    explanation: {
      es: 'Las columnas tienen $1, 2, 3, 4$ y $5$ casillas sombreadas: $15$ en total, de $25$. La fracción es $\\frac{15}{25} = \\frac{3}{5}$.',
      en: 'The columns have $1, 2, 3, 4$ and $5$ shaded squares: $15$ in all, out of $25$. The fraction is $\\frac{15}{25} = \\frac{3}{5}$.',
    },
    check: 'Conté las casillas blancas: 4 + 3 + 2 + 1 = 10, así que hay 25 − 10 = 15 sombreadas; 15/25 = 3/5.',
  }),

  s1(42, 'geometry', 'medium', {
    question: {
      es: 'La escalera de la figura está hecha con $10$ cuadrados iguales de $2$ cm de lado. ¿Cuál es su perímetro?',
      en: 'The staircase in the figure is made of $10$ equal squares with $2$ cm sides. What is its perimeter?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-042.svg',
      alt: { es: 'Una escalera hecha de 10 cuadrados iguales de 2 cm de lado: filas de 4, 3, 2 y 1 cuadrados de abajo hacia arriba, alineadas a la izquierda.', en: 'A staircase made of 10 equal squares with 2 cm sides: rows of 4, 3, 2 and 1 squares from bottom to top, lined up on the left.' },
    },
    options: { es: ['$24$ cm', '$28$ cm', '$32$ cm', '$36$ cm', '$40$ cm'], en: ['$24$ cm', '$28$ cm', '$32$ cm', '$36$ cm', '$40$ cm'] },
    correctAnswer: 'C',
    hint: {
      es: 'Empuja los escalones hacia afuera: los tramos horizontales forman dos lados de un cuadrado, y los verticales, los otros dos.',
      en: 'Push the steps outward: the horizontal pieces make two sides of a square, and the vertical pieces the other two.',
    },
    explanation: {
      es: 'La escalera mide $4 \\cdot 2 = 8$ cm de ancho y $8$ cm de alto. Los tramos horizontales del borde suman $8 + 8 = 16$ cm (la base y los escalones de arriba), y los verticales también $16$ cm. Perímetro: $32$ cm, igual que un cuadrado de $8$ cm de lado.',
      en: 'The staircase is $4 \\cdot 2 = 8$ cm wide and $8$ cm tall. The horizontal pieces of the edge add up to $8 + 8 = 16$ cm (the base and the steps on top), and the vertical ones to $16$ cm too. Perimeter: $32$ cm, the same as a square with $8$ cm sides.',
    },
    check: 'Conté en código los lados de cuadradito que están en el borde: 16 lados de 2 cm, o sea 32 cm.',
  }),

  s1(43, 'counting', 'easy', {
    question: {
      es: '¿Cuántos cuadrados hay en total en la figura?',
      en: 'How many squares are there in the figure in all?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-043.svg',
      alt: { es: 'Una cuadrícula de 3 cuadritos de ancho y 2 de alto.', en: 'A grid 3 squares wide and 2 squares high.' },
    },
    options: same(['$6$', '$7$', '$8$', '$9$', '$10$']),
    correctAnswer: 'C',
    hint: {
      es: 'No olvides los cuadrados formados por varios cuadritos.',
      en: 'Do not forget the squares made of several small squares.',
    },
    explanation: {
      es: 'Hay $6$ cuadritos de $1 \\times 1$. Un cuadrado de $2 \\times 2$ ocupa las dos filas y dos columnas seguidas: puede empezar en la primera o en la segunda columna, así que hay $2$. Uno de $3 \\times 3$ no cabe. Total: $6 + 2 = 8$.',
      en: 'There are $6$ small $1 \\times 1$ squares. A $2 \\times 2$ square takes both rows and two columns in a row: it can start in the first or the second column, so there are $2$. A $3 \\times 3$ one does not fit. Total: $8$.',
    },
    check: 'Lo conté en código recorriendo cada tamaño y cada posición en la cuadrícula de 3 por 2: 8.',
  }),

  s1(44, 'counting', 'medium', {
    question: {
      es: '¿Cuántos triángulos hay en total en la figura?',
      en: 'How many triangles are there in the figure in all?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-044.svg',
      alt: { es: 'Un triángulo con 3 segmentos que salen del vértice de arriba hasta la base y la dividen en 4 partes.', en: 'A triangle with 3 segments from the top vertex down to the base, splitting it into 4 parts.' },
    },
    options: same(['$6$', '$8$', '$9$', '$10$', '$12$']),
    correctAnswer: 'D',
    hint: {
      es: 'Todos los triángulos tienen el vértice de arriba. Basta elegir sus dos lados entre las líneas que salen de ese vértice.',
      en: 'Every triangle has the top vertex. You only need to choose its two sides among the lines leaving that vertex.',
    },
    explanation: {
      es: 'Del vértice de arriba salen $5$ líneas (los dos lados y los tres segmentos). Cada par de líneas, junto con la base, forma un triángulo, y hay $\\frac{5 \\cdot 4}{2} = 10$ pares.',
      en: '$5$ lines leave the top vertex (the two sides and the three segments). Each pair of lines, together with the base, makes a triangle, and there are $\\frac{5 \\cdot 4}{2} = 10$ pairs.',
    },
    check: 'Contado por tamaño: 4 triángulos de una pieza, 3 de dos piezas, 2 de tres y 1 de cuatro: 4 + 3 + 2 + 1 = 10.',
  }),

  s1(45, 'algebra', 'medium', {
    question: {
      es: 'Las dos balanzas de la figura están en equilibrio. ¿Cuántos triángulos hacen falta para equilibrar $4$ círculos?',
      en: 'Both scales in the figure are balanced. How many triangles are needed to balance $4$ circles?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-045.svg',
      alt: { es: 'Dos balanzas en equilibrio. En la primera, 2 círculos pesan lo mismo que 3 cuadrados. En la segunda, 1 cuadrado pesa lo mismo que 2 triángulos.', en: 'Two balanced scales. On the first, 2 circles weigh the same as 3 squares. On the second, 1 square weighs the same as 2 triangles.' },
    },
    options: same(['$6$', '$8$', '$10$', '$12$', '$16$']),
    correctAnswer: 'D',
    hint: {
      es: 'Pasa primero de círculos a cuadrados, y luego de cuadrados a triángulos.',
      en: 'First go from circles to squares, then from squares to triangles.',
    },
    explanation: {
      es: '$2$ círculos pesan como $3$ cuadrados, así que $4$ círculos pesan como $6$ cuadrados. Cada cuadrado pesa como $2$ triángulos, así que $6$ cuadrados pesan como $12$ triángulos.',
      en: '$2$ circles weigh the same as $3$ squares, so $4$ circles weigh the same as $6$ squares. Each square weighs the same as $2$ triangles, so $6$ squares weigh the same as $12$ triangles.',
    },
    check: 'Con pesos concretos: triángulo 1, cuadrado 2, círculo 3 (cumplen 2·3 = 3·2 y 2 = 2·1). Cuatro círculos pesan 12, que son 12 triángulos.',
  }),

  s1(46, 'logic', 'hard', {
    question: {
      es: 'Se colocan los números del $1$ al $6$, uno en cada círculo de la figura, de modo que los tres números de cada lado del triángulo sumen lo mismo. ¿Cuál es la mayor suma posible de un lado?',
      en: 'The numbers $1$ to $6$ are placed one in each circle of the figure so that the three numbers on each side of the triangle have the same sum. What is the largest possible sum of a side?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-046.svg',
      alt: { es: 'Un triángulo con 6 círculos vacíos: uno en cada vértice y uno en el medio de cada lado.', en: 'A triangle with 6 empty circles: one at each vertex and one in the middle of each side.' },
    },
    options: same(['$9$', '$10$', '$11$', '$12$', '$13$']),
    correctAnswer: 'D',
    hint: {
      es: 'Al sumar los tres lados, los números de las esquinas se cuentan dos veces.',
      en: 'When you add the three sides, the numbers in the corners are counted twice.',
    },
    explanation: {
      es: 'Si cada lado suma $S$, los tres lados suman $3S = (1 + 2 + \\dots + 6) + \\text{esquinas} = 21 + \\text{esquinas}$. Las esquinas suman como mucho $4 + 5 + 6 = 15$, así que $3S \\le 36$ y $S \\le 12$. Y $12$ se logra: esquinas $4, 5, 6$, con el $3$ entre $4$ y $5$, el $1$ entre $5$ y $6$, y el $2$ entre $6$ y $4$.',
      en: 'If each side adds up to $S$, the three sides add up to $3S = (1 + 2 + \\dots + 6) + \\text{corners} = 21 + \\text{corners}$. The corners add up to at most $4 + 5 + 6 = 15$, so $3S \\le 36$ and $S \\le 12$. And $12$ can be reached: corners $4, 5, 6$, with $3$ between $4$ and $5$, $1$ between $5$ and $6$, and $2$ between $6$ and $4$.',
    },
    check: 'Probé en código las 720 formas de colocar los números: las sumas posibles son 9, 10, 11 y 12; la mayor es 12.',
  }),

  s1(47, 'numbers', 'easy', {
    question: {
      es: 'Las marcas de la recta numérica están a la misma distancia. ¿Qué número señala la flecha?',
      en: 'The marks on the number line are equally spaced. Which number does the arrow point to?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-047.svg',
      alt: { es: 'Una recta numérica con marcas a la misma distancia. Debajo de una marca dice 2 y, cinco marcas más a la derecha, dice 3. Una flecha señala la tercera marca a la derecha del 3.', en: 'A number line with equally spaced marks. Under one mark it says 2 and, five marks further right, it says 3. An arrow points at the third mark to the right of the 3.' },
    },
    options: {
      es: ['$3{,}3$', '$3{,}5$', '$3{,}6$', '$3{,}75$', '$3{,}8$'],
      en: ['$3.3$', '$3.5$', '$3.6$', '$3.75$', '$3.8$'],
    },
    correctAnswer: 'C',
    hint: {
      es: 'Entre el $2$ y el $3$ hay $5$ espacios iguales. ¿Cuánto vale cada uno?',
      en: 'There are $5$ equal gaps between $2$ and $3$. How much is each one worth?',
    },
    explanation: {
      es: 'De $2$ a $3$ hay $1$ unidad repartida en $5$ espacios: cada espacio vale $0{,}2$. La flecha está $3$ espacios después del $3$: $3 + 3 \\cdot 0{,}2 = 3{,}6$.',
      en: 'From $2$ to $3$ there is $1$ unit split into $5$ gaps: each gap is worth $0.2$. The arrow is $3$ gaps after $3$: $3 + 3 \\cdot 0.2 = 3.6$.',
    },
    check: 'Contando desde el 2: la flecha está 8 espacios a la derecha, y 2 + 8 · 0,2 = 3,6.',
  }),

  s1(48, 'patterns', 'medium', {
    question: {
      es: 'Las figuras de la sucesión están hechas con cuadrados, y a cada figura se le alarga un cuadrado cada brazo de la cruz. ¿Cuántos cuadrados tiene la figura $20$?',
      en: 'The figures in the sequence are made of squares, and each new figure adds one square to every arm of the cross. How many squares does figure $20$ have?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-048.svg',
      alt: { es: 'Tres figuras hechas de cuadrados en forma de cruz: la figura 1 es un solo cuadrado; la figura 2 tiene 5 cuadrados (uno en el centro y uno en cada brazo); la figura 3 tiene 9 (brazos de 2 cuadrados).', en: 'Three cross-shaped figures made of squares: figure 1 is a single square; figure 2 has 5 squares (one in the center and one on each arm); figure 3 has 9 (arms of 2 squares).' },
    },
    options: same(['$73$', '$76$', '$77$', '$80$', '$81$']),
    correctAnswer: 'C',
    hint: {
      es: 'Las figuras tienen $1, 5, 9, \\dots$ cuadrados: cada una tiene $4$ más que la anterior.',
      en: 'The figures have $1, 5, 9, \\dots$ squares: each has $4$ more than the one before.',
    },
    explanation: {
      es: 'De la figura $1$ a la figura $20$ hay $19$ pasos, y cada paso añade $4$ cuadrados: $1 + 19 \\cdot 4 = 77$.',
      en: 'From figure $1$ to figure $20$ there are $19$ steps, and each step adds $4$ squares: $1 + 19 \\cdot 4 = 77$.',
    },
    check: 'Contado por partes: la figura 20 tiene un cuadrado central y cuatro brazos de 19 cuadrados: 1 + 4 · 19 = 77.',
  }),

  s1(49, 'numbers', 'hard', {
    question: {
      es: 'Un rectángulo se dividió en cuatro rectángulos con una línea horizontal y una vertical. Las áreas de tres de ellos, en cm², aparecen en la figura. ¿Cuál es el área del cuarto?',
      en: 'A rectangle was split into four rectangles by one horizontal and one vertical line. The areas of three of them, in cm², are shown in the figure. What is the area of the fourth?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-049.svg',
      alt: { es: 'Un rectángulo dividido por una línea horizontal y una vertical en 4 rectángulos. Sus áreas son 12 arriba a la izquierda, 18 arriba a la derecha, 24 abajo a la izquierda, y la de abajo a la derecha tiene un signo de interrogación.', en: 'A rectangle split by one horizontal and one vertical line into 4 rectangles. Their areas are 12 top left, 18 top right, 24 bottom left, and the bottom right one has a question mark.' },
    },
    options: { es: ['$30$ cm²', '$32$ cm²', '$36$ cm²', '$40$ cm²', '$48$ cm²'], en: ['$30$ cm²', '$32$ cm²', '$36$ cm²', '$40$ cm²', '$48$ cm²'] },
    correctAnswer: 'C',
    hint: {
      es: 'Los dos rectángulos de arriba tienen la misma altura, así que sus áreas están en la misma razón que sus anchos.',
      en: 'The two top rectangles have the same height, so their areas are in the same ratio as their widths.',
    },
    explanation: {
      es: 'Arriba, $12$ y $18$ tienen la misma altura: el ancho de la derecha es $\\frac{18}{12} = \\frac{3}{2}$ del de la izquierda. Abajo pasa lo mismo, así que el área buscada es $24 \\cdot \\frac{3}{2} = 36$ cm².',
      en: 'On top, $12$ and $18$ have the same height: the right width is $\\frac{18}{12} = \\frac{3}{2}$ of the left one. The same holds at the bottom, so the area we want is $24 \\cdot \\frac{3}{2} = 36$ cm².',
    },
    check: 'Con medidas concretas: anchos 2 y 3, altos 6 y 12 dan áreas 12, 18, 24 y 3 · 12 = 36. Además, en estas divisiones los productos en diagonal son iguales: 12 · 36 = 432 = 18 · 24.',
  }),

  s1(50, 'logic', 'easy', {
    question: {
      es: 'Una hoja cuadrada se dobla por la mitad y luego otra vez por la mitad, como en la figura. Después se hace un agujero que atraviesa todas las capas. ¿Cuántos agujeros tiene la hoja al desdoblarla?',
      en: 'A square sheet is folded in half and then in half again, as in the figure. Then a hole is punched through all the layers. How many holes does the sheet have when it is unfolded?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-050.svg',
      alt: { es: 'Tres dibujos unidos por flechas: una hoja cuadrada con una línea punteada vertical en el medio; la hoja doblada por esa línea, ahora un rectángulo, con una línea punteada horizontal en el medio; y la hoja doblada otra vez, ahora un cuadrado pequeño, con un agujero.', en: 'Three drawings joined by arrows: a square sheet with a dashed vertical line through the middle; the sheet folded along that line, now a rectangle, with a dashed horizontal line through the middle; and the sheet folded again, now a small square, with a hole in it.' },
    },
    options: same(['$1$', '$2$', '$3$', '$4$', '$8$']),
    correctAnswer: 'D',
    hint: {
      es: '¿Cuántas capas de papel atraviesa el agujero?',
      en: 'How many layers of paper does the hole go through?',
    },
    explanation: {
      es: 'El primer doblez deja $2$ capas y el segundo, $4$. El agujero atraviesa las $4$ capas y no toca ningún doblez, así que deja $4$ agujeros.',
      en: 'The first fold leaves $2$ layers and the second, $4$. The hole goes through all $4$ layers and does not touch a fold, so it leaves $4$ holes.',
    },
    check: 'Desdoblando paso a paso: al deshacer el segundo doblez, el agujero se ve dos veces; al deshacer el primero, cada uno se duplica otra vez: 2 · 2 = 4.',
  }),

  s1(51, 'logic', 'easy', {
    question: {
      es: 'Con el desarrollo de la figura se arma un cubo. ¿Qué número queda en la cara opuesta a la del $2$?',
      en: 'A cube is folded from the net in the figure. Which number ends up on the face opposite the $2$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-051.svg',
      alt: { es: 'El desarrollo plano de un cubo: una fila de cuatro cuadrados con los números 1, 2, 3 y 4, de izquierda a derecha; encima del 2 hay un cuadrado con el 5 y debajo del 2, uno con el 6.', en: 'The flat net of a cube: a row of four squares numbered 1, 2, 3 and 4 from left to right; above the 2 there is a square with 5 and below the 2, one with 6.' },
    },
    options: same(['$1$', '$3$', '$4$', '$5$', '$6$']),
    correctAnswer: 'C',
    hint: {
      es: 'En una fila de cuatro cuadrados, las caras se alternan: la primera queda frente a la tercera.',
      en: 'In a row of four squares the faces alternate: the first ends up facing the third.',
    },
    explanation: {
      es: 'La fila $1, 2, 3, 4$ rodea el cubo: el $1$ queda opuesto al $3$ y el $2$ opuesto al $4$. El $5$ y el $6$ son la tapa y el fondo.',
      en: 'The row $1, 2, 3, 4$ wraps around the cube: $1$ is opposite $3$ and $2$ is opposite $4$. $5$ and $6$ are the top and the bottom.',
    },
    check: 'Por descarte: el 1, el 3, el 5 y el 6 tocan al 2 en el desarrollo, así que son caras vecinas suyas; la única que queda es el 4.',
  }),

  s1(52, 'geometry', 'hard', {
    question: {
      es: 'Las dos rectas horizontales de la figura son paralelas. ¿Cuánto mide el ángulo $x$?',
      en: 'The two horizontal lines in the figure are parallel. What is the size of angle $x$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-052.svg',
      alt: { es: 'Dos rectas paralelas horizontales y una línea quebrada entre ellas. Arriba, la línea forma un ángulo de 40° con la recta superior; abajo, un ángulo de 65° con la recta inferior; el ángulo del quiebre, que apunta hacia la derecha, es x.', en: 'Two horizontal parallel lines and a bent line between them. At the top, the bent line makes a 40° angle with the upper line; at the bottom, a 65° angle with the lower line; the angle at the bend, which points to the right, is x.' },
    },
    options: same(['$95^\\circ$', '$100^\\circ$', '$105^\\circ$', '$110^\\circ$', '$115^\\circ$']),
    correctAnswer: 'C',
    hint: {
      es: 'Traza por el quiebre una tercera recta paralela a las otras dos.',
      en: 'Draw a third line through the bend, parallel to the other two.',
    },
    explanation: {
      es: 'La paralela que pasa por el quiebre parte el ángulo $x$ en dos. La parte de arriba es alterna interna con el ángulo de $40^\\circ$ y la de abajo con el de $65^\\circ$. Así, $x = 40^\\circ + 65^\\circ = 105^\\circ$.',
      en: 'The parallel through the bend splits angle $x$ in two. The upper part is an alternate interior angle to the $40^\\circ$ one, and the lower part to the $65^\\circ$ one. So $x = 40^\\circ + 65^\\circ = 105^\\circ$.',
    },
    check: 'Otra vía: prolongué el segmento de arriba hasta la recta de abajo. Se forma un triángulo con ángulos de 40° (alterno interno) y 65°, y x es su ángulo exterior: 40° + 65° = 105°. También lo medí en una construcción por coordenadas: 105°.',
  }),

  s1(53, 'counting', 'hard', {
    question: {
      es: '¿Cuántos rectángulos (contando también los cuadrados) hay en total en la figura?',
      en: 'How many rectangles (squares included) are there in the figure in all?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-053.svg',
      alt: { es: 'Una cuadrícula de 4 cuadritos de ancho y 2 de alto.', en: 'A grid 4 squares wide and 2 squares high.' },
    },
    options: same(['$24$', '$27$', '$30$', '$32$', '$36$']),
    correctAnswer: 'C',
    hint: {
      es: 'Un rectángulo queda fijado al elegir dos líneas verticales y dos horizontales.',
      en: 'A rectangle is fixed by choosing two vertical lines and two horizontal lines.',
    },
    explanation: {
      es: 'Hay $5$ líneas verticales y $3$ horizontales. Dos verticales se eligen de $\\frac{5 \\cdot 4}{2} = 10$ formas y dos horizontales de $3$ formas. Cada elección da un rectángulo distinto: $10 \\cdot 3 = 30$.',
      en: 'There are $5$ vertical lines and $3$ horizontal ones. Two vertical lines can be chosen in $\\frac{5 \\cdot 4}{2} = 10$ ways and two horizontal ones in $3$ ways. Each choice gives a different rectangle: $10 \\cdot 3 = 30$.',
    },
    check: 'Por tamaños (ancho × alto): 1×1: 8, 2×1: 6, 3×1: 4, 4×1: 2, 1×2: 4, 2×2: 3, 3×2: 2, 4×2: 1. Suman 30, y el recorrido en código da lo mismo.',
  }),

  s1(54, 'logic', 'medium', {
    question: {
      es: 'Hay que completar la cuadrícula de la figura con los números $1$, $2$ y $3$ de modo que cada fila y cada columna tenga los tres números. Si se lee la fila del medio de izquierda a derecha, ¿qué número de tres cifras se forma?',
      en: 'The grid in the figure must be filled with the numbers $1$, $2$ and $3$ so that every row and every column has all three numbers. Reading the middle row from left to right, which three-digit number do you get?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-054.svg',
      alt: { es: 'Una cuadrícula de 3 por 3 con tres casillas llenas: un 1 en la esquina de arriba a la izquierda, un 3 justo debajo de ese 1, y un 1 en la esquina de abajo a la derecha.', en: 'A 3 by 3 grid with three squares filled in: a 1 in the top-left corner, a 3 right below that 1, and a 1 in the bottom-right corner.' },
    },
    options: same(['$132$', '$213$', '$231$', '$312$', '$321$']),
    correctAnswer: 'D',
    hint: {
      es: 'Empieza por la primera columna: ya tiene el $1$ y el $3$.',
      en: 'Start with the first column: it already has $1$ and $3$.',
    },
    explanation: {
      es: 'La primera columna lleva un $2$ abajo. La fila de abajo tiene $2$ y $1$, así que en el medio va un $3$. La tercera columna ya tiene un $1$ abajo; la fila del medio ya tiene un $3$, así que a su derecha va el $2$, y en el centro, el $1$. La fila del medio es $3, 1, 2$: el número $312$.',
      en: 'The first column gets a $2$ at the bottom. The bottom row has $2$ and $1$, so its middle is $3$. The third column already has a $1$ at the bottom; the middle row already has a $3$, so its right end is $2$, and its center is $1$. The middle row is $3, 1, 2$: the number $312$.',
    },
    check: 'Probé en código todas las cuadrículas posibles con esos tres números fijos: hay una sola (123 / 312 / 231), y su fila del medio es 312.',
  }),

  s1(55, 'numbers', 'easy', {
    question: {
      es: 'Dos ruedas dentadas están engranadas: la grande tiene $18$ dientes y la pequeña $12$. Si la grande da $4$ vueltas completas, ¿cuántas vueltas da la pequeña?',
      en: 'Two gears mesh: the large one has $18$ teeth and the small one $12$. If the large one makes $4$ full turns, how many turns does the small one make?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-055.svg',
      alt: { es: 'Dos ruedas dentadas engranadas: la grande tiene 18 dientes y la pequeña tiene 12.', en: 'Two meshing gears: the large one has 18 teeth and the small one has 12.' },
    },
    options: same(['$3$', '$4$', '$6$', '$8$', '$9$']),
    correctAnswer: 'C',
    hint: {
      es: 'Por el punto de contacto pasan los mismos dientes de las dos ruedas.',
      en: 'The same number of teeth of both gears goes past the contact point.',
    },
    explanation: {
      es: 'En $4$ vueltas de la grande pasan $4 \\cdot 18 = 72$ dientes por el punto de contacto. La pequeña necesita $12$ dientes por vuelta: $72 \\div 12 = 6$ vueltas.',
      en: 'In $4$ turns of the large gear, $4 \\cdot 18 = 72$ teeth go past the contact point. The small one needs $12$ teeth per turn: $72 \\div 12 = 6$ turns.',
    },
    check: 'Por cada vuelta de la grande, la pequeña da 18/12 = 1,5 vueltas; en 4 vueltas, 4 · 1,5 = 6.',
  }),

  s1(56, 'algebra', 'hard', {
    question: {
      es: 'En la pirámide de la figura, cada ladrillo lleva la suma de los dos ladrillos que tiene debajo. ¿Cuánto vale $x$?',
      en: 'In the pyramid in the figure, each brick holds the sum of the two bricks right below it. What is $x$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-056.svg',
      alt: { es: 'Una pirámide de ladrillos con 4 filas. La fila de abajo tiene 2, x, 3 y 1; las dos filas del medio están vacías; el ladrillo de arriba tiene 39.', en: 'A brick pyramid with 4 rows. The bottom row has 2, x, 3 and 1; the two middle rows are empty; the top brick has 39.' },
    },
    options: same(['$5$', '$7$', '$8$', '$9$', '$11$']),
    correctAnswer: 'D',
    hint: {
      es: 'Escribe las filas de abajo hacia arriba en términos de $x$.',
      en: 'Write the rows from the bottom up in terms of $x$.',
    },
    explanation: {
      es: 'Segunda fila: $2 + x$, $x + 3$ y $4$. Tercera fila: $2x + 5$ y $x + 7$. Arriba: $3x + 12 = 39$, así que $3x = 27$ y $x = 9$.',
      en: 'Second row: $2 + x$, $x + 3$ and $4$. Third row: $2x + 5$ and $x + 7$. Top: $3x + 12 = 39$, so $3x = 27$ and $x = 9$.',
    },
    check: 'Con x = 9 la pirámide queda 2, 9, 3, 1 / 11, 12, 4 / 23, 16 / 39; en código probé x de 0 a 14 y solo 9 da 39.',
  }),

  s1(57, 'patterns', 'hard', {
    question: {
      es: 'La figura muestra las $4$ primeras filas de una escalera: la fila $n$ tiene $n$ casillas, que se alternan negra, blanca, negra… empezando por la izquierda. Si se sigue hasta la fila $20$, ¿cuántas casillas negras hay en total?',
      en: 'The figure shows the first $4$ rows of a staircase: row $n$ has $n$ squares, which alternate black, white, black… starting from the left. If it goes on up to row $20$, how many black squares are there in all?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-057.svg',
      alt: { es: 'Las 4 primeras filas de una figura en escalera: la fila 1 tiene 1 casilla, la fila 2 tiene 2, la fila 3 tiene 3 y la fila 4 tiene 4. En cada fila las casillas se alternan negra, blanca, negra… empezando por la izquierda.', en: 'The first 4 rows of a staircase figure: row 1 has 1 square, row 2 has 2, row 3 has 3 and row 4 has 4. In each row the squares alternate black, white, black… starting from the left.' },
    },
    options: same(['$100$', '$105$', '$110$', '$120$', '$210$']),
    correctAnswer: 'C',
    hint: {
      es: 'Las filas tienen $1, 1, 2, 2, 3, 3, \\dots$ casillas negras.',
      en: 'The rows have $1, 1, 2, 2, 3, 3, \\dots$ black squares.',
    },
    explanation: {
      es: 'Las filas $1$ y $2$ tienen $1$ negra cada una; las filas $3$ y $4$, $2$; … ; las filas $19$ y $20$, $10$. Total: $2 \\cdot (1 + 2 + \\dots + 10) = 2 \\cdot 55 = 110$.',
      en: 'Rows $1$ and $2$ have $1$ black square each; rows $3$ and $4$ have $2$; … ; rows $19$ and $20$ have $10$. Total: $2 \\cdot (1 + 2 + \\dots + 10) = 2 \\cdot 55 = 110$.',
    },
    check: 'Otra cuenta: hay 1 + 2 + … + 20 = 210 casillas. En las filas pares hay tantas negras como blancas y en las 10 impares sobra una negra, así que negras − blancas = 10 y negras = (210 + 10)/2 = 110.',
  }),

  s1(58, 'numbers', 'medium', {
    question: {
      es: 'El gráfico muestra los goles que marcó un equipo en sus $5$ primeros partidos. ¿Cuántos goles debe marcar en el sexto partido para que el promedio de los seis partidos sea $5$?',
      en: 'The chart shows the goals a team scored in its first $5$ matches. How many goals must it score in the sixth match for the average of the six matches to be $5$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-058.svg',
      alt: { es: 'Un gráfico de barras de los goles en 5 partidos: 3 en el partido 1, 5 en el 2, 2 en el 3, 6 en el 4 y 4 en el 5.', en: 'A bar chart of the goals in 5 matches: 3 in match 1, 5 in match 2, 2 in match 3, 6 in match 4 and 4 in match 5.' },
    },
    options: same(['$5$', '$6$', '$8$', '$9$', '$10$']),
    correctAnswer: 'E',
    hint: {
      es: 'Un promedio de $5$ en seis partidos significa $30$ goles en total.',
      en: 'An average of $5$ over six matches means $30$ goals in all.',
    },
    explanation: {
      es: 'En los cinco partidos marcó $3 + 5 + 2 + 6 + 4 = 20$ goles. Para un promedio de $5$ en seis partidos necesita $6 \\cdot 5 = 30$, así que le faltan $30 - 20 = 10$.',
      en: 'In the five matches it scored $3 + 5 + 2 + 6 + 4 = 20$ goals. An average of $5$ over six matches needs $6 \\cdot 5 = 30$, so it is $30 - 20 = 10$ short.',
    },
    check: 'Comparando cada partido con 5: −2, 0, −3, +1, −1, que suman −5. El sexto debe compensarlo con 5 + 5 = 10.',
  }),

  s1(59, 'numbers', 'medium', {
    question: {
      es: 'El mapa muestra los caminos entre cuatro pueblos y su longitud en km. ¿Cuál es el camino más corto para ir de $A$ a $D$?',
      en: 'The map shows the roads between four towns and their lengths in km. What is the shortest way to go from $A$ to $D$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-059.svg',
      alt: { es: 'Un mapa con cuatro pueblos A, B, C y D unidos por caminos: A–B mide 4 km, A–C 3 km, B–C 2 km, B–D 6 km y C–D 8 km.', en: 'A map with four towns A, B, C and D joined by roads: A–B is 4 km, A–C 3 km, B–C 2 km, B–D 6 km and C–D 8 km.' },
    },
    options: { es: ['$9$ km', '$10$ km', '$11$ km', '$12$ km', '$14$ km'], en: ['$9$ km', '$10$ km', '$11$ km', '$12$ km', '$14$ km'] },
    correctAnswer: 'B',
    hint: {
      es: 'Hay pocas rutas sin repetir pueblos: escríbelas todas.',
      en: 'There are only a few routes without repeating a town: write them all down.',
    },
    explanation: {
      es: 'Las rutas son: $A \\to B \\to D = 4 + 6 = 10$; $A \\to C \\to D = 3 + 8 = 11$; $A \\to B \\to C \\to D = 4 + 2 + 8 = 14$; $A \\to C \\to B \\to D = 3 + 2 + 6 = 11$. La más corta mide $10$ km.',
      en: 'The routes are: $A \\to B \\to D = 4 + 6 = 10$; $A \\to C \\to D = 3 + 8 = 11$; $A \\to B \\to C \\to D = 4 + 2 + 8 = 14$; $A \\to C \\to B \\to D = 3 + 2 + 6 = 11$. The shortest is $10$ km.',
    },
    check: 'Por distancias mínimas desde A: C a 3, B a min(4, 3 + 2) = 4, D a min(4 + 6, 3 + 8) = 10.',
  }),

  s1(60, 'geometry', 'hard', {
    question: {
      es: 'Cada cuadrito de la cuadrícula mide $1$ cm de lado. ¿Cuál es el área del triángulo sombreado?',
      en: 'Each small square of the grid has $1$ cm sides. What is the area of the shaded triangle?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-s1-060.svg',
      alt: { es: 'Una cuadrícula de 4 por 4 cuadritos con un triángulo cuyos vértices están en puntos de la cuadrícula: uno en la esquina de abajo a la izquierda, otro 4 cuadritos a la derecha y 1 hacia arriba, y otro 1 a la derecha y 4 hacia arriba.', en: 'A 4 by 4 grid of small squares with a triangle whose vertices are on grid points: one at the bottom-left corner, another 4 squares right and 1 up, and another 1 right and 4 up.' },
    },
    options: {
      es: ['$6$ cm²', '$6{,}5$ cm²', '$7$ cm²', '$7{,}5$ cm²', '$8$ cm²'],
      en: ['$6$ cm²', '$6.5$ cm²', '$7$ cm²', '$7.5$ cm²', '$8$ cm²'],
    },
    correctAnswer: 'D',
    hint: {
      es: 'Encierra el triángulo en el cuadrado de $4 \\times 4$ y resta los tres triángulos rectángulos que sobran.',
      en: 'Enclose the triangle in the $4 \\times 4$ square and subtract the three right triangles left over.',
    },
    explanation: {
      es: 'El cuadrado de $4 \\times 4$ tiene $16$ cm². Sobran tres triángulos rectángulos: abajo, de catetos $4$ y $1$ ($2$ cm²); a la izquierda, de catetos $1$ y $4$ ($2$ cm²); arriba a la derecha, de catetos $3$ y $3$ ($4{,}5$ cm²). Área: $16 - 2 - 2 - 4{,}5 = 7{,}5$ cm².',
      en: 'The $4 \\times 4$ square has $16$ cm². Three right triangles are left over: at the bottom, with legs $4$ and $1$ ($2$ cm²); on the left, with legs $1$ and $4$ ($2$ cm²); at the top right, with legs $3$ and $3$ ($4.5$ cm²). Area: $16 - 2 - 2 - 4.5 = 7.5$ cm².',
    },
    check: 'Con el teorema de Pick: el triángulo tiene 6 puntos de la cuadrícula dentro y 5 en el borde, así que su área es 6 + 5/2 − 1 = 7,5. La fórmula de coordenadas (0,0), (4,1), (1,4) da lo mismo.',
  }),
];
