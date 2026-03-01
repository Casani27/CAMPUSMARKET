require('dotenv').config();
const { Client } = require('pg');
const fs = require('fs');

async function checkReports() {
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
    });

    try {
        await client.connect();
        let log = "";

        const res = await client.query('SELECT count(*) FROM reporte');
        log += `Numero de reportes en la BD: ${res.rows[0].count}\n`;

        if (parseInt(res.rows[0].count) === 0) {
            log += 'Insertando reporte de prueba para que Daniela pueda ver los botones...\n';
            try {
                const pedidoRes = await client.query('SELECT "ID_Pedido" FROM pedido LIMIT 1');
                const idPedido = pedidoRes.rows.length > 0 ? pedidoRes.rows[0].ID_Pedido : null;

                if (!idPedido) {
                    log += 'No se encontró ningún pedido para vincular al reporte.\n';
                } else {
                    await client.query(`
                        INSERT INTO reporte ("ID_Emisor", "ID_Receptor", "ID_Pedido", "Motivo", "Detalles", "Estado", "Fecha_Creacion")
                        VALUES (1, 3, $1, 'Prueba de Moderación', 'Este es un reporte de prueba para visualizar los botones de castigo', 'Pendiente', NOW())
                    `, [idPedido]);
                    log += 'Reporte insertado exitosamente.\n';
                }
            } catch (e) {
                log += 'Error insertando reporte: ' + e.message + '\n';
                log += 'Detalle: ' + e.detail + '\n';
                log += 'Tabla: ' + e.table + '\n';
                log += 'Constraint: ' + e.constraint + '\n';
            }
        }

        fs.writeFileSync('scripts/check_reports_log.txt', log, 'utf8');

    } catch (err) {
        console.error('Error Fatal:', err);
    } finally {
        await client.end();
    }
}

checkReports();
