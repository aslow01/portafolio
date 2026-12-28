// La página del juego (/juego/ y /en/juego/): las imágenes elegidas existen y no sobra ninguna en public/juego/, y los dos idiomas
// tienen la misma forma. Node puro: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { cargarDist, conDist, hayDist } from './dist.mjs';
import { compartirDe, FOTOS, GALERIA, juegoDe, TOMA } from '../src/v5/interiores/juego.ts';

const dist = hayDist ? cargarDist() : undefined;

test('juego: public/juego/ tiene exactamente las imágenes y el video que usa la página', () => {
	const esperados = [...new Set(Object.values(FOTOS)), ...GALERIA.flatMap((g) => [`${g}.webp`, `${g}-chica.webp`]), compartirDe('es').archivo.replace('/juego/', ''), ...Object.values(TOMA)];
	assert.deepEqual(readdirSync(new URL('../public/juego/', import.meta.url)).sort(), esperados.sort());
});

test('juego: español e inglés tienen las mismas escenas, reglas, pasos y fotos', () => {
	const forma = (j) => ({
		fotos: Object.keys(j.fotos),
		galeria: Object.keys(j.galeria),
		escenas: j.escenas.map((e) => [e.foto, e.voces?.map((v) => v.dice.length), Boolean(e.cierre)]),
		regla: j.regla.length,
		informe: j.informe.filas.map((f) => (Array.isArray(f.como) ? f.como.length : 1)),
		ficha: j.ficha.length,
		historia: j.historia.length,
		pasos: j.pasos.map((p) => p.foto),
		novela: j.novela.length,
		medidos: j.medidos.length,
		tecnologias: j.tecnologias.length,
	});
	assert.deepEqual(forma(juegoDe('en')), forma(juegoDe('es')));
});

test('juego: el video no empieza solo ni se descarga antes de pulsar, y avisa que tiene sonido', conDist, () => {
	for (const [ruta, sonido] of [['/juego/', /con sonido/], ['/en/juego/', /with sound/]]) {
		const { html } = dist.paginas.get(ruta);
		const videos = html.match(/<video[^>]*>/g);
		assert.equal(videos?.length, 1, ruta);
		assert.match(videos[0], /preload="none"/);
		assert.doesNotMatch(videos[0], /autoplay/);
		assert.match(html.match(/<button[^>]*jg-ver[\s\S]*?<\/button>/)[0], sonido);
	}
});

test('juego: los textos no nombran la IA (pedido de Matías, 28/12/2026)', () => {
	assert.doesNotMatch(JSON.stringify([juegoDe('es'), juegoDe('en')]), /\b(IA|AI|Claude|inteligencia artificial|artificial intelligence)\b/i);
});

test('juego: los textos no nombran robots ni pruebas automáticas (pedido de Matías, 28/12/2026)', () => {
	assert.doesNotMatch(JSON.stringify([juegoDe('es'), juegoDe('en')]), /robot|\bbots?\b|automátic|automated/i);
});

// Que no salgan los nombres provisionales del juego lo cuida la lista privada de términos (scripts/higiene.local.json, `npm run higiene`).
