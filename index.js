import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'

const app = express()
app.use(express.json())
app.use(cors())

mongoose.connect('mongodb+srv://nailtonsdelima:EfCIJpxqPDOz961k@cluster0.2mnncuy.mongodb.net/Usuarios?appName=Cluster0')
.then( () => console.log("Conecatado ao banco de dados mongo") )
.catch( (error) => console.log("Erro ao se conectar ao banco de dados mongo" + error) )

const usuarioSchema = new mongoose.Schema({
    nome: { type: String, required : true},
    email: { type: String, required : true, unique: true },
    idade: { type: String, required : true },
}, {timestamps: true} )
// O id é criando automaticamente

const Usuario = mongoose.model('Usuario', usuarioSchema)

// Listar usuario
app.get('/usuarios', async (req, res) => {
    const usuarios = await Usuario.find()
    res.json(usuarios)
})

// Criar usuarios
app.post('/usuarios', async (req, res) => {
    const novoUsuario = await Usuario.create(req.body)
    res.json(novoUsuario)
})

// Editar usuarios
app.put('/usuarios', (res, req) => {

})

// Deletar usuarios
app.delete('usuarios/:id', (res, req) => {

})

app.listen(3000, () => {
    console.log("Deu tudo certo!!!")
})