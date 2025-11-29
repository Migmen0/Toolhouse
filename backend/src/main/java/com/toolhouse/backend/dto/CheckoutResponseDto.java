package com.toolhouse.backend.dto;

import java.math.BigDecimal;
import java.util.List;

public record CheckoutResponseDto(
        Long orderId,
        BigDecimal total,
        String status,
        List<OrderItemDto> items
) {}
