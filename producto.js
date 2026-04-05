import {formatoCO} from "./utilidades.js";

class Producto {
    constructor(nombre, precio, categoria) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
    }

    calcularTotal() {
        return this.precio * 1.19;
    }

    aplicarDescuento(porcentaje) {
        return this.precio * (1 - porcentaje/100);
    }

    resumen() {
        return `Nombre: ${this.nombre} | Categoria: ${this.categoria} | Precio base: ${formatoCO.format(this.precio)}`;
    }

    tarjeta() {
        return `Nombre: ${this.nombre}\nCategoria: ${this.categoria}\nPrecio a pagar: ${formatoCO.format(this.calcularTotal())}`;
    }
}

class ProductoDigital extends Producto {
    constructor(nombre, precio, licencia) {
        super(nombre, precio, "digital");
        this.licencia = licencia;
    }

    calcularTotal() {
        return this.precio;
    }

    tarjeta() {
        return `${super.tarjeta()}\nLicencia: ${this.licencia}`;
    }
}

export {Producto, ProductoDigital}