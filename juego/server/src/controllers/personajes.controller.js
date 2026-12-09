// Personajes Controller - VML 

import Usuario from '../models/Usuario.js'
import PersonajeCatalogo from '../models/PersonajeCatalogo.js'

const noEncontrado = (res) => res.status(404).json({mensaje: 'Jugador/Personaje no encontrado'});

// Funcion para sumar potencias del equipo de cada personaje
const calcularPotencias = (personaje) => {
    // let -> variable que va cambiando
    let potenciaDestruccionTotal = 0;
    let potenciaDefensaTotal = 0;

    // Para sumar los puntos de cada arma/accesorio
    for (const item of personaje.equipo) {
        potenciaDestruccionTotal += item.potenciaDestruccion || 0;
        potenciaDefensaTotal += item.potenciaDefensa || 0;
    }

    return {
        _id: personaje._id,
        personajeCatalogo: personaje.personajeCatalogoId,
        nombre: personaje.nombre,
        fechaAdquisicion: personaje.fechaAdquisicion,
        equipo: personaje.equipo, potenciaDestruccionTotal, potenciaDefensaTotal
    }
}

// Listar personajes con potencias calculadas y ordenadar de manera opcional
export const listar = async (req, res) => {
    const {usuarioId} = req.params;
    const {ordenarPor} = req.query; // reordenar dependiendo la petición

    // En caso de no encontrar el usuario
    const usuario = await Usuario.findById(usuarioId).select('saldo personajes')
    if(!usuario)
        return noEncontrado(res);

    // Devuelve un arreglo con los campos totales de potencias
    const personajesCalculados = usuario.personajes.map(calcularPotencias);

    //Se ordena de manera descendente para ambos casos
    if(ordenarPor === 'destruccion') {
        personajesCalculados.sort((a, b) => b.potenciaDestruccionTotal - a.potenciaDestruccionTotal);
    } else if (ordenarPor === 'defensa') {
        personajesCalculados.sort((a, b) => b.potenciaDefensaTotal - a.potenciaDefensaTotal)
    }

    res.json({
        saldo: usuario.saldo,
        personajes: personajesCalculados
    });
};

// Obtener un personaje especifico del usuario con su equipo y potencias
export const obtener = async (req, res) => {
    const {usuarioId, personajeId} = req.params;

    const usuario = await Usuario.findOne(
        {_id: usuarioId, 'personajes._id': personajeId},
        {'personajes.$' : 1 } // devolver solo la coincidencia
    );

    if (!usuario || !usuario.personajes.length) // En caso de que no exista o sea un arreglo vacio
        return noEncontrado(res);

    res.json(calcularPotencias(usuario.personajes[0]));
};

// Adquirir un personaje gratis desde el catalogo
export const agregar = async (req, res) => {
    const {usuarioId} = req.params;
    const {personajeCatalogoId} = req.body;

    if(!personajeCatalogoId)
        return res.status(400).json({mensaje: 'Falta el ID del personaje que se desea adquirir'})

    // Buscar personaje en el catalogo 
    const catalogo = await PersonajeCatalogo.findById(personajeCatalogoId);
    if(!catalogo || !catalogo.activo)
        return res.status(404).json({mensaje: 'El personaje no existe o no está disponible'})

    
    // Para no adquirir el mismo personaje dos veces
    const personajeExistente = await Usuario.exists({
        _id: usuarioId,
        'personajes.personajeCatalogoId': personajeCatalogoId
    });
    if (personajeExistente)
        return res.status(409).json({mensaje: 'Este personaje ya esta adquirido'});

    // Construccion del objeto dentro de la cuenta del usuario
    const nuevoPersonaje = {
        personajeCatalogoId: catalogo._id,
        nombre: catalogo.nombre,
        fechaAdquisicion: new Date(),
        equipo: []
    };

    // Agregar el personaje nuevo
    const usuario = await Usuario.findByIdAndUpdate(
        usuarioId,
        {
            $push: {personajes: nuevoPersonaje}
        },
        {
            new: true, 
            runValidators: true
        }
    );

    if(!usuario)
        return noEncontrado(res);

    res.status(201).json(usuario);
}

// Eliminar un personaje y devolver el costo de su equipo al saldo
export const eliminar = async (req, res) => {
    const {usuarioId, personajeId} = req.params;

    // Consultar personaje para sumar el saldo de su equipo
    const jugadorAntes = await Usuario.findOne(
        {_id: usuarioId, 'personajes._id': personajeId},
        {saldo: 1, 'personajes.$': 1}
    );

    if (!jugadorAntes || !jugadorAntes.personajes.length)
        return noEncontrado(res);

    const personajeParaEliminar = jugadorAntes.personajes[0];

    // Suma de los items de ese personaje para reembolsar saldo
    let reembolsoTotal = 0;
    for (const item of personajeParaEliminar.equipo) {
        reembolsoTotal += item.costoCompra || 0;
    }

    // Eliminamos personaje y actualizar saldo
    const usuario = await Usuario.findByIdAndUpdate(
        usuarioId,
        {
            $pull: {personajes: {_id: personajeId}},
            $set: {saldo: jugadorAntes.saldo + reembolsoTotal}
        },
        { 
            new: true 
        }
    );

    res.json(usuario);
};