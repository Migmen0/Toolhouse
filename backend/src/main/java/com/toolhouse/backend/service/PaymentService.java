package com.toolhouse.backend.service;

import com.toolhouse.backend.dto.*;
import com.toolhouse.backend.exception.OrderNotFoundException;
import com.toolhouse.backend.exception.PaymentAlreadyExistsException;
import com.toolhouse.backend.model.*;
import com.toolhouse.backend.repository.OrderRepository;
import com.toolhouse.backend.repository.PaymentRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class PaymentService {
    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;
    private final InvoiceService invoiceService;
    private final ShippingService shippingService;
    private final NotificationService notificationService;

    public PaymentService(PaymentRepository paymentRepository,
                          OrderRepository orderRepository,
                          InvoiceService invoiceService,
                          ShippingService shippingService,
                          NotificationService notificationService) {
        this.paymentRepository = paymentRepository;
        this.orderRepository = orderRepository;
        this.invoiceService = invoiceService;
        this.shippingService = shippingService;
        this.notificationService = notificationService;
    }

    public PaymentResponseDto payOrder(Long orderId, String method) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new OrderNotFoundException(orderId));

        if (order.getStatus() != OrderStatus.PENDING) {
            throw new IllegalStateException("La orden no está pendiente de pago");
        }

        if (paymentRepository.findByOrderId(orderId).isPresent()) {
            throw new PaymentAlreadyExistsException(orderId);
        }

        Payment payment = Payment.builder()
                .method(method)
                .amount(order.getTotal())
                .status(PaymentStatus.PAID)
                .createdAt(LocalDateTime.now())
                .order(order)
                .build();

        order.setStatus(OrderStatus.PAID);
        orderRepository.save(order);

        Payment savedPayment = paymentRepository.save(payment);

        Invoice invoice = invoiceService.generateInvoice(order.getId());

        ShippingResponseDto shipping = shippingService.createAutomaticShipping(order);

        notificationService.createNotification(
                order.getUser().getUsername(),
                "Tu pago de la orden #" + order.getId() + " fue procesado con éxito.",
                NotificationType.PAYMENT
        );

        PaymentDTO paymentDTO = new PaymentDTO(
                savedPayment.getId(),
                savedPayment.getMethod(),
                savedPayment.getAmount(),
                savedPayment.getStatus(),
                savedPayment.getCreatedAt(),
                savedPayment.getOrder().getId()
        );

        InvoiceDTO invoiceDTO = new InvoiceDTO(
                invoice.getId(),
                invoice.getIssuedAt(),
                invoice.getTotal(),
                invoice.getOrder().getId()
        );

        return new PaymentResponseDto(paymentDTO, invoiceDTO, shipping);
    }

    public PaymentDTO getPaymentByOrder(Long orderId) {
        Payment payment = paymentRepository.findByOrderId(orderId)
                .orElseThrow(() -> new RuntimeException("No se encontró pago para la orden con id: " + orderId));

        return new PaymentDTO(
                payment.getId(),
                payment.getMethod(),
                payment.getAmount(),
                payment.getStatus(),
                payment.getCreatedAt(),
                payment.getOrder().getId()
        );
    }
}
