# Mirador · Demo web de tienda de ropa

Web demostrativa para una tienda de moda local en Granada. Catálogo filtrable, carrito y pedido por WhatsApp, sin tienda online ni backend: pensada para negocios que aún no tienen web.

**Ver web en vivo:** https://demo-tienda-ropa.pages.dev

![Captura de Mirador](assets/captura.png)

> Proyecto demostrativo. La marca, los productos, los precios y los datos de contacto son ficticios.

## Funcionalidades

- Hero con vídeo de fondo opcional, con imagen de reserva si no carga.
- Catálogo de productos con filtro por categoría.
- Carrito con cantidades y total.
- Pedido por WhatsApp: genera el mensaje con las prendas y el total.
- Diseño adaptable a móvil, tablet y escritorio.
- Accesibilidad básica: etiquetas ARIA, foco visible, cierre del carrito con `Esc` y respeto a "reducir movimiento".
- Sin dependencias: HTML, CSS y JavaScript puro.

## Tecnologías

- HTML5 semántico
- CSS3 (Grid, Flexbox, variables CSS)
- JavaScript (ES6+)
- Tipografías de Google Fonts: Bricolage Grotesque e Instrument Sans
- Despliegue en Cloudflare Pages

## Estructura

```
tienda-ropa/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── assets/
    ├── hero.mp4
    └── hero-poster.jpg
```

## Ejecutar en local

1. Clona el repositorio:
   ```bash
   git clone https://github.com/edvillamizar/demo-tienda-ropa.git
   ```
2. Abre la carpeta en VS Code.
3. Inicia la web con la extensión **Live Server** (clic derecho en `index.html`, "Open with Live Server").

## Personalización

Todo el contenido editable está en dos sitios:

- **Productos y WhatsApp:** `js/main.js`.
  - `WHATSAPP`: número con prefijo, sin `+` (por ejemplo `34600000000`).
  - `PRODUCTS`: nombre (`n`), categoría (`c`), precio (`p`), silueta (`s`), colores (`bg`, `fg`) y etiqueta opcional (`tag`).
- **Textos, dirección y horario:** `index.html`.
- **Colores y tipografías:** variables al inicio de `css/style.css`.

## Autor

**Edwin Alejandro Villamizar**
Desarrollador Web Front End Junior · Granada

- Portfolio: https://portfolio-edwin-alejandro-villamizar.pages.dev/
- GitHub: https://github.com/edvillamizar
- LinkedIn: https://www.linkedin.com/in/edwinvillamizardiaz