import datos from '../datos/datos'

const Listado = () => {
  console.log("Component Listado")
  return (
    <div>
      <h2>Listado de personas</h2>
      <ul>
        {datos.map(persona => (
          <li key={persona.id}>{persona.nombre} - {persona.edad} años</li>
        ))}
      </ul>
    </div>
  )
}
export default Listado
