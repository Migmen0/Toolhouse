package com.toolhouse.backend.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "shippings")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Shipping {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String address;
    private String city;
    private String country;
    private String postalCode;

    private String trackingNumber;

    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    private LocalDateTime shippedAt;
    private LocalDateTime deliveredAt;

    @Enumerated(EnumType.STRING)
    private ShippingStatus status;

    @ManyToOne(fetch = FetchType.LAZY) // ⚡ lazy para rendimiento
    @JoinColumn(name = "order_id", nullable = false)
    private Order order;
}
