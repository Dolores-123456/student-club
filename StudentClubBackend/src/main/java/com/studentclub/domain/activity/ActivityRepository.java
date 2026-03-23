package com.studentclub.domain.activity;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import java.util.Optional;

public interface ActivityRepository {
    Activity save(Activity activity);

    Optional<Activity> findById(Long id);

    Page<Activity> findByClubId(Long clubId, String keyword, ActivityStatus status,
            java.util.List<ActivityAuditStatus> auditStatuses,
            Pageable pageable);

    boolean existsById(Long id);

    long countAll();

    long countByStatusActive();

    long countByStatusEnded();

    java.util.List<Activity> findByIdIn(java.util.List<Long> ids);
}
