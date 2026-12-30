package com.nightfold.shop.auth.dto;

import com.nightfold.shop.user.User;

public record UserDto(
        Long id,
        String name,
        String email,
        String role
) {
    public static UserDto from(User user) {
        return new UserDto(user.getId(), user.getName(), user.getEmail(), user.getRole().name());
    }
}
