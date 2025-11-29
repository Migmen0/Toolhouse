package com.toolhouse.backend.controller;

import com.toolhouse.backend.dto.CheckoutResponseDto;
import com.toolhouse.backend.service.CheckoutService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/checkout")
public class CheckoutController {

    private final CheckoutService checkoutService;

    public CheckoutController(CheckoutService checkoutService) {
        this.checkoutService = checkoutService;
    }

    @PostMapping
    public CheckoutResponseDto checkout(Authentication auth) {
        return checkoutService.checkout(auth.getName());
    }
}
