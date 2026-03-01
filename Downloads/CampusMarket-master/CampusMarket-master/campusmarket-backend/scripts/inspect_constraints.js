require('dotenv').config();
const { Client } = require('pg');

async function inspectRow() {
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
    });

    try {
        await client.connect();

        // Let's see all users to make sure admin@gmail.com exists and check the exact role column
        const users = await client.query(`SELECT * FROM usuario WHERE "Email" = 'admin@gmail.com'`);
        console.log('User:', users.rows);

        // Let's try to see if there is a constraint block on the Rol enum
        const colRes = await client.query(`
            SELECT data_type, udt_name 
            FROM information_schema.columns 
            WHERE table_name = 'usuario' AND column_name = 'Rol';
        `);
        console.log("Column 'Rol' type info:", colRes.rows);

        const checkRes = await client.query(`
            SELECT pg_get_constraintdef(c.oid)
            FROM pg_constraint c
            JOIN pg_namespace n ON n.oid = c.connamespace
            WHERE conrelid = 'usuario'::regclass AND contype = 'c';
        `);
        console.log("Constraints:", checkRes.rows);

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await client.end();
    }
}

inspectRow();
