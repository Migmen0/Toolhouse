package com.toolhouse.backend.repository;

import com.toolhouse.backend.model.AuthProvider;
import com.toolhouse.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
    Optional<User> findByVerificationToken(String token);
    Optional<User> findByResetPasswordToken(String token);

    boolean existsByUsername(String username);
    boolean existsByEmail(String email);

    // Para OAuth2
    Optional<User> findByProviderAndProviderId(AuthProvider provider, String providerId);
}
