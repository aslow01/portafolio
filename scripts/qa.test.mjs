// La página de QA (/qa/ y /en/qa/): los enlaces a las pruebas de las demos públicas, los textos en los dos idiomas y lo que
// genera el build (idioma alterno, canónica, sitemap y las dos entradas desde Desarrollo). Se saltea dist/ sin build.
// Node puro: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { enlaceDePrueba, qaDe } from '../src/v5/interiores/qa.ts';
import { cargarDist, conDist, hayDist } from './dist.mjs';
import { paginaDe, textoVisible } from './sitio-html.mjs';

const ENLACE = /^https:\/\/github\.com\/aslow01\/demo-(lector-facturas|control-flota|tablero-gestion)\/blob\/main\/(tests|e2e)\/[\w.-]+\.ts#L\d+$/;
const enlaces = (idioma) => {
	const q = qaDe(idioma);
	return [...q.errores.flatMap((e) => e.pruebas), ...q.casos.map((c) => c.prueba)].map(enlaceDePrueba);
};
const dist = hayDist ? cargarDist() : undefined;

test('qa: tres errores completos, cinco casos y cuatro líneas de método, iguales en los dos idiomas salvo el texto', () => {
	for (const idioma of ['es', 'en']) {
		const q = qaDe(idioma);
		assert.equal(q.errores.length, 3);
		assert.equal(q.casos.length, 5);
		assert.equal(q.metodo.length, 4);
		for (const e of q.errores) {
			for (const campo of ['titulo', 'esperado', 'obtenido', 'arreglo']) assert.ok(e[campo], `${e.id}: falta ${campo}`);
			assert.ok(e.pasos.length >= 3 && e.pruebas.length >= 1, `${e.id}: faltan pasos o prueba`);
		}
	}
	assert.deepEqual(enlaces('en'), enlaces('es'));
});

test('qa: cada prueba enlaza a un archivo de pruebas, con su línea, en la rama main de una demo pública', () => {
	for (const url of enlaces('es')) assert.match(url, ENLACE);
});

test('qa: sin marcas pendientes, sin «encontré» y sin cifras totales de pruebas', () => {
	const texto = JSON.stringify([qaDe('es'), qaDe('en')]);
	assert.doesNotMatch(texto, /VERIFICAR|VERIFY|encontré|I found|\d[\d.,]* (pruebas|tests)\b|60 de 60/i);
});

test('dist: /qa/ y /en/qa/ existen, se indexan, se alternan y enlazan todas las pruebas', conDist, () => {
	for (const [ruta, idioma] of [['/qa/', 'es'], ['/en/qa/', 'en']]) {
		const p = dist.paginas.get(ruta);
		assert.ok(p, `${ruta}: no se generó`);
		assert.ok(dist.sitemap.includes(ruta), `${ruta}: no está en el sitemap`);
		assert.ok(p.html.includes(`<link rel="canonical" href="https://matiasormeno.com.ar${ruta}">`), `${ruta}: canónica`);
		assert.ok(p.html.includes('hreflang="en" href="https://matiasormeno.com.ar/en/qa/"'), `${ruta}: sin alterna en inglés`);
		assert.ok(p.html.includes('hreflang="es-AR" href="https://matiasormeno.com.ar/qa/"'), `${ruta}: sin alterna en español`);
		const hrefs = p.enlaces.map((e) => e.href);
		for (const url of enlaces(idioma)) assert.ok(hrefs.includes(url), `${ruta}: falta ${url}`);
		if (idioma === 'en') assert.match(textoVisible(p.html), /test names are in Spanish/);
	}
});

test('dist: la tapa de Desarrollo y su ficha en la portada llevan a la página de QA, en su idioma', conDist, () => {
	for (const [tecnico, portada, qa] of [['/tecnico/', '/', '/qa/'], ['/en/tecnico/', '/en/', '/en/qa/']]) {
		const tapa = paginaDe(dist.paginas.get(tecnico).html, { id: 'tapa' });
		assert.ok(tapa.enlaces.some((e) => e.href === qa), `${tecnico}: la tapa no enlaza a ${qa}`);
		assert.ok(dist.paginas.get(portada).enlaces.some((e) => e.href === qa), `${portada}: la ficha no enlaza a ${qa}`);
	}
});
