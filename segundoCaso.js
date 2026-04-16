function operacion(num1, num2, tipo, callback) {
    setTimeout(() => {
        const tipoEnMinuscula = tipo.toLowerCase();
        let resutado;

        switch (tipoEnMinuscula) {
            case "suma":
                resutado = num1 + num2;
                break;
            case "resta":
                resutado = num1 - num2;
                break;
            case "multiplicacion":
                resutado = num1 * num2;
                break;
            case "divicion":
                if (num2 === 0) {
                    console.log("no se puede dividir sobre 0")
                    return;
                } else {
                    resutado = num1 / num2;
                }
                break;
            default:
                console.log("tipo de operacion no valida");
                return;
        }

        console.log("Tu Respuesta Es : ", resutado);
        callback();
    }, 2000);
}

// Pruebas
operacion(100, 20, "suma", () => { });
operacion(100, 20, "resta", () => { });
operacion(100, 20, "multiplicacion", () => { });
operacion(100, 20, "divicion", () => { });
operacion(100, 20, "ddfs", () => { });
operacion(100, 0, "divicion", () => { });