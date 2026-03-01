require('dotenv').config();
const { Client } = require('pg');
const fs = require('fs');

async function checkUsers() {
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
    });

    try {
        await client.connect();

        let output = "";
        const countRes = await client.query(`SELECT COUNT(*) FROM usuario`);
        output += `Total usuarios en 'usuario': ${countRes.rows[0].count}\n\n`;

        const usersRes = await client.query(`SELECT "ID_Usuario", "Nombre", "Email", "Rol" FROM usuario`);
        usersRes.rows.forEach(r => {
            output += `${r.ID_Usuario} | ${r.Nombre} | ${r.Email} | ${r.Rol}\n`;
        });

        const tablesRes = await client.query(`
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public'
        `);
        output += "\nTablas en public: " + tablesRes.rows.map(r => r.table_name).join(', ') + "\n";

        fs.writeFileSync('scripts/db_dump_utf8.txt', output, 'utf8');

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await client.end();
    }
}

checkUsers();
