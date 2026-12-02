const database = require("../db/Conexion_")

class CategoriasModel{

    static async ObtenerCategorias(){

        const [resultado] = await database.query("SELECT * FROM categorias")
        console.log(resultado)
        //[datos][metadatos]
        return resultado

    }

}
sta


module.exports = CategoriasModel