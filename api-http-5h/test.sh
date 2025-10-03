#!/bin/bash

# Script de prueba para la API de Productos

echo "--- Probando POST /productos (Crear un producto) ---"
# Hacemos la solicitud POST y guardamos la respuesta en una variable
RESPONSE=$(curl -s -X POST http://localhost:3000/productos \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Regla de 30cm","precio":22.5,"stock":15,"activo":true}')

# Extraemos el ID de la respuesta JSON usando una herramienta simple
ID=$(echo $RESPONSE | grep -o '"id":"[^"]*' | cut -d'"' -f4)

echo "Producto creado:"
echo $RESPONSE
echo "ID extraído: $ID"
echo ""

echo "--- Probando GET /productos/:id (Obtener el producto creado) ---"
curl http://localhost:3000/productos/$ID
echo "\n"

echo "--- Probando PUT /productos/:id (Reemplazo completo) ---"
curl -X PUT http://localhost:3000/productos/$ID \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Regla Metálica 30cm","precio":35,"stock":20,"activo":true}'
echo "\n"

echo "--- Probando PATCH /productos/:id (Actualización parcial) ---"
curl -X PATCH http://localhost:3000/productos/$ID \
  -H "Content-Type: application/json" \
  -d '{"stock":18}'
echo "\n"

echo "--- Probando GET /productos (Listar todos con filtro) ---"
curl "http://localhost:3000/productos?minPrecio=30"
echo "\n"

echo "--- Probando DELETE /productos/:id (Borrar el producto) ---"
curl -i -X DELETE http://localhost:3000/productos/$ID
echo "\n"

echo "--- Verificando que el producto fue borrado (debería dar 404) ---"
curl http://localhost:3000/productos/$ID
echo "\n"

echo "--- Pruebas finalizadas ---"