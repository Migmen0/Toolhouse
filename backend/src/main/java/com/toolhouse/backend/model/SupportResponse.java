package com.toolhouse.backend.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SupportResponse {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    private SupportTicket ticket;

    // 🔹 Si la respuesta es del administrador
    @ManyToOne
    @JoinColumn(name = "admin_id")
    private User admin;

    // 🔹 Si la respuesta es del usuario
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    @Column(length = 3000, nullable = false)
    private String message;

    private LocalDateTime createdAt;

    // ✅ Métodos utilitarios
    public boolean isFromAdmin() {
        return admin != null;
    }

    public String getSenderName() {
        if (admin != null) return admin.getUsername();
        if (user != null) return user.getUsername();
        return "Sistema";
    }

    public String getSenderRole() {
        if (admin != null) return "ADMIN";
        if (user != null) return "USER";
        return "SYSTEM";
    }
}


