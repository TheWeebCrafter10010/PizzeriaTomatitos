
function agregarAlCarrito(producto) {
    let idUnico = Number(localStorage.getItem("idUnico")) || 1;
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    let existe = carrito.some(item => item.id_prod == producto.id_prod)

    if(existe){
        alert("El producto ya existe en el carrito");
        return;
    }

    carrito.push({
        "id_elemento": idUnico,
        "id_prod": producto.id_prod,
        "nombre_prod": producto.nombre_prod,
        "descr_prod": producto.descr_prod,
        "precio_prod": producto.precio_prod,
        "img_prod": producto.img_prod,
        "tipo_prod": producto.tipo_prod,
        "cant_compra": 1,//por defecto
        "precio_total": producto.precio_prod
    });

    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContadorCarrito();

    alert("Producto agregado al carrito");
    console.log(carrito);
    idUnico++;
    localStorage.setItem("idUnico", idUnico);
}

function actualizarContadorCarrito() {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    let contador = document.getElementById("contador-carrito");

    if (contador) {
        contador.textContent = carrito.length;
    }
}
document.addEventListener("DOMContentLoaded", actualizarContadorCarrito);
