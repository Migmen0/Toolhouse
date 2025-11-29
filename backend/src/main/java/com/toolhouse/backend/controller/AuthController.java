package com.toolhouse.backend.controller;

import com.toolhouse.backend.dto.AuthRequest;
import com.toolhouse.backend.dto.AuthResponse;
import com.toolhouse.backend.dto.RegisterRequest;
import com.toolhouse.backend.dto.UserDTO;
import com.toolhouse.backend.model.User;
import com.toolhouse.backend.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.context.MessageSource;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final MessageSource messageSource;

    // 📌 Registro
    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody RegisterRequest req, Locale locale) {
        String responseKey = authService.register(req);
        return buildMessageResponse(responseKey, locale);
    }

    // 📌 Login (devuelve token + usuario)
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest req) {
        return ResponseEntity.ok(authService.login(req));
    }

    // 📌 Obtener usuario autenticado
    @GetMapping("/me")
    public ResponseEntity<UserDTO> me(@AuthenticationPrincipal UserDetails userDetails) {
        User user = authService.getCurrentUser(userDetails.getUsername());
        return ResponseEntity.ok(UserDTO.fromEntity(user));
    }

    // 📌 Verificar correo
    @GetMapping("/verify-email")
    public ResponseEntity<Map<String, Object>> verifyEmail(@RequestParam String token, Locale locale) {
        String responseKey = authService.verifyEmail(token);
        return buildMessageResponse(responseKey, locale);
    }

    // 📌 Recuperar contraseña
    @PostMapping("/forgot-password")
    public ResponseEntity<Map<String, Object>> forgotPassword(@RequestParam String email, Locale locale) {
        String responseKey = authService.forgotPassword(email);
        return buildMessageResponse(responseKey, locale);
    }

    // 📌 Restablecer contraseña
    @PostMapping("/reset-password")
    public ResponseEntity<Map<String, Object>> resetPassword(@RequestParam String token,
                                                             @RequestParam String newPassword,
                                                             Locale locale) {
        String responseKey = authService.resetPassword(token, newPassword);
        return buildMessageResponse(responseKey, locale);
    }

    // 🔧 Método utilitario para devolver {status, message}
    private ResponseEntity<Map<String, Object>> buildMessageResponse(String key, Locale locale) {
        String message = messageSource.getMessage(key, null, locale);
        Map<String, Object> body = new HashMap<>();
        body.put("status", "success");
        body.put("message", message);
        return ResponseEntity.ok(body);
    }
}
