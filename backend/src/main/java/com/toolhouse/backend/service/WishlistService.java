package com.toolhouse.backend.service;

import com.toolhouse.backend.dto.WishlistItemDto;
import com.toolhouse.backend.exception.ResourceNotFoundException;
import com.toolhouse.backend.model.Product;
import com.toolhouse.backend.model.User;
import com.toolhouse.backend.model.WishlistItem;
import com.toolhouse.backend.repository.ProductRepository;
import com.toolhouse.backend.repository.UserRepository;
import com.toolhouse.backend.repository.WishlistRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class WishlistService {

    private final WishlistRepository wishlistRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;

    public WishlistService(WishlistRepository wishlistRepository,
                           UserRepository userRepository,
                           ProductRepository productRepository) {
        this.wishlistRepository = wishlistRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }

    // ❤️ Agregar producto a wishlist
    public WishlistItemDto addToWishlist(String username, Long productId) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado"));

        // Evitar duplicados
        if (wishlistRepository.findByUserAndProduct(user, product).isPresent()) {
            throw new IllegalStateException("El producto ya está en la wishlist");
        }

        WishlistItem item = WishlistItem.builder()
                .user(user)
                .product(product)
                .build();

        return toDto(wishlistRepository.save(item));
    }

    // 🗑️ Quitar producto de wishlist
    public void removeFromWishlist(String username, Long productId) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Producto no encontrado"));

        wishlistRepository.deleteByUserAndProduct(user, product);
    }

    // 📋 Obtener wishlist del usuario
    public List<WishlistItemDto> getUserWishlist(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));

        return wishlistRepository.findByUser(user)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    private WishlistItemDto toDto(WishlistItem item) {
        return new WishlistItemDto(
                item.getId(),
                item.getProduct().getId(),
                item.getProduct().getName(),
                item.getProduct().getDescription(),
                item.getProduct().getSku()
        );
    }
}
