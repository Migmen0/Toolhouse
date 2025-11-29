package com.toolhouse.backend.repository;

import com.toolhouse.backend.model.Shipping;
import com.toolhouse.backend.model.ShippingStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ShippingRepository extends JpaRepository<Shipping, Long> {
    List<Shipping> findByStatus(ShippingStatus status);
    List<Shipping> findByOrderId(Long orderId);

    // ✅ Nuevo: obtener todos los envíos de un usuario por username
    List<Shipping> findAllByOrder_User_Username(String username);
}
