const app = require('./server');
require('./config/db')
const PORT = app.get('port')

const User = require('./models/user')

async function seedAdmin() {
    const login = process.env.ADMIN_LOGIN || 'admin'
    const exists = await User.findOne({ login })
    if (exists) return
    await User.create({ login, senha: process.env.ADMIN_PASSWORD || '123' })
    console.log(`Usuário admin "${login}" criado`)
}
seedAdmin()

app.listen(PORT, () => {
    console.log(`Server on port:${PORT}\nhttp://localhost:${PORT}`);
})
