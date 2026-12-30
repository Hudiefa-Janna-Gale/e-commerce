package com.nightfold.shop.product;

import com.nightfold.shop.common.NotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepository repository;

    public ProductService(ProductRepository repository) {
        this.repository = repository;
    }

    public List<Product> findAll(String category, String search) {
        if (category != null && !category.isBlank() && !category.equalsIgnoreCase("all")) {
            return repository.findByCategoryIgnoreCase(category);
        }
        if (search != null && !search.isBlank()) {
            return repository.findByNameContainingIgnoreCase(search);
        }
        return repository.findAll();
    }

    public List<Product> findFeatured() {
        return repository.findByFeaturedTrue();
    }

    public Product findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new NotFoundException("Product not found: " + id));
    }

    public Product create(ProductRequest req) {
        Product product = new Product();
        apply(product, req);
        return repository.save(product);
    }

    public Product update(Long id, ProductRequest req) {
        Product product = findById(id);
        apply(product, req);
        return repository.save(product);
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new NotFoundException("Product not found: " + id);
        }
        repository.deleteById(id);
    }

    private void apply(Product product, ProductRequest req) {
        product.setName(req.name());
        product.setDescription(req.description());
        product.setPrice(req.price());
        product.setCategory(req.category());
        product.setImageUrl(req.imageUrl());
        product.setStock(req.stock());
        product.setFeatured(req.featured());
    }
}
