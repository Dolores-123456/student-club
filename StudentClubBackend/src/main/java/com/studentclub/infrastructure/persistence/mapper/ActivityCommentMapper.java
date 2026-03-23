package com.studentclub.infrastructure.persistence.mapper;

import com.studentclub.domain.activity.ActivityComment;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface ActivityCommentMapper {
    void insert(ActivityComment comment);
    List<ActivityComment> selectByActivityId(Long activityId);
    int countByActivityIdAndUserId(@Param("activityId") Long activityId, @Param("userId") Long userId);
}