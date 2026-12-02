const { Schema, model } = require('mongoose')


const EleitoresSchema = new Schema({
    nome: String,
    numero: { type: String, unique: true },
}, {
    timestamps: false
})

module.exports = model('Eleitores', EleitoresSchema)