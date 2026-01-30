package com.studentclub.interfaces.activity.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ActivityParticipantResponse {
    private Long id;
    private Long activityId;
    private Long userId;
    private String username;
    private LocalDateTime signupTime;
    private LocalDateTime checkinTime;
}
