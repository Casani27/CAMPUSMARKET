require('dotenv').config();
const { Client } = require('pg');
const fs = require('fs');

async function checkUsersAndProducts() {
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
        ssl: { rejectUnauthorized: false }
    });

    try {
        await client.connect();
        let output = "";

        // Ver todos los usuarios para encontrar los IDs
        const users = await client.query('SELECT "ID_Usuario", "Nombre", "Rol", "Email" FROM usuario');
        output += `--- USUARIOS ---\n`;
        users.rows.forEach(u => {
            output += `ID: ${u.ID_Usuario} | Rol: ${u.Rol} | Nombre: ${u.Nombre} | Email: ${u.Email}\n`;
        });

        output += `\n--- PRODUCTOS ---\n`;
        const products = await client.query('SELECT "ID_Producto", "ID_Vendedor", "Nombre", "Precio" FROM producto');
        products.rows.forEach(p => {
            output += `ProductoID: ${p.ID_Producto} | ID_Vendedor: ${p.ID_Vendedor} | Nombre: ${p.Nombre} | Precio: ${p.Precio}\n`;
        });

        fs.writeFileSync('scripts/debug_daniela.txt', output, 'utf8');
        console.log('Done!');
    } catch (err) {
        console.error('Error:', err);
    } finally {
        await client.end();
    }
}

checkUsersAndProducts();
