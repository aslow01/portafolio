// Los textos de la página del juego (/juego/ y /en/juego/). El juego todavía no tiene nombre (Matías,
// 28/12/2026). Cuando lo tenga: `nombre` aquí y `titulo` en src/content/proyectos/juego.md (y content-en).
import type { Idioma } from '../../i18n/idioma.ts';
import { nombre } from '../../lib/sitio.ts';

/** Las imágenes de la página. Para cambiar una: dejar el archivo nuevo (1600×900, .webp) en public/juego/ y cambiar aquí su nombre; si
 *  muestra otra cosa, cambiar también su descripción (`alt`) y su pie en los dos idiomas, más abajo. */
export const FOTOS = {
	portada: 'portada.webp',
	regla: 'regla.webp',
	galpon: 'galpon.webp',
	pelea: 'pelea.webp',
	tablas: 'tablas.webp',
	companero: 'companero.webp',
	barricada: 'barricada.webp',
} as const;
export type Foto = keyof typeof FOTOS;

/** La imagen que sale al compartir el enlace: la foto de la tapa, a 1200 × 630. Si cambia, cambiar también la huella del nombre (las redes
 *  guardan la vieja por su dirección). */
export const compartirDe = (idioma: Idioma): { archivo: string; alt: string } => ({
	archivo: '/juego/compartir-96a9ec9783.jpg',
	alt: `${nombre.completo}. ${juegoDe(idioma).nombre}: ${juegoDe(idioma).fotos.portada.alt.toLowerCase()}`,
});

/** La galería, en orden: cada nombre es `public/juego/<nombre>.webp` (1600×900) y `<nombre>-chica.webp` (800×450). Para quitar una:
 *  borrar aquí su nombre, sus dos archivos y sus textos en `galeria`, en los dos idiomas. */
export const GALERIA = ['horda', 'puerta', 'contraluz'] as const;
export type FotoGaleria = (typeof GALERIA)[number];

/** La toma del Ariete, el único video de la página: 12 segundos con sonido, en public/juego/. No se descarga ni suena hasta pulsar el
 *  botón. Su portada es la foto `ariete-porton.webp`. */
export const TOMA = { archivo: 'ariete.mp4', portada: 'ariete-porton.webp' } as const;

interface Escena { titulo: string; texto: string; voces?: { quien: string; dice: string[] }[]; cierre?: string; foto?: Foto }
interface Paso { titulo: string; texto: string; foto?: Foto }
interface TextosJuego {
	nombre: string;
	sinNombre: string;
	ficha: { que: string; como: string }[];
	gancho: string;
	entrada: string;
	aviso: string;
	descripcion: string;
	fotos: Record<Foto, { alt: string; pie: string }>;
	galeria: Record<FotoGaleria, { alt: string; pie: string }>;
	/** Lo que se lee sin abrir nada; las escenas van en el desplegable. */
	historia: string[];
	escenas: Escena[];
	regla: { titulo: string; texto: string }[];
	parte: string;
	/** Un error contado como informe. Los datos salen de los registros del juego (h4_evidencia/demo_completa/NO_PERDERSE.md). */
	informe: { titulo: string; filas: { que: string; como: string | string[] }[] };
	qa: { titulo: string; texto: string };
	medidos: { titulo: string; texto: string }[];
	tecnologias: { nombre: string; uso: string }[];
	pasos: Paso[];
	novela: string[];
	funciona: string;
	falta: string;
	creditos: string;
	cierre: { titulo: string; texto: string; pruebo: string; escribeme: string };
	toma: { titulo: string; texto: string; boton: string; otraVez: string; nombre: string; pie: string };
}

const es: TextosJuego = {
	nombre: 'Prototipo de terror y supervivencia',
	sinNombre: 'Todavía sin nombre',
	ficha: [
		{ que: 'Género', como: 'Terror y supervivencia en tercera persona, un jugador' },
		{ que: 'Motor', como: 'Unreal Engine 5.9 y C++' },
		{ que: 'Plataforma', como: 'PC (Windows)' },
		{ que: 'Equipo', como: 'Una persona' },
		{ que: 'En desarrollo desde', como: 'Diciembre de 2026' },
		{ que: 'Estado', como: 'Se recorre de principio a fin, sin descarga pública todavía' },
	],
	gancho: 'Bajaste a mirar por qué se detuvo el tren. Arrancó sin ti.',
	entrada: 'Cruza un pueblo de infectados que van hacia lo que suena, desde la noche hasta que amanece. Agáchate, cierra el paso con tablas y decide si el desconocido que encuentras sigue contigo.',
	descripcion: 'Prototipo de terror y supervivencia en tercera persona: cruzar un pueblo de infectados sin hacer ruido, desde la noche hasta que amanece.',
	aviso: 'Imágenes de una versión en desarrollo, filmadas dentro del motor.',
	fotos: {
		portada: { alt: 'El protagonista corre de noche por la calle, frente a una casa con la puerta iluminada', pie: '' },
		regla: { alt: 'Un galpón de noche con las lámparas encendidas; los infectados siguen quietos y ninguno mira hacia la luz', pie: 'Las lámparas encendidas, y ninguno se acerca' },
		galpon: { alt: 'Un infectado de pie en el galpón, con la cabeza caída hacia un hombro, junto a un cajón de madera', pie: 'De cerca, en el galpón' },
		pelea: { alt: 'El protagonista, de espaldas, frente a un infectado que se acerca de noche', pie: 'Uno solo, de frente' },
		tablas: { alt: 'El protagonista lleva una tabla para cerrar un paso que ya tiene otra cruzada', pie: 'La segunda tabla' },
		companero: { alt: 'El protagonista camina hacia la cámara; detrás lo sigue un hombre mayor con sombrero', pie: 'El otro hombre vivo' },
		barricada: { alt: 'Dos infectados llegan a un paso cerrado con dos tablas; atrás, una señal en rojo y un tanque de agua', pie: 'Dos tablas, y ya vienen' },
	},
	galeria: {
		horda: { alt: 'El protagonista, de espaldas, frente a tres infectados que cruzaron la barricada; a un lado, un hombre mayor con sombrero', pie: 'Cuando las tablas ceden' },
		puerta: { alt: 'Primer plano del protagonista apoyado contra una puerta de madera', pie: 'Contra la puerta' },
		contraluz: { alt: 'El protagonista entra agachado al galpón, a contraluz; a un lado asoma un infectado', pie: 'Entrar sin que lo oigan' },
	},
	historia: [
		'La ciudad de Linde cayó en tres días. La radio oficial culpa a Mireya. Otra voz, desde Mireya, responde: «Aquí nadie tiene fiebre.» «Si alguien nos oye, que lo repita. Por favor.»',
		'Escapas en un tren de carga hacia la ciudad acusada, sin saber cuál dice la verdad. De noche, el tren para en un pueblo ferroviario a oscuras. A lo lejos queda una luz.',
	],
	escenas: [
		{
			titulo: 'Linde, la primera noche',
			texto: 'Una cocina a oscuras y una radio encendida. El Ministerio pide calma y repite que los primeros casos son de Mireya. Una silla traba la puerta. En la ventana de enfrente hay dos palmas apoyadas en el vidrio.',
			voces: [{ quien: 'Radio oficial', dice: ['«Mantengan la calma. Repetimos.»'] }],
		},
		{
			titulo: 'Dos días después',
			texto: 'La ciudad entera camina hacia el mismo lado. Un tren de carga sale hacia el norte y la gente sube a los vagones. Entonces se oye otra voz, que no suena a locutor sino a vecino.',
			voces: [{ quien: 'Radio de Mireya', dice: ['«Aquí nadie tiene fiebre.»', '«Si alguien nos oye, que lo repita. Por favor.»'] }],
			cierre: 'Una voz acusa y la otra lo niega. Tú viajas hacia la ciudad acusada sin saber cuál dice la verdad.',
		},
		{
			titulo: 'El pueblo',
			texto: 'Es un pueblo ferroviario con estación, galpones y talleres. Sus vecinos cerraron las calles y se fueron. A lo lejos queda una luz: la de un tanque de agua, sobre una loma.',
		},
	],
	regla: [
		{ titulo: 'Van hacia lo que suena.', texto: 'Cuando el ruido se corta, se quedan quietos, mirando hacia el último que oyeron.' },
		{ titulo: 'Mirar también es información.', texto: 'Hacia dónde miran te cuenta qué pasó en ese lugar, sin una sola palabra.' },
		{ titulo: 'La luz no los atrae.', texto: 'El peligro es lo que se oye de ti, no lo que se ve.' },
		{ titulo: 'Con uno puedes.', texto: 'Con varios, mejor detrás de unas tablas, y las tablas solo dan unos segundos.' },
	],
	parte: 'Llevo el proyecto solo, de la historia al juego. Escribí el mundo y los personajes, diseñé las mecánicas y los escenarios, modelé y ajusté piezas en Blender, y dirijo el desarrollo y las pruebas en Unreal Engine 5.',
	informe: {
		titulo: 'La puerta no se abría si cruzabas el galpón de pie',
		filas: [
			{ que: 'Gravedad', como: 'Bloqueante: el jugador no puede seguir.' },
			{ que: 'Encontrado', como: 'En una versión de prueba para Windows, el 27 de diciembre de 2026.' },
			{ que: 'Pasos', como: ['Llega al galpón.', 'Crúzalo de pie o corriendo, sin quedarte 20 segundos seguidos en silencio.', 'Ve hasta la puerta de la barricada.'] },
			{ que: 'Esperado', como: 'La historia sigue, o el juego avisa qué falta.' },
			{ que: 'Obtenido', como: 'La puerta queda cerrada y nada explica por qué.' },
			{ que: 'Causa', como: 'El objetivo solo se cumplía con 20 segundos de silencio y frenaba a los siguientes.' },
			{ que: 'Arreglo', como: 'Salir del galpón también cumple el objetivo, y la puerta cerrada explica por qué lo está.' },
			{ que: 'Comprobación', como: 'Los cuatro recorridos que fallaban o podían fallar llegan al final.' },
		],
	},
	qa: {
		titulo: 'Lo rompo yo antes que el jugador',
		texto: 'Juego cada versión yo mismo y busco que falle. Pruebo movimiento, sigilo, combate, compañero y guardado, y juego a propósito como no se debe: corro donde hay que ir en silencio, me adelanto y vuelvo atrás. Cada falla queda anotada con sus pasos, su causa y su arreglo.',
	},
	medidos: [
		{ titulo: 'Un infectado desaparecía al tomar la radio', texto: 'La limpieza de encuentros anteriores también lo borraba, a la vista del jugador. Ahora hay que tumbarlo antes, y durante el mensaje nadie ataca.' },
		{ titulo: 'Al agacharse, las piernas se hundían en el piso', texto: 'Antes, hasta 53,5 cm. Después, 2,4 cm; mi límite es 3 cm.' },
		{ titulo: 'La cámara se pegaba al personaje al pasar agachado bajo un techo bajo', texto: 'Distancia mínima en 20 repeticiones: antes, 53 cm; después, 452 cm. Límite conocido: con un techo de 1 metro queda un salto pequeño, de 17 cm.' },
	],
	tecnologias: [
		{ nombre: 'Unreal Engine 5.9', uso: 'El motor: escenarios, luz, animación e interfaz.' },
		{ nombre: 'C++', uso: 'Las reglas del juego: movimiento, combate y ruido.' },
		{ nombre: 'StateTree', uso: 'La conducta de los infectados: cuándo esperan, buscan o atacan.' },
		{ nombre: 'Pose Search y Chooser', uso: 'Eligen la animación que corresponde a cada movimiento.' },
		{ nombre: 'Motion Warping', uso: 'Ajusta el cuerpo al obstáculo cuando el personaje trepa.' },
		{ nombre: 'Blender y Python', uso: 'Modelado y ajuste de piezas; edificios y objetos armados con guiones propios.' },
		{ nombre: 'Tablas CSV', uso: 'Velocidades, golpes, encuentros y textos se cambian sin tocar el código.' },
	],
	pasos: [
		{ titulo: 'La llegada', texto: 'Aprendes a moverte por un pueblo que parece vacío.' },
		{ titulo: 'El galpón', texto: 'Tres infectados quietos y un solo camino. Agachado puedes cruzar sin que reaccionen. Si corres, los despiertas.', foto: 'galpon' },
		{ titulo: 'La primera pelea', texto: 'Golpeas, empujas, rematas en el suelo y te sueltas cuando te agarran.', foto: 'pelea' },
		{ titulo: 'Las tablas', texto: 'Buscas madera en un patio de herramientas y cierras el paso.', foto: 'tablas' },
		{ titulo: 'El compañero', texto: 'No dice su nombre. Le pides que te siga o que espere, y dejarlo atrás también es una decisión.', foto: 'companero' },
		{ titulo: 'La barricada', texto: 'Llegan por dos lados y las tablas ceden.', foto: 'barricada' },
	],
	novela: [
		'Antes de programar nada, escribí la historia: dos libros en borrador, con más de 500 mil palabras. La demo ocurre en ese mundo, al mismo tiempo que empieza el primero, con otro protagonista y en un pueblo que la novela no visita.',
		'Las reglas también vienen de ahí. La imagen de los infectados mirando hacia el último ruido nació en el libro y se convirtió en la mecánica principal.',
	],
	funciona: 'el recorrido completo de principio a fin, sigilo por ruido, combate, tablas, compañero, guardado y opciones.',
	falta: 'que lo jueguen otras personas, el sonido de los pasos, y mejorar el agarre y las animaciones. Todavía no hay una versión para descargar.',
	creditos: 'Hecho con Unreal Engine 5 y Blender. Parte de las animaciones y otros materiales son de Epic Games; modelos 3D creados con Meshy y modificados; texturas de Poly Haven.',
	cierre: { titulo: '¿Necesita a alguien que pruebe su juego?', texto: 'Le muestro mis informes completos y puedo probar una versión suya.', pruebo: 'Ver cómo pruebo', escribeme: 'Escríbame' },
	toma: {
		titulo: 'El Ariete',
		texto: 'El infectado más grande de la demo. Un portón cerrado no lo detiene.',
		boton: 'Ver con sonido · 12 s',
		otraVez: 'Ver otra vez',
		nombre: 'El Ariete rompe el portón de un cobertizo y sale. Video con sonido, 12 segundos',
		pie: 'Toma hecha dentro del motor, con el sonido montado aparte; no es una partida. Se oyen golpes, madera que se rompe, pisadas y un rugido. No hay diálogo.',
	},
};

const en: TextosJuego = {
	nombre: 'Survival horror prototype',
	sinNombre: 'Not named yet',
	ficha: [
		{ que: 'Genre', como: 'Third-person survival horror, single-player' },
		{ que: 'Engine', como: 'Unreal Engine 5.9 and C++' },
		{ que: 'Platform', como: 'PC (Windows)' },
		{ que: 'Team', como: 'One person' },
		{ que: 'In development since', como: 'December 2026' },
		{ que: 'Status', como: 'Playable from start to finish, no public download yet' },
	],
	gancho: 'You got off to see why the train had stopped. It left without you.',
	entrada: 'Cross a town full of infected drawn to noise, from nightfall to first light. Crouch, close the way with planks and decide whether the stranger you find stays with you.',
	descripcion: 'A third-person survival horror prototype: cross a town full of infected without making a sound, from nightfall to first light.',
	aviso: 'Images from a version in development, filmed inside the engine.',
	fotos: {
		portada: { alt: 'The main character runs down the street at night, past a house with a lit doorway', pie: '' },
		regla: { alt: 'A warehouse at night with the lamps on; the infected stand still and none of them looks at the light', pie: 'The lamps are on, and none of them comes closer' },
		galpon: { alt: 'An infected standing in the warehouse, head fallen to one shoulder, next to a wooden crate', pie: 'Up close, in the warehouse' },
		pelea: { alt: 'The main character, seen from behind, faces an infected approaching at night', pie: 'Just one, face to face' },
		tablas: { alt: 'The main character carries a plank to close a gap that already has another one across it', pie: 'The second plank' },
		companero: { alt: 'The main character walks toward the camera, followed by an older man in a hat', pie: 'The only other survivor' },
		barricada: { alt: 'Two infected reach a gap closed with two planks; behind them, a red signal and a water tower', pie: 'Two planks, and here they come' },
	},
	galeria: {
		horda: { alt: 'The main character, seen from behind, faces three infected that got past the barricade; an older man in a hat stands to one side', pie: 'When the planks give way' },
		puerta: { alt: 'Close-up of the main character leaning against a wooden door', pie: 'Against the door' },
		contraluz: { alt: 'The main character enters the warehouse crouching, backlit; an infected shows at one side', pie: 'Getting in unheard' },
	},
	historia: [
		'The city of Linde fell in three days. The official radio blames Mireya. Another voice, from Mireya, answers: “Nobody here has a fever.” “If anyone can hear us, pass it on. Please.”',
		'You escape on a freight train bound for the accused city, without knowing which one is telling the truth. At night, the train stops in a railway town with no lights. One light remains in the distance.',
	],
	escenas: [
		{
			titulo: 'Linde, the first night',
			texto: 'A dark kitchen and a radio left on. The Ministry asks for calm and repeats that the first cases came from Mireya. A chair is wedged against the door. In the window across the way, two palms are pressed to the glass.',
			voces: [{ quien: 'Official radio', dice: ['“Stay calm. We repeat.”'] }],
		},
		{
			titulo: 'Two days later',
			texto: 'The whole city is walking the same way. A freight train is leaving for the north and people climb into the cars. Then another voice comes through. It sounds less like an announcer than like a neighbor.',
			voces: [{ quien: 'Mireya radio', dice: ['“Nobody here has a fever.”', '“If anyone can hear us, pass it on. Please.”'] }],
			cierre: 'One voice accuses and the other denies it. You are traveling to the accused city without knowing which one is telling the truth.',
		},
		{
			titulo: 'The town',
			texto: 'It is a railway town with a station, warehouses and workshops. The people who lived there closed off the streets and left. One light remains in the distance: a water tower, up on a hill.',
		},
	],
	regla: [
		{ titulo: 'They go toward what they hear.', texto: 'When the noise stops, they stand still, facing the last one they heard.' },
		{ titulo: 'Where they look is information too.', texto: 'The way they face tells you what happened there, without a single word.' },
		{ titulo: 'Light does not draw them.', texto: 'The danger is what they hear of you, not what they see.' },
		{ titulo: 'You can handle one.', texto: 'Against several, you are better off behind some planks, and planks only buy seconds.' },
	],
	parte: 'I run the project on my own, from the story to the game. I wrote the world and the characters, designed the mechanics and the locations, modeled and adjusted pieces in Blender, and I direct development and testing in Unreal Engine 5.',
	informe: {
		titulo: 'The door did not open if you crossed the warehouse standing up',
		filas: [
			{ que: 'Severity', como: 'Blocker: the player cannot go on.' },
			{ que: 'Found', como: 'In a Windows test build, on December 27, 2026.' },
			{ que: 'Steps', como: ['Reach the warehouse.', 'Cross it standing or running, without staying silent for 20 seconds in a row.', 'Go to the barricade door.'] },
			{ que: 'Expected', como: 'The story moves on, or the game says what is missing.' },
			{ que: 'Actual', como: 'The door stays closed and nothing explains why.' },
			{ que: 'Cause', como: 'The objective was only completed after 20 seconds of silence, and it blocked the ones after it.' },
			{ que: 'Fix', como: 'Leaving the warehouse also completes the objective, and the closed door explains why it is closed.' },
			{ que: 'Verification', como: 'The four routes that failed or could fail now reach the end.' },
		],
	},
	qa: {
		titulo: 'I break it before the player does',
		texto: 'I play every build myself and try to make it fail. I test movement, stealth, combat, the companion and saving, and I play the wrong way on purpose: I run where you should be quiet, skip ahead and go back. Every bug is written down with its steps, its cause and its fix.',
	},
	medidos: [
		{ titulo: 'An infected vanished when you picked up the radio', texto: 'The cleanup of earlier encounters also deleted it, in plain sight of the player. Now you have to knock it down first, and nobody attacks during the message.' },
		{ titulo: 'Crouching sank the legs into the floor', texto: 'Before, up to 53.5 cm. After, 2.4 cm; my limit is 3 cm.' },
		{ titulo: 'The camera stuck to the character when crouching under a low ceiling', texto: 'Minimum distance over 20 repetitions: before, 53 cm; after, 452 cm. Known limit: under a 1-meter ceiling there is still a small jump of 17 cm.' },
	],
	tecnologias: [
		{ nombre: 'Unreal Engine 5.9', uso: 'The engine: locations, lighting, animation and interface.' },
		{ nombre: 'C++', uso: 'The rules of the game: movement, combat and noise.' },
		{ nombre: 'StateTree', uso: 'Infected behavior: when they wait, search or attack.' },
		{ nombre: 'Pose Search and Chooser', uso: 'They pick the right animation for each movement.' },
		{ nombre: 'Motion Warping', uso: 'Fits the body to the obstacle when the character climbs.' },
		{ nombre: 'Blender and Python', uso: 'Modeling and adjusting pieces; buildings and objects assembled with custom scripts.' },
		{ nombre: 'CSV tables', uso: 'Speeds, hits, encounters and texts can be changed without touching the code.' },
	],
	pasos: [
		{ titulo: 'The arrival', texto: 'You learn to move through a town that looks empty.' },
		{ titulo: 'The warehouse', texto: 'Three infected standing still and only one way through. Crouching, you can cross without a reaction. If you run, you wake them.', foto: 'galpon' },
		{ titulo: 'The first fight', texto: 'You strike, shove, finish them on the ground and break free when they grab you.', foto: 'pelea' },
		{ titulo: 'The planks', texto: 'You look for wood in a tool yard and close the gap.', foto: 'tablas' },
		{ titulo: 'The companion', texto: 'He does not give his name. You ask him to follow or to wait, and leaving him behind is a decision too.', foto: 'companero' },
		{ titulo: 'The barricade', texto: 'They come from two sides and the planks give way.', foto: 'barricada' },
	],
	novela: [
		'Before programming anything, I wrote the story: two books in draft, more than 500,000 words. The demo takes place in that world, at the same time as the first book begins, with a different main character and in a town the novel never visits.',
		'The rules come from there too. The image of the infected facing the last noise was born in the book and became the main mechanic.',
	],
	funciona: 'the full run from start to finish, noise-based stealth, combat, planks, companion, saving and options.',
	falta: 'outside playtests, footstep sounds, and better grabbing and animations. There is no version to download yet.',
	creditos: 'Made with Unreal Engine 5 and Blender. Some animations and other materials are by Epic Games; 3D models created with Meshy and modified; textures from Poly Haven.',
	cierre: { titulo: 'Do you need someone to test your game?', texto: 'I can show you my full reports and run a test on one of your builds.', pruebo: 'See how I test', escribeme: 'Write to me' },
	toma: {
		titulo: 'The Ram',
		texto: 'The largest infected in the demo. A closed gate does not stop it.',
		boton: 'Watch with sound · 12 s',
		otraVez: 'Watch again',
		nombre: 'The Ram breaks through a shed gate and comes out. Video with sound, 12 seconds',
		pie: 'Shot inside the engine, with sound added in editing; this is not gameplay. You hear blows, breaking wood, footsteps and a roar. There is no dialogue.',
	},
};
export const juegoDe = (idioma: Idioma): TextosJuego => (idioma === 'en' ? en : es);
