<script setup>
import { ref, computed, watch } from 'vue'
const props = defineProps(['catalogo'])
const emit = defineEmits(['accion'])
const tipo = ref('personajes'), ficha = ref({})
const potencia = computed(()=>tipo.value==='armas'?'potenciaDestruccion':'potenciaDefensa')
function nuevo(){ ficha.value={nombre:'', activo:true} }
watch(tipo,nuevo,{immediate:true})
function guardar(){
  const {_id,...datos}=ficha.value
  emit('accion','catalogo/'+tipo.value+(_id?'/'+_id:''),_id?'PUT':'POST',datos)
}
</script>
<template>
<label>Catálogo
  <select v-model="tipo">
    <option v-for="(_, t) in catalogo" :key="t" :value="t">
      {{ t[0].toUpperCase() + t.slice(1) }}
    </option>
  </select>
</label>
<div class="grid"><article v-for="x in catalogo[tipo]" :key="x._id"><h3>{{ x.nombre }}</h3><p>{{ x.descripcion || x.categoria }} · {{ x.activo?'Activo':'Inactivo' }}</p><p v-if="tipo!=='personajes'">{{ x.costo }} créditos · Potencia {{ x[potencia] }}</p><button @click="ficha={...x}">Editar</button> <button @click="emit('accion','catalogo/'+tipo+'/'+x._id,'DELETE')">Eliminar</button></article></div>
<form @submit.prevent="guardar"><h2>{{ ficha._id?'Editar registro':'Nuevo registro' }}</h2><label>Nombre <input required v-model.trim="ficha.nombre"></label>
<label v-if="tipo==='personajes'">Descripción <input required v-model.trim="ficha.descripcion"></label><template v-else><label>Categoría <input required v-model.trim="ficha.categoria"></label><label>Costo <input type="number" min="0" step="any" required v-model.number="ficha.costo"></label><label>Potencia <input type="number" min="0" step="any" required v-model.number="ficha[potencia]"></label></template>
<label><input type="checkbox" v-model="ficha.activo"> Activo</label><button>Guardar</button> <button type="button" @click="nuevo">Limpiar formulario</button></form></template>
