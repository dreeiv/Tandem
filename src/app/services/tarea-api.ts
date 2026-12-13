import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TareaApi {
  constructor(private http: HttpClient) {}

  obtenerTareas() {
    return this.http.get<Todo[]>('https://jsonplaceholder.typicode.com/todos');
  }

  crearTarea(nuevaTarea: Todo) {
    return this.http.post<Todo>('https://jsonplaceholder.typicode.com/todos', nuevaTarea);
  }

  actualizarTarea(id: number, tareaActualizada: Todo) {
    return this.http.put<Todo>(
      `https://jsonplaceholder.typicode.com/todos/${id}`,
      tareaActualizada,
    );
  }

  eliminarTarea(id: number) {
    return this.http.delete(`https://jsonplaceholder.typicode.com/todos/${id}`);
  }
}
