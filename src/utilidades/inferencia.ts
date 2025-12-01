import { Tarea } from "../modelos/Tarea";

// 1. Regla de Prioridad Alta: Si es Difícil Y está Pendiente
export const inferirPrioridadAlta = (tareas: Tarea[]) => {
    return tareas.filter(t => t.dificultad === 'Difícil' && t.estado === 'Pendiente');
};

// 2. Regla de Tareas Vencidas: Fecha vencimiento menor a hoy Y no terminada
export const inferirVencidas = (tareas: Tarea[]) => {
    const hoy = new Date();
    return tareas.filter(t => t.fechaVencimiento && t.fechaVencimiento < hoy && t.estado !== 'Terminada');
};

// 3. Regla de Relación: Comparten dificultad O palabras clave en el título
export const inferirRelacionadas = (todasLasTareas: Tarea[], tareaBase: Tarea) => {
    return todasLasTareas.filter(t => 
        // No debe ser la misma tarea
        t.id !== tareaBase.id && (
            // CRITERIO A: Tienen la misma dificultad
            t.dificultad === tareaBase.dificultad ||
            
            // CRITERIO B: Comparten palabras en el título (ej: "Aprender")
            t.titulo.split(" ").some(palabra => 
                palabra.length > 3 && 
                tareaBase.titulo.toLowerCase().includes(palabra.toLowerCase())
            )
        )
    );
};