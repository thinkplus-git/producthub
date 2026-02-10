package com.producthub.repository;

import com.producthub.model.backlog.BacklogItemStatus;
import com.producthub.model.backlog.Feature;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface FeatureRepository extends JpaRepository<Feature, UUID> {

    Page<Feature> findByEpicId(UUID epicId, Pageable pageable);

    Page<Feature> findByEpicIdAndStatus(UUID epicId, BacklogItemStatus status, Pageable pageable);

    long countByEpicId(UUID epicId);
}
