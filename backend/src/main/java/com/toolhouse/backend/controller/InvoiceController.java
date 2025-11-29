package com.toolhouse.backend.controller;

import com.toolhouse.backend.dto.InvoiceDTO;
import com.toolhouse.backend.model.Invoice;
import com.toolhouse.backend.model.Order;
import com.toolhouse.backend.repository.OrderRepository;
import com.toolhouse.backend.service.InvoiceService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/invoices")
public class InvoiceController {
    private final InvoiceService invoiceService;
    private final OrderRepository orderRepository;

    public InvoiceController(InvoiceService invoiceService, OrderRepository orderRepository) {
        this.invoiceService = invoiceService;
        this.orderRepository = orderRepository;
    }

    // Obtener factura por id
    @GetMapping("/{invoiceId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('USER')")
    public InvoiceDTO getInvoice(@PathVariable Long invoiceId, Authentication auth) {
        Invoice invoice = invoiceService.generateInvoice(invoiceId); // generamos o recuperamos
        // Validación de acceso para USER
        if (auth.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_USER"))) {
            if (!invoice.getOrder().getUser().getUsername().equals(auth.getName())) {
                throw new RuntimeException("No tienes acceso a esta factura");
            }
        }
        return new InvoiceDTO(
                invoice.getId(),
                invoice.getIssuedAt(),
                invoice.getTotal(),
                invoice.getOrder().getId()
        );
    }

    // Obtener factura de una orden
    @GetMapping("/order/{orderId}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('USER')")
    public InvoiceDTO getInvoiceByOrder(@PathVariable Long orderId, Authentication auth) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Orden no encontrada con id: " + orderId));

        // Validación de acceso para USER
        if (auth.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_USER"))) {
            if (!order.getUser().getUsername().equals(auth.getName())) {
                throw new RuntimeException("No tienes acceso a esta orden");
            }
        }
        return invoiceService.getInvoiceByOrder(orderId);
    }
}
