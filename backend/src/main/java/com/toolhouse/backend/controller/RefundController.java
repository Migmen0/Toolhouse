package com.toolhouse.backend.controller;

import com.toolhouse.backend.dto.RefundRequest;
import com.toolhouse.backend.dto.RefundResponseDto;
import com.toolhouse.backend.model.RefundStatus;
import com.toolhouse.backend.service.RefundService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/refunds")
public class RefundController {

    private final RefundService refundService;

    public RefundController(RefundService refundService) {
        this.refundService = refundService;
    }

    // 🔄 Solicitar reembolso (USER)
    @PostMapping("/{orderId}")
    @PreAuthorize("hasRole('USER')")
    public RefundResponseDto requestRefund(@PathVariable Long orderId,
                                           @RequestBody RefundRequest request,
                                           Authentication auth) {
        return refundService.requestRefund(orderId, request, auth.getName());
    }

    // ✅ Aprobar reembolso (ADMIN)
    @PutMapping("/{refundId}/approve")
    @PreAuthorize("hasRole('ADMIN')")
    public RefundResponseDto approveRefund(@PathVariable Long refundId) {
        return refundService.approveRefund(refundId);
    }

    // ❌ Rechazar reembolso (ADMIN)
    @PutMapping("/{refundId}/reject")
    @PreAuthorize("hasRole('ADMIN')")
    public RefundResponseDto rejectRefund(@PathVariable Long refundId) {
        return refundService.rejectRefund(refundId);
    }

    // 💰 Completar reembolso (ADMIN)
    @PutMapping("/{refundId}/complete")
    @PreAuthorize("hasRole('ADMIN')")
    public RefundResponseDto completeRefund(@PathVariable Long refundId) {
        return refundService.completeRefund(refundId);
    }

    // 📋 Consultar reembolsos por orden
    @GetMapping("/order/{orderId}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public List<RefundResponseDto> getRefundsByOrder(@PathVariable Long orderId) {
        return refundService.getRefundsByOrder(orderId);
    }

    // 📋 Consultar reembolsos por estado (ADMIN)
    @GetMapping("/status/{status}")
    @PreAuthorize("hasRole('ADMIN')")
    public List<RefundResponseDto> getRefundsByStatus(@PathVariable RefundStatus status) {
        return refundService.getRefundsByStatus(status);
    }
}
