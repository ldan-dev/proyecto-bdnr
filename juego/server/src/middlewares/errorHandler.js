export function manejadorErrores(err, req, res, next){
    if (err.name === 'ValidationError'){
        const detalles = Object.values(err.errors).map((e) => e.message);
        return res.status(400).json({mensaje: 'Datos inválidos', detalles});
    }
    if (err.name === 'CastError'){
        return res.status(400).json({mensaje: `Valor inválido para "${err.path}"`});
    }
    if (err.code == 11000){
        const campo = Object.keys(err.keyPattern ?? {})[0] ?? 'campo';
        return res.status(409).json({mensaje: `Ya existe un registro con ese campo ${campo}`});
    }
    if (err.code == 121){
        return res.status(400).json({mensaje: 'El documento no cumple con el esquema de MongoDB'});
    }
    if (err.code === 13 || err.codeName === 'Unauthorized'){
        return res.status(503).json({
            mensaje: 'MongoDB no autorizó la operación. Revisa las credenciales y authSource de MONGODB_URI en juego/server/.env.'
        });
    }
    console.error(err);
    res.status(500).json({mensaje: 'Error interno del servidor'});
}
