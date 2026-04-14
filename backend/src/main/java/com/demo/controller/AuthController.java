package com.demo.controller;

import com.demo.dto.ApiResponse;
import com.demo.dto.LoginRequest;
import com.demo.security.JwtUtil;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * AUTH CONTROLLER
 * ───────────────
 * POST /api/auth/login → validates credentials, returns JWT token
 *
 * Demo uses hardcoded credentials. In production, wire in
 * UserDetailsService + BCryptPasswordEncoder.
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final JwtUtil jwtUtil;

    public AuthController(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<Map<String, String>>> login(
            @RequestBody LoginRequest request) {

        // Demo credentials — replace with real authentication
        if ("admin".equals(request.getUsername())
                && "password123".equals(request.getPassword())) {

            String token = jwtUtil.generateToken(request.getUsername());

            return ResponseEntity.ok(
                ApiResponse.success(
                    Map.of("token", token, "username", request.getUsername()),
                    "Login successful"
                )
            );
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
            ApiResponse.error("Invalid credentials", 401)
        );
    }
}
