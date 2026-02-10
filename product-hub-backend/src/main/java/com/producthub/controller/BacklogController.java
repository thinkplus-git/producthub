package com.producthub.controller;

import com.producthub.dto.*;
import com.producthub.model.backlog.*;
import com.producthub.service.BacklogService;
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
@RequestMapping("/api/v1")
@RequiredArgsConstructor
@Tag(name = "Backlog", description = "Backlog management APIs (Epic, Feature, Story, Task)")
public class BacklogController {

    private final BacklogService backlogService;

    // Epic endpoints
    @GetMapping("/products/{productId}/epics")
    @Operation(summary = "List epics for a product")
    public ResponseEntity<Page<Epic>> listEpics(
            @PathVariable UUID productId,
            Pageable pageable) {
        return ResponseEntity.ok(backlogService.findEpicsByProductId(productId, pageable));
    }

    @GetMapping("/epics/{id}")
    @Operation(summary = "Get epic by ID")
    public ResponseEntity<Epic> getEpic(@PathVariable UUID id) {
        return backlogService.findEpicById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/products/{productId}/epics")
    @Operation(summary = "Create a new epic")
    public ResponseEntity<Epic> createEpic(
            @PathVariable UUID productId,
            @Valid @RequestBody EpicCreateDto dto) {
        Epic created = backlogService.createEpic(productId, dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/epics/{id}")
    @Operation(summary = "Update an epic")
    public ResponseEntity<Epic> updateEpic(
            @PathVariable UUID id,
            @Valid @RequestBody EpicUpdateDto dto) {
        return backlogService.updateEpic(id, dto)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Feature endpoints
    @GetMapping("/epics/{epicId}/features")
    @Operation(summary = "List features for an epic")
    public ResponseEntity<Page<Feature>> listFeatures(
            @PathVariable UUID epicId,
            Pageable pageable) {
        return ResponseEntity.ok(backlogService.findFeaturesByEpicId(epicId, pageable));
    }

    @GetMapping("/features/{id}")
    @Operation(summary = "Get feature by ID")
    public ResponseEntity<Feature> getFeature(@PathVariable UUID id) {
        return backlogService.findFeatureById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/epics/{epicId}/features")
    @Operation(summary = "Create a new feature")
    public ResponseEntity<Feature> createFeature(
            @PathVariable UUID epicId,
            @Valid @RequestBody FeatureCreateDto dto) {
        Feature created = backlogService.createFeature(epicId, dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // Story endpoints
    @GetMapping("/features/{featureId}/stories")
    @Operation(summary = "List stories for a feature")
    public ResponseEntity<Page<Story>> listStories(
            @PathVariable UUID featureId,
            Pageable pageable) {
        return ResponseEntity.ok(backlogService.findStoriesByFeatureId(featureId, pageable));
    }

    @GetMapping("/stories/{id}")
    @Operation(summary = "Get story by ID")
    public ResponseEntity<Story> getStory(@PathVariable UUID id) {
        return backlogService.findStoryById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/features/{featureId}/stories")
    @Operation(summary = "Create a new story")
    public ResponseEntity<Story> createStory(
            @PathVariable UUID featureId,
            @Valid @RequestBody StoryCreateDto dto) {
        Story created = backlogService.createStory(featureId, dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    // Task endpoints
    @GetMapping("/stories/{storyId}/tasks")
    @Operation(summary = "List tasks for a story")
    public ResponseEntity<Page<Task>> listTasks(
            @PathVariable UUID storyId,
            Pageable pageable) {
        return ResponseEntity.ok(backlogService.findTasksByStoryId(storyId, pageable));
    }

    @GetMapping("/tasks/{id}")
    @Operation(summary = "Get task by ID")
    public ResponseEntity<Task> getTask(@PathVariable UUID id) {
        return backlogService.findTaskById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/stories/{storyId}/tasks")
    @Operation(summary = "Create a new task")
    public ResponseEntity<Task> createTask(
            @PathVariable UUID storyId,
            @Valid @RequestBody TaskCreateDto dto) {
        Task created = backlogService.createTask(storyId, dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PatchMapping("/tasks/{id}/status")
    @Operation(summary = "Update task status")
    public ResponseEntity<Task> updateTaskStatus(
            @PathVariable UUID id,
            @RequestParam BacklogItemStatus status) {
        return backlogService.updateTaskStatus(id, status)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/tasks/{id}/assign")
    @Operation(summary = "Assign task to agent")
    public ResponseEntity<Task> assignTask(
            @PathVariable UUID id,
            @RequestParam String agentName) {
        return backlogService.assignTaskToAgent(id, agentName)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
