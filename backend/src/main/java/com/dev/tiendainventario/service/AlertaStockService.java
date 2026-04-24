package com.dev.tiendainventario.service;

import com.dev.tiendainventario.dto.ProductoResponseDTO;
import com.dev.tiendainventario.entity.Producto;
import com.dev.tiendainventario.entity.TipoVenta;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AlertaStockService {

    private final ProductoService productoService;
    private final EmailService emailService;

    @Value("${alerta.email.destinatario}")
    private String destinatario;

    // Se ejecuta todos los días a las 8:00 AM
    @Scheduled(cron = "0 0 8 * * *")
    public void verificarStockMinimo() {
        List<ProductoResponseDTO> bajoStock = productoService.obtenerProductosBajoStock();

        if (bajoStock.isEmpty()) return;

        StringBuilder mensaje = new StringBuilder("⚠️ Productos con stock bajo:\n\n");
        for (ProductoResponseDTO p : bajoStock) {
            // Si es GRANEL → "kg", si es UNIDAD → "unidades"
            String unidad = p.getTipoVenta() == TipoVenta.GRANEL ? "kg" : "unidades";

            mensaje.append("- ").append(p.getNombre())
                    .append(" | Stock actual: ").append(p.getStockActual()).append(" ").append(unidad)
                    .append(" | Stock mínimo: ").append(p.getStockMinimo()).append(" ").append(unidad)
                    .append("\n");
        }

        emailService.enviarAlerta(destinatario, "⚠️ Alerta de Stock Mínimo", mensaje.toString());
    }
}