package com.nightfold.shop.auth;

import com.nightfold.shop.auth.dto.AuthResponse;
import com.nightfold.shop.auth.dto.LoginRequest;
import com.nightfold.shop.auth.dto.RegisterRequest;
import com.nightfold.shop.auth.dto.UserDto;
import com.nightfold.shop.common.NotFoundException;
import com.nightfold.shop.user.UserRepository;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final UserRepository userRepository;

    public AuthController(AuthService authService, UserRepository userRepository) {
        this.authService = authService;
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public AuthResponse register(@Valid @RequestBody RegisterRequest req) {
        return authService.register(req);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest req) {
        return authService.login(req);
    }

    @GetMapping("/me")
    public UserDto me(@AuthenticationPrincipal UserDetails principal) {
        return userRepository.findByEmail(principal.getUsername())
                .map(UserDto::from)
                .orElseThrow(() -> new NotFoundException("User not found"));
    }
}
