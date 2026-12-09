<script setup>
import { ref, computed } from 'vue';

const props = defineProps(['jugador', 'catalogo', 'personajes']);
const emit = defineEmits(['accion']);

const orden = ref('potenciaDestruccionTotal');

const ordenados = computed(() =>
  [...props.personajes].sort((a, b) => b[orden.value] - a[orden.value])
);

const ruta = computed(() => `usuarios/${props.jugador._id}/personajes`);

const yaAdquirido = (catalogoId) =>
  props.personajes.some(
    (x) => String(x.personajeCatalogoId ?? x.personajeCatalogo) === catalogoId
  );
</script>

<template>
  <label>
    Ordenar por
    <select v-model="orden">
      <option value="potenciaDestruccionTotal">Destrucción</option>
      <option value="potenciaDefensaTotal">Defensa</option>
    </select>
  </label>

  <div class="grid">
    <article v-for="p in ordenados" :key="p._id">
      <h2>{{ p.nombre }}</h2>
      <p>
        Destrucción {{ p.potenciaDestruccionTotal }} · Defensa
        {{ p.potenciaDefensaTotal }}
      </p>
      <p v-if="!p.equipo.length">Sin equipo</p>
      <div v-for="e in p.equipo" :key="e._id">
        {{ e.nombre }}
        <button
          type="button"
          @click="emit('accion', `compras/${p._id}/equipo/${e._id}`, 'DELETE')"
        >
          Vender por {{ e.costoCompra }}
        </button>
      </div>
      <button
        type="button"
        @click="emit('accion', `${ruta}/${p._id}`, 'DELETE')"
      >
        Retirar personaje y recuperar inversión
      </button>
    </article>
  </div>

  <h2>Adquirir personajes</h2>
  <div class="grid">
    <article
      v-for="p in catalogo.personajes.filter((x) => x.activo)"
      :key="p._id"
    >
      <h3>{{ p.nombre }}</h3>
      <p>{{ p.descripcion }}</p>
      <button
        type="button"
        :disabled="yaAdquirido(p._id)"
        @click="emit('accion', ruta, 'POST', { personajeCatalogoId: p._id })"
      >
        {{ yaAdquirido(p._id) ? 'Adquirido' : 'Adquirir gratis' }}
      </button>
    </article>
  </div>
</template>
