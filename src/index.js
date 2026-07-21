import { client } from "./config/database.js"

const main = async () => {
    try {
        console.log("Intentando conectar DB Postgres");
        
        await client.connect();

        console.log("Conexión establecida");
        
        const result = await client.query("SELECT NOW() AS fecha_servidor");
        console.log("Fecha Servidor:", result.rows[0].fecha_servidor);
        
        
    } catch (err) {
        console.error("no se pudo conectar");
        console.error(err);
        
    } finally {
        await client.end();
        console.log("Conexión cerrada");
        
    }

}