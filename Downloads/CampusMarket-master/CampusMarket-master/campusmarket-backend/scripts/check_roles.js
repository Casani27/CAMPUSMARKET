const { Client } = require('pg');

const client = new Client({
    connectionString: "postgres://postgres.qoyrceuhkxfeqyhkvpwe:Red_hood595@aws-0-us-west-1.pooler.supabase.com:6543/postgres",
    ssl: { rejectUnauthorized: false }
});

async function checkRoles() {
    try {
        await client.connect();

        // Check the type of the Rol column
        const colRes = await client.query(`
            SELECT data_type, udt_name 
            FROM information_schema.columns 
            WHERE table_name = 'usuario' AND column_name = 'Rol';
        `);
        console.log("Column 'Rol' type info:", colRes.rows);

        // If it's an enum, check its values
        const udt_name = colRes.rows[0]?.udt_name;
        if (udt_name === 'usuario_rol' || colRes.rows[0]?.data_type === 'USER-DEFINED') {
            const enumRes = await client.query(`
                SELECT unnest(enum_range(NULL::${udt_name})) AS enum_value;
            `).catch(e => { console.log('Enum check error:', e.message); return { rows: [] }; });
            console.log("Enum values:", enumRes.rows);
        } else {
            console.log("Not an enum.");
        }

        // Get the first user to promote to ADMIN
        const userRes = await client.query(`
            SELECT "ID_Usuario", "Email", "Rol" FROM usuario LIMIT 1;
        `);
        console.log("First user:", userRes.rows);

    } catch (err) {
        console.error('Error:', err);
    } finally {
        await client.end();
    }
}
checkRoles();
