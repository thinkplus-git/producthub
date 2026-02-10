package com.producthub.service;

import com.producthub.dto.*;
import com.producthub.exception.ResourceNotFoundException;
import com.producthub.model.backlog.*;
import com.producthub.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class BacklogService {

    private final ProductRepository productRepository;
    private final EpicRepository epicRepository;
    private final FeatureRepository featureRepository;
    private final StoryRepository storyRepository;
    private final TaskRepository taskRepository;

    // Epic operations
    public Page<Epic> findEpicsByProductId(UUID productId, Pageable pageable) {
        return epicRepository.findByProductId(productId, pageable);
    }

    public Optional<Epic> findEpicById(UUID id) {
        return epicRepository.findById(id);
    }

    @Transactional
    public Epic createEpic(UUID productId, EpicCreateDto dto) {
        log.info("Creating epic for product: {}", productId);
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + productId));

        Epic epic = Epic.builder()
                .title(dto.getTitle())
                .description(dto.getDescription())
                .priority(dto.getPriority() != null ? dto.getPriority() : Priority.MEDIUM)
                .build();

        product.addEpic(epic);
        return epicRepository.save(epic);
    }

    @Transactional
    public Optional<Epic> updateEpic(UUID id, EpicUpdateDto dto) {
        return epicRepository.findById(id)
                .map(epic -> {
                    if (dto.getTitle() != null) epic.setTitle(dto.getTitle());
                    if (dto.getDescription() != null) epic.setDescription(dto.getDescription());
                    if (dto.getPriority() != null) epic.setPriority(dto.getPriority());
                    if (dto.getStatus() != null) epic.setStatus(dto.getStatus());
                    return epicRepository.save(epic);
                });
    }

    // Feature operations
    public Page<Feature> findFeaturesByEpicId(UUID epicId, Pageable pageable) {
        return featureRepository.findByEpicId(epicId, pageable);
    }

    public Optional<Feature> findFeatureById(UUID id) {
        return featureRepository.findById(id);
    }

    @Transactional
    public Feature createFeature(UUID epicId, FeatureCreateDto dto) {
        log.info("Creating feature for epic: {}", epicId);
        Epic epic = epicRepository.findById(epicId)
                .orElseThrow(() -> new ResourceNotFoundException("Epic not found: " + epicId));

        Feature feature = Feature.builder()
                .title(dto.getTitle())
                .description(dto.getDescription())
                .acceptanceCriteria(dto.getAcceptanceCriteria())
                .priority(dto.getPriority() != null ? dto.getPriority() : Priority.MEDIUM)
                .build();

        epic.addFeature(feature);
        return featureRepository.save(feature);
    }

    // Story operations
    public Page<Story> findStoriesByFeatureId(UUID featureId, Pageable pageable) {
        return storyRepository.findByFeatureId(featureId, pageable);
    }

    public Optional<Story> findStoryById(UUID id) {
        return storyRepository.findById(id);
    }

    @Transactional
    public Story createStory(UUID featureId, StoryCreateDto dto) {
        log.info("Creating story for feature: {}", featureId);
        Feature feature = featureRepository.findById(featureId)
                .orElseThrow(() -> new ResourceNotFoundException("Feature not found: " + featureId));

        Story story = Story.builder()
                .title(dto.getTitle())
                .asA(dto.getAsA())
                .iWant(dto.getIWant())
                .soThat(dto.getSoThat())
                .acceptanceCriteria(dto.getAcceptanceCriteria())
                .storyPoints(dto.getStoryPoints())
                .priority(dto.getPriority() != null ? dto.getPriority() : Priority.MEDIUM)
                .build();

        feature.addStory(story);
        return storyRepository.save(story);
    }

    // Task operations
    public Page<Task> findTasksByStoryId(UUID storyId, Pageable pageable) {
        return taskRepository.findByStoryId(storyId, pageable);
    }

    public Optional<Task> findTaskById(UUID id) {
        return taskRepository.findById(id);
    }

    @Transactional
    public Task createTask(UUID storyId, TaskCreateDto dto) {
        log.info("Creating task for story: {}", storyId);
        Story story = storyRepository.findById(storyId)
                .orElseThrow(() -> new ResourceNotFoundException("Story not found: " + storyId));

        Task task = Task.builder()
                .title(dto.getTitle())
                .description(dto.getDescription())
                .taskType(dto.getTaskType())
                .assignedAgent(dto.getAssignedAgent())
                .estimatedHours(dto.getEstimatedHours())
                .build();

        story.addTask(task);
        return taskRepository.save(task);
    }

    @Transactional
    public Optional<Task> updateTaskStatus(UUID id, BacklogItemStatus status) {
        return taskRepository.findById(id)
                .map(task -> {
                    task.setStatus(status);
                    if (status == BacklogItemStatus.IN_PROGRESS && task.getStartedAt() == null) {
                        task.setStartedAt(Instant.now());
                    }
                    if (status == BacklogItemStatus.DONE && task.getCompletedAt() == null) {
                        task.setCompletedAt(Instant.now());
                    }
                    return taskRepository.save(task);
                });
    }

    @Transactional
    public Optional<Task> assignTaskToAgent(UUID id, String agentName) {
        return taskRepository.findById(id)
                .map(task -> {
                    task.setAssignedAgent(agentName);
                    return taskRepository.save(task);
                });
    }
}
