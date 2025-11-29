package com.toolhouse.backend.exception;

/**
 * Excepción personalizada para recursos no encontrados en la base de datos.
 */
public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
