package com.toolhouse.backend.exception;

public class RefundNotFoundException extends RuntimeException {
    public RefundNotFoundException(Long refundId) {
        super("Reembolso no encontrado con id: " + refundId);
    }
}
