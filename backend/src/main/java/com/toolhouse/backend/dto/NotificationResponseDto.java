package com.toolhouse.backend.dto;

import com.toolhouse.backend.model.NotificationType;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
public class NotificationResponseDto {
    private Long id;
    private String recipient;
    private String message;
    private NotificationType type;
    private boolean read;
    private LocalDateTime createdAt;
}
