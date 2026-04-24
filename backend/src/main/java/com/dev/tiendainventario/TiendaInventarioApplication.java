package com.dev.tiendainventario;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class TiendaInventarioApplication {

    public static void main(String[] args) {
        SpringApplication.run(TiendaInventarioApplication.class, args);
    }

}
