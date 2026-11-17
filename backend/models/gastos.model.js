const database = require ("../db/Conexion_")

class GatosModel{

    static async ObtenerGatos(){

        const resultado = await database.query("SELECT * FROM transacciones")
        console.log(resultado)
        return resultado

    }

}


prueba.ObtenerGatos()