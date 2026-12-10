// Datos fijos del sitio que se repiten en varias páginas (correo, LinkedIn) y las afirmaciones
// que dos páginas dicen igual: se escriben acá una sola vez (scripts/sitio.test.mjs lo comprueba).

import { imagenesSociales } from './imagenes-sociales.ts';
import type { Idioma } from '../i18n/idioma.ts';

export const correo = 'contacto@matiasormeno.com.ar';
export const linkedin = 'https://www.linkedin.com/in/mat%C3%ADas-orme%C3%B1o-98208a3b3';
/** Perfil público de GitHub (las demos viven en repositorios propios de esa cuenta). */
export const github = 'https://github.com/aslow01';
export const ubicacion = 'San Juan, Argentina';

/** El nombre del autor, en partes y completo (scripts/datos-v5.test.mjs comprueba que coincidan). */
export const nombre = { primero: 'Matías', segundo: 'Ariel', apellido: 'Ormeño', completo: 'Matías Ariel Ormeño' } as const;

/** Titular y bajada de la portada v5 (la bajada repite la afirmación del camino técnico). */
export const titular = 'Desarrollo de software y automatización con IA';
export const bajadaPortada =
	'Diseño automatizaciones para el área administrativa, dirijo su desarrollo con IA y las verifico con pruebas automáticas.';

/** La prueba de la primera pantalla: las cifras son las del caso «automatizacion-facturas» (resultado.cifra 40 → 300+ y los más de 2.000 comprobantes por mes). */
export const pruebaPortada =
	'Automaticé la carga de facturas de una empresa: de 40 a más de 300 por jornada de carga, en uso diario desde agosto de 2026.';

/** Disponibilidad, escrita una sola vez (portada y Contacto). Sin fechas ni mención del empleo actual (decisión del 9/12/2026). */
export const disponibilidad = 'Disponible para trabajo remoto, también fuera de Argentina.';

/** Tecnologías con las que trabaja, en el orden en que se muestran (tapa de Desarrollo, portada y /tecnico/). Python, SQL y TypeScript/JavaScript confirmados por Matías el 10/12/2026. */
export const tecnologias = ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Svelte', 'Astro', 'n8n', 'Vitest', 'Playwright', 'Claude Code'] as const;

/** Qué busca, escrito una sola vez: lo dicen la tapa de la ficha Técnico (portada) y la de /tecnico/ (9/12/2026). */
export const busco = 'Busco: desarrollo de software · remoto · abierto a otros países';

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
	'Diseño los sistemas y dirijo el desarrollo con IA, con pruebas y revisión de seguridad. ' +
	'Las ideas y los diseños son míos; la IA escribe el código bajo mi dirección y cada trabajo detalla mi parte.';

/** Las dos frases que /tecnico/ resalta en la primera oración de `comoTrabajo` (están dentro de ella: sitio.test.mjs lo comprueba). */
export const enfasisComoTrabajo = ['defino las reglas', 'compruebo que funcione'] as const;

/** Estudios en curso, para la ficha "Estudios" de logística y técnico (formación tiene el detalle con fechas). */
export const estudiosActuales = 'Tecnicatura Universitaria en Programación a Distancia (UTN), en curso';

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
	titular: 'Software development and AI automation',
	bajadaPortada: 'I design automations for the administration team, develop them with AI under my direction, and verify them with automated tests.',
	descripcionSitio: `Portfolio of ${nombre.completo}: software development and AI automation, plus mining logistics.`,
	pruebaPortada: 'I automated purchase-invoice entry for a company: from 40 to 300+ per processing day, in daily use since August 2026.',
	disponibilidad: 'Available for remote work, including outside Argentina.',
	busco: 'Looking for: remote software development · open to international employers',
	comprobantesPorMes: 'more than 2,000 documents per month',
	comoTrabajo:
		'I understand the problem, define the rules and check that it works, with automated tests. ' +
		'I design the systems and develop them with AI, with tests and security review. ' +
		'The ideas and designs are mine; the AI writes the code under my direction, and each project details my part.',
	enfasisComoTrabajo: ['define the rules', 'check that it works'] as readonly string[],
	estudiosActuales: 'Associate degree in Programming, distance learning (National Technological University, UTN, Argentina), in progress',
	ubicacion: 'San Juan, Argentina',
	idiomas: 'Spanish: native · English: A2 (I write with translation tools)',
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
	estudiosActuales,
	ubicacion,
	/** Solo la versión en inglés declara los idiomas (pedido de Matías, 27/11/2026): en español no hay nada que decir. */
	idiomas: '',
};

/** Los textos fijos del sitio en un idioma. */
export function textosSitio(idioma: Idioma): typeof enEspanol {
	return idioma === 'en' ? enIngles : enEspanol;
}
