// Textos y enlaces de la página de QA (/qa/ y /en/qa/). Cada error, caso y método está comprobado contra los repositorios
// públicos de las demos (27/12/2026): si cambia una prueba allá, cambia acá su línea. scripts/qa.test.mjs cuida la forma.
import type { Idioma } from '../../i18n/idioma.ts';
import { traductor } from '../../i18n/idioma.ts';

export type Repo = 'demo-lector-facturas' | 'demo-control-flota' | 'demo-tablero-gestion';

export interface Prueba {
	repo: Repo;
	archivo: string;
	linea: number;
}

/** El archivo de la prueba en GitHub, en la rama `main` de la demo, en su línea. */
export const enlaceDePrueba = ({ repo, archivo, linea }: Prueba): string => `https://github.com/aslow01/${repo}/blob/main/${archivo}#L${linea}`;

export function qaDe(idioma: Idioma) {
	const t = traductor(idioma);
	const lector = t('Lector de facturas', 'Invoice reader');
	const flota = t('Control de flota', 'Fleet control');
	const tablero = t('Tablero de cobranzas', 'Collections dashboard');
	const en = (repo: Repo, archivo: string, linea: number): Prueba => ({ repo, archivo, linea });

	const errores = [
		{
			id: 'error-hoy',
			proyecto: lector,
			titulo: t('«Hoy» dependía del reloj de la computadora', '“Today” depended on the computer’s clock'),
			pasos: [
				t('Configurar la computadora en huso UTC (3 horas más que en Argentina).', 'Set the computer to UTC (3 hours ahead of Argentina).'),
				t('A las 22:30 del 12/11/2026, hora argentina, cargar facturas propias (el ejemplo usa una fecha fija).', 'At 22:30 on Nov 12, 2026, Argentina time, load your own invoices (the sample uses a fixed date).'),
				t('Mirar la antigüedad de las que faltan cargar.', 'Check the age of the invoices still to be entered.'),
			],
			esperado: t('Fecha de referencia: 12/11/2026, el día en Argentina.', 'Reference date: Nov 12, 2026, the day in Argentina.'),
			obtenido: t('13/11/2026: a esa hora, cada antigüedad tenía un día de más.', 'Nov 13, 2026: at that hour, every age was one day too high.'),
			arreglo: t('«Hoy» se calcula siempre en hora argentina.', '“Today” is always computed in Argentina time.'),
			pruebas: [en('demo-lector-facturas', 'tests/antiguedad.test.ts', 99)],
		},
		{
			id: 'error-total',
			proyecto: lector,
			titulo: t('Un «el total no cierra» que era falso', 'A “total does not add up” error that was false'),
			pasos: [
				t('En una factura A de $ 1.210,00, abrir el detalle de la fila.', 'On a type A invoice of 1,210.00 pesos, open the row detail.'),
				t('Cargar solo el neto: 1.000.', 'Enter only the net amount: 1,000.'),
				t('Dejar el IVA vacío.', 'Leave VAT empty.'),
			],
			esperado: t('Sin error: sin el IVA no se puede saber si el total cierra.', 'No error: without VAT there is no way to tell whether the total adds up.'),
			obtenido: t('Error: el neto y el IVA «suman $ 1.000,00, pero el total es $ 1.210,00».', 'Error: net and VAT add up to 1,000.00, but the total is 1,210.00.'),
			arreglo: t('En una factura A, B o M sin IVA informado no se controla la suma. Un IVA en cero sí: un cero es un dato.', 'For type A, B or M invoices with no VAT entered, the sum is not checked. VAT entered as zero is checked: a zero is data.'),
			pruebas: [en('demo-lector-facturas', 'tests/control.test.ts', 84), en('demo-lector-facturas', 'tests/control.test.ts', 90)],
		},
		{
			id: 'error-renovacion',
			proyecto: flota,
			titulo: t('Una renovación cargada tarde borraba el hecho', 'A late renewal erased what had happened'),
			pasos: [
				t('El seguro de una unidad vence el 15/11/2026.', 'A vehicle’s insurance expires on Nov 15, 2026.'),
				t('El 18/11 se carga la renovación (vence en 2027), sin fecha de emisión.', 'On Nov 18 the renewal is entered (valid into 2027), with no issue date.'),
				t('Evaluar la documentación de un parte del 16/11.', 'Evaluate the documents for a daily report dated Nov 16.'),
			],
			esperado: t('Ese día faltaba el seguro.', 'Insurance was missing that day.'),
			obtenido: t('Sin problemas: la renovación tardía «limpiaba» el parte.', 'No problems: the late renewal “cleared” the report.'),
			arreglo: t('La documentación se evalúa como estaba el día del parte.', 'Documents are evaluated as they stood on the date of the report.'),
			pruebas: [en('demo-control-flota', 'tests/parte.test.ts', 298), en('demo-control-flota', 'tests/parte.test.ts', 311)],
		},
	];

	const casos = [
		{
			caso: t('Un centavo de diferencia con lo registrado marca la factura con otro importe; 0,1 + 0,2 y 0,3 son lo mismo.', 'A one-cent difference from the books flags the invoice as having another amount; 0.1 + 0.2 and 0.3 are the same.'),
			porque: t('En contabilidad un centavo es una diferencia; el error de coma flotante, no.', 'In accounting a cent is a difference; floating-point error is not.'),
			proyecto: lector,
			prueba: en('demo-lector-facturas', 'tests/conciliacion.test.ts', 255),
		},
		{
			caso: t('El día cambia a las 00:00 de Argentina (03:00 UTC).', 'The day changes at 00:00 in Argentina (03:00 UTC).'),
			porque: t('Un documento que vence hoy vale todo el día.', 'A document that expires today is valid all day.'),
			proyecto: flota,
			prueba: en('demo-control-flota', 'tests/fechas.test.ts', 20),
		},
		{
			caso: t('Con el seguro vencido el parte no se puede cargar; al renovarlo, sí.', 'With expired insurance the daily report cannot be filed; after renewal, it can.'),
			porque: t('El bloqueo y su salida tienen que funcionar juntos.', 'The block and the way out of it have to work together.'),
			proyecto: flota,
			prueba: en('demo-control-flota', 'e2e/parte-bloqueado.spec.ts', 14),
		},
		{
			caso: t('Las cifras del tablero se calculan por dos caminos que coinciden al centavo.', 'Dashboard figures are computed two ways that match to the cent.'),
			porque: t('Un total que no cierra con su detalle hace inútil el tablero.', 'A total that does not match its detail makes a dashboard useless.'),
			proyecto: tablero,
			prueba: en('demo-tablero-gestion', 'tests/propiedad-cierre.test.ts', 46),
		},
		{
			caso: t('Entre el total y la suma de sus partes, un centavo se tolera como redondeo; dos son error.', 'Between a total and the sum of its parts, one cent is accepted as rounding; two are an error.'),
			porque: t('Evita avisos falsos sin dejar pasar diferencias reales.', 'It avoids false alerts without letting real differences through.'),
			proyecto: lector,
			prueba: en('demo-lector-facturas', 'tests/control.test.ts', 70),
		},
	];

	const metodo = [
		{ que: t('Unitarias (Vitest)', 'Unit tests (Vitest)'), como: t('Las reglas del negocio: importes en centavos, fechas, controles.', 'Business rules: amounts in cents, dates, checks.') },
		{ que: t('De punta a punta (Playwright y axe)', 'End to end (Playwright and axe)'), como: t('Lector y flota en el navegador, en escritorio y a 360 px, con control de accesibilidad.', 'Invoice reader and fleet in the browser, on desktop and at 360 px, with accessibility checks.') },
		{ que: t('Zonas horarias', 'Time zones'), como: t('Flota y tablero corren también en UTC, Tokio y Los Ángeles.', 'Fleet and dashboard also run in UTC, Tokyo and Los Angeles.') },
		{ que: t('Mutación', 'Mutation'), como: t('En el tablero, 60 cambios plantados en el código que alguna prueba tiene que detectar.', 'In the dashboard, 60 changes planted in the code that some test must detect.') },
	];

	const repos = [
		{ nombre: lector, repo: 'demo-lector-facturas' as Repo },
		{ nombre: flota, repo: 'demo-control-flota' as Repo },
		{ nombre: tablero, repo: 'demo-tablero-gestion' as Repo },
	];

	return { errores, casos, metodo, repos };
}
