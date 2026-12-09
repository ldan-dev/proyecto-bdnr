// Compras Controller - DLGZ
/*
En este controlador colocamos la lógica para comprar varios artículos al mismo tiempo, vender
equipo y obtener las consultas (por fecha, los artículos más utilizados y lo invertido por
personaje). Primero se revisa que todo exista y alcance el saldo antes de
descontar dinero o guardar en los arreglos embebidos de Usuario, usando lo
visto en clase con Mongoose y aggregate.
*/

import Accesorio from '../models/Accesorio.js';
import Arma from '../models/Arma.js';
import Usuario from '../models/Usuario.js';
import mongoose from 'mongoose';

// Primero obtenemos el usuario del juego
const obtenerJugador = async() => {
    return await Usuario.findOne({nombre: 'Jugador'});
};


// Comprar uno o más artículos en una sola transacción
export const comprarArticulos = async (req, res) =>{
    const{articulos} = req.body;

    // Validamos que llegue un arreglo con al menos un elemento
    if(!Array.isArray(articulos) || articulos.length === 0)
        return res.status(400).json({
            mensaje: 'Debe seleccionar al menos un artículo para comprar'
        });

    const usuario= await obtenerJugador();

    if(!usuario)
        return res.status(404).json({
            mensaje: 'No se encontró al jugador'
        });

    const articulosListos = [];
    let total = 0;

    // Validar y alistar los artículos antes de realizar la compra calculando el total

    for(const articulo of articulos){

        if (!articulo || typeof articulo !== 'object') {
            return res.status(400).json({ mensaje: 'Cada artículo debe ser un objeto válido' });
        }
        const{personajeId, tipo, articuloCatalogoId} = articulo;
        
        // Validamos que el tipo sea arma o accesorio y el formato ObjectId
        if(
            !mongoose.isValidObjectId(personajeId) ||
            !mongoose.isValidObjectId(articuloCatalogoId) ||
            !['arma', 'accesorio'].includes(tipo)
        ){
            return res.status(400).json({
                mensaje: 'Revise que los datos de todos los artículos sean válidos'
            });
        }

        // .id() busca un subdocumento por _id dentro del arreglo embebido personajes
        const personaje = usuario.personajes.id(personajeId);

        if(!personaje)
            return res.status(404).json({
                mensaje: 'Uno de los personajes no pertenece al jugador'
            });

        // Seleccionamos el modelo según el tipo
        const ModeloArticulo = tipo ==='arma' ? Arma:Accesorio;

        const articuloCatalogo = await ModeloArticulo.findById(
            articuloCatalogoId
        );

        if (!articuloCatalogo || !articuloCatalogo.activo)
            return res.status(404).json({
                mensaje: 'Alguno de los artículos no existe o está inactivo'
            });

        // Copia de los datos del catalogo
        // costoCompra guarda lo que se pagó hoy
        const equipo = {
            tipo,
            articuloCatalogoId: articuloCatalogo._id,
            nombre: articuloCatalogo.nombre,
            costoCompra: articuloCatalogo.costo,
            potenciaDestruccion: tipo === 'arma' ? articuloCatalogo.potenciaDestruccion : 0,
            potenciaDefensa: tipo === 'accesorio' ? articuloCatalogo.potenciaDefensa: 0
        };

        articulosListos.push({
            personaje,
            equipo,
            articuloCatalogo
        });

        total += articuloCatalogo.costo;
    }

    // Verificamos que el jugador tenga saldo suficiente
    if (usuario.saldo <total)
        return res.status(400).json({
            mensaje: 'No tiene saldo suficiente para hacer la compra',
            saldoDisponible: usuario.saldo,
            totalCompra: total
        });

    // Se descuenta el importe total y se asigna el equipo
    usuario.saldo -= total;

    const articulosCompra = [];

    // Agregamos los artículos comprados al equipo de cada personaje
    for (const listo of articulosListos){
        const{personaje, equipo, articuloCatalogo} = listo;
        personaje.equipo.push(equipo);

        // Recuperamos el subdocumento recién agregado para obtener su _id generado por Mongoose
        const equipoAgregado = personaje.equipo[personaje.equipo.length -1];

        articulosCompra.push({
            equipoId: equipoAgregado._id,
            personajeId: personaje._id,
            personajeNombre: personaje.nombre,
            tipo: equipo.tipo,
            articuloCatalogoId: articuloCatalogo._id,
            articuloNombre: articuloCatalogo.nombre,
            costo: articuloCatalogo.costo
        });
    }
    
    // Se registra la transacción en el historial
    usuario.compras.push({
        fecha: new Date(),
        articulos: articulosCompra
    });

    await usuario.save();

    res.status(201).json({
        mensaje: 'La compra se realizó correctamente',
        total,
        saldoRestante: usuario.saldo,
        articulos: articulosCompra
    });
};


// Poder vender un artículo
export const venderArticulo = async(req, res) =>{
    const {personajeId, equipoId} = req.params;

    if(
        !mongoose.isValidObjectId(personajeId) ||
        !mongoose.isValidObjectId(equipoId)
    ){
        return res.status(400).json({
            mensaje: 'Los identificadores no son válidos'
        });
    }

    const usuario = await obtenerJugador();
    if(!usuario)
        return res.status(404).json({
            mensaje: 'No se encontró al jugador'
        });

       const personaje = usuario.personajes.id(personajeId);
       
       if(!personaje)
            return res.status(404).json({
                mensaje: 'Personaje no encontrado'
            });
        
        const equipo = personaje.equipo.id(equipoId);

        if(!equipo)
            return res.status(404).json({
                mensaje: 'El artículo no se encuentra dentro del equipo del personaje'
            });

        // Se guardan los datos antes de eliminar el artículo, especialmente el costo original
        const costoDevuelto = equipo.costoCompra;
        const nombreArticulo = equipo.nombre;

        // Se elimina el artículo del equipo y se devuelve el costo original al jugador
        equipo.deleteOne();
        usuario.saldo += costoDevuelto;

        await usuario.save();

        res.json({
            mensaje: 'El artículo se vendió correctamente',
            articulo: nombreArticulo,
            dineroDevuelto: costoDevuelto,
            saldoRestante: usuario.saldo
        });
};


// Consultar las compras de una fecha
export const consultarComprasPorFecha = async(req, res) =>{
    const {fecha} = req.query;

    if(!fecha || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)){
        return res.status(400).json({
            mensaje: 'Proporcione una fecha válida con formato YYYY-MM-DD'
        });
    }

    // Obtenemos el inicio del día en hora local del servidor
    const[anio, mes, dia] = fecha.split('-').map(Number);
    const inicio = new Date(anio, mes-1, dia);

    // Comprobamos que la fecha existe
    if(
        inicio.getFullYear() !== anio ||
        inicio.getMonth() !== mes-1 ||
        inicio.getDate() !== dia
    ){
        return res.status(400).json({
            mensaje: 'La fecha indicada no existe'
        });
    }

    // Después obtenemos el inicio del día siguiente para definir el intervalo

    const fin = new Date(anio, mes-1, dia+1);

    const usuario = await obtenerJugador();

    if(!usuario)
        return res.status(404).json({
            mensaje: 'Jugador no encontrado'
        });

    const resultados = await Usuario.aggregate([
        // Seleccionamos el documento del jugador
        {$match: {nombre: 'Jugador'}},
        // Separamos el arreglo de compras
        {$unwind: '$compras'},
        // Conservamos solo las compras con fecha dentro del intervalo
        {
            $match: {
                'compras.fecha': {$gte: inicio, $lt: fin}
            }
        },
        // Separamos los artículos de cada compra
        {$unwind: '$compras.articulos'},
        // Datos a mostrar
        {
            $project: {
                _id: 0,
                fecha: '$compras.fecha',
                articulo: '$compras.articulos.articuloNombre',
                tipo: '$compras.articulos.tipo',
                costo: '$compras.articulos.costo',
                personaje: '$compras.articulos.personajeNombre'
            }
        }
    ]);

    res.json({
        fecha,
        totalArticulos: resultados.length,
        compras: resultados
    })
};



// Consultas adicionales:

// Consultar los artículos más utilizados 
// Muestra los artículos que aparecen con más frecuencia en el equipo actual de los personajes

export const obtenerArticulosMasUtilizados = async (req, res) => {
    const resultados = await Usuario.aggregate([
        // 1. Filtramos el documento del jugador principal
        {$match: {nombre: 'Jugador'}},
        // Utilizamos doble $unwind porque equipo está dentro de cada elemento de personajes
        // 2. Descomponemos el arreglo de personajes para que sea un documento por personaje
        {$unwind: '$personajes'},
        // 3. Descomponemos el equipo de cada personaje para que sea un documento por artículo
        {$unwind: '$personajes.equipo'},
        // 4. Agrupamos por artículo para contar cuántas veces está equipado
        {
            $group:{
                _id: {
                    tipo: '$personajes.equipo.tipo',
                    articuloCatalogoId: '$personajes.equipo.articuloCatalogoId',
                    nombre: '$personajes.equipo.nombre'
                },
                cantidadEquipada: {$sum: 1},
                valorTotalEquipado: {
                    $sum: '$personajes.equipo.costoCompra'
                }
            }
        },
        // 5. Ordenamos antes de $project de mayor a menor cantidad y luego de forma alfabética
        {
            $sort: {
                cantidadEquipada: -1,
                '_id.nombre': 1,
                '_id.tipo': 1
            }
        },
        // 6. Damos un formato limpio quitando _id 
        {
            $project:{
                _id: 0,
                tipo: '$_id.tipo',
                articuloCatalogoId: '$_id.articuloCatalogoId',
                nombre: '$_id.nombre',
                cantidadEquipada: 1,
                valorTotalEquipado: 1 
            }
        }
    ]);

    res.json(resultados);
};


// Consultar la inversión actual en el equipo de cada personaje

export const obtenerInversionPorPersonaje = async (req, res) => {
    const resultados = await Usuario.aggregate([
        // 1. Filtramos el documento del jugador principal
        {$match: {nombre: 'Jugador'}},
        // 2. Separamos cada personaje adquirido por el jugador
        {$unwind: '$personajes'},
        // 3. Separamos cada artículo que el personaje tiene en su equipo actual
        {$unwind: '$personajes.equipo'},
        // 4. Agrupamos por personaje para contar sus artículos y sumar el costo
        {
            $group:{
                _id: '$personajes._id',
                personaje: {$first: '$personajes.nombre'},
                cantidadArticulos: {$sum: 1},
                inversionActual: {$sum: '$personajes.equipo.costoCompra'}
            }
        },
        // 5. Ordenamos los personajes por mayor a menor inversión y por nombre
        {
            $sort:{
                inversionActual: -1,
                personaje: 1
            }
        },
        // 6. Damos formato final
        {
            $project:{
                _id: 0,
                personajeId: '$_id',
                personaje: 1,
                cantidadArticulos: 1,
                inversionActual: 1
            }
        }

    ]);

    res.json(resultados);
};