const helpers = {}

helpers.isAuthenticated = (req, res, next) => {
    if(req.isAuthenticated()) {
        return next()
    }

    // req.flash('error_msg', 'Não Autorizado')
    console.log('não autorizado')
    res.redirect('/login')
}

// Usado pelas rotas que o bot do Telegram consome via HTTP (não tem sessão de navegador)
helpers.isApiAuthenticated = (req, res, next) => {
    const apiKey = req.header('x-api-key')
    if (apiKey && apiKey === process.env.BOT_API_KEY) {
        return next()
    }
    res.status(401).send({ error: 'Não autorizado' })
}

module.exports = helpers