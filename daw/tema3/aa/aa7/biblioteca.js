// Muestra cuántos libros hay en total. Después, cuenta los prestados usando un selector de atributo: .libro[data-prestado="si"].
let totalLibros = document.querySelectorAll('.libro').length
let prestado = document.querySelectorAll('.libro[data-prestado="si"]').length
console.log(`Total de libros: ${totalLibros}. Prestados: ${prestado}.`)

// Crea la función disponibles(), que devuelve un array con los títulos de los libros que no están prestados. Usa push para ir
// añadiéndolos.
function disponibles() {
  let disponibles = [] //crea un array vacío
  document.querySelectorAll('.libro[data-prestado="no"]').forEach((libro) => {
    disponibles.push(libro.textContent) //añade el título del libro, no prestado, al array
  })
  return disponibles //devuelve el array con los títulos de los libros disponibles
}

// Crea la función contarGenero(genero), que devuelve cuántos libros hay de ese género. Llámala con "novela", "teatro" y "poesia".
function contarGenero(genero) {
  let contador = 0
  document.querySelectorAll('.libro').forEach((libro) => {
    if (libro.dataset.genero === genero) {
      contador++
    }
  })
  return contador
}
console.log(
  `Novela: ${contarGenero('novela')}. Teatro: ${contarGenero('teatro')}. Poesía: ${contarGenero('poesia')}.`,
)

// Crea la función contarPrestadosGenero(genero), que devuelve cuántos libros prestados hay de ese género.
// Llámala con "novela", "teatro" y "poesia".
function contarPrestadosGenero(genero) {
  let contador = 0
  document.querySelectorAll('.libro[data-prestado="si"]').forEach((libro) => {
    if (libro.dataset.genero === genero) {
      contador++
    }
  })
  return contador
}
let totalNovela = contarPrestadosGenero('novela')
let totalTeatro = contarPrestadosGenero('teatro')
let totalPoesia = contarPrestadosGenero('poesia')
console.log(
  `Novela prestada: ${totalNovela}. Teatro prestado: ${totalTeatro}. Poesía prestada: ${totalPoesia}.`,
)
//console.log(`Novela prestada: ${contarPrestadosGenero('novela')}.
//  Teatro prestado: ${contarPrestadosGenero('teatro')}. Poesía prestada: ${contarPrestadosGenero('poesia')}.`)

// Crea la función librosAntesDe(anio), que devuelve cuántos libros se publicaron antes de ese año. Pruébala con 1900 y con 1950.
function librosAntesDe(anio) {
  let contador = 0
  document.querySelectorAll('.libro').forEach((libro) => {
    if (Number(libro.dataset.anio) < anio) {
      contador++
    }
  })
  return contador
}
console.log(
  `Libros antes de 1900: ${librosAntesDe(1900)}. Libros antes de 1950: ${librosAntesDe(1950)}.`,
)

// Crea la función masAntiguo(), que devuelve el título y el año del libro más antiguo, por ejemplo «La Celestina (1499)».
function masAntiguo() {
  let masAntiguo = null
  let anioMasAntiguo = Infinity
  document.querySelectorAll('.libro').forEach((libro) => {
    const anio = Number(libro.dataset.anio)
    if (anio < anioMasAntiguo) {
      anioMasAntiguo = anio
      masAntiguo = libro
    }
  })
  return `${masAntiguo.textContent} (${anioMasAntiguo})`
}
console.log(`El libro más antiguo es: ${masAntiguo()}.`)

// Crea la función estaDisponible(titulo), que devuelve «Disponible», «Prestado» o «No está en el catálogo».
// Pruébala con "Bodas de sangre", "Cien años de soledad" y "El Lazarillo".
function estaDisponible(titulo) {
  const libro = document.querySelector(`.libro[data-titulo="${titulo}"]`)
  if (!libro) {
    return 'No está en el catálogo'
  }
  return libro.dataset.prestado === 'si' ? 'Prestado' : 'Disponible'
}
console.log(`Bodas de sangre: ${estaDisponible('Bodas de sangre')}.`)
console.log(`Cien años de soledad: ${estaDisponible('Cien años de soledad')}.`)
console.log(`El Lazarillo: ${estaDisponible('El Lazarillo')}.`)
