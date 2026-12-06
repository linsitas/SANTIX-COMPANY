# SANTIX COMPANY — Fase 1 (Entorno Local de Demostración)

**Eslogan:** ALCANZA TU NIVEL  
**Frase de campaña:** EL ESTILO NO SE IMPONE. SE DISTINGUE.

## Estructura del Proyecto
- `catalogo.json` y `src/data/catalogo.json`: Catálogo estructurado con **182 productos únicos** exclusivamente para hombres distribuidos en las 6 categorías oficiales (`Ropa para hombre`, `Ropa deportiva`, `Tenis`, `Perfumes`, `Accesorios`, `Calzado`).
- `src/services/storageAdapter.ts`: Capa de persistencia desacoplada (preparada para sustituir LocalStorage por Firebase/Firestore en Fase 2).
- `src/services/catalogService.ts`: Buscador tolerante a errores tipográficos, filtros multicriterio, ordenamiento y formato MXN.
- `src/services/commerceService.ts`: Lógica de carrito, cupones demo, envío, niveles SANTIX Club y Wallet.
- `src/services/stylistService.ts`: Motor determinístico local de **SANTIX Stylist** (sin Gemini API en Fase 1).
- `src/pages/`: Vistas modulares de tienda, detalle, carrito, checkout, cuenta, experiencias SANTIX y Panel Administrativo independiente.

## Funciones Terminadas (Locales)
1. Identidad visual Obsidian (`#0A0A0A` / `#050505`) y Dorado Metálico (`#D4AF37`), logotipo monograma SVG y navegación desktop + barra móvil de 5 pestañas.
2. Catálogo completo con 182 productos reales de marcas reconocidas en pesos mexicanos (MXN) y 3 niveles de precio.
3. Buscador con sugerencias en vivo y tolerancia a errores de escritura, filtros avanzados y carga progresiva.
4. Página de producto con variantes, especificaciones, reseñas etiquetadas como demostración y relacionados.
5. Carrito interactivo con edición de variantes, guardado para después y cupones demo.
6. Panel Administrativo independiente con analítica, CRUD de productos, inventario/precios, cupones, drops, vendedores, autenticidad y roles.
7. Configuración PWA instalable (`vite-plugin-pwa`, manifiesto, iconos PNG y soporte sin conexión).

## Funciones que son Simulaciones (Fase 1)
- Inicio de sesión, registro y recuperación de cuenta (sin contraseñas reales).
- Proceso visual de Checkout, métodos de pago y generación de folios de pedido.
- SANTIX Stylist local (basado en reglas sobre `catalogo.json`).
- SANTIX Club, SANTIX Wallet (saldo ficticio), SANTIX Prime, SANTIX Drops y SANTIX Authenticity.
- Trade-In, Resale, Mystery Box, Tarjetas de Regalo, SANTIX Business y Marketplace.
- Probador Virtual AR y Escáner de Productos (interfaces preparadas sin hardware/APIs externas).

## Integraciones Pendientes para la Segunda Fase
1. Conexión a Firebase Authentication y Firestore para cuentas reales y persistencia en la nube.
2. Firebase Storage para cargar fotografías individuales oficiales de estudio para cada SKU.
3. Pasarela de pagos reales (Stripe / Mercado Pago / SPEI) y webhooks en servidor.
4. Integración oficial de Gemini API para SANTIX Stylist conversacional.
5. Módulos nativos/cámara para Probador Virtual AR, Escáner de códigos y notificaciones push reales.
6. Publicación en tiendas móviles (Google Play y App Store) y dominio productivo.
