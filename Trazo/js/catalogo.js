const contenedorProductos = document.querySelector("#productos");
const filtros = document.querySelectorAll("#filtros button");
const estado = document.querySelector("#estado");
const reintentar = document.querySelector("#reintentar");
let catalogo = [];

function mostrarPrecio(precio) {
    return "$ " + precio.toLocaleString("es-AR");
}

function mostrarProductos(productos) {
    contenedorProductos.innerHTML = productos.map(producto => {
        const { id, nombre, imagen, precio } = producto;
        return `
            <article class="producto">
                <img src="${imagen}" alt="${nombre}">
                <div class="detalle">
                    <h3>${nombre}</h3>
                    <div class="barra">
                        <strong>${mostrarPrecio(precio)}</strong>
                        <button data-id="${id}" aria-label="Agregar ${nombre} al carrito">+</button>
                    </div>
                </div>
            </article>`;
    }).join("");
}

function filtrarProductos() {
    const categoria = document.querySelector("#filtros [aria-pressed='true']").textContent;
    const resultado = categoria === "Todos"
        ? catalogo
        : catalogo.filter(producto => producto.categoria === categoria);

    mostrarProductos(resultado);
}

filtros.forEach(boton => {
    boton.addEventListener("click", () => {
        filtros.forEach(filtro => filtro.setAttribute("aria-pressed", "false"));
        boton.setAttribute("aria-pressed", "true");
        filtrarProductos();
    });
});

async function cargarProductos() {
    estado.textContent = "Cargando productos…";
    reintentar.hidden = true;
    try {
        const respuesta = await fetch("./data/productos.json");
        if (!respuesta.ok) {
            throw new Error("Error al cargar el catálogo");
        }

        const productos = await respuesta.json();
        if (!Array.isArray(productos) || productos.length === 0) {
            throw new Error("El catálogo está vacío");
        }

        catalogo = productos;
        recuperarCarrito();
        actualizarCarrito();
        abrirCarrito.disabled = false;
        filtrarProductos();
        estado.textContent = "";
    } catch (error) {
        estado.textContent = "No pudimos cargar los productos. Volvé a intentarlo.";
    } finally {
        reintentar.hidden = catalogo.length > 0;
    }
}

reintentar.addEventListener("click", cargarProductos);
