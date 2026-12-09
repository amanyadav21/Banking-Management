package com.codeupto.banking.security;

import com.codeupto.banking.entity.User;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

/**
 * JWT token banana aur padhna.
 *
 * Interview me 3 line me samjhana:
 * 1. Login hote hi server ek token banata hai (user email + expiry, secret key se sign karke).
 * 2. Frontend us token ko har request me "Authorization: Bearer <token>" bhejta hai.
 * 3. Server har request pe token verify karta hai — signature sahi aur expire nahi hua to aage badhta hai.
 *
 * Secret key code me nahi hoti: environment variable JWT_SECRET se aati hai
 * (Railway par set hai, laptop par application.properties ka dev fallback chalta hai).
 */
@Service
public class JwtService {

    @Value("${app.jwt.secret}")
    private String secret;

    @Value("${app.jwt.expiration-ms:86400000}")
    private long expirationMs;

    private SecretKey getSigningKey() {
        byte[] keyBytes = secret.getBytes(StandardCharsets.UTF_8);
        if (keyBytes.length < 32) {
            throw new IllegalStateException("JWT_SECRET must be at least 32 characters long");
        }
        return Keys.hmacShaKeyFor(keyBytes);
    }

    /** Login/Register ke baad token banao. */
    public String generateToken(User user) {
        Date now = new Date();
        Date expiry = new Date(now.getTime() + expirationMs);

        return Jwts.builder()
                .subject(user.getEmail())                 // token kiska hai: email
                .claim("userId", user.getId())            // extra info claims me
                .claim("role", user.getRole())
                .issuedAt(now)
                .expiration(expiry)
                .signWith(getSigningKey())
                .compact();
    }

    private Claims parseClaims(String token) {
        return Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    public String extractEmail(String token) {
        return parseClaims(token).getSubject();
    }

    public Long extractUserId(String token) {
        Number userId = parseClaims(token).get("userId", Number.class);
        return userId == null ? null : userId.longValue();
    }

    /** Token sahi sign kiya hua hai aur expire nahi hua? Galat/expire token pe false. */
    public boolean isValidForEmail(String token, String expectedEmail) {
        try {
            String email = extractEmail(token);
            Date expiry = parseClaims(token).getExpiration();
            return email != null && email.equals(expectedEmail) && expiry.after(new Date());
        } catch (Exception ex) {
            return false;
        }
    }
}
