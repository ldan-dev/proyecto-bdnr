# proyecto-bdnr
<!-- https://github.com/ldan-dev/proyecto-bdnr -->

<br />
<div align="center">
  <a href="https://github.com/ldan-dev/proyecto-bdnr">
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
- [Prepare Node.js dependencies](#preparar-dependencias-de-nodejs)
- [Initialize MongoDB](#inicializar-bd_juego-y-cargar-datos-de-prueba)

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
git clone https://github.com/ldan-dev/proyecto-bdnr.git
```

# Contributing
> **Note:** Never commit or push directly to the `main` branch. Always create a new branch for every new feature or bugfix.

If you want to contribute to this project, follow these steps:

1. Clone the repository locally:
```bash
git clone https://github.com/ldan-dev/proyecto-bdnr.git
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

# Preparar dependencias de Node.js

Ejecuta cada bloque desde la raíz del repositorio. El cliente y el servidor tienen dependencias independientes: Vue/Vite solo van en `juego/client/`; Express/Mongoose solo van en `juego/server/`.

El manifiesto del cliente todavía es un placeholder vacío y debe inicializarse una sola vez. El manifiesto del servidor ya está configurado; no lo borres ni vuelvas a inicializar.

## Cliente Vue

```bash
cd juego/client
rm package.json package-lock.json
npm init -y
npm install vue vue-router axios
npm install -D vite @vitejs/plugin-vue
```

## Después de clonar el repositorio

El archivo `.gitignore` excluye `node_modules/`, así que GitHub no guardará ni descargará esas carpetas. Sí deben incluirse en el repositorio los `package.json` y `package-lock.json` generados; el lockfile permite que npm reproduzca las versiones instaladas.

Una vez que el manifiesto y lockfile del cliente estén inicializados y subidos al repositorio, y con los del servidor incluidos, cada persona que clone el proyecto solo necesita reinstalar los paquetes desde cada carpeta:

```bash
cd juego/client
npm ci
```

Desde la raíz del repositorio, repetir en otra terminal o después de volver a la raíz:

```bash
cd juego/server
npm ci
```

No es necesario repetir `npm init` ni los comandos `npm install paquete...` al clonar si los manifiestos y lockfiles están en Git. `npm ci` vuelve a crear `node_modules/` a partir del `package-lock.json`.

## Configurar y ejecutar el servidor

El servidor usa Express, Mongoose y dotenv; nodemon se usa para desarrollo. Desde la raíz del repositorio, en Fedora/Linux o Windows:

```bash
cd juego/server
npm ci
```

Se requiere Node.js 20.19.0 o posterior. Comprueba la versión instalada con `node --version`.

Copia `.env.example` como `.env` dentro de `juego/server/`. En Fedora/Linux:

```bash
cp .env.example .env
```

En Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Edita `MONGODB_URI` en `.env` si MongoDB requiere autenticación o usa otra dirección. No subas `.env` a GitHub; `.gitignore` ya lo excluye. Con MongoDB ejecutándose y la base `bd_juego` inicializada, inicia el servidor desde `juego/server/`:

```bash
npm run dev
```

La API solo empieza a escuchar después de conectarse a MongoDB. Para comprobar que está activa, abre `http://localhost:3000/api/health`; debe responder `{"estado":"ok"}`. Para iniciar sin Nodemon, ejecuta `npm start`.

## Inicializar `bd_juego` y cargar datos de prueba

La estructura, los validadores, los índices y los datos iniciales están definidos en `juego/bd/bd.mongodb.js`. El script crea la base `bd_juego` con las colecciones `personajesCatalogo`, `armas`, `accesorios` y `usuarios`, e inserta un catálogo inicial y un jugador con saldo de 1500. `juego/bd/inserciones.mongodb.js` agrega ejemplos adicionales de pistola, rifle, granada, malla, chaleco, gorra y lentes. Los nombres, costos y potencias son datos demostrativos que el equipo puede ajustar.

El archivo usa comandos de `mongosh` y no depende del sistema operativo. En Fedora/Linux o Windows, asegúrate de que:

1. MongoDB esté ejecutándose y el puerto `27017` del contenedor esté publicado en la computadora (por ejemplo, `-p 27017:27017`).
2. `mongosh` esté instalado en la computadora.
3. La terminal esté ubicada en la raíz del repositorio.

Ejecuta el mismo comando en ambos sistemas:

```bash
mongosh "mongodb://localhost:27017" --file "juego/bd/bd.mongodb.js"
```

Después de ejecutar el inicializador una vez, ejecuta el script adicional para completar los catálogos:

```bash
mongosh "mongodb://localhost:27017" --file "juego/bd/inserciones.mongodb.js"
```

Si MongoDB requiere autenticación, usa el usuario y la base de autenticación de tu instalación (no agregues credenciales al repositorio). `mongosh` solicitará la contraseña:

```bash
mongosh "mongodb://localhost:27017" --username USUARIO --password --authenticationDatabase admin --file "juego/bd/bd.mongodb.js"
```

Si usa autenticación, ejecuta también el archivo adicional con las mismas opciones, reemplazando el nombre del archivo:

```bash
mongosh "mongodb://localhost:27017" --username USUARIO --password --authenticationDatabase admin --file "juego/bd/inserciones.mongodb.js"
```

Ejecuta ambos scripts **una sola vez y en ese orden** sobre una base vacía. El inicializador falla si las colecciones ya existen; el script adicional falla si intenta insertar nombres ya presentes por los índices únicos. Ninguno borra ni reinicia datos. Cada integrante con una instancia limpia debe ejecutar ambos para crear su base local. Para validar el resultado, en `mongosh` ejecuta `use('bd_juego')` y después `show collections`.


------------

# Alcance

# Guía actualizada: qué usar en el proyecto y qué evitar

Revisé el código de MongoDB y API REST, y también el código Vue más reciente. Esta guía separa **lo que aparece en los materiales revisados** de **lo que exige el proyecto**. Que algo exista en una carpeta o en `package.json` no demuestra por sí solo que el profesor lo haya enseñado o autorizado.

La regla para decidir qué incluir sigue siendo: **si no aparece en el material de clase o no tienes autorización expresa, no lo uses**. Ya confirmaste que **`dotenv` y `nodemon` sí están autorizados**.

## 1. Lo que exige el proyecto final

La `consigna del proyecto` pide:

- MongoDB, Node.js, Express, Mongoose y Vue.
- Una base de datos llamada `bd_juego`.
- Un archivo `bd/bd.mongodb.js` que defina colecciones, validadores e índices.
- Operaciones CRUD desde la interfaz para las colecciones que necesite el sistema.
- Personajes, armas y accesorios; las colecciones o referencias adicionales que el equipo considere necesarias.
- Compra y venta de artículos, devolución del dinero, registro de fechas y consulta de compras por fecha.
- Mostrar y ordenar personajes por sus potencias de destrucción y defensa.
- Al menos dos consultas adicionales relevantes.
- La carpeta `juego`, `equipo.txt` y `proyecto.zip`, sin directorios `node_modules`.

El PDF **no prescribe** si el modelo debe ser embebido, referenciado o híbrido; esa decisión les corresponde a ustedes y deben definirla con base en el diseño de datos.

## 2. Vue: qué muestra el código nuevo

El código más reciente incluye una vista muy pequeña en `App.vue`. Ahí aparecen:

- `<script setup>` para escribir la lógica de un componente Vue.
- `ref` para guardar estado reactivo: una lista de clientes y un mensaje de error.
- `onMounted` para cargar información cuando se monta el componente.
- `async/await` y `try/catch`.
- `fetch('/api/clientes')` para hacer una petición HTTP desde el navegador.
- En la plantilla: interpolación `{{...}}`, `v-if`, `v-for` y `:key`.

El punto de montaje de Vue se ve en `main.js`, donde se usa `createApp(App).mount('#app')`.

**Importante:** encontrar una técnica en el código nuevo muestra que está en el proyecto, pero no necesariamente que el profesor ya la enseñó. Si el requisito es ceñirse estrictamente a clase, usen las técnicas Vue que hayan visto en clase y confirmen las demás.

## 3. Backend: organización y estilo visto

La aplicación reciente separa responsabilidades en carpetas:

- `config`: conexión a MongoDB.
- `models`: esquemas y modelos de Mongoose.
- `controllers`: lógica de cada operación.
- `routes`: rutas HTTP.
- `middlewares`: manejo compartido de errores.

El punto de entrada está en `app.js`. Configura Express con `express.json()`, monta rutas, define una respuesta para rutas inexistentes y conecta la base antes de escuchar en el puerto.

La conexión usa Mongoose con `mongoose.connect(...)` y `await`, en `db.js`. En el proyecto también se carga `dotenv`; **está autorizado**, según confirmaste. **`nodemon` también está autorizado**. Los archivos revisados incluyen Nodemon como dependencia, aunque el script actual de desarrollo usa `node --watch`.

### Rutas y controladores

En `clientes.routes.js` y `prestamos.routes.js` aparecen:

- `Router()` de Express.
- Métodos `get`, `post`, `put`, `patch` y `delete`.
- Rutas con parámetros como `/:id`.
- Prefijos como `/api/clientes` y `/api/prestamos`.

El estilo reciente de los controladores usa funciones `async` exportadas, `req.params` para parámetros de ruta, `req.body` para datos recibidos y `res.json(...)` para responder. También aparecen códigos HTTP con `res.status(...).json(...)`. Hay ejemplos anteriores que usan `.then().catch()`, pero la aplicación reciente sigue `async/await`.

### Mongoose

En los modelos `Cliente.js` y `Prestamo.js` aparecen:

- `new mongoose.Schema(...)` y esquemas anidados.
- Tipos como `String`, `Number`, `Date` y `Schema.Types.ObjectId`.
- Reglas como `required`, `default`, `trim`, `maxlength`, `minlength`, `match`, `enum` y `unique`.
- Referencias con `ref` y lectura de datos relacionados con `.populate(...)`.
- Opciones de esquema como `collection`, `versionKey`, `autoCreate`, `autoIndex` e `id`.
- Métodos como `find`, `findById`, `findByIdAndUpdate`, `findByIdAndDelete`, `create`, `exists`, `set` y `save`; además de `.sort()` y `.select()` en consultas.

No confundan el lenguaje de la shell de MongoDB (`db.coleccion.find(...)`) con la API de Mongoose (`Modelo.find(...)`). Son formas distintas de trabajar: el archivo de la carpeta `bd` usa comandos de MongoDB; el backend usa modelos de Mongoose.

### Errores y respuestas

El middleware `errorHandler.js` maneja errores de validación, conversión de tipos, duplicados y validación de MongoDB, y devuelve respuestas JSON con códigos como `400`, `409` o `500`. En los controladores también aparecen respuestas `201` para creación y `404` cuando no se encuentra un registro.

## 4. MongoDB: qué aparece en los materiales

### 4.1 Seleccionar la base y organizar datos

Los scripts usan `use('nombreBD')` y luego `db.nombreColeccion.operacion()`. Por ejemplo, en `db_04_prestamos.mongodb.js`, las colecciones `clientes` y `prestamos` pertenecen a la base `prestamos`.

En los ejemplos se definen colecciones con `db.createCollection(...)`. Para el proyecto, el nombre requerido es `bd_juego`. La creación y estructura definitiva debe quedar en `bd/bd.mongodb.js`.

Los nombres de colecciones y arreglos aparecen normalmente en plural: `clientes`, `prestamos`, `pagos`. Para nombres de campos, el material de buenas prácticas recomienda escoger `camelCase` o `snake_case` y mantenerlo consistente; preferir nombres descriptivos; evitar abreviaturas crípticas, prefijos repetidos, espacios y caracteres especiales; y mantener una estructura homogénea en cada colección. La carpeta de referencia es `programa_02_buenas_practicas`.

### 4.2 Tipos de datos

En `programa_01_tipos_de_datos.mongodb.js` aparecen:

- `string`, `int`, `long`, `double` y `bool`.
- Arreglos (`array`) y objetos embebidos (`object`).
- `objectId`, incluida la creación de `new ObjectId()`.
- Fechas con `new Date()` e `ISODate(...)`.
- `null`.
- Expresiones regulares.
- Datos binarios (`BinData`).

También se conserva `_id` por defecto. Se muestran `NumberInt(...)` y `NumberLong(...)` para especificar tipos numéricos.

### 4.3 Modelado: embebido, referenciado e híbrido

Los ejemplos explican tres formas de representar relaciones:

- **Embebida:** guardar documentos relacionados como objetos o elementos dentro de un arreglo del documento principal. En `prestamos`, los pagos se modelan como un arreglo embebido.
- **Referenciada:** guardar el `_id` de otro documento en un campo, como `cliId` o `carreraId`.
- **Híbrida:** combinar ambas estrategias según los datos y las consultas necesarias.

En MongoDB, se consulta un campo anidado con notación de punto, por ejemplo `'pagos.metodo'`. Para el proyecto, tendrán que elegir y justificar el enfoque para personajes, armas, accesorios, usuarios y compras según su diseño. La relación de ejemplo de préstamos está en `db_04_prestamos.mongodb.js`; el ejemplo con opciones de modelado está en `db_01_agenda.mongodb.js`.

### 4.4 Validadores `$jsonSchema`

El tema central de validación está en `programa_03_validacion.mongodb.js` y también se aplica en `db_03_librerias.mongodb.js` y `db_04_prestamos.mongodb.js`.

Lo que aparece:

- `validator: { $jsonSchema: ... }`.
- `bsonType` para definir tipos BSON.
- `required` para campos obligatorios.
- `properties` para describir los campos.
- `minimum` y `maximum` para límites numéricos.
- `minLength` y `maxLength` para longitud de texto.
- `pattern` para validar texto con una expresión regular.
- `enum` para limitar valores a una lista permitida.
- Arreglos con `items`, y límites `minItems` y `maxItems` en ejemplos de prácticas.
- Subdocumentos descritos con `bsonType: 'object'`.
- Tipos alternativos, por ejemplo `['string', 'null']` o `['date', 'null']`.
- `validationLevel`: `strict`, `moderate` y `off`, explicados en el material.
- `validationAction`: `error` y `warn`.
- `db.runCommand({ collMod: ... })` para modificar un validador existente.

Algunos archivos usan `description` para explicar qué representa cada campo. En los esquemas de préstamos hay validación tanto de los campos del documento como de los elementos del arreglo `pagos`.

### 4.5 Índices

Se definen con `db.coleccion.createIndex(...)`. En los ejemplos aparecen:

- Índices ascendentes con `1`.
- Índices compuestos con más de un campo.
- Nombres personalizados con la opción `name`.
- `unique: true` para impedir valores duplicados.
- `sparse: true` junto a índices únicos cuando hay campos opcionales.
- Índices sobre campos referenciados.
- Índices sobre campos anidados, por ejemplo `'pagos.fecha'` o `'puestos.depId'`.

El ejemplo de `clientes` y `prestamos` crea índices para correo, teléfono, fechas y pagos en `db_04_prestamos.mongodb.js`. Para el proyecto, la consigna pide que definan los índices y las combinaciones únicas que necesite cada colección; no que creen un índice para cada atributo automáticamente.

### 4.6 Inserción, lectura y eliminación

En los scripts aparecen:

- `insertOne(...)` para un documento.
- `insertMany([...])` para varios.
- `findOne(...)` para devolver un documento.
- `find(...)` para consultar varios.
- `deleteMany(...)` y `.drop()` en scripts que limpian colecciones de práctica.
- `countDocuments(...)` para contar documentos.
- `find(...).toArray()` para convertir resultados en arreglo en ejemplos de shell.

Las consultas admiten filtro y proyección. La proyección usa `1` para incluir campos y `0` para excluirlos; `_id` se incluye por defecto, salvo que se ponga `_id: 0`. En una consulta también se ven `.sort()`, `.skip()` y `.limit()`.

**Cuidado:** `deleteMany({})` y `.drop()` aparecen en código de preparación o limpieza de ejercicios. Son operaciones destructivas; no deben incluirse como parte normal de la página de usuario.

### 4.7 Filtros y operadores de consulta

En `programa_05_findone_find.mongodb.js` aparecen estos grupos:

**Comparación y pertenencia**

- `$eq`, `$ne`.
- `$gt`, `$gte`, `$lt`, `$lte`.
- `$in`, `$nin`.

**Lógica**

- `$and`, `$or`, `$not`, `$nor`.
- Varias condiciones en el mismo objeto para expresar AND implícito.

**Existencia y arreglos**

- `$exists` para comprobar si existe un campo.
- `$elemMatch` para exigir que un mismo elemento de un arreglo de subdocumentos cumpla varias condiciones.
- Acceso a elementos embebidos con notación de punto.

**Orden y cantidad de resultados**

- `.sort({ campo: 1 })` o `.sort({ campo: -1 })`.
- `.skip(...)` y `.limit(...)`.

No es lo mismo buscar con `'pagos.metodo': 'efectivo'` que usar `$elemMatch` cuando hay varias condiciones: `$elemMatch` exige que las condiciones se cumplan en el mismo elemento del arreglo.

### 4.8 Inserción y modificación de arreglos

Los ejemplos usan `updateOne(...)` con `$push` para agregar uno o más elementos a un arreglo; por ejemplo, agregar pagos a un préstamo. En el código de la API anterior también aparecen `$set`, `$unset`, `$addToSet` y `$pullAll` para modificar campos o arreglos.

Esas operaciones son referencias de lo que aparece en los ejercicios y ejemplos de código. Para el proyecto, la modificación de equipo, saldo y compras deberá respetar el modelo que elijan y sus reglas de datos.

### 4.9 Agregaciones

El archivo `find_06_find_aggregate.mongodb.js` explica `aggregate([...])` y muestra estas etapas:

- `$match`: filtrar documentos.
- `$lookup`: unir datos entre colecciones mediante `from`, `localField`, `foreignField` y `as`.
- `$unwind`: separar elementos de un arreglo.
- `$addFields`: calcular o agregar campos a los resultados.
- `$group`: agrupar y calcular resultados.
- `$sort`, `$skip`, `$limit`: ordenar y limitar resultados.
- `$project`: seleccionar campos o crear campos calculados en la salida.

También aparecen expresiones y acumuladores como `$cond`, `$switch`, `$ifNull`, `$multiply`, `$sum`, `$avg`, `$max`, `$min`, `$addToSet`, `$first`, `$round`, `$toUpper`, `$toInt`, `$arrayElemAt` y `$split`.

El material recomienda poner los filtros temprano cuando sea posible y respetar las dependencias entre etapas: por ejemplo, calcular un campo antes de agrupar por él. La consigna requiere **al menos dos consultas adicionales**, pero no exige que sean agregaciones.

### 4.10 Expresiones de consultas avanzadas que también aparecen

En las prácticas de consultas, además de las operaciones básicas, aparecen `$expr` y expresiones para comparar o calcular usando campos del documento. Entre las expresiones que aparecen en esos archivos están:

- Aritmética: `$sum`, `$subtract`, `$multiply`, `$divide`, `$round`, `$mod`, `$add`, `$abs`, `$pow`, `$sqrt`, `$floor`, `$ceil`, `$log10`.
- Fechas: `$year`, `$dayOfYear`, `$dayOfMonth`, `$dayOfWeek`, `$month`, `$week`, `$hour`, `$minute`, `$second`, `$dateTrunc`, `$dateDiff`, `$dateAdd`, `$dateSubtract`, `$dateToString` y `$$NOW`.
- Texto: `$toUpper`, `$toLower`, `$strLenCP`, `$concat`, `$substrCP`, `$indexOfCP`, `$split` y `$replaceAll`.
- Tipo de dato: `$type`.

Como estos operadores aparecen en los materiales de consulta, sí forman parte del repertorio documentado. Aun así, si alguno no lo trabajaron realmente en clase, aplica tu regla: **no lo incluyan hasta confirmarlo**. No necesitan usar todos para cumplir el proyecto.

## 5. Qué no usar sin confirmación

No es posible afirmar que una función de MongoDB está prohibida solo porque no aparezca en los ejemplos; pero, dado el requisito del profesor, deben tratar lo **no visto ni autorizado** como fuera de alcance. En particular, los materiales revisados no justifican añadir por cuenta propia:

- Paquetes externos o frameworks ajenos a los permitidos.
- Nuevas herramientas de consulta, ORM o validación que no se hayan trabajado.
- Operaciones o funciones de MongoDB no cubiertas en los materiales listados arriba.
- Técnicas de despliegue o arquitectura que no formen parte de las indicaciones del curso.

Confirmaste que **Vue, Axios, Vue Router y Vite** están permitidos para el cliente; también están autorizados `dotenv` y `nodemon`. Las dependencias y los pasos de instalación por carpeta están documentados en [Preparar dependencias de Node.js](#preparar-dependencias-de-nodejs).

El material antiguo de API también importa `Joi`; no lo tomaría como permiso para usarlo en el proyecto final. Aunque `fetch` está disponible en el navegador, Axios está autorizado y puede usarse para las peticiones del cliente.

## 6. Estilos de nombres y módulos: una diferencia importante

Los ejemplos antiguos de API usan CommonJS (`require`, `module.exports`), mientras que la aplicación reciente usa módulos ES (`import`, `export`) con `"type": "module"`. No mezclen ambos estilos en los mismos archivos. Para continuar el backend reciente, el ejemplo de préstamos sigue módulos ES; para Vue también se usan imports y exports ES.

**Resumen práctico:** para MongoDB, basen el diseño en documentos, referencias o subdocumentos; validen estructura con `$jsonSchema`; creen índices justificados; implementen consultas con las operaciones y operadores vistos; y mantengan `bd_juego` y `bd/bd.mongodb.js`. Para la aplicación, mantengan Vue, Axios, Vue Router y Vite en el cliente, y Express, Mongoose y `dotenv` en el servidor; `nodemon` es una dependencia de desarrollo del servidor.