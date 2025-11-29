package com.toolhouse.backend.dto;



public record SupportTicketRequestDto(
        String subject,
        String message,
        String status // ✅ nuevo campo opcional
) {
    public String subject() {
        return subject;
    }

    public String message() {
        return message;
    }

    public String status() {
        return status;
    }

    public String getStatus() {
        return status;
    }

    public String getMessage() {
        return message;
    }
}