package com.studentclub.infrastructure.persistence.mapper;

import com.studentclub.domain.activity.ActivityParticipant;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface ActivityParticipantMapper {
    void insert(ActivityParticipant participant);

    void update(ActivityParticipant participant);

    List<ActivityParticipant> findByActivityId(Long activityId);

    ActivityParticipant findByActivityIdAndUserId(@Param("activityId") Long activityId, @Param("userId") Long userId);

    boolean existsByActivityIdAndUserId(@Param("activityId") Long activityId, @Param("userId") Long userId);

    int countSignups(@Param("activityId") Long activityId);

    int countCheckins(@Param("activityId") Long activityId);

    List<Long> findActivityIdsByUserId(@Param("userId") Long userId);
}
