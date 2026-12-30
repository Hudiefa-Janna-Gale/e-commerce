package com.nightfold.shop.order.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.util.List;

public record CheckoutRequest(
        @NotBlank String shippingName,
        @NotBlank String shippingAddress,
        @NotBlank String shippingCity,
        @NotBlank String shippingCountry,
        @NotEmpty List<Item> items
) {
    public record Item(
            @NotNull Long productId,
            @NotNull @Positive Integer quantity
    ) {
    }
}
