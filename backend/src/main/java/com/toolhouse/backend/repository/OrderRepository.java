package com.toolhouse.backend.repository;

import com.toolhouse.backend.model.Order;
import com.toolhouse.backend.model.OrderStatus;
import com.toolhouse.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUser(User user);

    // 📌 Órdenes entre fechas
    @Query("SELECT o FROM Order o WHERE o.createdAt BETWEEN :startDate AND :endDate")
    List<Order> findOrdersBetweenDates(@Param("startDate") LocalDateTime startDate,
                                       @Param("endDate") LocalDateTime endDate);

    // 📌 Contar órdenes por estado
    Long countByStatus(OrderStatus status);
}
