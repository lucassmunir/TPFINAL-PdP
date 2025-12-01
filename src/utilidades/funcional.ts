import { Tarea, Estado } from "../modelos/Tarea";

// --- FUNCIONES PURAS (No modifican los datos originales) ---

/**
 * Filtra la lista de tareas dejando solo las que tengan cierto estado.
 */
export const filtrarPorEstado = (tareas: Tarea[], estado: Estado): Tarea[] => {
    return tareas.filter(t => t.estado === estado);
};

/**
 * Busca tareas cuyo título contenga el texto buscado (ignorando mayúsculas/minúsculas).
 */
export const buscarPorTitulo = (tareas: Tarea[], consulta: string): Tarea[] => {
    return tareas.filter(t => t.titulo.toLowerCase().includes(consulta.toLowerCase()));
};

/**
 * Ordena las tareas según un criterio. Devuelve una COPIA ordenada.
 */
export const ordenarTareas = (tareas: Tarea[], criterio: 'titulo' | 'vencimiento' | 'creacion' | 'dificultad'): Tarea[] => {
    const copia = [...tareas]; // Creamos copia para no romper el original
    switch (criterio) {
        case 'titulo': 
            return copia.sort((a, b) => a.titulo.localeCompare(b.titulo));
        case 'vencimiento': 
            // Las que no tienen vencimiento van al final (usamos un número muy grande)
            return copia.sort((a, b) => (a.fechaVencimiento?.getTime() || 9999999999999) - (b.fechaVencimiento?.getTime() || 9999999999999));
        case 'creacion': 
            return copia.sort((a, b) => a.fechaCreacion.getTime() - b.fechaCreacion.getTime());
        case 'dificultad':
            const niveles = { 'Fácil': 1, 'Medio': 2, 'Difícil': 3 };
            return copia.sort((a, b) => niveles[a.dificultad] - niveles[b.dificultad]);
        default: return copia;
    }
};

/**
 * Calcula estadísticas (totales y porcentajes) usando REDUCE.
 */
export const obtenerEstadisticas = (tareas: Tarea[]) => {
    const total = tareas.length;
    
    // Función auxiliar para calcular porcentajes
    const calcular = (funcionFiltro: (t: Tarea) => string) => {
        return tareas.reduce((acumulador, t) => {
            const clave = funcionFiltro(t);
            // Si la clave no existe en el acumulador, la inicializamos
            if (!acumulador[clave]) acumulador[clave] = { cantidad: 0, porcentaje: 0 };
            
            acumulador[clave].cantidad++;
            acumulador[clave].porcentaje = Math.round((acumulador[clave].cantidad / total) * 100);
            
            return acumulador;
        }, {} as Record<string, { cantidad: number, porcentaje: number }>);
    };

    return { 
        total, 
        porEstado: calcular(t => t.estado),
        porDificultad: calcular(t => t.dificultad)
    };
};