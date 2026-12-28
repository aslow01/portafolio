---
titulo: "Automatización de la carga de facturas"
resumen: "Un cargador a medida que concilia las facturas contra ARCA, controla cada comprobante antes de guardarlo y se detiene ante cualquier diferencia."
caminos: [tecnico, logistica]
orden: 1
estado: publicado
resultadoCorto: "En uso diario: más de 2.000 comprobantes por mes."
regla: "Se detiene ante cualquier diferencia, por mínima que sea. Nada se guarda sin aprobación humana."
uso: "Diario, más de 2.000 comprobantes por mes"
contexto: "Empresa de seguridad privada de San Juan"
rol: "Diseño, desarrollo y verificación"
lineaObra: "En uso diario: más de 2.000 comprobantes por mes, en una empresa de seguridad privada de San Juan."
resultado:
  cifra: "40 → 300+"
  unidad: "facturas por jornada de carga"
  medicion: "Promedios por jornada de carga, octubre de 2026; no todos los días hay carga. Las de 300+ comparten el día con las órdenes de pago."
demo: lector-facturas
destacado: true
autoria:
  yo: "Analicé el problema con la gerencia y la contaduría, diseñé el flujo (conciliación, propuesta, aprobación, carga y control) y definí las reglas de control: qué se controla, cuándo frenar y qué decide siempre una persona. Decidí que, como automatizar la pantalla de otro programa es frágil, el programa relea la pantalla después de cada carga, compare cada dato con el comprobante y se detenga ante cualquier diferencia, y que cada sesión empiece con una carga de prueba que se descarta."
  verificacion: "El programa compara cada dato cargado con el comprobante, incluido el total contra ARCA al centavo, y se detiene ante cualquier diferencia. Al terminar busca de nuevo cada factura para confirmar que quedó guardada una sola vez. Nada se carga sin aprobación humana. Los criterios de control los fui definiendo al ver los resultados. Durante las primeras semanas comparé a mano todos los comprobantes cargados contra los originales."
---

## Problema

Las facturas de compra se cargaban a mano en el sistema de gestión (ERP), una por una, y el área estaba muy atrasada. Había fechas y montos mal cargados, comprobantes cargados dos veces y otros que nunca se habían cargado. Nadie podía responder con certeza qué faltaba.

## Qué se construyó

Un programa en Python que corre en un servidor de la oficina y trabaja junto al ERP sin modificarlo:

- **Conciliación diaria.** Cruza los comprobantes que publica ARCA con lo cargado en el ERP y muestra lo que falta, con su importe.
- **Propuesta por historial.** Propone el gasto, el centro de costo y los impuestos según cómo se cargó siempre ese proveedor. Si hay dudas, la factura pasa a revisión con la explicación.
- **IA local como segunda opinión.** Cuando la propuesta es dudosa, una IA que corre en la oficina con Ollama, sin enviar datos afuera, lee el comprobante y sugiere. Nunca aprueba ni guarda.
- **Carga automática en el ERP.** Escribe cada factura aprobada en la pantalla del ERP, con teclado y mouse simulados.

Después se sumaron otros egresos y las órdenes de pago, con control de doble pago.

## Cómo se controla

La regla de diseño es una sola: **el programa nunca guarda algo que no coincide.**

- Cada sesión empieza con una carga de prueba que se descarta.
- Antes de cargar una factura, busca si ya existe, también a nombre de otro proveedor.
- Después de cargarla, relee la pantalla y compara cada dato, incluido el total contra ARCA, al centavo. Ante cualquier diferencia se detiene.
- Al terminar, confirma que cada factura quedó guardada una sola vez.
- Nada se carga sin aprobación humana, y un registro que no se borra anota quién hizo qué y cuándo.

## Puesta al día de la facturación

También puse al día las compras de enero a octubre de 2026, en alrededor de un mes. La IA marcó las diferencias y yo revisé cada una. Los totales de cada mes coinciden al centavo con los comprobantes recibidos que publica ARCA.

## Resultado

El programa está en uso diario desde agosto de 2026 y carga más de 2.000 comprobantes por mes, con sus órdenes de pago. El promedio de 300 es por jornada de carga; el total del mes depende de lo que llega. El equipo de administración lo usa todos los días, incluso cuando yo no estoy.
