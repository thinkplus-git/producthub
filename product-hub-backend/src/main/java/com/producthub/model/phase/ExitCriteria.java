package com.producthub.model.phase;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "exit_criteria")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ExitCriteria {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, length = 500)
    private String description;

    @Column(nullable = false)
    @Builder.Default
    private boolean met = false;

    @Column(length = 100)
    private String verifiedBy;

    @Column
    private Instant verifiedAt;

    @Column(length = 1000)
    private String evidence;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "phase_gate_id", nullable = false)
    private PhaseGate phaseGate;

    @Column(nullable = false)
    @Builder.Default
    private int sortOrder = 0;

    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    @UpdateTimestamp
    @Column(nullable = false)
    private Instant updatedAt;

    public void markAsMet(String verifier, String evidence) {
        this.met = true;
        this.verifiedBy = verifier;
        this.verifiedAt = Instant.now();
        this.evidence = evidence;
    }

    public void markAsUnmet() {
        this.met = false;
        this.verifiedBy = null;
        this.verifiedAt = null;
        this.evidence = null;
    }
}
