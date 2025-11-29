package com.toolhouse.backend.controller;

import com.toolhouse.backend.dto.ShippingRequestDto;
import com.toolhouse.backend.dto.ShippingResponseDto;
import com.toolhouse.backend.model.ShippingStatus;
import com.toolhouse.backend.service.ShippingService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shippings")
public class ShippingController {

    private final ShippingService shippingService;

    public ShippingController(ShippingService shippingService) {
        this.shippingService = shippingService;
    }

    // 📦 Crear un envío manual para una orden (ADMIN)
    @PostMapping("/{orderId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ShippingResponseDto createShipping(
            @PathVariable Long orderId,
            @RequestBody ShippingRequestDto request
    ) {
        return shippingService.createShipping(orderId, request);
    }

    // 🚚 Marcar un envío como "Enviado" (ADMIN)
    @PutMapping("/{shippingId}/ship")
    @PreAuthorize("hasRole('ADMIN')")
    public ShippingResponseDto markAsShipped(@PathVariable Long shippingId) {
        return shippingService.markAsShipped(shippingId);
    }

    // 📬 Marcar un envío como "Entregado" (ADMIN)
    @PutMapping("/{shippingId}/deliver")
    @PreAuthorize("hasRole('ADMIN')")
    public ShippingResponseDto markAsDelivered(@PathVariable Long shippingId) {
        return shippingService.markAsDelivered(shippingId);
    }

    // 🔎 Obtener envíos por estado (ADMIN)
    @GetMapping("/status/{status}")
    @PreAuthorize("hasRole('ADMIN')")
    public List<ShippingResponseDto> getByStatus(@PathVariable ShippingStatus status) {
        return shippingService.getByStatus(status);
    }

    // 🔎 Obtener envíos de una orden (ADMIN puede ver todos, USER solo los suyos)
    @GetMapping("/order/{orderId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('USER')")
    public List<ShippingResponseDto> getByOrder(@PathVariable Long orderId, Authentication auth) {
        boolean isAdmin = auth.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));

        if (isAdmin) {
            return shippingService.getByOrder(orderId);
        }
        return shippingService.getByOrderAndUsername(orderId, auth.getName());
    }

    // 🔎 Obtener todos los envíos del usuario autenticado (USER)
    @GetMapping("/my")
    @PreAuthorize("hasRole('USER')")
    public List<ShippingResponseDto> getMyShippings(Authentication auth) {
        return shippingService.getAllByUsername(auth.getName());
    }
}
