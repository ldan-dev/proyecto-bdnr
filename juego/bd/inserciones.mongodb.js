use('bd_juego');

db.armas.insertMany([
    {
        nombre: 'Lanza Solar',
        categoria: 'Distancia',
        potenciaDestruccion: 65,
        costo: 450,
        activo: true
    },
    {
        nombre: 'Guante de Impacto',
        categoria: 'Cuerpo a Cuerpo',
        potenciaDestruccion: 40,
        costo: 300,
        activo: true
    },
    {
        nombre: 'Lanzador de Pulso',
        categoria: 'Distancia',
        potenciaDestruccion: 85,
        costo: 600,
        activo: true
    }
]);

db.accesorios.insertMany([
    {
        nombre: 'Escudo Ligero',
        categoria: 'Defensa',
        potenciaDefensa: 30,
        costo: 280,
        activo: true
    },
    {
        nombre: 'Chaleco Reforzado',
        categoria: 'Defensa',
        potenciaDefensa: 55,
        costo: 520,
        activo: true
    },
    {
        nombre: 'Visor Tactico',
        categoria: 'Estetico',
        potenciaDefensa: 0,
        costo: 120,
        activo: true
    }
]);

db.usuarios.insertOne({
    nombre: 'Jugador',
    saldo: 1500,
    personajes: [],
    compras: []
});

db.armas.insertMany([
    {
        nombre: 'Pistola Basica',
        categoria: 'Pistola',
        potenciaDestruccion: 25,
        costo: 180,
        activo: true
    },
    {
        nombre: 'Rifle de Precision',
        categoria: 'Rifle',
        potenciaDestruccion: 60,
        costo: 450,
        activo: true
    },
    {
        nombre: 'Granada de Pulso',
        categoria: 'Granada',
        potenciaDestruccion: 80,
        costo: 550,
        activo: true
    }
]);

db.accesorios.insertMany([
    {
        nombre: 'Malla Protectora',
        categoria: 'Malla',
        potenciaDefensa: 15,
        costo: 120,
        activo: true
    },
    {
        nombre: 'Chaleco Tactico',
        categoria: 'Chaleco',
        potenciaDefensa: 45,
        costo: 400,
        activo: true
    },
    {
        nombre: 'Gorra Reforzada',
        categoria: 'Gorra',
        potenciaDefensa: 0,
        costo: 80,
        activo: true
    },
    {
        nombre: 'Lentes Protectores',
        categoria: 'Lentes',
        potenciaDefensa: 5,
        costo: 100,
        activo: true
    }
]);

db.personajesCatalogo.insertMany([
    {
        nombre: 'Centella',
        descripcion: 'Personaje agil especializado en ataques rapidos.',
        activo: true
    },
    {
        nombre: 'Bastion',
        descripcion: 'Personaje resistente preparado para proteger al equipo.',
        activo: true
    },
    {
        nombre: 'Bruma',
        descripcion: 'Personaje estrategico que combina ataque y defensa.',
        activo: true
    }
]);