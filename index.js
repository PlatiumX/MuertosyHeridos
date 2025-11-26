const iniciar = document.getElementById("iniciar");
const InstruccionesLogo = document.getElementById("InstruccionesLogo");
const Instrucciones = document.getElementById("Instrucciones");
const numeros = document.getElementById("números");
const ingresar = document.getElementById("Ingresar");
const inicio = document.getElementById("inicio");
const ingresarNombre = document.getElementById("ingresarNombre");
const config = document.getElementById("config");
const configBtns = document.getElementById("configBtns");
const Editar = document.getElementById("editar");
const Resaltar = document.getElementById("colores");
const Notas = document.getElementById('apuntes');
const Juego = document.getElementById("Juego");


document.addEventListener("DOMContentLoaded", () => {
    const login = document.getElementById("RegistrarPlayer");
    const nombreInput = document.getElementById("Registrar");
    const guardarBtn = document.getElementById("ingresarNombre");

    const content = document.getElementById("content");
    const spanNombre = document.getElementById("miNombre"); // ← AQUI VA TU NOMBRE EN TABLAS

    const nombreGuardado = localStorage.getItem("nombreJugador");

    // SI YA HAY NOMBRE GUARDADO
    if (nombreGuardado) {
        login.style.display = "none";
        content.style.display = "block";

        // Cambiar el texto del span
        if (spanNombre) {
            spanNombre.textContent = nombreGuardado;
        }
    }
    guardarBtn.addEventListener("click", () => {
        const nombre = nombreInput.value.trim();

        if (nombre === "") {
            alert("Pon un nombre válido");
            return;
        }

        localStorage.setItem("nombreJugador", nombre);

        login.style.display = "none";
        content.style.display = "block";

        if (spanNombre) {
            spanNombre.textContent = nombre;
        }
    });
});

iniciar.addEventListener('click', () => {
    inicio.style.display = 'none';
    Juego.style.display = 'block';
});

InstruccionesLogo.addEventListener('click', () => {
    Instrucciones.style.display = (Instrucciones.style.display === "none") ? "block" : "none";
});

config.addEventListener("click", () => {
    configBtns.classList.toggle("open");
});

document.addEventListener("click", (abrirConfig) => {
    if (configBtns.classList.contains("open") && !configBtns.contains(abrirConfig.target) && abrirConfig.target !== config) {
    configBtns.classList.remove("open");
    }
});

Editar.addEventListener('click', () => {

    let editarBtn = document.getElementById("editarBtn");

    document.getElementById("editarPlayer").style.display = 'flex';
    inicio.style.display = 'none';
    Juego.style.display = 'none';
    document.getElementById("editarPlayerInput").focus();

    editarBtn.addEventListener('click' , () => {
    let editarNombre = document.getElementById("editarPlayerInput").value;
    let editado = localStorage.getItem("editPlayerName");


    if (editarNombre === "") {
        alert("Debes ingresar un nombre.");
        return;
    }

    localStorage.setItem("editPlayerName", editarNombre);

    document.getElementById("miNombre").innerText = editarNombre;

    alert("✔ Perfil editado.");

    Juego.style.display = 'block';
    document.getElementById("editarPlayer").style.display = 'none';

    });
});
ingresar.addEventListener('click', () => {

    numeros.style.display = 'block';

    let digito = numeros.value.trim();

    if (digito === "") {
        numeros.focus();
        return;
    }

    if (digito.length !== 4 || !/^\d{4}$/.test(digito)) {
        alert("❌ Deben ser exactamente 4 dígitos.");
        return;
    }
    
    let consecutivos = /(01|12|23|34|45|56|67|78|89)/.test(digito);
    let repetidos = /(\d).*\1/.test(digito);

    if (digito[0] === "0") {
        alert("❌ No puede comenzar por cero (0)");
        return;
    }

    if (consecutivos) {
        alert("❌ Tu número tiene consecutivos ascendentes.");
        return;
    }

    if (repetidos) {
        alert("❌ No puedes repetir dígitos.");
        return;
    }

    alert("✔ Número válido.");
    document.getElementById("areaMiNumero").innerHTML = digito;
});