require('dotenv').config();
const { Client } = require('pg');
const fs = require('fs');

async function checkSchema() {
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
    });

    try {
        await client.connect();

        let output = "";

        output += "--- ESTRUCTURA DE USUARIO ---\n";
        const resUser = await client.query(`
            SELECT column_name, data_type 
            FROM information_schema.columns 
            WHERE table_name = 'usuario'
        `);
        resUser.rows.forEach(r => output += `${r.column_name} : ${r.data_type}\n`);

        output += "\n--- ESTRUCTURA DE NOTIFICACION ---\n";
        const resNotif = await client.query(`
            SELECT column_name, data_type 
            FROM information_schema.columns 
            WHERE table_name = 'notificacion'
        `);
        resNotif.rows.forEach(r => output += `${r.column_name} : ${r.data_type}\n`);

        output += "\n--- ESTRUCTURA DE REPORTE ---\n";
        const resRep = await client.query(`
            SELECT column_name, data_type 
            FROM information_schema.columns 
            WHERE table_name = 'reporte'
        `);
        resRep.rows.forEach(r => output += `${r.column_name} : ${r.data_type}\n`);

        fs.writeFileSync('scripts/mod_schema_utf8.txt', output, 'utf8');

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await client.end();
    }
}

checkSchema();
