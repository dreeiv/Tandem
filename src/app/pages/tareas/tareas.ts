import { Component, OnInit } from '@angular/core';
import { FormularioTarea } from '../../components/formulario-tarea/formulario-tarea';
import { ListaTareas } from '../../components/lista-tareas/lista-tareas';
import { EstadisticasTareas } from '../../components/estadisticas-tareas/estadisticas-tareas';
import { TareaService } from '../../services/tarea';
import { Tarea } from '../../services/tarea';
import { TareaApi, Todo } from '../../services/tarea-api';

@Component({
  imports: [FormularioTarea, ListaTareas, EstadisticasTareas],
  selector: 'app-tareas',
  styleUrl: './tareas.css',
  templateUrl: './tareas.html',
})
export class Tareas implements OnInit {
  ngOnInit(): void {
    this.cargarTareas();
  }

  constructor(
    public tareaService: TareaService,
    private tareaApi: TareaApi,
  ) {}

  todos: Todo[] = [];
  cargando: boolean = false;
  errorCarga: boolean = false;
  respuestaRecibida: boolean = false;

  agregarTarea(nombre: string): void {
    this.tareaService.agregarTarea(nombre);
  }

  eliminarTarea(tarea: Tarea): void {
    this.tareaService.eliminarTarea(tarea);
  }

  cambiarEstado(tarea: Tarea): void {
    this.tareaService.cambiarEstado(tarea);
  }

  cargarTareas(): void {
    this.errorCarga = false;
    this.cargando = true;

    this.tareaApi.obtenerTareas().subscribe({
      next: (datos) => {
        this.todos = datos;
        this.cargando = false;
        this.respuestaRecibida = true;
      },
      error: (error) => {
        console.log('Ocurrió un error:', error);
        this.cargando = false;
        this.errorCarga = true;
      },
    });
  }

  crearTareaPrueba(): void {
    const nuevaTarea: Todo = {
      userId: 1,
      id: 201,
      title: 'Aprender Spring Boot',
      completed: false,
    };

    this.tareaApi.crearTarea(nuevaTarea).subscribe({
      next: (respuesta) => {
        console.log('Tarea creada:', respuesta);
      },
      error: (error) => {
        console.log('Error al crear la tarea:', error);
      },
    });
  }

  actualizarTareaPrueba(): void {
    const tareaActualizada: Todo = {
      userId: 1,
      id: 5,
      title: 'Angular avanzado',
      completed: true,
    };

    this.tareaApi.actualizarTarea(5, tareaActualizada).subscribe({
      next: (respuesta) => {
        console.log('Tarea actualizada:', respuesta);
      },
      error: (error) => {
        console.log('Error al actualizar:', error);
      },
    });
  }

  eliminarTareaPrueba(): void {
    this.tareaApi.eliminarTarea(5).subscribe({
      next: (respuesta) => {
        console.log('Tarea eliminada:', respuesta);
      },
      error: (error) => {
        console.log('Error al eliminar:', error);
      },
    });
  }
}
