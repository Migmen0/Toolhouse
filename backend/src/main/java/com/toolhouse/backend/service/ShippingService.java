package com.toolhouse.backend.service;

import com.toolhouse.backend.dto.ShippingRequestDto;
import com.toolhouse.backend.dto.ShippingResponseDto;
import com.toolhouse.backend.model.*;
import com.toolhouse.backend.repository.OrderRepository;
import com.toolhouse.backend.repository.ShippingRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ShippingService {

    private final ShippingRepository shippingRepository;
    private final OrderRepository orderRepository;
    private final NotificationService notificationService;

    public ShippingService(ShippingRepository shippingRepository,
                           OrderRepository orderRepository,
                           NotificationService notificationService) {
        this.shippingRepository = shippingRepository;
        this.orderRepository = orderRepository;
        this.notificationService = notificationService;
    }

    // 📦 Crear un envío manual para una orden pagada (ADMIN)
    public ShippingResponseDto createShipping(Long orderId, ShippingRequestDto request) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Orden no encontrada con id: " + orderId));

        if (order.getStatus() != OrderStatus.PAID) {
            throw new RuntimeException("No se puede generar un envío para una orden que no esté pagada.");
        }

        Shipping shipping = Shipping.builder()
                .order(order)
                .address(request.getAddress())
                .city(request.getCity())
                .country(request.getCountry())
                .postalCode(request.getPostalCode())
                .trackingNumber(request.getTrackingNumber())
                .status(ShippingStatus.PENDING)
                .createdAt(LocalDateTime.now())
                .build();

        Shipping saved = shippingRepository.save(shipping);

        // 🔔 Notificación al usuario
        notificationService.createNotification(
                order.getUser().getUsername(),
                "Se creó un envío para tu orden #" + order.getId(),
                NotificationType.SHIPPING
        );

        return toDto(saved);
    }

    // ✅ Crear automáticamente un envío al pagar una orden
    public ShippingResponseDto createAutomaticShipping(Order order) {
        if (order.getStatus() != OrderStatus.PAID) {
            throw new RuntimeException("No se puede generar un envío para una orden que no esté pagada.");
        }

        // ⚠️ Evitar duplicados
        List<Shipping> existing = shippingRepository.findByOrderId(order.getId());
        if (!existing.isEmpty()) {
            return toDto(existing.get(0));
        }

        Shipping shipping = Shipping.builder()
                .order(order)
                .address(order.getUser().getAddress())
                .city(order.getUser().getCity())
                .country(order.getUser().getCountry())
                .postalCode(order.getUser().getPostalCode())
                .trackingNumber("TH-" + order.getId() + "-" + System.currentTimeMillis())
                .status(ShippingStatus.PENDING)
                .createdAt(LocalDateTime.now())
                .build();

        Shipping saved = shippingRepository.save(shipping);

        // 🔔 Notificación al usuario
        notificationService.createNotification(
                order.getUser().getUsername(),
                "Tu envío de la orden #" + order.getId() + " fue creado automáticamente.",
                NotificationType.SHIPPING
        );

        return toDto(saved);
    }

    // 🚚 Cambiar estado a "Enviado"
    public ShippingResponseDto markAsShipped(Long shippingId) {
        Shipping shipping = shippingRepository.findById(shippingId)
                .orElseThrow(() -> new RuntimeException("Envío no encontrado con id: " + shippingId));

        shipping.setStatus(ShippingStatus.SHIPPED);
        shipping.setShippedAt(LocalDateTime.now());
        Shipping saved = shippingRepository.save(shipping);

        // 🔔 Notificación
        notificationService.createNotification(
                shipping.getOrder().getUser().getUsername(),
                "Tu envío #" + shipping.getId() + " fue marcado como ENVIADO.",
                NotificationType.SHIPPING
        );

        return toDto(saved);
    }

    // 📬 Cambiar estado a "Entregado"
    public ShippingResponseDto markAsDelivered(Long shippingId) {
        Shipping shipping = shippingRepository.findById(shippingId)
                .orElseThrow(() -> new RuntimeException("Envío no encontrado con id: " + shippingId));

        shipping.setStatus(ShippingStatus.DELIVERED);
        shipping.setDeliveredAt(LocalDateTime.now());
        Shipping saved = shippingRepository.save(shipping);

        // 🔔 Notificación
        notificationService.createNotification(
                shipping.getOrder().getUser().getUsername(),
                "Tu envío #" + shipping.getId() + " fue marcado como ENTREGADO.",
                NotificationType.SHIPPING
        );

        return toDto(saved);
    }

    // 🔎 Obtener envíos por estado
    public List<ShippingResponseDto> getByStatus(ShippingStatus status) {
        return shippingRepository.findByStatus(status)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    // 🔎 Obtener envíos por orden
    public List<ShippingResponseDto> getByOrder(Long orderId) {
        return shippingRepository.findByOrderId(orderId)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    // 🔎 Obtener envíos de una orden (validando usuario)
    public List<ShippingResponseDto> getByOrderAndUsername(Long orderId, String username) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Orden no encontrada con id: " + orderId));

        if (!order.getUser().getUsername().equals(username)) {
            throw new RuntimeException("No tienes acceso a esta orden.");
        }

        return shippingRepository.findByOrderId(orderId)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    // 🔎 Obtener TODOS los envíos de un usuario autenticado
    public List<ShippingResponseDto> getAllByUsername(String username) {
        return shippingRepository.findAllByOrder_User_Username(username)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    // 🔄 Conversión de Entity a DTO
    private ShippingResponseDto toDto(Shipping shipping) {
        return new ShippingResponseDto(
                shipping.getId(),
                shipping.getAddress(),
                shipping.getCity(),
                shipping.getCountry(),
                shipping.getPostalCode(),
                shipping.getTrackingNumber(),
                shipping.getStatus(),
                shipping.getCreatedAt(),
                shipping.getShippedAt(),
                shipping.getDeliveredAt(),
                shipping.getOrder().getId()
        );
    }
}
