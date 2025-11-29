package com.toolhouse.backend.dto;

import com.toolhouse.backend.model.Role;
import com.toolhouse.backend.model.User;

import java.util.Set;
import java.util.stream.Collectors;

public record UserDTO(
        Long id,
        String username,
        String email,
        boolean verified,
        boolean enabled,
        String pictureUrl,
        Set<String> roles
) {
    public static UserDTO fromEntity(User user) {
        return new UserDTO(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.isVerified(),
                user.isEnabled(),
                user.getPictureUrl(),
                user.getRoles().stream()
                        .map(Role::getName)
                        .collect(Collectors.toSet())
        );
    }
}
