function obtenerUsuarios(callback) {
    setTimeout(() => {
        console.log("ya pasaron 3 segundotes !!");
        callback();
    }, 3000);
}

// ejecucion del callback
console.log("iniciando contador de 3 segundos...");
obtenerUsuarios(() => {});