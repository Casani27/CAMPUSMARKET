require('dotenv').config();
const { Client } = require('pg');

async function fixConstraintAndSetAdmin() {
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
    });

    try {
        await client.connect();

        // 1. Encontramos el nombre exacto de la restricción (constraint) de la columna Rol
        const constraintRes = await client.query(`
            SELECT c.conname
            FROM pg_constraint c
            JOIN pg_namespace n ON n.oid = c.connamespace
            WHERE conrelid = 'usuario'::regclass AND contype = 'c' AND pg_get_constraintdef(c.oid) LIKE '%Rol%';
        `);

        if (constraintRes.rows.length > 0) {
            const constraintName = constraintRes.rows[0].conname;
            console.log(`Encontrada la restricción: ${constraintName}`);

            // 2. Eliminamos la restricción antigua
            await client.query(`ALTER TABLE usuario DROP CONSTRAINT "${constraintName}"`);

            // 3. Creamos la nueva restricción permitiendo Administrador
            await client.query(`
                ALTER TABLE usuario 
                ADD CONSTRAINT "${constraintName}" 
                CHECK ("Rol" IN ('Comprador', 'Vendedor', 'Administrador', 'ADMIN'))
            `);
            console.log('✅ Restricción CHECK actualizada para permitir Administradores.');
        } else {
            console.log('No se encontró la restricción CHECK. Es posible que sea un ENUM.');
        }

        // 4. Promovemos al usuario
        console.log('Buscando al usuario admin@gmail.com...');

        const res = await client.query(`UPDATE usuario SET "Rol" = 'Administrador' WHERE "Email" = 'admin@gmail.com' RETURNING "Nombre", "Email", "Rol"`);

        if (res.rows.length > 0) {
            console.log(`✅ ¡Éxito! El usuario ${res.rows[0].Nombre} (${res.rows[0].Email}) ahora tiene el rol: ${res.rows[0].Rol}`);
        } else {
            console.log('❌ No se encontró el correo admin@gmail.com en la base de datos.');
        }

    } catch (err) {
        console.error('Error al actualizar:', err);
    } finally {
        await client.end();
    }
}

fixConstraintAndSetAdmin();
