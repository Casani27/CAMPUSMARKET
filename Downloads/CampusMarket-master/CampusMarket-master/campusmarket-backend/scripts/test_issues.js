require('dotenv').config();
const { Client } = require('pg');
const fs = require('fs');

async function testIssues() {
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
    });

    try {
        await client.connect();

        const resProd = await client.query(`
            SELECT p."ID_Producto", p."Nombre", p."Activo"
            FROM producto p
            JOIN vendedor v ON p."ID_Vendedor" = v."ID_Vendedor"
            WHERE v."ID_Usuario" = 2
        `);

        const resNotif = await client.query(`
            SELECT "ID_Notificacion", "Mensaje", "Fecha"
            FROM notificacion
            WHERE "ID_Usuario" = 1
            ORDER BY "Fecha" DESC LIMIT 5
        `);

        const resRep = await client.query(`
            SELECT "ID_Reporte", "Estado", "ID_Emisor"
            FROM reporte
        `);

        const out = {
            productosDaniela: resProd.rows,
            notificacionesJorge: resNotif.rows,
            reportes: resRep.rows
        };

        fs.writeFileSync('scripts/test_issues_json.json', JSON.stringify(out, null, 2), 'utf8');

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await client.end();
    }
}

testIssues();
