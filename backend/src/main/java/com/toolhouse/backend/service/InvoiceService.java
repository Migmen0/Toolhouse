package com.toolhouse.backend.service;

import com.toolhouse.backend.dto.InvoiceDTO;
import com.toolhouse.backend.exception.OrderNotFoundException;
import com.toolhouse.backend.model.Invoice;
import com.toolhouse.backend.model.Order;
import com.toolhouse.backend.model.OrderStatus;
import com.toolhouse.backend.repository.InvoiceRepository;
import com.toolhouse.backend.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class InvoiceService {
    private final InvoiceRepository invoiceRepository;
    private final OrderRepository orderRepository;

    public InvoiceService(InvoiceRepository invoiceRepository, OrderRepository orderRepository) {
        this.invoiceRepository = invoiceRepository;
        this.orderRepository = orderRepository;
    }

    public Invoice generateInvoice(Long orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new OrderNotFoundException(orderId));

        if (order.getStatus() != OrderStatus.PAID) {
            throw new IllegalStateException("La orden no está pagada, no se puede facturar");
        }

        return invoiceRepository.findByOrderId(orderId)
                .orElseGet(() -> {
                    Invoice invoice = Invoice.builder()
                            .issuedAt(LocalDateTime.now())
                            .total(order.getTotal())
                            .order(order)
                            .build();
                    return invoiceRepository.save(invoice);
                });
    }

    private InvoiceDTO toDTO(Invoice invoice) {
        return new InvoiceDTO(
                invoice.getId(),
                invoice.getIssuedAt(),
                invoice.getTotal(),
                invoice.getOrder().getId()
        );
    }

    public InvoiceDTO getInvoice(Long invoiceId) {
        Invoice invoice = invoiceRepository.findById(invoiceId)
                .orElseThrow(() -> new RuntimeException("Factura no encontrada con id: " + invoiceId));
        return toDTO(invoice);
    }

    public InvoiceDTO getInvoiceByOrder(Long orderId) {
        Invoice invoice = invoiceRepository.findByOrderId(orderId)
                .orElseThrow(() -> new RuntimeException("Factura no encontrada para la orden " + orderId));
        return toDTO(invoice);
    }
}
