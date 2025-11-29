package com.toolhouse.backend.service;

import com.toolhouse.backend.dto.NotificationResponseDto;
import com.toolhouse.backend.model.Notification;
import com.toolhouse.backend.model.NotificationType;
import com.toolhouse.backend.repository.NotificationRepository;
import jakarta.transaction.Transactional;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import com.toolhouse.backend.repository.UserRepository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final SimpMessagingTemplate messagingTemplate;
    private final UserRepository userRepository;

    public NotificationService(NotificationRepository notificationRepository,
                               SimpMessagingTemplate messagingTemplate,
                               UserRepository userRepository) {
        this.notificationRepository = notificationRepository;
        this.messagingTemplate = messagingTemplate;
        this.userRepository = userRepository;
    }

    /**
     * ✉️ Crear notificación + enviar por WebSocket
     */
    @Transactional
    public void sendToAllUsers(String message, NotificationType type){
        List<String> recipients = userRepository.findAll()
                .stream() .map(u -> u.getUsername()).toList();

        for (String r : recipients) {
            createNotification(r, message, type);
        }
    }


    public NotificationResponseDto createNotification(String recipient, String message, NotificationType type) {
        Notification notification = Notification.builder()
                .recipient(recipient)
                .message(message)
                .type(type)
                .read(false)
                .createdAt(LocalDateTime.now())
                .build();

        Notification saved = notificationRepository.save(notification);
        NotificationResponseDto dto = toDto(saved);

        // 🔔 Enviar en tiempo real
        messagingTemplate.convertAndSend("/topic/notifications/" + recipient, dto);

        return dto;
    }

    // 📋 Todas las notificaciones de un usuario
    public List<NotificationResponseDto> getUserNotifications(String username) {
        return notificationRepository.findByRecipient(username)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    // 📋 Solo no leídas
    public List<NotificationResponseDto> getUnreadNotifications(String username) {
        return notificationRepository.findByRecipientAndRead(username, false)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    public List<NotificationResponseDto> getAllNotifications() {
        return notificationRepository.findAll()
                .stream()
                .map(this::toDto)
                .toList();
    }

    // ✅ Marcar como leída
    @Transactional
    public NotificationResponseDto markAsRead(Long notificationId) {
        Notification notification = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new RuntimeException("❌ Notificación no encontrada"));

        notification.setRead(true);
        return toDto(notificationRepository.save(notification));
    }

    // 🗑️ Borrar una notificación
    @Transactional
    public void deleteNotification(Long notificationId) {
        if (!notificationRepository.existsById(notificationId)) {
            throw new RuntimeException("❌ Notificación no encontrada");
        }
        notificationRepository.deleteById(notificationId);
    }

    private NotificationResponseDto toDto(Notification n) {
        return new NotificationResponseDto(
                n.getId(),
                n.getRecipient(),
                n.getMessage(),
                n.getType(),
                n.isRead(),
                n.getCreatedAt()
        );
    }
}
