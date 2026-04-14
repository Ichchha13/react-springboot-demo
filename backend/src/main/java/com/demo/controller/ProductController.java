package com.demo.controller;

import com.demo.dto.ApiResponse;
import com.demo.model.Product;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.concurrent.atomic.AtomicLong;

/**
 * PRODUCT CONTROLLER
 * ──────────────────
 * (a) GET  /api/products       → public, returns all products in a table-ready list
 * (b) POST /api/products       → creates a product, returns success/error with status codes
 *
 * @CrossOrigin is shown here as the per-controller CORS alternative.
 * In this project, global CORS (CorsConfig.java) also covers this endpoint.
 */
@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:3000") // per-controller CORS
public class ProductController {

    // In-memory store (replace with JPA repository in production)
    private final List<Product> products = Collections.synchronizedList(new ArrayList<>(List.of(
        new Product(1L, "MacBook Pro 16\"",   "Laptop",     2499.00, 45),
        new Product(2L, "Sony WH-1000XM5",   "Headphones",  348.00, 120),
        new Product(3L, "LG UltraGear 27\"",  "Monitor",     799.99, 30),
        new Product(4L, "Logitech MX Keys",   "Keyboard",    119.99, 200),
        new Product(5L, "Samsung T7 1TB",     "Storage",      89.99, 85)
    )));

    private final AtomicLong idCounter = new AtomicLong(6);

    // ── (a) PUBLIC GET ───────────────────────────────────────────────────

    @GetMapping
    public ResponseEntity<ApiResponse<List<Product>>> getAllProducts() {
        return ResponseEntity.ok(
            ApiResponse.success(products, "Products retrieved successfully")
        );
    }

    // ── (b) POST — with validation and meaningful error codes ────────────

    @PostMapping
    public ResponseEntity<ApiResponse<Product>> createProduct(
            @Valid @RequestBody Product product) {

        // Additional business-level validation
        if (product.getName() == null || product.getName().isBlank()) {
            return ResponseEntity.badRequest().body(
                ApiResponse.error("Product name is required", 400)
            );
        }
        if (product.getPrice() <= 0) {
            return ResponseEntity.badRequest().body(
                ApiResponse.error("Price must be greater than zero", 400)
            );
        }

        product.setId(idCounter.getAndIncrement());
        products.add(product);

        return ResponseEntity.status(HttpStatus.CREATED).body(
            ApiResponse.success(product, "Product created successfully")
        );
    }
}
