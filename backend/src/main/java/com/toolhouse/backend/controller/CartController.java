package com.toolhouse.backend.controller;

import com.toolhouse.backend.dto.CartItemDto;
import com.toolhouse.backend.service.CartService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;
    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    // 📋 Ver carrito
    @GetMapping
    public List<CartItemDto> getCart(Authentication auth) {
        return cartService.getCartByUserDto(auth.getName());
    }

    // ➕ Agregar producto
    @PostMapping("/{productId}")
    public CartItemDto addToCart(Authentication auth,
                                 @PathVariable Long productId,
                                 @RequestParam(defaultValue = "1") Integer quantity) {
        return cartService.addToCartDto(auth.getName(), productId, quantity);
    }

    // ❌ Eliminar un producto
    @DeleteMapping("/{productId}")
    public void removeFromCart(Authentication auth, @PathVariable Long productId) {
        cartService.removeFromCart(auth.getName(), productId);
    }

    // 🗑️ Vaciar carrito
    @DeleteMapping
    public void clearCart(Authentication auth) {
        cartService.clearCart(auth.getName());
    }
}
