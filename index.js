import {Usuario, UsuarioVIP} from "./usuario.js";
import {Producto, ProductoDigital} from "./producto.js";
import {formatoCO, calcularTotalCarrito} from "./utilidades.js";

// Usuarios
const usuario1 = new Usuario("Javier Gonzales", "javiergonza@gmail.com");
const usuario2 = new Usuario("Sebastian Benavides", "sebasbena@gmail.com", "administrador");
const usuarioVIP1 = new UsuarioVIP("Francisco Rodriguez", "franrodriguez@gmail.com", "Gold");

// Productos
const producto1 = new Producto("Jabon", 5000, "Higiene");
const producto2 = new Producto("Coca cola", 6000, "Bebidas");
const productoDigital1 = new ProductoDigital("Suscripcion Netflix 12 meses", 240000, "anual");
const productoDigital2 = new ProductoDigital("Curso JavaScript", 120000, "permanente");

// Desactivar un usuario
console.log(usuario1.desactivar() + "\n");

// Resumen de usuarios
console.log(usuario1.resumen() + "\n");
console.log(usuario2.resumen() + "\n");
console.log(usuarioVIP1.resumen() + "\n");
console.log(usuarioVIP1.beneficios() + "\n");

// Descuento a un producto físico
console.log(`Precio con descuento de ${producto1.nombre}: ${formatoCO.format(producto1.aplicarDescuento(20))}\n`);

// Tarjetas de productos
console.log(producto1.tarjeta() + "\n");
console.log(producto2.tarjeta() + "\n");
console.log(productoDigital1.tarjeta() + "\n");
console.log(productoDigital2.tarjeta() + "\n");

// Reto adicional
const carrito = [producto1, producto2, productoDigital1, productoDigital2];
console.log(`Total del carrito: ${formatoCO.format(calcularTotalCarrito(carrito))}`);

