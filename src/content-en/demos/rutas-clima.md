---
titulo: "Weather-aware truck routing"
resumen: "US truck routes with the forecast and NWS alerts for the hour the truck passes each stretch."
estado: en-vivo
repo: https://github.com/aslow01/weather-aware-truck-routing
demo: https://rutas.matiasormeno.com.ar
aviso: "It runs on a free server: the first load can take up to a minute."
# Versión en inglés de src/content/demos/rutas-clima.md. Usa la captura gemela, con la interfaz de la app en inglés.
orden: 0
# YouTube videos (unlisted), narrated in English; the page links them next to “Try the demo” and “View the code”.
videos:
  - titulo: "Demo video, in English"
    url: https://youtu.be/CdQg951nXD4
    duracion: "2:24"
  - titulo: "Code video, in English"
    url: https://youtu.be/jtKZvGNFxNE
    duracion: "2:45"
subdominio: rutas
stack: ["TypeScript", "React", "Vite", "Leaflet", "Django"]
laminas:
  - id: planificador
    clara: ../../assets/capturas/rutas-planificador-en-clara.png
    alt: "Screenshot of the app: Missoula to Billings, with the recommended Route A (345 mi, 5 h 46 min) and Route B (375 mi), 4 NWS alerts and the “Weather along the corridor” panel."
    pie: "Missoula to Billings in the app: two routes, NWS alerts along the way and the weather for the next 48 hours."
    procedencia: "Screenshot of the live app on Dec 11, 2026, with that day’s forecast and alerts."
  - id: recomendacion
    clara: ../../assets/capturas/rutas-recomendacion-en-clara.png
    alt: "Screenshot of the app: “Route A is recommended”, with 5 h 46 min and 345.1 mi, and its card with two NWS winter weather advisories."
    pie: "The app’s recommendation for the Missoula to Billings trip, with its reason."
    procedencia: "Screenshot of the live app on Dec 11, 2026, with that day’s forecast and alerts."
autoria:
  yo: "I defined how a trip’s weather is read: the forecast for the hour the truck reaches each checkpoint, with the mandatory rest stops. I decided to classify risk with the exact value, computed with exact decimals (Python’s Decimal) rather than floating point, and to show it truncated, so the number on screen never contradicts the level. I separated the weather rules, written as pure functions with tests, from the network calls, which sit behind interfaces: that way the app runs fully offline with recorded data. I also decided that trip cost does not rank the routes and that NWS alerts do not move the score. And I stated the limits plainly: car-profile routing with a 65 mph cap, no check of road closures or chain laws."
  verificacion: "According to the repository README (figures of Dec 10, 2026), the suite has 1,378 server tests (pytest), 633 interface tests (Vitest) and 191 end-to-end tests (Playwright, desktop and 360 px), which run on every change and also on Linux. The same risk cases run in both pytest and Vitest, and a contract test compares the server with the interface so the two do not diverge."
---

You enter an origin, a destination, a departure time and the load weight. The app proposes up to three routes, puts a checkpoint every 10, 25 or 50 miles and reads the forecast for the hour the truck would reach each one, mandatory rest stops included. Each checkpoint is classified from Low to No Travel, one route is recommended and the reason is explained in numbers. A heatmap plays the weather hour by hour over the next 48 hours. It includes National Weather Service (NWS) alerts for the hour the truck passes each stretch, a trip cost estimate, a fleet board and a driver view. The interface is in English, Spanish, French and Brazilian Portuguese.

**What is real and what is sample.** The forecast, the alerts and the route geometry come from public services (Open-Meteo, NWS, OSRM and OpenStreetMap). The fleet board and the “Demo storm” example storms are fictitious and labeled on screen. Without an OpenRouteService key the routing is a car profile, and the app does not check road closures or chain laws; the page says so itself. Source: the repository’s README and decisions page.

It is built with React 19, Vite, TypeScript and Leaflet on the front end, and Django 5.2 on the server. The live instance is on a free plan: the first request after a pause can take up to a minute.

It has two videos on YouTube, in English: one demonstrating the app and one explaining how the code works. The links are on this page, next to the demo and code links, and at the top of the repository’s README.
