package com.toolhouse.backend.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "users")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @ToString
public class User extends Auditable<String> {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;

    @Column(nullable = true) // 🔹 Puede ser null si el usuario viene de Google
    private String password;

    @Column(unique = true, nullable = false)
    private String email;

    private boolean enabled = true;

    // ✅ Verificación de correo (solo para usuarios locales)
    private boolean verified = false;
    private String verificationToken;
    private LocalDateTime verificationTokenExpiry;

    // ✅ Recuperación de contraseña
    private String resetPasswordToken;
    private LocalDateTime resetPasswordExpiry;

    // 📦 Dirección
    private String address;
    private String city;
    private String country;
    private String postalCode;

    // 🔐 OAuth2
    @Enumerated(EnumType.STRING)
    private AuthProvider provider = AuthProvider.LOCAL; // Por defecto LOCAL
    private String providerId;     // ID del proveedor (sub de Google)
    private String pictureUrl;     // Foto de perfil

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "user_roles",
            joinColumns = @JoinColumn(name = "user_id"),
            inverseJoinColumns = @JoinColumn(name = "role_id")
    )
    private Set<Role> roles = new HashSet<>();

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<WishlistItem> wishlist = new HashSet<>();
}
