---
titulo: "Plataforma multiempresa y su intento anterior"
# Título de la pestaña y de la vista previa: con « | Matías Ariel Ormeño» tiene que quedar en 60 caracteres o menos.
tituloPagina: "Plataforma multiempresa"
resumen: "Un primer sistema para reemplazar el de gestión quedó en pausa; después, una plataforma donde cada empresa ve solo sus datos y la gerencia ve el conjunto."
caminos: [tecnico]
orden: 5
estado: publicado
resultadoCorto: "Primer intento en pausa, sin uso; plataforma con nueve módulos, aún sin producción."
contexto: "Empresa de seguridad privada de San Juan"
rol: "Diseño, desarrollo y verificación"
autoria:
  yo: "Propuse el reemplazo y definí las pruebas de viabilidad y qué se tenía que cumplir para darlas por buenas. Después definí con la gerencia qué debía resolver la plataforma, diseñé la arquitectura y verifico cada entrega con pruebas. Decidí que el aislamiento entre empresas lo garantice la base de datos y no solo el código (seguridad por filas en PostgreSQL), y lo probé con pruebas que intentan leer los datos de otra empresa."
  verificacion: "En el primer intento, la migración pasó 275 de 275 controles de cuadre y se obtuvieron CAE en homologación de ARCA. En la plataforma hay pruebas automáticas, pruebas de mutación (se rompen reglas a propósito para comprobar que alguna prueba lo detecta), invariantes y decisiones de arquitectura documentadas; se desarrolla con datos ficticios."
---

## Problema

La empresa administra varias sociedades y uniones transitorias de empresas, cada una por separado, con un sistema de gestión antiguo, limitado y cerrado. Propuse reemplazarlo por mi cuenta: nadie me lo pidió. Era un riesgo grande: si el sistema nuevo no conservaba los datos, no aislaba a cada empresa de las demás o no facturaba, no servía. El trabajo siguió después en una plataforma multiempresa, pedida por la gerencia general para reunir todo en un solo lugar.

## Primer intento: reemplazar el sistema (en pausa)

- **Primero, tres pruebas de viabilidad**, antes de escribir el sistema: que la migración de datos cuadrara, que cada empresa quedara aislada de las demás y que la facturación electrónica funcionara en el ambiente de pruebas (homologación) de ARCA. Las tres dieron resultado favorable.
- **Después, un sistema multiempresa** con motor de sueldos, migración de datos desde el sistema anterior, facturación electrónica e IA local para consultar los datos. Tecnologías: TypeScript y PostgreSQL; Python para la migración.
- Lo empecé en el primer semestre de 2026 y quedó en pausa sin llegar a usarse.

## La plataforma multiempresa (sin producción)

- Tecnologías: TypeScript estricto, Node.js en la API, una aplicación web y PostgreSQL, con Row-Level Security (seguridad por filas) para que cada entidad solo pueda leer sus propios datos.
- Cada entidad ve solo lo suyo y la gerencia ve el conjunto.
- Nueve módulos: núcleo, organización, contabilidad (libro mayor), tesorería, impuestos de Argentina, cumplimiento, operaciones, comercial y servicios comunes. Además, una API y una web.

## Cómo se verifica

- Un solo comando corre toda la verificación: revisión de secretos, formato, tipos, pruebas automáticas, invariantes (condiciones que siempre deben cumplirse), compilación y auditoría de dependencias. Corre en contenedores, con una base PostgreSQL propia.
- Un conjunto de pruebas específico comprueba que una entidad no pueda leer los datos de otra.
- Pruebas de mutación: se rompe una regla a propósito en una copia del código y se exige que alguna prueba falle. Se corren aparte, al cerrar cada tramo.
- La API tiene un contrato escrito (OpenAPI), una línea de base versionada y pruebas que verifican que cada respuesta lo cumple y que un cambio no lo rompe.
- Las decisiones de arquitectura están documentadas: 33 hasta hoy.
- La plataforma se desarrolla con datos ficticios.

## Estado

El primer intento está en pausa y la plataforma es su continuación: en desarrollo local, con datos ficticios. Todavía sin producción, sin nube y sin uso en la empresa.

Se describe como referencia: por tratarse de un sistema de la empresa, no se muestran capturas, enlaces ni datos.

## Qué aprendí

A mitad del primer intento detecté que la mayoría de las últimas decisiones eran técnicas y no de producto: faltaba un plan de qué construir y cuándo dar algo por terminado. Armé un plan maestro con versiones y un criterio de listo para cada una.
