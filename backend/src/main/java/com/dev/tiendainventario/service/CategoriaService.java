package com.dev.tiendainventario.service;

import com.dev.tiendainventario.entity.Categoria;
import com.dev.tiendainventario.entity.Producto;
import com.dev.tiendainventario.exception.ResourceNotFoundException;
import com.dev.tiendainventario.repository.CategoriaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoriaService {

    private final CategoriaRepository repository;

    public List<Categoria> listar() {
        return repository.findAll();
    }

    public Categoria guardar(Categoria categoria) {
        return repository.save(categoria);
    }


    public Categoria actualizar(Long id, Categoria datos) {

        Categoria categoria = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Categoria no encontrado"));
        categoria.setNombre(datos.getNombre());
        return repository.save(categoria);
    }

    public void eliminar(Long id) {
        repository.deleteById(id);
    }


}
