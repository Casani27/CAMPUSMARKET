require('dotenv').config();
const { Client } = require('pg');

const testConnection = async (port) => {
    console.log(`\n--- Testing Port ${port} ---`);
    const connectionString = `postgres://postgres.qoyrceuhkxfeqyhkvpwe:Red_hood595@aws-0-us-west-1.pooler.supabase.com:${port}/postgres`;

    const client = new Client({
        connectionString: connectionString,
        ssl: {
            rejectUnauthorized: false
        }
    });

    try {
        await client.connect();
        console.log(`✅ Connected successfully to Port ${port}!`);
        const res = await client.query('SELECT NOW()');
        console.log(`✅ Time from DB: ${res.rows[0].now}`);
        await client.end();
        return true;
    } catch (err) {
        console.error(`❌ Failed to connect to Port ${port}:`);
        console.error(`   Message: ${err.message}`);
        console.error(`   Code: ${err.code}`);
        if (err.cause) console.error(`   Cause: ${err.cause}`);
        await client.end();
        return false;
    }
};

const runTests = async () => {
    // Primero prueba 5432 (Transaction mode)
    let success = await testConnection(5432);
    if (success) return;

    // Si falla, prueba 6543 (Session mode)
    success = await testConnection(6543);
};

runTests();
