const express = require ("express")
const router = express.Router()
const controlador = require ("../controller/gats.controller")}

router.get("/gastos", controlador.ObtenerGatos)

module.exports = router