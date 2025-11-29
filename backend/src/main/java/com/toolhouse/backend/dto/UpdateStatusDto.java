package com.toolhouse.backend.dto;

import com.toolhouse.backend.model.TicketStatus;

/**
 * DTO para actualizar el estado de un ticket de soporte.
 */
public record UpdateStatusDto(
        TicketStatus status
) {}


