package com.toolhouse.backend.service;

import com.toolhouse.backend.dto.CartItemDto;
import com.toolhouse.backend.model.CartItem;
import com.toolhouse.backend.model.Product;
import com.toolhouse.backend.model.User;
import com.toolhouse.backend.repository.CartItemRepository;
import com.toolhouse.backend.repository.ProductRepository;
import com.toolhouse.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class CartService {
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public CartService(CartItemRepository cartItemRepository,
                       ProductRepository productRepository,
                       UserRepository userRepository) {
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    // 🔄 Conversión Entity → DTO
    private CartItemDto toDto(CartItem item) {
        BigDecimal subtotal = item.getProduct().getPrice()
                .multiply(BigDecimal.valueOf(item.getQuantity()));

        return new CartItemDto(
                item.getId(),
                item.getProduct().getId(),
                item.getProduct().getName(),
                item.getQuantity(),
                item.getProduct().getPrice(),
                subtotal
        );
    }

    // Obtener carrito completo
    public List<CartItemDto> getCartByUserDto(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado: " + username));

        return cartItemRepository.findByUser(user).stream()
                .map(this::toDto)
                .toList();
    }

    // Agregar producto al carrito
    public CartItemDto addToCartDto(String username, Long productId, Integer quantity) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado: " + username));

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado con id: " + productId));

        if (product.getStock() < quantity) {
            throw new RuntimeException("Stock insuficiente para el producto: " + product.getName());
        }

        CartItem item = cartItemRepository.findByUserAndProductId(user, productId)
                .map(existing -> {
                    int newQuantity = existing.getQuantity() + quantity;
                    if (newQuantity > product.getStock()) {
                        throw new RuntimeException("No hay suficiente stock disponible para agregar más unidades de " + product.getName());
                    }
                    existing.setQuantity(newQuantity);
                    return cartItemRepository.save(existing);
                })
                .orElseGet(() -> cartItemRepository.save(new CartItem(null, user, product, quantity)));

        return toDto(item);
    }

    // Eliminar producto específico
    public void removeFromCart(String username, Long productId) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado: " + username));

        cartItemRepository.findByUserAndProductId(user, productId)
                .ifPresent(cartItemRepository::delete);
    }

    // Vaciar carrito
    public void clearCart(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado: " + username));

        List<CartItem> items = cartItemRepository.findByUser(user);
        cartItemRepository.deleteAll(items);
    }
}
