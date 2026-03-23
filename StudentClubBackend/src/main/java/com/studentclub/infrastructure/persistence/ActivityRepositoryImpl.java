package com.studentclub.infrastructure.persistence;

import com.studentclub.domain.activity.Activity;
import com.studentclub.domain.activity.ActivityRepository;
import com.studentclub.domain.activity.ActivityAuditStatus;
import com.studentclub.domain.activity.ActivityStatus;
import lombok.RequiredArgsConstructor;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Component;

import java.util.Optional;

@Component
@RequiredArgsConstructor
public class ActivityRepositoryImpl implements ActivityRepository {

    private final com.studentclub.infrastructure.persistence.mapper.ActivityMapper activityMapper;

    @Override
    public Activity save(Activity activity) {
        if (activity.getId() == null) {
            activityMapper.insert(activity);
        } else {
            activityMapper.update(activity);
        }
        return activity;
    }

    @Override
    public Optional<Activity> findById(Long id) {
        return Optional.ofNullable(activityMapper.findById(id));
    }

    @Override
    public Page<Activity> findByClubId(Long clubId, String keyword, ActivityStatus status,
            List<ActivityAuditStatus> auditStatuses, // Changed parameter type and name
            Pageable pageable) {
        com.github.pagehelper.Page<Activity> page = com.github.pagehelper.PageHelper
                .startPage(pageable.getPageNumber() + 1, pageable.getPageSize());
        java.util.List<Activity> activities = activityMapper.findByClubId(clubId, keyword, status, auditStatuses); // Changed
                                                                                                                   // argument
        return new org.springframework.data.domain.PageImpl<>(java.util.Objects.requireNonNull(activities), pageable,
                page.getTotal());
    }

    @Override
    public boolean existsById(Long id) {
        return activityMapper.existsById(id);
    }

    @Override
    public long countAll() {
        return activityMapper.countAll();
    }

    @Override
    public long countByStatusActive() {
        return activityMapper.countByStatusActive();
    }

    @Override
    public long countByStatusEnded() {
        return activityMapper.countByStatusEnded();
    }

    @Override
    public java.util.List<Activity> findByIdIn(java.util.List<Long> ids) {
        return activityMapper.findByIdIn(ids);
    }
}
