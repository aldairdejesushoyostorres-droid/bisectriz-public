// Olimpiada · 5.º grado de primaria (PLAN F5-1). Original problems: written from
// scratch for this bank, each solved by hand (explanation) and a second time
// independently (check). Format: ./schema.js. No algebra at this level.
//
// Batches 1-2 of ~4 (1-25, 26-50): numbers 15, logic 12, geometry 10, patterns 8,
// counting 5; 17 easy, 17 medium, 16 hard. Figures: scripts/olimpiada/primary-figures.mjs.

const p5 = (n, topic, difficulty, body) => ({
  id: `ol-p5-${String(n).padStart(3, '0')}`,
  stage: 'primary',
  grade: 5,
  topic,
  difficulty,
  ...body,
  source: 'original',
});

const same = (list) => ({ es: list, en: list });

export const P5_PROBLEMS = [
  p5(1, 'numbers', 'easy', {
    question: {
      es: '¿Cuánto es la siguiente suma?\n$125 + 125 + 125 + 125$',
      en: 'What is the following sum?\n$125 + 125 + 125 + 125$',
    },
    options: same(['$400$', '$450$', '$525$', '$500$', '$625$']),
    correctAnswer: 'D',
    hint: { es: 'Son cuatro veces el mismo número.', en: 'It is the same number four times.' },
    explanation: {
      es: 'Dos veces $125$ son $250$, y cuatro veces son $250 + 250 = 500$.',
      en: 'Two times $125$ is $250$, and four times is $250 + 250 = 500$.',
    },
    check: 'Sumé por programa los cuatro números: 500.',
  }),

  p5(2, 'numbers', 'easy', {
    question: {
      es: 'Marta compra $3$ cuadernos de $4$ dólares cada uno y paga con un billete de $20$ dólares. ¿Cuánto le devuelven?',
      en: 'Marta buys $3$ notebooks at $4$ dollars each and pays with a $20$-dollar bill. How much change does she get?',
    },
    options: {
      es: ['$8$ dólares', '$6$ dólares', '$10$ dólares', '$12$ dólares', '$16$ dólares'],
      en: ['$8$ dollars', '$6$ dollars', '$10$ dollars', '$12$ dollars', '$16$ dollars'],
    },
    correctAnswer: 'A',
    hint: { es: 'Calcula primero cuánto cuestan los tres cuadernos.', en: 'First work out how much the three notebooks cost.' },
    explanation: {
      es: 'Los cuadernos cuestan $3 \\cdot 4 = 12$ dólares, y le devuelven $20 - 12 = 8$ dólares.',
      en: 'The notebooks cost $3 \\cdot 4 = 12$ dollars, and her change is $20 - 12 = 8$ dollars.',
    },
    check: 'Calculé por programa 20 − 3·4 = 8.',
  }),

  p5(3, 'numbers', 'easy', {
    question: {
      es: '¿Cuál es el mayor número de tres cifras que se puede escribir con las cifras $5$, $0$ y $8$, usando cada una una vez?',
      en: 'What is the largest three-digit number that can be written with the digits $5$, $0$ and $8$, using each one once?',
    },
    options: same(['$508$', '$580$', '$805$', '$850$', '$880$']),
    correctAnswer: 'D',
    hint: { es: 'Pon la cifra más grande donde más vale.', en: 'Put the largest digit where it counts the most.' },
    explanation: {
      es: 'La cifra más grande va en las centenas, y la siguiente en las decenas: $850$.',
      en: 'The largest digit goes in the hundreds place, and the next in the tens place: $850$.',
    },
    check: 'Generé por programa las 6 ordenaciones de 5, 0 y 8: la mayor es 850.',
  }),

  p5(4, 'numbers', 'medium', {
    question: {
      es: '¿Qué número va en el cuadro? $7 \\times \\square + 4 = 60$',
      en: 'Which number goes in the box? $7 \\times \\square + 4 = 60$',
    },
    options: same(['$6$', '$7$', '$8$', '$9$', '$10$']),
    correctAnswer: 'C',
    hint: { es: 'Antes de sumar $4$, ¿cuánto había?', en: 'Before adding $4$, how much was there?' },
    explanation: {
      es: 'Antes de sumar $4$ había $60 - 4 = 56$. Y $7 \\times 8 = 56$, así que el número es $8$.',
      en: 'Before adding $4$ there was $60 - 4 = 56$. And $7 \\times 8 = 56$, so the number is $8$.',
    },
    check: 'Probé por programa los números del 0 al 100: solo 8 cumple la igualdad.',
  }),

  p5(5, 'numbers', 'medium', {
    question: {
      es: 'Un libro tiene $120$ páginas. El lunes leo la cuarta parte del libro y el martes la tercera parte de lo que me quedaba. ¿Cuántas páginas me faltan por leer?',
      en: 'A book has $120$ pages. On Monday I read a quarter of the book, and on Tuesday a third of what I had left. How many pages do I still have to read?',
    },
    options: same(['$30$', '$45$', '$50$', '$70$', '$60$']),
    correctAnswer: 'E',
    hint: { es: 'Ve paso a paso: primero cuántas quedan después del lunes.', en: 'Go step by step: first how many are left after Monday.' },
    explanation: {
      es: 'El lunes leo $120 \\div 4 = 30$ páginas y quedan $90$. El martes leo $90 \\div 3 = 30$ y quedan $60$.',
      en: 'On Monday I read $120 \\div 4 = 30$ pages and $90$ are left. On Tuesday I read $90 \\div 3 = 30$ and $60$ are left.',
    },
    check: 'Simulé por programa los dos días con fracciones exactas: quedan 60.',
  }),

  p5(6, 'numbers', 'medium', {
    question: {
      es: '¿Cuántos múltiplos de $7$ hay entre $20$ y $80$?',
      en: 'How many multiples of $7$ are there between $20$ and $80$?',
    },
    options: same(['$7$', '$8$', '$9$', '$10$', '$11$']),
    correctAnswer: 'C',
    hint: { es: 'El primero es $21 = 7 \\cdot 3$. ¿Cuál es el último?', en: 'The first is $21 = 7 \\cdot 3$. Which is the last?' },
    explanation: {
      es: 'El primero es $21 = 7 \\cdot 3$ y el último es $77 = 7 \\cdot 11$. Del $3$ al $11$ hay $11 - 3 + 1 = 9$ números.',
      en: 'The first is $21 = 7 \\cdot 3$ and the last is $77 = 7 \\cdot 11$. From $3$ to $11$ there are $11 - 3 + 1 = 9$ numbers.',
    },
    check: 'Recorrí por programa los números del 20 al 80 y conté los divisibles entre 7: 9.',
  }),

  p5(7, 'numbers', 'hard', {
    question: {
      es: 'Se escriben los números del $1$ al $20$ y se suman todas sus cifras. ¿Cuánto da?',
      en: 'The numbers from $1$ to $20$ are written down and all their digits are added up. What is the total?',
    },
    options: same(['$96$', '$102$', '$100$', '$110$', '$210$']),
    correctAnswer: 'B',
    hint: { es: 'Agrupa: del $1$ al $9$, del $10$ al $19$, y el $20$.', en: 'Group them: $1$ to $9$, $10$ to $19$, and $20$.' },
    explanation: {
      es: 'Del $1$ al $9$ las cifras suman $45$. Del $10$ al $19$ hay diez unos más otra vez $45$: $55$. El $20$ aporta $2$. En total, $45 + 55 + 2 = 102$.',
      en: 'From $1$ to $9$ the digits add up to $45$. From $10$ to $19$ there are ten ones plus $45$ again: $55$. The $20$ adds $2$. In total, $45 + 55 + 2 = 102$.',
    },
    check: 'Sumé por programa cifra por cifra los 20 números: 102.',
  }),

  p5(8, 'numbers', 'hard', {
    question: {
      es: 'Dos números enteros positivos suman $13$ y su producto es $36$. ¿Cuál es su diferencia?',
      en: 'Two positive whole numbers add up to $13$ and their product is $36$. What is their difference?',
    },
    options: same(['$1$', '$3$', '$4$', '$5$', '$9$']),
    correctAnswer: 'D',
    hint: { es: 'Escribe las parejas de números cuyo producto es $36$.', en: 'Write out the pairs of numbers whose product is $36$.' },
    explanation: {
      es: 'Las parejas con producto $36$ son $1$ y $36$, $2$ y $18$, $3$ y $12$, $4$ y $9$, $6$ y $6$. Solo $4$ y $9$ suman $13$, y su diferencia es $5$.',
      en: 'The pairs with product $36$ are $1$ and $36$, $2$ and $18$, $3$ and $12$, $4$ and $9$, $6$ and $6$. Only $4$ and $9$ add up to $13$, and their difference is $5$.',
    },
    check: 'Probé por programa todas las parejas que suman 13: solo 4 y 9 multiplican 36.',
  }),

  p5(9, 'logic', 'easy', {
    question: {
      es: 'Ana es más alta que Bea, y Bea es más alta que Caro. Dina es más alta que Ana. ¿Quién es la más baja?',
      en: 'Ana is taller than Bea, and Bea is taller than Caro. Dina is taller than Ana. Who is the shortest?',
    },
    options: {
      es: ['Ana', 'Bea', 'Caro', 'Dina', 'No se puede saber'],
      en: ['Ana', 'Bea', 'Caro', 'Dina', 'It cannot be known'],
    },
    correctAnswer: 'C',
    hint: { es: 'Ordénalas en una fila, de la más alta a la más baja.', en: 'Put them in a line, from tallest to shortest.' },
    explanation: {
      es: 'De más alta a más baja, el orden es Dina, Ana, Bea y Caro. La más baja es Caro.',
      en: 'From tallest to shortest, the order is Dina, Ana, Bea and Caro. The shortest is Caro.',
    },
    check: 'Recorrí por programa las 24 ordenaciones: solo Dina, Ana, Bea, Caro cumple las tres frases.',
  }),

  p5(10, 'logic', 'easy', {
    question: {
      es: 'Anteayer fue martes. ¿Qué día es hoy?',
      en: 'The day before yesterday was Tuesday. What day is today?',
    },
    options: {
      es: ['Lunes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
      en: ['Monday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    },
    correctAnswer: 'C',
    hint: { es: 'Anteayer es dos días antes de hoy.', en: 'The day before yesterday is two days before today.' },
    explanation: {
      es: 'Si anteayer fue martes, ayer fue miércoles y hoy es jueves.',
      en: 'If the day before yesterday was Tuesday, yesterday was Wednesday and today is Thursday.',
    },
    check: 'Calculé por programa sobre la lista de los días: dos después del martes es jueves.',
  }),

  p5(11, 'logic', 'medium', {
    question: {
      es: 'Noé, Iván, Lía y Rita hacen una fila. Noé es el primero y Rita la última. Lía está justo detrás de Iván. ¿Quién está en el segundo lugar?',
      en: 'Noé, Iván, Lía and Rita stand in a line. Noé is first and Rita is last. Lía is right behind Iván. Who is in second place?',
    },
    options: {
      es: ['Noé', 'Iván', 'Lía', 'Rita', 'No se puede saber'],
      en: ['Noé', 'Iván', 'Lía', 'Rita', 'It cannot be known'],
    },
    correctAnswer: 'B',
    hint: { es: 'Quedan dos lugares libres, seguidos.', en: 'There are two free places left, side by side.' },
    explanation: {
      es: 'Quedan libres los lugares $2$ y $3$ para Iván y Lía. Como Lía va detrás de Iván, Iván es el segundo y Lía la tercera.',
      en: 'Places $2$ and $3$ are left for Iván and Lía. Since Lía is behind Iván, Iván is second and Lía is third.',
    },
    check: 'Recorrí por programa las 24 ordenaciones: solo Noé, Iván, Lía, Rita cumple las condiciones.',
  }),

  p5(12, 'logic', 'medium', {
    question: {
      es: 'Sol tiene $2$ años más que Tito, y Uma tiene $3$ años menos que Sol. Tito tiene $10$ años. ¿Cuántos años tiene Uma?',
      en: 'Sol is $2$ years older than Tito, and Uma is $3$ years younger than Sol. Tito is $10$ years old. How old is Uma?',
    },
    options: same(['$7$', '$8$', '$11$', '$13$', '$9$']),
    correctAnswer: 'E',
    hint: { es: 'Empieza por la edad que conoces.', en: 'Start with the age you know.' },
    explanation: {
      es: 'Tito tiene $10$, así que Sol tiene $12$, y Uma tiene $12 - 3 = 9$.',
      en: 'Tito is $10$, so Sol is $12$, and Uma is $12 - 3 = 9$.',
    },
    check: 'Probé por programa las edades de 1 a 30: solo Sol 12 y Uma 9 cumplen las condiciones con Tito 10.',
  }),

  p5(13, 'logic', 'hard', {
    question: {
      es: 'Alguien rompió un vaso, y fue uno solo de los tres. Pedro dice: «Fue Luis». Luis dice: «Yo no fui». Sara dice: «Yo no fui». Solo uno de ellos dice la verdad. ¿Quién rompió el vaso?',
      en: 'Someone broke a glass, and it was just one of the three. Pedro says: "It was Luis." Luis says: "It wasn\'t me." Sara says: "It wasn\'t me." Only one of them is telling the truth. Who broke the glass?',
    },
    options: {
      es: ['Pedro', 'Luis', 'Sara', 'Los tres', 'No se puede saber'],
      en: ['Pedro', 'Luis', 'Sara', 'All three', 'It cannot be known'],
    },
    correctAnswer: 'C',
    hint: { es: 'Supón que fue cada uno, y cuenta cuántas frases son verdad.', en: 'Suppose it was each of them in turn, and count how many statements are true.' },
    explanation: {
      es: 'Si fue Pedro, dicen la verdad Luis y Sara: dos. Si fue Luis, dicen la verdad Pedro y Sara: dos. Si fue Sara, solo dice la verdad Luis. Fue Sara.',
      en: 'If it was Pedro, Luis and Sara are telling the truth: two. If it was Luis, Pedro and Sara are: two. If it was Sara, only Luis is. It was Sara.',
    },
    check: 'Evalué por programa las tres frases para cada culpable: solo con Sara hay exactamente una verdad.',
  }),

  p5(14, 'logic', 'hard', {
    question: {
      es: 'En un mes, tres domingos cayeron en días pares. ¿Qué día de la semana fue el día $20$ de ese mes?',
      en: 'In one month, three Sundays fell on even dates. What day of the week was the $20$th of that month?',
    },
    options: {
      es: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Sábado'],
      en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Saturday'],
    },
    correctAnswer: 'D',
    hint: { es: 'Los domingos van de $7$ en $7$, así que se alternan pares e impares. ¿Cómo caben tres pares?', en: 'Sundays go $7$ apart, so they alternate even and odd. How can three even ones fit?' },
    explanation: {
      es: 'Los domingos se alternan entre pares e impares. Para que haya tres pares hacen falta cinco domingos, y el primero debe ser par: el $2$, y así caen el $2$, $9$, $16$, $23$ y $30$. Si el $16$ es domingo, el $20$ es jueves.',
      en: 'Sundays alternate between even and odd. Three even ones need five Sundays, with the first one even: the $2$nd, so they fall on the $2$nd, $9$th, $16$th, $23$rd and $30$th. If the $16$th is a Sunday, the $20$th is a Thursday.',
    },
    check: 'Recorrí por programa los 7 posibles días de inicio con meses de 28 a 31 días: solo hay tres domingos pares si son 2, 16 y 30, y el 20 es jueves.',
  }),

  p5(15, 'geometry', 'easy', {
    question: {
      es: 'El perímetro de un cuadrado es $36$ cm. ¿Cuánto mide cada lado?',
      en: 'The perimeter of a square is $36$ cm. How long is each side?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p5-015.svg',
      alt: { es: 'Un cuadrado con uno de sus lados marcado con un signo de interrogación.', en: 'A square with one of its sides marked with a question mark.' },
    },
    options: same(['$6$ cm', '$9$ cm', '$12$ cm', '$18$ cm', '$72$ cm']),
    correctAnswer: 'B',
    hint: { es: 'Un cuadrado tiene $4$ lados iguales.', en: 'A square has $4$ equal sides.' },
    explanation: {
      es: 'Los $4$ lados iguales suman $36$ cm, así que cada uno mide $36 \\div 4 = 9$ cm.',
      en: 'The $4$ equal sides add up to $36$ cm, so each is $36 \\div 4 = 9$ cm.',
    },
    check: 'Probé por programa lados del 1 al 40: solo 9 da perímetro 36.',
  }),

  p5(16, 'geometry', 'easy', {
    question: {
      es: '¿Cuántos lados tienen en total un triángulo, un cuadrado y un pentágono?',
      en: 'How many sides do a triangle, a square and a pentagon have in total?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p5-016.svg',
      alt: { es: 'Un triángulo, un cuadrado y un pentágono, uno al lado del otro.', en: 'A triangle, a square and a pentagon, side by side.' },
    },
    options: same(['$10$', '$11$', '$13$', '$14$', '$12$']),
    correctAnswer: 'E',
    hint: { es: 'El pentágono tiene $5$ lados.', en: 'A pentagon has $5$ sides.' },
    explanation: {
      es: 'Un triángulo tiene $3$ lados, un cuadrado $4$ y un pentágono $5$: $3 + 4 + 5 = 12$.',
      en: 'A triangle has $3$ sides, a square $4$ and a pentagon $5$: $3 + 4 + 5 = 12$.',
    },
    check: 'Sumé por programa 3 + 4 + 5 = 12.',
  }),

  p5(17, 'geometry', 'medium', {
    question: {
      es: 'Un rectángulo de $12$ por $5$ está dividido en cuadraditos de lado $1$. ¿Cuántos cuadraditos tocan el borde del rectángulo?',
      en: 'A $12$ by $5$ rectangle is divided into small squares of side $1$. How many small squares touch the edge of the rectangle?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p5-017.svg',
      alt: { es: 'Un rectángulo de 12 por 5 dividido en cuadraditos.', en: 'A 12 by 5 rectangle divided into small squares.' },
    },
    options: same(['$26$', '$30$', '$34$', '$51$', '$60$']),
    correctAnswer: 'B',
    hint: { es: 'Cuenta los del interior y réstalos del total.', en: 'Count the inside ones and subtract them from the total.' },
    explanation: {
      es: 'En total hay $12 \\cdot 5 = 60$ cuadraditos. Los que no tocan el borde forman un rectángulo de $10$ por $3$: $30$. Quedan $60 - 30 = 30$ en el borde.',
      en: 'In total there are $12 \\cdot 5 = 60$ small squares. Those that do not touch the edge form a $10$ by $3$ rectangle: $30$. That leaves $60 - 30 = 30$ on the edge.',
    },
    check: 'Recorrí por programa las 60 casillas y conté las de la primera o última fila o columna: 30.',
  }),

  p5(18, 'geometry', 'hard', {
    question: {
      es: 'Un cubo de $3$ cm de arista se pinta por fuera y luego se corta en $27$ cubitos de $1$ cm. ¿Cuántos cubitos tienen exactamente dos caras pintadas?',
      en: 'A cube with edges of $3$ cm is painted on the outside and then cut into $27$ small cubes of $1$ cm. How many small cubes have exactly two painted faces?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p5-018.svg',
      alt: { es: 'Un cubo de 3 cm de arista, cortado en 27 cubitos iguales.', en: 'A cube with 3 cm edges, cut into 27 equal small cubes.' },
    },
    options: same(['$6$', '$8$', '$12$', '$18$', '$24$']),
    correctAnswer: 'C',
    hint: { es: 'Las esquinas tienen tres caras pintadas. ¿Dónde están los que tienen dos?', en: 'The corners have three painted faces. Where are the ones with two?' },
    explanation: {
      es: 'Tienen dos caras pintadas los cubitos del medio de cada arista. El cubo tiene $12$ aristas y cada una tiene un cubito en el medio: son $12$.',
      en: 'The small cubes with two painted faces are the ones in the middle of each edge. The cube has $12$ edges, and each has one small cube in the middle: that makes $12$.',
    },
    check: 'Recorrí por programa las 27 posiciones y conté las caras exteriores de cada cubito: 12 tienen exactamente dos.',
  }),

  p5(19, 'geometry', 'hard', {
    question: {
      es: 'Un cuadrado tiene $10$ cm de lado. Se marcan los puntos medios de sus lados y se unen en orden, y se forma otro cuadrado dentro. ¿Cuál es el área del cuadrado de adentro?',
      en: 'A square has sides of $10$ cm. The midpoints of its sides are marked and joined in order, forming another square inside. What is the area of the inner square?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p5-019.svg',
      alt: { es: 'Un cuadrado de 10 cm de lado; los puntos medios de sus lados, unidos en orden, forman otro cuadrado inclinado adentro.', en: 'A square with 10 cm sides; the midpoints of its sides, joined in order, form a tilted square inside.' },
    },
    options: same(['$25$ cm²', '$40$ cm²', '$50$ cm²', '$75$ cm²', '$100$ cm²']),
    correctAnswer: 'C',
    hint: { es: 'Mira los cuatro triángulos de las esquinas: si los doblas hacia adentro, ¿qué pasa?', en: 'Look at the four corner triangles: if you fold them inward, what happens?' },
    explanation: {
      es: 'Cada triángulo de esquina tiene catetos de $5$ cm y un área de $12{,}5$ cm². Los cuatro suman $50$ cm², y el cuadrado grande tiene $100$ cm². Quedan $100 - 50 = 50$ cm².',
      en: 'Each corner triangle has legs of $5$ cm and an area of $12.5$ cm². The four add up to $50$ cm², and the large square has $100$ cm². That leaves $100 - 50 = 50$ cm².',
    },
    check: 'Calculé por programa el área con las coordenadas de los cuatro puntos medios (fórmula del polígono): 50.',
  }),

  p5(20, 'patterns', 'easy', {
    question: {
      es: 'En la serie $2, 4, 8, 16, \\dots$, ¿qué número sigue?',
      en: 'In the series $2, 4, 8, 16, \\dots$, which number comes next?',
    },
    options: same(['$18$', '$20$', '$24$', '$32$', '$64$']),
    correctAnswer: 'D',
    hint: { es: '¿Por cuánto se multiplica cada número?', en: 'What is each number multiplied by?' },
    explanation: {
      es: 'Cada número es el doble del anterior, así que sigue $16 \\cdot 2 = 32$.',
      en: 'Each number is double the one before, so next comes $16 \\cdot 2 = 32$.',
    },
    check: 'Generé por programa la serie duplicando: 2, 4, 8, 16, 32.',
  }),

  p5(21, 'patterns', 'medium', {
    question: {
      es: 'En la siguiente serie, ¿cuál es el décimo número?\n$1, 4, 9, 16, 25, \\dots$',
      en: 'In the following series, what is the tenth number?\n$1, 4, 9, 16, 25, \\dots$',
    },
    options: same(['$100$', '$36$', '$50$', '$64$', '$81$']),
    correctAnswer: 'A',
    hint: { es: 'Fíjate: $4 = 2 \\cdot 2$ y $9 = 3 \\cdot 3$.', en: 'Notice: $4 = 2 \\cdot 2$ and $9 = 3 \\cdot 3$.' },
    explanation: {
      es: 'Cada número es su lugar multiplicado por sí mismo: $1 \\cdot 1$, $2 \\cdot 2$, $3 \\cdot 3$… El décimo es $10 \\cdot 10 = 100$.',
      en: 'Each number is its place multiplied by itself: $1 \\cdot 1$, $2 \\cdot 2$, $3 \\cdot 3$… The tenth is $10 \\cdot 10 = 100$.',
    },
    check: 'Generé por programa la serie sumando los impares 3, 5, 7, …: el décimo término es 100.',
  }),

  p5(22, 'patterns', 'medium', {
    question: {
      es: 'Con palillos se hacen triángulos en fila, cada uno pegado al anterior por un lado: $1$ triángulo usa $3$ palillos, $2$ triángulos usan $5$ y $3$ triángulos usan $7$. ¿Cuántos palillos se usan para $15$ triángulos?',
      en: 'Triangles are made in a row with sticks, each sharing a side with the one before: $1$ triangle uses $3$ sticks, $2$ triangles use $5$ and $3$ triangles use $7$. How many sticks are used for $15$ triangles?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p5-022.svg',
      alt: { es: 'Triángulos hechos con palillos: 1 triángulo con 3 palillos, 2 triángulos con 5 y 3 triángulos con 7.', en: 'Triangles made of sticks: 1 triangle with 3 sticks, 2 triangles with 5 and 3 triangles with 7.' },
    },
    options: same(['$29$', '$30$', '$31$', '$33$', '$45$']),
    correctAnswer: 'C',
    hint: { es: 'Cada triángulo nuevo necesita solo $2$ palillos más.', en: 'Each new triangle needs only $2$ more sticks.' },
    explanation: {
      es: 'El primero usa $3$ palillos y cada uno de los otros $14$ usa $2$ más: $3 + 14 \\cdot 2 = 31$.',
      en: 'The first uses $3$ sticks and each of the other $14$ uses $2$ more: $3 + 14 \\cdot 2 = 31$.',
    },
    check: 'Conté por programa los lados distintos de una tira de 15 triángulos, quitando los compartidos: 3·15 − 14 = 31.',
  }),

  p5(23, 'patterns', 'hard', {
    question: {
      es: 'Las letras siguen este patrón, que se repite:\n$A, B, C, D, E, D, C, B,$\n$A, B, C, \\dots$\n¿Qué letra ocupa el lugar $100$?',
      en: 'The letters follow this repeating pattern:\n$A, B, C, D, E, D, C, B,$\n$A, B, C, \\dots$\nWhich letter is in place $100$?',
    },
    options: same(['$A$', '$B$', '$C$', '$D$', '$E$']),
    correctAnswer: 'D',
    hint: { es: 'El bloque que se repite no es de $9$ letras: mira cuándo vuelve a empezar.', en: 'The repeating block is not $9$ letters long: see when it starts again.' },
    explanation: {
      es: 'El bloque $A, B, C, D, E, D, C, B$ tiene $8$ letras. Como $100 = 8 \\cdot 12 + 4$, el lugar $100$ es la cuarta letra del bloque: $D$.',
      en: 'The block $A, B, C, D, E, D, C, B$ has $8$ letters. Since $100 = 8 \\cdot 12 + 4$, place $100$ is the fourth letter of the block: $D$.',
    },
    check: 'Generé por programa la secuencia subiendo y bajando hasta el lugar 100: es D.',
  }),

  p5(24, 'counting', 'easy', {
    question: {
      es: '¿Cuántos números de dos cifras se pueden escribir usando solo las cifras $1$, $2$ y $3$, si las cifras se pueden repetir?',
      en: 'How many two-digit numbers can be written using only the digits $1$, $2$ and $3$, if digits may repeat?',
    },
    options: same(['$3$', '$6$', '$8$', '$9$', '$12$']),
    correctAnswer: 'D',
    hint: { es: 'Hay $3$ opciones para la primera cifra y $3$ para la segunda.', en: 'There are $3$ choices for the first digit and $3$ for the second.' },
    explanation: {
      es: 'Para las decenas hay $3$ opciones y para las unidades también $3$: $3 \\cdot 3 = 9$ números.',
      en: 'There are $3$ choices for the tens and also $3$ for the units: $3 \\cdot 3 = 9$ numbers.',
    },
    check: 'Recorrí por programa los números del 10 al 99 y conté los que solo usan 1, 2 y 3: 9.',
  }),

  p5(25, 'counting', 'hard', {
    question: {
      es: '¿Cuántos números pares de tres cifras distintas se pueden escribir con las cifras $1$, $2$, $3$ y $4$?',
      en: 'How many even three-digit numbers with different digits can be written using the digits $1$, $2$, $3$ and $4$?',
    },
    options: same(['$6$', '$8$', '$12$', '$18$', '$24$']),
    correctAnswer: 'C',
    hint: { es: 'Empieza por la última cifra: ¿cuál puede ser?', en: 'Start with the last digit: what can it be?' },
    explanation: {
      es: 'La última cifra debe ser $2$ o $4$: $2$ opciones. Quedan $3$ cifras para las centenas y $2$ para las decenas: $2 \\cdot 3 \\cdot 2 = 12$.',
      en: 'The last digit must be $2$ or $4$: $2$ choices. That leaves $3$ digits for the hundreds and $2$ for the tens: $2 \\cdot 3 \\cdot 2 = 12$.',
    },
    check: 'Recorrí por programa los números del 100 al 999 y conté los que cumplen: 12.',
  }),

  // Batch 2 of ~4 (25): numbers 7, logic 6, geometry 5, patterns 4, counting 3;
  // 8 easy, 9 medium, 8 hard. Closes the grade: 50 of 50.
  p5(26, 'numbers', 'easy', {
    question: {
      es: '¿Cuál es la mitad de la mitad de $48$?',
      en: 'What is half of half of $48$?',
    },
    options: same(['$6$', '$24$', '$12$', '$16$', '$8$']),
    correctAnswer: 'C',
    hint: { es: 'Parte $48$ por la mitad dos veces.', en: 'Halve $48$ twice.' },
    explanation: {
      es: 'La mitad de $48$ es $24$, y la mitad de $24$ es $12$.',
      en: 'Half of $48$ is $24$, and half of $24$ is $12$.',
    },
    check: 'Dividí por programa 48 entre 2 dos veces: 12.',
  }),

  p5(27, 'numbers', 'easy', {
    question: {
      es: 'Cada paquete trae $12$ galletas. Compro $5$ paquetes y me como $7$ galletas. ¿Cuántas me quedan?',
      en: 'Each packet has $12$ cookies. I buy $5$ packets and eat $7$ cookies. How many do I have left?',
    },
    options: same(['$43$', '$53$', '$55$', '$60$', '$67$']),
    correctAnswer: 'B',
    hint: { es: 'Primero cuenta cuántas galletas compraste.', en: 'First count how many cookies you bought.' },
    explanation: {
      es: 'Compro $5 \\cdot 12 = 60$ galletas y me quedan $60 - 7 = 53$.',
      en: 'I buy $5 \\cdot 12 = 60$ cookies and I have $60 - 7 = 53$ left.',
    },
    check: 'Calculé por programa 5·12 − 7 = 53.',
  }),

  p5(28, 'numbers', 'easy', {
    question: {
      es: '¿Cuál de estos números es el mayor?',
      en: 'Which of these numbers is the largest?',
    },
    options: {
      es: ['$0{,}5$', '$\\dfrac{1}{4}$', '$0{,}45$', '$\\dfrac{2}{5}$', '$\\dfrac{3}{5}$'],
      en: ['$0.5$', '$\\dfrac{1}{4}$', '$0.45$', '$\\dfrac{2}{5}$', '$\\dfrac{3}{5}$'],
    },
    correctAnswer: 'E',
    hint: { es: 'Escríbelos todos como decimales.', en: 'Write them all as decimals.' },
    explanation: {
      es: 'Como decimales son $0{,}5$; $0{,}25$; $0{,}45$; $0{,}4$ y $0{,}6$. El mayor es $0{,}6 = \\dfrac{3}{5}$.',
      en: 'As decimals they are $0.5$, $0.25$, $0.45$, $0.4$ and $0.6$. The largest is $0.6 = \\dfrac{3}{5}$.',
    },
    check: 'Comparé por programa los cinco valores como fracciones exactas: el mayor es 3/5.',
  }),

  p5(29, 'numbers', 'medium', {
    question: {
      es: 'Son las $9{:}40$ de la mañana. ¿Qué hora será dentro de $2$ horas y $35$ minutos?',
      en: 'It is $9{:}40$ in the morning. What time will it be in $2$ hours and $35$ minutes?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p5-029.svg',
      alt: { es: 'Un reloj de agujas que marca las 9:40.', en: 'An analog clock showing 9:40.' },
    },
    options: same(['$11{:}15$', '$12{:}05$', '$12{:}15$', '$12{:}25$', '$12{:}75$']),
    correctAnswer: 'C',
    hint: { es: 'Suma primero las $2$ horas. Faltan $20$ minutos para la hora siguiente.', en: 'Add the $2$ hours first. It is $20$ minutes to the next hour.' },
    explanation: {
      es: 'Dos horas después son las $11{:}40$. Con $20$ minutos más son las $12{:}00$, y faltan $15$ minutos: las $12{:}15$.',
      en: 'Two hours later it is $11{:}40$. With $20$ more minutes it is $12{:}00$, and $15$ minutes remain: $12{:}15$.',
    },
    check: 'Sumé por programa los minutos desde medianoche: 580 + 155 = 735, que son las 12:15.',
  }),

  p5(30, 'numbers', 'medium', {
    question: {
      es: 'Lina tiene $12$ dólares y ahorra $3$ dólares cada semana. ¿En cuántas semanas tendrá $48$ dólares?',
      en: 'Lina has $12$ dollars and saves $3$ dollars every week. In how many weeks will she have $48$ dollars?',
    },
    options: same(['$10$', '$12$', '$14$', '$16$', '$36$']),
    correctAnswer: 'B',
    hint: { es: '¿Cuánto le falta? ¿Cuántas veces cabe $3$ en eso?', en: 'How much is she missing? How many times does $3$ go into that?' },
    explanation: {
      es: 'Le faltan $48 - 12 = 36$ dólares. A $3$ por semana, tarda $36 \\div 3 = 12$ semanas.',
      en: 'She is missing $48 - 12 = 36$ dollars. At $3$ a week, it takes $36 \\div 3 = 12$ weeks.',
    },
    check: 'Simulé por programa el ahorro semana a semana: llega a 48 en la semana 12.',
  }),

  p5(31, 'numbers', 'hard', {
    question: {
      es: 'Se escriben todos los números del $1$ al $50$. ¿Cuántas veces se escribe la cifra $3$?',
      en: 'All the numbers from $1$ to $50$ are written down. How many times is the digit $3$ written?',
    },
    options: same(['$5$', '$10$', '$14$', '$15$', '$16$']),
    correctAnswer: 'D',
    hint: { es: 'Cuenta por separado los $3$ de las unidades y los de las decenas. Cuidado con el $33$.', en: 'Count the $3$s in the units and those in the tens separately. Watch out for $33$.' },
    explanation: {
      es: 'En las unidades: $3, 13, 23, 33, 43$, que son $5$. En las decenas: del $30$ al $39$, que son $10$. El $33$ se cuenta en las dos porque tiene dos cifras $3$. En total, $15$.',
      en: 'In the units: $3, 13, 23, 33, 43$, which is $5$. In the tens: $30$ to $39$, which is $10$. $33$ counts in both because it has two $3$s. In total, $15$.',
    },
    check: 'Conté por programa cada cifra 3 de los números del 1 al 50: 15.',
  }),

  p5(32, 'numbers', 'hard', {
    question: {
      es: 'Un tanque lleno de agua pesa $50$ kg. Con la mitad del agua pesa $30$ kg. ¿Cuánto pesa el tanque vacío?',
      en: 'A tank full of water weighs $50$ kg. With half of the water it weighs $30$ kg. How much does the empty tank weigh?',
    },
    options: same(['$5$ kg', '$10$ kg', '$15$ kg', '$20$ kg', '$25$ kg']),
    correctAnswer: 'B',
    hint: { es: 'La diferencia de $20$ kg es lo que pesa media agua.', en: 'The difference of $20$ kg is what half the water weighs.' },
    explanation: {
      es: 'Al sacar la mitad del agua se pierden $20$ kg, así que toda el agua pesa $40$ kg. El tanque vacío pesa $50 - 40 = 10$ kg.',
      en: 'Taking out half the water removes $20$ kg, so all the water weighs $40$ kg. The empty tank weighs $50 - 40 = 10$ kg.',
    },
    check: 'Probé por programa todos los pesos del tanque de 0 a 50: solo con 10 se cumplen las dos condiciones.',
  }),

  p5(33, 'logic', 'easy', {
    question: {
      es: 'Todos los gatos de Mía son negros. Luna es una gata de Mía. ¿Qué es seguro?',
      en: 'All of Mía\'s cats are black. Luna is one of Mía\'s cats. What is certain?',
    },
    options: {
      es: ['Luna es negra', 'Luna es blanca', 'Mía tiene dos gatos', 'Todos los gatos son negros', 'Luna es la única gata de Mía'],
      en: ['Luna is black', 'Luna is white', 'Mía has two cats', 'All cats are black', 'Luna is Mía\'s only cat'],
    },
    correctAnswer: 'A',
    hint: { es: 'Fíjate solo en lo que dicen las dos frases, nada más.', en: 'Look only at what the two sentences say, nothing more.' },
    explanation: {
      es: 'Luna es de los gatos de Mía, y todos ellos son negros: Luna es negra. Lo demás no se puede saber con esas frases.',
      en: 'Luna is one of Mía\'s cats, and all of them are black: Luna is black. The rest cannot be known from those sentences.',
    },
    check: 'Comprobé cada opción con un contraejemplo: Mía con dos gatas negras o con tres, y otros gatos de otro color. Solo la primera se cumple siempre.',
  }),

  p5(34, 'logic', 'easy', {
    question: {
      es: 'En una bolsa hay $5$ pelotas rojas y $3$ azules. Sin mirar, ¿cuántas pelotas debes sacar, como mínimo, para estar seguro de tener una azul?',
      en: 'A bag has $5$ red balls and $3$ blue ones. Without looking, how many balls must you take out, at least, to be sure of having a blue one?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p5-034.svg',
      alt: { es: 'Una bolsa con 5 pelotas rojas y 3 azules.', en: 'A bag with 5 red balls and 3 blue ones.' },
    },
    options: same(['$1$', '$3$', '$5$', '$7$', '$6$']),
    correctAnswer: 'E',
    hint: { es: 'Piensa en la peor suerte posible.', en: 'Think about the worst possible luck.' },
    explanation: {
      es: 'Con la peor suerte, las primeras $5$ son todas rojas. La siguiente ya tiene que ser azul: $6$ pelotas.',
      en: 'With the worst luck, the first $5$ are all red. The next one must be blue: $6$ balls.',
    },
    check: 'Recorrí por programa todos los órdenes de las 8 pelotas: la primera azul sale, en el peor caso, en el sexto lugar.',
  }),

  p5(35, 'logic', 'medium', {
    question: {
      es: 'Rosa nada $3$ días de lunes a viernes, y nunca dos días seguidos. ¿Qué día es seguro que no nada?',
      en: 'Rosa swims on $3$ days from Monday to Friday, never on two days in a row. Which day is it certain that she does not swim?',
    },
    options: {
      es: ['Lunes', 'Miércoles', 'Martes', 'Viernes', 'Ninguno es seguro'],
      en: ['Monday', 'Wednesday', 'Tuesday', 'Friday', 'None is certain'],
    },
    correctAnswer: 'C',
    hint: { es: 'Prueba a colocar los tres días en la semana.', en: 'Try placing the three days in the week.' },
    explanation: {
      es: 'Para que quepan $3$ días sin dos seguidos entre $5$, la única forma es lunes, miércoles y viernes. Así que seguro no nada el martes (ni el jueves).',
      en: 'For $3$ days to fit among $5$ with no two in a row, the only way is Monday, Wednesday and Friday. So she certainly does not swim on Tuesday (or Thursday).',
    },
    check: 'Probé por programa las 10 formas de elegir 3 días de 5: solo lunes, miércoles y viernes no tiene dos seguidos.',
  }),

  p5(36, 'logic', 'medium', {
    question: {
      es: 'Un as, un rey y una dama están en fila. El rey está a la izquierda de la dama, y el as no está al lado de la dama. ¿Qué carta está en el medio?',
      en: 'An ace, a king and a queen are in a row. The king is to the left of the queen, and the ace is not next to the queen. Which card is in the middle?',
    },
    options: {
      es: ['El as', 'El rey', 'La dama', 'Cualquiera', 'No se puede saber'],
      en: ['The ace', 'The king', 'The queen', 'Any of them', 'It cannot be known'],
    },
    correctAnswer: 'B',
    hint: { es: 'Si el as no toca a la dama, ¿qué carta queda entre ellos?', en: 'If the ace does not touch the queen, which card is between them?' },
    explanation: {
      es: 'El as y la dama no están juntos, así que están en los extremos y entre ellos queda el rey. El orden es as, rey y dama.',
      en: 'The ace and the queen are not together, so they are at the ends with the king between them. The order is ace, king, queen.',
    },
    check: 'Recorrí por programa las 6 ordenaciones: solo as, rey, dama cumple las dos condiciones.',
  }),

  p5(37, 'logic', 'hard', {
    question: {
      es: 'Ana, Beto y Caro comieron $1$, $2$ y $3$ galletas, no se sabe en qué orden. Ana comió más que Beto, Caro no comió $2$ y Beto no comió $1$. ¿Cuántas galletas comió Ana?',
      en: 'Ana, Beto and Caro ate $1$, $2$ and $3$ cookies, in some unknown order. Ana ate more than Beto, Caro did not eat $2$ and Beto did not eat $1$. How many cookies did Ana eat?',
    },
    options: {
      es: ['$1$', '$2$', 'No se puede saber', '$3$', 'Depende de Caro'],
      en: ['$1$', '$2$', 'It cannot be known', '$3$', 'It depends on Caro'],
    },
    correctAnswer: 'D',
    hint: { es: 'Empieza por Beto: no comió $1$, y tampoco puede haber comido $3$. ¿Por qué?', en: 'Start with Beto: he did not eat $1$, and he cannot have eaten $3$ either. Why?' },
    explanation: {
      es: 'Beto no comió $1$, y tampoco $3$, porque Ana comió más que él. Entonces Beto comió $2$. Ana comió más, así que comió $3$, y a Caro le queda $1$.',
      en: 'Beto did not eat $1$, nor $3$, because Ana ate more than him. So Beto ate $2$. Ana ate more, so she ate $3$, which leaves $1$ for Caro.',
    },
    check: 'Recorrí por programa los 6 repartos: solo Ana 3, Beto 2, Caro 1 cumple las condiciones.',
  }),

  p5(38, 'logic', 'hard', {
    question: {
      es: 'Para cortar un tronco en $3$ pedazos se tarda $12$ minutos. Si cada corte tarda lo mismo, ¿cuánto se tarda en cortar un tronco igual en $6$ pedazos?',
      en: 'Cutting a log into $3$ pieces takes $12$ minutes. If each cut takes the same time, how long does it take to cut an identical log into $6$ pieces?',
    },
    options: {
      es: ['$24$ minutos', '$18$ minutos', '$36$ minutos', '$30$ minutos', '$20$ minutos'],
      en: ['$24$ minutes', '$18$ minutes', '$36$ minutes', '$30$ minutes', '$20$ minutes'],
    },
    correctAnswer: 'D',
    hint: { es: '¿Cuántos cortes hacen falta para tener $3$ pedazos?', en: 'How many cuts does it take to get $3$ pieces?' },
    explanation: {
      es: 'Para $3$ pedazos hacen falta $2$ cortes, así que cada corte tarda $6$ minutos. Para $6$ pedazos hacen falta $5$ cortes: $5 \\cdot 6 = 30$ minutos.',
      en: 'For $3$ pieces it takes $2$ cuts, so each cut takes $6$ minutes. For $6$ pieces it takes $5$ cuts: $5 \\cdot 6 = 30$ minutes.',
    },
    check: 'Calculé por programa los cortes como pedazos menos uno: 12/2 · 5 = 30.',
  }),

  p5(39, 'geometry', 'easy', {
    question: {
      es: 'Un triángulo tiene lados de $5$ cm, $7$ cm y $8$ cm. ¿Cuál es su perímetro?',
      en: 'A triangle has sides of $5$ cm, $7$ cm and $8$ cm. What is its perimeter?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p5-039.svg',
      alt: { es: 'Un triángulo con lados de 5 cm, 7 cm y 8 cm.', en: 'A triangle with sides of 5 cm, 7 cm and 8 cm.' },
    },
    options: same(['$15$ cm', '$20$ cm', '$28$ cm', '$40$ cm', '$280$ cm']),
    correctAnswer: 'B',
    hint: { es: 'El perímetro es la suma de los lados.', en: 'The perimeter is the sum of the sides.' },
    explanation: {
      es: '$5 + 7 + 8 = 20$ cm.',
      en: '$5 + 7 + 8 = 20$ cm.',
    },
    check: 'Sumé por programa los tres lados: 20.',
  }),

  p5(40, 'geometry', 'easy', {
    question: {
      es: '¿Cuántos ejes de simetría tiene un cuadrado?',
      en: 'How many lines of symmetry does a square have?',
    },
    options: same(['$1$', '$2$', '$4$', '$6$', '$8$']),
    correctAnswer: 'C',
    hint: { es: 'No olvides las diagonales.', en: 'Do not forget the diagonals.' },
    explanation: {
      es: 'Tiene $2$ ejes que pasan por los puntos medios de lados opuestos y $2$ por las diagonales: $4$ en total.',
      en: 'It has $2$ lines through the midpoints of opposite sides and $2$ along the diagonals: $4$ in total.',
    },
    check: 'Probé por programa las 8 simetrías del cuadrado: 4 son reflexiones.',
  }),

  p5(41, 'geometry', 'medium', {
    question: {
      es: 'A un rectángulo de $8$ cm por $6$ cm se le recorta un cuadrado de $2$ cm de lado en una esquina. ¿Cuál es el perímetro de la figura que queda?',
      en: 'A $2$ cm square is cut from one corner of an $8$ cm by $6$ cm rectangle. What is the perimeter of the remaining shape?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p5-041.svg',
      alt: { es: 'Un rectángulo de 8 cm por 6 cm al que le falta un cuadrado de 2 cm en una esquina.', en: 'An 8 cm by 6 cm rectangle with a 2 cm square cut from one corner.' },
    },
    options: same(['$24$ cm', '$26$ cm', '$28$ cm', '$30$ cm', '$32$ cm']),
    correctAnswer: 'C',
    hint: { es: 'Haz un dibujo: los dos lados nuevos reemplazan a dos trozos que se quitaron.', en: 'Draw it: the two new sides replace two pieces that were removed.' },
    explanation: {
      es: 'Al recortar se quitan $2$ cm de dos lados, pero aparecen dos lados nuevos de $2$ cm. El perímetro no cambia: $2 \\cdot (8 + 6) = 28$ cm.',
      en: 'Cutting removes $2$ cm from two sides, but two new $2$ cm sides appear. The perimeter does not change: $2 \\cdot (8 + 6) = 28$ cm.',
    },
    check: 'Recorrí por programa los lados de la figura sobre una cuadrícula y sumé las medidas: 28.',
  }),

  p5(42, 'geometry', 'hard', {
    question: {
      es: 'En una cuadrícula de $3$ por $3$, ¿cuántos cuadrados hay en total, contando los de todos los tamaños?',
      en: 'In a $3$ by $3$ grid, how many squares are there in total, counting all sizes?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p5-042.svg',
      alt: { es: 'Una cuadrícula de 3 por 3.', en: 'A 3 by 3 grid.' },
    },
    options: same(['$9$', '$10$', '$13$', '$14$', '$16$']),
    correctAnswer: 'D',
    hint: { es: 'Cuenta por tamaños: de lado $1$, de lado $2$ y de lado $3$.', en: 'Count by size: side $1$, side $2$ and side $3$.' },
    explanation: {
      es: 'De lado $1$ hay $9$, de lado $2$ hay $4$ y de lado $3$ hay $1$. En total, $9 + 4 + 1 = 14$.',
      en: 'There are $9$ of side $1$, $4$ of side $2$ and $1$ of side $3$. In total, $9 + 4 + 1 = 14$.',
    },
    check: 'Recorrí por programa todas las esquinas y tamaños posibles dentro de la cuadrícula: 14.',
  }),

  p5(43, 'geometry', 'hard', {
    question: {
      es: 'Una hoja cuadrada se dobla por la mitad y queda un rectángulo de $30$ cm de perímetro. ¿Cuál es el área de la hoja sin doblar?',
      en: 'A square sheet is folded in half, forming a rectangle with a perimeter of $30$ cm. What is the area of the unfolded sheet?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p5-043.svg',
      alt: { es: 'Una hoja cuadrada con una línea punteada en el medio y una flecha que muestra cómo se dobla por la mitad.', en: 'A square sheet with a dashed line through the middle and an arrow showing how it folds in half.' },
    },
    options: same(['$50$ cm²', '$100$ cm²', '$225$ cm²', '$150$ cm²', '$400$ cm²']),
    correctAnswer: 'B',
    hint: { es: 'Si el lado es $L$, el rectángulo mide $L$ por la mitad de $L$.', en: 'If the side is $L$, the rectangle measures $L$ by half of $L$.' },
    explanation: {
      es: 'El perímetro del rectángulo equivale a $3$ lados de la hoja: dos lados completos y dos mitades. Cada lado mide $30 \\div 3 = 10$ cm y el área es $10 \\cdot 10 = 100$ cm².',
      en: 'The perimeter of the rectangle equals $3$ sides of the sheet: two full sides and two halves. Each side is $30 \\div 3 = 10$ cm and the area is $10 \\cdot 10 = 100$ cm².',
    },
    check: 'Probé por programa lados de la hoja del 1 al 30: solo con 10 el rectángulo doblado tiene perímetro 30.',
  }),

  p5(44, 'patterns', 'easy', {
    question: {
      es: 'En la siguiente serie, ¿qué número sigue?\n$100, 93, 86, 79, \\dots$',
      en: 'In the following series, which number comes next?\n$100, 93, 86, 79, \\dots$',
    },
    options: same(['$69$', '$72$', '$73$', '$75$', '$76$']),
    correctAnswer: 'B',
    hint: { es: '¿Cuánto baja cada vez?', en: 'How much does it go down each time?' },
    explanation: {
      es: 'Cada número es $7$ menos que el anterior: $79 - 7 = 72$.',
      en: 'Each number is $7$ less than the one before: $79 - 7 = 72$.',
    },
    check: 'Generé por programa la serie restando 7: 100, 93, 86, 79, 72.',
  }),

  p5(45, 'patterns', 'medium', {
    question: {
      es: 'En la siguiente serie, ¿qué número sigue?\n$1, 2, 4, 7, 11, 16, \\dots$',
      en: 'In the following series, which number comes next?\n$1, 2, 4, 7, 11, 16, \\dots$',
    },
    options: same(['$20$', '$21$', '$22$', '$24$', '$26$']),
    correctAnswer: 'C',
    hint: { es: 'Mira cuánto se suma en cada paso.', en: 'Look at how much is added at each step.' },
    explanation: {
      es: 'Se suma $1$, luego $2$, $3$, $4$ y $5$. Ahora toca sumar $6$: $16 + 6 = 22$.',
      en: 'First $1$ is added, then $2$, $3$, $4$ and $5$. Now it is time to add $6$: $16 + 6 = 22$.',
    },
    check: 'Generé por programa la serie sumando 1, 2, 3, …: el séptimo término es 22.',
  }),

  p5(46, 'patterns', 'medium', {
    question: {
      es: 'Una luz roja parpadea cada $6$ segundos y una verde cada $8$ segundos. Acaban de parpadear juntas. ¿Dentro de cuántos segundos volverán a parpadear juntas?',
      en: 'A red light blinks every $6$ seconds and a green one every $8$ seconds. They have just blinked together. In how many seconds will they next blink together?',
    },
    options: same(['$14$', '$16$', '$24$', '$36$', '$48$']),
    correctAnswer: 'C',
    hint: { es: 'Escribe los momentos de cada luz: $6, 12, 18, \\dots$ y $8, 16, 24, \\dots$', en: 'Write the moments of each light: $6, 12, 18, \\dots$ and $8, 16, 24, \\dots$' },
    explanation: {
      es: 'La roja parpadea en $6, 12, 18, 24, \\dots$ y la verde en $8, 16, 24, \\dots$ El primer momento común es $24$.',
      en: 'The red one blinks at $6, 12, 18, 24, \\dots$ and the green one at $8, 16, 24, \\dots$ The first common moment is $24$.',
    },
    check: 'Simulé por programa los segundos uno por uno: la primera coincidencia es en el 24.',
  }),

  p5(47, 'patterns', 'hard', {
    question: {
      es: 'Los números se colocan en filas: la fila $1$ tiene $1$ número, la fila $2$ tiene $2$, la fila $3$ tiene $3$, y así sucesivamente, como en la figura. ¿Cuál es el primer número de la fila $10$?',
      en: 'Numbers are placed in rows: row $1$ has $1$ number, row $2$ has $2$, row $3$ has $3$, and so on, as in the figure. What is the first number in row $10$?',
    },
    figure: {
      src: '/question-images/olimpiada/ol-p5-047.svg',
      alt: { es: 'Números en filas que crecen: 1; 2 y 3; 4, 5 y 6; 7, 8, 9 y 10; y así sigue.', en: 'Numbers in growing rows: 1; 2 and 3; 4, 5 and 6; 7, 8, 9 and 10; and so on.' },
    },
    options: same(['$37$', '$45$', '$46$', '$50$', '$55$']),
    correctAnswer: 'C',
    hint: { es: 'Antes de la fila $10$ hay $1 + 2 + \\dots + 9$ números.', en: 'Before row $10$ there are $1 + 2 + \\dots + 9$ numbers.' },
    explanation: {
      es: 'Antes de la fila $10$ hay $1 + 2 + \\dots + 9 = 45$ números, así que el último de la fila $9$ es $45$. La fila $10$ empieza en $46$.',
      en: 'Before row $10$ there are $1 + 2 + \\dots + 9 = 45$ numbers, so the last one in row $9$ is $45$. Row $10$ starts at $46$.',
    },
    check: 'Llené por programa las filas número por número: la fila 10 empieza en 46.',
  }),

  p5(48, 'counting', 'medium', {
    question: {
      es: 'En un baile hay $3$ niños y $4$ niñas. ¿Cuántas parejas distintas de un niño y una niña se pueden formar?',
      en: 'At a dance there are $3$ boys and $4$ girls. How many different pairs of one boy and one girl can be formed?',
    },
    options: same(['$7$', '$12$', '$14$', '$21$', '$24$']),
    correctAnswer: 'B',
    hint: { es: 'Cada niño puede bailar con cada niña.', en: 'Each boy can dance with each girl.' },
    explanation: {
      es: 'Cada uno de los $3$ niños puede formar pareja con $4$ niñas: $3 \\cdot 4 = 12$.',
      en: 'Each of the $3$ boys can pair up with $4$ girls: $3 \\cdot 4 = 12$.',
    },
    check: 'Generé por programa todas las parejas niño-niña: 12.',
  }),

  p5(49, 'counting', 'medium', {
    question: {
      es: '¿De cuántas maneras se pueden sentar $3$ amigos en $3$ sillas en fila?',
      en: 'In how many ways can $3$ friends sit on $3$ chairs in a row?',
    },
    options: same(['$3$', '$6$', '$8$', '$9$', '$27$']),
    correctAnswer: 'B',
    hint: { es: '¿Cuántos pueden sentarse en la primera silla? ¿Y en la segunda?', en: 'How many can sit on the first chair? And on the second?' },
    explanation: {
      es: 'En la primera silla puede ir cualquiera de los $3$, en la segunda uno de los $2$ que quedan, y en la última el que falta: $3 \\cdot 2 \\cdot 1 = 6$.',
      en: 'Any of the $3$ can go on the first chair, one of the $2$ left on the second, and the last one on the third: $3 \\cdot 2 \\cdot 1 = 6$.',
    },
    check: 'Generé por programa las ordenaciones de 3 personas: 6.',
  }),

  p5(50, 'counting', 'hard', {
    question: {
      es: '¿Cuántos números de tres cifras tienen cifras que suman $4$?',
      en: 'How many three-digit numbers have digits that add up to $4$?',
    },
    options: same(['$6$', '$8$', '$9$', '$12$', '$10$']),
    correctAnswer: 'E',
    hint: { es: 'Agrúpalos por la primera cifra, que no puede ser $0$.', en: 'Group them by the first digit, which cannot be $0$.' },
    explanation: {
      es: 'Con $1$ al inicio: $103, 112, 121, 130$. Con $2$: $202, 211, 220$. Con $3$: $301, 310$. Con $4$: $400$. En total, $4 + 3 + 2 + 1 = 10$.',
      en: 'Starting with $1$: $103, 112, 121, 130$. With $2$: $202, 211, 220$. With $3$: $301, 310$. With $4$: $400$. In total, $4 + 3 + 2 + 1 = 10$.',
    },
    check: 'Recorrí por programa los números del 100 al 999: 10 tienen cifras que suman 4.',
  }),
];
