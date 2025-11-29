package com.toolhouse.backend.dto;

import com.toolhouse.backend.model.ShippingStatus;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@AllArgsConstructor
public class ShippingResponseDto {
    private Long id;
    private String address;
    private String city;
    private String country;
    private String postalCode;
    private String trackingNumber;
    private ShippingStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime shippedAt;
    private LocalDateTime deliveredAt;
    private Long orderId;
}
