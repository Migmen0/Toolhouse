package com.toolhouse.backend.controller;

import com.toolhouse.backend.dto.ReviewRequestDto;
import com.toolhouse.backend.dto.ReviewResponseDto;
import com.toolhouse.backend.service.ReviewService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    // ✍️ Crear reseña (solo usuarios autenticados)
    @PostMapping
    @PreAuthorize("hasRole('USER')")
    public ReviewResponseDto addReview(@RequestBody ReviewRequestDto dto, Authentication auth) {
        return reviewService.addReview(auth.getName(), dto);
    }

    // 📋 Reseñas de un producto
    @GetMapping("/product/{productId}")
    public List<ReviewResponseDto> getProductReviews(@PathVariable Long productId) {
        return reviewService.getProductReviews(productId);
    }

    // 📋 Reseñas del usuario autenticado
    @GetMapping("/my")
    @PreAuthorize("hasRole('USER')")
    public List<ReviewResponseDto> getMyReviews(Authentication auth) {
        return reviewService.getUserReviews(auth.getName());
    }

    // 🗑️ Borrar reseña (user solo las suyas, admin cualquiera)
    @DeleteMapping("/{reviewId}")
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public void deleteReview(@PathVariable Long reviewId, Authentication auth) {
        boolean isAdmin = auth.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
        reviewService.deleteReview(reviewId, auth.getName(), isAdmin);
    }
}
