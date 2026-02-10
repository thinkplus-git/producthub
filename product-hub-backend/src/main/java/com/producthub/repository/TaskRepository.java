package com.producthub.repository;

import com.producthub.model.backlog.BacklogItemStatus;
import com.producthub.model.backlog.Task;
import com.producthub.model.backlog.TaskType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface TaskRepository extends JpaRepository<Task, UUID> {

    Page<Task> findByStoryId(UUID storyId, Pageable pageable);

    Page<Task> findByStoryIdAndStatus(UUID storyId, BacklogItemStatus status, Pageable pageable);

    List<Task> findByAssignedAgent(String agentName);

    Page<Task> findByAssignedAgentAndStatus(String agentName, BacklogItemStatus status, Pageable pageable);

    Page<Task> findByTaskType(TaskType taskType, Pageable pageable);

    @Query("SELECT t FROM Task t WHERE t.story.feature.epic.product.id = :productId")
    Page<Task> findByProductId(UUID productId, Pageable pageable);

    @Query("SELECT t FROM Task t WHERE t.story.feature.epic.product.id = :productId AND t.status = :status")
    Page<Task> findByProductIdAndStatus(UUID productId, BacklogItemStatus status, Pageable pageable);

    long countByStoryId(UUID storyId);

    long countByStoryIdAndStatus(UUID storyId, BacklogItemStatus status);
}
