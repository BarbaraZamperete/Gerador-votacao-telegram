const authCtrl = {}

const passport = require('passport');

authCtrl.logarForm = async (req, res) => {
    res.render('auth/login');
}
authCtrl.logar = passport.authenticate('local', {
    failureRedirect: '/login',
    successRedirect: '/',
    failureFlash: true
})

authCtrl.deslogar = async (req, res) => {
    req.logout(function (err) {
        if (err) {
            return next(err);
        }
        res.redirect('/login')
    });
}


module.exports = authCtrl
