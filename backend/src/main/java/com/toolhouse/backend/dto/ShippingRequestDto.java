package com.toolhouse.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ShippingRequestDto {

    @NotBlank(message = "La dirección es obligatoria")
    @Size(max = 255)
    private String address;

    @NotBlank(message = "La ciudad es obligatoria")
    @Size(max = 100)
    private String city;

    @NotBlank(message = "El país es obligatorio")
    @Size(max = 100)
    private String country;

    @NotBlank(message = "El código postal es obligatorio")
    @Size(max = 20)
    private String postalCode;

    private String trackingNumber;
}
