package com.toolhouse.backend.repository;

import com.toolhouse.backend.model.Refund;
import com.toolhouse.backend.model.RefundStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RefundRepository extends JpaRepository<Refund, Long> {
    List<Refund> findByOrderId(Long orderId);
    List<Refund> findByStatus(RefundStatus status);
}
