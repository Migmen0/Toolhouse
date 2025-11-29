package com.toolhouse.backend.dto;

import com.toolhouse.backend.model.TicketStatus;

import java.time.LocalDateTime;
import java.util.List;

public record SupportTicketResponseDto(
        Long id,
        UserDTO user,
        String subject,
        String message,
        TicketStatus status,
        LocalDateTime createdAt,
        LocalDateTime updatedAt,
        List<SupportResponseDto> responses
) {}
