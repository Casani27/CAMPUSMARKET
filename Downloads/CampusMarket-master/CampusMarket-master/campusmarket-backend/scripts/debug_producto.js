require('dotenv').config();
const { Client } = require('pg');
const fs = require('fs');

async function debug() {
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
    });

    try {
        await client.connect();
        let log = "";

        const resProd = await client.query(`
            SELECT column_name, data_type 
            FROM information_schema.columns 
            WHERE table_name = 'producto'
        `);
        resProd.rows.forEach(r => log += `${r.column_name} : ${r.data_type}\n`);

        fs.writeFileSync('scripts/debug_producto_log.txt', log, 'utf8');
    } catch (err) {
        console.error('Error:', err);
    } finally {
        await client.end();
    }
}

debug();
