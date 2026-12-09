package com.codeupto.banking.service.impl;

import com.codeupto.banking.dto.request.LoginRequest;
import com.codeupto.banking.dto.request.RegisterRequest;
import com.codeupto.banking.dto.response.AuthResponse;
import com.codeupto.banking.entity.User;
import com.codeupto.banking.exception.InvalidCredentialsException;
import com.codeupto.banking.repository.UserRepository;
import com.codeupto.banking.security.JwtService;
import com.codeupto.banking.service.AuthService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Register/Login logic.
 *
 * Interview points:
 * - Password database me plain kabhi save nahi hota, BCrypt se hash karke save hota hai.
 * - Login pe password check BCrypt matches() se hota hai.
 * - Email galat ho ya password galat, dono pe same message milta hai
 *   taaki koi samajh na paye kaunsa email exist karta hai.
 */
@Service
@Transactional
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthServiceImpl(UserRepository userRepository,
                           PasswordEncoder passwordEncoder,
                           JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Override
    public AuthResponse register(RegisterRequest request) {
        String email = normalizeEmail(request.getEmail());

        if (userRepository.existsByEmail(email)) {
            throw new IllegalStateException("This email is already registered. Please login instead.");
        }

        User user = new User();
        user.setName(request.getName().trim());
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        user.setRole("USER");

        User saved = userRepository.save(user);
        return toAuthResponse(saved);
    }

    @Override
    public AuthResponse login(LoginRequest request) {
        String email = normalizeEmail(request.getEmail());

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new InvalidCredentialsException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new InvalidCredentialsException("Invalid email or password");
        }

        return toAuthResponse(user);
    }

    private AuthResponse toAuthResponse(User user) {
        String token = jwtService.generateToken(user);
        return new AuthResponse(token, user.getId(), user.getName(), user.getEmail(), user.getRole());
    }

    private String normalizeEmail(String email) {
        return email == null ? "" : email.trim().toLowerCase();
    }
}
