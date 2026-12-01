const database = require("../db/Conexion_")

class GastosModel{

    static async ObtenerGastos(){

        const [resultado] = await database.query("SELECT * FROM gastos")
        console.log(resultado)
        //[datos][metadatos]
        return resultado

    }




   static async ObtenerGastos(){

        const [resultado] = await database.query("SELECT * FROM gastos")
        console.log(resultado)
        //[datos][metadatos]
        return resultado

    }


}





module.exports = GastosModel