package com.producthub.service;

import com.producthub.dto.ProductCreateDto;
import com.producthub.dto.ProductUpdateDto;
import com.producthub.exception.ResourceNotFoundException;
import com.producthub.model.backlog.Product;
import com.producthub.model.backlog.ProductStatus;
import com.producthub.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class ProductService {

    private final ProductRepository repository;

    public Page<Product> findAll(Pageable pageable) {
        log.debug("Finding all products, page: {}", pageable);
        return repository.findAll(pageable);
    }

    public Page<Product> findByStatus(ProductStatus status, Pageable pageable) {
        log.debug("Finding products by status: {}", status);
        return repository.findByStatus(status, pageable);
    }

    public Optional<Product> findById(UUID id) {
        log.debug("Finding product by id: {}", id);
        return repository.findById(id);
    }

    public Page<Product> search(String keyword, Pageable pageable) {
        log.debug("Searching products with keyword: {}", keyword);
        return repository.search(keyword, pageable);
    }

    @Transactional
    public Product create(ProductCreateDto dto) {
        log.info("Creating product: {}", dto.getName());
        Product product = Product.builder()
                .name(dto.getName())
                .description(dto.getDescription())
                .build();
        return repository.save(product);
    }

    @Transactional
    public Optional<Product> update(UUID id, ProductUpdateDto dto) {
        log.info("Updating product: {}", id);
        return repository.findById(id)
                .map(product -> {
                    if (dto.getName() != null) {
                        product.setName(dto.getName());
                    }
                    if (dto.getDescription() != null) {
                        product.setDescription(dto.getDescription());
                    }
                    if (dto.getStatus() != null) {
                        product.setStatus(dto.getStatus());
                    }
                    return repository.save(product);
                });
    }

    @Transactional
    public void delete(UUID id) {
        log.info("Deleting product: {}", id);
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Product not found: " + id);
        }
        repository.deleteById(id);
    }
}
