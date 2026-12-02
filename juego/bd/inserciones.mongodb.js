use('bd_juego');

db.armas.insertMany([
    {
        nombre: 'Pistola basica',
        categoria: 'pistola',
        potenciaDestruccion: 25,
        costo: 180,
        activo: true
    },
    {
        nombre: 'Rifle de precision',
        categoria: 'rifle',
        potenciaDestruccion: 60,
        costo: 450,
        activo: true
    },
    {
        nombre: 'Granada de pulso',
        categoria: 'granada',
        potenciaDestruccion: 80,
        costo: 550,
        activo: true
    }
]);

db.accesorios.insertMany([
    {
        nombre: 'Malla protectora',
        categoria: 'malla',
        potenciaDefensa: 15,
        costo: 120,
        activo: true
    },
    {
        nombre: 'Chaleco tactico',
        categoria: 'chaleco',
        potenciaDefensa: 45,
        costo: 400,
        activo: true
    },
    {
        nombre: 'Gorra reforzada',
        categoria: 'gorra',
        potenciaDefensa: 0,
        costo: 80,
        activo: true
    },
    {
        nombre: 'Lentes protectores',
        categoria: 'lentes',
        potenciaDefensa: 5,
        costo: 100,
        activo: true
    }
]);
