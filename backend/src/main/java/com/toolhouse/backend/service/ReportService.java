package com.toolhouse.backend.service;

import com.toolhouse.backend.dto.OrdersByStatusDto;
import com.toolhouse.backend.dto.SalesReportDto;
import com.toolhouse.backend.dto.TopProductDto;
import com.toolhouse.backend.model.OrderStatus;
import com.toolhouse.backend.repository.OrderItemRepository;
import com.toolhouse.backend.repository.OrderRepository;
import com.toolhouse.backend.repository.PaymentRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReportService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final PaymentRepository paymentRepository;

    public ReportService(OrderRepository orderRepository,
                         OrderItemRepository orderItemRepository,
                         PaymentRepository paymentRepository) {
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.paymentRepository = paymentRepository;
    }

    // 📌 Reporte de ventas (órdenes + ingresos) en un rango
    public SalesReportDto getSalesReport(LocalDateTime startDate, LocalDateTime endDate) {
        Long totalOrders = (long) orderRepository.findOrdersBetweenDates(startDate, endDate).size();
        BigDecimal totalRevenue = paymentRepository.sumPaymentsBetweenDates(startDate, endDate);

        return new SalesReportDto(
                totalOrders,
                totalRevenue,
                startDate.toString(),
                endDate.toString()
        );
    }

    // 📌 Top productos más vendidos
    public List<TopProductDto> getTopProducts() {
        return orderItemRepository.findTopSellingProducts().stream()
                .map(r -> new TopProductDto(
                        (Long) r[0],
                        (String) r[1],
                        (Long) r[2],
                        (BigDecimal) r[3]
                ))
                .toList();
    }

    // 📌 Cantidad de órdenes por estado
    public List<OrdersByStatusDto> getOrdersByStatus() {
        return List.of(OrderStatus.values()).stream()
                .map(status -> new OrdersByStatusDto(
                        status.name(),
                        orderRepository.countByStatus(status)
                ))
                .toList();
    }
}
