const { Router } = require("express");
const router = Router();

const { logarForm, logar, deslogar } = require("../controllers/auth.controller");
const { isAuthenticated } = require("../helpers/auth");

router.get("/login", logarForm);
router.post("/login", logar);
router.get("/logout", isAuthenticated, deslogar);

module.exports = router;
