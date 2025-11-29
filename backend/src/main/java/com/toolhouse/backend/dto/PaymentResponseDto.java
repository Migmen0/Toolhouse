package com.toolhouse.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class PaymentResponseDto {
    private PaymentDTO payment;
    private InvoiceDTO invoice;
    private ShippingResponseDto shipping;
}
