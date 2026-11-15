const formulario = document.querySelector("form");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.querySelector("#nombre").value;
    const email = document.querySelector("#email").value;
    const mascota = document.querySelector("#mascota").value;
    const especie = document.querySelector("#especie").value;
    const peso = document.querySelector("#peso").value;
    const motivoSeleccionado = document.querySelector("input[name='motivo']:checked");
    const horario = document.querySelector("#horario").value;
    const mensaje = document.querySelector("#mensaje");

    mensaje.textContent = "";
    mensaje.classList.remove("error");

    if (nombre === "") {
        mensaje.textContent = "El nombre es obligatorio.";
        mensaje.classList.add("error");
        return;
    }

    if (email === "") {
        mensaje.textContent = "El email es obligatorio.";
        mensaje.classList.add("error");
        return;
    }

    if (!email.includes("@")) {
        mensaje.textContent = "El email debe contener un @.";
        mensaje.classList.add("error");
        return;
    }

    if (mascota === "") {
        mensaje.textContent = "El nombre de la mascota es obligatorio.";
        mensaje.classList.add("error");
        return;
    }

    if (especie === "") {
        mensaje.textContent = "Tenés que elegir una especie.";
        mensaje.classList.add("error");
        return;
    }

    if (peso !== "" && Number(peso) < 0) {
        mensaje.textContent = "El peso no puede ser menor a 0.";
        mensaje.classList.add("error");
        return;
    }

    if (motivoSeleccionado === null) {
        mensaje.textContent = "Tenés que elegir un motivo de consulta.";
        mensaje.classList.add("error");
        return;
    }

    if (horario === "") {
        mensaje.textContent = "Tenés que elegir una franja horaria.";
        mensaje.classList.add("error");
        return;
    }

    mensaje.textContent = `Turno recibido, ${nombre}. Mascota: ${mascota} (${especie}) — Motivo: ${motivoSeleccionado.value}, turno ${horario}. Te confirmamos a ${email}.`;
});
