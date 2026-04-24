package com.dev.tiendainventario.service;

import com.dev.tiendainventario.dto.CategoriaDTO;
import com.dev.tiendainventario.dto.ProductoRequestDTO;
import com.dev.tiendainventario.dto.ProductoResponseDTO;
import com.dev.tiendainventario.entity.Categoria;
import com.dev.tiendainventario.entity.Producto;
import com.dev.tiendainventario.exception.ResourceNotFoundException;
import com.dev.tiendainventario.repository.CategoriaRepository;
import com.dev.tiendainventario.repository.ProductoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductoService {

    private final ProductoRepository productoRepository;
    private final CategoriaRepository categoriaRepository;

    public List<ProductoResponseDTO> listar() {
        return productoRepository.findAll()
                .stream()
                .map(this::toResponseDTO)
                .toList();
    }

    public ProductoResponseDTO guardar(ProductoRequestDTO dto) {
        Categoria categoria = categoriaRepository.findById(dto.getCategoriaId())
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado"));

        Producto producto = new Producto();
        producto.setNombre(dto.getNombre());
        producto.setPrecio(dto.getPrecio());
        producto.setTipoVenta(dto.getTipoVenta());
        producto.setStockActual(dto.getStockActual());
        producto.setStockMinimo(dto.getStockMinimo());
        producto.setCategoria(categoria);

        return toResponseDTO(productoRepository.save(producto));
    }

    public ProductoResponseDTO actualizar(Long id, ProductoRequestDTO dto) {
        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado"));

        Categoria categoria = categoriaRepository.findById(dto.getCategoriaId())
                .orElseThrow(() -> new ResourceNotFoundException("Categoria no encontrada"));

        producto.setNombre(dto.getNombre());
        producto.setPrecio(dto.getPrecio());
        producto.setTipoVenta(dto.getTipoVenta());
        producto.setStockActual(dto.getStockActual());
        producto.setStockMinimo(dto.getStockMinimo());
        producto.setCategoria(categoria);

        return toResponseDTO(productoRepository.save(producto));
    }

    public void eliminar(Long id) {
        productoRepository.deleteById(id);
    }

    public List<ProductoResponseDTO> obtenerProductosBajoStock() {
        return productoRepository.findProductosBajoStock()
                .stream()
                .map(this::toResponseDTO)
                .toList();
    }

    // Convierte Entidad → DTO de respuesta
    private ProductoResponseDTO toResponseDTO(Producto p) {
        CategoriaDTO catDTO = new CategoriaDTO(
                p.getCategoria().getId(),
                p.getCategoria().getNombre()
        );
        return new ProductoResponseDTO(
                p.getId(),
                p.getNombre(),
                p.getPrecio(),
                p.getTipoVenta(),
                p.getStockActual(),
                p.getStockMinimo(),
                catDTO
        );
    }


    public ProductoResponseDTO buscarPorId(Long id) {
        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado con id: " + id));
        return toResponseDTO(producto);
    }

    public Page<ProductoResponseDTO> buscar(String nombre, Long categoriaId, int pagina, int tamanio) {
        Pageable pageable = PageRequest.of(pagina, tamanio, Sort.by("nombre").ascending());
        return productoRepository.buscar(nombre, categoriaId, pageable)
                .map(this::toResponseDTO);
    }
}
