package com.producthub.controller;

import com.producthub.dto.ExitCriteriaUpdateDto;
import com.producthub.dto.PhaseGateCreateDto;
import com.producthub.model.backlog.Phase;
import com.producthub.model.phase.PhaseGate;
import com.producthub.service.PhaseGateService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
@Tag(name = "Phase Gates", description = "Phase gate governance APIs")
public class PhaseGateController {

    private final PhaseGateService gateService;

    @GetMapping("/products/{productId}/gates")
    @Operation(summary = "List all gates for a product")
    public ResponseEntity<List<PhaseGate>> listGates(@PathVariable UUID productId) {
        return ResponseEntity.ok(gateService.findByProductId(productId));
    }

    @GetMapping("/gates/{id}")
    @Operation(summary = "Get gate by ID")
    public ResponseEntity<PhaseGate> getGate(@PathVariable UUID id) {
        return gateService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/products/{productId}/gates/current")
    @Operation(summary = "Get current phase gate for a product")
    public ResponseEntity<PhaseGate> getCurrentGate(
            @PathVariable UUID productId,
            @RequestParam Phase currentPhase) {
        return gateService.findByProductAndPhase(productId, currentPhase)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/products/{productId}/gates")
    @Operation(summary = "Create a new gate")
    public ResponseEntity<PhaseGate> createGate(
            @PathVariable UUID productId,
            @Valid @RequestBody PhaseGateCreateDto dto) {
        PhaseGate created = gateService.createGate(productId, dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PatchMapping("/gates/{gateId}/criteria/{criteriaId}")
    @Operation(summary = "Update exit criteria status")
    public ResponseEntity<PhaseGate> updateCriteria(
            @PathVariable UUID gateId,
            @PathVariable UUID criteriaId,
            @Valid @RequestBody ExitCriteriaUpdateDto dto) {
        PhaseGate updated = gateService.updateExitCriteria(gateId, criteriaId, dto);
        return ResponseEntity.ok(updated);
    }

    @PostMapping("/gates/{id}/submit")
    @Operation(summary = "Submit gate for approval")
    public ResponseEntity<PhaseGate> submitForApproval(@PathVariable UUID id) {
        PhaseGate gate = gateService.submitForApproval(id);
        return ResponseEntity.ok(gate);
    }

    @PostMapping("/gates/{id}/approve")
    @Operation(summary = "Approve a gate")
    public ResponseEntity<PhaseGate> approve(
            @PathVariable UUID id,
            @RequestParam String approver,
            @RequestParam(required = false) String comments) {
        PhaseGate gate = gateService.approveGate(id, approver, comments);
        return ResponseEntity.ok(gate);
    }

    @PostMapping("/gates/{id}/reject")
    @Operation(summary = "Reject a gate")
    public ResponseEntity<PhaseGate> reject(
            @PathVariable UUID id,
            @RequestParam String rejector,
            @RequestParam String reason) {
        PhaseGate gate = gateService.rejectGate(id, rejector, reason);
        return ResponseEntity.ok(gate);
    }
}
