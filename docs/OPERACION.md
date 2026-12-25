# Operación

[← Volver al README](../README.md)

## Decisiones

- **HTML + CSS + JS estático, sin build.** Es una sola página; Vite o React no aportan nada aquí y un build menos es una cosa menos que se puede caer. Vercel publica la carpeta `web/` tal cual.
- **Rewrites en vez de copiar los proyectos.** `/sala/*` y `/radar/*` se sirven desde sus despliegues actuales, así que cada proyecto se actualiza solo en su repo y aparece aquí sin tocar nada.
- **`/sala` y `/radar` sin barra final redirigen a `/sala/` y `/radar/`.** Ambos proyectos cargan sus recursos con rutas relativas (`./assets/...`, `data/...`); sin la barra el navegador los pediría en la raíz y la página saldría rota.
- **Identidad común sin modificar.** `web/tokens.css`, `web/components.css`, `favicon.*`, iconos y `marca/` son copias exactas de las que usa `radar-gov-co/web`. Los estilos propios van aparte en `web/styles.css`.
- **ES/EN** con `?lang=en` o el botón EN/ES; los enlaces a la Sala y al Radar conservan el idioma. Modo claro/oscuro según el sistema, mobile-first y `prefers-reduced-motion` (el "tren" del mapa de líneas no se mueve).
- **Capturas de los juegos en `web/capturas/`** (WebP, unos 140 KB en total, con carga diferida). Si un juego cambia mucho, se reemplaza la imagen con el mismo nombre.

Los demás proyectos van como enlace. MiTiendaW, por ejemplo, no puede ir como *rewrite* porque Next.js usa rutas absolutas.

## Correrlo con proyectos locales

```bash
npm run dev -- --local         # /sala/ y /radar/ salen de ../sala-de-espera/dist y ../radar-gov-co
npm run verificar -- --local   # necesita `npm run build` en sala-de-espera
```

Sin `--local`, las dos rutas usan los sitios publicados en Vercel.

## Verificación

`npm run verificar` toma capturas a 390 y 1280 px, pasa axe-core con las reglas WCAG 2.1 A y AA en claro, oscuro, español e inglés, y comprueba que `/sala/` y `/radar/` carguen todos sus recursos.

El resultado queda en [`docs/capturas/resultado.json`](capturas/resultado.json). El último guardado es del 5 de octubre de 2026, con 0 incumplimientos en 8 combinaciones. La página ha cambiado desde entonces.

## Despliegue

Vercel publica cada cambio en `main`. No hay compilación: `vercel.json` define que se sirve la carpeta `web/` y configura las redirecciones.

## Qué revisar si algo se cae

| Síntoma | Causa probable | Qué hacer |
|---|---|---|
| `/sala/` o `/radar/` sale sin estilos o en blanco | El proyecto pide recursos con rutas absolutas (`/assets/...`) | Revisar que la Sala tenga `base: './'` en `vite.config.mjs` y esté publicada; en la consola del navegador se ven los 404 |
| `/sala/` o `/radar/` da 404 o error 502 | Cambió la URL del despliegue de ese proyecto o está caído | Abrir la URL directa (tabla de arriba); si cambió, actualizar el `destination` en `vercel.json` |
| La Sala dice "Cargando datos…" mucho rato | La API de Render (plan gratis) estaba dormida | Esperar hasta un minuto; si no responde, revisar `/health` de la API y su README |
| La pestaña API tarda en abrir | Mismo motivo: Render despierta la API | Normal en el plan gratis |
| El Radar muestra datos viejos | El workflow semanal de `radar-gov-co` falló o GitHub lo desactivó tras 60 días sin commits | Revisar la pestaña *Actions* de ese repo |
| Cambié algo en la Sala o el Radar y no aparece aquí | Los rewrites muestran lo que esté publicado en cada proyecto | Confirmar que el despliegue de ese proyecto terminó; aquí no hay que redesplegar |
