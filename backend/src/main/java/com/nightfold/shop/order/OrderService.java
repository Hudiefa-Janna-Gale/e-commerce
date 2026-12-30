package com.nightfold.shop.order;

import com.nightfold.shop.common.BadRequestException;
import com.nightfold.shop.common.NotFoundException;
import com.nightfold.shop.order.dto.CheckoutRequest;
import com.nightfold.shop.order.dto.OrderDto;
import com.nightfold.shop.product.Product;
import com.nightfold.shop.product.ProductRepository;
import com.nightfold.shop.user.User;
import com.nightfold.shop.user.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public OrderService(OrderRepository orderRepository,
                        ProductRepository productRepository,
                        UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public OrderDto checkout(String userEmail, CheckoutRequest req) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new NotFoundException("User not found"));

        Order order = new Order();
        order.setUser(user);
        order.setShippingName(req.shippingName());
        order.setShippingAddress(req.shippingAddress());
        order.setShippingCity(req.shippingCity());
        order.setShippingCountry(req.shippingCountry());
        order.setStatus(OrderStatus.PAID);

        BigDecimal total = BigDecimal.ZERO;

        for (CheckoutRequest.Item item : req.items()) {
            Product product = productRepository.findById(item.productId())
                    .orElseThrow(() -> new NotFoundException("Product not found: " + item.productId()));

            if (product.getStock() < item.quantity()) {
                throw new BadRequestException("Not enough stock for: " + product.getName());
            }

            product.setStock(product.getStock() - item.quantity());
            productRepository.save(product);

            OrderItem orderItem = new OrderItem(
                    product.getId(),
                    product.getName(),
                    product.getImageUrl(),
                    product.getPrice(),
                    item.quantity());
            order.addItem(orderItem);

            total = total.add(product.getPrice().multiply(BigDecimal.valueOf(item.quantity())));
        }

        order.setTotal(total);
        return OrderDto.from(orderRepository.save(order));
    }

    @Transactional(readOnly = true)
    public List<OrderDto> findMine(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new NotFoundException("User not found"));
        return orderRepository.findByUserIdOrderByCreatedAtDesc(user.getId()).stream()
                .map(OrderDto::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<OrderDto> findAll() {
        return orderRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(OrderDto::from)
                .toList();
    }

    @Transactional
    public OrderDto updateStatus(Long id, OrderStatus status) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new NotFoundException("Order not found: " + id));
        order.setStatus(status);
        return OrderDto.from(orderRepository.save(order));
    }
}
