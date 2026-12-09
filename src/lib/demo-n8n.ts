// Cuarta pieza de la ficha Demos: «Automatización de facturas con n8n», que se publica en su propio subdominio.
// Está preparada pero apagada: con `MOSTRAR_DEMO_N8N = false` no se dibuja nada (ni la página en Demos ni el recuento
// de la portada). Para activarla: poner `true` cuando https://automatizacion.matiasormeno.com.ar esté en vivo, correr
// `npm run build` y publicar. La demo es una pieza aparte de la colección `demos` a propósito: no tiene todavía
// capturas ni repositorio, y así no hace falta tocar el contenido para dejarla lista.

import type { Idioma } from '../i18n/idioma.ts';

/** Interruptor. Dejar en `false` hasta que la demo esté en vivo. */
export const MOSTRAR_DEMO_N8N = false;

export const urlDemoN8n = 'https://automatizacion.matiasormeno.com.ar';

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
export function demoN8n(idioma: Idioma): { url: string; corto: string; titulo: string; bajada: string } | null {
	return MOSTRAR_DEMO_N8N ? { url: urlDemoN8n, ...textos[idioma] } : null;
}
