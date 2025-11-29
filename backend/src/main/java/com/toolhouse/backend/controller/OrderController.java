package com.toolhouse.backend.controller;

import com.toolhouse.backend.dto.OrderDto;
import com.toolhouse.backend.dto.OrderRequestDto;
import com.toolhouse.backend.model.OrderStatus;
import com.toolhouse.backend.service.OrderService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // 📦 Crear orden (usuario)
    @PostMapping
    @PreAuthorize("hasRole('USER')")
    public OrderDto createOrder(Authentication auth, @RequestBody OrderRequestDto orderRequest) {
        return orderService.createOrder(auth.getName(), orderRequest);
    }

    // 👤 Obtener mis órdenes
    @GetMapping
    @PreAuthorize("hasRole('USER')")
    public List<OrderDto> getMyOrders(Authentication auth) {
        return orderService.getOrdersByUser(auth.getName());
    }

    // 👑 Obtener todas las órdenes (admin)
    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    public List<OrderDto> getAllOrders() {
        return orderService.getAllOrders();
    }

    // ⚙️ Cambiar estado (solo admin)
    @PutMapping("/{orderId}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public OrderDto updateStatus(@PathVariable Long orderId, @RequestParam OrderStatus status) {
        return orderService.updateStatus(orderId, status);
    }
}


