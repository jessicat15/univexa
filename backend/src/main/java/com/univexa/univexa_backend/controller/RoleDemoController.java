package com.univexa.univexa_backend.controller;

import java.util.Map;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

// Temporary demo endpoints to test role-based access
@RestController
@RequestMapping("/api")
public class RoleDemoController {

    @GetMapping("/student/hello")
    public Map<String, String> studentHello(Authentication authentication) {
        return Map.of("message", "Hello from the STUDENT area", "user", authentication.getName());
    }

    @GetMapping("/college/hello")
    public Map<String, String> collegeHello(Authentication authentication) {
        return Map.of("message", "Hello from the COLLEGE area", "user", authentication.getName());
    }

    @GetMapping("/admin/hello")
    public Map<String, String> adminHello(Authentication authentication) {
        return Map.of("message", "Hello from the ADMIN area", "user", authentication.getName());
    }
}