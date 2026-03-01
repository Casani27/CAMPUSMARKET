require('dotenv').config();
const { Client } = require('pg');
const fs = require('fs');

async function inspectSchema() {
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
    });

    try {
        await client.connect();

        let output = "";
        const tables = ['reporte', 'calificacion', 'calificacion_producto', 'producto', 'usuario'];

        for (const table of tables) {
            const res = await client.query(`
                SELECT column_name, data_type 
                FROM information_schema.columns 
                WHERE table_name = $1
            `, [table]);
            output += `\nTable: ${table}\n`;
            res.rows.forEach(r => {
                output += `- ${r.column_name} (${r.data_type})\n`;
            });
        }

        fs.writeFileSync('scripts/schema_dump.txt', output, 'utf8');

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await client.end();
    }
}

inspectSchema();
