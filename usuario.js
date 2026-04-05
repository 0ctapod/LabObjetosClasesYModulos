class Usuario {
    constructor(nombre, email, rol = "cliente") {
        this.nombre = nombre;
        this.email = email;
        this.rol = rol;
        this.activo = true;
    }

    saludo() {
       return `Hola! soy ${this.nombre}, mi rol es ${this.rol}`; 
    }

    desactivar() {
        if (this.activo) {
            this.activo = false;
            return `El usuario ${this.nombre} ha sido desactivado`;
        } else {
            return `El usuario ${this.nombre} ya esta desactivado`;
        } 
    }

    resumen() {
        return `Nombre: ${this.nombre}\nEmail: ${this.email}\nRol: ${this.rol}\nEstado: ${this.activo ? "activo" : "inactivo"}`;
    }
}

class UsuarioVIP extends Usuario {
    constructor(nombre, email, membresia) {
        super(nombre, email, "cliente VIP");
        this.membresia = membresia;
    }
    
    saludo() {
       return `${super.saludo()} | membresia: ${this.membresia}`; 
    }

    beneficios() {
        return `Su usuario ${this.nombre} cuenta con beneficios de membresia ${this.membresia}`;
    }
}

export {Usuario, UsuarioVIP};