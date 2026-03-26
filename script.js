class Usuario {
    constructor(nombre, edad, correo) {
        this.nombre = nombre;
        this.edad = edad;
        this.correo = correo;
    }

    mostrarInformacion() {
        return `Nombre: ${this.nombre}, Edad: ${this.edad}, Correo: ${this.correo}`;
    }
}

class GestionUsuarios {
    constructor() {
        this.usuarios = [];
    }

    agregarUsuario(nombre, edad, correo) {
        const nuevo = new Usuario(nombre, edad, correo);
        this.usuarios.push(nuevo);
    }

    mostrarUsuarios() {
        return this.usuarios.map(u => u.mostrarInformacion());
    }

    eliminarUsuario(nombre) {
        this.usuarios = this.usuarios.filter(u => u.nombre !== nombre);
    }

    actualizarUsuario(nombre, edad, correo) {
        const usuario = this.usuarios.find(u => u.nombre === nombre);
        if (usuario) {
            usuario.edad = edad;
            usuario.correo = correo;
        }
    }

    buscarUsuario(nombre) {
        return this.usuarios.find(u => u.nombre === nombre);
    }

    filtrarUsuarios(texto) {
        return this.usuarios.filter(u =>
            u.nombre.toLowerCase().includes(texto.toLowerCase())
        );
    }
}

const sistema = new GestionUsuarios();

function agregar() {
    const nombre = document.getElementById("nombre").value;
    const edad = document.getElementById("edad").value;
    const correo = document.getElementById("correo").value;

    if(nombre && edad && correo){
        sistema.agregarUsuario(nombre, edad, correo);
        mostrar();
        limpiarInputs();
    }
}

function mostrar() {
    const lista = sistema.mostrarUsuarios();
    document.getElementById("resultado").innerHTML = lista.join("<br>");
}

function eliminar() {
    const nombre = document.getElementById("nombre").value;
    sistema.eliminarUsuario(nombre);
    mostrar();
    limpiarInputs();
}

function actualizar() {
    const nombre = document.getElementById("nombre").value;
    const edad = document.getElementById("edad").value;
    const correo = document.getElementById("correo").value;

    sistema.actualizarUsuario(nombre, edad, correo);
    mostrar();
    limpiarInputs();
}

function buscar() {
    const nombre = document.getElementById("nombre").value;
    const usuario = sistema.buscarUsuario(nombre);

    document.getElementById("resultado").innerHTML =
        usuario ? usuario.mostrarInformacion() : "No encontrado";
}

function filtrar() {
    const texto = document.getElementById("nombre").value;
    const lista = sistema.filtrarUsuarios(texto);

    document.getElementById("resultado").innerHTML =
        lista.map(u => u.mostrarInformacion()).join("<br>");
}

function limpiarInputs(){
    document.getElementById("nombre").value = "";
    document.getElementById("edad").value = "";
    document.getElementById("correo").value = "";
}