package com.toolhouse.backend.model;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "orders")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@ToString
public class Order extends Auditable<String> {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Usuario que hace la orden
    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    // Fecha de creación
    private LocalDateTime createdAt = LocalDateTime.now();

    // Estado de la orden
    @Enumerated(EnumType.STRING)
    private OrderStatus status = OrderStatus.PENDING;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<OrderItem> items;

    @Column(precision = 15, scale = 2)
    private BigDecimal total = BigDecimal.ZERO;

    // 🏠 Información adicional de compra
    private String address;

    private String phone;

    private String paymentMethod; // NEQUI, PSE, DAVIPLATA, EFECTIVO, ETC
}


