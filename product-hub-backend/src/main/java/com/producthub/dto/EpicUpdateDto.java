package com.producthub.dto;

import com.producthub.model.backlog.BacklogItemStatus;
import com.producthub.model.backlog.Priority;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EpicUpdateDto {

    @Size(max = 255, message = "Title must be less than 255 characters")
    private String title;

    @Size(max = 4000, message = "Description must be less than 4000 characters")
    private String description;

    private Priority priority;

    private BacklogItemStatus status;
}
