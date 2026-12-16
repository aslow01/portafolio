// Prueba la política de contenido de public/_headers (Cloudflare Pages). Node puro: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const texto = readFileSync(new URL('../public/_headers', import.meta.url), 'utf8');
const csp = texto.match(/^\s*Content-Security-Policy:\s*(.+)$/m)?.[1] ?? '';
const directivas = Object.fromEntries(
	csp.split(';').map((d) => {
		const [nombre, ...valores] = d.trim().split(/\s+/);
		return [nombre, valores];
	}),
);

test('la política parte de default-src self y no permite estilos ni scripts en línea', () => {
	assert.deepEqual(directivas['default-src'], ["'self'"]);
	assert.doesNotMatch(csp, /unsafe-inline|unsafe-eval/);
	assert.deepEqual(directivas['style-src'], ["'self'"]);
});

// Los únicos orígenes de terceros que admite la política: el Worker del asistente, Turnstile (docs-asistente/activar-csp.md)
// y Cloudflare Web Analytics (sin cookies: el beacon sale de static.cloudflareinsights.com y envía la medición a cloudflareinsights.com).
const WORKER = 'https://asistente.matiasormeno.com.ar';
const TURNSTILE = 'https://challenges.cloudflare.com';
const BEACON = 'https://static.cloudflareinsights.com';
const MEDICION = 'https://cloudflareinsights.com';

test('solo el Worker del asistente, Turnstile y Cloudflare Web Analytics salen de self, y solo en las directivas que lo necesitan', () => {
	assert.deepEqual(directivas['script-src'], ["'self'", BEACON, TURNSTILE]);
	assert.deepEqual(directivas['connect-src'], ["'self'", MEDICION, WORKER, TURNSTILE]);
	assert.deepEqual(directivas['frame-src'], [TURNSTILE]);
	const externas = Object.entries(directivas).flatMap(([nombre, valores]) => valores.filter((v) => v.includes('//')).map((v) => `${nombre} ${v}`));
	assert.deepEqual(
		externas.sort(),
		[`connect-src ${MEDICION}`, `connect-src ${TURNSTILE}`, `connect-src ${WORKER}`, `frame-src ${TURNSTILE}`, `script-src ${BEACON}`, `script-src ${TURNSTILE}`].sort(),
	);
	assert.deepEqual(directivas['frame-ancestors'], ["'none'"]);
	assert.deepEqual(directivas['object-src'], ["'none'"]);
});

test('aísla la ventana: Cross-Origin-Opener-Policy same-origin', () => {
	assert.match(texto, /^\s*Cross-Origin-Opener-Policy:\s*same-origin$/m);
});

test('lleva las demás cabeceras de seguridad', () => {
	assert.match(texto, /^\s*Strict-Transport-Security:\s*max-age=15552000; includeSubDomains$/m);
	assert.match(texto, /^\s*X-Content-Type-Options:\s*nosniff$/m);
	assert.match(texto, /^\s*Referrer-Policy:\s*\S+/m);
	assert.match(texto, /^\s*Permissions-Policy:\s*\S+/m);
});

test('los archivos con nombre por contenido o por versión se guardan para siempre', () => {
	assert.match(texto, /^\/_astro\/\*\s*\n\s+Cache-Control:\s*public, max-age=31536000, immutable$/m);
	assert.match(texto, /^\/fonts\/\*\s*\n\s+Cache-Control:\s*public, max-age=31536000, immutable$/m);
	// Las imágenes para compartir llevan la huella de su contenido en el nombre (scripts/og/generar.mjs).
	assert.match(texto, /^\/og\/\*\s*\n\s+Cache-Control:\s*public, max-age=31536000, immutable$/m);
});

// Las direcciones de Pages (matiasormeno-web.pages.dev y las de cada despliegue) no tienen que aparecer en los buscadores: el dominio real es matiasormeno.com.ar.
// Cloudflare Pages admite en `_headers` una regla con la dirección completa y marcadores (:project, :version): solo vale para *.pages.dev, no para el dominio propio.
test('public/_headers pide noindex para las direcciones *.pages.dev y no para el dominio propio', () => {
	const bloques = [...texto.matchAll(/^(\S+)[ \t]*\r?\n((?:[ \t]+\S.*\r?\n?)+)/gm)].map((m) => ({ ruta: m[1], cuerpo: m[2] }));
	const conRobots = bloques.filter((b) => /^\s*X-Robots-Tag:/im.test(b.cuerpo));
	assert.deepEqual(
		conRobots.map((b) => b.ruta).sort(),
		['/o/*', 'https://:project.pages.dev/*', 'https://:version.:project.pages.dev/*'].sort(),
		'X-Robots-Tag solo en /o/* y en las dos reglas de pages.dev',
	);
	for (const b of conRobots) assert.match(b.cuerpo, /^\s*X-Robots-Tag:\s*noindex\s*$/m, b.ruta);
	// La regla de todo el sitio no lleva noindex: el dominio real tiene que indexarse.
	assert.doesNotMatch(bloques.find((b) => b.ruta === '/*')?.cuerpo ?? '', /X-Robots-Tag/i);
});
