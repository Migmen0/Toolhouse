package com.toolhouse.backend.exception;

public class PaymentAlreadyExistsException extends RuntimeException {
    public PaymentAlreadyExistsException(Long orderId) {
        super("La orden con id " + orderId + " ya tiene un pago registrado");
    }

    public PaymentAlreadyExistsException(String message) {
        super(message);
    }
}
