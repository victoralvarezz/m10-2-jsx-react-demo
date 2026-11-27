export default function ResumenKPIs({ alumnos }) {
  const total = alumnos.length;
  const media = total > 0 ? alumnos.reduce((suma, alumno) => suma + alumno.nota, 0) / total : 0;
  const aprobados = total > 0 ? alumnos.filter((a) => a.nota >= 5).length * 100 / total : 0;

  return (
    <div className="grid-2" style={{ margin: '1rem 0' }}>
      <div className="box"><h3>Total de alumnos</h3><p>{total}</p></div>
      <div className="box"><h3>Nota media del grupo</h3><p>{media.toFixed(2)}</p></div>
      <div className="box"><h3>Porcentaje de aprobados</h3><p>{aprobados.toFixed(2)} %</p></div>
    </div>
  );
}
