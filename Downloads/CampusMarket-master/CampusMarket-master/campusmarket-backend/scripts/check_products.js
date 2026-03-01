require('dotenv').config();
const { Client } = require('pg');
const fs = require('fs');

async function checkProducts() {
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
    });

    try {
        await client.connect();

        let output = "";
        const res = await client.query('SELECT * FROM producto');
        output += `Total productos: ${res.rows.length}\n\n`;
        res.rows.forEach(p => {
            output += `ID: ${p.ID_Producto} | Vendedor: ${p.ID_Vendedor} | Nombre: ${p.Nombre}\n`;
        });

        fs.writeFileSync('scripts/products_output_utf8.txt', output, 'utf8');

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await client.end();
    }
}

checkProducts();
