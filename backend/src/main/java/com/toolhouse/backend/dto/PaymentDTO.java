package com.toolhouse.backend.dto;

import com.toolhouse.backend.model.PaymentStatus;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter @Setter @AllArgsConstructor
public class PaymentDTO {
    private Long id;
    private String method;
    private BigDecimal amount; // ✅ ahora BigDecimal
    private PaymentStatus status;
    private LocalDateTime createdAt;
    private Long orderId;
}
