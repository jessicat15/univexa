package com.univexa.univexa_backend.dto;

import com.univexa.univexa_backend.model.Role;
import com.univexa.univexa_backend.model.User;

public record UserResponse(
        Long id,
        String fullName,
        String email,
        Role role
) {

    public static UserResponse from(User user) {
        return new UserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole()
        );
    }
}