package com.tandem.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.tandem.model.Tarea;
import com.tandem.repository.TareaRepository;
import java.util.Optional;

@Service
public class TareaService {

    private final TareaRepository tareaRepository;

    public TareaService(TareaRepository tareaRepository) {
        this.tareaRepository = tareaRepository;
    }

    public List<Tarea> obtenerTareas() {
        return tareaRepository.findAll();
    }

    public Tarea guardarTarea(Tarea tarea) {
        return tareaRepository.save(tarea);
    }

    public Optional<Tarea> buscarPorId(int id) {
        return tareaRepository.findById(id);
    }

    public Optional<Tarea> actualizarTarea(int id, Tarea datosNuevos) {

        Optional<Tarea> tareaEncontrada = buscarPorId(id);

        if (tareaEncontrada.isPresent()) {
            Tarea tarea = tareaEncontrada.get();

            tarea.setTitulo(datosNuevos.getTitulo());
            tarea.setCompletada(datosNuevos.isCompletada());

            return Optional.of(tareaRepository.save(tarea));
        }

        return Optional.empty();
    }

    public Tarea eliminarTarea(int id) {
        Optional<Tarea> tareaEncontrada = buscarPorId(id);

        if (tareaEncontrada.isPresent()) {
            Tarea tarea = tareaEncontrada.get();
            tareaRepository.deleteById(id);
            return tarea;
        }

        return null;
    }
}
