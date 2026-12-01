const cartelera = document.getElementById('cartelera')

// 1. Cambiar el título
document.getElementById('titulo').textContent = 'Cartelera de esta semana'

// 2. Crear películas
function crearPelicula(titulo, sala, hora) {
  const li = document.createElement('li')
  li.textContent = titulo
  li.classList.add('pelicula')
  li.dataset.sala = sala
  li.dataset.hora = hora
  li.dataset.estado = 'activa'
  return li
}
cartelera.append(crearPelicula('Planeta azul', 2, '17:30'))
cartelera.prepend(crearPelicula('El tren de medianoche', 1, '16:00'))
console.log('Películas tras añadir:', cartelera.children.length)

// 3. Cambiar la hora de una película
function cambiarHora(titulo, nuevaHora) {
  let encontrada = false
  document.querySelectorAll('.pelicula').forEach((p) => {
    if (p.textContent === titulo) {
      p.setAttribute('data-hora', nuevaHora)
      encontrada = true
    }
  })
  return encontrada
}
console.log('La última ola:', cambiarHora('La última ola', '21:00'))
console.log('No existe:', cambiarHora('No existe', '18:00'))

// 4. Eliminar las canceladas
function eliminarCanceladas() {
  let eliminadas = 0
  document.querySelectorAll('.pelicula').forEach((p) => {
    if (p.dataset.estado === 'cancelada') {
      p.remove()
      eliminadas++
    }
  })
  return eliminadas
}
console.log('Canceladas eliminadas:', eliminarCanceladas())

// 5. Eliminar una película por su título
function eliminarPorTitulo(titulo) {
  let eliminada = false
  document.querySelectorAll('.pelicula').forEach((p) => {
    if (p.textContent === titulo) {
      p.remove()
      eliminada = true
    }
  })
  return eliminada
}
console.log('Noche de tormenta:', eliminarPorTitulo('Noche de tormenta'))
console.log('No existe:', eliminarPorTitulo('No existe'))

// 6. Vaciar los avisos y añadir uno nuevo
const avisos = document.getElementById('avisos')
avisos.replaceChildren()
const aviso = document.createElement('li')
aviso.textContent = 'Cartelera actualizada'
avisos.append(aviso)
console.log('Avisos:', avisos.children.length)

// 7. Resumen
function actualizarResumen() {
  const total = document.querySelectorAll('.pelicula').length
  document.getElementById('resumen').textContent =
    'Películas en cartelera: ' + total
}
actualizarResumen()

// 8. Comprobación final
document.querySelectorAll('.pelicula').forEach((p) => {
  console.log(p.textContent, '- Sala', p.dataset.sala, '-', p.dataset.hora)
})
console.log(document.getElementById('resumen').textContent)
