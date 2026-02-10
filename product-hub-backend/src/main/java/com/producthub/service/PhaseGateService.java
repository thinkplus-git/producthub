package com.producthub.service;

import com.producthub.dto.ExitCriteriaUpdateDto;
import com.producthub.dto.PhaseGateCreateDto;
import com.producthub.exception.GateNotReadyException;
import com.producthub.exception.ResourceNotFoundException;
import com.producthub.model.backlog.Phase;
import com.producthub.model.backlog.Product;
import com.producthub.model.phase.ExitCriteria;
import com.producthub.model.phase.GateStatus;
import com.producthub.model.phase.PhaseGate;
import com.producthub.repository.PhaseGateRepository;
import com.producthub.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class PhaseGateService {

    private final PhaseGateRepository gateRepository;
    private final ProductRepository productRepository;

    public List<PhaseGate> findByProductId(UUID productId) {
        return gateRepository.findByProductId(productId);
    }

    public Optional<PhaseGate> findById(UUID id) {
        return gateRepository.findById(id);
    }

    public Optional<PhaseGate> findByProductAndPhase(UUID productId, Phase fromPhase) {
        return gateRepository.findByProductIdAndFromPhase(productId, fromPhase);
    }

    @Transactional
    public PhaseGate createGate(UUID productId, PhaseGateCreateDto dto) {
        log.info("Creating phase gate for product: {} from {} to {}", productId, dto.getFromPhase(), dto.getToPhase());

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + productId));

        PhaseGate gate = PhaseGate.builder()
                .gateName(dto.getGateName())
                .fromPhase(dto.getFromPhase())
                .toPhase(dto.getToPhase())
                .product(product)
                .build();

        // Add exit criteria
        if (dto.getExitCriteria() != null) {
            int order = 0;
            for (String criteriaDesc : dto.getExitCriteria()) {
                ExitCriteria criteria = ExitCriteria.builder()
                        .description(criteriaDesc)
                        .sortOrder(order++)
                        .build();
                gate.addExitCriteria(criteria);
            }
        }

        return gateRepository.save(gate);
    }

    @Transactional
    public PhaseGate updateExitCriteria(UUID gateId, UUID criteriaId, ExitCriteriaUpdateDto dto) {
        PhaseGate gate = gateRepository.findById(gateId)
                .orElseThrow(() -> new ResourceNotFoundException("Gate not found: " + gateId));

        gate.getExitCriteria().stream()
                .filter(c -> c.getId().equals(criteriaId))
                .findFirst()
                .ifPresent(criteria -> {
                    if (dto.isMet()) {
                        criteria.markAsMet(dto.getVerifiedBy(), dto.getEvidence());
                    } else {
                        criteria.markAsUnmet();
                    }
                });

        return gateRepository.save(gate);
    }

    @Transactional
    public PhaseGate submitForApproval(UUID gateId) {
        PhaseGate gate = gateRepository.findById(gateId)
                .orElseThrow(() -> new ResourceNotFoundException("Gate not found: " + gateId));

        if (!gate.isReadyForApproval()) {
            throw new GateNotReadyException("Not all exit criteria are met. Completion: " + gate.getCompletionPercentage() + "%");
        }

        gate.setStatus(GateStatus.IN_REVIEW);
        return gateRepository.save(gate);
    }

    @Transactional
    public PhaseGate approveGate(UUID gateId, String approver, String comments) {
        PhaseGate gate = gateRepository.findById(gateId)
                .orElseThrow(() -> new ResourceNotFoundException("Gate not found: " + gateId));

        if (gate.getStatus() != GateStatus.IN_REVIEW) {
            throw new IllegalStateException("Gate must be in review before approval");
        }

        if (!gate.isReadyForApproval()) {
            throw new GateNotReadyException("Not all exit criteria are met");
        }

        gate.setStatus(GateStatus.APPROVED);
        gate.setApprovedBy(approver);
        gate.setApprovedAt(Instant.now());
        gate.setComments(comments);

        PhaseGate savedGate = gateRepository.save(gate);

        // Transition product to next phase
        Product product = gate.getProduct();
        product.setCurrentPhase(gate.getToPhase());
        productRepository.save(product);

        log.info("Gate {} approved by {}. Product {} transitioned to phase {}",
                gateId, approver, product.getId(), gate.getToPhase());

        return savedGate;
    }

    @Transactional
    public PhaseGate rejectGate(UUID gateId, String rejector, String comments) {
        PhaseGate gate = gateRepository.findById(gateId)
                .orElseThrow(() -> new ResourceNotFoundException("Gate not found: " + gateId));

        gate.setStatus(GateStatus.REJECTED);
        gate.setComments(comments);

        log.info("Gate {} rejected by {}. Reason: {}", gateId, rejector, comments);

        return gateRepository.save(gate);
    }

    @Transactional
    public void initializeDefaultGates(UUID productId) {
        // Create Gate 1: Discover -> Design
        createGate(productId, PhaseGateCreateDto.builder()
                .gateName("Gate 1: Promote to Development")
                .fromPhase(Phase.DISCOVER)
                .toPhase(Phase.DESIGN)
                .exitCriteria(List.of(
                        "All requirements documented and approved",
                        "User stories have acceptance criteria",
                        "Process flows validated with stakeholders",
                        "Backlog groomed with story points",
                        "Design phase kickoff approved"
                ))
                .build());

        // Create Gate 2: Design -> Build
        createGate(productId, PhaseGateCreateDto.builder()
                .gateName("Gate 2: Promote to QA")
                .fromPhase(Phase.DESIGN)
                .toPhase(Phase.BUILD)
                .exitCriteria(List.of(
                        "Architecture Decision Records approved",
                        "API specifications complete (OpenAPI)",
                        "Database schema designed and reviewed",
                        "UI/UX wireframes approved",
                        "Technical documentation complete",
                        "Development tasks defined"
                ))
                .build());

        // Create Gate 3: Build -> Deploy
        createGate(productId, PhaseGateCreateDto.builder()
                .gateName("Gate 3: Promote to Production")
                .fromPhase(Phase.BUILD)
                .toPhase(Phase.DEPLOY)
                .exitCriteria(List.of(
                        "All code peer-reviewed and merged",
                        "Unit test coverage ≥ 80%",
                        "Integration tests passing",
                        "Regression tests passing",
                        "Smoke tests passing",
                        "Performance benchmarks met",
                        "Security scan passed (no critical/high)",
                        "UAT sign-off received",
                        "Release notes prepared",
                        "Rollback plan documented"
                ))
                .build());
    }
}
