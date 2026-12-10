// Complemento de la página de caso (molde «Expediente»). El resto del comportamiento (paginador, lomos, teclado, cortina)
// lo hace pestanas.ts, que la página ya carga. Acá solo se le dice a la cortina de qué color subir al salir:
//   · «Inicio» sube hueso (el fondo de la portada);
//   · «Volver» al pie de la hoja sube del color de la carpeta (el enlace está sobre papel claro: sin esto tomaría el claro).
// Los colores se leen de los tokens ya definidos en CSS (tokens.css): no se repite ningún valor acá.
// Sin script no hay cortina y los enlaces navegan directo, así que nada depende de esto.

// Acá se carga el script de las fichas (pestanas.ts): BaseV5 ya no lo pone en todas las páginas (la 404 va sin JS), y
// al importarlo corre antes que el resto de este módulo. Que el script no quede en línea en el HTML (la política de
// contenido no lo admite) lo asegura `vite.build.assetsInlineLimit: 0` (astro.config.mjs).
import './pestanas';

const hueso = getComputedStyle(document.documentElement).getPropertyValue('--hueso').trim();
const expediente = document.querySelector<HTMLElement>('.expediente');
const carpeta = expediente ? getComputedStyle(expediente).getPropertyValue('--fondo').trim() : '';

if (hueso) document.querySelector<HTMLAnchorElement>('.lomos .inicio a')?.setAttribute('data-color', hueso);
if (carpeta) expediente?.querySelectorAll<HTMLAnchorElement>('a.volver[data-salir]').forEach((a) => a.setAttribute('data-color', carpeta));

// «Leer el caso en una página»: pone o saca la clase «una-pagina» de la ficha (interiores.css apila las páginas y esconde el
// paginador). El botón está en la tapa, que es la página donde se empieza: al volver al carrusel, la ficha queda en ella.
// El «resize» que se dispara aquí hace que pestanas.ts vuelva a decidir qué páginas son inertes; el cambio se anuncia en una región de estado.
const boton = expediente?.querySelector<HTMLButtonElement>('[data-una-pagina]');
const hojas = expediente?.querySelector<HTMLElement>('.hojas');
if (expediente && boton && hojas) {
	const aviso = expediente.querySelector<HTMLElement>('[data-una-aviso]');
	const rol = hojas.getAttribute('aria-roledescription');
	boton.addEventListener('click', () => {
		const una = expediente.classList.toggle('una-pagina');
		boton.textContent = (una ? boton.dataset.textoPaginas : boton.dataset.textoUna) ?? '';
		// Apilada, la región ya no es un carrusel.
		if (rol) {
			if (una) hojas.removeAttribute('aria-roledescription');
			else hojas.setAttribute('aria-roledescription', rol);
		}
		hojas.scrollTop = 0;
		hojas.scrollLeft = 0;
		dispatchEvent(new Event('resize'));
		if (aviso) aviso.textContent = (una ? boton.dataset.avisoUna : boton.dataset.avisoPaginas) ?? '';
	});
}
