let ingredientes =[];

function guardar(pedido){
    pedidos.push(pedido);
}

const obtenerIngredientes =() =>{
    return ingredientes;
}

module.exports = {
    guardar,
    obtenerIngredientes
}