import { api } from './api';

// Las respuestas pueden venir directas o dentro de una clave ({ colonias: [...] }).
export function sacarLista(cuerpo, clave) {
  if (Array.isArray(cuerpo)) return cuerpo;
  const dentro = cuerpo?.[clave] ?? cuerpo?.datos;
  return Array.isArray(dentro) ? dentro : [];
}

export function sacarObjeto(cuerpo, clave) {
  return cuerpo?.[clave] ?? cuerpo?.datos ?? cuerpo ?? null;
}

export async function cargarCatalogos() {
  const cuerpo = await api('/api/catalogos');
  const datos = cuerpo?.datos ?? cuerpo;
  return { materiales: datos?.materiales ?? [], superficies: datos?.superficies ?? [] };
}

export async function cargarAlcaldias() {
  return sacarLista(await api('/api/alcaldias'), 'alcaldias');
}

// { id -> nombre } para mostrar nombres en vez de ids
export function mapaPorId(lista) {
  return new Map(lista.map((x) => [String(x.id), x.nombre]));
}

// Nombre de algo relacionado: puede venir como texto, como objeto { nombre }, como xxxNombre o solo con su id.
export function nombreRelacion(fila, campo, mapa) {
  const v = fila?.[campo];
  if (typeof v === 'string') return v;
  if (v && typeof v === 'object' && v.nombre) return v.nombre;
  if (fila?.[`${campo}Nombre`]) return fila[`${campo}Nombre`];
  return mapa?.get(String(fila?.[`${campo}Id`])) ?? '—';
}