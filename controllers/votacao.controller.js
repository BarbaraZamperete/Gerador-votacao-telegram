const votacaoCtrl = {}

const Votacao = require('../models/votacao');


votacaoCtrl.exibirVotacoes = async (req, res) => {
    const allVotacoes = await Votacao.find()
    res.render('votacoes/index', { allVotacoes });
}

votacaoCtrl.criarVotacaoForm = async (req, res) => {
    res.render('votacoes/form');
}

votacaoCtrl.criarVotacao = async (req, res) => {
    const { titulo, descricao, duracao,question,isAnonima,permiteMultResp,options1,options2 } = req.body;
    //Formatação da data
    let date_ob = new Date();
    let day = ("0" + date_ob.getDate()).slice(-2)
    let month = ("0" + (date_ob.getMonth() + 1)).slice(-2);
    let year = date_ob.getFullYear();
    let fullDate = day + "/" + month + "/" + year

    const newVotacao = new Votacao({
        titulo: titulo,
        descricao: descricao,
        duracao: duracao,
        isAnonima:isAnonima,
        permiteMultResp:permiteMultResp,
        opcoes:[options1,options2],
        question:question,
        data: fullDate,
        status: false,
        sim: 0,
        nao: 0,
        total: 0
    })
    await newVotacao.save()
    console.log(req.body)
    console.log(newVotacao)
    res.redirect('/')
}

votacaoCtrl.editarVotacaoForm = async (req, res) => {
    console.log("Buscar no banco a votacao com o id: ", req.params.id)
    const votacaoEditable = await Votacao.findById(req.params.id)
    res.render('votacoes/editar', { votacaoEditable });
}
votacaoCtrl.editarVotacao = async (req, res) => {
    const id = req.params.id
    const { titulo, descricao, question,options1,options2,status,isAnonima,permiteMultResp, duracao} = req.body
    const votacaoEdited = await Votacao.findByIdAndUpdate(id,{
        titulo: titulo,
        descricao: descricao,
        question : question,
        opcoes : [options1,options2],
        status:status,
        isAnonima:isAnonima,
        permiteMultResp:permiteMultResp,
        duracao: duracao })

    res.redirect('/')
}

votacaoCtrl.excluirVotacao = async (req, res) => {

    await Votacao.findByIdAndDelete(req.params.id)
    
    res.redirect('/')
}

votacaoCtrl.ativar = async (req, res) => {
    // O Telegram não permite reabrir uma poll já encerrada: toda ativação
    // (primeira vez ou reativação) manda o bot enviar uma poll nova e zera a contagem.
    await Votacao.findByIdAndUpdate(req.params.id, {
        status: true,
        is_send: false,
        respostas: [0, 0],
        sim: 0,
        nao: 0,
        total: 0,
    })
    res.redirect('/')
}

votacaoCtrl.desativar = async (req, res) => {
    await Votacao.findByIdAndUpdate(req.params.id, {status: false})
    res.redirect('/')
}

module.exports = votacaoCtrl