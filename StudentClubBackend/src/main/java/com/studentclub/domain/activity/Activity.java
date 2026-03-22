package com.studentclub.domain.activity;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "activities")
@Getter
@Setter
@NoArgsConstructor
public class Activity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "club_id", nullable = false)
    private Long clubId;

    @Transient
    private String clubName;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String content;

    @Column(name = "start_time", nullable = false)
    private LocalDateTime startTime;

    @Column(nullable = false)
    private String location;

    @JsonProperty("status")
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ActivityStatus status;

    @JsonProperty("audit_status")
    @Enumerated(EnumType.STRING)
    @Column(name = "audit_status", nullable = false)
    private ActivityAuditStatus auditStatus;

    @Column(columnDefinition = "TEXT")
    private String image;

    @JsonProperty("registered_count")
    @Transient
    private Long registeredCount;

    @JsonProperty("max_participants")
    @Transient
    private Integer maxParticipants;

    @JsonProperty("credit")
    @Transient
    private Double credit;

    public Activity(Long clubId, String title, String content, LocalDateTime startTime, String location,
            ActivityAuditStatus auditStatus) {
        this.clubId = clubId;
        this.title = title;
        this.content = content;
        this.startTime = startTime;
        this.location = location;
        this.status = ActivityStatus.ACTIVE;
        this.auditStatus = auditStatus != null ? auditStatus : ActivityAuditStatus.NOT_REQUIRED;
    }
}
