// ==========================================
// KICKVERSE - CATÁLOGO 2.0
// ==========================================

const buscador = document.getElementById("buscador");
const contenedorProductos =
    document.getElementById("catalogo-productos");

const mensajeSinResultados =
    document.getElementById("sin-resultados");

const botonesMarca =
    document.querySelectorAll("[data-marca]");

const botonesCategoria =
    document.querySelectorAll("[data-categoria]");

let marcaSeleccionada = "todos";
let categoriaSeleccionada = "todos";


// ==========================================
// MOSTRAR PRODUCTOS
// ==========================================

function mostrarProductos() {

    const textoBuscado =
        buscador.value.toLowerCase().trim();

    const productosFiltrados =
        productos.filter(function (producto) {

            const nombre =
                producto.nombre.toLowerCase();

            const marca =
                producto.marca.toLowerCase();

            const color =
                producto.color.toLowerCase();

            const descripcion =
                producto.descripcion.toLowerCase();

            const coincideBusqueda =
                nombre.includes(textoBuscado) ||
                marca.includes(textoBuscado) ||
                color.includes(textoBuscado) ||
                descripcion.includes(textoBuscado);

            const coincideMarca =
                marcaSeleccionada === "todos" ||
                producto.marcaFiltro === marcaSeleccionada;

            const coincideCategoria =
                categoriaSeleccionada === "todos" ||
                producto.categoria === categoriaSeleccionada;

            return (
                coincideBusqueda &&
                coincideMarca &&
                coincideCategoria
            );
        });


    contenedorProductos.innerHTML = "";


    if (productosFiltrados.length === 0) {

        mensajeSinResultados.style.display = "block";
        return;

    }

    mensajeSinResultados.style.display = "none";


    productosFiltrados.forEach(function (producto) {

        const tarjeta =
            document.createElement("article");

        tarjeta.classList.add("producto");


        tarjeta.innerHTML = `
            <div class="contenedor-imagen">

                <span class="estado">
                    ${producto.estado}
                </span>

                <span class="etiqueta-nuevo">
                    Nuevo
                </span>

                <img
                    src="${producto.imagen}"
                    alt="${producto.nombre}"
                    loading="lazy"
                >

            </div>

            <div class="informacion-producto">

                <p class="marca">
                    ${producto.marca}
                </p>

                <h3>
                    ${producto.nombre}
                </h3>

                <p class="descripcion">
                    ${producto.descripcion}
                </p>

                <div class="detalles-producto">

                    <p>
                        <strong>Color:</strong>
                        ${producto.color}
                    </p>

                    <p>
                        <strong>Tallas:</strong>
                        ${producto.tallas}
                    </p>

                </div>

                <p class="precio">
                    ${producto.precio}
                </p>

                <button
                    type="button"
                    class="boton-consultar"
                >
                    Consultar por WhatsApp
                </button>

            </div>
        `;


        const botonConsultar =
            tarjeta.querySelector(".boton-consultar");

        botonConsultar.addEventListener(
            "click",
            function () {

                abrirWhatsApp(producto);

            }
        );


        contenedorProductos.appendChild(tarjeta);

    });

}


// ==========================================
// WHATSAPP
// ==========================================

function abrirWhatsApp(producto) {

    const numeroWhatsApp = "50687133883";

    const enlaceImagen =
        new URL(
            producto.imagen,
            window.location.href
        ).href;

    const mensaje =
        `Hola.

Vi este producto en KickVerse y me interesa:

Modelo: ${producto.nombre}
Marca: ${producto.marca}
Color: ${producto.color}
Tallas disponibles: ${producto.tallas}
Precio: ${producto.precio}

Fotografía:
${enlaceImagen}

¿Está disponible?`;

    const enlaceWhatsApp =
        `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

    window.open(
        enlaceWhatsApp,
        "_blank",
        "noopener,noreferrer"
    );

}


// ==========================================
// BUSCADOR
// ==========================================

buscador.addEventListener(
    "input",
    mostrarProductos
);


// ==========================================
// FILTROS POR MARCA
// ==========================================

botonesMarca.forEach(function (boton) {

    boton.addEventListener(
        "click",
        function () {

            marcaSeleccionada =
                boton.dataset.marca.toLowerCase();

            botonesMarca.forEach(
                function (otroBoton) {

                    otroBoton.classList.remove("activo");

                }
            );

            boton.classList.add("activo");

            mostrarProductos();

        }
    );

});


// ==========================================
// FILTROS POR CATEGORÍA
// ==========================================

botonesCategoria.forEach(function (boton) {

    boton.addEventListener(
        "click",
        function () {

            categoriaSeleccionada =
                boton.dataset.categoria.toLowerCase();

            botonesCategoria.forEach(
                function (otroBoton) {

                    otroBoton.classList.remove("activo");

                }
            );

            boton.classList.add("activo");

            mostrarProductos();

        }
    );

});


// ==========================================
// INICIAR CATÁLOGO
// ==========================================

mostrarProductos();