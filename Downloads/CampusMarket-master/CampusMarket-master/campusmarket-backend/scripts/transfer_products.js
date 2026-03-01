require('dotenv').config();
const { Client } = require('pg');
const fs = require('fs');

async function fixDaniela() {
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
    });

    try {
        await client.connect();

        let log = "";

        log += '--- REVISANDO TABLA VENDEDOR ---\n';
        const resVendedores = await client.query('SELECT * FROM vendedor');
        resVendedores.rows.forEach(v => log += JSON.stringify(v) + '\n');

        log += '--- INSERTANDO A DANIELA EN VENDEDOR ---\n';
        try {
            await client.query('INSERT INTO vendedor ("ID_Vendedor") VALUES (2)');
            log += 'Daniela agregada a la tabla vendedor.\n';
        } catch (e) {
            log += 'Error insertando en vendedor: ' + e.message + '\n';
            log += 'Detalle: ' + e.detail + '\n';
        }

        log += '--- ACTUALIZANDO TABLA PRODUCTO ---\n';
        try {
            const res = await client.query('UPDATE producto SET "ID_Vendedor" = 2 WHERE "ID_Vendedor" = 1');
            log += `¡Éxito! Se actualizaron ${res.rowCount} productos a Daniela.\n`;
        } catch (e) {
            log += 'Error actualizando producto: ' + e.message + '\n';
        }

        log += '--- ACTUALIZANDO TABLA PEDIDO ---\n';
        try {
            const resPedidos = await client.query('UPDATE pedido SET "ID_Vendedor" = 2 WHERE "ID_Vendedor" = 1');
            log += `¡Éxito! Se actualizaron ${resPedidos.rowCount} pedidos a Daniela.\n`;
        } catch (e) {
            log += 'Error actualizando pedido: ' + e.message + '\n';
        }

        fs.writeFileSync('scripts/fix_daniela_log.txt', log, 'utf8');
        console.log('Log guardado en fix_daniela_log.txt');
    } catch (err) {
        console.error('ERROR FATAL:', err.message);
    } finally {
        await client.end();
    }
}

fixDaniela();
