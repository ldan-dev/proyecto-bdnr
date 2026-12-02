# Documento de Diseño Técnico (TDD)

## 1. Resumen del sistema

Aplicación web local para que un jugador administre su saldo, adquiera personajes gratuitos de un catálogo y equipe esos personajes con armas y accesorios comprados. Permite devolver artículos y recuperar su costo de compra, eliminar personajes con devolución del valor de su equipo, consultar compras por fecha y ver la potencia de destrucción y defensa de cada personaje.

El diseño se limita a los requisitos del proyecto final y al alcance descrito en `README.md`. No se plantea como un producto multiusuario.

## 2. Alcance y supuestos

- Una sola partida de un jugador, ejecutada localmente.
- La aplicación y MongoDB se ejecutan localmente en una computadora para la demostración.
- El saldo inicial se define al preparar los datos. No se agrega una mecánica para ganar dinero porque el PDF no la solicita.
- La potencia de destrucción y defensa de un personaje se calcula sumando las potencias de los artículos que tiene equipados. Los catálogos no requieren estadísticas base para los personajes.
- El historial registra las compras y se conserva aunque se venda un artículo o se elimine un personaje.
- El costo y las potencias de un artículo se copian al equipo adquirido. Así, cambios posteriores al catálogo no alteran el valor que se devuelve ni los datos históricos.
- Se excluyen tiempo real, trabajos en segundo plano, caché, IA, nube, Docker y funciones de juego fuera de la administración del inventario.

## 3. Arquitectura propuesta

Arquitectura cliente-servidor local, con un backend Express único:

1. **Cliente:** interfaz Vue en el navegador.
2. **API:** aplicación Node.js y Express que valida las acciones y aplica las reglas de saldo, compras, ventas y personajes.
3. **Persistencia:** MongoDB local, accedida desde el backend mediante modelos Mongoose.

Un solo backend es suficiente para el alcance y evita añadir servicios, comunicación entre procesos y despliegue adicional. Las compras y el saldo no necesitan actualizaciones en tiempo real: la interfaz solicita los datos al realizar acciones.

### Estructura del proyecto

El proyecto debe llamarse `juego` dentro de `proyecto.zip`, como pide el PDF. La organización sigue el ejemplo de clase, manteniendo el backend y el cliente Vue separados:

```text
proyecto.zip
└── juego/
    ├── equipo.txt
    ├── bd/
    │   └── bd.mongodb.js
    ├── server/
    │   ├── package.json
    │   ├── package-lock.json
    │   └── src/
    │       ├── app.js
    │       ├── config/
    │       │   └── db.js
    │       ├── controllers/
    │       ├── middlewares/
    │       │   └── errorHandler.js
    │       ├── models/
    │       └── routes/
    └── client/
        ├── package.json
        ├── package-lock.json
        ├── index.html
        ├── vite.config.js
        └── src/
            ├── main.js
            ├── App.vue
            ├── router/
            ├── services/
            ├── utils/
            └── views/
```

Los directorios `node_modules` pueden existir durante el desarrollo, pero se deben excluir de `proyecto.zip` según el PDF. No copiar archivos auxiliares del ejemplo como `nano` o `tem.txt`. Mantener cualquier `.env` de configuración local fuera de la entrega si contiene credenciales o valores privados.

## 4. Stack tecnológico

| Componente | Tecnología | Justificación |
|---|---|---|
| Base de datos | MongoDB | Requerida por la consigna y permite modelar datos embebidos y referenciados. |
| Acceso a datos | Mongoose | Requerido por la consigna; permite definir esquemas y realizar operaciones CRUD desde Node.js. |
| Backend | Node.js + Express | Requeridos por la consigna para la aplicación cliente-servidor y su API. |
| Frontend | Vue | Requerido por la consigna para la interfaz web. |

El ZIP de clase usa `dotenv`, Express y Mongoose en `server/`, con módulos ES; y Vue, Vite, Axios y Vue Router en `client/`. Para mantener el proyecto coherente con ese ejemplo, usar esa separación y esos paquetes, sin incorporar dependencias adicionales. `dotenv` y `nodemon` están autorizados; el ejemplo inicia el backend con `node --watch`. Los dos directorios pueden tener su propio `package.json` y `package-lock.json`.

Mantener módulos ES en el backend, como en el ejemplo, y no mezclar CommonJS con módulos ES en los mismos archivos. En Vue, mantener el patrón de vistas y servicios del ejemplo; limitar las vistas y rutas a las pantallas necesarias para el proyecto.

## 5. Modelo de datos

### Enfoque

Modelo **híbrido**: los catálogos se mantienen en colecciones independientes y se referencian desde el inventario; los personajes adquiridos, su equipo y las compras se guardan embebidos en el documento del jugador. Esta estructura facilita cargar y actualizar el estado del jugador junto con su saldo, y sigue los ejemplos de relaciones embebidas, referenciadas e híbridas del material de clase.

La aplicación es de un jugador y de alcance pequeño, por lo que se espera un volumen reducido de historial. Si el sistema creciera a múltiples jugadores o a un historial grande, se debería evaluar separar las compras en otra colección.

### Colecciones

#### `personajesCatalogo`

Define los personajes que se pueden adquirir gratis.

```text
{
  _id: ObjectId,
  nombre: String,
  descripcion: String,
  activo: Boolean
}
```

#### `armas`

Catálogo de armas disponibles para comprar.

```text
{
  _id: ObjectId,
  nombre: String,
  categoria: String,
  potenciaDestruccion: Number,
  costo: Number,
  activo: Boolean
}
```

`potenciaDestruccion` y `costo` deben ser mayores o iguales a cero. La categoría se limita a los valores que defina el equipo para su catálogo.

#### `accesorios`

Catálogo de accesorios disponibles para comprar.

```text
{
  _id: ObjectId,
  nombre: String,
  categoria: String,
  potenciaDefensa: Number,
  costo: Number,
  activo: Boolean
}
```

`potenciaDefensa` puede ser cero para artículos estéticos; `costo` debe ser mayor o igual a cero.

#### `usuarios`

Para este alcance, contiene un solo documento de jugador local. Personajes propios, equipo y compras se embeben para mantener el estado de saldo e inventario en un mismo documento.

```text
{
  _id: ObjectId,
  nombre: String,
  saldo: Number,
  personajes: [
    {
      _id: ObjectId,
      personajeCatalogoId: ObjectId,
      nombre: String,
      fechaAdquisicion: Date,
      equipo: [
        {
          _id: ObjectId,
          tipo: String, // "arma" o "accesorio"
          articuloCatalogoId: ObjectId,
          nombre: String,
          costoCompra: Number,
          potenciaDestruccion: Number,
          potenciaDefensa: Number
        }
      ]
    }
  ],
  compras: [
    {
      _id: ObjectId,
      fecha: Date,
      articulos: [
        {
          equipoId: ObjectId,
          personajeId: ObjectId,
          personajeNombre: String,
          tipo: String,
          articuloCatalogoId: ObjectId,
          articuloNombre: String,
          costo: Number
        }
      ]
    }
  ]
}
```

Una compra puede incluir varios artículos; cada línea identifica el personaje al que se asignó. La fecha corresponde a la transacción completa. El equipo conserva el costo pagado para que una venta o eliminación devuelva el valor original, no un precio de catálogo que pudo cambiar.

### Reglas de negocio principales

- **Adquirir personaje:** comprobar que el personaje exista y esté activo en el catálogo; agregarlo al jugador con `fechaAdquisicion`. No modifica el saldo.
- **Comprar artículos:** comprobar saldo y disponibilidad de los artículos; agregar las líneas al equipo del personaje, descontar sus costos y registrar una compra con fecha y hora.
- **Vender artículo:** quitarlo del equipo y devolver su `costoCompra`. No borrar el registro histórico de compra.
- **Eliminar personaje:** devolver la suma de `costoCompra` de su equipo y quitar el personaje del inventario. Conservar el historial de compras.
- **Potencias:** calcularlas a partir de los artículos actualmente equipados; destrucción suma las armas y defensa suma los accesorios. Ordenar el listado por la potencia solicitada.
- **Catálogo:** no permitir comprar artículos o adquirir personajes inactivos.

Como el saldo, los personajes, el equipo y las compras están en un mismo documento de `usuarios`, cada operación de inventario puede actualizar ese estado en una sola escritura de documento, sin introducir transacciones entre colecciones.

### Validación e índices

En `bd/bd.mongodb.js`, seleccionar la base `bd_juego`, crear las colecciones y definir validadores `$jsonSchema` con `validationLevel: 'strict'` y `validationAction: 'error'`.

- Exigir los campos requeridos y los tipos BSON correspondientes.
- Validar que saldo, costos y potencias no sean negativos.
- Validar que `tipo` sea `arma` o `accesorio`, y que los arreglos embebidos tengan la estructura definida.
- Crear índices únicos sobre `nombre` en cada colección de catálogo.
- Crear un índice sobre `compras.fecha` en `usuarios` para la consulta de compras por fecha.
- Conservar los índices `_id` que MongoDB crea por defecto; no indexar campos sin una consulta que lo justifique.

## 6. Consultas y pantallas

Además de las vistas requeridas por el PDF, incluir al menos estas dos consultas adicionales, implementables con las etapas de agregación vistas en clase:

1. **Artículos más comprados:** descomponer `compras` y `articulos`, agrupar por tipo e identificador/nombre del artículo, contar compras, ordenar de mayor a menor y limitar los resultados.
2. **Gasto por personaje:** descomponer las compras y sus artículos, agrupar por personaje, sumar los costos y ordenar por gasto total.

La búsqueda de compras por fecha debe filtrar el historial de transacciones y mostrar fecha, artículo, costo y personaje asociado. Para una fecha de calendario, usar el inicio del día incluido y el inicio del día siguiente excluido.

## 7. CRUD desde la interfaz

La interfaz debe permitir CRUD para cada colección de primer nivel necesaria:

| Colección | Crear | Leer | Actualizar | Eliminar |
|---|---|---|---|---|
| `personajesCatalogo` | Agregar personaje al catálogo. | Listar y consultar detalles. | Editar sus datos o marcarlo inactivo. | Eliminarlo si no está referenciado por personajes adquiridos; si está en uso, marcarlo inactivo. |
| `armas` | Agregar arma al catálogo. | Listar y consultar detalles. | Editar sus datos o marcarla inactiva. | Eliminarla si no está equipada; si está en uso, marcarla inactiva. |
| `accesorios` | Agregar accesorio al catálogo. | Listar y consultar detalles. | Editar sus datos o marcarlo inactivo. | Eliminarlo si no está equipado; si está en uso, marcarlo inactivo. |
| `usuarios` | Crear el jugador local cuando aún no exista. | Consultar el estado del jugador en la pantalla principal. | Editar datos de perfil; saldo e inventario solo cambian mediante las operaciones del juego. | Reiniciar la partida con confirmación, eliminando el documento del jugador y su estado embebido. |

Personajes adquiridos, equipo e historial son subdocumentos de `usuarios`, no colecciones independientes. Sus operaciones se implementan con reglas de dominio: adquirir/consultar/eliminar personajes (la eliminación devuelve el costo del equipo), comprar/consultar/vender artículos y consultar compras por fecha. Las compras se crean al comprar y se consultan en el historial; no se editan ni eliminan individualmente, para conservar el registro de lo comprado. El reinicio de la partida elimina el documento completo del jugador y todo su estado embebido.

Al eliminar elementos de catálogos, comprobar primero si están en uso. Los elementos referenciados se conservan y se marcan inactivos para evitar impedir la consulta del inventario o de las compras anteriores.

## 8. Siguientes pasos recomendados

1. Crear la estructura `juego/bd`, `juego/server/src` y `juego/client/src` mostrada arriba, con manifiestos separados para backend y frontend.
2. Definir los nombres, categorías, costos y potencias iniciales de los catálogos.
3. Implementar `bd/bd.mongodb.js` con `use('bd_juego')`, colecciones, validadores e índices; cargar datos de prueba pequeños.
4. Crear los esquemas Mongoose en `server/src/models`, la conexión en `server/src/config/db.js` y la inicialización de Express en `server/src/app.js`.
5. Implementar rutas y controladores CRUD para las cuatro colecciones, más las operaciones de juego, siguiendo `server/src/routes`, `server/src/controllers` y `server/src/middlewares`.
6. Construir en `client/src` vistas con formularios y listados CRUD para las colecciones, además de las pantallas de compra, venta, personajes y consulta histórica.
7. Probar el flujo de compra, devolución, eliminación de personaje, consulta histórica por fecha y las dos consultas adicionales.
8. Preparar `equipo.txt` y `proyecto.zip` con la carpeta raíz `juego` y los nombres exigidos por el PDF. Excluir todos los directorios `node_modules`.

## Referencias de alcance

- Consigna del proyecto final: `doc/proyecto_final.pdf`.
- Restricciones y repertorio revisado: `README.md` y los ejemplos MongoDB proporcionados para la materia.
