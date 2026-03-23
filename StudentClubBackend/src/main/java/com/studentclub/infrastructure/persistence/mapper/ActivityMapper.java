package com.studentclub.infrastructure.persistence.mapper;

import com.studentclub.domain.activity.Activity;
import com.studentclub.domain.activity.ActivityStatus;
import com.studentclub.domain.activity.ActivityAuditStatus;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;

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

    @Select("SELECT COUNT(*) FROM activities")
    long countAll();

    @Select("SELECT COUNT(*) FROM activities WHERE status = 'ACTIVE'")
    long countByStatusActive();

    @Select("SELECT COUNT(*) FROM activities WHERE status = 'ENDED'")
    long countByStatusEnded();

    List<Activity> findByIdIn(@Param("ids") List<Long> ids);
}
