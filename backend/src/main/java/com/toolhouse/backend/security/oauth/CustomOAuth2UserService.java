package com.toolhouse.backend.security.oauth;

import com.toolhouse.backend.model.AuthProvider;
import com.toolhouse.backend.model.Role;
import com.toolhouse.backend.model.User;
import com.toolhouse.backend.repository.RoleRepository;
import com.toolhouse.backend.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.DefaultOAuth2User;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
@RequiredArgsConstructor
public class CustomOAuth2UserService extends DefaultOAuth2UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;

    @Override
    @Transactional
    public OAuth2User loadUser(OAuth2UserRequest userRequest)
            throws OAuth2AuthenticationException {
        OAuth2User oAuth2User = super.loadUser(userRequest);

        String providerId = oAuth2User.getAttribute("sub");
        String email = oAuth2User.getAttribute("email");
        String name = oAuth2User.getAttribute("name");
        String picture = oAuth2User.getAttribute("picture");

        User user = userRepository.findByProviderAndProviderId(AuthProvider.GOOGLE, providerId)
                .orElseGet(() -> {
                    User u = new User();
                    u.setProvider(AuthProvider.GOOGLE);
                    u.setProviderId(providerId);
                    u.setEmail(email);
                    u.setUsername(name != null ? name : email);
                    u.setPassword(""); // OAuth no usa password
                    u.setEnabled(true);
                    u.setVerified(true);

                    Role role = roleRepository.findByName("ROLE_USER")
                            .orElseGet(() -> roleRepository.save(new Role(null, "ROLE_USER")));
                    u.setRoles(Collections.singleton(role));
                    return u;
                });

        user.setEmail(email);
        if (name != null) user.setUsername(name);
        user.setPictureUrl(picture);
        userRepository.save(user);

        return new DefaultOAuth2User(
                Collections.singleton(new SimpleGrantedAuthority("ROLE_USER")),
                oAuth2User.getAttributes(),
                "sub"
        );
    }
}
