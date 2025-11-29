package com.toolhouse.backend.dto;

public record OrdersByStatusDto(
        String status,
        Long count
) {}
