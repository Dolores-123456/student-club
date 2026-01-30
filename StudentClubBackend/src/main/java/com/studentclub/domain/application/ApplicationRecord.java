package com.studentclub.domain.application;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "club_applications_records")
@Getter
@Setter
@NoArgsConstructor
public class ApplicationRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "club_id", nullable = false)
    private Long clubId;

    @Column(name = "applicant_id", nullable = false)
    private Long applicantId;

    @Transient
    private String applicantName;

    @Column(nullable = false)
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ApplicationStatus status;

    @Column(name = "create_time", nullable = false)
    private LocalDateTime createTime;

    public ApplicationRecord(Long clubId, Long applicantId, String description) {
        this.clubId = clubId;
        this.applicantId = applicantId;
        this.description = description;
        this.status = ApplicationStatus.PENDING;
        this.createTime = LocalDateTime.now();
    }
}
