// La página del juego: ampliar las imágenes en un <dialog>, con anterior y siguiente. Sin script, cada enlace abre la imagen sola.
import './caso';

const enlaces = [...document.querySelectorAll<HTMLAnchorElement>('a[data-ampliar]')];
const dlg = document.querySelector<HTMLDialogElement>('#jg-visor');
const img = dlg?.querySelector('img');
const pie = dlg?.querySelector<HTMLElement>('.jg-visor-pie');

if (dlg && img && pie && typeof dlg.showModal === 'function') {
	let actual = 0;
	const mostrar = (i: number) => {
		actual = (i + enlaces.length) % enlaces.length;
		const a = enlaces[actual];
		img.src = a.href;
		img.alt = a.querySelector('img')?.alt ?? '';
		pie.textContent = `${actual + 1} / ${enlaces.length}${a.dataset.ampliar ? ` · ${a.dataset.ampliar}` : ''}`;
	};
	enlaces.forEach((a, i) =>
		a.addEventListener('click', (e) => {
			if (e.ctrlKey || e.metaKey || e.shiftKey) return;
			e.preventDefault();
			mostrar(i);
			dlg.showModal();
		}),
	);
	dlg.addEventListener('click', (e) => {
		const paso = (e.target as HTMLElement).closest<HTMLElement>('[data-paso]')?.dataset.paso;
		if (paso) mostrar(actual + Number(paso));
		else if (e.target !== img && e.target !== pie) dlg.close();
	});
	// Las flechas y Escape son del visor mientras está abierto: no llegan a las fichas (pestanas.ts)
	dlg.addEventListener('keydown', (e) => {
		e.stopPropagation();
		if (e.key === 'ArrowLeft') mostrar(actual - 1);
		if (e.key === 'ArrowRight') mostrar(actual + 1);
	});
	dlg.addEventListener('close', () => enlaces[actual].focus());
}

// La toma del Ariete: con script, la portada lleva un botón que avisa del sonido; al pulsarlo aparecen los controles y empieza.
// Sin script quedan los controles del navegador. El archivo se descarga al pulsar (preload="none").
const video = document.querySelector<HTMLVideoElement>('.jg-marco video');
const ver = document.querySelector<HTMLButtonElement>('.jg-ver');
if (video && ver) {
	video.controls = false;
	ver.hidden = false;
	const empezar = () => {
		ver.hidden = true;
		video.controls = true;
		video.focus();
		video.play().catch(() => {}); // si el navegador no deja, quedan los controles
	};
	ver.addEventListener('click', empezar);
	video.addEventListener('click', () => {
		if (!ver.hidden) empezar();
	});
	// Al terminar vuelve la portada, con el botón para verlo otra vez (el último cuadro es negro)
	video.addEventListener('ended', async () => {
		if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
		const conFoco = document.activeElement === video;
		video.controls = false;
		video.load();
		const texto = ver.querySelector('.jg-ver-t');
		if (texto) texto.textContent = ver.dataset.otraVez ?? '';
		ver.hidden = false;
		if (conFoco) ver.focus({ preventScroll: true });
	});
	// Las flechas adelantan o atrasan el video: no llegan a las fichas (pestanas.ts)
	video.addEventListener('keydown', (e) => e.stopPropagation());
}

// Lo plegable va cerrado en el teléfono, donde la página es larga, y abierto en pantallas anchas.
if (matchMedia('(min-width: 768px)').matches) for (const d of document.querySelectorAll<HTMLDetailsElement>('.jg-plegable')) d.open = true;
