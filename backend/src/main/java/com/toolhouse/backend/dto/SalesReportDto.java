package com.toolhouse.backend.dto;

import java.math.BigDecimal;

public record SalesReportDto(
        Long totalOrders,
        BigDecimal totalRevenue,
        String startDate,
        String endDate
) {}
