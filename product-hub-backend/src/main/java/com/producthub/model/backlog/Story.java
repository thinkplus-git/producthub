package com.producthub.model.backlog;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "stories")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Story {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, length = 255)
    private String title;

    // User story format
    @Column(length = 500)
    private String asA;

    @Column(length = 500)
    private String iWant;

    @Column(length = 500)
    private String soThat;

    @Column(length = 4000)
    private String acceptanceCriteria;

    @Column
    private Integer storyPoints;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private Priority priority = Priority.MEDIUM;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private BacklogItemStatus status = BacklogItemStatus.TODO;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "feature_id", nullable = false)
    private Feature feature;

    @OneToMany(mappedBy = "story", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<Task> tasks = new ArrayList<>();

    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private Instant createdAt;

    @UpdateTimestamp
    @Column(nullable = false)
    private Instant updatedAt;

    @Version
    private Long version;

    public void addTask(Task task) {
        tasks.add(task);
        task.setStory(this);
    }

    public void removeTask(Task task) {
        tasks.remove(task);
        task.setStory(null);
    }

    public String getUserStory() {
        return String.format("As a %s, I want %s, so that %s", asA, iWant, soThat);
    }
}
