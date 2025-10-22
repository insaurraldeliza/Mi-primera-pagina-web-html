class Repositorio {
    constructor() {
        this.recetas = [];
        this.contador = 1;
    }

    mostrarRecetas() {
        return this.recetas;
    }

    crearReceta(nombre, descripcion, urlImagen) {
        const receta = { id: this.contador, nombre, descripcion, urlImagen };
        this.recetas.push(receta);
        this.contador++;
    }
}

const boton = document.getElementById("boton");
const repositorio = new Repositorio();

boton.addEventListener("click", (event) => {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const descrip = document.getElementById("descrip").value;
    const url = document.getElementById("url").value;

    if (titulo === "" || descrip === "" || url === "") {
        alert("Completa todos los campos");
        return;
    }

    repositorio.crearReceta(titulo, descrip, url);

    const contenedor = document.getElementById("contenedor");
    contenedor.innerHTML = "";

    const tarjetas = repositorio.mostrarRecetas().map(({ id, nombre, descripcion, urlImagen }) => {
        const div = document.createElement("div");
        const tit = document.createElement("h2");
        const img = document.createElement("img");
        const desc = document.createElement("p");

        tit.innerHTML = nombre;
        img.src = urlImagen;
        desc.innerHTML = descripcion;

        div.appendChild(tit);
        div.appendChild(img);
        div.appendChild(desc);

        return div;
    });

    tarjetas.forEach(div => contenedor.appendChild(div));
});

