/* ===========================
   CARGAR MENÚ Y FOOTER
=========================== */
async function cargarMenu() {
    const contenedor = document.getElementById("menu-container");
    if (!contenedor) return;
    
    const estaEnPage = window.location.pathname.includes("/page/");
    const rutaMenu = estaEnPage ? "../menu.html" : "menu.html";
    
    try {
        const respuesta = await fetch(rutaMenu);
        if (respuesta.ok) {
            contenedor.innerHTML = await respuesta.text();
        }
    } catch (error) {
        console.error("Error cargando menú:", error);
        contenedor.innerHTML = "<p>Error cargando menú</p>";
    }
}

async function cargarFooter() {
    const contenedor = document.getElementById("footer-container");
    if (!contenedor) return;
    
    const estaEnPage = window.location.pathname.includes("/page/");
    const rutaFooter = estaEnPage ? "../footer.html" : "footer.html";
    
    try {
        const respuesta = await fetch(rutaFooter);
        if (respuesta.ok) {
            contenedor.innerHTML = await respuesta.text();
        }
    } catch (error) {
        console.error("Error cargando footer:", error);
        contenedor.innerHTML = "<p>Error cargando footer</p>";
    }
}

/* ===========================
   FUNCIONALIDAD DEL CARRITO
=========================== */
let carrito = [];

function agregarAlCarrito(libro, precio) {
    carrito.push({ 
        libro: libro, 
        precio: precio,
        id: Date.now() 
    });
    actualizarCarrito();
    
    // Mostrar notificación
    mostrarNotificacion(`"${libro}" agregado al carrito!`);
}

function actualizarCarrito() {
    const contador = document.querySelector('.contador-carrito');
    if (contador) {
        contador.textContent = carrito.length;
        contador.style.display = carrito.length > 0 ? 'flex' : 'none';
    }
}

function mostrarNotificacion(mensaje) {
    // Crear notificación
    const notificacion = document.createElement('div');
    notificacion.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #d2b48c;
        color: #654321;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1001;
        font-weight: bold;
        border: 2px solid #b8860b;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notificacion.textContent = mensaje;
    document.body.appendChild(notificacion);
    
    // Animación de entrada
    setTimeout(() => notificacion.style.transform = 'translateX(0)', 100);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notificacion.style.transform = 'translateX(100%)';
        setTimeout(() => notificacion.remove(), 300);
    }, 3000);
}

function inicializarBotonesComprar() {
    const botones = document.querySelectorAll('.btn-comprar');
    botones.forEach(boton => {
        boton.addEventListener('click', function() {
            const libroCard = this.closest('.libro-card');
            const titulo = libroCard.querySelector('h3').textContent;
            const precioTexto = libroCard.querySelector('.precio').textContent;
            const precio = parseInt(precioTexto.replace('$', '').replace('.', ''));
            
            agregarAlCarrito(titulo, precio);
        });
    });
}

function inicializarCategorias() {
    const categorias = document.querySelectorAll('.categoria-btn');
    categorias.forEach(cat => {
        cat.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remover active de todos
            categorias.forEach(c => c.classList.remove('active'));
            // Agregar active al clickeado
            this.classList.add('active');
            
            const categoria = this.textContent;
            mostrarNotificacion(`Filtrando por: ${categoria}`);
        });
    });
}

function inicializarCarrito() {
    const carritoBtn = document.getElementById('carritoBtn');
    if (carritoBtn) {
        carritoBtn.addEventListener('click', function() {
            if (carrito.length === 0) {
                mostrarNotificacion('El carrito está vacío');
            } else {
                const total = carrito.reduce((sum, item) => sum + item.precio, 0);
                mostrarNotificacion(`Carrito: ${carrito.length} items - Total: $${total.toLocaleString()}`);
            }
        });
    }
}

/* ===========================
   INICIALIZACIÓN
=========================== */
document.addEventListener('DOMContentLoaded', function() {
    cargarMenu();
    cargarFooter();
    inicializarBotonesComprar();
    inicializarCategorias();
    inicializarCarrito();
    actualizarCarrito();
});

/* ===========================
   FUNCIONES PARA OTRAS PÁGINAS
=========================== */
function guardarLibro(event) {
    event.preventDefault();
    const titulo = document.getElementById("titulo").value;
    const autor = document.getElementById("autor").value;
    const precio = document.getElementById("precio").value;
    const genero = document.getElementById("genero").value;
    
    alert(`📚 Libro guardado exitosamente:\n\nTítulo: ${titulo}\nAutor: ${autor}\nPrecio: $${precio}\nGénero: ${genero}`);
    event.target.reset();
}

function enviarMensaje(event) {
    event.preventDefault();
    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const mensaje = document.getElementById("mensaje").value;
    
    alert(`✉️ Mensaje enviado:\n\nNombre: ${nombre}\nCorreo: ${correo}\nMensaje: ${mensaje}\n\n¡Gracias por contactarnos!`);
    event.target.reset();
}