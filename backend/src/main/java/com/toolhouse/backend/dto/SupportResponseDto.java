package com.toolhouse.backend.dto;

import java.time.LocalDateTime;

public record SupportResponseDto(
        Long id,
        String message,
        LocalDateTime createdAt,
        String senderUsername,
        String senderRole
) {}
