const { Client } = require('pg');

async function scanRegions() {
    const regions = [
        'us-east-1', 'us-east-2', 'us-west-1', 'us-west-2',
        'eu-west-1', 'eu-west-2', 'eu-west-3', 'eu-central-1',
        'ap-southeast-1', 'ap-northeast-1', 'ap-northeast-2', 'ap-southeast-2',
        'sa-east-1', 'ca-central-1'
    ];

    for (const region of regions) {
        const url = `postgresql://postgres.qoyrceuhkxfeqyhkvpwe:Red_hood595@aws-0-${region}.pooler.supabase.com:6543/postgres`;
        const client = new Client({ connectionString: url, ssl: { rejectUnauthorized: false }, connectionTimeoutMillis: 3000 });
        try {
            await client.connect();
            console.log(`✅ SUCCESS on region: ${region}`);
            console.log(`URL: ${url}`);
            await client.end();
            return;
        } catch (err) {
            // Ignore timeout or tenant not found
            if (!err.message.includes('Tenant or user not found')) {
                console.log(`Region ${region}: ${err.message}`);
            }
        } finally {
            try { await client.end(); } catch (e) { }
        }
    }
    console.log("No region worked.");
}
scanRegions();
