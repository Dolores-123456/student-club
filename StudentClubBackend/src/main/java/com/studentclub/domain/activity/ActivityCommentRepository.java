package com.studentclub.domain.activity;

import java.util.List;

public interface ActivityCommentRepository {
    void save(ActivityComment comment);
    List<ActivityComment> findByActivityId(Long activityId);
    boolean existsByActivityIdAndUserId(Long activityId, Long userId);
}