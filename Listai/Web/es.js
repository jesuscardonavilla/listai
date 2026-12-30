// Spanish glosses and step-by-step explanations
const ES_THING = { // singular/plural Russian noun: [Spanish noun, Spanish gender, plural]
  'дом': ['casa','f'], 'телефон': ['teléfono','m'], 'город': ['ciudad','f'], 'музей': ['museo','m'], 'друг': ['amigo','m'],
  'книга': ['libro','m'], 'машина': ['coche','m'], 'палатка': ['tienda de campaña','f'], 'квартира': ['apartamento','m'], 'дверь': ['puerta','f'],
  'окно': ['ventana','f'], 'место': ['lugar','m'], 'море': ['mar','m'], 'здание': ['edificio','m'],
  'дома': ['casas','f',1], 'книги': ['libros','m',1], 'окна': ['ventanas','f',1], 'машины': ['coches','m',1], 'города': ['ciudades','f',1], 'цветы': ['flores','f',1] };
const ES_HOW = { 'нов': 'nuevo nueva nuevos nuevas', 'больш': 'grande grande grandes grandes', 'красив': 'bonito bonita bonitos bonitas', 'стар': 'viejo vieja viejos viejas', 'хорош': 'bueno buena buenos buenas', 'маленьк': 'pequeño pequeña pequeños pequeñas', 'интересн': 'interesante interesante interesantes interesantes', 'дорог': 'caro cara caros caras', 'плох': 'malo mala malos malas', 'последн': 'último última últimos últimas' };
function esPair(stem, noun, definite) {
  const [n, g, pl] = ES_THING[noun], adj = ES_HOW[stem].split(' ')[(pl ? 2 : 0) + (g === 'f' ? 1 : 0)];
  if (stem === 'последн') return (pl ? (g === 'f' ? 'las ' : 'los ') : (g === 'f' ? 'la ' : 'el ')) + adj + ' ' + n;
  return (pl ? '' : g === 'f' ? 'una ' : 'un ') + n + ' ' + adj;
}
const ES = Object.fromEntries(`a new house|una casa nueva
a beautiful girl|una chica bonita
a big window|una ventana grande
beautiful flowers|flores bonitas
a new phone|un teléfono nuevo
an interesting book|un libro interesante
a blue sea|un mar azul
a good person|una buena persona
a tasty apple|una manzana rica
a small dog|un perro pequeño
new cars|coches nuevos
a tall building|un edificio alto
an expensive apartment|un apartamento caro
big cities|ciudades grandes
I don’t have a new house.|No tengo una casa nueva.
I don’t have a beautiful car.|No tengo un coche bonito.
I don’t have a big window.|No tengo una ventana grande.
I don’t have an interesting book.|No tengo un libro interesante.
I don’t have a new phone.|No tengo un teléfono nuevo.
This is a beautiful girl.|Esta es una chica bonita.
I live in my friend’s house.|Vivo en la casa de mi amigo.
This is the new student’s book.|Este es el libro del nuevo estudiante.
I don’t have a big car.|No tengo un coche grande.
I came from a big city.|Vine de una ciudad grande.
for a beautiful girl|para una chica bonita
without a new phone|sin un teléfono nuevo
I love the mountains.|Me encantan las montañas.
Do you like to travel?|¿Te gusta viajar?
He lives in a big city.|Él vive en una ciudad grande.
I prefer the ocean.|Prefiero el océano.
She is reading a book.|Ella está leyendo un libro.
Do you speak Russian?|¿Hablas ruso?
I love travelling with friends|Me encanta viajar con amigos
What do you like to do?|¿Qué te gusta hacer?
I don’t have time|No tengo tiempo
How was your day?|¿Cómo te fue el día?
dad|papá
sea|mar
door|puerta
museum|museo
week|semana
coffee|café
sun|sol
day|día
new|nuevo
beautiful|bonito
interesting|interesante
tasty|rico
old|viejo
cold|frío
warm|cálido
kind|amable, bueno
difficult|difícil
fast|rápido
big|grande
small|pequeño
good|bueno
bad|malo
tall, high|alto
expensive, dear|caro, querido
young|joven
simple|sencillo
other|otro
Russian|ruso
easy, light|fácil, ligero
quiet|tranquilo, silencioso
dark blue|azul oscuro
last|último
to love, to like|amar, gustar
to travel|viajar
to prefer|preferir
to do, to be busy with|dedicarse a
to live|vivir
to speak|hablar
to think|pensar
to know|saber
to understand|entender
to read|leer
to do, to make|hacer
to want|querer
to see|ver
to go on foot|ir a pie
to go by vehicle|ir en vehículo
to go for a walk|pasear
journey, trip|viaje
adventure|aventura
hiking trip|excursión
trail|sendero
waterfall|cascada
landscape|paisaje
tent|tienda de campaña
campfire|fogata
nature|naturaleza
impression|impresión
house|casa
city|ciudad
phone|teléfono
car|coche
book|libro
girl|chica
window|ventana
place|lugar
building|edificio`.split('\n').map(x => x.split('|')));
