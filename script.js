// Inputs
const nombre = document.getElementById("nombre");
const producto = document.getElementById("producto");
const categoria = document.getElementById("categoria");
const imagen = document.getElementById("imagen");

// Contenedores
const contenedor = document.getElementById("productos");
const mensaje = document.getElementById("mensaje");

// Datos
let productos = JSON.parse(localStorage.getItem("productos")) || [];
let editIndex = null;

// Mostrar al iniciar
mostrar();

// EVENTO SUBMIT (CON IMAGEN BASE64)
document.getElementById("form").addEventListener("submit", e => {
    e.preventDefault();

    // Validación
    if(nombre.value.trim() === "" || producto.value.trim() === ""){
        mostrarMensaje("Completa los campos ❌");
        return;
    }

    const file = imagen.files[0];

    if(!file){
        mostrarMensaje("Selecciona una imagen ❌");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(e){

        let nuevo = {
            nombre: nombre.value,
            producto: producto.value,
            categoria: categoria.value,
            imagen: e.target.result
        };

        if(editIndex !== null){
            productos[editIndex] = nuevo;
            editIndex = null;
            mostrarMensaje("Producto actualizado ✏️");
        } else {
            productos.push(nuevo);
            mostrarMensaje("Producto guardado 💜");
        }

        guardar();
        mostrar();

        document.getElementById("form").reset();
    };

    reader.readAsDataURL(file);
});

// MOSTRAR PRODUCTOS (DOM + BOOTSTRAP)
function mostrar(lista = productos){
    contenedor.innerHTML = "";

    lista.forEach((p, i) => {

        const col = document.createElement("div");
        col.classList.add("col-md-4", "col-sm-6", "mb-4");

        const card = document.createElement("div");
        card.classList.add("card", "p-3");

        const img = document.createElement("img");
        img.src = p.imagen || "https://via.placeholder.com/200";
        img.style.width = "100%";
        img.style.borderRadius = "10px";

        const titulo = document.createElement("h3");
        titulo.textContent = p.producto;

        const negocio = document.createElement("p");
        negocio.textContent = p.nombre;

        const cat = document.createElement("small");
        cat.textContent = p.categoria;

        const badge = document.createElement("span");
        badge.classList.add("badge");
        badge.textContent = "⭐ Nuevo";

        const btnVer = document.createElement("button");
        btnVer.textContent = "Ver más";
        btnVer.onclick = () => verDetalle(i);

        const btnEditar = document.createElement("button");
        btnEditar.textContent = "Editar";
        btnEditar.onclick = () => editar(i);

        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";
        btnEliminar.onclick = () => eliminar(i);

        // Agregar todo a la card
        card.appendChild(img);
        card.appendChild(titulo);
        card.appendChild(negocio);
        card.appendChild(cat);
        card.appendChild(document.createElement("br"));
        card.appendChild(badge);
        card.appendChild(document.createElement("br"));
        card.appendChild(btnVer);
        card.appendChild(btnEditar);
        card.appendChild(btnEliminar);

        col.appendChild(card);
        contenedor.appendChild(col);
    });
}

// FILTRO
function filtrarCategoria(cat){
    if(cat === "Todos"){
        mostrar(productos);
    } else {
        let filtrados = productos.filter(p => p.categoria === cat);
        mostrar(filtrados);
    }
}

// DETALLE
function verDetalle(i){
    let p = productos[i];

    document.getElementById("modalImg").src = p.imagen;
    document.getElementById("modalTitulo").innerText = p.producto;
    document.getElementById("modalNegocio").innerText = "Negocio: " + p.nombre;
    document.getElementById("modalCategoria").innerText = p.categoria;

    document.getElementById("modal").style.display = "block";
}

function cerrarModal(){
    document.getElementById("modal").style.display = "none";
}

// GUARDAR
function guardar(){
    localStorage.setItem("productos", JSON.stringify(productos));
}

// ELIMINAR
function eliminar(i){
    productos.splice(i,1);
    guardar();
    mostrar();
    mostrarMensaje("Eliminado ❌");
}

// EDITAR
function editar(i){
    let p = productos[i];

    nombre.value = p.nombre;
    producto.value = p.producto;
    categoria.value = p.categoria;

    editIndex = i;
}

// BUSCADOR
document.getElementById("buscador").addEventListener("input", e => {
    let texto = e.target.value.toLowerCase();

    let filtrados = productos.filter(p =>
        p.producto.toLowerCase().includes(texto)
    );

    mostrar(filtrados);
});

// MODO OSCURO
function toggleModo(){
    document.body.classList.toggle("dark");
}

// MENSAJES (CSS OM)
function mostrarMensaje(texto){
    mensaje.innerText = texto + " 🎉";
    mensaje.style.display = "block";
    mensaje.style.backgroundColor = "#8e44ad";

    setTimeout(() => {
        mensaje.style.display = "none";
    }, 2000);
}