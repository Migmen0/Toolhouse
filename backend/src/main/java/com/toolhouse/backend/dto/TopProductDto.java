package com.toolhouse.backend.dto;

import java.math.BigDecimal;

public record TopProductDto(
        Long productId,
        String productName,
        Long totalQuantity,
        BigDecimal totalRevenue
) {}
