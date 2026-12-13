# Trazo

Reuse el simulador de compras de útiles de la pre-entrega 10 como base para este proyecto. Se pueden filtrar los productos por categoría, agregarlos al carrito, cambiar las cantidades y confirmar la compra. Los precios están en pesos argentinos.

## Cómo probarlo

Abrí la carpeta en Visual Studio Code y ejecuta `index.html` con Live Server. El catálogo se carga con `fetch`, por eso hace falta un servidor local.

Agrega un cuaderno rayado y un paquete de resaltadores. Si recargas la página, los dos productos siguen en el carrito y el total es de $ 11.000. Al confirmar la compra se vacía el carrito.

## Archivos

- `index.html` contiene el catálogo y las ventanas del carrito y de confirmación.
- `css/estilos.css` define los estilos de la página.
- `data/productos.json` guarda los datos de los productos.
- `js/catalogo.js` carga, muestra y filtra los productos.
- `js/carrito.js` maneja las cantidades, calcula el total y guarda el carrito en `localStorage`.
- `assets/` contiene las imágenes, la fuente Manrope y la librería Toastify para los avisos.
