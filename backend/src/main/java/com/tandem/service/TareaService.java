package com.tandem.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.tandem.model.Tarea;
import com.tandem.repository.TareaRepository;

@Service
public class TareaService {

    private final TareaRepository tareaRepository;

    public TareaService(TareaRepository tareaRepository) {
        this.tareaRepository = tareaRepository;
    }

    public List<Tarea> obtenerTareas() {
        return tareaRepository.findAll();
    }
}
