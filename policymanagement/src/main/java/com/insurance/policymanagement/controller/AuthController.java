package com.insurance.policymanagement.controller;

import com.insurance.policymanagement.dto.*;
import com.insurance.policymanagement.model.User;
import com.insurance.policymanagement.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public AuthResponse register(@Valid @RequestBody RegisterRequest request) {

        User user = authService.register(
                request.getUsername(),
                request.getPassword()
        );

        return new AuthResponse(
                user.getId(),
                user.getUsername(),
                user.getRole()
        );
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {

        User user = authService.login(
                request.getUsername(),
                request.getPassword()
        );

        return new AuthResponse(
                user.getId(),
                user.getUsername(),
                user.getRole()
        );
    }
}
