require('dotenv').config();
const { Client } = require('pg');

async function migrateUsuarioSchema() {
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
    });

    try {
        await client.connect();

        console.log('--- INICIANDO MIGRACIÓN DE MODERACIÓN ---');

        // Agregar columna Estado_Cuenta si no existe
        console.log('Agregando Estado_Cuenta...');
        try {
            await client.query(`
                ALTER TABLE usuario 
                ADD COLUMN "Estado_Cuenta" VARCHAR(50) DEFAULT 'Activa' NOT NULL
            `);
            console.log('✅ Columna Estado_Cuenta agregada con éxito.');
        } catch (e) {
            if (e.code === '42701') console.log('⚠️ La columna Estado_Cuenta ya existía.');
            else throw e;
        }

        // Agregar columna Fecha_Suspension_Fin si no existe
        console.log('Agregando Fecha_Suspension_Fin...');
        try {
            await client.query(`
                ALTER TABLE usuario 
                ADD COLUMN "Fecha_Suspension_Fin" TIMESTAMP WITHOUT TIME ZONE
            `);
            console.log('✅ Columna Fecha_Suspension_Fin agregada con éxito.');
        } catch (e) {
            if (e.code === '42701') console.log('⚠️ La columna Fecha_Suspension_Fin ya existía.');
            else throw e;
        }

        console.log('--- MIGRACIÓN COMPLETADA ---');

    } catch (err) {
        console.error('ERROR FATAL:', err.message);
    } finally {
        await client.end();
    }
}

migrateUsuarioSchema();
