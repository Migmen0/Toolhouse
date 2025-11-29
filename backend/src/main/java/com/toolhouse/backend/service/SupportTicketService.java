package com.toolhouse.backend.service;

import com.toolhouse.backend.dto.*;
import com.toolhouse.backend.exception.ResourceNotFoundException;
import com.toolhouse.backend.model.*;
import com.toolhouse.backend.repository.*;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class SupportTicketService {

    private final SupportTicketRepository ticketRepository;
    private final SupportResponseRepository responseRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    public SupportTicketService(
            SupportTicketRepository ticketRepository,
            SupportResponseRepository responseRepository,
            UserRepository userRepository,
            NotificationService notificationService
    ) {
        this.ticketRepository = ticketRepository;
        this.responseRepository = responseRepository;
        this.userRepository = userRepository;
        this.notificationService = notificationService;
    }

    // 🧩 Crear ticket (USER)
    public SupportTicketResponseDto createTicket(String username, SupportTicketRequestDto dto) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado: " + username));

        SupportTicket ticket = SupportTicket.builder()
                .user(user)
                .subject(dto.subject())
                .message(dto.message())
                .status(TicketStatus.OPEN)
                .createdAt(LocalDateTime.now())
                .updatedAt(LocalDateTime.now())
                .build();

        SupportTicket saved = ticketRepository.save(ticket);

        // Notificar a administradores
        notificationService.createNotification(
                "ADMIN",
                "Nuevo ticket de soporte de " + username,
                NotificationType.SUPPORT
        );

        return toDto(saved);
    }

    // 🧩 Listar tickets de un usuario
    public List<SupportTicketResponseDto> getUserTickets(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado: " + username));

        return ticketRepository.findByUser(user).stream()
                .map(this::toDto)
                .toList();
    }

    // 🧩 Listar todos los tickets (ADMIN)
    public List<SupportTicketResponseDto> getAllTickets() {
        return ticketRepository.findAll().stream()
                .map(this::toDto)
                .toList();
    }

    // 🧩 Obtener detalle de ticket
    public SupportTicketResponseDto getById(Long ticketId) {
        SupportTicket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket no encontrado: " + ticketId));

        return toDto(ticket);
    }

    // 🧩 Cambiar estado (ADMIN)
    public SupportTicketResponseDto updateStatus(Long ticketId, TicketStatus status) {
        SupportTicket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket no encontrado: " + ticketId));

        ticket.setStatus(status);
        ticket.setUpdatedAt(LocalDateTime.now());
        SupportTicket saved = ticketRepository.save(ticket);

        notificationService.createNotification(
                ticket.getUser().getUsername(),
                "Tu ticket #" + ticket.getId() + " cambió a estado: " + status,
                NotificationType.SUPPORT
        );

        return toDto(saved);
    }

    // 🧩 Responder ticket (ADMIN)
    public SupportResponseDto addResponse(Long ticketId, String adminUsername, ResponseRequestDto dto) {
        SupportTicket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket no encontrado: " + ticketId));

        User admin = userRepository.findByUsername(adminUsername)
                .orElseThrow(() -> new ResourceNotFoundException("Admin no encontrado: " + adminUsername));

        SupportResponse response = SupportResponse.builder()
                .ticket(ticket)
                .admin(admin)
                .message(dto.message())
                .createdAt(LocalDateTime.now())
                .build();

        SupportResponse saved = responseRepository.save(response);

        // Notificar al usuario
        notificationService.createNotification(
                ticket.getUser().getUsername(),
                "Nueva respuesta del administrador en tu ticket #" + ticket.getId(),
                NotificationType.SUPPORT
        );

        return new SupportResponseDto(
                saved.getId(),
                saved.getMessage(),
                saved.getCreatedAt(),
                saved.getSenderName(),
                saved.getSenderRole()
        );
    }







    // 🧩 Cerrar ticket (ADMIN)
    public void closeTicket(Long ticketId) {
        SupportTicket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket no encontrado: " + ticketId));

        ticket.setStatus(TicketStatus.CLOSED);
        ticket.setUpdatedAt(LocalDateTime.now());
        ticketRepository.save(ticket);

        notificationService.createNotification(
                ticket.getUser().getUsername(),
                "Tu ticket #" + ticket.getId() + " fue cerrado",
                NotificationType.SUPPORT
        );
    }

    // 🧩 Mapper actualizado
    private SupportTicketResponseDto toDto(SupportTicket ticket) {
        List<SupportResponseDto> responseDtos = ticket.getResponses() == null ? List.of() :
                ticket.getResponses().stream()


                        .map(r -> new SupportResponseDto(
                                r.getId(),
                                r.getMessage(),
                                r.getCreatedAt(),
                                r.getSenderName(),
                                r.getSenderRole()
                        ))


                        .toList();

        // Incluimos datos completos del usuario
        User user = ticket.getUser();
        UserDTO userDto = (user != null)
                ? new UserDTO(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.isVerified(),
                user.isEnabled(),
                user.getPictureUrl(),
                user.getRoles().stream().map(Role::getName).collect(java.util.stream.Collectors.toSet())
        )
                : null;

        return new SupportTicketResponseDto(
                ticket.getId(),
                userDto,
                ticket.getSubject(),
                ticket.getMessage(),
                ticket.getStatus(),
                ticket.getCreatedAt(),
                ticket.getUpdatedAt(),
                responseDtos
        );
    }




    // 🧩 Responder ticket (USER)
    public SupportResponseDto addUserResponse(Long ticketId, String username, ResponseRequestDto dto) {
        SupportTicket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new ResourceNotFoundException("Ticket no encontrado: " + ticketId));

        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado: " + username));

        SupportResponse response = SupportResponse.builder()
                .ticket(ticket)
                .user(user)
                .message(dto.message())
                .createdAt(LocalDateTime.now())
                .build();

        SupportResponse saved = responseRepository.save(response);

        // Notificar al admin
        notificationService.createNotification(
                "ADMIN",
                "Nuevo mensaje del usuario " + username + " en el ticket #" + ticket.getId(),
                NotificationType.SUPPORT
        );

        return new SupportResponseDto(
                saved.getId(),
                saved.getMessage(),
                saved.getCreatedAt(),
                saved.getSenderName(),
                saved.getSenderRole()
        );
    }
}


