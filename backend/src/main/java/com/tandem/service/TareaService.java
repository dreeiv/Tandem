package com.tandem.service;

import java.util.List;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import com.tandem.model.Tarea;

@Service
public class TareaService {

    public List<Tarea> obtenerTareas() {

        List<Tarea> tareas = new ArrayList<>();

        tareas.add(new Tarea(1, "Estudiar Java", false));
        tareas.add(new Tarea(2, "Entrenar", true));

        return tareas;
    }
}