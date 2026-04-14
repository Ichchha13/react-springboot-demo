package com.demo.controller;

import com.demo.dto.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * ADMIN CONTROLLER (PROTECTED)
 * ────────────────────────────
 * GET /api/admin/dashboard → requires valid JWT in Authorization header
 *
 * Spring Security's filter chain enforces authentication before this
 * controller is reached. The Authentication object is injected automatically.
 */
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getDashboard(
            Authentication authentication) {

        Map<String, Object> stats = Map.of(
            "totalProducts", 156,
            "totalOrders",   1243,
            "revenue",       "$89,420",
            "activeUsers",   342,
            "user",          authentication.getName()
        );

        return ResponseEntity.ok(
            ApiResponse.success(stats, "Dashboard data loaded successfully")
        );
    }
}
