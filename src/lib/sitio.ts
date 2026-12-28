// Datos fijos del sitio que se repiten en varias páginas (correo, LinkedIn) y las afirmaciones
// que dos páginas dicen igual: se escriben acá una sola vez (scripts/sitio.test.mjs lo comprueba).

import { imagenesSociales } from './imagenes-sociales.ts';
import type { Idioma } from '../i18n/idioma.ts';

export const correo = 'contacto@matiasormeno.com.ar';
export const linkedin = 'https://www.linkedin.com/in/matiasormeno';
/** Perfil público de GitHub (las demos viven en repositorios propios de esa cuenta). */
export const github = 'https://github.com/aslow01';
export const ubicacion = 'San Juan, Argentina';

/** El nombre del autor, en partes y completo (scripts/datos-v5.test.mjs comprueba que coincidan). */
export const nombre = { primero: 'Matías', segundo: 'Ariel', apellido: 'Ormeño', completo: 'Matías Ariel Ormeño' } as const;

/** El titular es el mismo del CV técnico (27/12/2026). Titular y bajada de la portada v5 (la bajada repite la afirmación del camino técnico). */
export const titular = 'Desarrollador y QA semi-senior, con automatización e IA';
export const bajadaPortada =
	'Construyo herramientas internas, integraciones y automatizaciones, y las verifico con pruebas automáticas.';

/** La prueba de la primera pantalla: las cifras son las del caso «automatizacion-facturas» (resultado.cifra 40 → 300+ y los más de 2.000 comprobantes por mes). */
export const pruebaPortada =
	'Automaticé la carga de facturas de una empresa: de 40 a más de 300 por jornada de carga, en uso diario desde agosto de 2026.';

/** Disponibilidad, escrita una sola vez (portada y Contacto). Inmediata (decisión del 15/12/2026); sin fechas ni mención del empleo actual. */
export const disponibilidad = 'Disponibilidad inmediata para trabajo remoto, también fuera de Argentina.';

/**
 * Tecnologías con las que trabaja, en el orden en que se muestran (tapa de Desarrollo, portada y /tecnico/). Una sola lista, la misma del
 * CV técnico y de la propuesta de LinkedIn (busqueda/48, 15/12/2026): solo lo que Matías puede mostrar en una demo y explicar en una
 * entrevista. Python, SQL y TypeScript/JavaScript confirmados por Matías el 10/12/2026.
 * Node.js y PostgreSQL (28/12/2026): están en el sistema de gestión operativa, como dicen su caso y el CV técnico.
 */
export const tecnologias = ['TypeScript', 'JavaScript', 'Python', 'SQL', 'PostgreSQL', 'React', 'Node.js', 'Django', 'Svelte', 'Astro', 'n8n', 'Docker', 'Playwright', 'Vitest', 'pytest', 'Claude Code'] as const;

/** Infraestructura y seguridad, en genérico (decisión del 15/12/2026): sin servidores, redes ni sistemas de la empresa. */
export const infraestructura =
	'Más de 2 años administrando y endureciendo servidores Windows y Linux, en el trabajo actual y en servidores propios. También Docker, redes, CCTV y electrónica.';
/** El Cyber Verification Program es una verificación de cuenta: se dice con el texto decidido (15/12/2026), sin agrandarlo. La aclaración «no una certificación» queda en el CV de infraestructura (decisión del 16/12/2026). */
export const programaCyber =
	'Cyber Verification Program de Anthropic (Defense Access), aprobado en diciembre de 2026.';

/** Qué busca, escrito una sola vez: lo dicen la tapa de la ficha Técnico (portada) y la de /tecnico/ (9/12/2026). */
export const busco = 'Busco: QA y desarrollo de software · semi-senior · remoto · abierto a otros países';

/** Las tres minas donde Matías hizo las inducciones. */
export const minas = ['Vicuña', 'Veladero', 'Pachón'] as const;

/** Descripción por defecto de una página (la que no trae la suya). */
export const descripcionSitio = `Portafolio de ${nombre.completo}: logística y minería, y desarrollo e IA.`;

/**
 * Imagen y texto alternativo de la vista previa al compartir (WhatsApp, LinkedIn, correo). Salen de
 * src/lib/imagenes-sociales.ts, que escribe scripts/og/generar.mjs. En `npm run dev` una clave sin generar (un caso en
 * borrador) usa la de la portada; en el build falla: un caso publicado sin su imagen no sale.
 */
export function imagenSocial(clave: string, dev: boolean, idioma: Idioma = 'es'): { archivo: string; alt: string } {
	const imagenes: Record<string, { archivo: string; alt: string } | undefined> = imagenesSociales;
	// Las del inglés llevan el prefijo `en/` en la clave (scripts/og/generar.mjs).
	const prefijo = idioma === 'en' ? 'en/' : '';
	const imagen = imagenes[`${prefijo}${clave}`] ?? (dev ? imagenes[`${prefijo}portada`] : undefined);
	if (!imagen) throw new Error(`Falta la imagen para compartir «${prefijo}${clave}»: correr node scripts/og/generar.mjs`);
	return imagen;
}

/** Enlace `mailto:` con asunto y cuerpo ya codificados. */
export function mailto(asunto?: string, cuerpo?: string): string {
	const partes: string[] = [];
	if (asunto) partes.push(`subject=${encodeURIComponent(asunto)}`);
	if (cuerpo) partes.push(`body=${encodeURIComponent(cuerpo)}`);
	return `mailto:${correo}${partes.length ? `?${partes.join('&')}` : ''}`;
}

/** La cifra de la facturación, escrita una sola vez (la usan la lista Experiencia y la página de logística; los casos
 *  la repiten en su texto y scripts/sitio.test.mjs comprueba que coincida). */
export const comprobantesPorMes = 'más de 2.000 comprobantes por mes';

/** Párrafo "Cómo trabajo" de la portada y del camino técnico. */
export const comoTrabajo =
	'Entiendo el problema, defino las reglas y compruebo que funcione, con pruebas automáticas. ' +
	'Concibo, diseño, dirijo y verifico mis sistemas; los desarrollo con IA (Claude Code), con pruebas y revisión de seguridad. ' +
	'Programo desde 2014: empecé con páginas web, juegos y mods, y estudiando por mi cuenta; cada caso y cada demo detalla mi parte.';

/** Las dos frases que /tecnico/ resalta en la primera oración de `comoTrabajo` (están dentro de ella: sitio.test.mjs lo comprueba). */
export const enfasisComoTrabajo = ['defino las reglas', 'compruebo que funcione'] as const;

/** Estudios en curso, para la ficha "Estudios" de logística y técnico (formación tiene el detalle con fechas). */
export const estudiosActuales = 'Tecnicatura Universitaria en Programación a Distancia (UTN), ingreso aprobado, inicio en 2027';

/** Número de teléfono con espacios duros (U+00A0): no se parte en dos renglones. */
export function telefonoVisible(visible: string): string {
	return visible.replace(/ /g, '\u00A0');
}

/**
 * Lo que dice el sitio en inglés, una sola vez cada cosa (la versión en español son las constantes de arriba). Las dos
 * oraciones de `comoTrabajo` y las dos frases resaltadas guardan el mismo orden y número que en español:
 * `frases()` (v5/fichas/tecnico-datos.ts) parte por oraciones y la página resalta `enfasisComoTrabajo`.
 */
const enIngles = {
	titular: 'Mid-level Software Developer & QA, with automation and AI',
	bajadaPortada: 'I build internal tools, integrations and automations, and verify them with automated tests.',
	descripcionSitio: `Portfolio of ${nombre.completo}: software development, QA and automation with AI, plus mining logistics.`,
	pruebaPortada: 'I automated purchase-invoice entry for a company: from 40 to 300+ per processing day, in daily use since August 2026.',
	disponibilidad: 'Available immediately for remote work, including outside Argentina.',
	busco: 'Looking for: QA and software development · mid-level · remote · open to international employers',
	comprobantesPorMes: 'more than 2,000 documents per month',
	comoTrabajo:
		'I understand the problem, define the rules and check that it works, with automated tests. ' +
		'I design, direct and test my systems; I develop them with AI (Claude Code), with tests and security review. ' +
		'I have been programming since 2014: I started with web pages, games and mods, and by studying on my own; each case and demo details my part.',
	enfasisComoTrabajo: ['define the rules', 'check that it works'] as readonly string[],
	infraestructura: 'More than 2 years administering and hardening Windows and Linux servers, at work and on my own. Also Docker, networking, CCTV and electronics.',
	programaCyber: 'Anthropic Cyber Verification Program — Defense Access (Dec 2026).',
	estudiosActuales: 'Associate degree in Programming, distance learning (National Technological University, UTN, Argentina), admission course passed, starting in 2027',
	ubicacion: 'San Juan, Argentina',
	idiomas: 'Spanish: native · English: intermediate, written and spoken',
};

const enEspanol = {
	titular,
	bajadaPortada,
	pruebaPortada,
	descripcionSitio,
	disponibilidad,
	busco,
	comprobantesPorMes,
	comoTrabajo,
	enfasisComoTrabajo: enfasisComoTrabajo as readonly string[],
	infraestructura,
	programaCyber,
	estudiosActuales,
	ubicacion,
	/** Los idiomas se declaran en las dos versiones (pedido de Matías, 16/12/2026; antes solo en inglés). */
	idiomas: 'Español: nativo · Inglés: intermedio, escrito y oral',
};

/** Los textos fijos del sitio en un idioma. */
export function textosSitio(idioma: Idioma): typeof enEspanol {
	return idioma === 'en' ? enIngles : enEspanol;
}
