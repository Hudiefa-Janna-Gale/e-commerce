package com.nightfold.shop.order.dto;

import com.nightfold.shop.order.Order;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record OrderDto(
        Long id,
        String status,
        BigDecimal total,
        String customerName,
        String customerEmail,
        String shippingName,
        String shippingAddress,
        String shippingCity,
        String shippingCountry,
        Instant createdAt,
        List<Line> items
) {
    public record Line(
            Long productId,
            String productName,
            String imageUrl,
            BigDecimal unitPrice,
            Integer quantity
    ) {
    }

    public static OrderDto from(Order order) {
        List<Line> lines = order.getItems().stream()
                .map(i -> new Line(
                        i.getProductId(),
                        i.getProductName(),
                        i.getImageUrl(),
                        i.getUnitPrice(),
                        i.getQuantity()))
                .toList();
        return new OrderDto(
                order.getId(),
                order.getStatus().name(),
                order.getTotal(),
                order.getUser().getName(),
                order.getUser().getEmail(),
                order.getShippingName(),
                order.getShippingAddress(),
                order.getShippingCity(),
                order.getShippingCountry(),
                order.getCreatedAt(),
                lines);
    }
}
