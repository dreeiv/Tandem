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

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.http.ResponseEntity;

import jakarta.validation.Valid;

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
    @ResponseStatus(HttpStatus.CREATED)
    public Tarea crearTarea(@Valid @RequestBody Tarea tarea) {
        return tareaService.guardarTarea(tarea);
    }

    @PutMapping("/api/tareas/{id}")
    public ResponseEntity<Tarea> actualizarTarea(
            @PathVariable int id,
            @Valid @RequestBody Tarea tarea) {

        Optional<Tarea> tareaActualizada = tareaService.actualizarTarea(id, tarea);

        if (tareaActualizada.isPresent()) {
            return ResponseEntity.ok(tareaActualizada.get());
        }

        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/api/tareas/{id}")
    public ResponseEntity<Void> eliminarTarea(@PathVariable int id) {

        Tarea tareaEliminada = tareaService.eliminarTarea(id);

        if (tareaEliminada != null) {
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.notFound().build();
    }
}
