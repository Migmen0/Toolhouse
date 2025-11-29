package com.toolhouse.backend.controller;

import com.toolhouse.backend.dto.ApiError;
import com.toolhouse.backend.dto.UserDTO;
import com.toolhouse.backend.dto.PasswordChangeRequest;
import com.toolhouse.backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    // 📌 Perfil propio
    @GetMapping("/me")
    public ResponseEntity<UserDTO> getMyProfile(Authentication auth) {
        return ResponseEntity.ok(userService.getProfile(auth.getName()));
    }

    // 📌 Actualizar perfil propio
    @PutMapping("/me")
    public ResponseEntity<UserDTO> updateMyProfile(
            Authentication auth,
            @RequestBody UserDTO updatedUser
    ) {
        return ResponseEntity.ok(userService.updateProfile(auth.getName(), updatedUser));
    }

    // 📌 Listar todos (ADMIN)
    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    public List<UserDTO> getAllUsers() {
        return userService.getAllUsers();
    }

    // 📌 Detalle por ID (ADMIN)
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UserDTO> getUserById(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getById(id));
    }

    // 📌 Asignar admin
    @PostMapping("/make-admin/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiError> makeAdmin(@PathVariable Long id) {
        userService.makeAdmin(id);
        return ResponseEntity.ok(ApiError.simpleMessage("✅ Usuario ahora es ADMIN"));
    }

    // 📌 Actualizar roles
    @PutMapping("/{id}/roles")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UserDTO> updateRoles(@PathVariable Long id, @RequestBody Set<String> roles) {
        return ResponseEntity.ok(userService.updateRoles(id, roles));
    }

    // 📌 Habilitar usuario
    @PutMapping("/{id}/enable")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiError> enableUser(@PathVariable Long id) {
        userService.setUserEnabled(id, true);
        return ResponseEntity.ok(ApiError.simpleMessage("✅ Usuario habilitado"));
    }

    // 📌 Deshabilitar usuario
    @PutMapping("/{id}/disable")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiError> disableUser(@PathVariable Long id) {
        userService.setUserEnabled(id, false);
        return ResponseEntity.ok(ApiError.simpleMessage("⚠️ Usuario deshabilitado"));
    }

    // 📌 Eliminar usuario
    @DeleteMapping("/delete/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiError> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.ok(ApiError.simpleMessage("✅ Usuario eliminado correctamente"));
    }

    // 📌 Cambiar contraseña (usuario autenticado)
    @PutMapping("/me/password")
    public ResponseEntity<ApiError> updatePassword(
            Authentication auth,
            @RequestBody PasswordChangeRequest request
    ) {
        userService.changePassword(auth.getName(), request);
        return ResponseEntity.ok(ApiError.simpleMessage("✅ Contraseña actualizada correctamente"));
    }
}
