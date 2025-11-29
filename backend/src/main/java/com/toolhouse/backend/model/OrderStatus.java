package com.toolhouse.backend.model;

public enum OrderStatus {
    PENDING,    // creada pero no pagada
    PAID,       // pagada
    SHIPPED,    // enviada
    DELIVERED,  // entregada
    CANCELLED,   // cancelada
    REFUNDED
}
