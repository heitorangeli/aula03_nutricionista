const express = require("express")
const dados = require("./dados.json")

const mostrarDados = (req, res) => {
    calcularImc()
    res.send(dados)
}

const novoPaciente = (req, res) => {
    if(req.body){
        res.send("Paciente cadastrado")
        dados.push(req.body)
    }else{
        res.send("Erro ao cadastrar paciente")
    }
    }

    const calcularImc = () => {
        dados.forEach(d=>{
            d.imc = d.peso / (((d.altura)/100) * ((d.altura)/100))
        })
    }

const app = express()
app.use(express.urlencoded({extended:true}))
const porta = 3000

app.post("/", novoPaciente)
app.get("/", mostrarDados)

app.listen(porta, () => {
    console.log(`Paciente: http://127.0.0.1:5500/cliente/`)
    console.log(`Servidor: http://127.0.0.1:${porta}`)})