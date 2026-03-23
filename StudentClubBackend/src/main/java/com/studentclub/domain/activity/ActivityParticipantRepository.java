package com.studentclub.domain.activity;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.Optional;

public interface ActivityParticipantRepository {
    ActivityParticipant save(ActivityParticipant participant);

    Page<ActivityParticipant> findByActivityId(Long activityId, Pageable pageable);

    Optional<ActivityParticipant> findByActivityIdAndUserId(Long activityId, Long userId);

    boolean existsByActivityIdAndUserId(Long activityId, Long userId);

    long countByActivityId(Long activityId);

    long countByActivityIdAndCheckinTimeIsNotNull(Long activityId);

    java.util.List<Long> findActivityIdsByUserId(Long userId);
}
