package com.codeupto.banking.security;

import com.codeupto.banking.entity.User;
import com.codeupto.banking.repository.UserRepository;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

/**
 * Har request pe pehle ye filter chalega.
 *
 * Kaam simple hai:
 * - Request me "Authorization: Bearer <token>" hai to token verify karo
 * - Sahi hai to SecurityContext me user set kar do (matlab "ye request login wale ki hai")
 * - Galat/expire token hai to kuch set mat karo — aage SecurityConfig protected API ko rok dega (401)
 * - Token hai hi nahi to bhi aage badho — public API (login/register/health) bina token ke chalti hain
 */
@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final UserRepository userRepository;

    public JwtAuthenticationFilter(JwtService jwtService, UserRepository userRepository) {
        this.jwtService = jwtService;
        this.userRepository = userRepository;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {

        String authHeader = request.getHeader("Authorization");

        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            try {
                String email = jwtService.extractEmail(token);
                if (email != null && SecurityContextHolder.getContext().getAuthentication() == null) {
                    User user = userRepository.findByEmail(email).orElse(null);
                    if (user != null && jwtService.isValidForEmail(token, user.getEmail())) {
                        var authority = new SimpleGrantedAuthority("ROLE_" + user.getRole());
                        var authentication = new UsernamePasswordAuthenticationToken(
                                user.getEmail(), null, List.of(authority));
                        authentication.setDetails(
                                new WebAuthenticationDetailsSource().buildDetails(request));
                        SecurityContextHolder.getContext().setAuthentication(authentication);
                    }
                }
            } catch (Exception ex) {
                // Galat/expire token: context khaali rakho, aage rule rok dega
                SecurityContextHolder.clearContext();
            }
        }

        filterChain.doFilter(request, response);
    }
}
