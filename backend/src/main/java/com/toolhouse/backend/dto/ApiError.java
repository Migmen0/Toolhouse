package com.toolhouse.backend.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Builder;
import lombok.Value;
import org.springframework.http.HttpStatus;

import java.time.LocalDateTime;

@Value
@Builder
public class ApiError {
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    LocalDateTime timestamp;
    int status;
    String error;     // HttpStatus reason
    String message;   // i18n-resuelta
    String path;      // request URI

    // 📌 Crear ApiError a partir de un HttpStatus
    public static ApiError of(HttpStatus status, String message, String path) {
        return ApiError.builder()
                .timestamp(LocalDateTime.now())
                .status(status.value())
                .error(status.getReasonPhrase())
                .message(message)
                .path(path)
                .build();
    }

    // 📌 Método de conveniencia para mensajes simples (ej. respuestas 200 OK)
    public static ApiError simpleMessage(String message) {
        return ApiError.builder()
                .timestamp(LocalDateTime.now())
                .status(HttpStatus.OK.value())
                .error(HttpStatus.OK.getReasonPhrase())
                .message(message)
                .path(null)
                .build();
    }
}
