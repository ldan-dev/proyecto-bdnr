use('bd_juego');

db.createCollection('personajesCatalogo', {
    validator: {
        $jsonSchema: {
            bsonType: 'object',
            required: ['nombre', 'descripcion', 'activo'],
            properties: {
                nombre: {
                    bsonType: 'string',
                    minLength: 1,
                    description: 'Nombre del personaje disponible en el catalogo'
                },
                descripcion: {
                    bsonType: 'string',
                    description: 'Descripcion del personaje'
                },
                activo: {
                    bsonType: 'bool',
                    description: 'Indica si el personaje se puede adquirir'
                }
            }
        }
    },
    validationLevel: 'strict',
    validationAction: 'error'
});
db.personajesCatalogo.createIndex({nombre: 1},{ name: 'uniNombrePersonaje', unique: true });

db.createCollection('armas', {
    validator: {
        $jsonSchema: {
            bsonType: 'object',
            required: ['nombre', 'categoria', 'potenciaDestruccion', 'costo', 'activo'],
            properties: {
                nombre: {
                    bsonType: 'string',
                    minLength: 1,
                    description: 'Nombre del arma'
                },
                categoria: {
                    bsonType: 'string',
                    minLength: 1,
                    description: 'Categoria del arma'
                },
                potenciaDestruccion: {
                    bsonType: 'number',
                    minimum: 0,
                    description: 'Potencia de destruccion del arma'
                },
                costo: {
                    bsonType: 'number',
                    minimum: 0,
                    description: 'Costo del arma'
                },
                activo: {
                    bsonType: 'bool',
                    description: 'Indica si el arma esta disponible'
                }
            }
        }
    },
    validationLevel: 'strict',
    validationAction: 'error'
});
db.armas.createIndex({nombre: 1 },{ name: 'uniNombreArma', unique: true });

db.createCollection('accesorios', {
    validator: {
        $jsonSchema: {
            bsonType: 'object',
            required: ['nombre', 'categoria', 'potenciaDefensa', 'costo', 'activo'],
            properties: {
                nombre: {
                    bsonType: 'string',
                    minLength: 1,
                    description: 'Nombre del accesorio'
                },
                categoria: {
                    bsonType: 'string',
                    minLength: 1,
                    description: 'Categoria del accesorio'
                },
                potenciaDefensa: {
                    bsonType: 'number',
                    minimum: 0,
                    description: 'Potencia de defensa del accesorio'
                },
                costo: {
                    bsonType: 'number',
                    minimum: 0,
                    description: 'Costo del accesorio'
                },
                activo: {
                    bsonType: 'bool',
                    description: 'Indica si el accesorio esta disponible'
                }
            }
        }
    },
    validationLevel: 'strict',
    validationAction: 'error'
});
db.accesorios.createIndex({ nombre: 1 },{name: 'uniNombreAccesorio', unique: true });

db.createCollection('usuarios', {
    validator: {
        $jsonSchema: {
            bsonType: 'object',
            required: ['nombre', 'saldo', 'personajes', 'compras'],
            properties: {
                nombre: {
                    bsonType: 'string',
                    minLength: 1,
                    description: 'Nombre del jugador'
                },
                saldo: {
                    bsonType: 'number',
                    minimum: 0,
                    description: 'Saldo disponible del jugador'
                },
                personajes: {
                    bsonType: 'array',
                    description: 'Personajes adquiridos por el jugador',
                    items: {
                        bsonType: 'object',
                        required: ['_id', 'personajeCatalogoId', 'nombre', 'fechaAdquisicion', 'equipo'],
                        properties: {
                            _id: {
                                bsonType: 'objectId',
                                description: 'Identificador del personaje adquirido'
                            },
                            personajeCatalogoId: {
                                bsonType: 'objectId',
                                description: 'Referencia al personaje del catalogo'
                            },
                            nombre: {
                                bsonType: 'string',
                                minLength: 1,
                                description: 'Nombre guardado al adquirir el personaje'
                            },
                            fechaAdquisicion: {
                                bsonType: 'date',
                                description: 'Fecha y hora en que se adquirio el personaje'
                            },
                            equipo: {
                                bsonType: 'array',
                                description: 'Armas y accesorios equipados',
                                items: {
                                    bsonType: 'object',
                                    required: [
                                        '_id',
                                        'tipo',
                                        'articuloCatalogoId',
                                        'nombre',
                                        'costoCompra',
                                        'potenciaDestruccion',
                                        'potenciaDefensa'
                                    ],
                                    properties: {
                                        _id: {
                                            bsonType: 'objectId',
                                            description: 'Identificador del articulo equipado'
                                        },
                                        tipo: {
                                            bsonType: 'string',
                                            enum: ['arma', 'accesorio'],
                                            description: 'Tipo de articulo'
                                        },
                                        articuloCatalogoId: {
                                            bsonType: 'objectId',
                                            description: 'Referencia al articulo del catalogo'
                                        },
                                        nombre: {
                                            bsonType: 'string',
                                            minLength: 1,
                                            description: 'Nombre guardado al realizar la compra'
                                        },
                                        costoCompra: {
                                            bsonType: 'number',
                                            minimum: 0,
                                            description: 'Costo pagado por el articulo'
                                        },
                                        potenciaDestruccion: {
                                            bsonType: 'number',
                                            minimum: 0,
                                            description: 'Potencia guardada para el articulo'
                                        },
                                        potenciaDefensa: {
                                            bsonType: 'number',
                                            minimum: 0,
                                            description: 'Defensa guardada para el articulo'
                                        }
                                    }
                                }
                            }
                        }
                    }
                },
                compras: {
                    bsonType: 'array',
                    description: 'Historial de transacciones de compra',
                    items: {
                        bsonType: 'object',
                        required: ['_id', 'fecha', 'articulos'],
                        properties: {
                            _id: {
                                bsonType: 'objectId',
                                description: 'Identificador de la transaccion'
                            },
                            fecha: {
                                bsonType: 'date',
                                description: 'Fecha y hora de la compra'
                            },
                            articulos: {
                                bsonType: 'array',
                                description: 'Articulos incluidos en la transaccion',
                                items: {
                                    bsonType: 'object',
                                    required: [
                                        'equipoId',
                                        'personajeId',
                                        'personajeNombre',
                                        'tipo',
                                        'articuloCatalogoId',
                                        'articuloNombre',
                                        'costo'
                                    ],
                                    properties: {
                                        equipoId: {
                                            bsonType: 'objectId',
                                            description: 'Identificador del articulo agregado al equipo'
                                        },
                                        personajeId: {
                                            bsonType: 'objectId',
                                            description: 'Identificador del personaje que recibio el articulo'
                                        },
                                        personajeNombre: {
                                            bsonType: 'string',
                                            minLength: 1,
                                            description: 'Nombre del personaje al momento de la compra'
                                        },
                                        tipo: {
                                            bsonType: 'string',
                                            enum: ['arma', 'accesorio'],
                                            description: 'Tipo de articulo comprado'
                                        },
                                        articuloCatalogoId: {
                                            bsonType: 'objectId',
                                            description: 'Referencia al articulo del catalogo'
                                        },
                                        articuloNombre: {
                                            bsonType: 'string',
                                            minLength: 1,
                                            description: 'Nombre del articulo al momento de la compra'
                                        },
                                        costo: {
                                            bsonType: 'number',
                                            minimum: 0,
                                            description: 'Costo registrado en la transaccion'
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    },
    validationLevel: 'strict',
    validationAction: 'error'
});
db.usuarios.createIndex({'compras.fecha': 1 },{ name: 'idxFechaCompra'});





