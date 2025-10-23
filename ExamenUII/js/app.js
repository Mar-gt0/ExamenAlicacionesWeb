document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById("formTarea");
    const lista = document.getElementById("listaTareas");
    const mensaje = document.getElementById("mensaje");

    let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

    function mostrarTareas() {
        lista.innerHTML = "";
        tareas.forEach((tarea, index) => {
            const li = document.createElement("li");
            li.textContent = `${tarea.titulo} - ${tarea.fecha} - ${tarea.prioridad}`;
            if (tarea.completada) {
                li.style.textDecoration = "line-through";
            }

            li.addEventListener("click", () => {
                tarea.completada = !tarea.completada;
                guardarTareas();
                mostrarTareas();
            });

            lista.appendChild(li);
        });
    }

    function guardarTareas() {
        localStorage.setItem("tareas", JSON.stringify(tareas));
    }

    form.addEventListener("submit", function(e) {
        e.preventDefault();
        const nuevaTarea = {
            titulo: document.getElementById("titulo").value,
            fecha: document.getElementById("fecha").value,
            prioridad: document.getElementById("prioridad").value,
            completada: false
        };

        tareas.push(nuevaTarea);
        guardarTareas();
        mostrarTareas();
        form.reset();
        mensaje.textContent = "Tarea añadida re bien!";

        setTimeout(() => mensaje.textContent = "", 2000);
    });

    mostrarTareas();
});


//