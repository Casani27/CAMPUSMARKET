require('dotenv').config();
const { Client } = require('pg');

async function testPooler() {
    const urlsToTest = [
        "postgresql://postgres.qoyrceuhkxfeqyhkvpwe:Red_hood595@aws-0-us-west-1.pooler.supabase.com:6543/postgres",
        "postgresql://postgres.qoyrceuhkxfeqyhkvpwe:Red_hood595@aws-0-us-east-1.pooler.supabase.com:6543/postgres",
        "postgresql://postgres:Red_hood595@qoyrceuhkxfeqyhkvpwe.pooler.supabase.com:6543/postgres" // Nuevo formato IPv4
    ];

    for (const url of urlsToTest) {
        console.log(`\nTesting: ${url.replace(/Red_hood595/g, '****')}`);
        const client = new Client({
            connectionString: url,
            ssl: { rejectUnauthorized: false }
        });

        try {
            await client.connect();
            console.log("✅ Conectado exitosamente!");
            const res = await client.query('SELECT NOW()');
            console.log("Tiempo en DB:", res.rows[0].now);
            await client.end();
            console.log("\n-> ESTA ES LA URL CORRECTA: " + url);
            return;
        } catch (err) {
            console.log("❌ Falló:", err.message);
        } finally {
            try { await client.end(); } catch (e) { }
        }
    }
    console.log("\nNinguna URL funcionó.");
}

testPooler();
