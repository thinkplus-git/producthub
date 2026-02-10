package com.producthub.repository;

import com.producthub.model.backlog.Phase;
import com.producthub.model.phase.GateStatus;
import com.producthub.model.phase.PhaseGate;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface PhaseGateRepository extends JpaRepository<PhaseGate, UUID> {

    List<PhaseGate> findByProductId(UUID productId);

    Page<PhaseGate> findByProductId(UUID productId, Pageable pageable);

    Optional<PhaseGate> findByProductIdAndFromPhase(UUID productId, Phase fromPhase);

    List<PhaseGate> findByProductIdAndStatus(UUID productId, GateStatus status);

    Optional<PhaseGate> findByProductIdAndFromPhaseAndToPhase(UUID productId, Phase fromPhase, Phase toPhase);
}
