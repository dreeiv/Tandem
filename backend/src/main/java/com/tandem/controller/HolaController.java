package com.tandem.controller;

import com.tandem.model.Tarea;
import com.tandem.service.TareaService;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.DeleteMapping;
import java.util.Optional;

import java.util.List;

@RestController
public class HolaController {

    private final TareaService tareaService;

    public HolaController(TareaService tareaService) {
        this.tareaService = tareaService;
    }

    @GetMapping("/api/hola")
    public String saludar() {
        return "¡Hola desde Tandem API!";
    }

    @GetMapping("/api/tarea")
    public Tarea obtenerTarea() {
        return new Tarea(1, "Aprender Spring Boot", false);
    }

    @GetMapping("/api/tareas")
    public List<Tarea> obtenerTareas() {
        return tareaService.obtenerTareas();
    }

    @PostMapping("/api/tareas")
    public Tarea crearTarea(@RequestBody Tarea tarea) {
        return tareaService.guardarTarea(tarea);
    }

    @PutMapping("/api/tareas/{id}")
    public Optional<Tarea> actualizarTarea(
            @PathVariable int id,
            @RequestBody Tarea tarea) {

        return tareaService.actualizarTarea(id, tarea);
    }

    @DeleteMapping("/api/tareas/{id}")
    public Tarea eliminarTarea(@PathVariable int id) {
        return tareaService.eliminarTarea(id);
    }
}
