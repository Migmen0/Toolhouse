package com.toolhouse.backend.dto;

public record ProductStockResponse(
        Long productId,
        String name,
        Integer stock
) {}
