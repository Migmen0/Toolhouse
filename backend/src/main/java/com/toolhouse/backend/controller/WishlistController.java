package com.toolhouse.backend.controller;

import com.toolhouse.backend.dto.WishlistItemDto;
import com.toolhouse.backend.service.WishlistService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    private final WishlistService wishlistService;

    public WishlistController(WishlistService wishlistService) {
        this.wishlistService = wishlistService;
    }

    // ❤️ Agregar producto
    @PostMapping("/{productId}")
    @PreAuthorize("hasRole('USER')")
    public WishlistItemDto addToWishlist(@PathVariable Long productId, Authentication auth) {
        return wishlistService.addToWishlist(auth.getName(), productId);
    }

    // 🗑️ Quitar producto
    @DeleteMapping("/{productId}")
    @PreAuthorize("hasRole('USER')")
    public void removeFromWishlist(@PathVariable Long productId, Authentication auth) {
        wishlistService.removeFromWishlist(auth.getName(), productId);
    }

    // 📋 Listar wishlist del usuario
    @GetMapping
    @PreAuthorize("hasRole('USER')")
    public List<WishlistItemDto> getUserWishlist(Authentication auth) {
        return wishlistService.getUserWishlist(auth.getName());
    }
}
