package com.toolhouse.backend.controller;

import com.toolhouse.backend.dto.PaymentDTO;
import com.toolhouse.backend.dto.PaymentResponseDto;
import com.toolhouse.backend.service.PaymentService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {
    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    // Pagar una orden y devolver Payment + Invoice + Shipping
    @PostMapping("/{orderId}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public PaymentResponseDto payOrder(@PathVariable Long orderId,
                                       @RequestParam(defaultValue = "CARD") String method) {
        return paymentService.payOrder(orderId, method);
    }

    // Consultar solo el pago de una orden
    @GetMapping("/{orderId}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public PaymentDTO getPaymentByOrder(@PathVariable Long orderId) {
        return paymentService.getPaymentByOrder(orderId);
    }
}
