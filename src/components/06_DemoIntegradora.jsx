import { useState, useEffect } from 'react';
import ResumenKPIs from './ResumenKPIs';

// ============================================================================
// [CLAVE EXPOSICIÓN 6] DEMO INTEGRADORA DE TODAS LAS CARACTERÍSTICAS DE JSX
// ----------------------------------------------------------------------------
// Este componente reúne en un caso real de aula:
// - Fragmentos (<>...</>) y atributos camelCase (className, onClick, onChange)
// - Expresiones JS { } y estilos en línea dinámicos style={{ }}
// - Renderizado condicional (ternario + && booleano seguro)
// - Listas con .map() y key única estable
// - Comunicación mediante props y composición de componentes
// ============================================================================

const EXPEDIENTES = [
  { id: 101, nombre: 'Lucía Serrano', nota: 8.7, modulos: ['DI', 'PSP', 'AD'] },
  { id: 102, nombre: 'Marcos Vega', nota: 4.3, modulos: ['DI', 'SGE'] },
  { id: 103, nombre: 'Sofía Navarro', nota: 9.5, modulos: ['DI', 'PSP', 'AD', 'PMDM'] }
];

function TarjetaExpediente({ alumno, seleccionado, onSeleccionar }) {
  const aprobado = alumno.nota >= 5;

  return (
    <article
      className="box"
      style={{
        borderColor: seleccionado ? '#38bdf8' : '#334155',
        borderWidth: seleccionado ? '2px' : '1px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>{alumno.nombre}</h3>
        <span className={`badge ${aprobado ? 'badge-ok' : 'badge-fail'}`}>
          {aprobado ? `Aprobado (${alumno.nota})` : `Pendiente (${alumno.nota})`}
        </span>
      </div>

      {alumno.modulos.length > 0 && (
        <div className="btn-row" style={{ marginTop: '0.6rem' }}>
          {alumno.modulos.map((mod) => (
            <span key={`${alumno.id}-${mod}`} className="code-inline">
              {mod}
            </span>
          ))}
        </div>
      )}

      <div className="btn-row">
        <button type="button" className="btn" onClick={() => onSeleccionar(alumno)}>
          {seleccionado ? 'Expediente seleccionado' : 'Seleccionar expediente'}
        </button>
      </div>
    </article>
  );
}

export default function DemoIntegradora() {
  const [soloAprobados, setSoloAprobados] = useState(false);
  const [seleccionado, setSeleccionado] = useState(null);

  const [expedientes, setExpedientes] = useState(() => {
    try {
      const datos = localStorage.getItem('expedientes');
      return datos ? JSON.parse(datos) : EXPEDIENTES;
    } catch {
      return EXPEDIENTES;
    }
  });

  useEffect(() => {
    if (expedientes === EXPEDIENTES) {
      localStorage.removeItem('expedientes');
    } else {
      localStorage.setItem('expedientes', JSON.stringify(expedientes));
    }
  }, [expedientes]);

  const restablecerDatos = () => {
    localStorage.removeItem('expedientes');
    setExpedientes(EXPEDIENTES);
    setSeleccionado(null);
    setBusqueda('');
    setSoloAprobados(false);
  };
  const [nombre, setNombre] = useState('');
  const [nota, setNota] = useState('');
  const [modulos, setModulos] = useState('');

  const agregarExpediente = (e) => {
    e.preventDefault();
    if (!nombre.trim() || nota === '' || Number(nota) < 0 || Number(nota) > 10) return;
    const nuevo = {
      id: crypto.randomUUID(),
      nombre: nombre.trim(),
      nota: Number(nota),
      modulos: [...new Set(modulos.split(',').map((m) => m.trim().toUpperCase()).filter(Boolean))]
    };
    setExpedientes([...expedientes, nuevo]);
    setNombre('');
    setNota('');
    setModulos('');
    setBusqueda('');
    setSoloAprobados(false);
  };

  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState('nota-desc');

  const listaFiltrada = expedientes.filter((a) =>
    (!soloAprobados || a.nota >= 5) && a.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );
  if (orden === 'nota-desc') listaFiltrada.sort((a, b) => b.nota - a.nota);
  if (orden === 'nota-asc') listaFiltrada.sort((a, b) => a.nota - b.nota);
  if (orden === 'nombre') listaFiltrada.sort((a, b) => a.nombre.localeCompare(b.nombre));

  return (
    <>
      <section className="card">
        <h2>6. Ejemplo Integrador: Panel de Expedientes DAM2</h2>
        <p className="subtitle">
          Composición de componentes reutilizables aplicando todas las reglas de JSX.
        </p>

        <div className="btn-row" style={{ marginBottom: '1rem', alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSoloAprobados((prev) => !prev)}
          >
            {soloAprobados ? 'Mostrar todos los alumnos' : 'Filtrar solo aprobados (>= 5)'}
          </button>

          {seleccionado && (
            <span className="pill">
              Seleccionado: {seleccionado.nombre} (ID #{seleccionado.id})
            </span>
          )}
        </div>

        <form className="box" onSubmit={agregarExpediente}>
          <h3>Nuevo expediente</h3>
          <label htmlFor="nombre">Nombre completo</label>
          <input id="nombre" className="input" required value={nombre} onChange={(e) => setNombre(e.target.value)} />
          <label htmlFor="nota">Nota</label>
          <input id="nota" className="input" type="number" min="0" max="10" step="0.01" required value={nota} onChange={(e) => setNota(e.target.value)} />
          <label htmlFor="modulos">Módulos separados por comas</label>
          <input id="modulos" className="input" placeholder="DI, PSP, AD" value={modulos} onChange={(e) => setModulos(e.target.value)} />
          <button className="btn" type="submit">Añadir expediente</button>
        </form>
        <input className="input" placeholder="Buscar alumno por nombre" value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)} />
        <label htmlFor="orden">Ordenar por:</label>
        <select id="orden" className="input" value={orden} onChange={(e) => setOrden(e.target.value)}>
          <option value="nota-desc">Nota (mayor a menor)</option>
          <option value="nota-asc">Nota (menor a mayor)</option>
          <option value="nombre">Nombre (A-Z)</option>
        </select>
        <button type="button" className="btn btn-danger" onClick={restablecerDatos}>Restablecer datos iniciales</button>
        <ResumenKPIs alumnos={listaFiltrada} />
        {listaFiltrada.length === 0 && <p>No se encontraron expedientes con esos criterios</p>}
        <div className="grid-2">
          {listaFiltrada.map((alumno) => (
            <TarjetaExpediente
              key={alumno.id}
              alumno={alumno}
              seleccionado={seleccionado?.id === alumno.id}
              onSeleccionar={setSeleccionado}
            />
          ))}
        </div>

        <p className="file-hint">
          Archivo para mostrar en VS Code: <code className="code-inline">src/components/06_DemoIntegradora.jsx</code>
        </p>
      </section>
    </>
  );
}
