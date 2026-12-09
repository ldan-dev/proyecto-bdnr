import axios from 'axios';

const clienteHttp = axios.create({ baseURL: '/api' });

export const api = (ruta, metodo = 'GET', datos) =>
  clienteHttp({
    url: ruta.replace(/^\/+/, ''),
    method: metodo,
    data: datos
  }).then((r) => r.data);

export const catalogoApi = {
  listar: (tipo, params = {}) =>
    api(`catalogo/${tipo}?${new URLSearchParams(params).toString()}`),
  crear: (tipo, datos) => api(`catalogo/${tipo}`, 'POST', datos),
  actualizar: (tipo, id, datos) => api(`catalogo/${tipo}/${id}`, 'PUT', datos),
  eliminar: (tipo, id) => api(`catalogo/${tipo}/${id}`, 'DELETE')
};

export const usuariosApi = {
  listar: () => api('usuarios'),
  obtener: (id) => api(`usuarios/${id}`),
  actualizar: (id, datos) => api(`usuarios/${id}`, 'PUT', datos),
  listarPersonajes: (usuarioId, params = {}) => {
    const query = new URLSearchParams(params).toString();
    return api(`usuarios/${usuarioId}/personajes${query ? `?${query}` : ''}`);
  },
  agregarPersonaje: (usuarioId, datos) =>
    api(`usuarios/${usuarioId}/personajes`, 'POST', datos),
  eliminarPersonaje: (usuarioId, personajeId) =>
    api(`usuarios/${usuarioId}/personajes/${personajeId}`, 'DELETE')
};

export const comprasApi = {
  comprar: (datos) => api('compras', 'POST', datos),
  venderEquipo: (personajeId, equipoId) =>
    api(`compras/${personajeId}/equipo/${equipoId}`, 'DELETE'),
  porFecha: (fecha) => api(`compras/fecha?fecha=${encodeURIComponent(fecha)}`),
  masUtilizados: () => api('compras/mas-utilizados'),
  inversionPorPersonaje: () => api('compras/inversion-personaje')
};

export function mensajeError(e) {
  const d = e.response?.data;
  if (!d) {
    return e.message || 'No se pudo conectar al servidor';
  }
  return d.detalles?.length ? d.detalles.join('. ') : d.mensaje;
}