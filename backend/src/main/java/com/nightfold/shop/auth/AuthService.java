package com.nightfold.shop.auth;

import com.nightfold.shop.auth.dto.AuthResponse;
import com.nightfold.shop.auth.dto.LoginRequest;
import com.nightfold.shop.auth.dto.RegisterRequest;
import com.nightfold.shop.auth.dto.UserDto;
import com.nightfold.shop.common.BadRequestException;
import com.nightfold.shop.security.JwtService;
import com.nightfold.shop.user.Role;
import com.nightfold.shop.user.User;
import com.nightfold.shop.user.UserRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService,
                       AuthenticationManager authenticationManager) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authenticationManager = authenticationManager;
    }

    public AuthResponse register(RegisterRequest req) {
        if (userRepository.existsByEmail(req.email())) {
            throw new BadRequestException("Email already registered");
        }
        User user = new User(
                req.name(),
                req.email(),
                passwordEncoder.encode(req.password()),
                Role.USER);
        userRepository.save(user);
        return buildResponse(user);
    }

    public AuthResponse login(LoginRequest req) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.email(), req.password()));
        User user = userRepository.findByEmail(req.email())
                .orElseThrow(() -> new BadRequestException("Invalid email or password"));
        return buildResponse(user);
    }

    private AuthResponse buildResponse(User user) {
        String token = jwtService.generateToken(
                user.getEmail(),
                Map.of("role", user.getRole().name(), "name", user.getName()));
        return new AuthResponse(token, UserDto.from(user));
    }
}
