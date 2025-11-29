package com.toolhouse.backend.service;

import com.toolhouse.backend.dto.ReviewRequestDto;
import com.toolhouse.backend.dto.ReviewResponseDto;
import com.toolhouse.backend.model.*;
import com.toolhouse.backend.repository.*;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final OrderRepository orderRepository;

    public ReviewService(ReviewRepository reviewRepository,
                         ProductRepository productRepository,
                         UserRepository userRepository,
                         OrderRepository orderRepository) {
        this.reviewRepository = reviewRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.orderRepository = orderRepository;
    }

    // ✍️ Crear reseña
    public ReviewResponseDto addReview(String username, ReviewRequestDto dto) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        Product product = productRepository.findById(dto.getProductId())
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

        // Validar que haya comprado el producto
        boolean hasBought = orderRepository.findByUser(user).stream()
                .flatMap(order -> order.getItems().stream())
                .anyMatch(item -> item.getProduct().getId().equals(product.getId()));

        if (!hasBought) {
            throw new RuntimeException("Solo puedes reseñar productos que hayas comprado.");
        }

        // Validar que no haya reseñado antes el mismo producto
        if (reviewRepository.findByUserAndProduct(user, product).isPresent()) {
            throw new RuntimeException("Ya dejaste una reseña para este producto.");
        }

        Review review = Review.builder()
                .user(user)
                .product(product)
                .rating(dto.getRating())
                .comment(dto.getComment())
                .build();

        return toDto(reviewRepository.save(review));
    }

    // 📋 Obtener reseñas de un producto
    public List<ReviewResponseDto> getProductReviews(Long productId) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
        return reviewRepository.findByProduct(product)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    // 📋 Obtener reseñas de un usuario
    public List<ReviewResponseDto> getUserReviews(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        return reviewRepository.findByUser(user)
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    // 🗑️ Borrar reseña (user o admin)
    public void deleteReview(Long reviewId, String username, boolean isAdmin) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new RuntimeException("Reseña no encontrada"));

        if (!isAdmin && !review.getUser().getUsername().equals(username)) {
            throw new RuntimeException("No tienes permiso para borrar esta reseña.");
        }

        reviewRepository.delete(review);
    }

    private ReviewResponseDto toDto(Review r) {
        return new ReviewResponseDto(
                r.getId(),
                r.getUser().getUsername(),
                r.getProduct().getId(),
                r.getRating(),
                r.getComment(),
                r.getCreatedAt()
        );
    }
}
