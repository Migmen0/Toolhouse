package com.toolhouse.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
public class InvoiceDTO {
    private Long id;
    private LocalDateTime issuedAt;
    private BigDecimal total;
    private Long orderId;
}
