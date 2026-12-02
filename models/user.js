const { Schema, model } = require('mongoose')
const bcrypt = require('bcryptjs')

const UserSchema = new Schema({
    login: String,
    senha: String,
}, {
    timestamps: false
})

UserSchema.pre('save', async function (next) {
    if (!this.isModified('senha')) return next()
    this.senha = await bcrypt.hash(this.senha, 10)
    next()
})

UserSchema.methods.matchPassword = function (senha) {
    return bcrypt.compare(senha, this.senha)
}

module.exports = model('User', UserSchema)
