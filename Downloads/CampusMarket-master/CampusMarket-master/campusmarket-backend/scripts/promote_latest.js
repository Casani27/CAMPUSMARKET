require('dotenv').config();
const { Client } = require('pg');

async function promoteLatest() {
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
    });

    try {
        await client.connect();
        // promover al último usuario registrado
        const res = await client.query(`
            UPDATE usuario 
            SET "Rol" = 'Administrador' 
            WHERE "ID_Usuario" = (SELECT MAX("ID_Usuario") FROM usuario)
            RETURNING "Email", "Nombre"
        `);
        if (res.rowCount > 0) {
            console.log(`¡Éxito! El correo ${res.rows[0].Email} ahora es Administrador del sistema.`);
        } else {
            console.log('No users found to promote.');
        }
    } catch (err) {
        console.error('Error:', err);
    } finally {
        await client.end();
    }
}

promoteLatest();
