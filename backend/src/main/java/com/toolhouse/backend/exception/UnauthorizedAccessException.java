package com.toolhouse.backend.exception;

public class UnauthorizedAccessException extends RuntimeException {
    public UnauthorizedAccessException() {
        super("No tienes acceso a este recurso.");
    }

    public UnauthorizedAccessException(String message) {
        super(message);
    }
}
