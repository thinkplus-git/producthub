package com.producthub.controller;

import com.producthub.dto.ProductCreateDto;
import com.producthub.dto.ProductUpdateDto;
import com.producthub.model.backlog.Product;
import com.producthub.model.backlog.ProductStatus;
import com.producthub.service.PhaseGateService;
import com.producthub.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/products")
@RequiredArgsConstructor
@Tag(name = "Products", description = "Product management APIs")
public class ProductController {

    private final ProductService productService;
    private final PhaseGateService phaseGateService;

    @GetMapping
    @Operation(summary = "List all products")
    public ResponseEntity<Page<Product>> list(
            @RequestParam(required = false) ProductStatus status,
            Pageable pageable) {
        if (status != null) {
            return ResponseEntity.ok(productService.findByStatus(status, pageable));
        }
        return ResponseEntity.ok(productService.findAll(pageable));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get product by ID")
    public ResponseEntity<Product> get(@PathVariable UUID id) {
        return productService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    @Operation(summary = "Search products by keyword")
    public ResponseEntity<Page<Product>> search(
            @RequestParam String keyword,
            Pageable pageable) {
        return ResponseEntity.ok(productService.search(keyword, pageable));
    }

    @PostMapping
    @Operation(summary = "Create a new product")
    public ResponseEntity<Product> create(@Valid @RequestBody ProductCreateDto dto) {
        Product created = productService.create(dto);
        // Initialize default phase gates
        phaseGateService.initializeDefaultGates(created.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update a product")
    public ResponseEntity<Product> update(
            @PathVariable UUID id,
            @Valid @RequestBody ProductUpdateDto dto) {
        return productService.update(id, dto)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a product")
    public ResponseEntity<Void> delete(@PathVariable UUID id) {
        productService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
