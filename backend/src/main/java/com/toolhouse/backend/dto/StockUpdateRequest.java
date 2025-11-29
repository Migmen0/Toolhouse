package com.toolhouse.backend.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class StockUpdateRequest {
    private Long productId;
    private Integer quantity; // cantidad a asignar o restar
}
