package com.producthub.repository;

import com.producthub.model.agent.Artifact;
import com.producthub.model.agent.ArtifactType;
import com.producthub.model.backlog.Phase;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ArtifactRepository extends JpaRepository<Artifact, UUID> {

    Page<Artifact> findByTaskId(UUID taskId, Pageable pageable);

    Page<Artifact> findByPhase(Phase phase, Pageable pageable);

    Page<Artifact> findByType(ArtifactType type, Pageable pageable);

    List<Artifact> findByCreatedByAgent(String agentName);

    @Query("SELECT a FROM Artifact a WHERE a.task.story.feature.epic.product.id = :productId")
    Page<Artifact> findByProductId(UUID productId, Pageable pageable);

    @Query("SELECT a FROM Artifact a WHERE a.task.story.feature.epic.product.id = :productId AND a.phase = :phase")
    Page<Artifact> findByProductIdAndPhase(UUID productId, Phase phase, Pageable pageable);

    @Query("SELECT COUNT(a) FROM Artifact a WHERE a.task.story.feature.epic.product.id = :productId")
    long countByProductId(UUID productId);

    @Query("SELECT COUNT(a) FROM Artifact a WHERE a.task.story.feature.epic.product.id = :productId AND a.phase = :phase")
    long countByProductIdAndPhase(UUID productId, Phase phase);
}
