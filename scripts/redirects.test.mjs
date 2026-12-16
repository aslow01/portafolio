// Prueba public/_redirects (Cloudflare Pages): las rutas de medición de origen /o/<canal>/. Node puro: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { conDist, DIST } from './dist.mjs';

const texto = readFileSync(new URL('../public/_redirects', import.meta.url), 'utf8');
const todas = texto
	.split(/\r?\n/)
	.map((l) => l.trim())
	.filter((l) => l && !l.startsWith('#'))
	.map((l) => {
		const [origen, destino, estado, ...resto] = l.split(/\s+/);
		return { origen, destino, estado, resto };
	});
// Dos familias: las rutas de medición /o/<canal>/ y las direcciones que dejaron de existir (casos fusionados).
const reglas = todas.filter((r) => r.origen.startsWith('/o/'));
const antiguas = todas.filter((r) => !r.origen.startsWith('/o/'));

/** Canal -> página a la que lleva su ruta (con barra final). */
const CANALES = {
	'cv-tecnico': '/tecnico/',
	'cv-infra': '/tecnico/',
	'cv-logistica': '/logistica/',
	'cv-en': '/en/',
	'cv-infra-en': '/en/tecnico/',
	linkedin: '/',
	postulaciones: '/tecnico/',
	portales: '/',
	correo: '/',
};
/** La página existe en src/pages (la portada, o `<ruta>.astro`, o `<ruta>/index.astro`). */
const existe = (ruta) => {
	const base = ruta === '/' ? 'index' : ruta.replace(/^\/|\/$/g, '');
	return ['.astro', '/index.astro'].some((f) => existsSync(new URL(`../src/pages/${base}${f}`, import.meta.url)));
};

test('todas las reglas tienen origen, destino y estado, y solo apuntan a direcciones del mismo sitio', () => {
	assert.ok(todas.length > 0);
	for (const r of todas) {
		assert.deepEqual(r.resto, [], `sobra algo en la regla ${r.origen}`);
		assert.match(r.origen, /^(\/o\/[a-z-]+(\/(\*)?)?|\/(en\/)?casos\/[a-z-]+\/?)$/, `origen inesperado: ${r.origen}`);
		assert.match(r.destino, /^\/(:splat|o\/[a-z-]+\/|[a-z/-]*\/)?$/, `destino inesperado: ${r.destino}`);
		assert.doesNotMatch(r.destino, /\/\//, `destino con otro origen: ${r.destino}`);
		assert.ok(['200', '301'].includes(r.estado), `estado inesperado en ${r.origen}: ${r.estado}`);
	}
});

test('cada canal tiene su ruta sin barra (301), su ruta exacta (200 a la página) y el comodín, en ese orden', () => {
	for (const [canal, pagina] of Object.entries(CANALES)) {
		const propias = reglas.filter((r) => r.origen === `/o/${canal}` || r.origen.startsWith(`/o/${canal}/`));
		assert.deepEqual(
			propias.map((r) => [r.origen, r.destino, r.estado]),
			[
				[`/o/${canal}`, `/o/${canal}/`, '301'],
				[`/o/${canal}/`, pagina, '200'],
				[`/o/${canal}/*`, '/:splat', '200'],
			],
			`reglas del canal ${canal}`,
		);
	}
	assert.equal(reglas.length, Object.keys(CANALES).length * 3, 'hay reglas de más: ¿un canal sin declarar en esta prueba?');
});

test('las páginas de destino existen', () => {
	for (const pagina of new Set(Object.values(CANALES))) assert.ok(existe(pagina), `no existe src/pages para ${pagina}`);
});

test('quedan muy por debajo de los límites de Cloudflare Pages (100 dinámicas, 2000 estáticas)', () => {
	const dinamicas = reglas.filter((r) => /[*:]/.test(r.origen) || r.destino.includes(':'));
	assert.ok(dinamicas.length < 50, `${dinamicas.length} reglas dinámicas`);
	assert.ok(reglas.length < 500);
});

test('las rutas /o/ no se anuncian: robots.txt no las nombra', () => {
	assert.doesNotMatch(readFileSync(new URL('../public/robots.txt', import.meta.url), 'utf8'), /\/o\//);
});

test('el build lleva _redirects y el sitemap no lista ninguna ruta /o/', conDist, () => {
	assert.ok(existsSync(join(DIST, '_redirects')), 'dist/_redirects no está');
	for (const f of readdirSync(DIST).filter((n) => /^sitemap.*\.xml$/.test(n))) assert.doesNotMatch(readFileSync(join(DIST, f), 'utf8'), /\/o\//, f);
});

test('public/_headers manda X-Robots-Tag: noindex para /o/* y no lo pone en el resto del sitio', () => {
	const cabeceras = readFileSync(new URL('../public/_headers', import.meta.url), 'utf8');
	// Los bloques de _headers: una ruta (sin sangría) y las cabeceras con sangría debajo.
	const bloques = [...cabeceras.matchAll(/^(\/\S*)[ \t]*\r?\n((?:[ \t]+\S.*\r?\n?)+)/gm)].map((m) => ({ ruta: m[1], cuerpo: m[2] }));
	const robots = bloques.filter((b) => /^\s*X-Robots-Tag:/im.test(b.cuerpo));
	assert.deepEqual(
		robots.map((b) => b.ruta),
		['/o/*'],
		'X-Robots-Tag solo debe estar en la regla /o/*',
	);
	assert.match(robots[0].cuerpo, /^\s*X-Robots-Tag:\s*noindex\s*$/m);
	// Las reglas que ya había siguen: la política de contenido en /* y la caché de los archivos con huella.
	assert.ok(bloques.some((b) => b.ruta === '/*' && /Content-Security-Policy:/.test(b.cuerpo)), 'falta la regla /* con la política de contenido');
	for (const ruta of ['/_astro/*', '/fonts/*', '/og/*']) assert.ok(bloques.some((b) => b.ruta === ruta), `falta la regla ${ruta}`);
});

test('el build lleva la regla noindex de /o/* en dist/_headers', conDist, () => {
	assert.match(readFileSync(join(DIST, '_headers'), 'utf8'), /^\/o\/\*\s*\r?\n\s+X-Robots-Tag: noindex$/m);
});

test('el caso del reemplazo del sistema de gestión (fusionado el 16/12/2026) redirige con 301 al de la plataforma, en español y en inglés, con y sin barra final', () => {
	assert.deepEqual(
		antiguas.map((r) => [r.origen, r.destino, r.estado]),
		[
			['/casos/reemplazo-erp-facturacion', '/casos/plataforma-multiempresa/', '301'],
			['/casos/reemplazo-erp-facturacion/', '/casos/plataforma-multiempresa/', '301'],
			['/en/casos/reemplazo-erp-facturacion', '/en/casos/plataforma-multiempresa/', '301'],
			['/en/casos/reemplazo-erp-facturacion/', '/en/casos/plataforma-multiempresa/', '301'],
		],
	);
	for (const carpeta of ['content', 'content-en']) {
		assert.ok(existsSync(new URL(`../src/${carpeta}/casos/plataforma-multiempresa.md`, import.meta.url)), `falta el caso fusionado en ${carpeta}`);
		assert.ok(!existsSync(new URL(`../src/${carpeta}/casos/reemplazo-erp-facturacion.md`, import.meta.url)), `el caso viejo sigue en ${carpeta}`);
	}
});

test('el build no tiene la página del caso viejo y sí la del fusionado (y la regla viaja en dist/_redirects)', conDist, () => {
	for (const ruta of ['casos/reemplazo-erp-facturacion', 'en/casos/reemplazo-erp-facturacion']) assert.ok(!existsSync(join(DIST, ruta)), `dist tiene ${ruta}`);
	for (const ruta of ['casos/plataforma-multiempresa', 'en/casos/plataforma-multiempresa']) assert.ok(existsSync(join(DIST, ruta, 'index.html')), `dist no tiene ${ruta}`);
	assert.match(readFileSync(join(DIST, '_redirects'), 'utf8'), /^\/casos\/reemplazo-erp-facturacion\/ \/casos\/plataforma-multiempresa\/ 301$/m);
});
