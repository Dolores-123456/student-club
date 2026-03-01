package com.studentclub.interfaces.club.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ClubStatisticsResponse {
    private long total;
    private long active;
    private long disbanded;
}
