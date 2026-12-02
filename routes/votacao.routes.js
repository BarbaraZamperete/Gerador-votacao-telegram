const { Router } = require("express");
const router = Router();

const {
  criarVotacao,
  editarVotacao,
  editarVotacaoForm,
  exibirVotacoes,
  criarVotacaoForm,
  excluirVotacao,
  ativar,
  desativar,
} = require("../controllers/votacao.controller");

const { isAuthenticated } = require("../helpers/auth");

router.get("/", isAuthenticated, exibirVotacoes);

router.get("/criar", isAuthenticated, criarVotacaoForm);
router.post("/criar", isAuthenticated, criarVotacao);

router.get("/editar/:id", isAuthenticated, editarVotacaoForm);
router.post("/editar/:id", isAuthenticated, editarVotacao);

router.post("/excluir/:id", isAuthenticated, excluirVotacao);

router.post("/ativar/:id", isAuthenticated, ativar);
router.post("/desativar/:id", isAuthenticated, desativar);

module.exports = router;
