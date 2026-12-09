<script setup>
import {ref, computed, watch} from 'vue'
import {api} from '../services/app'
const props=defineProps(['personajes','catalogo','jugador'])
const emit=defineEmits(['accion'])
const destino=ref(props.personajes[0]?._id || '')
const carrito=ref([])
const total=computed(()=>carrito.value.reduce((s,x)=>s+x.costo,0))
const fecha=ref(''), informe=ref([]), estado=ref(''), consulta=ref('fecha')
function comprar(){
  emit('accion','compras','POST',{articulos:carrito.value.map(({personajeId,tipo,articuloCatalogoId})=>({personajeId,tipo,articuloCatalogoId}))})
}
watch(()=>props.jugador,()=>{carrito.value=[]; informe.value=[]; estado.value=''})
async function consultar(){
  estado.value='Consultando…'
  informe.value=[]
  try {
    const respuesta=await api('compras/'+consulta.value+(consulta.value==='fecha'?'?fecha='+fecha.value:''))
    informe.value=respuesta.compras || respuesta
    estado.value=informe.value.length?'':'Sin resultados.'
  } catch(error){estado.value=error.message}
}
</script>
<template><label>Equipar a <select v-model="destino"><option v-for="p in personajes" :value="p._id">{{ p.nombre }}</option></select></label><p v-if="!destino">Adquiere un personaje para comprar equipo.</p>
<section v-for="grupo in ['armas','accesorios']"><h2>{{ grupo==='armas'?'Armas':'Accesorios' }}</h2><div class="grid"><article v-for="x in catalogo[grupo].filter(a=>a.activo)" :key="x._id"><h3>{{ x.nombre }}</h3><p>{{ x.costo }} créditos · {{ grupo==='armas'?'Destrucción':'Defensa' }} {{ x.potenciaDestruccion ?? x.potenciaDefensa }}</p><button :disabled="!destino" @click="carrito.push({nombre:x.nombre,costo:x.costo,personajeId:destino,tipo:grupo==='armas'?'arma':'accesorio',articuloCatalogoId:x._id})">Añadir al carrito</button></article></div></section>
<section><h2>Carrito</h2><p v-if="!carrito.length">Tu carrito está vacío.</p><p v-for="(x,i) in carrito">{{ x.nombre }} · {{ personajes.find(p=>p._id===x.personajeId)?.nombre }} <button @click="carrito.splice(i,1)">Quitar</button></p><button :disabled="!carrito.length || total>jugador.saldo" @click="comprar">Comprar por {{ total }} créditos</button><p v-if="total>jugador.saldo">Saldo insuficiente.</p></section>
<form @submit.prevent="consultar"><h2>Consultas</h2><select aria-label="Consulta" v-model="consulta" @change="informe=[]; estado=''"><option value="fecha">Compras por fecha</option><option value="mas-utilizados">Artículos más utilizados</option><option value="inversion-personaje">Inversión por personaje</option></select> <input v-if="consulta==='fecha'" aria-label="Fecha" required type="date" v-model="fecha"> <button>Consultar</button><p role="status">{{ estado }}</p><ul><li v-for="r in informe">{{ r.articulo || r.nombre || r.personaje }} · {{ consulta==='fecha'?r.personaje+' · '+r.costo+' créditos':consulta==='mas-utilizados'?r.cantidadEquipada+' equipados':r.inversionActual+' créditos' }}</li></ul></form></template>
