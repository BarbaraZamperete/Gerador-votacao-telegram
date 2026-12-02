const eleitorCtrl = {}

const Eleitor = require('../models/eleitor')

eleitorCtrl.listarEleitor = async (req, res) => {
    const allEleitores = await Eleitor.find()
    res.render('eleitores/index', {allEleitores});
}

eleitorCtrl.adicionarEleitor = async (req, res) => {
    const { nome, numero } = req.body

    const jaExiste = await Eleitor.findOne({ numero })
    if (jaExiste) {
        req.flash('error_msg', `Já existe um eleitor cadastrado com o número ${numero}`)
        return res.redirect('/eleitores')
    }

    const newEleitor = new Eleitor({nome: nome, numero: numero})
    await newEleitor.save()
    res.redirect('/eleitores')
}

eleitorCtrl.removerEleitor = async (req, res) => {
    console.log(req.params.id)
    await Eleitor.findByIdAndDelete(req.params.id)
    res.redirect('/eleitores')
}

module.exports = eleitorCtrl