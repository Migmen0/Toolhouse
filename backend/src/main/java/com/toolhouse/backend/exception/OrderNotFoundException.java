package com.toolhouse.backend.exception;

public class OrderNotFoundException extends RuntimeException {
    public OrderNotFoundException(Long orderId) {
        super("Orden no encontrada con id: " + orderId);
    }
}
