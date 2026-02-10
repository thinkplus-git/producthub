package com.producthub.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ExitCriteriaUpdateDto {

    private boolean met;

    private String verifiedBy;

    private String evidence;
}
