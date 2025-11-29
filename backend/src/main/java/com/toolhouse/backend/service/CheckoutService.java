package com.toolhouse.backend.service;

import com.toolhouse.backend.dto.CheckoutResponseDto;
import com.toolhouse.backend.dto.OrderItemDto;
import com.toolhouse.backend.model.*;
import com.toolhouse.backend.repository.CartItemRepository;
import com.toolhouse.backend.repository.OrderItemRepository;
import com.toolhouse.backend.repository.OrderRepository;
import com.toolhouse.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CheckoutService {

    private final CartItemRepository cartItemRepository;
    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final UserRepository userRepository;

    public CheckoutService(CartItemRepository cartItemRepository,
                           OrderRepository orderRepository,
                           OrderItemRepository orderItemRepository,
                           UserRepository userRepository) {
        this.cartItemRepository = cartItemRepository;
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.userRepository = userRepository;
    }

    public CheckoutResponseDto checkout(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado: " + username));

        List<CartItem> cartItems = cartItemRepository.findByUser(user);

        if (cartItems.isEmpty()) {
            throw new RuntimeException("El carrito está vacío, no se puede realizar el checkout.");
        }

        // Calcular total con BigDecimal
        BigDecimal total = cartItems.stream()
                .map(item -> item.getProduct().getPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Crear orden
        Order order = new Order();
        order.setUser(user);
        order.setStatus(OrderStatus.PENDING);
        order.setCreatedAt(LocalDateTime.now());
        order.setTotal(total);

        Order savedOrder = orderRepository.save(order);

        // Crear OrderItems a partir del carrito
        List<OrderItem> orderItems = cartItems.stream().map(item ->
                new OrderItem(
                        null,
                        savedOrder,
                        item.getProduct(),
                        item.getQuantity(),
                        item.getProduct().getPrice()
                )
        ).toList();

        orderItemRepository.saveAll(orderItems);

        // Vaciar carrito
        cartItemRepository.deleteAll(cartItems);

        // Mapear a DTOs
        List<OrderItemDto> itemDtos = orderItems.stream().map(oi ->
                new OrderItemDto(
                        oi.getId(),
                        oi.getProduct().getId(),
                        oi.getProduct().getName(),
                        oi.getQuantity(),
                        oi.getPrice(),
                        oi.getPrice().multiply(BigDecimal.valueOf(oi.getQuantity()))
                )
        ).collect(Collectors.toList());

        return new CheckoutResponseDto(
                savedOrder.getId(),
                savedOrder.getTotal(),
                savedOrder.getStatus().name(),
                itemDtos
        );
    }
}
