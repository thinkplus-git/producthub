package com.producthub.repository;

import com.producthub.model.backlog.BacklogItemStatus;
import com.producthub.model.backlog.Epic;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface EpicRepository extends JpaRepository<Epic, UUID> {

    Page<Epic> findByProductId(UUID productId, Pageable pageable);

    Page<Epic> findByProductIdAndStatus(UUID productId, BacklogItemStatus status, Pageable pageable);

    long countByProductId(UUID productId);

    long countByProductIdAndStatus(UUID productId, BacklogItemStatus status);
}
