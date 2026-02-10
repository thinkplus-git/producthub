package com.producthub.dto;

import com.producthub.model.backlog.Phase;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PhaseGateCreateDto {

    @NotBlank(message = "Gate name is required")
    private String gateName;

    @NotNull(message = "From phase is required")
    private Phase fromPhase;

    @NotNull(message = "To phase is required")
    private Phase toPhase;

    private List<String> exitCriteria;
}
