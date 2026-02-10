package com.producthub.repository;

import com.producthub.model.backlog.BacklogItemStatus;
import com.producthub.model.backlog.Story;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface StoryRepository extends JpaRepository<Story, UUID> {

    Page<Story> findByFeatureId(UUID featureId, Pageable pageable);

    Page<Story> findByFeatureIdAndStatus(UUID featureId, BacklogItemStatus status, Pageable pageable);

    @Query("SELECT SUM(s.storyPoints) FROM Story s WHERE s.feature.id = :featureId AND s.status = 'DONE'")
    Integer sumCompletedStoryPointsByFeatureId(UUID featureId);

    @Query("SELECT SUM(s.storyPoints) FROM Story s WHERE s.feature.epic.product.id = :productId AND s.status = 'DONE'")
    Integer sumCompletedStoryPointsByProductId(UUID productId);

    long countByFeatureId(UUID featureId);
}
