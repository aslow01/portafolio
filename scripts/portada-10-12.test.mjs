// La portada tras la crítica del 10/12/2026: el orden de las pestañas (Desarrollo, Demos, Logística, Proyectos, Contacto), la frase
// de prueba con su enlace al caso, la línea de disponibilidad con los CV, el enlace a GitHub y la línea de tecnologías.
// Mira el código (datos y textos) y, si hay build, el HTML de dist/. Node puro: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fichas, fichasDe, github } from '../src/v5/datos.ts';
import { pruebaPortada, tecnologias, textosSitio } from '../src/lib/sitio.ts';
import { conDist, cargarDist, hayDist } from './dist.mjs';

const dist = hayDist ? cargarDist() : undefined;

test('las pestañas van en el orden Desarrollo 01, Demos 02, Logística 03, Proyectos 04, Contacto 05, en los dos idiomas', () => {
	for (const lista of [fichas, fichasDe('en')]) {
		assert.deepEqual(lista.map((f) => f.id), ['tecnico', 'demos', 'logistica', 'proyectos', 'contacto']);
		assert.deepEqual(lista.map((f) => f.numero), ['01', '02', '03', '04', '05']);
		assert.deepEqual(lista.map((f) => f.posicion), [1, 2, 3, 4, 5], 'la posición de la solapa sigue al número');
	}
});

test('la frase de prueba: lo que hizo Matías, la cifra del caso y desde cuándo (agosto de 2026, que dice el caso)', () => {
	assert.equal(pruebaPortada, 'Automaticé la carga de facturas de una empresa: de 40 a más de 300 por jornada de carga, en uso diario desde agosto de 2026.');
	assert.equal(
		textosSitio('en').pruebaPortada,
		'I automated purchase-invoice entry for a company: from 40 to 300+ per processing day, in daily use since August 2026.',
	);
});

test('las tecnologías son las que Matías puede sostener (10/12/2026; lista única del 15/12/2026; Vitest y pytest, 27/12/2026)', () => {
	assert.deepEqual([...tecnologias], ['TypeScript', 'JavaScript', 'Python', 'SQL', 'PostgreSQL', 'React', 'Node.js', 'Django', 'Svelte', 'Astro', 'n8n', 'Docker', 'Playwright', 'Vitest', 'pytest', 'Claude Code']);
});

for (const [prefijo, rotulo] of [['', 'es'], ['/en', 'en']]) {
	test(`portada (${rotulo}): las bandas en orden, la prueba enlaza al caso, GitHub y los CV a la vista`, conDist, () => {
		const html = dist.paginas.get(`${prefijo}/`).html;
		// Las bandas: data-banda en el orden del DOM, con su número de solapa.
		const bandas = [...html.matchAll(/<a href="#(\w+)" data-banda="\1">.*?<span class="num">(\d\d)<\/span>/gs)].map((m) => `${m[2]} ${m[1]}`);
		assert.deepEqual(bandas, ['01 tecnico', '02 demos', '03 logistica', '04 proyectos', '05 contacto']);
		// La frase de prueba es un solo enlace al caso de las facturas.
		const frase = textosSitio(rotulo).pruebaPortada;
		assert.ok(html.includes(`<p class="prueba-portada"><a href="${prefijo}/casos/automatizacion-facturas/">${frase}</a></p>`), 'la frase de prueba debe enlazar al caso');
		// Ya no está la bajada bajo el nombre.
		assert.ok(!html.includes('bajada-portada'), 'la bajada se quitó de la portada');
		// El CV de desarrollo y el de logística, en un enlace de descarga cada uno, dentro de la línea de disponibilidad.
		const disp = /<p class="disp-portada">(.*?)<\/p>/s.exec(html)?.[1] ?? '';
		assert.ok(disp.includes(textosSitio(rotulo).disponibilidad), 'la disponibilidad está en la línea');
		assert.equal((disp.match(/<a [^>]*download/g) ?? []).length, 2, 'los dos CV');
		assert.match(disp, /(CV de desarrollo|Software CV) \(PDF\)/);
		// GitHub: en la cabecera de la portada y en el canal de Contacto, con rel noopener.
		const aGithub = [...html.matchAll(/<a [^>]*href="https:\/\/github\.com\/aslow01"[^>]*>/g)].map((m) => m[0]);
		assert.equal(github, 'https://github.com/aslow01');
		assert.equal(aGithub.length, 2, 'GitHub en la cabecera y en Contacto');
		for (const a of aGithub) assert.match(a, /rel="noopener"/);
	});
}

test('la tapa de Desarrollo (portada y /tecnico/) lleva la línea «Con: …» con las tecnologías, en los dos idiomas', conDist, () => {
	for (const [ruta, con] of [['/', 'Con'], ['/tecnico/', 'Con'], ['/en/', 'With'], ['/en/tecnico/', 'With']]) {
		const html = dist.paginas.get(ruta).html;
		const linea = /<p class="con-tec"><span class="con-rot">([^<]+)<\/span> ([^<]+)<\/p>/.exec(html);
		assert.ok(linea, `${ruta}: sin la línea de tecnologías`);
		assert.equal(linea[1], `${con}:`, ruta);
		assert.equal(linea[2], tecnologias.join(' · '), ruta);
	}
});
