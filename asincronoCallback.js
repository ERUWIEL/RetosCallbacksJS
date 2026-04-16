function obtenerUsuarios(callback) {
    setTimeout(() => {
        let usuario = {
            nombre: "martin",
            edad: 24
        }

        callback(usuario)
    }, 2000);
}

// metodo normal
console.log("iniciando busqueda")
let callback = (usuario) => {
    console.log("usuario encontrado", usuario)
    console.log("fin de la busqueda")
}
obtenerUsuarios(callback)

// metodo alternativo
console.log("iniciando busqueda alternativa")
obtenerUsuarios((usuario) => {
    console.log("usuario encontrado", usuario)
    console.log("fin de la busqueda alternativa")
})