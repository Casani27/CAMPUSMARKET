require('dotenv').config();
const { Client } = require('pg');

async function revertDaniela() {
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
    });

    try {
        await client.connect();
        await client.query("UPDATE usuario SET \"Rol\" = 'Vendedor' WHERE \"Email\" = 'daniela@gmail.com'");
        console.log("Daniela revertida a Vendedor exitosamente.");
    } catch (err) {
        console.error('Error:', err);
    } finally {
        await client.end();
    }
}

revertDaniela();
