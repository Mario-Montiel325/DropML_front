import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import RutaProtegida from '@/components/RutaProtegida';
import { api } from '@/lib/api';
import { sacarLista, cargarCatalogos, cargarAlcaldias, mapaPorId, nombreRelacion } from '@/lib/admin';
import estilos from '@/styles/Admin.module.css';

const ESTADOS = { nueva: 'Nueva', antigua: 'Antigua', danada: 'Dañada' };

function ContenidoColonias() {
  const [colonias, setColonias] = useState(null);
  const [mapas, setMapas] = useState({ alcaldias: new Map(), materiales: new Map(), superficies: new Map() });
  const [error, setError] = useState('');
  const [filtroAlcaldia, setFiltroAlcaldia] = useState('');
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    let vigente = true;
    Promise.all([api('/api/admin/colonias'), cargarCatalogos(), cargarAlcaldias()])
      .then(([cuerpo, catalogos, alcaldias]) => {
        if (!vigente) return;
        setColonias(sacarLista(cuerpo, 'colonias'));
        setMapas({
          alcaldias: mapaPorId(alcaldias),
          materiales: mapaPorId(catalogos.materiales),
          superficies: mapaPorId(catalogos.superficies),
        });
      })
      .catch((e) => {
        if (vigente) setError(e.message);
      });
    return () => {
      vigente = false;
    };
  }, []);

  // Alcaldías que aparecen en las colonias, para el filtro
  const opcionesAlcaldia = useMemo(() => {
    const vistas = new Map();
    for (const c of colonias ?? []) vistas.set(String(c.alcaldiaId), nombreRelacion(c, 'alcaldia', mapas.alcaldias));
    return [...vistas.entries()].sort((a, b) => a[1].localeCompare(b[1], 'es'));
  }, [colonias, mapas]);

  const filas = useMemo(() => {
    if (!colonias) return [];
    const texto = busqueda.trim().toLowerCase();
    return colonias
      .map((c) => ({ ...c, alcaldiaTexto: nombreRelacion(c, 'alcaldia', mapas.alcaldias) }))
      .filter((c) => !filtroAlcaldia || String(c.alcaldiaId) === filtroAlcaldia)
      .filter((c) => !texto || String(c.nombre ?? '').toLowerCase().includes(texto))
      .sort(
        (a, b) =>
          a.alcaldiaTexto.localeCompare(b.alcaldiaTexto, 'es') ||
          String(a.nombre).localeCompare(String(b.nombre), 'es')
      );
  }, [colonias, mapas, filtroAlcaldia, busqueda]);

  return (
    <>
      <Head>
        <title>Datos precargados · DropML</title>
      </Head>
      <section className={estilos.pagina}>
        <div className={estilos.encabezadoAdmin}>
          <div>
            <h1>Datos precargados</h1>
            <p className="texto-suave">Colonias por alcaldía con sus datos de tubería, zona, lluvia y población.</p>
          </div>
          <Link href="/admin/nueva-colonia" className="boton">Nueva colonia</Link>
        </div>

        <div className={estilos.filtros}>
          <select value={filtroAlcaldia} onChange={(e) => setFiltroAlcaldia(e.target.value)} aria-label="Filtrar por alcaldía">
            <option value="">Todas las alcaldías</option>
            {opcionesAlcaldia.map(([id, nombre]) => (
              <option key={id} value={id}>{nombre}</option>
            ))}
          </select>
          <input
            type="search"
            placeholder="Buscar colonia…"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            aria-label="Buscar colonia"
          />
        </div>

        {error && <p className="error">{error}</p>}
        {!error && colonias === null && <p className="texto-suave">Cargando colonias…</p>}
        {colonias && filas.length === 0 && <p className="texto-suave">No hay colonias que coincidan.</p>}

        {filas.length > 0 && (
          <>
            <p className={estilos.contador}>{filas.length} colonias</p>
            <div className={estilos.tablaScroll}>
              <table className={estilos.tabla}>
                <thead>
                  <tr>
                    <th>Colonia</th>
                    <th>Alcaldía</th>
                    <th>Diámetro (m)</th>
                    <th>Material</th>
                    <th>Pendiente (%)</th>
                    <th>Estado</th>
                    <th>Área (ha)</th>
                    <th>Superficie</th>
                    <th>Periodo (años)</th>
                    <th>Intensidad (mm/h)</th>
                    <th>Viviendas/año</th>
                    <th>Densidad (hab/ha)</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filas.map((c) => (
                    <tr key={c.id}>
                      <td>{c.nombre}</td>
                      <td>{c.alcaldiaTexto}</td>
                      <td>{c.diametroM}</td>
                      <td>{nombreRelacion(c, 'material', mapas.materiales)}</td>
                      <td>{c.pendientePct}</td>
                      <td>{ESTADOS[c.estadoTuberia] ?? c.estadoTuberia}</td>
                      <td>{c.areaHa}</td>
                      <td>{nombreRelacion(c, 'superficie', mapas.superficies)}</td>
                      <td>{c.periodoRetorno}</td>
                      <td>{c.intensidadMmh}</td>
                      <td>{c.viviendasNuevas}</td>
                      <td>{c.densidadHabHa}</td>
                      <td><Link href={`/admin/colonias/${c.id}`}>Editar</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        <p><Link href="/admin">← Volver al panel</Link></p>
      </section>
    </>
  );
}

export default function AdminColonias() {
  return (
    <RutaProtegida soloAdmin>
      <ContenidoColonias />
    </RutaProtegida>
  );
}