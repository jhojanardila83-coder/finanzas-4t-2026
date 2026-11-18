const modelo = require("../models/categoria.model")

class CategoriasController{

    static async ObtenerCategorias (req,res){

        const datos = await modelo.ObtenerCategorias()
        return res.json(
            datos
        )

    }
    

}

module.exports = CategoriasController