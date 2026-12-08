import PersonajeCatalogo from '../models/PersonajeCatalogo.js';
import Arma from '../models/Arma.js';
import Accesorio from '../models/Accesorio.js';
import Usuario from '../models/Usuario.js';

function crearCrud({ Modelo, noEncontrado, eliminado, desactivado, enUso }) {
    const listar = async (req, res) => {
        const filtro = {};

      if (req.query.activo !== undefined)
            filtro.activo = req.query.activo === 'true';

        const elementos = await Modelo.find(filtro).sort({ nombre: 1 });
        res.json(elementos);
    };

    const obtener = async (req, res) => {
        const elemento = await Modelo.findById(req.params.id);
        if (!elemento)
            return res.status(404).json({ mensaje: noEncontrado });
        res.json(elemento);
    };

    const crear = async (req, res) => {
        const { _id, ...datos } = req.body;
        // Si no se indica, el elemento nuevo queda activo
        const elemento = await Modelo.create({ activo: true, ...datos });
        res.status(201).json(elemento);
    };

    const actualizar = async (req, res) => {
        const { _id, ...datos } = req.body;
        const elemento = await Modelo.findByIdAndUpdate(
            req.params.id,
            { $set: datos },
            { new: true, runValidators: true }
        );
        if (!elemento)
            return res.status(404).json({ mensaje: noEncontrado });
        res.json(elemento);
    };

    const eliminar = async (req, res) => {
        const elemento = await Modelo.findById(req.params.id);
        if (!elemento)
            return res.status(404).json({ mensaje: noEncontrado });

        // Si esta referenciado o en uso, se conserva y se marca como inactivo
        if (await enUso(elemento._id)) {
            elemento.activo = false;
            await elemento.save();
            return res.json({ mensaje: desactivado, elemento });
        }

        await elemento.deleteOne();
        res.json({ mensaje: eliminado });
    };

    return { listar, obtener, crear, actualizar, eliminar };
}

// Un personaje está en uso si algún usuario lo adquirio
const personajeEnUso = (id) =>
    Usuario.exists({ 'personajes.personajeCatalogoId': id });

// Un arma/accesorio está en uso si esta en el equipo de algun personaje
// o si aparece en el historial de compras de algun usuario
const articuloEnUso = (id) =>
    Usuario.exists({
        $or: [
            { 'personajes.equipo.articuloCatalogoId': id },
            { 'compras.articulos.articuloCatalogoId': id }
        ]
    });

export const personajes = crearCrud({
    Modelo: PersonajeCatalogo,
    noEncontrado: 'Personaje no encontrado',
    eliminado: 'Personaje eliminado del catálogo',
    desactivado: 'El personaje está en uso: se conservó y se marcó como inactivo',
    enUso: personajeEnUso
});

export const armas = crearCrud({
    Modelo: Arma,
    noEncontrado: 'Arma no encontrada',
    eliminado: 'Arma eliminada del catálogo',
    desactivado: 'El arma está en uso: se conservó y se marcó como inactiva',
    enUso: articuloEnUso
});

export const accesorios = crearCrud({
    Modelo: Accesorio,
    noEncontrado: 'Accesorio no encontrado',
    eliminado: 'Accesorio eliminado del catálogo',
    desactivado: 'El accesorio está en uso: se conservó y se marcó como inactivo',
    enUso: articuloEnUso
});
