package com.toolhouse.backend.service;

import com.toolhouse.backend.dto.RefundRequest;
import com.toolhouse.backend.dto.RefundResponseDto;
import com.toolhouse.backend.exception.OrderNotFoundException;
import com.toolhouse.backend.exception.RefundNotFoundException;
import com.toolhouse.backend.exception.UnauthorizedAccessException;
import com.toolhouse.backend.model.*;
import com.toolhouse.backend.repository.OrderRepository;
import com.toolhouse.backend.repository.PaymentRepository;
import com.toolhouse.backend.repository.RefundRepository;
import com.toolhouse.backend.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class RefundService {

    private final RefundRepository refundRepository;
    private final OrderRepository orderRepository;
    private final PaymentRepository paymentRepository;
    private final NotificationService notificationService;
    private final ProductRepository productRepository;

    public RefundService(RefundRepository refundRepository,
                         OrderRepository orderRepository,
                         PaymentRepository paymentRepository,
                         NotificationService notificationService,
                         ProductRepository productRepository) {
        this.refundRepository = refundRepository;
        this.orderRepository = orderRepository;
        this.paymentRepository = paymentRepository;
        this.notificationService = notificationService;
        this.productRepository = productRepository;
    }

    // 🔄 Solicitar reembolso (USER)
    public RefundResponseDto requestRefund(Long orderId, RefundRequest request, String username) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new OrderNotFoundException(orderId));

        if (!order.getUser().getUsername().equals(username)) {
            throw new UnauthorizedAccessException();
        }

        if (order.getStatus() != OrderStatus.DELIVERED) {
            throw new IllegalStateException("Solo se puede solicitar reembolso de órdenes entregadas.");
        }

        Payment payment = paymentRepository.findByOrderId(orderId)
                .orElseThrow(() -> new RuntimeException("No se encontró pago para esta orden."));

        BigDecimal refundAmount = (request.getAmount() != null)
                ? request.getAmount()
                : payment.getAmount();

        Refund refund = Refund.builder()
                .order(order)
                .payment(payment)
                .amount(refundAmount)
                .reason(request.getReason())
                .status(RefundStatus.REQUESTED)
                .requestedAt(LocalDateTime.now())
                .build();

        Refund saved = refundRepository.save(refund);

        // 🔔 Notificación al ADMIN
        notificationService.createNotification(
                "ADMIN",
                "Nuevo reembolso solicitado para la orden #" + order.getId(),
                NotificationType.REFUND
        );

        return toDto(saved);
    }

    // ✅ Aprobar reembolso (ADMIN)
    public RefundResponseDto approveRefund(Long refundId) {
        Refund refund = refundRepository.findById(refundId)
                .orElseThrow(() -> new RefundNotFoundException(refundId));

        refund.setStatus(RefundStatus.APPROVED);
        refund.setProcessedAt(LocalDateTime.now());
        Refund saved = refundRepository.save(refund);

        notificationService.createNotification(
                refund.getOrder().getUser().getUsername(),
                "Tu reembolso de la orden #" + refund.getOrder().getId() + " fue aprobado.",
                NotificationType.REFUND
        );

        return toDto(saved);
    }

    // ❌ Rechazar reembolso (ADMIN)
    public RefundResponseDto rejectRefund(Long refundId) {
        Refund refund = refundRepository.findById(refundId)
                .orElseThrow(() -> new RefundNotFoundException(refundId));

        refund.setStatus(RefundStatus.REJECTED);
        refund.setProcessedAt(LocalDateTime.now());
        Refund saved = refundRepository.save(refund);

        notificationService.createNotification(
                refund.getOrder().getUser().getUsername(),
                "Tu reembolso de la orden #" + refund.getOrder().getId() + " fue rechazado.",
                NotificationType.REFUND
        );

        return toDto(saved);
    }

    // 💰 Completar reembolso (ADMIN)
    public RefundResponseDto completeRefund(Long refundId) {
        Refund refund = refundRepository.findById(refundId)
                .orElseThrow(() -> new RefundNotFoundException(refundId));

        if (refund.getStatus() != RefundStatus.APPROVED) {
            throw new IllegalStateException("Solo se pueden completar reembolsos aprobados.");
        }

        refund.setStatus(RefundStatus.COMPLETED);
        refund.setProcessedAt(LocalDateTime.now());

        Order order = refund.getOrder();
        order.setStatus(OrderStatus.REFUNDED);
        orderRepository.save(order);

        // Reponer stock de todos los productos de la orden
        order.getItems().forEach(orderItem -> {
            Product product = orderItem.getProduct();
            product.setStock(product.getStock() + orderItem.getQuantity());
            productRepository.save(product);
        });

        Refund saved = refundRepository.save(refund);

        notificationService.createNotification(
                order.getUser().getUsername(),
                "Tu reembolso de la orden #" + order.getId() + " fue completado con éxito.",
                NotificationType.REFUND
        );

        return toDto(saved);
    }

    // 📋 Consultas
    public List<RefundResponseDto> getRefundsByOrder(Long orderId) {
        return refundRepository.findByOrderId(orderId)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    public List<RefundResponseDto> getRefundsByStatus(RefundStatus status) {
        return refundRepository.findByStatus(status)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    // 🔄 Conversión
    private RefundResponseDto toDto(Refund refund) {
        return new RefundResponseDto(
                refund.getId(),
                refund.getOrder().getId(),
                refund.getPayment().getId(),
                refund.getAmount(),
                refund.getStatus(),
                refund.getReason(),
                refund.getRequestedAt(),
                refund.getProcessedAt()
        );
    }
}
