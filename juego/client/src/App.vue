<script setup>
import { ref, onMounted } from 'vue'
import { api, mensajeError } from './services/app'
import Catalogos from './views/CatalogosView.vue'
import Personajes from './views/PersonajesView.vue'
import Compras from './views/ComprasView.vue'

const vistas = { Personajes, Catálogos: Catalogos, Compras }
const seccion = ref('Personajes')
const jugador = ref(null)
const catalogo = ref({})
const personajes = ref([])
const ocupado = ref(false)
const mensaje = ref('')
async function cargar() {
  const usuarios = await api('usuarios')
  const actual = usuarios.find(u => u.nombre === 'Jugador')
  if (!actual) throw new Error('Carga los datos iniciales para crear al Jugador.')
  const tipos = ['personajes', 'armas', 'accesorios']
  const listas = await Promise.all(tipos.map(tipo => api('catalogo/' + tipo)))
  personajes.value = (await api('usuarios/' + actual._id + '/personajes')).personajes
  catalogo.value = Object.fromEntries(tipos.map((tipo, i) => [tipo, listas[i]]))
  jugador.value = actual
}
async function ejecutar(ruta, metodo, datos) {
  if (ocupado.value) return
  ocupado.value = true
  mensaje.value = ''
  try {
    if (ruta) {
      const resultado = await api(ruta, metodo, datos)
      mensaje.value = resultado.mensaje || 'Cambios guardados.'
    }
    await cargar()
  } catch (error) { mensaje.value = mensajeError(error) }
  finally { ocupado.value = false }
}
onMounted(() => ejecutar())
</script>
<template>
<header><strong>ARSENAL</strong><span>Panel del jugador</span><b v-if="jugador">Saldo · {{ jugador.saldo }} créditos</b></header>
<main><nav aria-label="Secciones"><button v-for="(_, nombre) in vistas" :class="{activo: seccion === nombre}" @click="seccion = nombre">{{ nombre }}</button></nav>
<h1>{{ seccion }}</h1><p role="status">{{ mensaje || (ocupado ? 'Cargando…' : '') }}</p>
<button v-if="!jugador && !ocupado" @click="ejecutar()">Reintentar conexión</button>
<fieldset v-if="jugador" :disabled="ocupado"><component :is="vistas[seccion]" :jugador="jugador" :catalogo="catalogo" :personajes="personajes" @accion="ejecutar"/></fieldset>
</main></template>
