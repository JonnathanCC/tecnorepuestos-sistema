const express = require("express");
const router = express.Router();
const controller = require("../controllers/compras.controller");

router.post("/", controller.registrarCompra);
router.get("/", controller.listarCompras);

module.exports = router;
