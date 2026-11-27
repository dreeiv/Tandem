import { Injectable, signal, computed, effect } from '@angular/core';

export interface Tarea {
  id: number;
  nombre: string;
  completada: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TareaService {
  private siguienteId = 1;

  tareas = signal<Tarea[]>([]);

  tareasCompletadas = computed(() => this.tareas().filter((tarea) => tarea.completada).length);

  tareasPendientes = computed(() => this.tareas().filter((tarea) => !tarea.completada).length);

  constructor() {
    const tareasGuardadas = localStorage.getItem('tareas');

    if (tareasGuardadas !== null) {
      const tareasCargadas: Tarea[] = JSON.parse(tareasGuardadas);

      this.tareas.set(tareasCargadas);

      this.siguienteId =
        tareasCargadas.length > 0 ? Math.max(...tareasCargadas.map((tarea) => tarea.id)) + 1 : 1;
    }

    effect(() => {
      localStorage.setItem('tareas', JSON.stringify(this.tareas()));
    });
  }

  agregarTarea(nombre: string): void {
    this.tareas.update((tareasActuales) => [
      ...tareasActuales,
      {
        id: this.siguienteId++,
        nombre: nombre,
        completada: false,
      },
    ]);
  }

  eliminarTarea(tarea: Tarea): void {
    this.tareas.update((tareasActuales) => {
      return tareasActuales.filter((elemento) => elemento !== tarea);
    });
  }

  cambiarEstado(tarea: Tarea): void {
    this.tareas.update((tareasActuales) =>
      tareasActuales.map((elemento) => {
        // Aquí irá nuestra condición.
        if (elemento === tarea) {
          return {
            ...elemento,
            completada: !elemento.completada,
          };
        }
        return elemento;
      }),
    );
  }

  obtenerTareaPorId(id: number): Tarea | undefined {
    return this.tareas().find((tarea) => tarea.id === id);
  }
}
