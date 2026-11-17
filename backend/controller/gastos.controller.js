const modelo = require ("../models/gastos.model")

class GastosController{

    static async ObtenerGatos (req,res){

        const datos = await modelo.ObtenerGatos()
        return res.json(

        )

    }

}

const prueba = GastosController