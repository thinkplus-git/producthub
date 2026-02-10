package com.producthub.dto;

import com.producthub.model.backlog.Priority;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StoryCreateDto {

    @NotBlank(message = "Title is required")
    @Size(max = 255, message = "Title must be less than 255 characters")
    private String title;

    @Size(max = 500, message = "As A must be less than 500 characters")
    private String asA;

    @Size(max = 500, message = "I Want must be less than 500 characters")
    private String iWant;

    @Size(max = 500, message = "So That must be less than 500 characters")
    private String soThat;

    @Size(max = 4000, message = "Acceptance criteria must be less than 4000 characters")
    private String acceptanceCriteria;

    @Min(value = 1, message = "Story points must be at least 1")
    @Max(value = 21, message = "Story points must be at most 21")
    private Integer storyPoints;

    private Priority priority;
}
