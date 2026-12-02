const { Router } = require("express");
const router = Router();

const Eleitor = require("../models/eleitor");
const Votacao = require("../models/votacao");
const { isApiAuthenticated } = require("../helpers/auth");

// Rotas consumidas pelo bot do Telegram
router.use(isApiAuthenticated);

router.get("/poll", async (req, res) => {
  const allVotacoes = await Votacao.find();
  res.status(200).send(allVotacoes);
});

router.get("/usuarios", async (req, res) => {
  const data = await Eleitor.find();
  const users = [];
  data.map((x) => {
    users.push(x.nome);
  });
  res.status(200).send({ users: users });
});

router.post("/resultados/:id", async (req, res) => {
  const id = req.params.id;

  const votacao = await Votacao.findById(id);
  if (!votacao) {
    return res.status(404).send({ error: "Votação não encontrada" });
  }

  const respostas = votacao.respostas || [];
  const simCount = respostas[0] || 0;
  const naoCount = respostas[1] || 0;
  const totalCount = respostas.reduce((acc, qtd) => acc + qtd, 0);

  const updatedVotacao = await Votacao.findByIdAndUpdate(
    id,
    { sim: simCount, nao: naoCount, total: totalCount },
    { new: true }
  );
  res.status(200).send({ updatedVotacao });
});

module.exports = router;
