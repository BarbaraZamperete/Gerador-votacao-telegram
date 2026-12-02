const { Router } = require("express");
const router = Router();

router.use(require("./auth.routes"));
router.use(require("./votacao.routes"));
router.use(require("./eleitor.routes"));
router.use(require("./api.routes"));

module.exports = router;
