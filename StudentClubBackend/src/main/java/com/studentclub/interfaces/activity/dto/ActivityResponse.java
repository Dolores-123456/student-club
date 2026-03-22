package com.studentclub.interfaces.activity.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.studentclub.domain.activity.ActivityAuditStatus;
import com.studentclub.domain.activity.ActivityStatus;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ActivityResponse {
    private Long id;

    @JsonProperty("club_id")
    private Long clubId;

    @JsonProperty("club_name")
    private String clubName;

    private String title;
    private String content;

    @JsonProperty("start_time")
    private LocalDateTime startTime;

    private String location;

    @JsonProperty("status")
    private ActivityStatus status;

    @JsonProperty("audit_status")
    private ActivityAuditStatus auditStatus;

    private String image;

    @JsonProperty("registered_count")
    private Long registeredCount;

    @JsonProperty("max_participants")
    private Integer maxParticipants;

    @JsonProperty("credit")
    private Double credit;
}
