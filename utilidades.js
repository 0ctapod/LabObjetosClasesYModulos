const formatoCO = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP"
});

function calcularTotalCarrito(productos) {
    let total = 0;

    for (const producto of productos) {
        total += producto.calcularTotal();
    }

    return total;
}

export {formatoCO, calcularTotalCarrito};