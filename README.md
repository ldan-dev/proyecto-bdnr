# proyecto-bdnr
<!-- https://github.com/ldan-dev/repo -->

<br />
<div align="center">
  <a href="https://github.com/ldan-dev/repo">
    <img src="https://github.com/ldan-dev/assets/blob/main/logo_ug.png?raw=true" alt="Logo UG" width="250" >
  </a>

  <h3 align="center">proyecto-bdnr</h3>
  <p align="center">
     Licenciatura en Ingeniería de Datos e Inteligencia Artificial (IS75LI0801)
    <br />
    Universidad de Guanajuato - Campus Irapuato-Salamanca
  </p>
</div>




## Index
- [Concepts](#concepts)
- [Resources](#resources)
- [Clone the repository](#clone-the-repository)
- [Contributing](#contributing)
- [Contact](#contact)
- [Use of the repository](#use-of-the-repository)

# Concepts
- concept

# Resources
- [text](link)
- [text](link)



# Contact
- [Email 1](mailto:ld.avinaneri@ugto.mx)
- [Email 2](mailto:daniel.avina.neri@gmail.com)
- [Github](https://github.com/ldan-dev)

# Clone the repository
To clone this repository, use the following command:
```bash
git clone https://github.com/ldan-dev/repo.git
```

# Contributing
> **Note:** Never commit or push directly to the `main` branch. Always create a new branch for every new feature or bugfix.

If you want to contribute to this project, follow these steps:

1. Clone the repository locally:
```bash
git clone https://github.com/ldan-dev/repo.git
```

2. Create a new branch for your feature or bugfix:
```bash
git checkout -b feature/your-feature-name
```

3. Add your changes:
```bash
git add .
```

4. Commit your changes:
```bash
git commit -m "Add a descriptive commit message"
```

5. Push the branch to the remote repository:
```bash
git push origin feature/your-feature-name
```

6. Open your web browser, go to the repository on GitHub, and create a **Pull Request**.

7. Once your Pull Request is merged, return to the `main` branch and pull the latest changes to keep your local repository up to date:
```bash
git checkout main
git pull origin main
```

# Use of the repository
This repository is for educational purposes only. Feel free to use and modify the code, but please give appropriate credit to the original author.  


------------

# Alcance


## 1. MongoDB: lo que se practica

**Selección de base y colecciones.** Se usa `use('nombreBD')` y las operaciones se escriben como `db.coleccion.operacion()`. Se crean colecciones con `db.createCollection(...)`. En el proyecto final, la base debe llamarse **`bd_juego`** y debe haber un archivo **`bd/bd.mongodb.js`** con la creación de colecciones, validadores e índices, según la `consigna del proyecto`.

**Tipos y forma de los documentos.** Los ejemplos incluyen cadenas, enteros, números decimales, booleanos, arreglos, objetos embebidos, `ObjectId`, fechas y `null`; también muestran `NumberInt`, `NumberLong`, `ISODate`, `new Date()`, expresiones regulares y datos binarios. Se conserva `_id` por defecto. Los ejemplos de tipos están en `programa_01_tipos_de_datos.mongodb.js`.

**Modelado y relaciones.** Se explican las alternativas **embebida, referenciada e híbrida**. Hay ejemplos con arreglos de subdocumentos, como pagos, y con referencias mediante un campo `ObjectId`, como `carreraId` o `cliId`. También se muestran referencias en arreglos y el uso de campos anidados con notación de punto. La decisión entre esos enfoques corresponde al equipo para personajes, armas, accesorios y las demás colecciones que necesite el juego; no está fijada por el profesor. Véanse `db_01_agenda.mongodb.js` y `db_04_prestamos.mongodb.js`.

**Validación de datos.** Se trabaja con `$jsonSchema`: `bsonType`, `required`, `properties`, tipos opcionales o `null`, `minimum`, `maximum`, `minLength`, `maxLength`, `enum`, `pattern` y reglas para arreglos (`items`, `minItems`, `maxItems`) y objetos anidados. También se ven `validationLevel` (`strict`, `moderate`, `off`), `validationAction` (`error`, `warn`) y modificar reglas con `collMod`. Ejemplos: `programa_03_validacion.mongodb.js` y `db_03_librerias.mongodb.js`.

**Índices.** Aparecen índices ascendentes (`1`) de un campo, índices compuestos, nombres explícitos, `unique: true` y `sparse: true`. Se indexan campos normales, referencias y rutas dentro de objetos o arreglos, por ejemplo `pagos.fecha` o `puestos.depId`. El proyecto exige que definan los atributos que serán índices o únicos para cada colección. Ejemplos en `db_02_carreras.mongodb.js` y `db_06_gestion_empleados.mongodb.js`.

**Inserción y consulta.** Se usan `insertOne`, `insertMany`, `findOne` y `find`, con filtro y proyección. La proyección incluye (`1`) o excluye (`0`) campos; `_id` se devuelve salvo que se excluya expresamente. También se guardan IDs de documentos insertados y se reutilizan como referencias. Véanse `programa_04_inserciones.mongodb.js` y `programa_05_findone_find.mongodb.js`.

Los operadores de consulta que aparecen incluyen:

- Comparación y pertenencia: `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in`, `$nin`.
- Lógica: `$and`, `$or`, `$not`, `$nor`; también se muestra el AND implícito al poner varias condiciones.
- Presencia y arreglos: `$exists`, `$elemMatch`.
- Acceso a campos anidados con notación de punto.
- Ordenamiento con `$sort`: `1` ascendente y `-1` descendente.

**Actualizaciones de datos y arreglos.** Se muestran `updateOne` con `$push` para agregar elementos a un arreglo. En el código de la otra API también aparecen `$set`, `$unset`, `$addToSet` y `$pullAll`. Para un elemento embebido se trabaja con el documento padre y su arreglo.

**Agregaciones.** En el material se ven `aggregate()` y estas etapas y expresiones: `$match`, `$lookup`, `$unwind`, `$addFields`, `$cond`, `$switch`, `$ifNull`, `$group`, `$sort`, `$skip`, `$limit` y `$project`; acumuladores `$sum`, `$avg`, `$max`, `$min`, `$addToSet` y `$first`; y expresiones como `$multiply`, `$round`, `$toUpper`, `$toInt`, `$arrayElemAt`, `$split` y `$hour`. Se recomienda filtrar pronto con `$match` y respetar el orden de las etapas. No hace falta usar agregaciones para todo: la consigna solo pide al menos dos consultas adicionales relevantes. Referencia: `find_06_find_aggregate.mongodb.js`.

**Nomenclatura y estilo de datos.** El material de buenas prácticas pide usar `camelCase` o `snake_case` consistentemente; nombres claros y descriptivos; evitar abreviaturas crípticas, prefijos redundantes, espacios y caracteres especiales; usar nombres plurales para colecciones y arreglos, y singular para un valor único; conservar `_id`; y mantener documentos homogéneos dentro de una colección. Esto está en la carpeta `programa_02_buenas_practicas`.

## 2. API REST: estilo que aparece

Hay **dos estilos de módulos** en los ejemplos: el proyecto antiguo usa CommonJS (`require`, `module.exports`); la aplicación reciente de préstamos usa módulos ES (`import`, `export`) y declara `"type": "module"`. Como la última clase continúa con `export`, conviene seguir ese estilo en ese trabajo y **no mezclar los dos sistemas**. La aplicación reciente está en `server/src/app.js`.

**Organización del backend.** La aplicación de préstamos separa `config`, `models`, `controllers`, `routes` y `middlewares`. El archivo principal configura Express, conecta las rutas y luego maneja las rutas no encontradas y los errores. Usa `express.json()` para leer cuerpos JSON y prefijos como `/api/clientes` y `/api/prestamos`.

**Conexión a MongoDB.** Se usa Mongoose con `mongoose.connect(...)` y `await`; se inicia el servidor después de conectar. El archivo de conexión reciente es `db.js`. En el proyecto también aparecen `dotenv` y `nodemon`.

**Rutas y HTTP.** Se usa `Router()` y las operaciones `get`, `post`, `put`, `patch` y `delete`; los parámetros se expresan como `/:id`, y se leen desde `req.params`. El cuerpo se lee desde `req.body`; la respuesta se construye con `res.json(...)` y, cuando corresponde, `res.status(...).json(...)`. Las rutas de clientes y préstamos están en `clientes.routes.js` y `prestamos.routes.js`.

**Controladores.** El estilo reciente define funciones con nombre y exportadas, por ejemplo `export const listar = async (req, res) => { ... }`; usa `async/await`, `req.params`, `req.body` y modelos Mongoose. También hay ejemplos más antiguos que encadenan `.then().catch()`. Para continuar lo visto en la última clase, el estilo que corresponde tomar como referencia es el de funciones `async` exportadas.

**Mongoose.** Se definen esquemas con `new mongoose.Schema(...)`, tipos, reglas como `required`, `default`, `trim`, `maxlength`, `minlength`, `match`, `enum` y `unique`, además de arreglos con subesquemas. Para relaciones aparecen `Schema.Types.ObjectId` y `ref`; para mostrar datos relacionados, `.populate(...)`. También aparecen opciones de esquema como `collection`, `versionKey`, `autoCreate`, `autoIndex` e `id`. Los modelos principales están en `Cliente.js` y `Prestamo.js`. Métodos que sí aparecen: `find`, `findById`, `findByIdAndUpdate`, `findByIdAndDelete`, `create`, `exists`, `set`, `save`, `populate`, `sort` y `select`.

**Respuestas y errores.** En los ejemplos se devuelven JSON y códigos HTTP como `201`, `400`, `404`, `409` y `500`. El middleware de errores reconoce errores de validación, conversión (`CastError`), índice duplicado (`11000`) y validación de MongoDB (`121`); está en `errorHandler.js`.

## 3. Lo que enfatizó la última clase

La transcripción continúa la gestión de pagos embebidos en un préstamo: importar el modelo de préstamos, identificar el préstamo con el ID de la ruta y tener operaciones para listar, agregar, modificar y borrar pagos. Se describen rutas con IDs del préstamo y del pago; los datos de altas o cambios viajan en el body. También menciona un auxiliar de mensajes de error que revisa `e.response`, sus detalles y el mensaje.

El profesor mostró además formato de moneda con `Intl.NumberFormat` y formato de fecha con `toLocaleDateString`, incluyendo locale `es-MX`; la transcripción no deja completamente claro el huso horario final. También menciona extraer la parte de fecha con `slice(0, 10)`. **No asumiría una zona horaria concreta sin confirmarla.**

Hay una salvedad importante al interpretar estos ejemplos: el controlador actual `pagos.controller.js` declara funciones vacías, y la ruta de borrar pagos en `prestamos.routes.js` no está terminada correctamente. La transcripción también dice que faltaba terminar las vistas. Por tanto, las operaciones de pagos y las vistas se estaban desarrollando; no todo lo mencionado constituye código completo ya probado.

## 4. Límites para el proyecto final

La consigna exige MongoDB, Node.js, Express, Mongoose y Vue; CRUD desde la interfaz para las colecciones necesarias; la base `bd_juego`; personajes, armas y accesorios; compra, venta, reembolso y eliminación de personajes con sus pertenencias; fechas de adquisición y compra; historial filtrable por fecha; totales de destrucción y defensa; ordenamiento por esos totales; catálogos definidos por el equipo; dos consultas adicionales; y definición de atributos, validadores e índices. También especifica la estructura de entrega `juego/`, `bd/bd.mongodb.js`, `equipo.txt` y `proyecto.zip`, sin `node_modules`.