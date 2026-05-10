const RESULTADO = document.getElementById("resultado");
const USUARIO = document.getElementById("usuario");

function jugar() {

    let opciones = ["piedra", "papel", "tijera"];

    let user = parseInt(USUARIO.value);
    let cpu = Math.floor(Math.random() * 3) + 1;

    
    if (user < 1 || user > 3 || isNaN(user)) {
        RESULTADO.innerHTML = "Entiendo que no quieres jugar. Adiós";
        return;
    }

    let usuarioTexto = opciones[user - 1];
    let cpuTexto = opciones[cpu - 1];

   
    if (user === cpu) {
        RESULTADO.innerHTML = `Yo ${cpuTexto} y tú ${usuarioTexto}. ¡Empate!`;
        return;
    }

    
    let ganaUsuario =
        (user === 1 && cpu === 3) || 
        (user === 2 && cpu === 1) || 
        (user === 3 && cpu === 2);   

    if (ganaUsuario) {
        RESULTADO.innerHTML = `Yo ${cpuTexto} y tú ${usuarioTexto}. ¡Has ganado! 🎉`;
    } else {
        RESULTADO.innerHTML = `Yo ${cpuTexto} y tú ${usuarioTexto}. ¡He ganado! 😎`;
    }
}