package com.toolhouse.backend.controller;

import com.toolhouse.backend.dto.NotificationResponseDto;
import com.toolhouse.backend.service.NotificationService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    // 📋 Todas las notificaciones del usuario autenticado
    @GetMapping("/my")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public List<NotificationResponseDto> getMyNotifications(Authentication auth) {
        return notificationService.getUserNotifications(auth.getName());
    }

    // 📋 Solo no leídas
    @GetMapping("/my/unread")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public List<NotificationResponseDto> getMyUnread(Authentication auth) {
        return notificationService.getUnreadNotifications(auth.getName());
    }

    // ✅ Marcar como leída
    @PutMapping("/{id}/read")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public NotificationResponseDto markAsRead(@PathVariable Long id) {
        return notificationService.markAsRead(id);
    }

    // 🗑️ Borrar una notificación
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public void deleteNotification(@PathVariable Long id) {
        notificationService.deleteNotification(id);
    }
}
