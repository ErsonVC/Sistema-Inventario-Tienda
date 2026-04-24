package com.dev.tiendainventario.dto;

import com.dev.tiendainventario.entity.TipoVenta;
import lombok.*;

import java.math.BigDecimal;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class ProductoResponseDTO {
    private Long id;
    private String nombre;
    private BigDecimal precio;
    private TipoVenta tipoVenta;
    private BigDecimal stockActual;
    private BigDecimal stockMinimo;
    private CategoriaDTO categoria;  // objeto completo para mostrarlo en el frontend
}