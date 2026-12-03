const filas = document.querySelectorAll('#clasificacion tbody tr')

// 1. Estilo del título con style
const titulo = document.getElementById('titulo')
titulo.style.backgroundColor = 'darkgreen'
titulo.style.color = 'white'
titulo.style.padding = '10px'
console.log('Estilo del título:', titulo.getAttribute('style'))

// 2. Marcar al líder
function marcarLider() {
  filas[0].classList.add('lider')
  return filas[0].querySelector('.nombre').textContent
}
console.log('Líder:', marcarLider())

// 3. Marcar los puestos de descenso
function marcarDescenso(n) {
  filas.forEach((fila, i) => {
    if (i >= filas.length - n) {
      fila.classList.add('descenso')
    }
  })
  return document.querySelectorAll('.descenso').length
}
console.log('Equipos en descenso:', marcarDescenso(2))

// 4. Colorear los puntos
function colorearPuntos() {
  filas.forEach((fila) => {
    const celda = fila.querySelector('.puntos')
    const puntos = Number(celda.textContent)
    if (puntos >= 20) {
      celda.style.color = 'green'
    } else if (puntos < 10) {
      celda.style.color = 'red'
    }
  })
}
colorearPuntos()

// 5. Modo oscuro
function alternarModoOscuro() {
  document.body.classList.toggle('modo-oscuro')
  return document.body.classList.contains('modo-oscuro')
}
console.log('Modo oscuro:', alternarModoOscuro())
console.log('Modo oscuro:', alternarModoOscuro())

//cambiar el tema
function cambiarTema(tema) {
  document.body.classList.value = tema
}

// 6. Ocultar un equipo
function ocultarEquipo(nombre) {
  let encontrado = false
  filas.forEach((fila) => {
    if (fila.querySelector('.nombre').textContent === nombre) {
      fila.classList.add('oculto')
      encontrado = true
    }
  })
  return encontrado
}
console.log('Lobos:', ocultarEquipo('Lobos'))
console.log('Panteras:', ocultarEquipo('Panteras'))

// 7. Resumen
const lider = document.querySelector('.lider .nombre').textContent
const descenso = document.querySelectorAll('.descenso').length
document.getElementById('resumen').textContent =
  `Líder: ${lider}. Equipos en descenso: ${descenso}.`

// 8. Comprobación final
filas.forEach((fila) => {
  const nombre = fila.querySelector('.nombre').textContent
  const color = fila.querySelector('.puntos').style.color
  console.log(
    nombre,
    '| clases:',
    fila.className,
    '| color de los puntos:',
    color,
  )
})
console.log(document.getElementById('resumen').textContent)
