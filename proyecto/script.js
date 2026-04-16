const productos = [
{ id: 1, nombre: "Laptop", precio: 12000, imagen: "img/laptop.webp" },
{ id: 2, nombre: "Mouse inalámbrico", precio: 350, imagen: "img/mouse.jpg" },
{ id: 3, nombre: "Teclado mecánico", precio: 850, imagen: "img/teclado.webp" },
{ id: 4, nombre: "Audífonos", precio: 550, imagen: "img/audifonos.jpg" },
{ id: 5, nombre: "Monitor 24''", precio: 3200, imagen: "img/monitor.jpg" }
];
let carrito = [];

const contenedor = document.getElementById("productos");

// Mostrar productos
productos.forEach(p => {
contenedor.innerHTML += `
<div class="col-md-4 mb-4">
<div class="card shadow-sm h-100">
<div class="card-body text-center">

<img src="${p.imagen}" class="img-fluid mb-3">

<h5>${p.nombre}</h5>
<p>$${p.precio}</p>

<button class="btn btn-primary" onclick="agregarAlCarrito(${p.id})">
Agregar al carrito
</button>

</div>
</div>
</div>
`;
});

// Agregar
function agregarAlCarrito(id) {
const producto = productos.find(p => p.id === id);
if (producto) {
carrito.push(producto);
actualizarCarrito();
}
}

// Eliminar
function eliminarDelCarrito(index) {
carrito.splice(index, 1);
actualizarCarrito();
}

// Actualizar carrito
function actualizarCarrito() {
const lista = document.getElementById("carrito");
lista.innerHTML = "";
let total = 0;

carrito.forEach((item, i) => {
total += item.precio;
lista.innerHTML += `
<li class="list-group-item d-flex justify-content-between align-items-center">
${item.nombre} - $${item.precio}
<button class="btn btn-danger btn-sm" onclick="eliminarDelCarrito(${i})">X</button>
</li>
`;
});

document.getElementById("total").innerText = total;
}

// Finalizar compra
function finalizarCompra() {
if (carrito.length === 0) {
alert("El carrito está vacío");
} else {
alert("¡Gracias por tu compra! Total: $" + document.getElementById("total").innerText);
carrito = [];
actualizarCarrito();
}
}