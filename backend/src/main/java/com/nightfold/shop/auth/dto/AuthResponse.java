package com.nightfold.shop.auth.dto;

public record AuthResponse(
        String token,
        UserDto user
) {
}
