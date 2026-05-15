const express = require('express')

const listaPedido = require('./src/routes/pedidoRoutes');

const app = express();
const PORT=3000;

app.use(express.urlencoded({extended:true}))
app.use(express.static('public'))

app.use('/Pedidos',listaPedido)

app.listen(PORT,()=>{
    console.log("servidor corriendo")
})