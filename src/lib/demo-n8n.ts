// Cuarta pieza de la ficha Demos: «Automatización de facturas con n8n», que se publica en su propio subdominio.
// Activa (9/12/2026): la demo está en vivo. Con `MOSTRAR_DEMO_N8N = false` no se dibuja nada (ni la página en Demos ni el
// recuento de la portada). La demo es una pieza aparte de la colección `demos` a propósito: no tiene capturas propias,
// y así no hace falta tocar el contenido.

import type { Idioma } from '../i18n/idioma.ts';

/** Interruptor. En `true`: la demo está en vivo. */
export const MOSTRAR_DEMO_N8N = true;

export const urlDemoN8n = 'https://automatizacion.matiasormeno.com.ar';
export const repoDemoN8n = 'https://github.com/aslow01/demo-automatizacion-n8n';

const textos = {
	es: {
		corto: 'Automatización con n8n',
		titulo: 'Automatización de facturas con n8n',
		bajada:
			'Un flujo de n8n recibe facturas de ejemplo, valida CUIT, totales e IVA, separa las que tienen errores y arma el aviso para el proveedor. Se puede probar en el navegador.',
	},
	en: {
		corto: 'n8n automation',
		titulo: 'Invoice automation with n8n',
		bajada:
			'An n8n workflow receives sample invoices, validates the CUIT (Argentine tax ID), totals and VAT, sets aside the ones with errors and drafts the notice for the supplier. You can try it in the browser.',
	},
} as const;

/** La pieza en un idioma, o `null` si está apagada. */
export function demoN8n(idioma: Idioma): { url: string; repo: string; corto: string; titulo: string; bajada: string } | null {
	return MOSTRAR_DEMO_N8N ? { url: urlDemoN8n, repo: repoDemoN8n, ...textos[idioma] } : null;
}

/**
 * Las demos que se cuentan en la descripción de la portada y de /tecnico/: las de la colección `demos` más la de n8n, que
 * está en vivo pero vive aparte. Sin esto, las descripciones decían «tres demos» y la portada, «4 en vivo».
 */
export function demosParaInventario<T extends { data: { estado: string; borrador?: boolean } }>(
	demos: T[],
	idioma: Idioma,
): { data: { estado: string; borrador?: boolean } }[] {
	return demoN8n(idioma) ? [...demos, { data: { estado: 'en-vivo' } }] : demos;
}
