package com.producthub.model.phase;

import com.producthub.model.backlog.Phase;
import com.producthub.model.backlog.Product;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "phase_gates")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PhaseGate {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, length = 100)
    private String gateName;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Phase fromPhase;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Phase toPhase;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private GateStatus status = GateStatus.PENDING;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @OneToMany(mappedBy = "phaseGate", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<ExitCriteria> exitCriteria = new ArrayList<>();

    @Column(length = 100)
    private String approvedBy;

    @Column
    private Instant approvedAt;

    @Column(length = 2000)
    private String comments;

    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    @UpdateTimestamp
    @Column(nullable = false)
    private Instant updatedAt;

    @Version
    private Long version;

    public void addExitCriteria(ExitCriteria criteria) {
        exitCriteria.add(criteria);
        criteria.setPhaseGate(this);
    }

    public boolean isReadyForApproval() {
        return exitCriteria.stream().allMatch(ExitCriteria::isMet);
    }

    public int getCompletionPercentage() {
        if (exitCriteria.isEmpty()) return 0;
        long metCount = exitCriteria.stream().filter(ExitCriteria::isMet).count();
        return (int) ((metCount * 100) / exitCriteria.size());
    }
}
