const abrirCarrito = document.querySelector("#abrir-carrito");
const ventanaCarrito = document.querySelector("#carrito");
const lista = document.querySelector("#lista");
const contador = document.querySelector("#contador");
const resumen = document.querySelector("#resumen");
const total = document.querySelector("#total");
const comprobante = document.querySelector("#comprobante");

let carrito = {};

function recuperarCarrito() {
    try {
        const guardado = JSON.parse(localStorage.getItem("carrito")) || {};
        catalogo.forEach(producto => {
            const cantidad = guardado[producto.id];
            if (Number.isInteger(cantidad) && cantidad > 0) {
                carrito[producto.id] = cantidad;
            }
        });
    } catch (error) {
        avisar("No se pudo recuperar el carrito anterior.");
    }
}

function avisar(mensaje) {
    Toastify({
        text: mensaje,
        duration: 1800,
        gravity: "bottom",
        position: "center",
        style: { background: "#19223f", borderRadius: "12px" }
    }).showToast();
}

function guardarCarrito() {
    actualizarCarrito();
    try {
        if (Object.keys(carrito).length === 0) {
            localStorage.removeItem("carrito");
        } else {
            localStorage.setItem("carrito", JSON.stringify(carrito));
        }
    } catch (error) {
        avisar("No se pudo guardar el carrito en este navegador.");
    }
}

function actualizarCarrito() {
    const elegidos = catalogo.filter(producto => carrito[producto.id] > 0);
    const unidades = elegidos.reduce((suma, producto) => suma + carrito[producto.id], 0);
    const importe = elegidos.reduce((suma, producto) => suma + producto.precio * carrito[producto.id], 0);

    contador.textContent = unidades;
    total.textContent = mostrarPrecio(importe);
    resumen.hidden = unidades === 0;
    lista.innerHTML = unidades === 0 ? "<p>Tu carrito está vacío.</p>" : "";

    elegidos.forEach(producto => {
        const { id, nombre, imagen, precio } = producto;
        const cantidad = carrito[id];
        lista.innerHTML += `
            <div class="fila" data-id="${id}">
                <img src="${imagen}" alt="">
                <div>
                    <h3>${nombre}</h3>
                    <div class="cantidad">
                        <button data-accion="restar" aria-label="Restar una unidad" ${cantidad === 1 ? "disabled" : ""}>−</button>
                        <span>${cantidad}</span>
                        <button data-accion="sumar" aria-label="Sumar una unidad">+</button>
                    </div>
                </div>
                <div class="subtotal">
                    <strong>${mostrarPrecio(precio * cantidad)}</strong>
                    <button data-accion="quitar">Quitar</button>
                </div>
            </div>`;
    });
}

contenedorProductos.addEventListener("click", evento => {
    const id = Number(evento.target.dataset.id);
    const elegido = catalogo.find(producto => producto.id === id);
    if (!elegido) return;

    carrito[id] = (carrito[id] || 0) + 1;
    guardarCarrito();
    avisar("Agregaste " + elegido.nombre + " al carrito.");
});

lista.addEventListener("click", evento => {
    const accion = evento.target.dataset.accion;
    if (!accion) return;

    const id = evento.target.closest(".fila").dataset.id;
    if (accion === "sumar") {
        carrito[id]++;
    } else if (accion === "restar" && carrito[id] > 1) {
        carrito[id]--;
    } else if (accion === "quitar") {
        delete carrito[id];
    }
    guardarCarrito();
});

function vaciarCarrito() {
    carrito = {};
    guardarCarrito();
}

abrirCarrito.addEventListener("click", () => ventanaCarrito.showModal());
document.querySelector("#cerrar").addEventListener("click", () => ventanaCarrito.close());
document.querySelector("#vaciar").addEventListener("click", vaciarCarrito);

document.querySelector("#comprar").addEventListener("click", () => {
    document.querySelector("#mensaje-compra").textContent = "Total de tu pedido: " + total.textContent;
    ventanaCarrito.close();
    vaciarCarrito();
    comprobante.showModal();
});

document.querySelector("#volver").addEventListener("click", () => comprobante.close());

cargarProductos();
