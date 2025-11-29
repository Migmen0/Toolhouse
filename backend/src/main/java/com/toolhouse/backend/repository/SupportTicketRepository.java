package com.toolhouse.backend.repository;

import com.toolhouse.backend.model.SupportTicket;
import com.toolhouse.backend.model.TicketStatus;
import com.toolhouse.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SupportTicketRepository extends JpaRepository<SupportTicket, Long> {
    List<SupportTicket> findByUser(User user);
    List<SupportTicket> findByStatus(TicketStatus status);
}
