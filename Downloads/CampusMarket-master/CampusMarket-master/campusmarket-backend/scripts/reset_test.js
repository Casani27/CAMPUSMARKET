require('dotenv').config();
const { Client } = require('pg');

async function reset() {
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
    });

    try {
        await client.connect();
        await client.query("UPDATE reporte SET \"Estado\" = 'Pendiente' WHERE \"ID_Reporte\" = 4");
        console.log("Estado de reporte 4 restablecido a Pendiente");

        // Also remove the notification to start fresh if we want, but she can just get a duplicate
    } catch (err) {
        console.error('Error:', err);
    } finally {
        await client.end();
    }
}

reset();
