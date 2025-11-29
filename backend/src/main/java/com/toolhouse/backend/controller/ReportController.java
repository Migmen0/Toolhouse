package com.toolhouse.backend.controller;

import com.toolhouse.backend.dto.OrdersByStatusDto;
import com.toolhouse.backend.dto.SalesReportDto;
import com.toolhouse.backend.dto.TopProductDto;
import com.toolhouse.backend.service.ReportService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/admin/reports")
@PreAuthorize("hasRole('ADMIN')")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    // 📌 Reporte de ventas en un rango
    @GetMapping("/sales")
    public SalesReportDto getSalesReport(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate
    ) {
        return reportService.getSalesReport(startDate, endDate);
    }

    // 📌 Top productos
    @GetMapping("/top-products")
    public List<TopProductDto> getTopProducts() {
        return reportService.getTopProducts();
    }

    // 📌 Órdenes por estado
    @GetMapping("/orders-status")
    public List<OrdersByStatusDto> getOrdersByStatus() {
        return reportService.getOrdersByStatus();
    }
}
