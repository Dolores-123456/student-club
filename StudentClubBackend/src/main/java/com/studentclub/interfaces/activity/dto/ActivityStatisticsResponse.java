package com.studentclub.interfaces.activity.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ActivityStatisticsResponse {
    private Long activityId;
    private long signUpCount;
    private long checkInCount;
}
