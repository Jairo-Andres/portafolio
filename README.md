# Portafolio · Jairo Sierra

[![Sitio](https://img.shields.io/badge/sitio-portafolio--jairo--sierra-121417?logo=vercel&logoColor=white)](https://portafolio-jairo-sierra.vercel.app)
[![Accesibilidad](https://img.shields.io/badge/WCAG_2.1_AA-axe--core-663399)](docs/OPERACION.md#verificación)

**Full-stack, Datos e IA y QA como líneas de un mismo mapa.** Cada proyecto es una estación con su problema, sus tecnologías, su demo y su código.

[**Abrir el portafolio**](https://portafolio-jairo-sierra.vercel.app) · [English](#english)

| Escritorio | Celular |
|---|---|
| <img src="docs/img/inicio.webp" alt="Portada del portafolio en modo claro: tres oficinas ilustradas, Full-stack, Datos e IA y QA, sobre una estación de metro" width="620"> | <img src="docs/img/inicio-movil.webp" alt="Portada del portafolio en un celular, en modo oscuro" width="200"> |

## Proyectos

| Línea | Proyecto | Qué es | Enlaces |
|:---:|---|---|---|
| **M** | Medix | Citas médicas por voz con IA. Trabajo de grado con Mención de Honor | [Demo](https://medix-ia-demo.vercel.app) · [Código](https://github.com/orgs/G11-Medix/repositories) |
| **V** | VIASoft-CO | CRM para escuelas de conducción, en uso real | [Sitio](https://viasoft-co.pages.dev) |
| **D** | Veta | Analítica comercial con Power BI, Airflow y Blazor | [Demo](https://veta-analitica.vercel.app) · [Código](https://github.com/Jairo-Andres/veta-analitica-comercial) |
| **IA** | Tamiz Mail AI | Ordena Gmail con reglas e IA, sin exponer datos sensibles | [Demo](https://tamiz-mail-demo.onrender.com) · [Código](https://github.com/Jairo-Andres/tamiz-mail-ai) |
| **IA** | Lucas AI | Bot de WhatsApp para registrar gastos | [Demo](https://finanzas-whatsapp-ia.onrender.com/demo) · [Código](https://github.com/Jairo-Andres/Lucas-ai-whatsapp-finance) |
| **W3** | Bitajón Stellar | Donaciones con trazabilidad en blockchain, en equipo | [Demo](https://bitajon-demo.vercel.app) · [Código](https://github.com/Bitajon/bitajon-stellar) |
| **D** | La sala de espera | Cuántos días espera un paciente por una cita médica | [Demo](https://portafolio-jairo-sierra.vercel.app/sala/) · [Código](https://github.com/Jairo-Andres/sala-de-espera) |
| **B** | API de citas | ETL y API REST sobre datos abiertos de salud | [API](https://datos-abiertos-citas-api.onrender.com) · [Código](https://github.com/Jairo-Andres/datos-abiertos-citas-api) |
| **BQ** | MiTiendaW | Catálogos con pedidos por WhatsApp | [Sitio](https://catalogo-whatsapp-sandy.vercel.app) · [Código](https://github.com/Jairo-Andres/catalogo-whatsapp) |
| **Q** | Radar .gov.co | Auditoría semanal de 61 portales públicos | [Radar](https://portafolio-jairo-sierra.vercel.app/radar/) · [Código](https://github.com/Jairo-Andres/radar-gov-co) |
| **Q** | QA Automation Portfolio | Pruebas web, móvil, de API y de base de datos | [Reporte](https://jairo-andres.github.io/qa-automation-portfolio/) · [Código](https://github.com/Jairo-Andres/qa-automation-portfolio) |
| **B** | personapi-dotnet | Aplicación completa con Angular, .NET 10 y SQL Server | [Demo](https://personapi-dotnet.azurewebsites.net/app/) · [Código](https://github.com/Jairo-Andres/personapi-dotnet) |
| **H** | ChocoByte | Tienda con trazabilidad en Solana, de una hackatón | [Código](https://github.com/Segunda-Hackaton-Internacional/Equipo-11-ChocoByte) |
| **H** | TuristicApp | App Android de turismo, de mi primera hackatón | [Código](https://github.com/Jairo-Andres/Entrega02_Hackaton) |

**Juegos:** [Atínele](https://atinele.vercel.app) ([código](https://github.com/Jairo-Andres/atinele)), [La mina sin fondo](https://mina-sin-fondo.vercel.app) y [TrailMates](https://trailmates-beta.vercel.app), en beta. Los dos últimos tienen el código privado.

## Tecnologías

| Parte | Con qué |
|---|---|
| Sitio | HTML, CSS y JavaScript, sin frameworks ni compilación |
| Calidad | Playwright · axe-core (WCAG 2.1 AA) |
| Publicación | Vercel, con *rewrites* hacia otros proyectos |

Es bilingüe (ES/EN), tiene modo claro y oscuro, se diseñó primero para el celular y respeta `prefers-reduced-motion`.

## Decisiones

- **Sin compilación.** Es una sola página: una herramienta menos es una cosa menos que se puede romper.
- **Los proyectos no se copian.** `/sala/` y `/radar/` se sirven desde sus propios despliegues, así que se actualizan solos.
- **Una identidad común.** Colores, tipografía y componentes son los mismos en el portafolio, la Sala, el Radar y Atínele.

El porqué de cada una y los fallos frecuentes están en [Operación](docs/OPERACION.md).

## Correrlo en local

Requisitos: Node 18 o superior.

```bash
npm install
npm run dev          # http://localhost:4321
npm run verificar    # capturas, accesibilidad y rutas
```

## Estructura

```
web/                          lo que se publica: página, estilos e identidad
vercel.json                   redirecciones y rewrites
scripts/servidor-local.mjs    imita vercel.json en local
scripts/verificar.mjs         capturas, axe y comprobación de rutas
docs/                         operación, imágenes y última verificación
```

## Derechos

© 2026 Jairo Andrés Sierra. Todos los derechos reservados sobre este sitio, sus textos y su identidad visual. El código de cada proyecto tiene su propia licencia en su repositorio.

---

## English

**Full-stack, Data & AI and QA as lines on one map.** Each project is a station with its problem, stack, demo and code. [Open the portfolio](https://portafolio-jairo-sierra.vercel.app/?lang=en).

- **Plain HTML, CSS and JavaScript, no build step.** It is a single page, so there is one less tool that can break.
- **Projects are not copied.** `/sala/` and `/radar/` are rewrites to their own deployments, so they stay up to date on their own.
- **Accessible and bilingual:** WCAG 2.1 AA checks with axe-core, Spanish and English, light and dark mode, and reduced motion.

Run it with `npm install && npm run dev`, then open http://localhost:4321.

---

[LinkedIn](https://www.linkedin.com/in/jairo-andres31-analyst) · [GitHub](https://github.com/Jairo-Andres)
