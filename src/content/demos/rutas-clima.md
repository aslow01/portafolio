---
titulo: "Rutas de camión según el clima"
resumen: "Rutas de camión en EE. UU. con el pronóstico y las alertas del NWS a la hora en que el camión pasa por cada tramo."
estado: en-vivo
repo: https://github.com/aslow01/weather-aware-truck-routing
demo: https://rutas.matiasormeno.com.ar
aviso: "Corre en un servidor gratuito: la primera carga puede tardar hasta un minuto."
# Videos de YouTube (no listados), narrados en inglés; la ficha los enlaza junto a «Probar la demo» y «Ver el código».
videos:
  - titulo: "Video de la demo, en inglés"
    url: https://youtu.be/CdQg951nXD4
    duracion: "2:24"
  - titulo: "Video del código, en inglés"
    url: https://youtu.be/jtKZvGNFxNE
    duracion: "2:45"
# Va primera (orden 0, antes del lector de facturas): es la pieza más completa de las demos y la única que no depende de la
# normativa de un solo país. La tapa de Demos muestra las dos primeras por orden.
orden: 0
subdominio: rutas
stack: ["TypeScript", "React", "Vite", "Leaflet", "Django"]
# Láminas: capturas reales de la app, en tema claro, sacada el 11/12/2026 de la aplicación en vivo (interfaz en español), sin retoques.
# Recorte de 955 × 822 px del recorrido de Missoula a Billings (mapa, recuadro de alertas y panel del clima a lo largo del corredor);
# se deja afuera la columna lateral para que el texto del mapa se lea en la caja de la ficha. La versión en inglés usa la captura
# gemela, con la interfaz en inglés. Sin nada de ninguna empresa.
laminas:
  - id: planificador
    clara: ../../assets/capturas/rutas-planificador-clara.png
    alt: "Captura de la app: de Missoula a Billings, la ruta A recomendada (345 mi, 5 h 46 min) y la B (375 mi), con 4 alertas del NWS y el panel «Clima a lo largo del corredor»."
    pie: "Missoula a Billings en la app: dos rutas, alertas del NWS en el tramo y el clima de las próximas 48 horas."
    procedencia: "Captura de la app en vivo del 11/12/2026, con el pronóstico y las alertas de ese día."
  # Recorte vertical para la tapa de Demos (la tapa muestra capturas altas, como las del celular): la columna lateral de la misma captura
  # (418 × 844 px), con la recomendación y la tarjeta de la ruta.
  - id: recomendacion
    clara: ../../assets/capturas/rutas-recomendacion-clara.png
    alt: "Captura de la app: «Se recomienda la ruta A», con 5 h 46 min y 345,1 mi, y su tarjeta con dos avisos de clima invernal del NWS."
    pie: "La recomendación de la app para el viaje de Missoula a Billings, con su motivo."
    procedencia: "Captura de la app en vivo del 11/12/2026, con el pronóstico y las alertas de ese día."
autoria:
  yo: "Definí cómo se lee el clima de un viaje: el pronóstico de la hora en que el camión llega a cada punto, con las paradas de descanso obligatorias. Decidí clasificar el riesgo con el valor exacto, calculado con decimales exactos (Decimal de Python) y no con números de coma flotante, y mostrarlo truncado, para que el número en pantalla nunca contradiga el nivel. Separé las reglas del clima, escritas como funciones puras con pruebas, de las llamadas a la red, que van detrás de interfaces: así la app corre entera sin conexión, con datos grabados. También decidí que el costo del viaje no ordene las rutas y que las alertas del NWS no muevan el puntaje. Y dejé dichos los límites: ruteo de automóvil con tope de 65 mph, sin revisar cierres de ruta ni cadenas."
  verificacion: "Según el README del repositorio (cifras del 10/12/2026), la suite tiene 1.378 pruebas en el servidor (pytest), 633 en la interfaz (Vitest) y 191 de extremo a extremo (Playwright, en escritorio y a 360 px), que corren en cada cambio y también en Linux. Los mismos casos de riesgo los ejecutan pytest y Vitest, y una prueba de contrato compara el servidor con la interfaz para que no diverjan."
---

Se ingresan origen, destino, hora de salida y peso de la carga. La app propone hasta tres rutas, pone un punto de control cada 10, 25 o 50 millas y lee el pronóstico para la hora en que el camión llegaría a cada uno, con las paradas de descanso obligatorias incluidas. Cada punto se clasifica de Bajo a No viajar, se recomienda una ruta y el motivo se explica con números. Un mapa de calor muestra el clima hora por hora durante las próximas 48 horas. Incluye alertas del servicio meteorológico de EE. UU. (NWS) a la hora en que el camión pasa por cada tramo, una estimación del costo del viaje, tablero de flota y vista del conductor. La interfaz está en inglés, español, francés y portugués de Brasil.

**Qué es real y qué es de ejemplo.** El pronóstico, las alertas y los trazados vienen de servicios públicos (Open-Meteo, NWS, OSRM y OpenStreetMap). El tablero de flota es ficticio, y también lo son las tormentas del ejemplo «Tormenta de demostración»; la pantalla lo rotula. Sin una clave de OpenRouteService el ruteo es el de un automóvil, y la app no revisa cierres de ruta ni cadenas; la propia página lo dice. Fuente: README y decisiones del repositorio.

Se hizo con React 19, Vite, TypeScript y Leaflet en la interfaz, y con Django 5.2 en el servidor. La instancia en vivo es gratuita: la primera consulta después de una pausa puede tardar hasta un minuto.

Tiene dos videos en YouTube, en inglés: uno con la demostración y otro que explica cómo funciona el código. Los enlaces están en esta página, junto a los de la demo y el código, y al principio del README del repositorio.
