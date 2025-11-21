    const contenedorCarrito = document.getElementById("carritoContenedor")

function mostrarCarrito(){
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    let plantilla = document.getElementById("plantillaItem")

    let totalGeneral = Number(localStorage.getItem("totalCarrito")) || 0;
    let total = 0;
    carrito.forEach(producto => {
        console.log("llego aqui :D")
        let clon = plantilla.content.cloneNode(true);
     

        clon.querySelector("img").src = producto.img_prod;
        clon.querySelector("img").alt = producto.nombre_prod;
        clon.querySelector("h2").textContent = producto.nombre_prod;
        clon.querySelector("p").textContent = producto.descr_prod;

        console.log(producto.cant_compra)
        let input = clon.querySelector("input")
        input.value = producto.cant_compra;
        input.addEventListener("change",(evento)=>{
            calcularTotalDetalle(evento);
        })

        let spans = clon.querySelectorAll("span");
        spans[0].textContent = "S/." + producto.precio_prod.toFixed(2);
        spans[1].textContent ="S/." + producto.precio_total.toFixed(2);
        clon.querySelector(".item-carrito").id = producto.id_elemento;   
        contenedorCarrito.append(clon);
        total+=producto.precio_total;

    });

    let divTotal = document.getElementById("total-carrito")
    let span = divTotal.querySelector("span")
    span.textContent = total.toFixed(2);
    localStorage.setItem("totalCarrito", JSON.stringify(total));

}

function vaciarCarrito() {
    localStorage.removeItem("carrito");
    let itemsContenedor = contenedorCarrito.querySelectorAll(".item-carrito")
    itemsContenedor.forEach(item =>item.remove())
    mostrarCarrito();
    actualizarContadorCarrito();
}

document.addEventListener("DOMContentLoaded",()=>{
   mostrarCarrito();
})

function calcularTotalDetalle(inputCantidad){

    let cantidad = Number(inputCantidad.target.value);
    cantidad =  Math.max(1, Number(cantidad));
    inputCantidad.target.value = cantidad;

    let contenedor = inputCantidad.target.closest(".item-carrito");;

    let idContenedor = Number(contenedor.id);

    let carrito = JSON.parse(localStorage.getItem("carrito"));

    let detalleCarrito = carrito.find(p=>p.id_elemento===idContenedor)

    let precioAntiguo = detalleCarrito.precio_total;
    detalleCarrito.precio_total = cantidad * detalleCarrito.precio_prod;
    detalleCarrito.cant_compra = cantidad;

    localStorage.setItem("carrito", JSON.stringify(carrito));

    let span=contenedor.querySelectorAll("span");
    span[1].textContent = "S/." + detalleCarrito.precio_total.toFixed(2);

    reCalcularTotalCompra(precioAntiguo,detalleCarrito.precio_total);

}

function reCalcularTotalCompra(precioAntiguo,precioActual){
    let totalGeneral = Number(localStorage.getItem("totalCarrito")) || 0;
    
    totalGeneral = totalGeneral - precioAntiguo + precioActual;
    
    let divTotal = document.getElementById("total-carrito")
    let span = divTotal.querySelector("span")
    span.textContent = totalGeneral.toFixed(2);

    localStorage.setItem("totalCarrito", JSON.stringify(totalGeneral));
}

function comprarCarrito(){
    let carritoActual = JSON.parse(localStorage.getItem("carrito")) || [];
    if(carritoActual.length==0){
        alert("No hay productos que comprar")
        return;
    }
    alert("Simulacion de compra, Compra Realizada!")
    vaciarCarrito();
}


