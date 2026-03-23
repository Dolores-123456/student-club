package com.studentclub.infrastructure.persistence;

import com.studentclub.domain.activity.ActivityComment;
import com.studentclub.domain.activity.ActivityCommentRepository;
import com.studentclub.infrastructure.persistence.mapper.ActivityCommentMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class ActivityCommentRepositoryImpl implements ActivityCommentRepository {

    private final ActivityCommentMapper activityCommentMapper;

    public ActivityCommentRepositoryImpl(ActivityCommentMapper activityCommentMapper) {
        this.activityCommentMapper = activityCommentMapper;
    }

    @Override
    public void save(ActivityComment comment) {
        activityCommentMapper.insert(comment);
    }

    @Override
    public List<ActivityComment> findByActivityId(Long activityId) {
        return activityCommentMapper.selectByActivityId(activityId);
    }

    @Override
    public boolean existsByActivityIdAndUserId(Long activityId, Long userId) {
        return activityCommentMapper.countByActivityIdAndUserId(activityId, userId) > 0;
    }
}