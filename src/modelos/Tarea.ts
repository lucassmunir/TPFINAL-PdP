import { v4 as uuidv4 } from 'uuid';

// Definimos los tipos personalizados en español
export type Estado = 'Pendiente' | 'En Curso' | 'Terminada' | 'Cancelada';
export type Dificultad = 'Fácil' | 'Medio' | 'Difícil';

export class Tarea {
    // Atributos privados (Encapsulamiento)
    private _id: string;
    private _titulo: string;
    private _descripcion: string;
    private _estado: Estado;
    private _dificultad: Dificultad;
    private _fechaCreacion: Date;
    private _ultimaEdicion: Date;
    private _fechaVencimiento?: Date; // El ? significa que es opcional

    constructor(titulo: string, descripcion: string = "", dificultad: Dificultad = 'Fácil', vencimiento?: Date) {
        this._id = uuidv4(); // Genera un ID único
        this._titulo = titulo;
        this._descripcion = descripcion;
        this._estado = 'Pendiente'; // Por defecto nace pendiente
        this._dificultad = dificultad;
        this._fechaCreacion = new Date();
        this._ultimaEdicion = new Date();
        this._fechaVencimiento = vencimiento;
    }

    // Getters (Para leer los datos desde afuera)
    get id(): string { return this._id; }
    get titulo(): string { return this._titulo; }
    get descripcion(): string { return this._descripcion; }
    get estado(): Estado { return this._estado; }
    get dificultad(): Dificultad { return this._dificultad; }
    get fechaCreacion(): Date { return this._fechaCreacion; }
    get ultimaEdicion(): Date { return this._ultimaEdicion; }
    get fechaVencimiento(): Date | undefined { return this._fechaVencimiento; }

    // Setter (Para modificar el estado y actualizar la fecha de edición)
    set estado(nuevoEstado: Estado) {
        this._estado = nuevoEstado;
        this._ultimaEdicion = new Date();
    }

    // Método para convertir la Tarea a un objeto simple (JSON) para guardar
    toJSON() {
        return {
            id: this._id,
            titulo: this._titulo,
            descripcion: this._descripcion,
            estado: this._estado,
            dificultad: this._dificultad,
            fechaCreacion: this._fechaCreacion,
            ultimaEdicion: this._ultimaEdicion,
            fechaVencimiento: this._fechaVencimiento
        };
    }

    // Método estático para "revivir" la tarea desde el archivo JSON
    static desdeJSON(datos: any): Tarea {
        // Creamos una tarea nueva vacía temporalmente
        const tarea = new Tarea(datos.titulo, datos.descripcion, datos.dificultad);
        // Restauramos sus valores originales
        tarea._id = datos.id;
        tarea._estado = datos.estado;
        tarea._fechaCreacion = new Date(datos.fechaCreacion);
        tarea._ultimaEdicion = new Date(datos.ultimaEdicion);
        if (datos.fechaVencimiento) tarea._fechaVencimiento = new Date(datos.fechaVencimiento);
        return tarea;
    }
}