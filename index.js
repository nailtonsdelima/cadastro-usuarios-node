import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'

const app = express()
app.use(express.json())
app.use(cors())

if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI não foi definida')
}

mongoose.connect(process.env.MONGODB_URI)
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
// app.put('/usuarios/:id', (req, res) => {
//     const editarUsuario = await Usuario.findByIdAndUpdate($id, {$set: req.body})
//     res.json(editarUsuario)
// })
app.put('/usuarios/:id', async (req, res) => {
    try {
        const editarUsuario = await Usuario.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true }
        )

        if (!editarUsuario) {
            return res.status(404).json({
                mensagem: 'Usuário não encontrado'
            })
        }

        res.json(editarUsuario)

    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao editar usuário',
            mensagem: error.message
        })
    }
})

// Deletar usuarios
app.delete('/usuarios/:id', async (req, res) => {
    try {
        const usuario = await Usuario.findByIdAndDelete(req.params.id)

        if (!usuario) {
            return res.status(404).json({
                mensagem: 'Usuário não encontrado'
            })
        }

        res.json({
            mensagem: 'Usuário excluído com sucesso'
        })

    } catch (error) {
        res.status(500).json({
            erro: 'Erro ao excluir usuário',
            mensagem: error.message
        })
    }
})

app.listen(3000, () => {
    console.log("Deu tudo certo!!!")
})