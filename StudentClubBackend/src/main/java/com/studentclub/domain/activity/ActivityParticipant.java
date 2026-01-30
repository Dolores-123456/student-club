package com.studentclub.domain.activity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "activity_participants")
@Getter
@Setter
@NoArgsConstructor
public class ActivityParticipant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "activity_id", nullable = false)
    private Long activityId;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "signup_time", nullable = false)
    private LocalDateTime signupTime;

    @Column(name = "checkin_time")
    private LocalDateTime checkinTime;

    public ActivityParticipant(Long activityId, Long userId) {
        this.activityId = activityId;
        this.userId = userId;
        this.signupTime = LocalDateTime.now();
    }
}
