package com.univexa.univexa_backend.dto;

public record LoginResponse(String token, UserResponse user) {
}