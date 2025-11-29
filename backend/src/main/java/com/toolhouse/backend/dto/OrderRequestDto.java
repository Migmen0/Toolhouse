package com.toolhouse.backend.dto;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class OrderRequestDto {
    private String address;
    private String phone;
    private String paymentMethod;
    private String notes;

}




