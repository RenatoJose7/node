const express = require("express")
const app = express()
//localhost:3000
app.listen(3000, function(){
    console.log("Servidor rodando na porta 3000")
})

app.get("/", function(req, res){
    res.send("Servidor Funcionado")
})
app.listen(3000, function(){
    console.log("Servidor rodando na porta 3000")
})