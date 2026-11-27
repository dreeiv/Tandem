import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Tarea, TareaService } from '../../services/tarea';

@Component({
  imports: [],
  selector: 'app-detalle-tarea',
  styleUrl: './detalle-tarea.css',
  templateUrl: './detalle-tarea.html',
})
export class DetalleTarea {
  idTarea: string | null = null;
  tarea: Tarea | undefined;

  constructor(private route: ActivatedRoute, private tareaService: TareaService) {
    this.idTarea = this.route.snapshot.paramMap.get('id');

    if (this.idTarea !== null) {
      const id = Number(this.idTarea);
      this.tarea = this.tareaService.obtenerTareaPorId(id);
    }
  }
}
