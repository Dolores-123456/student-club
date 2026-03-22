package com.studentclub.interfaces.activity.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class ActivityRequest {
    @JsonProperty("club_id")
    private Long clubId;

    private String title;
    private String content;

    @JsonProperty("start_time")
    private Long startTime;

    private String location;

    @JsonProperty("audit_status")
    private com.studentclub.domain.activity.ActivityAuditStatus auditStatus;

    private String image;
}
