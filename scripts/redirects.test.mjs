// Prueba public/_redirects (Cloudflare Pages): las rutas de medición de origen /o/<canal>/. Node puro: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { conDist, DIST } from './dist.mjs';

const texto = readFileSync(new URL('../public/_redirects', import.meta.url), 'utf8');
const reglas = texto
	.split(/\r?\n/)
	.map((l) => l.trim())
	.filter((l) => l && !l.startsWith('#'))
	.map((l) => {
		const [origen, destino, estado, ...resto] = l.split(/\s+/);
		return { origen, destino, estado, resto };
	});

/** Canal -> página a la que lleva su ruta (con barra final). */
const CANALES = {
	'cv-tecnico': '/tecnico/',
	'cv-logistica': '/logistica/',
	'cv-en': '/en/',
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
	assert.ok(reglas.length > 0);
	for (const r of reglas) {
		assert.deepEqual(r.resto, [], `sobra algo en la regla ${r.origen}`);
		assert.match(r.origen, /^\/o\/[a-z-]+(\/(\*)?)?$/, `origen inesperado: ${r.origen}`);
		assert.match(r.destino, /^\/(:splat|o\/[a-z-]+\/|[a-z/-]*\/)?$/, `destino inesperado: ${r.destino}`);
		assert.doesNotMatch(r.destino, /\/\//, `destino con otro origen: ${r.destino}`);
		assert.ok(['200', '301'].includes(r.estado), `estado inesperado en ${r.origen}: ${r.estado}`);
	}
});

test('cada canal tiene su ruta sin barra (301), su ruta exacta (200 a la página) y el comodín, en ese orden', () => {
	for (const [canal, pagina] of Object.entries(CANALES)) {
		const propias = reglas.filter((r) => r.origen.startsWith(`/o/${canal}`));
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
