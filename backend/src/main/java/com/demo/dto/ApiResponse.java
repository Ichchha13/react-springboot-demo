package com.demo.dto;

/**
 * STANDARD API RESPONSE WRAPPER
 * ─────────────────────────────
 * Every endpoint returns this shape so the React frontend
 * can handle success/error uniformly:
 *
 *   { success: true/false, message: "...", status: 200, data: {...} }
 */
public class ApiResponse<T> {

    private boolean success;
    private String message;
    private int status;
    private T data;

    // ── Factory methods ──

    public static <T> ApiResponse<T> success(T data, String message) {
        ApiResponse<T> r = new ApiResponse<>();
        r.success = true;
        r.message = message;
        r.status = 200;
        r.data = data;
        return r;
    }

    public static <T> ApiResponse<T> error(String message, int status) {
        ApiResponse<T> r = new ApiResponse<>();
        r.success = false;
        r.message = message;
        r.status = status;
        r.data = null;
        return r;
    }

    // ── Getters ──

    public boolean isSuccess() { return success; }
    public String getMessage() { return message; }
    public int getStatus() { return status; }
    public T getData() { return data; }
}
