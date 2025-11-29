package com.toolhouse.backend.controller.admin;

import com.toolhouse.backend.dto.*;
import com.toolhouse.backend.model.TicketStatus;
import com.toolhouse.backend.service.SupportTicketService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controlador de administración para la gestión de tickets de soporte.
 */
@RestController
@RequestMapping("/api/admin/support")
@PreAuthorize("hasRole('ADMIN')")
@RequiredArgsConstructor
public class AdminSupportController {

    private final SupportTicketService supportTicketService;

    /**
     * 🔹 Obtener todos los tickets
     */
    @GetMapping("/all")
    public ResponseEntity<List<SupportTicketResponseDto>> getAllTickets() {
        List<SupportTicketResponseDto> tickets = supportTicketService.getAllTickets();
        return ResponseEntity.ok(tickets);
    }

    /**
     * 🔹 Obtener ticket por ID
     */
    @GetMapping("/{id}")
    public ResponseEntity<SupportTicketResponseDto> getTicketById(@PathVariable Long id) {
        SupportTicketResponseDto ticket = supportTicketService.getById(id);
        return ResponseEntity.ok(ticket);
    }

    /**
     * 💬 Responder un ticket (ADMIN)
     */
    @PostMapping("/{id}/respond")
    public ResponseEntity<SupportResponseDto> respondToTicket(
            @PathVariable Long id,
            @AuthenticationPrincipal UserDetails admin,
            @RequestBody ResponseRequestDto request
    ) {
        SupportResponseDto response = supportTicketService.addResponse(id, admin.getUsername(), request);
        return ResponseEntity.ok(response);
    }



    /**
     * ⚙️ Actualizar estado del ticket
     */
    @PutMapping("/{id}/status")
    public ResponseEntity<SupportTicketResponseDto> updateTicketStatus(
            @PathVariable Long id,
            @RequestBody UpdateStatusDto request
    ) {
        if (request == null || request.status() == null) {
            return ResponseEntity.badRequest().build();
        }

        try {
            SupportTicketResponseDto updated = supportTicketService.updateStatus(id, request.status());
            return ResponseEntity.ok(updated);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }








    /**
     * 🛑 Cerrar ticket
     */
    @PostMapping("/{id}/close")
    public ResponseEntity<Void> closeTicket(@PathVariable Long id) {
        supportTicketService.closeTicket(id);
        return ResponseEntity.ok().build();
    }
}


