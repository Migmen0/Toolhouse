package com.toolhouse.backend.controller;

import com.toolhouse.backend.dto.*;
import com.toolhouse.backend.model.TicketStatus;
import com.toolhouse.backend.service.SupportTicketService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/support")
public class SupportTicketController {

    private final SupportTicketService supportTicketService;

    public SupportTicketController(SupportTicketService supportTicketService) {
        this.supportTicketService = supportTicketService;
    }

    // 📌 Crear ticket (USER)
    @PostMapping
    @PreAuthorize("hasRole('USER')")
    public SupportTicketResponseDto createTicket(@RequestBody SupportTicketRequestDto dto, Principal principal) {
        return supportTicketService.createTicket(principal.getName(), dto);
    }

    // 📌 Listar tickets de usuario
    @GetMapping("/my-tickets")
    @PreAuthorize("hasRole('USER')")
    public List<SupportTicketResponseDto> getMyTickets(Principal principal) {
        return supportTicketService.getUserTickets(principal.getName());
    }

    // 📌 Listar todos los tickets (ADMIN)
    //@GetMapping
    //@PreAuthorize("hasRole('ADMIN')")
    //public List<SupportTicketResponseDto> getAllTickets() {
       //return supportTicketService.getAllTickets(); /
   // }

    // 📌 Obtener detalle de un ticket
    @GetMapping("/{ticketId}")
    @PreAuthorize("hasAnyRole('ADMIN','USER')")
    public SupportTicketResponseDto getTicket(@PathVariable Long ticketId) {
        return supportTicketService.getById(ticketId);
    }

    // 📌 Cambiar estado (ADMIN)
    @PutMapping("/{ticketId}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public SupportTicketResponseDto updateStatus(@PathVariable Long ticketId, @RequestParam TicketStatus status) {
        return supportTicketService.updateStatus(ticketId, status);
    }

    // 📌 Responder ticket (ADMIN)
    @PostMapping("/{ticketId}/responses")
    @PreAuthorize("hasRole('ADMIN')")
    public SupportResponseDto respond(@PathVariable Long ticketId,
                                      @RequestBody ResponseRequestDto dto,
                                      Principal principal) {
        return supportTicketService.addResponse(ticketId, principal.getName(), dto);
    }

    // 📌 Cerrar ticket (ADMIN)
    @DeleteMapping("/{ticketId}")
    @PreAuthorize("hasRole('ADMIN')")
    public void close(@PathVariable Long ticketId) {
        supportTicketService.closeTicket(ticketId);
    }

    @PostMapping("/{tickedId}/respond")
    @PreAuthorize("hasRole('USER')")
    public SupportResponseDto responAsUser(
            @PathVariable Long ticketId,
            @RequestBody ResponseRequestDto dto,
            Principal principal
    ){
        return supportTicketService.addUserResponse(ticketId, principal.getName(), dto);
    }
}

