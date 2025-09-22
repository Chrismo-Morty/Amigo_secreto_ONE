// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// Array para almacenar los nombres
let amigos = [];

// Función para agregar un nombre a la lista
function agregarAmigo() {
    const input = document.getElementById("amigo");
    let nombre = input.value.trim();

    // Validar: mínimo 2 caracteres, solo letras, sin espacios
    const regex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ]{2,}$/;
    if (!regex.test(nombre)) {
        alert("Por favor, ingrese un nombre válido (mínimo 2 letras, sin espacios ni números).");
        input.value = "";
        return;
    }

    // Convertir primera letra a mayúscula y el resto en minúscula
    nombre = nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase();

    // Guardar en el array
    amigos.push(nombre);

    // Actualizar lista en pantalla
    mostrarLista();

    // Limpiar el input
    input.value = "";
}

// Función para mostrar los nombres en la lista
function mostrarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // limpiar antes de volver a renderizar

    amigos.forEach((amigo) => {
        const li = document.createElement("li");
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// Función para sortear un amigo al azar
function sortearAmigo() {
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

    if (amigos.length === 0) {
        alert("La lista está vacía. Agrega al menos un nombre.");
        return;
    }

    const indice = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indice];

    const li = document.createElement("li");
    li.textContent = `🎉 Tu amigo secreto es: ${amigoSorteado}`;
    resultado.appendChild(li);
}

// Función para limpiar toda la lista
function limpiarLista() {
    amigos = []; // vaciar array
    document.getElementById("listaAmigos").innerHTML = "";
    document.getElementById("resultado").innerHTML = "";
}