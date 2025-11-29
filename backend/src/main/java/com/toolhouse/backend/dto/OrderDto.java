package com.toolhouse.backend.dto;

import com.toolhouse.backend.model.OrderStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record OrderDto(
        Long id,
        String username,
        OrderStatus status,
        BigDecimal total,
        LocalDateTime createdAt,
        List<OrderItemDto> items
) {}
