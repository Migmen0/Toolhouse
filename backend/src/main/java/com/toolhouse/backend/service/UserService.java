package com.toolhouse.backend.service;

import com.toolhouse.backend.dto.PasswordChangeRequest;
import com.toolhouse.backend.dto.UserDTO;
import com.toolhouse.backend.exception.ResourceNotFoundException;
import com.toolhouse.backend.model.Role;
import com.toolhouse.backend.model.User;
import com.toolhouse.backend.repository.RoleRepository;
import com.toolhouse.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    public UserDTO getProfile(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));
        return toDTO(user);
    }

    public UserDTO updateProfile(String username, UserDTO updatedUser) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));

        // ✅ Solo actualizamos username y email (de momento)
        user.setUsername(updatedUser.username());
        user.setEmail(updatedUser.email());

        return toDTO(userRepository.save(user));
    }

    public List<UserDTO> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public UserDTO getById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));
        return toDTO(user);
    }

    public void makeAdmin(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));

        Role adminRole = roleRepository.findByName("ROLE_ADMIN")
                .orElseGet(() -> roleRepository.save(new Role(null, "ROLE_ADMIN")));

        Set<Role> roles = new HashSet<>(user.getRoles());
        roles.add(adminRole);
        user.setRoles(roles);
        userRepository.save(user);
    }

    public UserDTO updateRoles(Long id, Set<String> roles) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));

        Set<Role> newRoles = roles.stream()
                .map(r -> roleRepository.findByName(r)
                        .orElseGet(() -> roleRepository.save(new Role(null, r))))
                .collect(Collectors.toSet());

        user.setRoles(newRoles);
        return toDTO(userRepository.save(user));
    }

    public void setUserEnabled(Long id, boolean enabled) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));
        user.setEnabled(enabled);
        userRepository.save(user);
    }

    public void deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new ResourceNotFoundException("Usuario no encontrado");
        }
        userRepository.deleteById(id);
    }

    public void changePassword(String username, PasswordChangeRequest request) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado"));

        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {
            throw new IllegalArgumentException("La contraseña actual no es correcta");
        }

        if (!request.getNewPassword().equals(request.getConfirmPassword())) {
            throw new IllegalArgumentException("Las contraseñas no coinciden");
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        userRepository.save(user);
    }

    private UserDTO toDTO(User user) {
        return new UserDTO(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.isVerified(),
                user.isEnabled(),
                user.getPictureUrl(),
                user.getRoles().stream().map(Role::getName).collect(Collectors.toSet())
        );
    }
}
