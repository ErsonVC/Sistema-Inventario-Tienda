package com.dev.tiendainventario.entity;

import jakarta.annotation.Nullable;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@Table(name = "productos")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class Producto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable= false)
    private String nombre;

    @Column(nullable= false)
    private BigDecimal precio;

    @Enumerated(EnumType.STRING)
    @Column(nullable= false)
    private TipoVenta tipoVenta;

    @Column(nullable= false)
    private BigDecimal stockActual;

    @Column(nullable= false)
    private BigDecimal stockMinimo;

    @ManyToOne
    @JoinColumn(name = "categoria_id", nullable = false)
    private Categoria categoria;
}
