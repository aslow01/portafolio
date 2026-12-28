// Cuarta pieza de la ficha Demos: «Automatización de facturas con n8n», que se publica en su propio subdominio.
// Activa (9/12/2026): la demo está en vivo. Con `MOSTRAR_DEMO_N8N = false` no se dibuja nada (ni la página en Demos ni el
// recuento de la portada). La demo es una pieza aparte de la colección `demos` a propósito (sin láminas en el contenido); su captura
// real (27/12/2026, de la demo en vivo: el diagrama vertical del flujo tras ejecutar la factura 11, que tiene tres errores) vive en
// src/assets/capturas/n8n-flujo-clara.png y el texto alternativo, abajo.

import type { Idioma } from '../i18n/idioma.ts';

/** Interruptor. En `true`: la demo está en vivo. */
export const MOSTRAR_DEMO_N8N = true;

export const urlDemoN8n = 'https://automatizacion.matiasormeno.com.ar';
export const repoDemoN8n = 'https://github.com/aslow01/demo-automatizacion-n8n';
/** Con qué está hecha (16/12/2026), según el repositorio de la demo: el flujo es de n8n (nodos Webhook, Code, IF, Set y Respond to Webhook) y la página, de TypeScript y Vite (package.json). */
export const stackDemoN8n = ['n8n', 'TypeScript', 'Vite'] as const;

const textos = {
	es: {
		corto: 'Automatización con n8n',
		titulo: 'Automatización de facturas con n8n',
		bajada:
			'Un flujo de n8n recibe facturas de ejemplo, valida CUIT, totales e IVA, separa las que tienen errores y arma el aviso para el proveedor. En el navegador se prueba la misma validación, sin ejecutar n8n.',
		capturaAlt:
			'Captura de la demo: el diagrama del flujo de n8n (recibir factura, validar, ¿aprobada?, armar aviso al proveedor y responder), con el camino de una factura con errores resaltado: sale por «falso» y arma el aviso.',
		/** «Mi parte»: la decisión técnica que Matías aprobó el 17/12/2026. */
		miParte:
			'Decidí que la validación sea una sola función compartida: la misma que corre en el nodo de n8n y en la página, y el build falla si el flujo exportado deja de coincidir con ella.',
	},
	en: {
		corto: 'n8n automation',
		titulo: 'Invoice automation with n8n',
		bajada:
			'An n8n workflow receives sample invoices, validates the CUIT (Argentine tax ID), totals and VAT, sets aside the ones with errors and drafts the notice for the supplier. In the browser you can try the same validation, without running n8n.',
		capturaAlt:
			'Screenshot of the demo: the n8n workflow diagram (receive invoice, validate, approved?, draft the notice for the supplier and respond), with the path of an invoice with errors highlighted: it takes the “false” branch and drafts the notice. The interface is in Spanish.',
		miParte:
			'I decided the validation is a single shared function: the same code runs in the n8n node and on the page, and the build fails if the exported workflow drifts from it.',
	},
} as const;

/** La pieza en un idioma, o `null` si está apagada. */
export function demoN8n(idioma: Idioma): { url: string; repo: string; stack: readonly string[]; corto: string; titulo: string; bajada: string; capturaAlt: string; miParte: string } | null {
	return MOSTRAR_DEMO_N8N ? { url: urlDemoN8n, repo: repoDemoN8n, stack: stackDemoN8n, ...textos[idioma] } : null;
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
