package com.dev.tiendainventario.controller;

import com.dev.tiendainventario.service.AlertaStockService;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/alertas")
@RequiredArgsConstructor
@Tag(name = "Alertas")
public class AlertaStockController {

    private final AlertaStockService alertaStockService;

    // ⚠️ Solo para pruebas — disparar alerta manualmente
    @PostMapping("/test")
    public ResponseEntity<String> testAlerta() {
        alertaStockService.verificarStockMinimo();
        return ResponseEntity.ok("Alerta ejecutada — revisa tu correo 📧");
    }
}