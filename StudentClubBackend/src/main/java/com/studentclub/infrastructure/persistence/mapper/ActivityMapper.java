package com.studentclub.infrastructure.persistence.mapper;

import com.studentclub.domain.activity.Activity;
import com.studentclub.domain.activity.ActivityStatus;
import com.studentclub.domain.activity.ActivityAuditStatus;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface ActivityMapper {
    void insert(Activity activity);

    void update(Activity activity);

    Activity findById(Long id);

    List<Activity> findByClubId(@Param("clubId") Long clubId, @Param("keyword") String keyword,
            @Param("status") ActivityStatus status,
            @Param("auditStatuses") List<ActivityAuditStatus> auditStatuses);

    boolean existsById(Long id);
}
