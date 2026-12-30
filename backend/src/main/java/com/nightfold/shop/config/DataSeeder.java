package com.nightfold.shop.config;

import com.nightfold.shop.product.Product;
import com.nightfold.shop.product.ProductRepository;
import com.nightfold.shop.user.Role;
import com.nightfold.shop.user.User;
import com.nightfold.shop.user.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.util.List;

@Configuration
public class DataSeeder {

    @Value("${app.admin.email}")
    private String adminEmail;
    @Value("${app.admin.password}")
    private String adminPassword;
    @Value("${app.admin.name}")
    private String adminName;

    @Bean
    CommandLineRunner seed(UserRepository userRepository,
                           ProductRepository productRepository,
                           PasswordEncoder passwordEncoder) {
        return args -> {
            if (!userRepository.existsByEmail(adminEmail)) {
                userRepository.save(new User(
                        adminName,
                        adminEmail,
                        passwordEncoder.encode(adminPassword),
                        Role.ADMIN));
            }

            if (productRepository.count() == 0) {
                productRepository.saveAll(demoProducts());
            }
        };
    }

    private List<Product> demoProducts() {
        return List.of(
                product("Aurora Wireless Headphones", "Studio-grade sound with adaptive noise cancellation.",
                        "299.00", "Audio", 40, true,
                        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80"),
                product("Nebula Smartwatch", "Titanium body, always-on retina display, 7-day battery.",
                        "449.00", "Wearables", 25, true,
                        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80"),
                product("Eclipse Laptop 14\"", "Ultra-thin aluminium chassis with the M-series chip.",
                        "1899.00", "Computers", 15, true,
                        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80"),
                product("Lumen Smart Speaker", "Room-filling 360° audio with voice assistant built in.",
                        "199.00", "Audio", 60, false,
                        "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=800&q=80"),
                product("Vertex Mechanical Keyboard", "Hot-swappable switches, aluminium frame, RGB.",
                        "159.00", "Accessories", 50, false,
                        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80"),
                product("Orbit Wireless Mouse", "Precision sensor, silent clicks, USB-C fast charge.",
                        "79.00", "Accessories", 80, false,
                        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80"),
                product("Pulse Fitness Band", "Heart-rate, SpO2 and sleep tracking in a slim band.",
                        "129.00", "Wearables", 35, false,
                        "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&q=80"),
                product("Zenith 4K Monitor", "27-inch 4K display with 99% DCI-P3 and USB-C hub.",
                        "649.00", "Computers", 20, true,
                        "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80")
        );
    }

    private Product product(String name, String desc, String price, String category,
                            int stock, boolean featured, String imageUrl) {
        Product p = new Product();
        p.setName(name);
        p.setDescription(desc);
        p.setPrice(new BigDecimal(price));
        p.setCategory(category);
        p.setStock(stock);
        p.setFeatured(featured);
        p.setImageUrl(imageUrl);
        return p;
    }
}
