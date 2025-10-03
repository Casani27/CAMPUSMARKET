# [cite_start]Tarea 2 Express: CRUD HTTP en 300 minutos [cite: 1]

[cite_start]API REST para el recurso `/productos` que permite crear, leer, actualizar y borrar elementos. [cite: 6] [cite_start]La persistencia de los datos se realiza en memoria. [cite: 7]

## Cómo ejecutar el proyecto

1.  Clonar el repositorio.
2.  Instalar dependencias:
    ```bash
    npm i express cors
    ```
    [cite_start]*Comando basado en las instrucciones de inicialización del proyecto.* [cite: 46]
3.  Iniciar el servidor:
    ```bash
    node index.js
    ```
    *Comando para ejecutar el servidor.* [cite: 63]

[cite_start]La API estará disponible en `http://localhost:3000`. [cite: 61]

## Tabla de Endpoints

| Método | Ruta              | Éxito (2xx)                  | Errores (4xx/5xx)       | Notas                                   |
|--------|-------------------|------------------------------|-------------------------|-----------------------------------------|
| GET    | `/productos`      | [cite_start]200 lista [cite: 73]               | [cite_start]400 filtros inválidos [cite: 73] [cite_start]| filtros: minPrecio, maxPrecio, activo [cite: 73] |
| GET    | `/productos/:id`  | [cite_start]200 item [cite: 73]                | [cite_start]404 no encontrado [cite: 73]     |                                         |
| POST   | `/productos`      | [cite_start]201 creado [cite: 73]                   | [cite_start]422 validación [cite: 73]        [cite_start]| header Location con URL del recurso [cite: 73]   |
| PUT    | `/productos/:id`  | [cite_start]200 actualizado / 201 creado [cite: 73] | [cite_start]422 validación [cite: 73]        [cite_start]| reemplazo completo; idempotente [cite: 73]         |
| PATCH  | `/productos/:id`  | [cite_start]200 actualizado [cite: 73]              | [cite_start]404/422 [cite: 73]               [cite_start]| parcial (solo claves válidas) [cite: 73]           |
| DELETE | `/productos/:id`  | [cite_start]204 sin contenido [cite: 73]            | [cite_start]404 no encontrado [cite: 73]     [cite_start]| idempotente [cite: 73]                             |

## Explicación de Idempotencia

[cite_start]La idempotencia es una propiedad que garantiza que realizar una operación múltiples veces produce el mismo resultado que realizarla una sola vez. [cite: 29, 69]

* [cite_start]**PUT y DELETE son idempotentes**: Si envías la misma solicitud DELETE para borrar un producto varias veces, el resultado final es el mismo: el producto ya no existe. [cite: 69] [cite_start]Lo mismo ocurre con PUT, que asegura que un recurso tenga un estado final específico. [cite: 69]
* [cite_start]**POST no es idempotente**: Si envías una solicitud POST para crear un producto varias veces, se crearán múltiples productos. [cite: 69]

## Ejemplos con `curl`

```bash
# Listar todos los productos
curl http://localhost:3000/productos

# Crear un producto nuevo
curl -X POST http://localhost:3000/productos \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Regla","precio":12.5,"stock":20,"activo":true}'

# Borrar un producto (reemplaza <ID> con un ID real)
curl -X DELETE http://localhost:3000/productos/<ID> -i
```
[cite_start]*Ejemplos basados en las pruebas rápidas proporcionadas.* [cite: 64, 65]