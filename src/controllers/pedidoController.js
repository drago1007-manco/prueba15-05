const {Route} = require('express');
const pedidoModel = require('../models/pedidoModel');

function registrarPizza(req,res){
    const {nombreCliente,tamaño,jamon,quesoextra,champiñones,aceituna,cebolla,pimenton,tocino} = req.body;
    const checks = document.querySelectorAll('input[type="checkbox"]')
    const checkstring = document.querySelectorAll('string[type="checkbox"]')
    const tamañop = parseFloat(tamaño);

    if (tamaño == 1) tamaño ="Pizza pequeña" ;
    if (tamaño == 2) tamaño ="Pizza mediana" ;
    if (tamaño == 3) tamaño ="Pizza grande" ;
    
    if(checks >3) conteoingredientes = checks-3;
    if(checks <=3) conteoingredientes = 0;

    const nuevapizza = {
        nombreCliente,
        tamaño,
        
        

    }
}
function listarPizza(req,res)
{
    const notas = pedidoModel.obtenerIngredientes();

    const filas = notas.map(n=>`
        <tr>
            <td>${n.nombreCliente}</td>
            <td>${n.tamaño}</td>
            <td>${n.estado}</td>
            <
            
        </tr>        
        `).join('');
        res.send(`
            <h1>lista de notas</h1>
            
            ${notas.length === 0
                ?'<p> no hay notas </p>'
                :`
                <table>
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Promedio</th>
                            <th>Estado</th>
                        </tr>
                    </thead>
                    <tbody>
                    ${filas}
                </tbody>
                </table>
                
                `
                


            }
            `)
}
module.exports = {registrarPizza,listarPizza};
