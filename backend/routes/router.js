const express = require("express")
const router = express.Router()
const controlador = require("../controller/gastos.controller")
const controlador2 = require("../controller/categorias.controller")

router.get("/gastos", controlador.ObtenerGastos)
router.get("/categorias", controlador2.ObtenerCategorias)
router.post("/gastos", controlador.CrearGastos)
module.exports = router

