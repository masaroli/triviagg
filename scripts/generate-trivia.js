import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const triviaData = [
    // ... Primeras 20
    { id: 1, category: "Deportes", question: "¿En qué años ganó la selección argentina la Copa Mundial de la FIFA?", options: ["1978, 1986 y 2022", "1930, 1978 y 1986", "1978, 1990 y 2022", "1986, 1990 y 2014"], correctAnswer: "1978, 1986 y 2022", difficulty: "fácil" },
    { id: 2, category: "Geografía", question: "¿Cuál es el pico más alto de Argentina?", options: ["Aconcagua", "Monte Pissis", "Ojos del Salado", "Cerro Bonete"], correctAnswer: "Aconcagua", difficulty: "fácil" },
    { id: 3, category: "Historia", question: "¿En qué año se declaró la Independencia de la República Argentina?", options: ["1816", "1810", "1853", "1820"], correctAnswer: "1816", difficulty: "fácil" },
    { id: 4, category: "Geografía", question: "¿Qué provincia es conocida como 'El Jardín de la República'?", options: ["Tucumán", "Mendoza", "Salta", "Córdoba"], correctAnswer: "Tucumán", difficulty: "medio" },
    { id: 5, category: "Cultura", question: "¿Quién escribió la famosa obra literaria 'El Aleph'?", options: ["Jorge Luis Borges", "Julio Cortázar", "Ernesto Sabato", "Adolfo Bioy Casares"], correctAnswer: "Jorge Luis Borges", difficulty: "medio" },
    { id: 6, category: "Historia", question: "¿Qué presidente argentino promulgó la Ley 13.010, estableciendo el sufragio femenino a nivel nacional?", options: ["Juan Domingo Perón", "Hipólito Yrigoyen", "Arturo Frondizi", "Raúl Alfonsín"], correctAnswer: "Juan Domingo Perón", difficulty: "medio" },
    { id: 7, category: "Geografía", question: "¿Cuál es el río más largo que atraviesa el territorio de Argentina?", options: ["Río Paraná", "Río Uruguay", "Río de la Plata", "Río Colorado"], correctAnswer: "Río Paraná", difficulty: "fácil" },
    { id: 8, category: "Gastronomía", question: "¿Cuál de estas opciones es considerada la infusión nacional de Argentina?", options: ["Mate", "Café con leche", "Té negro", "Tereré"], correctAnswer: "Mate", difficulty: "fácil" },
    { id: 9, category: "Entretenimiento", question: "¿Qué película argentina ganó el Premio Óscar a la Mejor Película de Habla no Inglesa en el año 2010?", options: ["El secreto de sus ojos", "La historia oficial", "Nueve reinas", "Relatos salvajes"], correctAnswer: "El secreto de sus ojos", difficulty: "medio" },
    { id: 10, category: "Economía", question: "¿Cuál es la moneda de curso legal vigente en el país desde 1992?", options: ["Peso argentino", "Austral", "Peso ley", "Peso moneda nacional"], correctAnswer: "Peso argentino", difficulty: "fácil" },
    { id: 11, category: "Ciencia", question: "¿Quién fue el primer científico argentino en recibir un Premio Nobel, obtenido en 1947?", options: ["Bernardo Houssay", "Luis Federico Leloir", "César Milstein", "René Favaloro"], correctAnswer: "Bernardo Houssay", difficulty: "difícil" },
    { id: 12, category: "Música", question: "¿A quién se lo conoce con el apodo de 'El Zorzal Criollo'?", options: ["Carlos Gardel", "Astor Piazzolla", "Julio Sosa", "Aníbal Troilo"], correctAnswer: "Carlos Gardel", difficulty: "fácil" },
    { id: 13, category: "Música", question: "¿Qué icónica banda de rock fundó y lideró Gustavo Cerati?", options: ["Soda Stereo", "Patricio Rey y sus Redonditos de Ricota", "Sumo", "Serú Girán"], correctAnswer: "Soda Stereo", difficulty: "fácil" },
    { id: 14, category: "Deportes", question: "¿A qué histórico equipo de fútbol argentino se lo suele apodar 'El Millonario'?", options: ["River Plate", "Boca Juniors", "Independiente", "Racing Club"], correctAnswer: "River Plate", difficulty: "fácil" },
    { id: 15, category: "Geografía", question: "¿En qué provincia se encuentra ubicado el famoso Glaciar Perito Moreno?", options: ["Santa Cruz", "Tierra del Fuego", "Chubut", "Neuquén"], correctAnswer: "Santa Cruz", difficulty: "fácil" },
    { id: 16, category: "Deportes", question: "¿Qué deportista argentino es apodado 'La Pulga'?", options: ["Lionel Messi", "Diego Maradona", "Emanuel Ginóbili", "Juan Martín del Potro"], correctAnswer: "Lionel Messi", difficulty: "fácil" },
    { id: 17, category: "Gastronomía", question: "¿Qué postre argentino tradicional consiste en dos galletas unidas por dulce de leche y bañadas en chocolate o azúcar?", options: ["Alfajor", "Churros", "Vigilante", "Rogel"], correctAnswer: "Alfajor", difficulty: "fácil" },
    { id: 18, category: "Historia", question: "¿Qué nombre recibe la Revolución de mayo de 1810 donde se formó el Primer Gobierno Patrio?", options: ["Revolución de Mayo", "Grito de Asencio", "Guerra Gaucha", "Éxodo Jujeño"], correctAnswer: "Revolución de Mayo", difficulty: "fácil" },
    { id: 19, category: "Cultura", question: "¿Qué dibujante y humorista gráfico argentino creó al icónico personaje 'Mafalda'?", options: ["Quino", "Fontanarrosa", "Nik", "Liniers"], correctAnswer: "Quino", difficulty: "fácil" },
    { id: 20, category: "Turismo", question: "¿En qué parque nacional se encuentran las Cataratas del Iguazú?", options: ["Parque Nacional Iguazú", "Parque Nacional Nahuel Huapi", "Parque Nacional Los Glaciares", "Parque Nacional Talampaya"], correctAnswer: "Parque Nacional Iguazú", difficulty: "fácil" },

    // Nivel "Ahora Caigo" - Cultura General y Respuestas Rápidas (Nuevas 80 preguntas)
    { id: 21, category: "General", question: "¿Cuántos colores tiene el arcoíris?", options: ["7", "6", "8", "5"], correctAnswer: "7", difficulty: "fácil" },
    { id: 22, category: "General", question: "¿Qué instrumento toca Charly García principalmente?", options: ["Piano / Teclado", "Batería", "Trompeta", "Bajo"], correctAnswer: "Piano / Teclado", difficulty: "fácil" },
    { id: 23, category: "Geografía", question: "¿Con cuántos países limita Argentina?", options: ["5", "4", "6", "3"], correctAnswer: "5", difficulty: "medio" },
    { id: 24, category: "Deportes", question: "¿Qué tenista argentino ganó el US Open en 2009?", options: ["Juan Martín del Potro", "David Nalbandian", "Guillermo Coria", "Gastón Gaudio"], correctAnswer: "Juan Martín del Potro", difficulty: "fácil" },
    { id: 25, category: "Entretenimiento", question: "¿Quién fue la mítica conductora de los 'Almuerzos' en la televisión argentina?", options: ["Mirtha Legrand", "Susana Giménez", "Moria Casán", "Cris Morena"], correctAnswer: "Mirtha Legrand", difficulty: "fácil" },
    { id: 26, category: "Historia", question: "¿Cómo se llama el estrecho que separa Tierra del Fuego del continente Antártico?", options: ["Pasaje de Drake", "Estrecho de Magallanes", "Canal Beagle", "Estrecho de San Vicente"], correctAnswer: "Pasaje de Drake", difficulty: "difícil" },
    { id: 27, category: "Arte", question: "¿Qué artista pintó 'La Mona Lisa'?", options: ["Leonardo da Vinci", "Pablo Picasso", "Vincent van Gogh", "Miguel Ángel"], correctAnswer: "Leonardo da Vinci", difficulty: "fácil" },
    { id: 28, category: "Deportes", question: "¿Qué basquetbolista argentino brilló con el número 20 en los San Antonio Spurs?", options: ["Emanuel Ginóbili", "Luis Scola", "Andrés Nocioni", "Fabricio Oberto"], correctAnswer: "Emanuel Ginóbili", difficulty: "fácil" },
    { id: 29, category: "Geografía", question: "¿Cuál es el océano más grande del mundo?", options: ["Océano Pacífico", "Océano Atlántico", "Océano Índico", "Océano Ártico"], correctAnswer: "Océano Pacífico", difficulty: "fácil" },
    { id: 30, category: "Ciencia", question: "¿Cuál es el símbolo químico del agua?", options: ["H2O", "CO2", "O2", "HO"], correctAnswer: "H2O", difficulty: "fácil" },
    { id: 31, category: "Historia", question: "¿Quién fue el creador de la bandera argentina?", options: ["Manuel Belgrano", "José de San Martín", "Domingo Faustino Sarmiento", "Mariano Moreno"], correctAnswer: "Manuel Belgrano", difficulty: "fácil" },
    { id: 32, category: "Geografía", question: "¿Cuál es la capital de la provincia de Buenos Aires?", options: ["La Plata", "Mar del Plata", "Ciudad Autónoma de Buenos Aires", "Bahía Blanca"], correctAnswer: "La Plata", difficulty: "fácil" },
    { id: 33, category: "Música", question: "¿Qué famoso cantante argentino falleció trágicamente en un accidente en el año 2000 y era conocido como 'El Potro'?", options: ["Rodrigo Bueno", "Walter Olmos", "Gilda", "Leo Mattioli"], correctAnswer: "Rodrigo Bueno", difficulty: "fácil" },
    { id: 34, category: "Cultura", question: "¿Qué popular juego de naipes español es extremadamente famoso en Argentina, jugado con envido y truco?", options: ["Truco", "Chinchón", "Escoba de 15", "Casita Robada"], correctAnswer: "Truco", difficulty: "fácil" },
    { id: 35, category: "Entretenimiento", question: "¿Cómo se llamaba el personaje de Guillermo Francella en la serie 'Casados con Hijos'?", options: ["Pepe Argento", "Dardo Fuseneco", "Coki Argento", "Moni Argento"], correctAnswer: "Pepe Argento", difficulty: "fácil" },
    { id: 36, category: "Geografía", question: "¿Cuál es el país más grande del mundo por superficie?", options: ["Rusia", "Canadá", "China", "Estados Unidos"], correctAnswer: "Rusia", difficulty: "fácil" },
    { id: 37, category: "Ciencia", question: "¿Cuál es el planeta más cercano al Sol?", options: ["Mercurio", "Venus", "Marte", "Tierra"], correctAnswer: "Mercurio", difficulty: "fácil" },
    { id: 38, category: "Literatura", question: "¿En qué novela de Gabriel García Márquez la familia Buendía vive en Macondo?", options: ["Cien años de soledad", "El amor en los tiempos del cólera", "Crónica de una muerte anunciada", "Relato de un náufrago"], correctAnswer: "Cien años de soledad", difficulty: "medio" },
    { id: 39, category: "Deportes", question: "¿En qué club debutó profesionalmente Diego Armando Maradona?", options: ["Argentinos Juniors", "Boca Juniors", "Newell's Old Boys", "Napoli"], correctAnswer: "Argentinos Juniors", difficulty: "fácil" },
    { id: 40, category: "Historia", question: "¿En qué año cruzó San Martín la Cordillera de los Andes?", options: ["1817", "1810", "1814", "1820"], correctAnswer: "1817", difficulty: "medio" },
    { id: 41, category: "Gastronomía", question: "¿Qué corte de carne vacuno, muy fino y tierno, es cortado longitudinalmente para prepararlo usualmente a la parrilla en Argentina?", options: ["Entraña", "Matambre", "Bife de Chorizo", "Asado de tira"], correctAnswer: "Entraña", difficulty: "medio" },
    { id: 42, category: "Música", question: "¿De qué barrio porteño eran originarios Los Auténticos Decadentes (y parte de su mística)?", options: ["Almagro / La Boca", "Palermo", "Belgrano", "Caballito"], correctAnswer: "Almagro / La Boca", difficulty: "difícil" },
    { id: 43, category: "General", question: "¿Cuántos días tiene un año bisiesto?", options: ["366", "365", "364", "367"], correctAnswer: "366", difficulty: "fácil" },
    { id: 44, category: "Geografía", question: "¿A qué provincia pertenece la ciudad de San Carlos de Bariloche?", options: ["Río Negro", "Neuquén", "Chubut", "Santa Cruz"], correctAnswer: "Río Negro", difficulty: "fácil" },
    { id: 45, category: "Cultura", question: "¿Cómo se llama el gaucho protagonista del poema épico nacional de José Hernández?", options: ["Martín Fierro", "Juan Moreira", "Don Segundo Sombra", "Gauchito Gil"], correctAnswer: "Martín Fierro", difficulty: "fácil" },
    { id: 46, category: "Deportes", question: "¿Cuántos mundiales de fútbol tiene Brasil?", options: ["5", "4", "6", "3"], correctAnswer: "5", difficulty: "fácil" },
    { id: 47, category: "General", question: "¿Qué gas respiran las plantas para realizar la fotosíntesis?", options: ["Dióxido de carbono", "Oxígeno", "Nitrógeno", "Helio"], correctAnswer: "Dióxido de carbono", difficulty: "fácil" },
    { id: 48, category: "Geografía", question: "¿Cuál es el idioma más hablado en el mundo (por hablantes nativos)?", options: ["Chino Mandarín", "Español", "Inglés", "Hindi"], correctAnswer: "Chino Mandarín", difficulty: "medio" },
    { id: 49, category: "Cultura", question: "¿Qué actor argentino es famoso por su frase '¡Qué lo parió!' en su personaje de Minguito?", options: ["Juan Carlos Altavista", "Alberto Olmedo", "Jorge Porcel", "Tato Bores"], correctAnswer: "Juan Carlos Altavista", difficulty: "medio" },
    { id: 50, category: "Música", question: "¿Qué cantora argentina es conocida mundialmente como 'La voz de América Latina'?", options: ["Mercedes Sosa", "Valeria Lynch", "Tita Merello", "María Elena Walsh"], correctAnswer: "Mercedes Sosa", difficulty: "fácil" },
    { id: 51, category: "Entretenimiento", question: "¿Quién conduce actualmente el exitoso programa 'MasterChef Argentina' (Edición 2023)?", options: ["Wanda Nara", "Santiago del Moro", "Marley", "Paula Chaves"], correctAnswer: "Wanda Nara", difficulty: "fácil" },
    { id: 52, category: "Ciencia", question: "¿Quién formuló la teoría de la relatividad (E=mc²)?", options: ["Albert Einstein", "Isaac Newton", "Galileo Galilei", "Nikola Tesla"], correctAnswer: "Albert Einstein", difficulty: "fácil" },
    { id: 53, category: "Historia", question: "¿En qué fecha se conmemora el Día Nacional de la Memoria por la Verdad y la Justicia en Argentina?", options: ["24 de Marzo", "2 de Abril", "25 de Mayo", "9 de Julio"], correctAnswer: "24 de Marzo", difficulty: "fácil" },
    { id: 54, category: "Geografía", question: "¿Cuál es el río más largo del mundo?", options: ["Amazonas", "Nilo", "Yangtsé", "Misisipi"], correctAnswer: "Amazonas", difficulty: "medio" },
    { id: 55, category: "Deportes", question: "¿Qué piloto argentino de Fórmula 1 fue cinco veces campeón del mundo?", options: ["Juan Manuel Fangio", "Carlos Reutemann", "Froilán González", "Gastón Mazzacane"], correctAnswer: "Juan Manuel Fangio", difficulty: "fácil" },
    { id: 56, category: "Historia", question: "¿Quién fue el Primer Presidente constitucional de la historia argentina?", options: ["Bernardino Rivadavia", "Justo José de Urquiza", "Bartolomé Mitre", "Julio Argentino Roca"], correctAnswer: "Bernardino Rivadavia", difficulty: "medio" },
    { id: 57, category: "Cultura", question: "¿A quién se le atribuye la frase 'Solo sé que no sé nada'?", options: ["Sócrates", "Platón", "Aristóteles", "Descartes"], correctAnswer: "Sócrates", difficulty: "medio" },
    { id: 58, category: "Música", question: "¿Cuál es el verdadero nombre de Fito Páez?", options: ["Rodolfo Páez", "Federico Páez", "Fernando Páez", "Facundo Páez"], correctAnswer: "Rodolfo Páez", difficulty: "medio" },
    { id: 59, category: "Ciencia", question: "¿Qué órgano del cuerpo humano produce la insulina?", options: ["Páncreas", "Hígado", "Riñón", "Estómago"], correctAnswer: "Páncreas", difficulty: "medio" },
    { id: 60, category: "Entretenimiento", question: "¿Qué animal es el clásico logo del programa CQC (Caiga Quien Caiga)?", options: ["Una mosca", "Una abeja", "Una hormiga", "Un escarabajo"], correctAnswer: "Una mosca", difficulty: "fácil" },
    { id: 61, category: "Gastronomía", question: "¿Qué provincia es tradicionalmente famosa por sus empanadas fritas o al horno más jugosas, fritas en grasa de pella?", options: ["Tucumán", "Mendoza", "Córdoba", "Buenos Aires"], correctAnswer: "Tucumán", difficulty: "medio" },
    { id: 62, category: "Geografía", question: "¿Cómo se llama el punto más austral de Argentina?", options: ["Cabo San Pío", "Cabo Vírgenes", "Ushuaia", "Punta Dungeness"], correctAnswer: "Cabo San Pío", difficulty: "difícil" },
    { id: 63, category: "Historia", question: "¿En qué provincia nació José de San Martín?", options: ["Corrientes", "Mendoza", "San Juan", "Buenos Aires"], correctAnswer: "Corrientes", difficulty: "fácil" },
    { id: 64, category: "Deportes", question: "¿Qué deporte jugaba Gabriela Sabatini?", options: ["Tenis", "Hockey", "Vóley", "Básquet"], correctAnswer: "Tenis", difficulty: "fácil" },
    { id: 65, category: "Arte", question: "¿Qué escultor creó 'El David'?", options: ["Miguel Ángel", "Donatello", "Leonardo da Vinci", "Rafael"], correctAnswer: "Miguel Ángel", difficulty: "fácil" },
    { id: 66, category: "Geografía", question: "¿En qué país se encuentra la famosa Torre de Pisa?", options: ["Italia", "Francia", "España", "Grecia"], correctAnswer: "Italia", difficulty: "fácil" },
    { id: 67, category: "Cultura", question: "¿Qué premio Nobel de la Paz ganó un argentino en 1980?", options: ["Adolfo Pérez Esquivel", "Carlos Saavedra Lamas", "Bernardo Houssay", "René Favaloro"], correctAnswer: "Adolfo Pérez Esquivel", difficulty: "difícil" },
    { id: 68, category: "General", question: "¿Cuál es el metal más caro del mundo?", options: ["Rodio", "Oro", "Platino", "Plata"], correctAnswer: "Rodio", difficulty: "difícil" },
    { id: 69, category: "Geografía", question: "¿Cuál es la provincia más pequeña de Argentina?", options: ["Tucumán", "Tierra del Fuego", "Misiones", "Jujuy"], correctAnswer: "Tucumán", difficulty: "fácil" },
    { id: 70, category: "Deportes", question: "¿Contra qué país jugó Argentina la final del Mundial de Qatar 2022?", options: ["Francia", "Croacia", "Países Bajos", "Alemania"], correctAnswer: "Francia", difficulty: "fácil" },
    { id: 71, category: "Entretenimiento", question: "¿Quién fue el histórico conductor del programa 'El Perro del Millón' u 'Odisea' en los 90s/2000?", options: ["Marley", "Julián Weich", "Guido Kaczka", "Leo Montero"], correctAnswer: "Marley", difficulty: "medio" },
    { id: 72, category: "Música", question: "¿Qué género musical es autóctono de Córdoba y popularizado a nivel nacional por 'La Mona' Jiménez?", options: ["Cuarteto", "Cumbia", "Chamamé", "Folklore"], correctAnswer: "Cuarteto", difficulty: "fácil" },
    { id: 73, category: "Ciencia", question: "¿Qué hueso es el más largo del cuerpo humano?", options: ["Fémur", "Tibia", "Húmero", "Peroné"], correctAnswer: "Fémur", difficulty: "fácil" },
    { id: 74, category: "Deportes", question: "¿A qué denominan 'Las Leonas' en Argentina?", options: ["Selección de Hockey Femenino", "Selección de Rugby Femenino", "Selección de Vóley Femenino", "Selección de Fútbol Femenino"], correctAnswer: "Selección de Hockey Femenino", difficulty: "fácil" },
    { id: 75, category: "Deportes", question: "¿Cómo se llama el trofeo que se le entrega al campeón de la Copa Libertadores de América?", options: ["Copa Libertadores", "Recopa Sudamericana", "Copa Sudamericana", "Copa Intercontinental"], correctAnswer: "Copa Libertadores", difficulty: "fácil" },
    { id: 76, category: "Historia", question: "¿En qué continente ocurrió la Guerra de los Cien Años?", options: ["Europa", "Asia", "América", "África"], correctAnswer: "Europa", difficulty: "fácil" },
    { id: 77, category: "Geografía", question: "¿Cuál es el país más pequeño del mundo?", options: ["Ciudad del Vaticano", "Mónaco", "San Marino", "Liechtenstein"], correctAnswer: "Ciudad del Vaticano", difficulty: "medio" },
    { id: 78, category: "Cultura", question: "¿Qué actor es conocido por interpretar a 'Harry Potter'?", options: ["Daniel Radcliffe", "Rupert Grint", "Elijah Wood", "Tom Holland"], correctAnswer: "Daniel Radcliffe", difficulty: "fácil" },
    { id: 79, category: "Música", question: "¿Qué mítico festival de rock y cultura argentino se celebra anualmente en Córdoba?", options: ["Cosquín Rock", "Quilmes Rock", "Lollapalooza Argentina", "Pepsi Music"], correctAnswer: "Cosquín Rock", difficulty: "fácil" },
    { id: 80, category: "Geografía", question: "¿En qué continente se encuentra Egipto?", options: ["África", "Asia", "Europa", "Oceanía"], correctAnswer: "África", difficulty: "fácil" },
    { id: 81, category: "Gastronomía", question: "¿De qué está hecho principalmente el dulce de leche?", options: ["Leche y Azúcar", "Cacao y Azúcar", "Caramelo y Crema", "Agua y Azúcar"], correctAnswer: "Leche y Azúcar", difficulty: "fácil" },
    { id: 82, category: "Historia", question: "¿Quíen es considerado el 'Padre del Aula' en Argentina?", options: ["Domingo Faustino Sarmiento", "Julio Argentino Roca", "Nicolás Avellaneda", "Juana Manso"], correctAnswer: "Domingo Faustino Sarmiento", difficulty: "fácil" },
    { id: 83, category: "Geografía", question: "¿Cuál es el desierto más grande del mundo (no polar)?", options: ["Sahara", "Gobi", "Kalahari", "Atacama"], correctAnswer: "Sahara", difficulty: "fácil" },
    { id: 84, category: "General", question: "¿Con qué pieza de ajedrez se puede saltar sobre otras?", options: ["Caballo", "Alfil", "Torre", "Reina"], correctAnswer: "Caballo", difficulty: "fácil" },
    { id: 85, category: "Ciencia", question: "¿A qué temperatura hierve el agua a nivel del mar en grados Celsius?", options: ["100", "0", "50", "90"], correctAnswer: "100", difficulty: "fácil" },
    { id: 86, category: "Entretenimiento", question: "¿Quién condujo históricamente el programa de bloopers y videos divertidos llamado 'VideoMatch'?", options: ["Marcelo Tinelli", "Mario Pergolini", "Julián Weich", "Guido Kaczka"], correctAnswer: "Marcelo Tinelli", difficulty: "fácil" },
    { id: 87, category: "Música", question: "¿A quién pertenece el clásico álbum de rock nacional 'El amor después del amor'?", options: ["Fito Páez", "Charly García", "Andrés Calamaro", "Luis Alberto Spinetta"], correctAnswer: "Fito Páez", difficulty: "fácil" },
    { id: 88, category: "Cultura", question: "¿Qué es 'El Eternauta'?", options: ["Una historieta de ciencia ficción", "Una película policial", "Un libro de poesía", "Una pintura famosa"], correctAnswer: "Una historieta de ciencia ficción", difficulty: "medio" },
    { id: 89, category: "Deportes", question: "¿Cuántos jugadores tiene un equipo de básquet en la cancha?", options: ["5", "6", "4", "7"], correctAnswer: "5", difficulty: "fácil" },
    { id: 90, category: "Historia", question: "¿En qué año se produjo la Guerra de Malvinas?", options: ["1982", "1976", "1983", "1978"], correctAnswer: "1982", difficulty: "fácil" },
    { id: 91, category: "Geografía", question: "¿Cuál es la moneda de Japón?", options: ["Yen", "Yuan", "Won", "Rupia"], correctAnswer: "Yen", difficulty: "fácil" },
    { id: 92, category: "Ciencia", question: "¿Cuál es el único mamífero capaz de volar verdaderamente?", options: ["Murciélago", "Ardilla voladora", "Avestruz", "Pingüino"], correctAnswer: "Murciélago", difficulty: "medio" },
    { id: 93, category: "Entretenimiento", question: "¿Quién es el autor de la saga literaria 'Harry Potter'?", options: ["J.K. Rowling", "J.R.R. Tolkien", "George R.R. Martin", "C.S. Lewis"], correctAnswer: "J.K. Rowling", difficulty: "fácil" },
    { id: 94, category: "Deportes", question: "¿Cómo se le llama comúnmente en Argentina a los seguidores fieles de Estudiantes de La Plata?", options: ["Pincharratas", "Triperos", "Sabaleros", "Tatengues"], correctAnswer: "Pincharratas", difficulty: "medio" },
    { id: 95, category: "Historia", question: "¿De qué imperio fue parte cleopatra?", options: ["Imperio Ptolemaico (Egipto)", "Imperio Romano", "Imperio Persa", "Imperio Griego"], correctAnswer: "Imperio Ptolemaico (Egipto)", difficulty: "medio" },
    { id: 96, category: "Música", question: "¿Qué instrumento tocaba Astor Piazzolla?", options: ["Bandoneón", "Guitarra", "Piano", "Violín"], correctAnswer: "Bandoneón", difficulty: "fácil" },
    { id: 97, category: "Gastronomía", question: "¿Qué clásico aperitivo a base de hierbas es frecuentemente mezclado con bebida cola en Argentina?", options: ["Fernet", "Gancia", "Campari", "Cinzano"], correctAnswer: "Fernet", difficulty: "fácil" },
    { id: 98, category: "Arte", question: "¿En qué ciudad se encuentra el famoso Museo de Louvre?", options: ["París", "Londres", "Roma", "Madrid"], correctAnswer: "París", difficulty: "fácil" },
    { id: 99, category: "Ciencia", question: "¿Qué pigmento da el color verde a las plantas?", options: ["Clorofila", "Caroteno", "Antocianina", "Melanina"], correctAnswer: "Clorofila", difficulty: "fácil" },
    { id: 100, category: "Cultura", question: "¿Qué palabra en lunfardo significa 'amigo' o 'compañero'?", options: ["Yunta / Compinche", "Pibe", "Mina", "Laburo"], correctAnswer: "Yunta / Compinche", difficulty: "medio" },
];

function generateTriviaFile() {
    const outputDir = path.resolve(__dirname, '../public/data');
    const outputFile = path.join(outputDir, 'questions.json');

    console.log('⏳ Generando y procesando preguntas de trivia avanzadas...');

    try {
        if (!fs.existsSync(outputDir)) {
            console.log(`📂 Creando el directorio: ${outputDir}`);
            fs.mkdirSync(outputDir, { recursive: true });
        }

        const processedQuestions = triviaData.map((q) => {
            const shuffledOptions = [...q.options].sort(() => Math.random() - 0.5);
            return {
                ...q,
                options: shuffledOptions
            };
        });

        fs.writeFileSync(outputFile, JSON.stringify(processedQuestions, null, 2), 'utf-8');

        console.log('✅ ¡Trivia con 100 preguntas generada exitosamente!');
        console.log(`📊 Total de preguntas almacenadas: ${processedQuestions.length}`);

    } catch (error) {
        console.error('❌ Error al generar o guardar la trivia:', error);
    }
}

generateTriviaFile();
