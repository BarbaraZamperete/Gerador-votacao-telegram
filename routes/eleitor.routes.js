const { Router } = require("express");
const router = Router();

const {
  adicionarEleitor,
  removerEleitor,
  listarEleitor,
} = require("../controllers/eleitor.controller");

const { isAuthenticated } = require("../helpers/auth");

router.get("/eleitores", isAuthenticated, listarEleitor);
router.post("/eleitores/adicionar", isAuthenticated, adicionarEleitor);
router.post("/eleitores/deletar/:id", isAuthenticated, removerEleitor);

module.exports = router;
