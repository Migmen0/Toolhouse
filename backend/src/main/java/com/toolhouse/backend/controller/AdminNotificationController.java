package com.toolhouse.backend.controller.admin;

import com.toolhouse.backend.dto.NotificationResponseDto;
import com.toolhouse.backend.model.NotificationType;
import com.toolhouse.backend.service.NotificationService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/notifications")
@PreAuthorize("hasRole('ADMIN')")
public class AdminNotificationController {

    private final NotificationService notificationService;

    public AdminNotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    // ✅ Crear notificación manual
    @PostMapping("/send")
    public NotificationResponseDto sendNotification(
            @RequestParam String recipient,
            @RequestParam String message,
            @RequestParam(defaultValue = "GENERAL") NotificationType type
    ) {
        return notificationService.createNotification(recipient, message, type);
    }

    // 📢 Enviar notificación a TODOS los usuarios
    @PostMapping("/broadcast")
    public void broadcastNotification(
            @RequestParam String message,
            @RequestParam(defaultValue = "GENERAL") NotificationType type
    ) {
        notificationService.sendToAllUsers(message, type);
    }

    // 📋 Ver todas las notificaciones del sistema
    @GetMapping
    public List<NotificationResponseDto> getAll() {
        return notificationService.getAllNotifications();
    }

    // 🔍 Filtrar por usuario
    @GetMapping("/user/{username}")
    public List<NotificationResponseDto> getByUser(@PathVariable String username) {
        return notificationService.getUserNotifications(username);
    }

    // 🗑️ Eliminar una notificación
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        notificationService.deleteNotification(id);
    }
}


