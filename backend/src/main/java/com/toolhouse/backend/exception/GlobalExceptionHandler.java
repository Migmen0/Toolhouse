package com.toolhouse.backend.exception;

import com.toolhouse.backend.dto.ApiError;
import org.springframework.context.MessageSource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import jakarta.servlet.http.HttpServletRequest;
import java.util.Locale;

@ControllerAdvice
public class GlobalExceptionHandler {

    private final MessageSource messageSource;

    public GlobalExceptionHandler(MessageSource messageSource) {
        this.messageSource = messageSource;
    }

    private ResponseEntity<ApiError> buildResponse(HttpStatus status,
                                                   String messageKey,
                                                   Locale locale,
                                                   String path) {
        String message = messageSource.getMessage(messageKey, null, locale);
        return new ResponseEntity<>(ApiError.of(status, message, path), status);
    }

    // 📌 Excepciones personalizadas
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiError> handleNotFound(ResourceNotFoundException ex,
                                                   HttpServletRequest request,
                                                   Locale locale) {
        return buildResponse(HttpStatus.NOT_FOUND, "error.not-found", locale, request.getRequestURI());
    }

    @ExceptionHandler(UnauthorizedAccessException.class)
    public ResponseEntity<ApiError> handleUnauthorized(UnauthorizedAccessException ex,
                                                       HttpServletRequest request,
                                                       Locale locale) {
        return buildResponse(HttpStatus.FORBIDDEN, "error.unauthorized", locale, request.getRequestURI());
    }

    @ExceptionHandler(PaymentAlreadyExistsException.class)
    public ResponseEntity<ApiError> handleConflict(PaymentAlreadyExistsException ex,
                                                   HttpServletRequest request,
                                                   Locale locale) {
        return buildResponse(HttpStatus.CONFLICT, "error.conflict", locale, request.getRequestURI());
    }

    // 📌 Runtime genérico
    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<ApiError> handleRuntime(RuntimeException ex,
                                                  HttpServletRequest request,
                                                  Locale locale) {
        return buildResponse(HttpStatus.BAD_REQUEST, "error.runtime", locale, request.getRequestURI());
    }

    // 📌 Excepción global
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiError> handleGeneric(Exception ex,
                                                  HttpServletRequest request,
                                                  Locale locale) {
        return buildResponse(HttpStatus.INTERNAL_SERVER_ERROR, "error.internal", locale, request.getRequestURI());
    }
}
