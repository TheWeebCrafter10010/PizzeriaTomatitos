const hoy = new Date().toISOString().split('T')[0];

let intentoGuardado = JSON.parse(localStorage.getItem('intentoPizza')) || null;

const prueba= {fecha: '2025-11-21', usado: false};
if (intentoGuardado && intentoGuardado.fecha === hoy && intentoGuardado.usado) {
    bloquearJuego();
}

function bloquearJuego() {
    document.querySelectorAll('.ingrediente').forEach(i => {
        i.setAttribute('draggable', false);
        i.style.opacity = "0.4";
        i.style.pointerEvents = "none";
    });
    
}


const pizzasPosibles = [
    {
        nombre: 'Peperoni',
        ingredientes: ['salsa', 'queso', 'pepperoni']
    },
    {
        nombre: 'Hawaiana Mozarella',
        ingredientes: ['salsa', 'queso', 'jamón', 'piña']
    },
    {
        nombre: 'Americana',
        ingredientes: ['salsa', 'queso', 'jamón']
    }
];

const pizzaDelDia = pizzasPosibles[Math.floor(Math.random() * pizzasPosibles.length)];
console.log('Pizza del día (debug):', pizzaDelDia.nombre, pizzaDelDia.ingredientes);

const pizzaBase = document.getElementById('pizza-base');
const ingredientes = document.querySelectorAll('.ingrediente');
const btnComprobar = document.getElementById('btn-comprobar');
const btnReiniciar = document.getElementById('btn-reiniciar');

const modal = document.getElementById('modal-resultado');
const cerrarModalBtn = document.getElementById('cerrar-modal');
const tituloResultado = document.getElementById('titulo-resultado');
const mensajeResultado = document.getElementById('mensaje-resultado');

let ingredientesSeleccionados = [];

ingredientes.forEach(ing => {
    ing.addEventListener('dragstart', (e) => {
        const nombre = e.target.dataset.ingrediente;
        e.dataTransfer.setData('text/plain', nombre);
    });
});

pizzaBase.addEventListener('dragover', (e) => {
    e.preventDefault();
    pizzaBase.classList.add('over');
});

pizzaBase.addEventListener('dragleave', () => {
    pizzaBase.classList.remove('over');
});

pizzaBase.addEventListener('drop', (e) => {
    e.preventDefault();
    pizzaBase.classList.remove('over');

    const ingrediente = e.dataTransfer.getData('text/plain');
    if (!ingrediente) return;

    agregarIngredienteAPizza(ingrediente);
});

function agregarIngredienteAPizza(ingrediente) {
    ingredientesSeleccionados.push(ingrediente);

    const span = document.createElement('span');
    span.classList.add('topping-en-pizza');
    span.textContent = ingrediente;

    const rect = pizzaBase.getBoundingClientRect();
    const x = Math.random() * (rect.width - 60) + 30;
    const y = Math.random() * (rect.height - 60) + 30;

    span.style.left = x + 'px';
    span.style.top = y + 'px';

    pizzaBase.appendChild(span);

    const ayuda = pizzaBase.querySelector('.texto-ayuda');
    if (ayuda) ayuda.style.display = 'none';
}

btnComprobar.addEventListener('click', () => {
    let intentado = JSON.parse(localStorage.getItem('intentoPizza')) || null;
    
    if(intentado!=null){
        mostrarModal(
        '⏳ Solo 1 intento por día',
        'Ya usaste tu intento de hoy. ¡Vuelve mañana para jugar otra vez! 🍕✨'
        );
        return;
    }    
    if (ingredientesSeleccionados.length === 0) {
        mostrarModal('Ups…', 'Primero agrega algunos ingredientes a tu pizza 🍕');
        return;
    }

    localStorage.setItem('intentoPizza', JSON.stringify({
        fecha: hoy,
        usado: true
    }));
    
    intentado = JSON.parse(localStorage.getItem('intentoPizza')) || null;
    console.log(intentado);

    if (esPizzaCorrecta()) {
        console.log("Ganaste")
        mostrarModal(
        '🎉 ¡Acertaste!',
        `Has creado la Pizza del Día: ${pizzaDelDia.nombre}. ¡Tienes tu descuento especial de hoy! 😍`
        );
    } else {
        console.log("fallaste")
        mostrarModal(
        '❌ No acertaste',
        'Esta no es la Pizza del Día. ¡Vuelve mañana para intentarlo otra vez! 🍕'
        );
}

    // Bloquear después del intento
    bloquearJuego();

});

function esPizzaCorrecta() {
    const seleccion = [...ingredientesSeleccionados].sort();
    const objetivo = [...pizzaDelDia.ingredientes].sort();

    if (seleccion.length !== objetivo.length) return false;

    for (let i = 0; i < objetivo.length; i++) {
        if (seleccion[i] !== objetivo[i]) return false;
    }
    return true;
}

btnReiniciar.addEventListener('click', () => {
    ingredientesSeleccionados = [];

    const toppings = pizzaBase.querySelectorAll('.topping-en-pizza');
    toppings.forEach(t => t.remove());

    const ayuda = pizzaBase.querySelector('.texto-ayuda');
    if (ayuda) ayuda.style.display = 'block';
});

function mostrarModal(titulo, mensaje) {
    tituloResultado.textContent = titulo;
    mensajeResultado.textContent = mensaje;
    modal.style.display = 'block';
}

cerrarModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});
