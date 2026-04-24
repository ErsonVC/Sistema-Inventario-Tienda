package com.dev.tiendainventario.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class CategoriaDTO {
    private Long id;

    @NotBlank(message = "El nombre es obligatorio")
    private String nombre;
}