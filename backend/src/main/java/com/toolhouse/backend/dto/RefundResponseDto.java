package com.toolhouse.backend.dto;

import com.toolhouse.backend.model.RefundStatus;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
public class RefundResponseDto {
    private Long id;
    private Long orderId;
    private Long paymentId;
    private BigDecimal amount;
    private RefundStatus status;
    private String reason;
    private LocalDateTime requestedAt;
    private LocalDateTime processedAt;
}
