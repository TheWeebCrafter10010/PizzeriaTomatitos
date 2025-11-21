import { productos } from "./datos.js";

document.addEventListener("DOMContentLoaded", () => {
    const bodyId = document.body.id;

    if (bodyId === "menuPagina") {
        crearDivsMenu();
    }

    if (bodyId === "combosPagina") {
        crearDivsCombos();
    }
});

function crearDivsMenu(){
    let contenedorPizza = document.getElementById("pizzas");
    let contenedorBebidas = document.getElementById("bebidasDiv");
    let template = document.getElementById("moldeCartaPizza");

    productos.forEach(producto => {
        if(producto.tipo_prod == "COMBO"){
            return;
        }

            let clone = template.content.cloneNode(true);
            clone.querySelector("img").src = producto.img_prod;
            clone.querySelector("img").alt = producto.nombre_prod;
            clone.querySelector("h3").textContent = producto.nombre_prod;
            clone.querySelector("p").textContent = producto.descr_prod;
            clone.querySelector("span").textContent = "S/." + producto.precio_prod.toFixed(2)
            let boton = clone.querySelector("button");

            boton.addEventListener("click",()=>{
                agregarAlCarrito(producto);
            })


            if(producto.tipo_prod === "PIZZA"){
                contenedorPizza.appendChild(clone);
            }
            if(producto.tipo_prod === "BEBIDA"){
                contenedorBebidas.appendChild(clone);
            }

        });
}


function crearDivsCombos(){

    const contenedorCombos = document.getElementById("combosDiv"); // Asegúrate de tener un contenedor
    const plantilla = document.getElementById("templateComboCard");

    productos.forEach(producto => {
        if (producto.tipo_prod !== "COMBO") return;

        // Crear un clon nuevo por cada producto
        const clon = plantilla.content.cloneNode(true);

        // Imagen
        clon.querySelector(".combo-img").src = producto.img_prod;
        clon.querySelector(".combo-img").alt = producto.nombre_prod;

        // Información
        clon.querySelector(".tag").textContent = producto.tag || "";
        clon.querySelector(".combo-title").textContent = producto.nombre_prod;
        clon.querySelector(".combo-desc").textContent = producto.descr_prod;
        clon.querySelector(".combo-price span").textContent = "S/. " + producto.precio_prod.toFixed(2);

        // Botón de agregar al carrito
        const btnCarrito = clon.querySelector(".btn-carrito");
        btnCarrito.addEventListener("click", () => {
            agregarAlCarrito(producto);
        });

        // Agregar al contenedor
        contenedorCombos.appendChild(clon);
    });

}

