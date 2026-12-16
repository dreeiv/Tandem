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
  
  // Implementación de OnInit para cargar las tareas al iniciar el componente
  ngOnInit(): void {
    this.cargarTareas();
  }

  // Inyectamos el servicio de tareas y el servicio de API de tareas en el constructor
  constructor(
    public tareaService: TareaService,
    private tareaApi: TareaApi,
  ) {}

  // Variables para manejar la lista de tareas obtenidas desde la API y el estado de carga
  todos: Todo[] = [];
  cargando: boolean = false;
  errorCarga: boolean = false;
  respuestaRecibida: boolean = false;

  //Inyectamos el servicio de tareas y llamamos a sus métodos para agregar, eliminar y cambiar el estado de las tareas.
  agregarTarea(nombre: string): void {
    this.tareaService.agregarTarea(nombre);
  }

  eliminarTarea(tarea: Tarea): void {
    this.tareaService.eliminarTarea(tarea);
  }

  cambiarEstado(tarea: Tarea): void {
    this.tareaService.cambiarEstado(tarea);
  }

  //CRUD GET / Obtener tareas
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

  //CRUD POST / Crear tarea (CONSOLA)
  crearTareaPrueba(): void {
    const nuevaTarea: Todo = {
      userId: 1,
      id: 201,
      title: 'Aprender Spring Boot',
      completed: false,
    };

    this.tareaApi.crearTarea(nuevaTarea).subscribe({
      next: (respuesta) => {
        this.todos.push(respuesta);
      },
      error: (error) => {
        console.log('Error al crear la tarea:', error);
      },
    });
  }

  //CRUD PUT / Actualizar tarea (CONSOLA)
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

  //CRUD DELETE / Eliminar tarea
  eliminarTodo(todo: Todo): void {
    this.tareaApi.eliminarTarea(todo.id).subscribe({
      next: () => {
        this.todos = this.todos.filter((elemento) => elemento.id !== todo.id);
      },
      error: (error) => {
        console.log('Error al eliminar:', error);
      },
    });
  }

  //CRUD PUT / Cambiar estado
  cambiarEstadoTodo(todo: Todo): void {
    const tareaActualizada: Todo = {
      ...todo,
      completed: !todo.completed,
    };

    this.tareaApi.actualizarTarea(todo.id, tareaActualizada).subscribe({
      next: (respuesta) => {
        this.todos = this.todos.map((elemento) =>
          elemento.id === respuesta.id ? respuesta : elemento,
        );
      },
      error: (error) => {
        console.log('Error al actualizar:', error);
      },
    });
  }
}
