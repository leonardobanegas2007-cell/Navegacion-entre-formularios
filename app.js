const btnRegistro = document.getElementById("btnRegistro");

if (btnRegistro) {
    btnRegistro.addEventListener("click", function () {
        window.location.href = "registro.html";
    });
}

const btnConsulta = document.getElementById("btnConsulta");

if (btnConsulta) {
    btnConsulta.addEventListener("click", function () {
        window.location.href = "consulta.html";
    });
}

const btnMenu = document.getElementById("btnMenu");

if (btnMenu) {
    btnMenu.addEventListener("click", function () {
        window.location.href = "index.html";
    });
}

const btnMenuConsulta = document.getElementById("btnMenuConsulta");

if (btnMenuConsulta) {
    btnMenuConsulta.addEventListener("click", function () {
        window.location.href = "index.html";
    });
}

const btnGuardar = document.getElementById("btnGuardar");

if (btnGuardar) {

    btnGuardar.addEventListener("click", function () {

        const codigo = document.getElementById("codigo").value;
        const nombre = document.getElementById("nombre").value;
        const autor = document.getElementById("autor").value;
        const anio = document.getElementById("anio").value;

        if (!codigo || !nombre || !autor || !anio) {
            alert("Debe completar todos los campos.");
            return;
        }

        const libro = {
            codigo,
            nombre,
            autor,
            anio
        };

        let libros = JSON.parse(localStorage.getItem("libros")) || [];

        libros.push(libro);

        localStorage.setItem("libros", JSON.stringify(libros));

        alert("Libro guardado correctamente.");

        document.getElementById("codigo").value = "";
        document.getElementById("nombre").value = "";
        document.getElementById("autor").value = "";
        document.getElementById("anio").value = "";

        document.getElementById("codigo").focus();
    });
}

const tablaLibros = document.getElementById("tablaLibros");

if (tablaLibros) {

    let libros = JSON.parse(localStorage.getItem("libros")) || [];

    function cargarLibros() {

        tablaLibros.innerHTML = "";

        libros.forEach((libro, indice) => {

            tablaLibros.innerHTML += `
                <tr>
                    <td>${libro.codigo}</td>
                    <td>${libro.nombre}</td>
                    <td>${libro.autor}</td>
                    <td>${libro.anio}</td>
                    <td>
                        <button class="btn btn-danger btn-sm"
                                onclick="eliminarLibro(${indice})">
                            Eliminar
                        </button>
                    </td>
                </tr>
            `;
        });
    }

    window.eliminarLibro = function(indice) {

        if (confirm("¿Desea eliminar este libro?")) {

            libros.splice(indice, 1);

            localStorage.setItem("libros", JSON.stringify(libros));

            cargarLibros();
        }
    }

    cargarLibros();
}