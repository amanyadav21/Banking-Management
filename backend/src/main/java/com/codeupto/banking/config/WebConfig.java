package com.codeupto.banking.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * CORS sabse simple bhasha me:
 * React (alag port 5173) aur Spring Boot (laptop par port 8081) alag hain,
 * to browser Spring Boot ko request normally bhejne nahi dega.
 * Yaha hum bolte hain: "React ki website ko allow karo".
 *
 * Laptop par: http://localhost:5173
 * Vercel deploy ke baad FRONTEND_URL me apna Vercel link set karna.
 */
@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Value("${app.cors.allowed-origins:http://localhost:5173}")
    private String allowedOrigins;

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins(allowedOrigins.split(","))
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600);
    }
}
