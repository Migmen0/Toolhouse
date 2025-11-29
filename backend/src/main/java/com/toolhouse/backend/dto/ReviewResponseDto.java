package com.toolhouse.backend.dto;

import java.time.LocalDateTime;

public record ReviewResponseDto(
        Long id,
        String username,
        Long productId,
        int rating,
        String comment,
        LocalDateTime createdAt
) {}
