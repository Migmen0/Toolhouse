package com.toolhouse.backend.controller;

import com.toolhouse.backend.repository.ProductRepository;
import com.toolhouse.backend.repository.UserRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/dashboard")
@PreAuthorize("hasRole('ADMIN')")
public class AdminDashboardController {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    public AdminDashboardController(
            UserRepository userRepository,
            ProductRepository productRepository
    ) {
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }

    @GetMapping
    public Map<String, Long> getStats() {
        Map<String, Long> stats = new HashMap<>();
        try {
            stats.put("users", userRepository.count());
            stats.put("products", productRepository.count());
            stats.put("orders", 0L); // si aún no tienes tabla de órdenes
            stats.put("support", 0L); // si aún no tienes tickets
        } catch (Exception e) {
            throw new RuntimeException("Error al obtener métricas del panel: " + e.getMessage());
        }
        return stats;
    }
}


